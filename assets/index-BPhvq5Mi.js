(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var sr=globalThis.matchMedia?.(`(pointer: coarse)`).matches??!1,ts=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1,vc=sr?{grid:64,cell:.4,levels:13,near:32,trees:400,groups:1600,rows:6500,atlas:.5,twigs:.75,pads:26,blades:19,undergrowth:14,turf:8,sparse:!0,hawkers:2,fur:5,drops:1e3,rings:4,mirror:.42,heroShadow:384,ratio:1.3}:{grid:96,cell:.375,levels:12,near:55,trees:600,groups:2400,rows:9e3,atlas:1,twigs:1.25,pads:40,blades:34,undergrowth:23,turf:14,sparse:!1,hawkers:4,fur:9,drops:2200,rings:8,mirror:.5,heroShadow:768,ratio:1.5},ml=1e3,i=1001,a=1002,o=1003,s=1004,c=1005,l=1006,u=1007,d=1008,f=1009,p=1010,m=1011,h=1012,g=1013,_=1014,v=1015,y=1016,b=1017,x=1018,S=1020,C=35902,w=35899,T=1021,ee=1022,E=1023,te=1026,ne=1027,D=1028,O=1029,re=1030,ie=1031,k=1033,A=33776,ae=33777,oe=33778,se=33779,j=35840,ce=35841,M=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37488,me=37489,he=37490,ge=37491,_e=37808,ve=37809,ye=37810,be=37811,xe=37812,Se=37813,Ce=37814,we=37815,Te=37816,Ee=37817,et=37818,tt=37819,nt=37820,rt=37821,it=36492,at=36494,ot=36495,st=36283,ct=36284,lt=36285,ut=36286,dt=2300,ft=2301,N=2302,pt=2303,mt=2400,ht=2401,P=2402,gt=3200,_t=`srgb`,F=`srgb-linear`,vt=`linear`,yt=`srgb`,bt=7680,xt=35044,St=2e3;function Ct(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var wt={};function Tt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Et(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function en(...e){let t=e.join(` `);t in wt||(wt[t]=!0,I(...e))}var tn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),an=Math.PI/180,on=180/Math.PI;function sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rn[e&255]+rn[e>>8&255]+rn[e>>16&255]+rn[e>>24&255]+`-`+rn[t&255]+rn[t>>8&255]+`-`+rn[t>>16&15|64]+rn[t>>24&255]+`-`+rn[n&63|128]+rn[n>>8&255]+`-`+rn[n>>16&255]+rn[n>>24&255]+rn[r&255]+rn[r>>8&255]+rn[r>>16&255]+rn[r>>24&255]).toLowerCase()}function cn(e,t,n){return Math.max(t,Math.min(n,e))}function ln(e,t,n){return(1-n)*e+n*t}function un(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function dn(e,t){if(t.constructor===Float32Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fn(e,t){if(t.constructor===Float32Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this.z=cn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this.z=cn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mn.copy(this).projectOnVector(e),this.sub(mn)}reflect(e){return this.sub(mn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mn=new z,hn=new pn,B=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return en(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gn.makeScale(e,t)),this}rotate(e){return en(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gn.makeRotation(-e)),this}translate(e,t){return en(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gn=new B,_n=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vn=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),yn=function(){let e={enabled:!0,workingColorSpace:F,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?vt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[F]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),e}();function bn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Sn,Cn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sn===void 0&&(Sn=Ct(`canvas`)),Sn.width=e.width,Sn.height=e.height;let t=Sn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Sn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ct(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=bn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(bn(t[e]/255)*255):t[e]=bn(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wn=0,Tn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(En(r[t].image)):e.push(En(r[t]))}else e=En(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function En(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Cn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var er=0,tr=new z,nr=class e extends nn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=i,a=i,o=l,s=d,c=E,u=f,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=sn(),this.name=``,this.source=new Tn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=c,this.internalFormat=null,this.type=u,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tr).x}get height(){return this.source.getSize(tr).y}get depth(){return this.source.getSize(tr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ml:e.x-=Math.floor(e.x);break;case i:e.x=e.x<0?0:1;break;case a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ml:e.y-=Math.floor(e.y);break;case i:e.y=e.y<0?0:1;break;case a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nr.DEFAULT_IMAGE=null,nr.DEFAULT_MAPPING=300,nr.DEFAULT_ANISOTROPY=1;var rr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this.z=cn(this.z,e.z,t.z),this.w=cn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this.z=cn(this.z,e,t),this.w=cn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ir=class extends nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:l,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rr(0,0,e,t),this.scissorTest=!1,this.viewport=new rr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new nr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:l,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ar=class extends ir{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},or=class extends nr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends nr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},cr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/lr.setFromMatrixColumn(e,0).length(),i=1/lr.setFromMatrixColumn(e,1).length(),a=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dr,e,fr)}lookAt(e,t,n){let r=this.elements;return hr.subVectors(e,t),hr.lengthSq()===0&&(hr.z=1),hr.normalize(),pr.crossVectors(n,hr),pr.lengthSq()===0&&(Math.abs(n.z)===1?hr.x+=1e-4:hr.z+=1e-4,hr.normalize(),pr.crossVectors(n,hr)),pr.normalize(),mr.crossVectors(hr,pr),r[0]=pr.x,r[4]=mr.x,r[8]=hr.x,r[1]=pr.y,r[5]=mr.y,r[9]=hr.y,r[2]=pr.z,r[6]=mr.z,r[10]=hr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],ee=r[5],E=r[9],te=r[13],ne=r[2],D=r[6],O=r[10],re=r[14],ie=r[3],k=r[7],A=r[11],ae=r[15];return i[0]=a*x+o*T+s*ne+c*ie,i[4]=a*S+o*ee+s*D+c*k,i[8]=a*C+o*E+s*O+c*A,i[12]=a*w+o*te+s*re+c*ae,i[1]=l*x+u*T+d*ne+f*ie,i[5]=l*S+u*ee+d*D+f*k,i[9]=l*C+u*E+d*O+f*A,i[13]=l*w+u*te+d*re+f*ae,i[2]=p*x+m*T+h*ne+g*ie,i[6]=p*S+m*ee+h*D+g*k,i[10]=p*C+m*E+h*O+g*A,i[14]=p*w+m*te+h*re+g*ae,i[3]=_*x+v*T+y*ne+b*ie,i[7]=_*S+v*ee+y*D+b*k,i[11]=_*C+v*E+y*O+b*A,i[15]=_*w+v*te+y*re+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,ee=u*h-d*m,E=u*g-f*m,te=d*g-f*h,ne=_*te-v*E+y*ee+b*T-x*w+S*C;if(ne===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/ne;return e[0]=(o*te-s*E+c*ee)*D,e[1]=(r*E-n*te-i*ee)*D,e[2]=(m*S-h*x+g*b)*D,e[3]=(d*x-u*S-f*b)*D,e[4]=(s*T-a*te-c*w)*D,e[5]=(t*te-r*T+i*w)*D,e[6]=(h*y-p*S-g*v)*D,e[7]=(l*S-d*y+f*v)*D,e[8]=(a*E-o*T+c*C)*D,e[9]=(n*T-t*E-i*C)*D,e[10]=(p*x-m*y+g*_)*D,e[11]=(u*y-l*x-f*_)*D,e[12]=(o*w-a*ee-s*C)*D,e[13]=(t*ee-n*w+r*C)*D,e[14]=(m*v-p*b-h*_)*D,e[15]=(l*b-u*v+d*_)*D,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=lr.set(r[0],r[1],r[2]).length(),o=lr.set(r[4],r[5],r[6]).length(),s=lr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ur.copy(this);let c=1/a,l=1/o,u=1/s;return ur.elements[0]*=c,ur.elements[1]*=c,ur.elements[2]*=c,ur.elements[4]*=l,ur.elements[5]*=l,ur.elements[6]*=l,ur.elements[8]*=u,ur.elements[9]*=u,ur.elements[10]*=u,t.setFromRotationMatrix(ur),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new z,ur=new cr,dr=new z(0,0,0),fr=new z(1,1,1),pr=new z,mr=new z,hr=new z,gr=new cr,_r=new pn,vr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-cn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(cn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(cn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _r.setFromEuler(this),this.setFromQuaternion(_r,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vr.DEFAULT_ORDER=`XYZ`;var yr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},br=0,xr=new z,Sr=new pn,Cr=new cr,wr=new z,Tr=new z,Er=new z,ei=new pn,ti=new z(1,0,0),ni=new z(0,1,0),ri=new z(0,0,1),ii={type:`added`},ai={type:`removed`},oi={type:`childadded`,child:null},si={type:`childremoved`,child:null},ci=class e extends nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:br++}),this.uuid=sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new vr,r=new pn,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new cr},normalMatrix:{value:new B}}),this.matrix=new cr,this.matrixWorld=new cr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(ti,e)}rotateY(e){return this.rotateOnAxis(ni,e)}rotateZ(e){return this.rotateOnAxis(ri,e)}translateOnAxis(e,t){return xr.copy(e).applyQuaternion(this.quaternion),this.position.add(xr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ti,e)}translateY(e){return this.translateOnAxis(ni,e)}translateZ(e){return this.translateOnAxis(ri,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wr.copy(e):wr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cr.lookAt(Tr,wr,this.up):Cr.lookAt(wr,Tr,this.up),this.quaternion.setFromRotationMatrix(Cr),r&&(Cr.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(Cr),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?L(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Er),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,ei,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ci.DEFAULT_UP=new z(0,1,0),ci.DEFAULT_MATRIX_AUTO_UPDATE=!0,ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=class extends ci{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ui={type:`move`},di=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ui)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new li;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pi={h:0,s:0,l:0},mi={h:0,s:0,l:0};function hi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var gi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=yn.workingColorSpace){return this.r=e,this.g=t,this.b=n,yn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=yn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=cn(t,0,1),n=cn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hi(i,r,e+1/3),this.g=hi(i,r,e),this.b=hi(i,r,e-1/3)}return yn.colorSpaceToWorking(this,r),this}setStyle(e,t=_t){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=fi[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return yn.workingToColorSpace(_i.copy(this),e),Math.round(cn(_i.r*255,0,255))*65536+Math.round(cn(_i.g*255,0,255))*256+Math.round(cn(_i.b*255,0,255))}getHexString(e=_t){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yn.workingColorSpace){yn.workingToColorSpace(_i.copy(this),t);let n=_i.r,r=_i.g,i=_i.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=yn.workingColorSpace){return yn.workingToColorSpace(_i.copy(this),t),e.r=_i.r,e.g=_i.g,e.b=_i.b,e}getStyle(e=_t){yn.workingToColorSpace(_i.copy(this),e);let t=_i.r,n=_i.g,r=_i.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(mi);let n=ln(pi.h,mi.h,t),r=ln(pi.s,mi.s,t),i=ln(pi.l,mi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new gi;gi.NAMES=fi;var vi=class extends ci{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vr,this.environmentIntensity=1,this.environmentRotation=new vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new z,bi=new z,xi=new z,Si=new z,Ci=new z,wi=new z,Ti=new z,Ei=new z,ea=new z,ta=new z,na=new rr,ra=new rr,ia=new rr,aa=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yi.subVectors(e,t),r.cross(yi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){yi.subVectors(r,t),bi.subVectors(n,t),xi.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(bi),s=yi.dot(xi),c=bi.dot(bi),l=bi.dot(xi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Si)!==null&&Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Si)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Si.x),s.addScaledVector(a,Si.y),s.addScaledVector(o,Si.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return na.setScalar(0),ra.setScalar(0),ia.setScalar(0),na.fromBufferAttribute(e,t),ra.fromBufferAttribute(e,n),ia.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(na,i.x),a.addScaledVector(ra,i.y),a.addScaledVector(ia,i.z),a}static isFrontFacing(e,t,n,r){return yi.subVectors(n,t),bi.subVectors(e,t),yi.cross(bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),yi.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ci.subVectors(r,n),wi.subVectors(i,n),Ei.subVectors(e,n);let s=Ci.dot(Ei),c=wi.dot(Ei);if(s<=0&&c<=0)return t.copy(n);ea.subVectors(e,r);let l=Ci.dot(ea),u=wi.dot(ea);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ci,a);ta.subVectors(e,i);let f=Ci.dot(ta),p=wi.dot(ta);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ti.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ti,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ci,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oa=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ca.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ca.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ca.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ca):ca.fromBufferAttribute(r,t),ca.applyMatrix4(e.matrixWorld),this.expandByPoint(ca);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ca),ca.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),_a.subVectors(this.max,ga),ua.subVectors(e.a,ga),da.subVectors(e.b,ga),fa.subVectors(e.c,ga),pa.subVectors(da,ua),ma.subVectors(fa,da),ha.subVectors(ua,fa);let t=[0,-pa.z,pa.y,0,-ma.z,ma.y,0,-ha.z,ha.y,pa.z,0,-pa.x,ma.z,0,-ma.x,ha.z,0,-ha.x,-pa.y,pa.x,0,-ma.y,ma.x,0,-ha.y,ha.x,0];return!ba(t,ua,da,fa,_a)||(t=[1,0,0,0,1,0,0,0,1],!ba(t,ua,da,fa,_a))?!1:(va.crossVectors(pa,ma),t=[va.x,va.y,va.z],ba(t,ua,da,fa,_a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ca).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ca).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sa=[new z,new z,new z,new z,new z,new z,new z,new z],ca=new z,la=new oa,ua=new z,da=new z,fa=new z,pa=new z,ma=new z,ha=new z,ga=new z,_a=new z,va=new z,ya=new z;function ba(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ya.fromArray(e,a);let o=i.x*Math.abs(ya.x)+i.y*Math.abs(ya.y)+i.z*Math.abs(ya.z),s=t.dot(ya),c=n.dot(ya),l=r.dot(ya);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var xa=new z,Sa=new R,Ca=0,wa=class extends nn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ca++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=xt,this.updateRanges=[],this.gpuType=v,this.version=0,this._normalizationScale=e===void 0?void 0:un(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix4(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyNormalMatrix(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.transformDirection(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.round(e*t)}},Ta=class extends wa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ea=class extends wa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},eo=class extends wa{constructor(e,t,n){super(new Float32Array(e),t,n)}},to=new oa,no=new z,ro=new z,io=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?to.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(no,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(ro)),this.expandByPoint(no.copy(e.center).sub(ro)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ao=0,oo=new cr,so=new ci,co=new z,lo=new oa,uo=new oa,fo=new z,po=class e extends nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ao++}),this.uuid=sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ea:Ta)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oo.makeRotationFromQuaternion(e),this.applyMatrix4(oo),this}rotateX(e){return oo.makeRotationX(e),this.applyMatrix4(oo),this}rotateY(e){return oo.makeRotationY(e),this.applyMatrix4(oo),this}rotateZ(e){return oo.makeRotationZ(e),this.applyMatrix4(oo),this}translate(e,t,n){return oo.makeTranslation(e,t,n),this.applyMatrix4(oo),this}scale(e,t,n){return oo.makeScale(e,t,n),this.applyMatrix4(oo),this}lookAt(e){return so.lookAt(e),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new eo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,lo.min),this.boundingBox.expandByPoint(fo),fo.addVectors(this.boundingBox.max,lo.max),this.boundingBox.expandByPoint(fo)):(this.boundingBox.expandByPoint(lo.min),this.boundingBox.expandByPoint(lo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(lo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(lo.min,uo.min),lo.expandByPoint(fo),fo.addVectors(lo.max,uo.max),lo.expandByPoint(fo)):(lo.expandByPoint(uo.min),lo.expandByPoint(uo.max))}lo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fo.fromBufferAttribute(a,t),o&&(co.fromBufferAttribute(e,t),fo.add(co)),r=Math.max(r,n.distanceToSquared(fo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new wa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new wa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fo.fromBufferAttribute(e,t),fo.normalize(),e.setXYZ(t,fo.x,fo.y,fo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new wa(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},mo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=xt,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ho(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ho(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ho(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=sn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var go=new z,_o=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:un(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)go.fromBufferAttribute(this,t),go.applyMatrix4(e),this.setXYZ(t,go.x,go.y,go.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)go.fromBufferAttribute(this,t),go.applyNormalMatrix(e),this.setXYZ(t,go.x,go.y,go.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)go.fromBufferAttribute(this,t),go.transformDirection(e),this.setXYZ(t,go.x,go.y,go.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Tt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new wa(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Tt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.data.array):Math.round(e*t)}},vo=new z,yo=new z,bo=new B,xo=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vo.subVectors(n,t).cross(yo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(vo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bo.getNormalMatrix(e),r=this.coplanarPoint(vo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},So=0,Co=class extends nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:So++}),this.uuid=sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bt,this.stencilZFail=bt,this.stencilZPass=bt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new xo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},wo=new z,To=new z,Eo=new z,es=new z,t=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wo.copy(this.origin).addScaledVector(this.direction,t),wo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){To.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),es.copy(this.origin).sub(To);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Eo),o=es.dot(this.direction),s=-es.dot(Eo),c=es.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(To).addScaledVector(Eo,d),f}intersectSphere(e,t){if(e.radius<0)return null;wo.subVectors(e.center,this.origin);let n=wo.dot(this.direction),r=wo.dot(wo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,wo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,ee,E,te,ne,D,O,re,ie;if(y>=b&&y>=x?(w=s,E=u,D=p,ie=g,s>=0?(S=c,C=l,T=d,ee=f,te=m,ne=h,O=_,re=v):(S=l,C=c,T=f,ee=d,te=h,ne=m,O=v,re=_)):b>=x?(w=c,E=d,D=m,ie=_,c>=0?(S=l,C=s,T=f,ee=u,te=h,ne=p,O=v,re=g):(S=s,C=l,T=u,ee=f,te=p,ne=h,O=g,re=v)):(w=l,E=f,D=h,ie=v,l>=0?(S=s,C=c,T=u,ee=d,te=p,ne=m,O=g,re=_):(S=c,C=s,T=d,ee=u,te=m,ne=p,O=_,re=g)),w===0)return null;let k=S/w,A=C/w,ae=1/w,oe=T-k*E,se=ee-A*E,j=te-k*D,ce=ne-A*D,M=O-k*ie,le=re-A*ie,ue=M*ce-le*j,de=oe*le-se*M,fe=j*se-ce*oe;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=ae*(ue*E+de*D+fe*ie);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ns=class extends Co{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new gi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rs=new cr,is=new t,as=new io,os=new z,ss=new z,cs=new z,ls=new z,us=new z,ds=new z,fs=new z,ps=new z,ms=class extends ci{constructor(e=new po,t=new ns){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ds.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(us.fromBufferAttribute(s,e),a?ds.addScaledVector(us,r):ds.addScaledVector(us.sub(t),r))}t.add(ds)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),as.copy(n.boundingSphere),as.applyMatrix4(i),is.copy(e.ray).recast(e.near),as.containsPoint(is.origin)===!1&&(is.intersectSphere(as,os)===null||is.origin.distanceToSquared(os)>(e.far-e.near)**2)||(rs.copy(i).invert(),is.copy(e.ray).applyMatrix4(rs),(n.boundingBox===null||is.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=hs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=hs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=hs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=hs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function hs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ss),e.getVertexPosition(c,cs),e.getVertexPosition(l,ls);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ps.copy(s),ps.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ps);return c<n.near||c>n.far?null:{distance:c,point:ps.clone(),object:e}}(e,t,n,r,ss,cs,ls,fs);if(u){let e=new z;aa.getBarycoord(fs,ss,cs,ls,e),i&&(u.uv=aa.getInterpolatedAttribute(i,s,c,l,e,new R)),a&&(u.uv1=aa.getInterpolatedAttribute(a,s,c,l,e,new R)),o&&(u.normal=aa.getInterpolatedAttribute(o,s,c,l,e,new z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new z,materialIndex:0};aa.getNormal(ss,cs,ls,t.normal),u.face=t,u.barycoord=e}return u}var gs=class extends nr{constructor(e=null,t=1,n=1,r,i,a,s,c,l=o,u=o,d,f){super(null,a,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_s=class extends wa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vs=new io,ys=new R(.5,.5),bs=new z,xs=class{constructor(e=new xo,t=new xo,n=new xo,r=new xo,i=new xo,a=new xo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=St,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){return vs.center.set(0,0,0),vs.radius=.7071067811865476+ys.distanceTo(e.center),vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(bs.x=r.normal.x>0?e.max.x:e.min.x,bs.y=r.normal.y>0?e.max.y:e.min.y,bs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ss=new cr,Cs=class e{constructor(){this.coordinateSystem=St,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ss.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new xs),n[e].setFromProjectionMatrix(Ss,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new xs),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ws=class extends Co{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new gi(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ts=new cr,Es=new t,ec=new io,tc=new z,nc=class extends ci{constructor(e=new po,t=new ws){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(r),ec.radius+=i,e.ray.intersectsSphere(ec)===!1)return;Ts.copy(r).invert(),Es.copy(e.ray).applyMatrix4(Ts);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);tc.fromBufferAttribute(l,n),rc(tc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)tc.fromBufferAttribute(l,a),rc(tc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function rc(e,t,n,r,i,a,o){let s=Es.distanceSqToPoint(e);if(s<n){let n=new z;Es.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ic=class extends nr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ac=class extends nr{constructor(e,t,n=_,r,i,a,s=o,c=o,l,u=te,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oc=class extends ac{constructor(e,t=_,n=301,r,i,a=o,s=o,c,l=te){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sc=class extends nr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cc=class e extends po{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new eo(c,3)),this.setAttribute(`normal`,new eo(l,3)),this.setAttribute(`uv`,new eo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,ee=0,E=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)E[e]=(s*v-b)*r,E[t]=o*i,E[n]=S,c.push(E.x,E.y,E.z),E[e]=0,E[t]=0,E[n]=m>0?1:-1,l.push(E.x,E.y,E.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),ee+=6}o.addGroup(f,ee,_),f+=ee,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},lc=class e extends po{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new R;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new eo(a,3)),this.setAttribute(`normal`,new eo(o,3)),this.setAttribute(`uv`,new eo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},uc=class e extends po{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new eo(u,3)),this.setAttribute(`normal`,new eo(d,3)),this.setAttribute(`uv`,new eo(f,2));function _(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dc=class e extends po{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new eo(i,3)),this.setAttribute(`normal`,new eo(i.slice(),3)),this.setAttribute(`uv`,new eo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},fc=class e extends dc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},pc=class e extends po{constructor(e=[new R(0,-.5),new R(.5,0),new R(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=cn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new z,d=new R,f=new z,p=new z,m=new z,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new eo(a,3)),this.setAttribute(`uv`,new eo(o,2)),this.setAttribute(`normal`,new eo(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},mc=class e extends po{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new eo(p,3)),this.setAttribute(`normal`,new eo(m,3)),this.setAttribute(`uv`,new eo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hc=class e extends po{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new eo(p,3)),this.setAttribute(`normal`,new eo(m,3)),this.setAttribute(`uv`,new eo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},gc=class e extends po{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new eo(c,3)),this.setAttribute(`normal`,new eo(l,3)),this.setAttribute(`uv`,new eo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function _c(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(yc(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(yc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=_c(e[n]);for(let e in r)t[e]=r[e]}return t}function yc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function bc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:yn.workingColorSpace}var xc={clone:_c,merge:n},Sc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wc=class extends Co{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sc,this.fragmentShader=Cc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_c(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new gi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new rr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new cr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tc=class extends wc{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ec=class extends Co{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=gt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends Co{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function nl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var rl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},il=class extends rl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mt,endingEnd:mt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ht:i=e,o=2*t-n;break;case P:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ht:a=e,s=2*n-t;break;case P:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},al=class extends rl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ol=class extends rl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},sl=class extends rl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ul(n,t,g,y,r);i[p]=cl(x,o,_,b,m)}return i}};function cl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ll(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ul(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=cl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ll(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var dl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=tl(t,this.TimeBufferType),this.values=tl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tl(e.times,Array),values:tl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),nl(e.settings)&&(n.settings={inTangents:tl(e.settings.inTangents,Array),outTangents:tl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dt:t=this.InterpolantFactoryMethodDiscrete;break;case ft:t=this.InterpolantFactoryMethodLinear;break;case N:t=this.InterpolantFactoryMethodSmooth;break;case pt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dt;case this.InterpolantFactoryMethodLinear:return ft;case this.InterpolantFactoryMethodSmooth:return N;case this.InterpolantFactoryMethodBezier:return pt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;nl(this.settings)&&(fl(this.settings.inTangents,e),fl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;nl(this.settings)&&(pl(this.settings.inTangents,e),pl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===N,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,nl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function fl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function pl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}dl.prototype.ValueTypeName=``,dl.prototype.TimeBufferType=Float32Array,dl.prototype.ValueBufferType=Float32Array,dl.prototype.DefaultInterpolation=ft;var r=class extends dl{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=dt,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends dl{constructor(e,t,n,r){super(e,t,n,r)}};hl.prototype.ValueTypeName=`color`;var gl=class extends dl{constructor(e,t,n,r){super(e,t,n,r)}};gl.prototype.ValueTypeName=`number`;var _l=class extends rl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pn.slerpFlat(i,0,a,c-o,a,c,s);return i}},vl=class extends dl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}};vl.prototype.ValueTypeName=`quaternion`,vl.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends dl{constructor(e,t,n){super(e,t,n)}};yl.prototype.ValueTypeName=`string`,yl.prototype.ValueBufferType=Array,yl.prototype.DefaultInterpolation=dt,yl.prototype.InterpolantFactoryMethodLinear=void 0,yl.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends dl{constructor(e,t,n,r){super(e,t,n,r)}};bl.prototype.ValueTypeName=`vector`;var xl=new z,Sl=new pn,Cl=new z,wl=class extends ci{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new cr,this.projectionMatrix=new cr,this.projectionMatrixInverse=new cr,this.coordinateSystem=St,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xl,Sl,Cl),Cl.x===1&&Cl.y===1&&Cl.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,Sl,Cl.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(xl,Sl,Cl),Cl.x===1&&Cl.y===1&&Cl.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,Sl,Cl.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Tl=new z,El=new R,eu=new R,tu=class extends wl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=on*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(an*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return on*2*Math.atan(Math.tan(an*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tl.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tl.x,Tl.y).multiplyScalar(-e/Tl.z),Tl.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tl.x,Tl.y).multiplyScalar(-e/Tl.z)}getViewSize(e,t){return this.getViewBounds(e,El,eu),t.subVectors(eu,El)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(an*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nu=class extends wl{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ru=class extends po{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},iu=-90,au=1,ou=class extends ci{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new tu(iu,au,e,t);r.layers=this.layers,this.add(r);let i=new tu(iu,au,e,t);i.layers=this.layers,this.add(i);let a=new tu(iu,au,e,t);a.layers=this.layers,this.add(a);let o=new tu(iu,au,e,t);o.layers=this.layers,this.add(o);let s=new tu(iu,au,e,t);s.layers=this.layers,this.add(s);let c=new tu(iu,au,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},su=class extends tu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},cu=RegExp(`[\\[\\]\\.:\\/]`,`g`),lu=`[^\\[\\]\\.:\\/]`,uu=`((?:WC+[\\/:])*)`.replace(`WC`,lu),du=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,lu),fu=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,lu),pu=RegExp(`^`+uu+`([^\\[\\]:\\/]+)?`+du+fu+`$`),mu=[`material`,`materials`,`bones`,`map`],hu=class{constructor(e,t,n){let r=n||gu.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gu=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(cu,``)}static parseTrackName(e){let t=pu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);mu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gu.Composite=hu,gu.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gu.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gu.prototype.GetterByBindingType=[gu.prototype._getValue_direct,gu.prototype._getValue_array,gu.prototype._getValue_arrayElement,gu.prototype._getValue_toArray],gu.prototype.SetterByBindingTypeAndVersioning=[[gu.prototype._setValue_direct,gu.prototype._setValue_direct_setNeedsUpdate,gu.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gu.prototype._setValue_array,gu.prototype._setValue_array_setNeedsUpdate,gu.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gu.prototype._setValue_arrayElement,gu.prototype._setValue_arrayElement_setNeedsUpdate,gu.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gu.prototype._setValue_fromArray,gu.prototype._setValue_fromArray_setNeedsUpdate,gu.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _u=class extends mo{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function vu(e,t,n,r){let i=function(e){switch(e){case f:case p:return{byteLength:1,components:1};case h:case m:case y:return{byteLength:2,components:1};case b:case x:return{byteLength:2,components:4};case _:case g:case v:return{byteLength:4,components:1};case C:case w:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case T:return e*t;case D:case O:return e*t/i.components*i.byteLength;case re:case ie:return e*t*2/i.components*i.byteLength;case ee:return e*t*3/i.components*i.byteLength;case E:case k:return e*t*4/i.components*i.byteLength;case A:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ce:case le:return Math.max(e,16)*Math.max(t,8)/4;case j:case M:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case he:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case it:case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lt:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function yu(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function bu(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var xu={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},V={common:{diffuse:{value:new gi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gi(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new gi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new gi(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},Su={basic:{uniforms:n([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:xu.meshbasic_vert,fragmentShader:xu.meshbasic_frag},lambert:{uniforms:n([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new gi(0)},envMapIntensity:{value:1}}]),vertexShader:xu.meshlambert_vert,fragmentShader:xu.meshlambert_frag},phong:{uniforms:n([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new gi(0)},specular:{value:new gi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xu.meshphong_vert,fragmentShader:xu.meshphong_frag},standard:{uniforms:n([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new gi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xu.meshphysical_vert,fragmentShader:xu.meshphysical_frag},toon:{uniforms:n([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new gi(0)}}]),vertexShader:xu.meshtoon_vert,fragmentShader:xu.meshtoon_frag},matcap:{uniforms:n([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:xu.meshmatcap_vert,fragmentShader:xu.meshmatcap_frag},points:{uniforms:n([V.points,V.fog]),vertexShader:xu.points_vert,fragmentShader:xu.points_frag},dashed:{uniforms:n([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xu.linedashed_vert,fragmentShader:xu.linedashed_frag},depth:{uniforms:n([V.common,V.displacementmap]),vertexShader:xu.depth_vert,fragmentShader:xu.depth_frag},normal:{uniforms:n([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:xu.meshnormal_vert,fragmentShader:xu.meshnormal_frag},sprite:{uniforms:n([V.sprite,V.fog]),vertexShader:xu.sprite_vert,fragmentShader:xu.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xu.background_vert,fragmentShader:xu.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:xu.backgroundCube_vert,fragmentShader:xu.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xu.cube_vert,fragmentShader:xu.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xu.equirect_vert,fragmentShader:xu.equirect_frag},distance:{uniforms:n([V.common,V.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xu.distance_vert,fragmentShader:xu.distance_frag},shadow:{uniforms:n([V.lights,V.fog,{color:{value:new gi(0)},opacity:{value:1}}]),vertexShader:xu.shadow_vert,fragmentShader:xu.shadow_frag}};Su.physical={uniforms:n([Su.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new gi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new gi(0)},specularColor:{value:new gi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:xu.meshphysical_vert,fragmentShader:xu.meshphysical_frag};var Cu={r:0,b:0,g:0},wu=new cr,Tu=new B;Tu.set(-1,0,0,0,1,0,0,0,1);function Eu(e,t,n,r,i,a){let o=new gi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(Cu,bc(e)),n.buffers.color.setClear(Cu.r,Cu.g,Cu.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ms(new cc(1,1,1),new wc({name:`BackgroundCubeMaterial`,uniforms:_c(Su.backgroundCube.uniforms),vertexShader:Su.backgroundCube.vertexShader,fragmentShader:Su.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wu.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Tu),l.material.toneMapped=yn.getTransfer(i.colorSpace)!==yt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ms(new mc(2,2),new wc({name:`BackgroundMaterial`,uniforms:_c(Su.background.uniforms),vertexShader:Su.background.vertexShader,fragmentShader:Su.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=yn.getTransfer(i.colorSpace)!==yt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function ed(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function td(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function nd(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function rd(e){let t=this,n=null,r=0,i=!1,a=!1,o=new xo,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var id=class extends ar{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ic(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new cc(5,5,5),i=new wc({name:`CubemapFromEquirect`,uniforms:_c(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ms(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=l),new ou(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ad=256,od=3,sd=20,cd=256,ld=16,ud=3,dd=new z,fd=new gi,pd=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ou(1,10,null),this._boxMesh=new ms(new cc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=dd}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(fd));let h=new ou(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ad,function(e){return 2**Math.floor(Math.log(e)/Math.LN2)}(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ad:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=md(e,!1,!1),n=Math.log2(e)-od;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=md(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hd(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cd}u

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
	`),this._integrationMaterial=hd(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ld}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ld);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ud)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(cd*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hd(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sd}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function md(e,t,n){return new id(e,{minFilter:d,generateMipmaps:t,type:y,colorSpace:F,depthBuffer:n})}function hd(e,t,n){return new wc({name:e,uniforms:t,vertexShader:xu.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gd(){return hd(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function _d(){return hd(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vd(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new pd(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new pd(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new id(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function yd(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&en(`WebGLRenderer: `+e+` extension not supported.`),t}}}function bd(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ea:Ta)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function xd(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Sd(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function Cd(e,t,n){let r=new WeakMap,i=new rr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new or(h,p,m,u);g.type=v,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:g,size:new R(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function wd(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Td={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ed(e,t,n,r,i,a){let o=new ar(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new po;u.setAttribute(`position`,new eo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new eo([0,2,0,0,2,0],2));let d=new Tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ms(u,d),p=new nu(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new ar(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}),c=new ar(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ac(t,n),a===!0&&(l.format=ne,l.type=S)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},yn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Td[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ef=new nr,tf=new ac(1,1),nf=new oc(1),rf=new or,af=new e,of=new ic,sf=[],cf=[],lf=new Float32Array(16),uf=new Float32Array(9),df=new Float32Array(4);function ff(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=sf[i];if(a===void 0&&(a=new Float32Array(i),sf[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function pf(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function mf(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function hf(e,t){let n=cf[t];n===void 0&&(n=new Int32Array(t),cf[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function gf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _f(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pf(n,t))return;e.uniform2fv(this.addr,t),mf(n,t)}}function vf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(pf(n,t))return;e.uniform3fv(this.addr,t),mf(n,t)}}function yf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pf(n,t))return;e.uniform4fv(this.addr,t),mf(n,t)}}function bf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pf(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),mf(n,t)}else{if(pf(n,r))return;df.set(r),e.uniformMatrix2fv(this.addr,!1,df),mf(n,r)}}function xf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pf(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),mf(n,t)}else{if(pf(n,r))return;uf.set(r),e.uniformMatrix3fv(this.addr,!1,uf),mf(n,r)}}function Sf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pf(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),mf(n,t)}else{if(pf(n,r))return;lf.set(r),e.uniformMatrix4fv(this.addr,!1,lf),mf(n,r)}}function Cf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function wf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pf(n,t))return;e.uniform2iv(this.addr,t),mf(n,t)}}function Tf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pf(n,t))return;e.uniform3iv(this.addr,t),mf(n,t)}}function Ef(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pf(n,t))return;e.uniform4iv(this.addr,t),mf(n,t)}}function ep(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function tp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pf(n,t))return;e.uniform2uiv(this.addr,t),mf(n,t)}}function np(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pf(n,t))return;e.uniform3uiv(this.addr,t),mf(n,t)}}function rp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pf(n,t))return;e.uniform4uiv(this.addr,t),mf(n,t)}}function ip(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ap(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ip(tf):ef,n.setTexture2D(t||a,i)}function op(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||af,i)}function sp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ip(nf):of,n.setTextureCube(t||a,i)}function cp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||rf,i)}function lp(e,t){e.uniform1fv(this.addr,t)}function up(e,t){let n=ff(t,this.size,2);e.uniform2fv(this.addr,n)}function dp(e,t){let n=ff(t,this.size,3);e.uniform3fv(this.addr,n)}function fp(e,t){let n=ff(t,this.size,4);e.uniform4fv(this.addr,n)}function pp(e,t){let n=ff(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function mp(e,t){let n=ff(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hp(e,t){let n=ff(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function gp(e,t){e.uniform1iv(this.addr,t)}function _p(e,t){e.uniform2iv(this.addr,t)}function vp(e,t){e.uniform3iv(this.addr,t)}function yp(e,t){e.uniform4iv(this.addr,t)}function bp(e,t){e.uniform1uiv(this.addr,t)}function xp(e,t){e.uniform2uiv(this.addr,t)}function Sp(e,t){e.uniform3uiv(this.addr,t)}function Cp(e,t){e.uniform4uiv(this.addr,t)}function wp(e,t,n){let r=this.cache,i=t.length,a=hf(n,i),o;pf(r,a)||(e.uniform1iv(this.addr,a),mf(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ip(tf):ef;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Tp(e,t,n){let r=this.cache,i=t.length,a=hf(n,i);pf(r,a)||(e.uniform1iv(this.addr,a),mf(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||af,a[e])}function Ep(e,t,n){let r=this.cache,i=t.length,a=hf(n,i),o;pf(r,a)||(e.uniform1iv(this.addr,a),mf(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ip(nf):of;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function em(e,t,n){let r=this.cache,i=t.length,a=hf(n,i);pf(r,a)||(e.uniform1iv(this.addr,a),mf(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||rf,a[e])}var tm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return gf;case 35664:return _f;case 35665:return vf;case 35666:return yf;case 35674:return bf;case 35675:return xf;case 35676:return Sf;case 5124:case 35670:return Cf;case 35667:case 35671:return wf;case 35668:case 35672:return Tf;case 35669:case 35673:return Ef;case 5125:return ep;case 36294:return tp;case 36295:return np;case 36296:return rp;case 35678:case 36198:case 36298:case 36306:case 35682:return ap;case 35679:case 36299:case 36307:return op;case 35680:case 36300:case 36308:case 36293:return sp;case 36289:case 36303:case 36311:case 36292:return cp}}(t.type)}},nm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return lp;case 35664:return up;case 35665:return dp;case 35666:return fp;case 35674:return pp;case 35675:return mp;case 35676:return hp;case 5124:case 35670:return gp;case 35667:case 35671:return _p;case 35668:case 35672:return vp;case 35669:case 35673:return yp;case 5125:return bp;case 36294:return xp;case 36295:return Sp;case 36296:return Cp;case 35678:case 36198:case 36298:case 36306:case 35682:return wp;case 35679:case 36299:case 36307:return Tp;case 35680:case 36300:case 36308:case 36293:return Ep;case 36289:case 36303:case 36311:case 36292:return em}}(t.type)}},rm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},im=/(\w+)(\])?(\[|\.)?/g;function am(e,t){e.seq.push(t),e.map[t.id]=t}function om(e,t,n){let r=e.name,i=r.length;for(im.lastIndex=0;;){let a=im.exec(r),o=im.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){am(n,l===void 0?new tm(s,e,t):new nm(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new rm(s),am(n,e)),n=e}}}var sm=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);om(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function cm(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var lm=37297,um=0,dm=new B;function fm(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var pm={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},mm=new z;function hm(e){return e!==``}function gm(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _m(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ym(e){return e.replace(vm,bm)}function bm(e,t){let n=xu[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ym(n)}var xm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sm(e){return e.replace(xm,Cm)}function Cm(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function wm(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Tm={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Em={302:`ENVMAP_MODE_REFRACTION`},eh={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function th(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Tm[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Em[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:eh[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(hm).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(hm).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(hm).join(`
`)).length>0&&(g+=`
`)):(h=[wm(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(hm).join(`
`),g=[wm(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:xu.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=pm[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,xu.colorspace_pars_fragment,function(e,t){let n=function(e){yn._getMatrix(dm,yn.workingColorSpace,e);let t=`mat3( ${dm.elements.map(e=>e.toFixed(4))} )`;switch(yn.getTransfer(e)){case vt:return[t,`LinearTransferOETF`];case yt:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(yn.getLuminanceCoefficients(mm),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${mm.x.toFixed(4)}, ${mm.y.toFixed(4)}, ${mm.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(hm).join(`
`)),o=ym(o),o=gm(o,n),o=_m(o,n),s=ym(s),s=gm(s,n),s=_m(s,n),o=Sm(o),s=Sm(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=cm(i,i.VERTEX_SHADER,v),x=cm(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=fm(i,b,`vertex`),n=fm(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new sm(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,lm)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=um++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var nh=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ih(e),t.set(e,n)),n}},ih=class{constructor(e){this.id=nh++,this.code=e,this.usedTimes=0}};function ah(e,t,n,r,i,a){let o=new yr,s=new rh,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,ee=0,E,te,ne,D;if(v.morphAttributes.position!==void 0&&(ee=1),v.morphAttributes.normal!==void 0&&(ee=2),v.morphAttributes.color!==void 0&&(ee=3),S){let e=Su[S];E=e.vertexShader,te=e.fragmentShader}else{E=i.vertexShader,te=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ne=e.id,D=t.id}let O=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),ie=m.isInstancedMesh===!0,k=m.isBatchedMesh===!0,A=!!i.map,ae=!!i.matcap,oe=!!x,se=oe&&x.isPMREMTexture===!0,j=!!i.aoMap,ce=!!i.lightMap,M=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,dt=i.alphaTest>0,ft=!!i.alphaHash,N=!!i.extensions,pt=0;i.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(pt=e.toneMapping);let mt=se?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ht={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:te,defines:i.defines,customVertexShaderID:ne,customFragmentShaderID:D,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:k,batchingColor:k&&m._colorsTexture!==null,instancing:ie,instancingColor:ie&&m.instanceColor!==null,instancingMorph:ie&&m.morphTexture!==null,outputColorSpace:O===null?e.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:yn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:A,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapPMREM:se,envMapMaxLod:se?mt.length-1:null,envMapSize:se?mt[0].width:null,aoMap:j,lightMap:ce,bumpMap:M,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:ft,combine:i.combine,mapUv:A&&p(i.map.channel),aoMapUv:j&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:M&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(A||ut),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:ee,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:pt,decodeVideoTexture:A&&i.map.isVideoTexture===!0&&yn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&yn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:N&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(N&&i.extensions.multiDraw===!0||k)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Su[t];n=xc.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new th(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function oh(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function sh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ch(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lh(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||sh),r.length>1&&r.sort(t||ch),i.length>1&&i.sort(t||ch)}}}function uh(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new lh,e.set(t,[i])):n>=r.length?(i=new lh,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function dh(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new gi};break;case`SpotLight`:n={position:new z,direction:new z,color:new gi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new gi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new gi,groundColor:new gi};break;case`RectAreaLight`:n={color:new gi,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}var fh=0;function ph(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function mh(e){let t=new dh,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new cr,o=new cr;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ph);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,ee=null;if(S.shadow&&S.shadow.map&&(ee=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=ee;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=ee,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=ee,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=ee,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=V.LTC_FLOAT_1,r.rectAreaLTC2=V.LTC_FLOAT_2):(r.rectAreaLTC1=V.LTC_HALF_1,r.rectAreaLTC2=V.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=fh++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function hh(e){let t=new mh(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function gh(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new hh(e),t.set(n,[a])):r>=i.length?(a=new hh(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _h=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vh=`uniform sampler2D shadow_pass;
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
}`,yh=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],bh=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],xh=new cr,Sh=new z,Ch=new z;function wh(e,t,n){let r=new xs,i=new R,a=new R,s=new rr,c=new Ec,u=new el,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new wc({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:_h,fragmentShader:vh}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new po;g.setAttribute(`position`,new wa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ms(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){I(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ar(i.x,i.y,{format:re,type:y,minFilter:l,magFilter:l,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ac(i.x,i.y,v),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=te,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o}else d.isPointLight?(p.map=new id(i.x),p.map.depthTexture=new oc(i.x,_)):(p.map=new ar(i.x,i.y),p.map.depthTexture=new ac(i.x,i.y,_)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=te,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Sh.setFromMatrixPosition(d.matrixWorld),e.position.copy(Sh),Ch.copy(e.position),Ch.add(yh[t]),e.up.copy(bh[t]),e.lookAt(Ch),e.updateMatrixWorld(),n.makeTranslation(-Sh.x,-Sh.y,-Sh.z),xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(xh,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new ar(i.x,i.y,{format:re,type:y}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,ee)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function ee(e){e.target.removeEventListener(`dispose`,ee);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Th(e,t){let n=new function(){let t=!1,n=new rr,r=null,i=new rr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?M(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?M(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new gi(0,0,0),S=0,C=!1,w=null,T=null,ee=null,E=null,te=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,O=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),D=O>=2):(O=parseFloat(/^WebGL (\d)/.exec(re)[1]),D=O>=1);let ie=null,k={},A=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new rr().fromArray(A),se=new rr().fromArray(ae);function j(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=j(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=j(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=j(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=j(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),M(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),M(e.CULL_FACE),fe(0);function M(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(M(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(M(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(M(e.POLYGON_OFFSET_FILL),(E!==n||te!==i)&&(E=n,te=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:M,disable:le,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):M(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?M(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==ee&&(D&&e.lineWidth(t),ee=t)},setPolygonOffset:he,setScissorTest:function(t){t?M(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ne-1),ie!==t&&(e.activeTexture(t),ie=t)},bindTexture:function(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+ne-1:ie);let i=k[r];i===void 0&&(i={type:void 0,texture:void 0},k[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=k[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ie=null,k={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new gi(0,0,0),S=0,C=!1,w=null,T=null,ee=null,E=null,te=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Eh(e,t,n,r,f,p,m){let h=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,g=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),_=new R,v=new WeakMap,y=new Set,b,x=new WeakMap,S=new Set,C=new FinalizationRegistry(e=>S.delete(e)),w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function T(e,t){return w?new OffscreenCanvas(e,t):Ct(`canvas`)}function ee(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=T(n,a));let o=t?T(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function te(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?vt:yn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function re(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ie(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=new WeakRef(e);r.get(e).__ref=t,S.add(t),C.register(e,t,t)}function A(e){let t=r.get(e).__ref;t!==void 0&&(S.delete(t),C.unregister(t))}function ae(e){se(e.target)}function oe(e){j(e.target)}function se(e){e.removeEventListener(`dispose`,ae),A(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=x.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ce(e),Object.keys(i).length===0&&x.delete(n)}r.remove(e)}(e),e.isVideoTexture&&v.delete(e),e.isHTMLTexture&&y.delete(e)}function j(t){t.removeEventListener(`dispose`,oe),A(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&se(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),m.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ce(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=x.get(i);delete a[n.__cacheKey],m.memory.textures--}let M=0;function le(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=m.render.frame;v.get(e)!==t&&(v.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ue(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=he(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=yn.getPrimaries(yn.workingColorSpace),r=i.colorSpace===``?null:yn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,d=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!d?m[e]=ee(i.image[e],!0,f.maxCubemapSize):m[e]=d?i.image[e].image:i.image[e],m[e]=Te(i,m[e]);let h=m[0],g=p.convert(i.format,i.colorSpace),_=p.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=ie(i,h),C;if(me(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=re(i.format===ne,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Ee(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(i)&&i.mipmapsAutoUpdate===!0&&te(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let de={[ml]:e.REPEAT,[i]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},fe={[o]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,[c]:e.NEAREST_MIPMAP_LINEAR,[l]:e.LINEAR,[u]:e.LINEAR_MIPMAP_NEAREST,[d]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&I(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,de[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,f.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ae),k(n));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},m.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=he(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=yn.getPrimaries(yn.workingColorSpace),r=i.colorSpace===``?null:yn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=ee(i.image,!1,f.maxTextureSize);t=Te(i,t);let r=p.convert(i.format,i.colorSpace),u=p.convert(i.type),d=O(i.internalFormat,r,u,i.normalized,i.colorSpace,i.isVideoTexture);me(o,i);let m,h=i.mipmaps,g=i.isVideoTexture!==!0,_=l.__version===void 0||s===!0,v=c.dataReady,b=ie(i,t);if(i.isDepthTexture)d=re(i.format===ne,i.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,d,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,d,t.width,t.height,0,r,u,null));else if(i.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,b,d,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,u,m.data):n.texImage2D(e.TEXTURE_2D,t,d,m.width,m.height,0,r,u,m.data);i.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,b,d,t.width,t.height),v&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,t,r,u)):n.texImage2D(e.TEXTURE_2D,0,d,t.width,t.height,0,r,u,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,d,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(g){if(v){if(i.layerUpdates.size>0){let t=vu(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,d,m.width,m.height,t.depth,0,m.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,u,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,d,m.width,m.height,t.depth,0,r,u,m.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,b,d,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,u,m.data):n.texImage2D(e.TEXTURE_2D,t,d,m.width,m.height,0,r,u,m.data):r===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,d,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,d,t.width,t.height,t.depth),v){if(i.layerUpdates.size>0){let a=vu(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,u,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,u,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,d,t.width,t.height,t.depth,0,r,u,t.data)}else if(i.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,b,d,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,u,t.data)):n.texImage3D(e.TEXTURE_3D,0,d,t.width,t.height,t.depth,0,r,u,t.data);else if(i.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,b,d,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,d,i,a,0,r,u,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),y.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of y)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Ee(h[0]);n.texStorage2D(e.TEXTURE_2D,b,d,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,u,m):n.texImage2D(e.TEXTURE_2D,t,d,r,u,m);i.generateMipmaps=!1}else if(g){if(_){let r=Ee(t);n.texStorage2D(e.TEXTURE_2D,b,d,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,u,t)}else n.texImage2D(e.TEXTURE_2D,0,d,r,u,t);E(i)&&i.mipmapsAutoUpdate===!0&&te(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ve(t,i,a,o,s,c){let l=p.convert(a.format,a.colorSpace),u=p.convert(a.type),d=O(a.internalFormat,l,u,a.normalized,a.colorSpace),f=r.get(i),m=r.get(a);if(m.__renderTarget=i,!f.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),we(i)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,m.__webglTexture,0,Ce(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,m.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=re(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;we(n)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=p.convert(a.format,a.colorSpace),s=p.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);we(n)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ue(i.depthTexture,0):le(i.depthTexture,0);let l=s.__webglTexture,u=Ce(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)we(i)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)we(i)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?be(i.__webglFramebuffer[0],t,0):be(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ye(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(f.maxSamples,e.samples)}function we(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(yn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(_.width=e.naturalWidth||e.width,_.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(_.width=e.displayWidth,_.height=e.displayHeight):(_.width=e.width,_.height=e.height),_}this.allocateTextureUnit=function(){let e=M;return e>=f.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+f.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=le,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ue,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ve(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&xe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,oe),k(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,m.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),m.memory.textures++)}if(t.samples>0&&we(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=p.convert(r.format,r.colorSpace),o=p.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=Ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),me(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ve(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ve(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)?te(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),me(l,o),ve(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),E(o)&&te(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),me(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ve(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ve(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)?te(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&xe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),te(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(we(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),g===!0&&(Se.length=0,Se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Se.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&g){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=we,this.dispose=function(){for(let e of S){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?j(t):se(t))}S.clear(),y.clear()}}function eg(e,t){return{convert:function(n,r=``){let i,a=yn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ng=`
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

}`,rg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wc({vertexShader:tg,fragmentShader:ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ms(new mc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ig=class extends nn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new rg,v={},y=t.getContextAttributes(),b=null,x=null,C=[],w=[],T=new R,ee=null,D=null,O=new tu;O.viewport=new rr;let re=new tu;re.viewport=new rr;let ie=[O,re],k=new su,A=null,ae=null;function oe(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function se(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,se),r.removeEventListener(`inputsourceschange`,j);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}A=null,ae=null,g.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,d=null,u=null,r=null,x=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}function j(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,se),r.addEventListener(`inputsourceschange`,j),y.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?ne:te,a=y.stencil?S:_);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new ar(d.textureWidth,d.textureHeight,{format:E,type:f,depthTexture:new ac(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new ar(p.framebufferWidth,p.framebufferHeight,{format:E,type:f,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),k.near=re.near=O.near=t,k.far=re.far=O.far=n,(A!==k.near||ae!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,ae=k.far),k.layers.mask=e.layers.mask|6,O.layers.mask=k.layers.mask&-5,re.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;ce(k,i);for(let e=0;e<a.length;e++)ce(a[e],i);k.projectionMatrix.copy(O.projectionMatrix),k.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=on*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,k,i)},this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(e){return v[e]};let M=null,le=new yu;le.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=ie[n];o===void 0&&(o=new tu,o.layers.enable(n),o.viewport=new rr,ie[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new sc,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}M&&M(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){M=e},this.dispose=function(){}}},ag=new cr,og=new B;og.set(-1,0,0,0,1,0,0,0,1);function sg(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ag.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(og),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,bc(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function cg(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var lg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ug=null,dg=class{constructor(e={}){let{canvas:t=function(){let e=Ct(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:v=f}=e;this.isWebGLRenderer=!0;let C;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);C=n.getContextAttributes().alpha}else C=o;let w=v,T=new Set([k,ie,O]),ee=new Set([f,_,h,S,b,x]),E=new Uint32Array(4),te=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[]},D=null,A=null,ae=[],oe=[],se=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ce=!1,M=null,le=null,ue=null,de=null;this._outputColorSpace=_t;let fe=0,pe=0,me=null,he=-1,ge=null,_e=new rr,ve=new rr,ye=null,be=new gi(0),xe=0,Se=t.width,Ce=t.height,we=1,Te=null,Ee=null,et=new rr(0,0,Se,Ce),tt=new rr(0,0,Se,Ce),nt=!1,rt=new xs,it=new Cs,at=!1,ot=!1,st=new cr,ct=new z,lt=new rr,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function ft(){return me===null?we:1}let N=n;function pt(e,n){return t.getContext(e,n)}let mt,ht,P,gt,F,vt,yt,bt,xt,wt,Et,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn;try{let e={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:p,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,mn,!1),t.addEventListener(`webglcontextrestored`,hn,!1),t.addEventListener(`webglcontextcreationerror`,B,!1),N===null){let t=`webgl2`;if((N=pt(t,e))===null)throw pt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}R()}catch(e){throw t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,B,!1),L(`WebGLRenderer: `+e.message),e}function R(){mt=new yd(N),mt.init(),un=new eg(N,mt),ht=new nd(N,mt,e,un),P=new Th(N,mt),ht.reversedDepthBuffer&&g&&P.buffers.depth.setReversed(!0),le=N.createFramebuffer(),ue=N.createFramebuffer(),de=N.createFramebuffer(),gt=new Sd(N),F=new oh,vt=new Eh(N,mt,P,F,ht,un,gt),yt=new vd(j),bt=new bu(N),dn=new ed(N,bt),xt=new bd(N,bt,gt,dn),wt=new wd(N,xt,bt,dn,gt),sn=new Cd(N,ht,vt),rn=new rd(F),Et=new ah(j,yt,mt,ht,dn,rn),en=new sg(j,F),tn=new uh,nn=new gh(mt),on=new Eu(j,yt,P,wt,C,c),an=new wh(j,wt,ht),fn=new cg(N,gt,ht,P),cn=new td(N,mt,gt),ln=new xd(N,mt,gt),gt.programs=Et.programs,j.capabilities=ht,j.extensions=mt,j.properties=F,j.renderLists=tn,j.shadowMap=an,j.state=P,j.info=gt}w!==1009&&(se=new Ed(w,t.width,t.height,s,r,a));let pn=new ig(j,N);function mn(e){e.preventDefault(),Tt(`WebGLRenderer: Context Lost.`),ce=!0}function hn(){Tt(`WebGLRenderer: Context Restored.`),ce=!1;let e=gt.autoReset,t=an.enabled,n=an.autoUpdate,r=an.needsUpdate,i=an.type;R(),gt.autoReset=e,an.enabled=t,an.autoUpdate=n,an.needsUpdate=r,an.type=i}function B(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gn(e){let t=e.target;t.removeEventListener(`dispose`,gn),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){Et.releaseProgram(e)}),e.isShaderMaterial&&Et.releaseShaderCache(e))})(e),F.remove(e)}(t)}function _n(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),at===!0&&rn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nr(e,t,r),e.side=0,e.needsUpdate=!0,nr(e,t,r),e.side=2):nr(e,t,r)}this.xr=pn,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(e){e!==void 0&&(we=e,this.setSize(Se,Ce,!1))},this.getSize=function(e){return e.set(Se,Ce)},this.setSize=function(e,n,r=!0){pn.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(Se=e,Ce=n,t.width=Math.floor(e*we),t.height=Math.floor(n*we),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),se!==null&&se.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Se*we,Ce*we).floor()},this.setDrawingBufferSize=function(e,n,r){Se=e,Ce=n,we=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(w===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}se.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(_e)},this.getViewport=function(e){return e.copy(et)},this.setViewport=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),P.viewport(_e.copy(et).multiplyScalar(ft()).round())},this.getScissor=function(e){return e.copy(tt)},this.setScissor=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),P.scissor(ve.copy(tt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(e){P.setScissorTest(nt=e)},this.setOpaqueSort=function(e){Te=e},this.setTransparentSort=function(e){Ee=e},this.getClearColor=function(e){return e.copy(on.getClearColor())},this.setClearColor=function(){on.setClearColor(...arguments)},this.getClearAlpha=function(){return on.getClearAlpha()},this.setClearAlpha=function(){on.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(me!==null){let t=me.texture.format;e=T.has(t)}if(e){let e=me.texture.type,t=ee.has(e),n=on.getClearColor(),r=on.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferuiv(N.COLOR,0,E)):(te[0]=i,te[1]=a,te[2]=o,te[3]=r,N.clearBufferiv(N.COLOR,0,te))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,B,!1),on.dispose(),tn.dispose(),nn.dispose(),vt.dispose(),F.dispose(),yt.dispose(),wt.dispose(),xt.dispose(),dn.dispose(),fn.dispose(),Et.dispose(),pn.dispose(),pn.removeEventListener(`sessionstart`,bn),pn.removeEventListener(`sessionend`,xn),Sn.stop()},this.renderBufferDirect=function(e,t,n,r,a,o){t===null&&(t=ut);let s=a.isMesh&&a.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,a){t.isScene!==!0&&(t=ut),vt.resetTextureUnits();let o=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=me===null?j.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:yn.workingColorSpace,u=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,d=yt.get(r.envMap||s,u),f=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,p=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(_=j.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,b=v===void 0?0:v.length,x=F.get(r),S=A.state.lights;if(at===!0&&(ot===!0||e!==ge)){let t=e===ge&&r.id===he;rn.setState(r,e,t)}let C=!1,w=!1;r.version===x.__version?x.needsLights&&x.lightsStateVersion!==S.state.version||a.isBatchedMesh&&x.batching===!1||!a.isBatchedMesh&&x.batching===!0||a.isBatchedMesh&&x.batchingColor===!0&&a._colorsTexture===null||a.isBatchedMesh&&x.batchingColor===!1&&a._colorsTexture!==null||a.isInstancedMesh&&x.instancing===!1||!a.isInstancedMesh&&x.instancing===!0||a.isSkinnedMesh&&x.skinning===!1||!a.isSkinnedMesh&&x.skinning===!0||a.isInstancedMesh&&x.instancingColor===!0&&a.instanceColor===null||a.isInstancedMesh&&x.instancingColor===!1&&a.instanceColor!==null||a.isInstancedMesh&&x.instancingMorph===!0&&a.morphTexture===null||a.isInstancedMesh&&x.instancingMorph===!1&&a.morphTexture!==null?C=!0:x.envMap===d?r.fog===!0&&x.fog!==o||x.numClippingPlanes!==void 0&&(x.numClippingPlanes!==rn.numPlanes||x.numIntersection!==rn.numIntersection)?C=!0:x.vertexAlphas===f&&x.vertexTangents===p&&x.morphTargets===m&&x.morphNormals===h&&x.morphColors===g&&x.morphTargetsCount===b&&x.numLightProbeGrids===tr(A.state.lightProbeGridArray)?(x.outputColorSpace!==c||x.toneMapping!==_)&&(w=!0):C=!0:C=!0:(C=!0,x.__version=r.version);let T=x.currentProgram;(C===!0||w===!0)&&(T=w===!0?function(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,a,c,_):nr(r,t,a),M&&r.isNodeMaterial&&M.onUpdateProgram(r,T,x));let ee=!1,E=!1,te=!1,D=T.getUniforms(),O=x.uniforms;if(P.useProgram(T.program)&&(te=E=ee=!0),r.id!==he&&(he=r.id,E=!0),ee||ge!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(N,`projectionMatrix`,e.projectionMatrix),D.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(N,ct.setFromMatrixPosition(e.matrixWorld)),ht.logarithmicDepthBuffer&&D.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),ge!==e&&(ge=e,te=E=!0)}if(x.needsLights&&(S.state.sunShadowMap.length>0&&D.setValue(N,`sunShadowMap`,S.state.sunShadowMap,vt),S.state.directionalShadowMap.length>0&&D.setValue(N,`directionalShadowMap`,S.state.directionalShadowMap,vt),S.state.spotShadowMap.length>0&&D.setValue(N,`spotShadowMap`,S.state.spotShadowMap,vt),S.state.pointShadowMap.length>0&&D.setValue(N,`pointShadowMap`,S.state.pointShadowMap,vt)),a.isSkinnedMesh){D.setOptional(N,a,`bindMatrix`),D.setOptional(N,a,`bindMatrixInverse`);let e=a.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(N,`boneTexture`,e.boneTexture,vt))}a.isBatchedMesh&&(D.setOptional(N,a,`batchingTexture`),D.setValue(N,`batchingTexture`,a._matricesTexture,vt),D.setOptional(N,a,`batchingIdTexture`),D.setValue(N,`batchingIdTexture`,a._indirectTexture,vt),D.setOptional(N,a,`batchingColorTexture`),a._colorsTexture!==null&&D.setValue(N,`batchingColorTexture`,a._colorsTexture,vt));let ie=n.morphAttributes;if((ie.position!==void 0||ie.normal!==void 0||ie.color!==void 0)&&sn.update(a,n,T),(E||x.receiveShadow!==a.receiveShadow)&&(x.receiveShadow=a.receiveShadow,D.setValue(N,`receiveShadow`,a.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=(ug===null&&(ug=new gs(lg,16,16,re,y),ug.name=`DFG_LUT`,ug.minFilter=l,ug.magFilter=l,ug.wrapS=i,ug.wrapT=i,ug.generateMipmaps=!1,ug.needsUpdate=!0),ug)),E){if(D.setValue(N,`toneMappingExposure`,j.toneMappingExposure),x.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(O,te),o&&r.fog===!0&&en.refreshFogUniforms(O,o),en.refreshMaterialUniforms(O,r,we,Ce,A.state.transmissionRenderTarget[e.id]),x.needsLights&&x.numLightProbeGrids>0){let e=ne,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}sm.upload(N,ir(x),O,vt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(sm.upload(N,ir(x),O,vt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(N,`center`,a.center),D.setValue(N,`modelViewMatrix`,a.modelViewMatrix),D.setValue(N,`normalMatrix`,a.normalMatrix),D.setValue(N,`modelMatrix`,a.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];fn.update(n,T),fn.bind(n,T)}}return T}(e,t,n,r,a);P.setMaterial(r,s);let u=n.index,d=1;if(r.wireframe===!0){if((u=xt.getWireframeAttribute(n))===void 0)return;d=2}let f=n.drawRange,p=n.attributes.position,m=f.start*d,h=(f.start+f.count)*d;o!==null&&(m=Math.max(m,o.start*d),h=Math.min(h,(o.start+o.count)*d)),u===null?p!=null&&(m=Math.max(m,0),h=Math.min(h,p.count)):(m=Math.max(m,0),h=Math.min(h,u.count));let g=h-m;if(g<0||g===1/0)return;dn.setup(a,r,c,n,u);let _,v=cn;if(u!==null&&(_=bt.get(u),(v=ln).setIndex(_)),a.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*ft()),v.setMode(N.LINES)):v.setMode(N.TRIANGLES);else if(a.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*ft()),a.isLineSegments?v.setMode(N.LINES):a.isLineLoop?v.setMode(N.LINE_LOOP):v.setMode(N.LINE_STRIP)}else a.isPoints?v.setMode(N.POINTS):a.isSprite&&v.setMode(N.TRIANGLES);if(a.isBatchedMesh){if(mt.get(`WEBGL_multi_draw`))v.renderMultiDraw(a._multiDrawStarts,a._multiDrawCounts,a._multiDrawCount);else{let e=a._multiDrawStarts,t=a._multiDrawCounts,n=a._multiDrawCount,i=u?bt.get(u).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),v.render(e[r]/i,t[r])}}else if(a.isInstancedMesh)v.renderInstances(m,g,a.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(m,g,t)}else v.render(m,g)},this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),A=nn.get(n),A.init(t),oe.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),M!==null&&M.updateLights(A.state.lightsArray),ot=this.localClippingEnabled,(at=rn.init(this.clippingPlanes,ot))===!0&&rn.setGlobalState(this.clippingPlanes,t),M!==null&&an.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),A=oe.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}mt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function bn(){Sn.stop()}function xn(){Sn.start()}let Sn=new yu;function Cn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&lt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(st);let i=wt.update(e),a=e.material;a.visible&&D.push(e,i,a,n,lt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=wt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),lt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),lt.copy(e.boundingSphere.center)),lt.applyMatrix4(e.matrixWorld).applyMatrix4(st)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&D.push(e,i,c,n,lt.z,s,t)}}else a.visible&&D.push(e,i,a,n,lt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Cn(i[e],t,n,r)}function wn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),at===!0&&rn.setGlobalState(j.clippingPlanes,n),r&&P.viewport(_e.copy(r)),i.length>0&&En(i,t,n),a.length>0&&En(a,t,n),o.length>0&&En(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Tn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=mt.has(`EXT_color_buffer_half_float`)||mt.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new ar(1,1,{generateMipmaps:!0,type:e?y:f,minFilter:d,samples:Math.max(4,ht.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yn.workingColorSpace})}let i=A.state.transmissionRenderTarget[r.id],o=r.viewport||_e;i.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(i),j.getClearColor(be),(xe=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),dt&&on.render(n);let u=j.toneMapping;j.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),at===!0&&rn.setGlobalState(j.clippingPlanes,r),En(e,n,r),vt.updateMultisampleRenderTarget(i),vt.updateRenderTargetMipmap(i),mt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,er(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(vt.updateMultisampleRenderTarget(i),vt.updateRenderTargetMipmap(i))}j.setRenderTarget(s,c,l),j.setClearColor(be,xe),p!==void 0&&(r.viewport=p),j.toneMapping=u}function En(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&er(o,t,n,s,l,c)}}function er(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function tr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nr(e,t,n){t.isScene!==!0&&(t=ut);let r=F.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=Et.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=Et.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=yt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return or(e,s),d}else s.uniforms=Et.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,j),d=Et.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=rn.uniform),or(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tr(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ir(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=sm.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function or(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function sr(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ht.textureFormatReadable(e.format),t.__typeReadable=ht.textureTypeReadable(e.type)),t}Sn.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&Sn.setContext(self),this.setAnimationLoop=function(e){vn=e,pn.setAnimationLoop(e),e===null?Sn.stop():Sn.start()},pn.addEventListener(`sessionstart`,bn),pn.addEventListener(`sessionend`,xn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ce===!0)return;M!==null&&M.renderStart(e,t);let n=pn.enabled===!0&&pn.isPresenting===!0,r=se!==null&&(me===null||n)&&se.begin(j,me);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pn.enabled===!0&&pn.isPresenting===!0&&(se===null||se.isCompositing()===!1)&&(pn.cameraAutoUpdate===!0&&pn.updateCamera(t),t=pn.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,me),A=nn.get(e,oe.length),A.init(t),A.state.textureUnits=vt.getTextureUnits(),oe.push(A),st.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?it.setFromArrayCamera(t):rt.setFromProjectionMatrix(st,St,t.reversedDepth),ot=this.localClippingEnabled,at=rn.init(this.clippingPlanes,ot),D=tn.get(e,ae.length),D.init(),ae.push(D),this.info.render.frame++,pn.enabled===!0&&pn.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&Cn(e,t,-1/0,j.sortObjects)}Cn(e,t,0,j.sortObjects),D.finish(),M!==null&&M.updateLights(A.state.lightsArray),j.sortObjects===!0&&D.sort(Te,Ee),(dt=pn.enabled===!1||pn.isPresenting===!1||pn.hasDepthSensing()===!1)&&on.addToRenderList(D,e),this.info.autoReset===!0&&this.info.reset(),at===!0&&rn.beginShadows();let i=A.state.shadowsArray;if(an.render(i,e,t),at===!0&&rn.endShadows(),(r&&se.hasRenderPass())===!1){let n=D.opaque,r=D.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tn(n,r,e,i[t]);dt&&on.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wn(D,e,n,n.viewport)}}else r.length>0&&Tn(n,r,e,t),dt&&on.render(e),wn(D,e,t)}me!==null&&pe===0&&(vt.updateMultisampleRenderTarget(me),vt.updateRenderTargetMipmap(me)),r&&se.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),dn.resetDefaultState(),he=-1,ge=null,oe.pop(),oe.length>0?(A=oe[oe.length-1],vt.setTextureUnits(A.state.textureUnits),at===!0&&rn.setGlobalState(j.clippingPlanes,A.state.camera)):A=null,ae.pop(),D=ae.length>0?ae[ae.length-1]:null,M!==null&&M.renderEnd()},this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return pe},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){me=e,fe=t,pe=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest,P.viewport(_e),P.scissor(ve),P.setScissorTest(ye),he=-1;return}if(o.__webglFramebuffer===void 0)vt.setupRenderTarget(e);else if(o.__hasExternalTextures)vt.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);vt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&vt.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest}else _e.copy(et).multiplyScalar(we).floor(),ve.copy(tt).multiplyScalar(we).floor(),ye=nt;if(n!==0&&(r=le),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(_e),P.scissor(ve),P.setScissorTest(ye),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=F.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}he=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=sr(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,un.convert(c),un.convert(l),a)}finally{let e=me===null?null:F.get(me).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let d=sr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,un.convert(l),un.convert(u),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let p=me===null?null:F.get(me).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,p);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(f),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;vt.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=un.convert(t.format),_=un.convert(t.type),v;t.isData3DTexture?(vt.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(vt.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(vt.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,ue),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,de);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&vt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?vt.setTextureCube(e,0):e.isData3DTexture?vt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?vt.setTexture2DArray(e,0):vt.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){fe=0,pe=0,me=null,P.reset(),dn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return St}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yn._getDrawingBufferColorSpace(e),t.unpackColorSpace=yn._getUnpackColorSpace()}},H=Math.PI/180,U=(e,t,n)=>e<t?t:e>n?n:e,W=(e,t,n)=>e+(t-e)*n,G=(e,t,n)=>{let r=U((n-e)/(t-e),0,1);return r*r*(3-2*r)},fg=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},pg=(e,t,n)=>{let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x55fdc781)|0;return r=Math.imul(r^r>>>13,0x4bf19f61),(((r=Math.imul(r^r>>>15,0x85ebca77))^r>>>16)>>>0)/4294967296},mg=(e,t,n,r)=>[e+Math.sin(n*H)*r,t-Math.cos(n*H)*r],hg=1664,gg=1248,_g=hg*12,vg=gg*12,yg=140.625,bg=1616;async function xg(e,t){let n=await fetch(e);if(!n.ok)throw Error(`${e}: ${n.status}`);if(!n.body)return new Uint8Array(await n.arrayBuffer());let r=n.body.getReader(),i=[],a=0;for(;;){let{done:e,value:n}=await r.read();if(e)break;i.push(n),a+=n.length,t?.(n.length)}let o=new Uint8Array(a),s=0;for(let e of i)o.set(e,s),s+=e.length;return o}async function Sg(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=[],r=0,i=0,a=3;for(let o=8;o<e.length;){let s=t.getUint32(o),c=String.fromCharCode(...e.subarray(o+4,o+8));c===`IHDR`&&(r=t.getUint32(o+8),i=t.getUint32(o+12),a={0:1,2:3,6:4}[e[o+17]]),c===`IDAT`&&n.push(e.subarray(o+8,o+8+s)),o+=s+12}let o=new Blob(n).stream().pipeThrough(new DecompressionStream(`deflate`)),s=new Uint8Array(await new Response(o).arrayBuffer());return{width:r,height:i,channels:a,pixels:function(e,t,n,r){let i=new Uint8Array(t*n);for(let a=0;a<n;a++){let n=a*(t+1),o=a*t,s=e[n];if(!s)i.set(e.subarray(n+1,n+1+t),o);else for(let c=0;c<t;c++){let l=c>=r?i[o+c-r]:0,u=a?i[o+c-t]:0,d=e[n+1+c];if(s===1)d+=l;else if(s===2)d+=u;else if(s===3)d+=l+u>>1;else if(s===4){let e=c>=r&&a?i[o+c-t-r]:0;d+=Cg(l,u,e)}i[o+c]=d}}return i}(s,r*a,i,a)}}function Cg(e,t,n){let r=e+t-n,i=Math.abs(r-e),a=Math.abs(r-t),o=Math.abs(r-n);return i<=a&&i<=o?e:a<=o?t:n}function wg(e,t,n,r,i=.5){let a=new Float32Array(e*e),o=fg(r),s=0;for(let r=t,c=1;r<=n;r*=2,c*=i){let t=Float32Array.from({length:r*r},()=>o()*2-1);s+=c*c;for(let n=0;n<e;n++){let i=n/e*r,o=i|0,s=i-o,l=s*s*(3-2*s),u=(o+1)%r;for(let i=0;i<e;i++){let s=i/e*r,d=s|0,f=s-d,p=f*f*(3-2*f),m=(d+1)%r;a[n*e+i]+=c*((t[o*r+d]*(1-p)+t[o*r+m]*p)*(1-l)+(t[u*r+d]*(1-p)+t[u*r+m]*p)*l)}}}let c=1.35/Math.sqrt(s);for(let e=0;e<a.length;e++)a[e]*=c;return a}var Tg={wider:1,along:1.4},Eg=[.2,1];function e_(e,t,n=[]){let r=[0];for(let t=1;t<e.length;t++)r.push(r[t-1]+Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]));let i=r.at(-1),a=t=>{let n=U(t,0,i),a=U(r.findIndex(e=>e>n)-1,0,e.length-2),o=r[e.length-1]<=n?e.length-2:a,[[s,c],[l,u]]=[e[o],e[o+1]],d=(n-r[o])/(r[o+1]-r[o]);return{x:s+(l-s)*d,z:c+(u-c)*d,heading:Math.atan2(l-s,c-u)*180/Math.PI}},o=function(e,t,n,r){let i=e.map(([e])=>e),a=e.map(([,e])=>e),o=Math.min(...i)-6,s=Math.min(...a)-6,c=Math.ceil((Math.max(...i)+6-o)/.5),l=Math.ceil((Math.max(...a)+6-s)/.5),u=new Float32Array(c*l*4),d=new Float32Array(c*l),f=new Float32Array(c*l*2),p=(e,t)=>[o+(e+.5)*.5,s+(t+.5)*.5];for(let e=0;e<d.length;e++)u[e*4+3]=5;for(let n=1;n<e.length;n++){let[[r,i],[a,m]]=[e[n-1],e[n]],[h,g]=[a-r,m-i],_=h*h+g*g,v=e=>U(Math.floor((e-o)/.5),0,c-1),y=e=>U(Math.floor((e-s)/.5),0,l-1);for(let e=y(Math.min(i,m)-5);e<=y(Math.max(i,m)+5);e++)for(let o=v(Math.min(r,a)-5);o<=v(Math.max(r,a)+5);o++){let[a,s]=p(o,e),l=U(((a-r)*h+(s-i)*g)/_,0,1),[m,v]=[r+h*l,i+g*l],y=Math.hypot(a-m,s-v),b=e*c+o;y<u[b*4+3]&&(u[b*4+3]=y,d[b]=t[n-1]+(t[n]-t[n-1])*l,f.set([m,v],b*2))}}let m=e=>.8+Tg.wider*Math.max(0,...r.map(t=>1-G(Tg.along,2*Tg.along,Math.abs(e-t))));for(let e=0,t=0;e<l;e++)for(let r=0;r<c;r++,t++){let i=u[t*4+3];if(i>.8+Tg.wider+1.5)continue;let a=m(d[t]),o=1-G(a,a+1.5,i);if(o>0){let i=n(f[t*2],f[t*2+1]);u[t*4]=(i-n(...p(r,e)))*.9299999999999999*o*G(...Eg,i)}}for(let e=1;e<l-1;e++)for(let t=1;t<c-1;t++){let n=(e*c+t)*4;u[n+1]=(u[n+4]-u[n-4])/1,u[n+2]=(u[n+c*4]-u[n-c*4])/1}return{values:u,columns:c,rows:l,x:o,z:s,cell:.5}}(e,r,t,n),{values:s,columns:c,rows:l}=o,u=(e,t,n,r)=>{let i=(e-o.x)/.5-.5,a=(t-o.z)/.5-.5,u=Math.floor(i),d=Math.floor(a);if(u<0||d<0||u>=c-1||d>=l-1)return r;let f=(d*c+u)*4+n,p=f+c*4,[m,h]=[i-u,a-d];return(s[f]*(1-m)+s[f+4]*m)*(1-h)+(s[p]*(1-m)+s[p+4]*m)*h};return{length:i,along:a,offset:(e,t)=>u(e,t,3,5),lift:(e,t)=>u(e,t,0,0),field:o}}var t_={x:6334,z:-5790,yaw:212,pitch:-10},n_={x:6394,z:-5714,height:17},r_={x:6373,z:-5916,radius:13},i_={x:6157,z:-5308,yaw:110},a_=[[6334,-5790,20],[6318.1,-5764.6,28.4],[6301.1,-5737.4,37.4],[6282.1,-5706.9,47.4],[6349,-5771,9],[6359,-5758,9],[6370,-5745,9],[6380,-5732,9],[6389,-5721,9],[6342,-5826,17],[6352,-5861,18],[6367,-5899,22],[6379,-5930,23]],o_=[{id:`trail`,at:279,side:1},{id:`cedar`,at:211,side:-1},{id:`larch`,at:113,side:1},{id:`shore`,at:786,side:1}],s_=[[6338,-5797],[6338.9,-5793.1],[6339.6,-5789.2],[6340.3,-5785.2],[6339.9,-5781.3],[6337.6,-5778],[6334.8,-5775.2],[6331.6,-5772.9],[6328.1,-5770.9],[6324.4,-5769.2],[6320.7,-5767.8],[6316.9,-5766.5],[6313,-5765.6],[6309.1,-5764.9],[6305.1,-5764.5],[6301.1,-5764.1],[6297.1,-5763.8],[6293.2,-5763.5],[6289.2,-5763.1],[6285.2,-5763],[6281.2,-5763],[6277.2,-5763],[6273.2,-5763.2],[6269.2,-5763.3],[6265.2,-5762.8],[6262.3,-5760.2],[6261.4,-5756.4],[6263,-5752.8],[6266.1,-5750.2],[6269.2,-5747.7],[6272.3,-5745.1],[6275.3,-5742.5],[6278.2,-5739.8],[6281.2,-5737.1],[6284.2,-5734.5],[6287.2,-5731.8],[6290.2,-5729.2],[6293.4,-5726.8],[6296.6,-5724.4],[6299.9,-5722.2],[6303.3,-5719.9],[6306.6,-5717.7],[6310,-5715.6],[6313.3,-5713.5],[6316.8,-5711.4],[6320.2,-5709.3],[6323.6,-5707.2],[6326.9,-5705],[6330.3,-5702.9],[6333.7,-5700.8],[6337.1,-5698.6],[6340.5,-5696.5],[6343.9,-5694.3],[6347.3,-5692.3],[6350.1,-5689.6],[6350.8,-5685.7],[6349.5,-5682],[6346.3,-5679.6],[6342.3,-5679.2],[6338.3,-5679],[6334.3,-5678.8],[6330.3,-5678.7],[6326.3,-5678.5],[6322.4,-5678.3],[6318.4,-5677.9],[6314.4,-5677.5],[6310.4,-5677.1],[6306.4,-5676.7],[6302.5,-5676.4],[6298.5,-5676],[6294.5,-5675.7],[6290.5,-5675.4],[6286.5,-5675.2],[6282.5,-5675],[6278.5,-5675],[6274.5,-5674.9],[6270.5,-5674.8],[6266.5,-5674.6],[6263.2,-5672.5],[6261.6,-5668.8],[6260.4,-5665],[6259.2,-5661.2],[6259.5,-5657.3],[6262.1,-5654.3],[6265.4,-5652.1],[6268.8,-5650],[6272.1,-5647.8],[6275.6,-5645.7],[6279,-5643.8],[6282.5,-5641.9],[6286.1,-5640],[6289.7,-5638.3],[6293.3,-5636.6],[6297,-5635],[6300.6,-5633.4],[6304.3,-5631.7],[6307.9,-5630],[6311.5,-5628.3],[6315.1,-5626.5],[6318.7,-5624.8],[6322.3,-5623],[6325.8,-5621.1],[6329.4,-5619.3],[6332.9,-5617.5],[6336.5,-5615.7],[6340.1,-5613.9],[6343.7,-5612.1],[6347.2,-5610.3],[6350.2,-5607.7],[6351,-5603.8],[6349.4,-5600.3],[6346,-5598.3],[6342,-5598],[6338,-5597.6],[6334,-5597.1],[6330.1,-5596.7],[6326.1,-5596.3],[6322.1,-5595.9],[6318.1,-5595.5],[6314.2,-5595],[6310.2,-5594.6],[6306.2,-5594.2],[6302.2,-5593.8],[6298.2,-5593.3],[6294.3,-5592.9],[6290.3,-5592.5],[6286.3,-5592.2],[6282.3,-5591.9],[6278.3,-5591.5],[6274.3,-5591.2],[6270.4,-5590.9],[6266.4,-5590.4],[6263.2,-5588.1],[6261.9,-5584.3],[6262.5,-5580.4],[6265.2,-5577.7],[6268.6,-5575.5],[6272,-5573.3],[6275.4,-5571.2],[6278.7,-5569.1],[6282.1,-5566.9],[6285.4,-5564.6],[6288.6,-5562.2],[6291.8,-5559.8],[6294.9,-5557.3],[6298,-5554.8],[6301.2,-5552.3],[6304.4,-5549.9],[6307.6,-5547.6],[6310.9,-5545.2],[6314,-5542.8],[6317.1,-5540.3],[6320.3,-5537.9],[6323.5,-5535.5],[6326.5,-5532.8],[6329.4,-5530.1],[6332.4,-5527.4],[6335.4,-5524.8],[6338.4,-5522.2],[6341.4,-5519.4],[6344.1,-5516.5],[6346.7,-5513.5],[6348.9,-5510.1],[6349,-5506.2],[6347.1,-5502.7],[6345.8,-5498.9],[6344.5,-5495.1],[6343,-5491.4],[6340.3,-5488.5],[6336.6,-5487],[6332.9,-5485.4],[6329.3,-5483.8],[6325.7,-5482],[6322.2,-5480.1],[6318.7,-5478.1],[6315.4,-5475.8],[6312.3,-5473.3],[6309.3,-5470.6],[6306.7,-5467.6],[6304.5,-5464.3],[6302.9,-5460.6],[6302,-5456.7],[6301.9,-5452.7],[6302.6,-5448.8],[6303.8,-5445],[6305.5,-5441.3],[6307.3,-5437.8],[6309.4,-5434.4],[6311.4,-5430.9],[6313.5,-5427.5],[6315.5,-5424],[6317.3,-5420.5],[6318.7,-5416.7],[6319.3,-5412.8],[6319.2,-5408.8],[6318.4,-5404.9],[6317.1,-5401.1],[6315.3,-5397.5],[6313,-5394.3],[6309.6,-5389],[6309,-5385]];async function c_(e,t=[]){let[n,r,i]=await Promise.all([`lake`,`far`,`shade`].map(t=>xg(`data/${t}.png`,e).then(Sg)));return l_(n,r,i,t)}function l_(e,t,n,r=[]){let i=p_(e),a=p_(t),o=wg(256,4,32,11),s=(e,t)=>{let n=G(0,600,Math.min(_g/2-Math.abs(e),vg/2-Math.abs(t))),r=0;if(n>0&&(r=m_(i,hg,gg,(e+_g/2)/12,(t+vg/2)/12)),n<1){let i=m_(a,512,512,e/yg+256,t/yg+256);r=r*n+(1-n)*i}return r},c=(e,t)=>function(e,t,n){t=t*256-.5,n=n*256-.5;let r=Math.floor(t),i=Math.floor(n),a=t-r,o=n-i,s=r&255,c=r+1&255,l=(i&255)*256,u=(i+1&255)*256;return(e[l+s]*(1-a)+e[l+c]*a)*(1-o)+(e[u+s]*(1-a)+e[u+c]*a)*o}(o,e,t),l=(e,t)=>{let n=s(e,t),r=G(.25,3.5,Math.abs(n));return n+c(e/640,t/640)*(.1+1.4*r)+c(e/90,t/90)*(.06+.22*r)},u=e_(s_,l,o_.map(({at:e})=>e)),d=(e,t)=>l(e,t)+u.lift(e,t),p=(e,t)=>r.reduce((n,r)=>n*d_(r,e,t),G(2.1,3.8,u.offset(e,t))),m=(e,t,n)=>G(.75,1.9,n+.45*c(e/130,t/130))*(1-G(850,1010,n+80*c(e/1100,t/1100)))*G(-.95,-.62,c(e/900+.37,t/900)+.35*c(e/210,t/210+.2)),h=new Float32Array(hg*gg),g=new Float32Array(hg*gg);for(let t=0,n=0;t<gg;t++)for(let r=0;r<hg;r++,n++){let a=(r+.5)*12-_g/2,o=(t+.5)*12-vg/2;h[n]=i[n]>0?m(a,o,i[n]):0,g[n]=e.pixels[n*e.channels+2]/255}for(let e of r)f_(h,e);let _=b_(n),b=e=>(t,n)=>h_(e,hg,gg,(t+_g/2)/12,(n+vg/2)/12);return{heights:i,height:d,noise:c,trail:u,mayGrow:p,cover:b(h),shelter:b(g),sunlit:_.at,turnShade:_.turn,textures:{uHeights:g_(i,hg,gg,D,v),uFarHeights:g_(a,512,512,D,v),uDetail:g_(o,256,256,D,v,{repeat:!0}),uSoftHeights:g_(x_(i),hg,gg,D,y,{linear:!0}),uGround:function(e,t,n){let r=new Uint8Array(hg*gg*4);return v_(e,hg,gg,12,(e,i,a)=>{r[e*4]=__(i),r[e*4+1]=__(a),r[e*4+2]=n.pixels[e*n.channels+2],r[e*4+3]=255*t[e]}),g_(r,hg,gg,E,f,{linear:!0,mips:!0,anisotropy:4})}(i,h,e),uFarSlopes:function(e){let t=new Uint8Array(1048576);return v_(e,512,512,yg,(n,r,i)=>{t[n*4]=__(r),t[n*4+1]=__(i),t[n*4+2]=Math.min(255,e[n]/5),t[n*4+3]=255}),g_(t,512,512,E,f,{linear:!0,mips:!0,anisotropy:4})}(a),uSunlit:_.texture,uTrail:y_(u),...function(e){let t=wg(256,8,128,12,.62),n=wg(256,3,64,13,.55),r=function(e,t,n){let r=fg(n),i=Array.from({length:676},()=>[r(),r(),r()]),a=new Float32Array(e*e);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let o=r/e*t,s=n/e*t,c=o|0,l=s|0,u=9,d=9,f=0;for(let e=-1;e<2;e++)for(let n=-1;n<2;n++){let r=i[(l+e+t)%t*t+(c+n+t)%t],a=Math.hypot(c+n+r[0]-o,l+e+r[1]-s);a<u?(d=u,u=a,f=r[2]):a<d&&(d=a)}a[n*e+r]=Math.min(1,(d-u)*3.2)*(.45+.55*f)}return a}(256,26,14),i=new Uint8Array(262144),a=new Uint8Array(262144),o=e=>U(Math.round(e*127.5+127.5),0,255);for(let s=0,c=0;s<256;s++)for(let l=0;l<256;l++,c++){i[c*4]=o(n[c]),i[c*4+1]=o(t[c]),i[c*4+2]=255*r[c],i[c*4+3]=o(e[c]);let u=s*256,d=l-1&255,f=l+1&255,p=(s-1&255)*256,m=(s+1&255)*256;a[c*4]=o((e[u+f]-e[u+d])*256/2/34),a[c*4+1]=o((e[m+l]-e[p+l])*256/2/34),a[c*4+2]=o((t[u+f]-t[u+d])*256/2/150),a[c*4+3]=o((t[m+l]-t[p+l])*256/2/150)}let s={linear:!0,mips:!0,repeat:!0,anisotropy:8};return{uNoise:g_(i,256,256,E,f,s),uSlopes:g_(a,256,256,E,f,s)}}(o)}}}var u_=12;function d_([e,t,n],r,i){let a=(r-e)**2+(i-t)**2;return a<(n+u_)**2?G(n-2,n+u_,Math.sqrt(a)):1}function f_(e,t){let[n,r,i]=t,a=e=>U(Math.floor((e+_g/2)/12),0,hg-1),o=e=>U(Math.floor((e+vg/2)/12),0,gg-1),s=i+u_;for(let i=o(r-s);i<=o(r+s);i++)for(let r=a(n-s);r<=a(n+s);r++)e[i*hg+r]*=d_(t,(r+.5)*12-_g/2,(i+.5)*12-vg/2)}function p_({width:e,height:t,channels:n,pixels:r}){let i=new Float32Array(e*t);for(let e=0;e<i.length;e++){let t=(r[e*n]*256+r[e*n+1])/65535;i[e]=t<.1?t*200-20:1400*((t-.1)/.9)**2}return i}function m_(e,t,n,r,i){let a=Math.floor(r),o=Math.floor(i),s=r-a-.5,c=i-o-.5,l=U(a-1,0,t-1),u=U(a,0,t-1),d=U(a+1,0,t-1),f=U(o-1,0,n-1)*t,p=U(o,0,n-1)*t,m=U(o+1,0,n-1)*t,h=.5*(.5-s)**2,g=.75-s*s,_=.5*(.5+s)**2,v=.5*(.5-c)**2,y=.75-c*c,b=.5*(.5+c)**2;return v*(h*e[f+l]+g*e[f+u]+_*e[f+d])+y*(h*e[p+l]+g*e[p+u]+_*e[p+d])+b*(h*e[m+l]+g*e[m+u]+_*e[m+d])}function h_(e,t,n,r,i){r-=.5,i-=.5;let a=U(Math.floor(r),0,t-2),o=U(Math.floor(i),0,n-2),s=U(r-a,0,1),c=U(i-o,0,1),l=o*t+a;return(e[l]*(1-s)+e[l+1]*s)*(1-c)+(e[l+t]*(1-s)+e[l+t+1]*s)*c}function g_(e,t,n,r,a,{linear:s,mips:c,repeat:u,anisotropy:f}={}){let p=new gs(e,t,n,r,a);return p.magFilter=p.minFilter=s?l:o,c&&(p.minFilter=d,p.generateMipmaps=!0),p.wrapS=p.wrapT=u?ml:i,p.anisotropy=f||1,p.unpackAlignment=1,p.needsUpdate=!0,p}var __=e=>{let t=Math.sign(e)*Math.sqrt(Math.min(Math.abs(e),1.6)/1.6);return Math.round(t*127+128)};function v_(e,t,n,r,i){for(let a=0,o=0;a<n;a++)for(let s=0;s<t;s++,o++){let c=s?o-1:o,l=s<t-1?o+1:o,u=a?o-t:o,d=a<n-1?o+t:o;i(o,(e[l]-e[c])/(2*r),(e[d]-e[u])/(2*r))}}var y_=({field:{values:e,columns:t,rows:n}})=>g_(x_(e),t,n,E,y,{linear:!0});function b_({width:e,height:t,channels:n,pixels:r}){let i=new Uint8Array(e*t),a=g_(i,e,t,D,f,{linear:!0,mips:!0}),o=e=>{for(let t=0;t<i.length;t++)i[t]=r[t*n+e];a.needsUpdate=!0};return o(0),{at:(n,r)=>h_(i,e,t,(n+_g/2)/24,(r+vg/2)/24)/255,turn:o,texture:a}}function x_(e){let t=new Int32Array(e.buffer,e.byteOffset,e.length),n=new Uint16Array(e.length);for(let r=0;r<e.length;r++){let e=t[r],i=e>>16&32768,a=(e>>23&255)-112,o=e>>13&1023;a>30?n[r]=i|31743:a>0?n[r]=i|a<<10|o:n[r]=a<-10?i:i|(o|1024)>>1-a}return n}var S_={wave:{isUpper:!0},bow:{},clap:{isUpper:!0,isEndless:!0},cheer:{},dance:{isEndless:!0},eagle:{isEndless:!0,turns:48}},C_=[{id:`ostrova`,hour:`morning`,x:-1467,z:2158,yaw:62,pitch:-3,boat:!0},{id:`kuvshinki`,hour:`day`,x:5370,z:-1690,yaw:60,pitch:-5,boat:!0},{id:`zavod`,hour:`evening`,x:7490,z:-2765,yaw:80,pitch:-5,boat:!0},{id:`gora`,hour:`day`,x:6286,z:-5675.2,yaw:87,pitch:3,boat:!1},{id:`stoibishche`,hour:`evening`,x:-397.5,z:1015.5,yaw:334,pitch:-2,boat:!1}],w_=e=>C_.find(t=>t.id===e),T_=new z,E_=new R;function e1(e,t){e.traverse(e=>e.layers.set(+!t))}var K={uTime:{value:0},uHull:{value:new rr(0,0,0,0)},uEye:{value:new z},uFocus:{value:new R},uBefore:{value:new R},uZoom:{value:1},uMirror:{value:0},uDeep:{value:0},uSun:{value:T_},uSunlight:{value:new z},uAmbient:{value:new cr},uSunBelow:{value:new z},uSunInWater:{value:new z},uInWater:{value:new z},uSky:{value:null},uClear:{value:new z},uMist:{value:new R},uRain:{value:0},uFire:{value:new rr(0,0,0,0)},uBlossom:{value:1},uHeights:{value:null},uFarHeights:{value:null},uDetail:{value:null},uSoftHeights:{value:null},uGround:{value:null},uFarSlopes:{value:null},uSunlit:{value:null},uTrail:{value:null},uTrailBox:{value:new rr},uHeroShadow:{value:null},uHeroLight:{value:new cr},uHeroSpot:{value:new rr},uHeroFeet:{value:[new z,new z]},uGiving:{value:0},uNoise:{value:null},uBarkPhoto:{value:null},uSlopes:{value:null}},q=`
  precision highp float;
  precision highp sampler2D;
  uniform float uTime, uMirror, uDeep, uZoom;
  uniform vec2 uFocus, uBefore;
  uniform vec3 uEye;
  uniform vec4 uHull, uHeroSpot;
  uniform vec3 uSun, uSunlight; // the way to the sun, its colour and strength
  uniform mat4 uAmbient; // light of the sky and from the ground on a surface: more to the east, up, south; the mean
  uniform vec3 uSunBelow, uSunInWater; // the same sun for a diver
  uniform vec3 uInWater; // how much light goes into the water, compared with the day
  uniform vec3 uClear; // metres of air in which 1/e of red, green and blue is left
  uniform vec2 uMist; // share of light that a metre of mist takes at the water, metres in which it thins out
  uniform float uRain; // 0..1
  uniform vec4 uFire; // x, y, z of the camp fire, and how much one sees of its light
  uniform sampler2D uSky;
  const float PI = 3.14159265;
  const vec2 SIZE = vec2(${_g.toFixed(1)}, ${vg.toFixed(1)});
  // a may exceed b
  float ramp(float a, float b, float x) {
    float t = clamp((x - a) / (b - a), 0., 1.);
    return t * t * (3. - 2. * t);
  }
  vec3 tone(vec3 x) {
    x = max(x, 0.);
    x = x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14);
    return pow(clamp(x, 0., 1.), vec3(1. / 2.2));
  }
  vec3 untone(vec3 c) {
    vec3 y = pow(c, vec3(2.2));
    vec3 a = 2.43 * y - 2.51;
    vec3 b = .59 * y - .03;
    vec3 k = .14 * y;
    return (-b - sqrt(max(b * b - 4. * a * k, 0.))) / (2. * a);
  }
  // metres from the spot of detail, or from the line before it
  float apart(vec2 p) {
    vec2 d = p - uFocus;
    return length(d - uBefore * clamp(dot(d, uBefore) / max(dot(uBefore, uBefore), 1.), 0., 1.));
  }
  // under the boat
  bool aboard(vec2 p) {
    vec2 d = p - uHull.xy;
    return uHull.z != 0. || uHull.w != 0. ? abs(dot(d, vec2(uHull.z, -uHull.w))) < 2.7
      && abs(dot(d, vec2(uHull.w, uHull.z))) < 1. : false;
  }
  float azim(vec3 d) {
    return atan(d.x, -d.z) / (2. * PI);
  }
  vec3 skyAt(vec3 d, float lod) {
    return untone(textureLod(uSky, vec2(azim(d), sqrt(max(asin(clamp(d.y, -1., 1.)), .0105) / (PI * .5))),
      lod).rgb);
  }
  vec3 hazeAt(vec3 d) {
    return untone(textureLod(uSky, vec2(azim(d), .23), 6.5).rgb) * vec3(.80, .86, .95);
  }
  vec3 through(float s) {
    return exp(-s / uClear);
  }
  // share of light that passes the mist over the lake from a point s metres away in the direction v. The mist lies
  // in patches that drift. In the mirror image it begins at the surface, because the eye is below it.
  float throughMist(vec3 v, float s) {
    float up = cameraPosition.y + v.y * s;
    float here = exp(-max(cameraPosition.y, 0.) / uMist.y);
    float there = exp(-max(up, 0.) / uMist.y);
    float metres = abs(v.y) < .002 ? s * here : uMist.y * (here - there) / v.y;
    vec2 p = cameraPosition.xz + v.xz * min(s, 3000.);
    float patches = 1. + .55 * sin(p.x / 47. + uTime * .05 + 1.7 * sin(p.y / 83.)) * sin(p.y / 61. - uTime * .03
      + 1.3 * sin(p.x / 97.));
    return exp(-uMist.x * metres * patches);
  }
  // the mist itself: the colour of the low sky, brighter toward the sun
  vec3 mistAt(vec3 v) {
    return hazeAt(v) * 1.15 + uSunlight * (.010 + .045 * pow(max(dot(v, uSun), 0.), 10.));
  }
  const vec3 FADE = vec3(.52, .25, .36); // how fast red, green and blue fade in the water, per metre
  // the glow of the water itself in the direction v, for an eye under the surface
  vec3 murk(vec3 v) {
    float up = .5 + .5 * v.y;
    float sunward = max(dot(v, uSunBelow), 0.);
    return (vec3(.010, .030, .020) + vec3(.080, .180, .090) * up * up + vec3(.130, .160, .050) * pow(sunward, 4.))
      * uInWater * exp(FADE * min(uEye.y, 0.) * .45);
  }
  // a colour seen through the air, or through the water; close to the eye the air does not show
  vec3 hazed(vec3 c, vec3 v, float dist) {
    if (uDeep > .5) {
      float depth = max(-uEye.y - v.y * dist, 0.);
      return mix(murk(v), c * exp(-FADE * depth * .7), exp(-FADE * dist * .62));
    }
    if (dist > 90.) c = mix(hazeAt(v), c, through(dist - 90.));
    return uMist.x > 0. ? mix(mistAt(v), c, throughMist(v, dist)) : c;
  }
  // the same for whole trees far away: their colour is to be multiplied by clear, then glow added
  void airTo(vec3 v, float dist, out vec3 clear, out vec3 glow) {
    clear = through(dist);
    glow = hazeAt(v) * (1. - clear);
    if (uMist.x > 0.) {
      float m = throughMist(v, dist);
      clear *= m;
      glow = mix(mistAt(v), glow, m);
    }
  }
  // light of the whole sky on a surface facing n, and light from the ground
  vec3 ambient(vec3 n) {
    return (uAmbient * vec4(n, 1.)).rgb;
  }
  // light of the camp fire on a surface at p that faces n
  vec3 firelight(vec3 p, vec3 n) {
    vec3 way = uFire.xyz - p;
    float far = dot(way, way);
    if (uFire.w <= 0. || far > 260.) return vec3(0.);
    float flicker = .86 + .14 * sin(uTime * 11.3) * sin(uTime * 7.1 + 1.);
    return vec3(3.2, 1.15, .24) * uFire.w * flicker * max(.3 + .7 * dot(n, way) / sqrt(far), 0.) / (.5 + far)
      * ramp(260., 120., far);
  }
  // foliage: wrapped sun, light through the needles, sky
  vec3 leaf(vec3 alb, vec3 n, vec3 v, float ao, float lit) {
    float d = dot(n, uSun);
    float thru = pow(clamp(dot(v, uSun), 0., 1.), 4.) * .55 + .10 * clamp(-d, 0., 1.);
    return alb * (clamp(d * .72 + .28, 0., 1.) + vec3(1.25, 1.35, .45) * thru) * uSunlight / PI * lit
      * mix(.30, 1., ao) + alb * ambient(n) * ao;
  }
`,t1=`
  bool isHole(float share) {
    return fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) < share;
  }
`,n1=`
  uniform float uGiving;
  // how much of a plant at p is to be left out, 0..1
  float inTheWay(vec3 p) {
    if (uGiving <= 0.) return 0.;
    vec3 way = uHeroSpot.xyz + vec3(0., .3, 0.) - cameraPosition;
    float far = length(way);
    vec3 d = p - cameraPosition;
    float along = dot(d, way) / far;
    float off = length(d - way * (along / far)) / mix(.5, 1.25, clamp(along / far, 0., 1.));
    return uGiving * ramp(1.2, .7, off) * ramp(far - .4, far - 1.1, along);
  }
`,r1=`
  uniform highp sampler2DShadow uHeroShadow;
  uniform mat4 uHeroLight;
  uniform vec3 uHeroFeet[2];
  // the share of the sun that reaches p past the hero
  float pastHero(vec3 p) {
    if (uHeroSpot.w <= 0.) return 1.;
    vec3 d = p - uHeroSpot.xyz;
    float behind = -dot(d, uSun);
    vec3 off = d + uSun * behind;
    if (behind < -uHeroSpot.w || dot(off, off) > uHeroSpot.w * uHeroSpot.w) return 1.;
    vec3 q = (uHeroLight * vec4(d, 1.)).xyz;
    q.z = min(q.z, 1.);
    float soft = .0011 + .0016 * max(behind, 0.); // the farther, the softer is the edge
    float lit = 0.;
    for (int i = 0; i < 9; i++) {
      lit += textureLod(uHeroShadow, vec3(q.xy + (vec2(i % 3, i / 3) - 1.) * soft, q.z), 0.);
    }
    return lit / 9.;
  }
  // the share of the light of the sky that the feet and the body leave to the ground under them
  float underHero(vec3 p) {
    if (uHeroSpot.w <= 0.) return 1.;
    vec3 a = p - uHeroFeet[0];
    vec3 b = p - uHeroFeet[1];
    vec3 c = p - mix(uHeroFeet[0], uHeroFeet[1], .5);
    return (1. - .62 * exp(-55. * dot(a, a))) * (1. - .62 * exp(-55. * dot(b, b))) * (1. - .30 * exp(-5. * dot(c, c)));
  }
`,i1=`
  uniform sampler2D uTrail;
  uniform vec4 uTrailBox;
  vec4 trailAt(vec2 p) {
    return textureLod(uTrail, (p - uTrailBox.xy) / uTrailBox.zw, 0.);
  }
`,a1=`
  uniform sampler2D uSoftHeights, uGround, uNoise, uSlopes;
  float landFine(vec2 p) {
    vec2 q = (p + SIZE * .5) / 12.;
    vec2 i = floor(q);
    vec2 f = q - i - .5;
    vec2 a = .5 * (.5 - f) * (.5 - f);
    vec2 b = .75 - f * f;
    vec2 c = .5 * (.5 + f) * (.5 + f);
    vec2 g0 = a + b;
    vec2 g1 = c;
    vec2 o0 = i - .5 + b / g0;
    vec2 o1 = i + 1.5;
    vec2 t = 12. / SIZE;
    float h = g0.y * (g0.x * textureLod(uSoftHeights, vec2(o0.x, o0.y) * t, 0.).r + g1.x
      * textureLod(uSoftHeights, vec2(o1.x, o0.y) * t, 0.).r) + g1.y
      * (g0.x * textureLod(uSoftHeights, vec2(o0.x, o1.y) * t, 0.).r + g1.x
      * textureLod(uSoftHeights, vec2(o1.x, o1.y) * t, 0.).r);
    float m = ramp(.25, 3.5, abs(h));
    float d = distance(p, uFocus);
    h += (textureLod(uNoise, p / 640., 0.).a * 2. - 1.) * (.10 + 1.4 * m) * (1. - ramp(700., 1500., d))
      + (textureLod(uNoise, p / 90., 0.).a * 2. - 1.) * (.06 + .22 * m) * (1. - ramp(50., 150., d));
    return h;
  }
  // what the bottom looks like at q, d metres deep. shel: shelter from the wind
  vec3 bedAt(vec2 q, float d, float shel) {
    vec4 n0 = texture(uNoise, q / 1.9);
    vec4 n1 = texture(uNoise, q / 6.7);
    vec4 n2 = texture(uNoise, q / 47.);
    // stones that lie apart on gravel
    float stone = texture(uNoise, q.yx / 2.9 + .3).b;
    float pebbles = mix(.14 + .40 * n0.g + .12 * n0.b, stone, ramp(.64, .76, stone + .22 * (n1.r - .5)));
    vec3 bed = mix(vec3(.080, .072, .055), vec3(.215, .19, .15), pebbles * .7 + .3 * n1.g)
      * (.5 + .55 * n2.g + .45 * n0.r);
    vec3 silt = vec3(.062, .054, .030) * (.6 + .8 * n1.g);
    bed = mix(bed, silt, ramp(.35, 1.4, d + shel * 1.2 + (n2.r - .5) * 1.4));
    vec3 weeds = vec3(.020, .036, .011) * (.4 + 1.2 * n0.g);
    return mix(bed, weeds, ramp(.52, .66, n2.b * .3 + n2.a * .45 + n1.r * .25) * ramp(.4, 1.2, d));
  }
  // light that the waves gather into moving lines, 0..1
  float caustics(vec2 q) {
    float a = 1. - abs(texture(uNoise, q / 3.7 + uTime * .011).a * 2. - 1.);
    float b = 1. - abs(texture(uNoise, q / 2.9 - uTime * .013).a * 2. - 1.);
    return pow(a * b, 5.);
  }
  // lily fields start here, metres to the east
  const float LILIES = ${(bg-60).toFixed(1)};
  float lilies(vec2 p) {
    return ramp(LILIES, LILIES + 200., p.x) * ramp(.12, .42,
      (textureLod(uNoise, p / 173., 0.).a + .55 * textureLod(uNoise, p / 57. + .3, 0.).a) * 2. - 1.55);
  }
`,o1=(e,t,n={},r={})=>new wc({vertexShader:e,fragmentShader:t,uniforms:{...K,...n},...r}),s1={morning:{view:`view-morning.jpg`,sky:`sky-morning.jpg`,sun:[62,8.5],sunlight:[9.7,6.1,2.9],shade:1,skylight:{mean:[.139,.149,.177],east:[.025,.017,.014],up:[.098,.105,.14],south:[.001,0,-.004]},clear:[52e3,33e3,19e3],mist:{thick:.0032,high:7},rain:0,blossom:.4,fire:.25,warm:0,wait:.6,pauses:[.7,.5]},day:{view:`view-day.jpg`,sky:`sky-day.jpg`,sun:[278,15],sunlight:[8.75,6.46,3.95],shade:0,skylight:{mean:[.117,.148,.197],east:[-.044,-.036,-.025],up:[.087,.108,.156],south:[.011,.009,.002]},clear:[52e3,33e3,19e3],mist:{thick:0,high:1},rain:0,blossom:1,fire:0,warm:1,wait:1.6,pauses:[1,1]},evening:{view:`view-evening.jpg`,sky:`sky-evening.jpg`,sun:[298,2.3],sunlight:[9.2,3.5,1],shade:2,skylight:{mean:[.297,.142,.118],east:[-.082,-.027,-.009],up:[.264,.118,.096],south:[.023,.003,-.007]},clear:[52e3,33e3,19e3],mist:{thick:0,high:1},rain:0,blossom:.1,fire:1,warm:.5,wait:.8,pauses:[1,2]},rain:{view:`view-rain.jpg`,sky:`sky-rain.jpg`,sun:[120,38],sunlight:[0,0,0],shade:0,skylight:{mean:[.2,.215,.236],east:[.006,.006,.007],up:[.195,.21,.23],south:[0,0,0]},clear:[5200,4700,4300],mist:{thick:0,high:1},rain:1,blossom:.15,fire:.6,warm:0,wait:1,pauses:[2,3]}};async function c1(e,t){return new Blob([await xg(`data/${e}`,t)],{type:`image/jpeg`})}async function l1(e,t=!1){let n=new Image;n.src=URL.createObjectURL(e),await n.decode();let r=new nr(n);return r.wrapS=ml,t&&(r.wrapT=ml,r.anisotropy=4),r.minFilter=d,r.generateMipmaps=!0,r.onUpdate=()=>URL.revokeObjectURL(n.src),r.needsUpdate=!0,r}var u1=1.333,d1=1.7,f1=[.0937,.0879,.0486],p1=[0,1,2],m1=e=>Math.sqrt(1-(1-e*e)/u1**2);function h1(e){let t=m1(e),n=(e-u1*t)/(e+u1*t),r=(u1*e-t)/(u1*e+t);return 1-(n*n+r*r)/2}var g1=({sun:[,e],sunlight:t,skylight:{mean:n,up:r}},i=1)=>p1.map(a=>t[a]*Math.sin(e*H)*i/Math.PI+d1*(n[a]+r[a])),_1=e=>g1(e,h1(Math.sin(e.sun[1]*H))),v1=({sun:[,e]})=>{let t=Math.sin(e*H);return h1(t)*t/m1(t)},y1=class{hour=null;files=new Map;async fetchSky(e,t){return this.files.has(e)||this.files.set(e,await c1(s1[e].sky,t)),this.files.get(e)}async turnTo(e,t){let n=await l1(await this.fetchSky(e));K.uSky.value?.dispose(),K.uSky.value=n,function(e){let[t,n]=e.sun.map(e=>e*H),r=Math.sin(t),i=-Math.cos(t),a=Math.cos(n);T_.set(r*a,Math.sin(n),i*a),E_.set(r,i),K.uSunBelow.value.set(r*a/u1,m1(T_.y),i*a/u1),K.uSunlight.value.fromArray(e.sunlight);let{mean:o,east:s,up:c,south:l}=e.skylight,u=g1(e).map((e,t)=>e*f1[t]),d=p1.map(e=>[d1*s[e],d1*c[e]-u[e]/2,d1*l[e],d1*o[e]+u[e]/2]);K.uAmbient.value.set(...d.flat(),0,0,0,1);let{day:f}=s1,p=_1(f);K.uInWater.value.fromArray(_1(e).map((e,t)=>e/p[t])),K.uSunInWater.value.fromArray(e.sunlight).multiplyScalar(v1(e)/v1(f)),K.uClear.value.fromArray(e.clear),K.uMist.value.set(e.mist.thick,e.mist.high),K.uRain.value=e.rain,K.uBlossom.value=e.blossom,K.uFire.value.w=e.fire}(s1[e]),t.turnShade(s1[e].shade),this.hour=e}},b1=async(e,t)=>function(e){let t=4+new DataView(e.buffer,e.byteOffset).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(e.subarray(4,t))),r={};for(let[i,a]of Object.entries(n))r[i]=`value`in a?a.value:x1(e.subarray(t+a.at),a);return r}((await Sg(await xg(`data/hero/${e}.png`,t))).pixels);function x1(e,{count:t,back:n,bytes:r,unit:i}){let a=new Int32Array(t);for(let n=0;n<r;n++)for(let r=0,i=n*t;r<t;r++,i++)a[r]|=e[i]<<8*n;for(let e=0;e<t;e++){let t=a[e];a[e]=t>>1^-(t&1)}if(n)for(let e=n;e<t;e++)a[e]+=a[e-n];if(i===1)return a;let o=new Float32Array(t);for(let e=0;e<t;e++)o[e]=a[e]*i;return o}function S1(e,t,n,r,i,a){let[o,s,c,l]=[n[r],n[r+1],n[r+2],n[r+3]],[u,d,f,p]=[i[a],i[a+1],i[a+2],i[a+3]];e[t]=l*u+o*p+s*f-c*d,e[t+1]=l*d-o*f+s*p+c*u,e[t+2]=l*f+o*d-s*u+c*p,e[t+3]=l*p-o*u-s*d-c*f}function C1(e,t,n,r,i){let[a,o,s,c]=[e[t],e[t+1],e[t+2],e[t+3]],[l,u,d]=[2*(o*i-s*r),2*(s*n-a*i),2*(a*r-o*n)];return[n+c*l+o*d-s*u,r+c*u+s*l-a*d,i+c*d+a*u-o*l]}function w1([e,t,n],r){let i=Math.sin(r/2);return[e*i,t*i,n*i,Math.cos(r/2)]}function T1(e,t){let n=1+e0(e,t);if(n<1e-6)return[...a0(Math.abs(e[0])<.8?t0(e,[1,0,0]):t0(e,[0,1,0])),0];let[r,i,a]=t0(e,t),o=Math.hypot(r,i,a,n);return[r/o,i/o,a/o,n/o]}function E1(e,t,n){S1(e,t,n,0,e,t)}var e0=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],t0=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],n0=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],r0=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],i0=e=>Math.hypot(e[0],e[1],e[2]),a0=e=>{let t=i0(e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function o0([e,t,n],r,i){let a=a0(r),o=a0(r0(i,a,-e0(i,a))),s=t0(a,o);return s0([0,1,2].map(r=>[0,1,2].map(i=>a[r]*e[i]+o[r]*t[i]+s[r]*n[i])))}function s0([[e,t,n],[r,i,a],[o,s,c]]){let l=e+i+c,u;u=l>0?[s-a,n-o,r-t,1+l]:e>i&&e>c?[1+e-i-c,t+r,n+o,s-a]:i>c?[t+r,1+i-e-c,a+s,n-o]:[n+o,a+s,1+c-e-i,r-t];let d=Math.hypot(...u);return u.map(e=>e/d)}var c0=[`index`,`middle`,`ring`,`pinky`],l0={bends:[14,24,14],closing:.55},u0={bends:[58,82,42],closing:.9},d0={index:.75,middle:1,ring:1.15,pinky:1.2},f0={loose:[8,10,12],grip:[34,22,38]},p0=class{constructor(e){this.numbers=Object.fromEntries(e.map((e,t)=>[e,t]))}fit(e){let t=t=>e[this.numbers[t]];this.sides=Object.fromEntries([`l`,`r`].map(e=>{let n=t(`hand_${e}`).head,r=a0(n0(t(`middle_01_${e}`).head,n)),i=n0(t(`index_01_${e}`).head,t(`pinky_01_${e}`).head),a=a0(e===`r`?t0(i,r):t0(r,i)),o=t0(r,a),s=n=>{let{head:i,tail:o}=t(`${n}_01_${e}`),s=n0(o,i);return Math.atan2(e0(s,t0(a,r)),e0(s,r))},c=t(`thumb_01_${e}`),l=a0(n0(t(`thumb_03_${e}`).tail,c.head)),u=a0(r0(a,t0(a,o),.55));return[e,{wrist:n,along:r,palm:a,across:o,hollow:r0(n0(r0(t(`middle_01_${e}`).head,t(`index_01_${e}`).head),r0(n,n)).map(e=>e*.43),a,.032),spreads:Object.fromEntries(c0.map(e=>[e,s(e)-s(`middle`)])),thumbAxis:a0(t0(l,u))}]}))}close(e,t,n){let{palm:r,across:i,spreads:a,thumbAxis:o}=this.sides[t],s=e.slice(this.numbers[`hand_${t}`]*4,this.numbers[`hand_${t}`]*4+4),c=(t,n)=>S1(e,this.numbers[t]*4,s,0,n,0),l=[0,0,0,1];for(let e of c0){let o=w1(r,-a[e]*W(l0.closing,u0.closing,n)),s=0;for(let r=0;r<3;r++)s+=W(l0.bends[r]*d0[e],u0.bends[r],n)*H,S1(l,0,o,0,w1(i,s),0),c(`${e}_0${r+1}_${t}`,l)}let u=0;for(let e=0;e<3;e++)u+=W(f0.loose[e],f0.grip[e],n)*H,c(`thumb_0${e+1}_${t}`,w1(o,u))}},m0=class{constructor(e,t){this.archive=e,this.list=e.moves,this.bones=e.bones.map(e=>t.indexOf(e))}length(e){let{count:t,rate:n,isLoop:r}=this.list[e];return(r?t:t-1)/n}},h0=/^(spine_0[23]|neck|head|clavicle|upperarm|lowerarm|hand)/,g0=class{constructor(e,t){this.moves=e,this.turns=new Float32Array(t.length*4),this.shares=new Float32Array(t.length),this.hips=[0,0,0],this.isUpper=t.map(e=>h0.test(e))}clear(){this.turns.fill(0),this.shares.fill(0),this.hips.fill(0),this.hipShare=0}add(e,t,n,{upper:r=1,lower:i=1,isLevel:a=!1}={}){let{archive:o,list:s,bones:c}=this.moves,{count:l,rate:u,isLoop:d}=s[e],f=d?(t*u%l+l)%l:Math.min(Math.max(t*u,0),l-1),p=Math.floor(f)%l,m=d?(p+1)%l:Math.min(p+1,l-1),h=f-Math.floor(f),g=o[`${e}.turns`],[_,v]=[p*c.length*4,m*c.length*4];if(c.forEach((e,t)=>{let a=n*(this.isUpper[e]?r:i);a>0&&this.put(e,g,[_+t*4,v+t*4],h,a)}),i>0){let t=o[`${e}.hips`];for(let e=0;e<3;e++)e===1&&a||(this.hips[e]+=n*i*(t[p*3+e]*(1-h)+t[m*3+e]*h));this.hipShare+=n*i}}put(e,t,[n,r],i,a){let{turns:o}=this,s=e*4,c=0;for(let e=0;e<4;e++)c+=t[n+e]*t[r+e];let[l,u]=[1-i,c<0?-i:i],d=t[n+3]*l+t[r+3]*u<0?-a:a;for(let e=0;e<4;e++)o[s+e]+=d*(t[n+e]*l+t[r+e]*u);this.shares[e]+=a}finish(){let{turns:e,hips:t}=this;for(let t=0;t<e.length;t+=4){let n=Math.hypot(e[t],e[t+1],e[t+2],e[t+3]);if(n<1e-6)e.set([0,0,0,1],t);else for(let r=0;r<4;r++)e[t+r]/=n}for(let e=0;e<3;e++)t[e]/=this.hipShare||1}},_0=[[`walk`,1.5],[`trot`,3.5],[`run`,7],[`race`,10]],v0=.12,y0=4.6,b0=[.2,.64],x0=.42,S0=9,C0=4.5,w0=.28,T0=[`sit`,`lie`],E0=.2,ev=14,tv=[9,17],nv={l:[`thigh_l`,`calf_l`,`foot_l`],r:[`thigh_r`,`calf_r`,`foot_r`]},rv={l:[`upperarm_l`,`lowerarm_l`,`hand_l`],r:[`upperarm_r`,`lowerarm_r`,`hand_r`]},iv=[`l`,`r`],av=78,ov=60,sv=[[/^spine_02$/,.1,.04],[/^(spine_03|clavicle|upperarm|lowerarm|hand)/,.24,.1],[/^neck/,.55,.45],[/^head$/,.96,.92]],cv=[[/^spine_01$/,.35],[/^spine_02$/,.7],[/^(spine_03|clavicle|upperarm|lowerarm|hand|neck|head)/,1]],lv=class{phase=0;clock=0;strokes=0;shares=new Map;acts=[];sinceLanding=1/0;ground=[0,0];footing=0;restless=tv[0];idle=`stand`;constructor(e,t){let{names:n}=e;Object.assign(this,{skeleton:e,moves:t}),this.pose=new g0(t,n),this.hands=new p0(n);let r=(e,t)=>n.map(n=>e.find(([e])=>e.test(n))?.[t]??0);this.aside=r(sv,1),this.upwards=r(sv,2),this.twists=r(cv,1)}fit(){this.hands.fit(this.skeleton.joints)}play(e,{isUpper:t=!1,isEndless:n=!1}={}){this.stopActing(),this.acts.push({name:e,isUpper:t,t:0,length:n?1/0:this.moves.length(e)})}stopActing(){this.acts=this.acts.filter(({t:e})=>e>0),this.acts.forEach(e=>e.length=Math.min(e.length,e.t+w0))}get act(){return this.acts.at(-1)??null}update(e,t){let{pose:n,skeleton:r,shares:i}=this;this.clock+=e,this.strokes+=e*U(Math.abs(t.speed),.7,1.5),this.sinceLanding=t.rise===null?this.sinceLanding+e:0;let a=this.goalsFor(t,e),o=T0.includes(t.posture)||this.resting>E0,s=1-Math.exp(-e*(o?C0:S0));for(let t of new Set([...i.keys(),...a.keys()])){let n=i.get(t)??0,r=n+((a.get(t)??0)-n)*(e>0?s:1);r<.004&&!a.has(t)?i.delete(t):i.set(t,r)}this.stride(e,t),n.clear();let c=this.gestures(e),l=e=>Math.min(1,c.reduce((t,[n,r])=>t+(e(n)?r:0),0)),[u,d]=[1-l(()=>!0),1-l(e=>!e.isUpper)];for(let[e,r]of i)n.add(e,this.timeOf(e,t),r,{upper:u,lower:d,isLevel:e===`jump`&&t.rise!==null});for(let[{name:e,t,isUpper:r},i]of c)n.add(e,t,i,{lower:+!r});n.finish(),t.seat!==null&&t.seat!==void 0&&(n.hips=[0,t.seat/r.hipHeight-1,0]),this.turnTo(t),r.place(n),this.stand(t,e);for(let e of iv){let r=t.holds?.[e];r&&this.hold(e,r),this.hands.close(n.turns,e,r?(r.grip??1)*r.share:0)}r.place(n)}goalsFor(e,t){let{mode:n,posture:r,rise:i,seat:a}=e,o=new Map,s=Math.abs(e.speed)/this.skeleton.hipHeight;if(n===`seat`)return o.set(a===null?`sit`:`bench`,1),o;if(n===`water`){let t=G(.12,.7,s);return o.set(`float`,1-t),o.set(`swim`,t*(1-e.hurry)),o.set(`crawl`,t*e.hurry),o}if(i!==null){let e=G(3,5.5,s);return o.set(`jump`,1-e),o.set(`leap`,e),o}if(r===`low`){let e=G(v0,.6,s);return o.set(`crouch`,1-e),o.set(`sneak`,e),o}if(r!==`up`)return o.set(r,1),o;this.goalsForGait(o,e,s,t);let c=(1-G(0,x0,this.sinceLanding))*(1-.75*G(.5,3,s));return c>.01&&(o.forEach((e,t)=>o.set(t,e*(1-c))),o.set(`jump`,c)),o}goalsForGait(e,t,n,r){let i=Math.max(G(v0,.9,n),.4*Math.abs(t.turning));if(i<1&&e.set(this.idleFor(r,i),1-i),t.speed<0){e.set(`back`,i);return}let a=0;for(;a<_0.length-2&&n>_0[a+1][1];)a++;let[[o,s],[c,l]]=[_0[a],_0[a+1]],u=G(s,l,n),d=e=>e===`walk`?t.gait??e:e;e.set(d(o),i*(1-u)),e.set(d(c),i*u)}idleFor(e,t){return this.restless-=e,t>.1?(this.idle=`stand`,this.restless=tv[0]):this.restless<0&&(this.idle=this.idle===`stand`?[`look`,`fold`][Math.floor(this.clock)%2]:`stand`,this.restless=W(...tv,this.clock*.37%1)),this.idle}stride(e,t){let{shares:n,moves:r,skeleton:i}=this,[a,o]=[0,0];for(let[e,t]of n){let{pace:n}=r.list[e];n&&(a+=t*n*i.hipHeight*r.length(e),o+=t)}if(o>.01){let n=Math.abs(t.speed)/(a/o);this.phase=(this.phase+e*Math.max(n,.8*Math.abs(t.turning)))%1}}timeOf(e,{rise:t}){let{moves:n,clock:r,strokes:i}=this,a=n.length(e);if(n.list[e].pace)return this.phase*a;if(e===`jump`){let e=t===null?1:U((y0-t)/(2*y0),0,1);return W(...b0,e)*a+(t===null?this.sinceLanding:0)}return e===`swim`||e===`crawl`?i:r}get resting(){return T0.reduce((e,t)=>e+(this.shares.get(t)??0),0)}gestures(e){let t=this.resting>E0;for(let n of this.acts)n.t+=n.t>0||!t?e:0;return this.acts=this.acts.filter(({t:e,length:t})=>e<t),this.acts.map(e=>[e,G(0,w0,e.t)*G(0,w0,e.length-e.t)])}turnTo({look:[e,t],twist:n=0,lean:r=0}){let{pose:i,aside:a,upwards:o,twists:s}=this,c=U(e-n,-78,av)*H,l=U(t-r,-60,ov)*H,u=[0,0,0,1];s.forEach((e,t)=>{(e||a[t])&&(S1(u,0,w1([0,1,0],-n*H*e-c*a[t]),0,w1([1,0,0],l*o[t]+r*H*e),0),E1(i.turns,t*4,u))})}stand({ground:e,feet:t,seat:n},r){let{pose:i,skeleton:a}=this;if(n!=null&&t){this.footing=0,iv.forEach(e=>a.reach(i,nv[e],t[e],[e===`l`?-.25:.25,1,-.6]));return}if(this.ground=e??this.ground,this.footing+=(+!!e-this.footing)*(r>0?1-Math.exp(-r*ev):1),this.footing<.01)return;let o=this.ground.map(e=>e*this.footing),s=Math.min(...o,0);i.hips[1]+=s/a.hipHeight,a.place(i),iv.forEach((e,t)=>{let[n,r,c]=nv[e].map(e=>a.at(e)),l=n0(r,r0(n,n0(c,n),.5));a.reach(i,nv[e],r0(c,[0,o[t]-s,0]),l[2]<-.01?l:[0,0,-1])})}hold(e,{point:t,way:n,ahead:r,pole:i,share:a=1}){let{pose:o,skeleton:s,hands:c}=this,{along:l,palm:u,across:d,hollow:f}=c.sides[e],p=s.numbers[`hand_${e}`],m=s.at(`upperarm_${e}`),h=r??n0(t,r0(m,i,.35)),g=o0([d,l,u],e===`r`?n:n.map(e=>-e),h),_=n0(t,C1(g,0,...f));s.reach(o,rv[e],_,i,a),function(e,t,n,r){let i=e[t]*n[0]+e[t+1]*n[1]+e[t+2]*n[2]+e[t+3]*n[3]<0?-1:1,a=n.map((n,a)=>e[t+a]*(1-r)+i*n*r),o=Math.hypot(...a)||1;a.forEach((n,r)=>e[t+r]=n/o)}(o.turns,p*4,g,a);let v=s.numbers[`lowerarm_${e}`]*4,y=a0(n0(s.at(`hand_${e}`),s.at(`lowerarm_${e}`))),b=function(e,t,n,r){let i=[-e[t],-e[t+1],-e[t+2],e[t+3]],a=[0,0,0,0];S1(a,0,n,0,i,0);let o=2*Math.atan2(e0(a,r),a[3]);return o>Math.PI?o-2*Math.PI:o<-Math.PI?o+2*Math.PI:o}(o.turns,v,o.turns.slice(p*4,p*4+4),y);E1(o.turns,v,w1(y,b/2))}},uv=[`female`,`male`],dv=3,fv=12,pv=25,mv=e=>[Math.max(0,1-2*e),1-Math.abs(2*e-1),Math.max(0,2*e-1)],hv=class{constructor(e){Object.assign(this,e),this.count=this.base.length/3,this.formCount=this.forms.length/this.base.length,this.names=this.bones.map(([e])=>e),this.parents=this.bones.map(([,e])=>e),this.slides={};let t=0;this.sliders.forEach((e,n)=>{let[r,i]=[this.slid[2*n],this.slid[2*n+1]];this.slides[e]=[[t,t+r],[t+r,t+r+i]],t+=r+i}),this.skinIndex=function(e){let t=new Uint32Array(e.length/4*6);for(let n=0;n<e.length/4;n++){let[r,i,a,o]=e.subarray(n*4,n*4+4);t.set([r,i,a,r,a,o],n*6)}return t}(this.skinQuads)}shape(e,t=new Float32Array(this.count*3)){let{base:n,forms:r}=this;t.set(n),this.sharesOf(e).forEach((e,n)=>{if(Math.abs(e)<1e-4)return;let i=n*t.length;for(let n=0;n<t.length;n++)t[n]+=e*r[i+n]});for(let[n,[r,i]]of Object.entries(this.slides)){let a=e.sliders?.[n]??0;a&&this.slide(t,a<0?r:i,Math.abs(a))}return this.stretch(t,e.height)}sharesOf({sex:e,age:t,muscle:n,weight:r,people:i}){let{shares:a,formCount:o}=this,s=new Float32Array(o),c=U((t-pv)/65,0,1),[l,u]=[mv(n),mv(r)];return[1-c,c].forEach((t,n)=>{let r=(uv.indexOf(e)*2+n)*fv,c=(e,n)=>{for(let i=0;i<o;i++)s[i]+=t*n*a[(r+e)*o+i]};i.forEach((e,t)=>c(t,e)),l.forEach((e,t)=>u.forEach((n,r)=>c(dv+t*3+r,e*n)))}),s}slide(e,[t,n],r){let{slidPoints:i,slidMoves:a}=this;for(let o=t;o<n;o++)for(let t=0;t<3;t++)e[i[o]*3+t]+=r*a[o*3+t]}stretch(e,t){let n=t=>e[t*3+1],r=Math.min(...Array.from(this.soles,n)),i=Math.max(...Array.from(this.crown,n)),a=t/100/(i-r);for(let t=0;t<e.length;t++)e[t]=(e[t]-(t%3==1?r:0))*a;return this.size=a,e}legsOf(e){let t=t=>e.subarray(this.legs[t]*3,this.legs[t]*3+3);return[`l`,`r`].map((e,n)=>[`thigh`,`thigh`,`calf`,`calf`,`calf`].map((r,i)=>{let a=Array.from({length:8},(e,r)=>t((n*5+i)*8+r)),o=[0,1,2].map(e=>a.reduce((t,n)=>t+n[e]/8,0)),s=Math.max(...a.map(e=>Math.hypot(...o.map((t,n)=>e[n]-t))));return{bone:`${r}_${e}`,middle:o,radius:s}}))}joints(e){let{cubes:t}=this,n=n=>[0,1,2].map(r=>{let i=0;for(let a=0;a<8;a++)i+=e[t[n*8+a]*3+r];return i/8});return this.bones.map(([,,e,t])=>({head:n(e),tail:n(t)}))}},gv=class{constructor({refs:e,weights:t,offsets:n},r){Object.assign(this,{refs:e,weights:t,offsets:n}),this.count=e.length/3,Object.assign(this,this.holdOf(r))}holdOf({holders:e,holds:t,count:n}){let{refs:r,count:i}=this,a={holders:new Uint8Array(i*4),holds:new Uint8Array(i*4)};for(let o=0;o<i;o++){let i=new Map;for(let a=0;a<3;a++){let s=Math.max(0,this.share(o,a));for(let c=0;c<4;c++){let l=c*n+r[o*3+a];t[l]&&i.set(e[l],(i.get(e[l])??0)+s*t[l])}}_v(a,o,i)}return a}share(e,t){let[n,r]=[this.weights[e*2],this.weights[e*2+1]];return[n,r,1-n-r][t]}fit(e,t,n=new Float32Array(this.count*3)){let{refs:r,weights:i,offsets:a,count:o}=this;for(let s=0;s<o;s++){let[o,c,l]=[r[s*3]*3,r[s*3+1]*3,r[s*3+2]*3],[u,d]=[i[s*2],i[s*2+1]],f=1-u-d;for(let r=0;r<3;r++)n[s*3+r]=u*e[o+r]+d*e[c+r]+f*e[l+r]+a[s*3+r]*t}return n}};function _v({holders:e,holds:t},n,r){let i=[...r].sort((e,t)=>t[1]-e[1]).slice(0,4),a=i.reduce((e,[,t])=>e+t,0),o=255;i.forEach(([r,i],s)=>{let c=s?Math.min(o,Math.round(i/a*255)):0;e[n*4+s]=r,t[n*4+s]=c,o-=c}),t[n*4]=o}var vv=1.1,yv=class{constructor(e){this.columns=Math.max(...e.map(({columns:e})=>e));let t=e.reduce((e,t)=>e+t.rows,0);this.grid=new Float32Array(this.columns*t*4);let[n,r,i,a,o]=[[],[],[],[],[]],s=0;for(let t of e){let{columns:e,rows:c,fine:l,folds:u,u:d,v:f,closed:p}=t,[m,h]=[(e-1)*l[0]+1,(c-1)*l[1]+1],g=e=>p?(e+m-1)%(m-1):U(e,0,m-1),_=(e,t)=>u[U(t,0,h-1)*m+g(e)];o.push(...xv(m,h,n.length/3));for(let t=0;t<h;t++)for(let o=0;o<m;o++)n.push(o/l[0],s+t/l[1],_(o,t)),r.push((_(o+1,t)-_(o-1,t))*l[0]/2,(_(o,t+1)-_(o,t-1))*l[1]/2,0),i.push(e-1,s,s+c-1,+!!p),a.push(d[o],f[t]);t.rowsOfGrid=this.grid.subarray(s*this.columns*4,(s+c)*this.columns*4),t.widthOfGrid=this.columns,s+=c}this.places=Float32Array.from(n),this.slopes=Float32Array.from(r),this.ends=Uint8Array.from(i),this.uv=Float32Array.from(a),this.index=Uint32Array.from(o)}},bv=e=>U((vv-e)/.10000000000000009,0,2);function xv(e,t,n=0){let r=[];for(let i=0;i<t-1;i++)for(let t=0;t<e-1;t++){let a=n+i*e+t;r.push(a,a+e,a+e+1,a,a+e+1,a+1)}return r}function Sv(e,t,n,r=!1){let i=new Float32Array(e.length),a=(t,n)=>[0,1,2].map(r=>e[n*3+r]-e[t*3+r]);for(let e=0;e<n;e++)for(let o=0;o<t;o++){let[s,c]=r?[o===0?t-2:o-1,o===t-1?1:o+1]:[Math.max(o-1,0),Math.min(o+1,t-1)],l=a(e*t+s,e*t+c),u=a(Math.max(e-1,0)*t+o,Math.min(e+1,n-1)*t+o);i.set(a0(t0(u,l)),(e*t+o)*3)}return i}var Cv=.02,wv=3,Tv=4,Ev=1.2,ey=40,ty=9.8,ny={fall:1,along:.35,across:.75},ry={fall:.04,along:2.2,across:4.5},iy=1.1,ay=1,oy=14,sy=.72,cy=1.1,ly=.014,uy=.018,dy=class{constructor(e,t,n){Object.assign(this,e[`${n}grid`]);let r=t=>e[n+t];this.hold=new gv({refs:r(`refs`),weights:r(`weights`),offsets:r(`offsets`)},t);let{count:i}=this.hold,a=()=>new Float64Array(i*3);Object.assign(this,{at:a(),next:a(),speeds:a(),goals:a(),lastGoals:a()}),this.outs=a(),this.triangles=xv(this.columns,this.rows),Object.assign(this,{folds:r(`folds`),u:r(`u`),v:r(`v`)})}fit(e,t,n){let{columns:r,rows:i,hold:a}=this,o=this.places=a.fit(e,t,this.places);this.size=t;let s=(e,t)=>Math.hypot(...[0,1,2].map(n=>o[e*3+n]-o[t*3+n]));this.down=new Float64Array(a.count),this.across=new Float64Array(a.count),this.reach=new Float64Array(a.count);for(let e=0;e<a.count;e++)this.down[e]=e<r?0:s(e,e-r),this.reach[e]=e<this.pins*r?0:this.reach[e-r]+this.down[e],this.across[e]=e%r<r-1?s(e,e+1):0;this.normals=Sv(o,r,i,this.closed),this.inside=this.legs?n:[],this.isFresh=!0}move(e,t,n,{wind:r,isInWater:i=!1,floor:a=-1/0}){let{at:o,next:s,speeds:c,goals:l,lastGoals:u}=this;u.set(l),this.aim(t.matrices,n);let d=this.inside.map(e=>e.map(({bone:e,middle:r})=>my(t,e,r,n))),f=Math.hypot(l[0]-u[0],l[1]-u[1],l[2]-u[2]),p={wind:r,floor:a,stuff:i?ry:ny};if(this.isFresh||!(f<Ev)){o.set(l),s.set(l),u.set(l),c.fill(0),this.isFresh=!1;for(let e=0;e<ey;e++)this.step(Cv,1,d,d,p)}else if(e>0){let t=U(Math.ceil(e/Cv),1,wv),n=Math.min(e,Cv*wv)/t;for(let e=1;e<=t;e++)this.step(n,e/t,this.lastLegs,d,p)}this.lastLegs=d,this.write(n)}write(e){let{at:t,across:n,size:r,columns:i,rows:a,rowsOfGrid:o,widthOfGrid:s}=this;for(let c=0;c<a;c++)for(let a=0;a<i;a++){let l=(c*i+a)*3,u=(c*s+a)*4,d=t[l]-e[12],f=t[l+1]-e[13],p=t[l+2]-e[14];o[u]=e[0]*d+e[1]*f+e[2]*p,o[u+1]=e[4]*d+e[5]*f+e[6]*p,o[u+2]=e[8]*d+e[9]*f+e[10]*p;let m=a<i-1?l:l-3,h=t[m+3]-t[m],g=t[m+4]-t[m+1],_=t[m+5]-t[m+2];o[u+3]=bv(Math.sqrt(h*h+g*g+_*_)/n[m/3])*r}}aim(e,t){let{places:n,normals:r,goals:i,outs:a,hold:o}=this,{holders:s,holds:c,count:l}=o;for(let o=0;o<l;o++){let[l,u,d]=[n[o*3],n[o*3+1],n[o*3+2]],[f,p,m]=[r[o*3],r[o*3+1],r[o*3+2]],[h,g,_,v,y,b]=[0,0,0,0,0,0];for(let t=0;t<4;t++){let n=c[o*4+t]/255;if(n){let r=s[o*4+t]*12;h+=n*(e[r]*l+e[r+1]*u+e[r+2]*d+e[r+3]),g+=n*(e[r+4]*l+e[r+5]*u+e[r+6]*d+e[r+7]),_+=n*(e[r+8]*l+e[r+9]*u+e[r+10]*d+e[r+11]),v+=n*(e[r]*f+e[r+1]*p+e[r+2]*m),y+=n*(e[r+4]*f+e[r+5]*p+e[r+6]*m),b+=n*(e[r+8]*f+e[r+9]*p+e[r+10]*m)}}i[o*3]=t[0]*h+t[4]*g+t[8]*_+t[12],i[o*3+1]=t[1]*h+t[5]*g+t[9]*_+t[13],i[o*3+2]=t[2]*h+t[6]*g+t[10]*_+t[14];let x=Math.hypot(v,y,b)||1;a[o*3]=(t[0]*v+t[4]*y+t[8]*b)/x,a[o*3+1]=(t[1]*v+t[5]*y+t[9]*b)/x,a[o*3+2]=(t[2]*v+t[6]*y+t[10]*b)/x}}step(e,t,n,r,{wind:i,floor:a,stuff:o}){let{at:s,next:c,speeds:l,goals:u,lastGoals:d,outs:f,columns:p,pins:m,light:h}=this,[g,_]=[o.along*h,o.across*h],v=m*p*3;for(let e=0;e<v;e++)c[e]=d[e]+(u[e]-d[e])*t;let y=ty*o.fall;for(let n=v;n<s.length;n+=3){let r=_*((i[0]-l[n])*f[n]+(i[1]-l[n+1])*f[n+1]+(i[2]-l[n+2])*f[n+2]);for(let a=0;a<3;a++){let o=n+a,p=d[o]+(u[o]-d[o])*t,m=(i[a]-l[o])*g+f[o]*r+(p-s[o])*oy;l[o]+=e*(m-(a===1?y:0)),c[o]=s[o]+e*l[o]}}let b=r.map((e,r)=>e.map((e,i)=>e.map((e,a)=>n[r][i][a]+(e-n[r][i][a])*t)));for(let e=0;e<Tv;e++)this.pullDown(),this.pullAcross(),e>=2&&this.clearLegs(b),this.stayNear(t,a),this.partFlaps(),this.closeRing();let x=Math.max(0,1-iy*e)/e,S=c[1]-s[1];for(let t=0;t<s.length;t++){let n=c[t]-s[t];l[t]=(t%3==1?Math.min(n,S+ay*e):n)*x,s[t]=c[t]}}pullDown(){let{next:e,down:t,reach:n,columns:r,pins:i}=this,a=(i-1)*r;for(let o=i*r;o<t.length;o++){let s=o-r;fy(e,o*3,s*3,t[o],s<i*r?1:.65),fy(e,o*3,(a+o%r)*3,n[o],1)}}pullAcross(){let{next:e,across:t,columns:n,pins:r}=this;for(let i=r*n;i<t.length;i++)t[i]&&py(e,i*3,i*3+3,t[i]*sy,t[i]*cy,.5)}closeRing(){let{next:e,columns:t,pins:n,rows:r,closed:i}=this;for(let a=n;i&&a<r;a++){let n=a*t*3,r=n+(t-1)*3;for(let t=0;t<3;t++)e[n+t]=e[r+t]=(e[n+t]+e[r+t])/2}}partFlaps(){let{next:e,outs:t,columns:n,pins:r,lap:i,size:a,rows:o}=this;if(i)for(let s=r;s<o;s++)for(let r=0;r<=i;r++){let o=(s*n+r)*3,c=(s*n+n-1-i+r)*3,[l,u,d]=[t[o],t[o+1],t[o+2]],f=(e[o]-e[c])*l+(e[o+1]-e[c+1])*u+(e[o+2]-e[c+2])*d;fy(e,o,c,(.025+.01*s)*a,.5);let p=ly*a-f;p>0&&(e[o]+=l*p,e[o+1]+=u*p,e[o+2]+=d*p)}}clearLegs(e){let{next:t,outs:n,columns:r,pins:i,size:a,lap:o}=this,s=o&&3*(o+2);this.inside.forEach((o,c)=>{for(let l=0;l<o.length-1;l++){let[u,d]=[e[c][l],e[c][l+1]],[f,p,m]=[d[0]-u[0],d[1]-u[1],d[2]-u[2]],h=f*f+p*p+m*m,[g,_]=[o[l].radius+uy*a,o[l+1].radius+uy*a];for(let e=i*r*3;e<t.length;e+=3){let[i,o,c]=[t[e]-u[0],t[e+1]-u[1],t[e+2]-u[2]],l=U((i*f+o*p+c*m)/h,0,1),d=g+(_-g)*l+(e%(r*3)<s?2*ly*a:0),[v,y,b]=[i-f*l,o-p*l,c-m*l],x=v*n[e]+y*n[e+1]+b*n[e+2],S=d*d-(v*v+y*y+b*b-x*x),C=S>0?Math.sqrt(S)-x:0;C>0&&(t[e]+=n[e]*C,t[e+1]+=n[e+1]*C,t[e+2]+=n[e+2]*C)}}})}stayNear(e,t){let{next:n,goals:r,lastGoals:i,loose:a,columns:o,pins:s,rows:c,size:l}=this,u=t+ly;for(let t=s;t<c;t++){let s=a[t]*l;for(let a=t*o*3;a<(t+1)*o*3;a+=3){let t=i[a]+(r[a]-i[a])*e,o=i[a+1]+(r[a+1]-i[a+1])*e,c=i[a+2]+(r[a+2]-i[a+2])*e,l=Math.sqrt((n[a]-t)**2+(n[a+1]-o)**2+(n[a+2]-c)**2);if(l>s){let e=s/l;n[a]=t+(n[a]-t)*e,n[a+1]=o+(n[a+1]-o)*e,n[a+2]=c+(n[a+2]-c)*e}n[a+1]=Math.max(n[a+1],u)}}}},fy=(e,t,n,r,i)=>py(e,t,n,0,r,i);function py(e,t,n,r,i,a){let o=e[n]-e[t],s=e[n+1]-e[t+1],c=e[n+2]-e[t+2],l=Math.sqrt(o*o+s*s+c*c);if(l<=i&&l>=r||l<1e-6)return;let u=1-(l>i?i:r)/l,d=u*a,f=u*(1-a);e[t]+=o*d,e[t+1]+=s*d,e[t+2]+=c*d,e[n]-=o*f,e[n+1]-=s*f,e[n+2]-=c*f}function my({numbers:e,matrices:t},n,[r,i,a],o){let s=e[n]*12,[c,l,u]=[0,4,8].map(e=>t[s+e]*r+t[s+e+1]*i+t[s+e+2]*a+t[s+e+3]);return[0,1,2].map(e=>o[e]*c+o[4+e]*l+o[8+e]*u+o[12+e])}var hy=.09,gy=.85,_y=.6,vy=class extends gv{constructor(e,t,n=``){let r=t=>e[n+t];super({refs:r(`refs`),weights:r(`weights`),offsets:r(`offsets`)},t),this.points=r(`points`),this.uv=r(`uv`),this.index=Uint32Array.from(r(`index`)),this.covers=r(`covers`)??new Int32Array,this.rim=r(`rim`),this.hem=r(`hem`),this.drapes=Array.from({length:r(`hangs`)??0},(r,i)=>new dy(e,t,`${n}hang${i}.`)),this.surface=this.drapes.length?new yv(this.drapes):null}get edge(){let e=Array.from(this.rim,e=>this.places.subarray(e*3,e*3+3)),t=t=>e.reduce((e,n)=>e+t(n),0)/e.length,[n,r]=[t(e=>e[1]),t(e=>e[2])],i=t(e=>(e[2]-r)*(e[1]-n))/t(e=>(e[2]-r)**2);return[0,1,-i,i*r-n]}thicken(e){for(let t of e)for(let e=0;e<this.count;e++){let[n,r,i]=this.places.subarray(e*3,e*3+3),a=t.findIndex(({middle:e},n)=>n&&r<=t[n-1].middle[1]&&r>e[1]);if(a>0&&n*t[a].middle[0]>0){let[e,o]=[t[a-1],t[a]],s=(e.middle[1]-r)/(e.middle[1]-o.middle[1]),[c,l]=[0,2].map(t=>W(e.middle[t],o.middle[t],s)),u=s<.5?e:o;u.radius=Math.max(u.radius,Math.hypot(n-c,i-l))}}}tighten(e){let{places:t,offsets:n}=this;for(let r=0;r<t.length;r++)t[r]-=_y*n[r]*e}gather({edge:[,,e,t]},n){let{places:r,offsets:i,count:a}=this;for(let o=0;o<a;o++){let a=1-G(0,hy,r[o*3+1]+e*r[o*3+2]+t);for(let e=0;a&&e<3;e++)r[o*3+e]-=gy*a*i[o*3+e]*n}}};function yy(e,t,n=new Float32Array(e.length)){n.fill(0);for(let r=0;r<t.length;r+=3){let[i,a,o]=[t[r]*3,t[r+1]*3,t[r+2]*3],[s,c,l]=[e[a]-e[i],e[a+1]-e[i+1],e[a+2]-e[i+2]],[u,d,f]=[e[o]-e[i],e[o+1]-e[i+1],e[o+2]-e[i+2]],[p,m,h]=[c*f-l*d,l*u-s*f,s*d-c*u];for(let e of[i,a,o])n[e]+=p,n[e+1]+=m,n[e+2]+=h}for(let e=0;e<n.length;e+=3){let t=Math.hypot(n[e],n[e+1],n[e+2])||1;n[e]/=t,n[e+1]/=t,n[e+2]/=t}return n}var by=-.02,xy=.005,Sy=.003,Cy=.55,wy=2*Math.PI;function Ty(e,t){let[n,r,i]=e.subarray(t*3,t*3+3),a=Math.max(Math.hypot(n,i-by),1e-6);return{y:r,z:i,far:a,turn:Math.atan2(n,i-by),way:[n/a,(i-by)/a]}}function Ey(e,t,{way:n},r){e[t*3]=n[0]*r,e[t*3+2]=by+n[1]*r}function e2({places:e,triangles:t},n,r){let i=[];for(let a=0;a<t.length;a+=3){let o=[0,1,2].map(n=>e[t[a+n]*3+1]);Math.min(...o)<=r&&Math.max(...o)>=n&&i.push(t[a],t[a+1],t[a+2])}return i}function t2({places:e,triangles:t},{y:n,way:[r,i]}){let a=-1/0;for(let o=0;o<t.length;o+=3){let s=0,[c,l]=[0,0];for(let u=0;u<3;u++){let d=t[o+u]*3,f=t[o+(u+1)%3]*3,[p,m]=[e[d+1]-n,e[f+1]-n];if(p>0==m>0)continue;let h=p/(p-m),g=e[d]+(e[f]-e[d])*h,_=e[d+2]+(e[f+2]-e[d+2])*h-by;if(s++){let[e,t]=[r*l-i*c,r*_-i*g];if(e>0!=t>0){let n=e/(e-t);a=Math.max(a,r*(c+(g-c)*n)+i*(l+(_-l)*n))}}[c,l]=[g,_]}}return a}var n2=.9995,r2=class{constructor(e){this.body=e,this.names=e.names,this.parents=e.parents,this.numbers=Object.fromEntries(this.names.map((e,t)=>[e,t])),this.places=new Float32Array(this.names.length*3),this.matrices=new Float32Array(this.names.length*12)}fit(e){this.joints=this.body.joints(e),this.rest=this.joints.map(({head:e})=>e),this.steps=this.rest.map((e,t)=>n0(e,this.rest[this.parents[t]]??[0,0,0]))}get hipHeight(){return this.rest[this.numbers.pelvis][1]}place({turns:e,hips:t}){let{places:n,parents:r,steps:i,hipHeight:a}=this;r.forEach((r,o)=>{let s=i[o];if(r<0){n.set(r0(s,t,a),o*3);return}let[c,l,u]=C1(e,r*4,...s);n[o*3]=n[r*3]+c,n[o*3+1]=n[r*3+1]+l,n[o*3+2]=n[r*3+2]+u})}at(e){let t=this.numbers[e]*3;return[this.places[t],this.places[t+1],this.places[t+2]]}carried(e,t,n){let r=this.numbers[t];return r0(this.at(t),C1(e.turns,r*4,...n0(n,this.rest[r])))}reach(e,t,n,r,i=1){if(i<=0)return;let[a,o,s]=t.map(e=>this.numbers[e]),[c,l,u]=t.map(e=>this.at(e)),d=i<1?r0(u,n0(n,u),i):n,[f,p]=[i0(n0(l,c)),i0(n0(u,l))],m=n0(d,c),h=Math.min(Math.max(i0(m),Math.abs(f-p)+.01),(f+p)*n2),g=a0(m),_=a0(n0(r,g.map(e=>e*e0(r,g)))),v=Math.acos(Math.min(1,Math.max(-1,(f**2+h**2-p**2)/(2*f*h)))),y=r0(r0(c,g,f*Math.cos(v)),_,f*Math.sin(v)),b=r0(c,g,h);E1(e.turns,a*4,T1(a0(n0(l,c)),a0(n0(y,c)))),E1(e.turns,o*4,T1(a0(n0(u,l)),a0(n0(b,y)))),this.places.set(y,o*3),this.places.set(b,s*3)}poleOf(e,t){let[n,r,i]=e.map(e=>this.at(e)),a=a0(n0(i,n)),o=n0(r,n),s=n0(o,a.map(e=>e*e0(o,a)));return i0(s)>.02?a0(s):t}bend({turns:e}){let{matrices:t,places:n,rest:r}=this;return r.forEach((r,i)=>{let[a,o,s,c]=e.subarray(i*4,i*4+4);[[1-2*(o*o+s*s),2*(a*o-c*s),2*(a*s+c*o)],[2*(a*o+c*s),1-2*(a*a+s*s),2*(o*s-c*a)],[2*(a*s-c*o),2*(o*s+c*a),1-2*(a*a+o*o)]].forEach((e,a)=>{t.set([...e,n[i*3+a]-e0(e,r)],i*12+a*4)})}),t}};function i2(e,t=e.length/4){let n=new gs(e,t,e.length/4/t,E,v);return n.needsUpdate=!0,n}var a2=`
  uniform highp sampler2D uBones;
  in vec4 holders, holds; // the bones that hold a point, and how firmly
  void bend(inout vec3 p, inout vec3 n) {
    vec4 x = vec4(0.);
    vec4 y = vec4(0.);
    vec4 z = vec4(0.);
    for (int k = 0; k < 4; k++) {
      int i = int(holders[k] + .5) * 3;
      x += holds[k] * texelFetch(uBones, ivec2(i, 0), 0);
      y += holds[k] * texelFetch(uBones, ivec2(i + 1, 0), 0);
      z += holds[k] * texelFetch(uBones, ivec2(i + 2, 0), 0);
    }
    p = vec3(dot(x, vec4(p, 1.)), dot(y, vec4(p, 1.)), dot(z, vec4(p, 1.)));
    n = vec3(dot(x.xyz, n), dot(y.xyz, n), dot(z.xyz, n));
  }
`,o2=`
  uniform highp sampler2D uGrid; // where its points are, and how deep the folds are there
  in vec4 ends; // the last column of this cloth, its first row and its last one, whether it goes all around
  // the shares of four points in a row on a smooth line through them, t from the second to the third, and how they change
  vec4 shares(float t) {
    float s = 1. - t;
    return vec4(-t * s * s, 2. + t * t * (3. * t - 5.), t * (1. + t * (4. - 3. * t)), -t * t * s) * .5;
  }
  vec4 changes(float t) {
    return vec4(-1. + t * (4. - 3. * t), t * (9. * t - 10.), 1. + t * (8. - 9. * t), t * (3. * t - 2.)) * .5;
  }
  int beside(int column) {
    int last = int(ends.x + .5);
    return ends.w > .5 ? (column + last) % last : clamp(column, 0, last);
  }
  // p: column and row, metres that a fold stands out. n: how much farther it does at the next column and at the next row
  void bend(inout vec3 p, inout vec3 n) {
    ivec2 cell = ivec2(floor(p.xy));
    vec2 t = p.xy - vec2(cell);
    vec4 across = shares(t.x);
    vec4 along = shares(t.y);
    vec4 acrossChange = changes(t.x);
    vec4 alongChange = changes(t.y);
    vec4 place = vec4(0.);
    vec4 right = vec4(0.);
    vec4 down = vec4(0.);
    for (int j = 0; j < 4; j++) {
      int row = clamp(cell.y + j - 1, int(ends.y + .5), int(ends.z + .5));
      vec4 line = vec4(0.);
      vec4 change = vec4(0.);
      for (int i = 0; i < 4; i++) {
        vec4 point = texelFetch(uGrid, ivec2(beside(cell.x + i - 1), row), 0);
        line += across[i] * point;
        change += acrossChange[i] * point;
      }
      place += along[j] * line;
      right += along[j] * change;
      down += alongChange[j] * line;
    }
    vec3 away = cross(down.xyz, right.xyz);
    away *= inversesqrt(max(dot(away, away), 1e-20));
    p = place.xyz + away * p.z * place.w;
    n = cross(down.xyz + away * n.y * place.w, right.xyz + away * n.x * place.w);
    n *= inversesqrt(max(dot(n, n), 1e-20));
  }
`,s2=({bones:e,grid:t})=>t?{glsl:o2,uniforms:{uGrid:{value:t}}}:{glsl:a2,uniforms:{uBones:{value:e}}},c2=`
    uniform vec4 uEdge;
    uniform float uBehind; // metres by which something counts as farther away, so that what lies over it hides it
    out vec3 vRay, vN;
    out vec2 vPlace;
    out float vOver;
    void main() {
      vec3 p = position;
      vec3 n = normal;
      vOver = dot(uEdge, vec4(p, 1.));
      bend(p, n);
      vec4 seen = modelViewMatrix * vec4(p, 1.);
      vRay = seen.xyz * mat3(viewMatrix); // from the eye, as in things/build.js
      vN = mat3(modelMatrix) * n;
      vPlace = uv;
      gl_Position = projectionMatrix * seen;
      if (uBehind > 0.) {
        vec4 behind = projectionMatrix * vec4(seen.xyz * (1. + uBehind / length(seen.xyz)), 1.);
        gl_Position.z = behind.z / behind.w * gl_Position.w;
      }
    }
  `,l2=q+t1+r1+`
    uniform sampler2D uPicture;
    uniform vec3 uColour, uSecond;
    uniform float uLit, uGloss, uShown;
    in vec3 vRay, vN;
    in vec2 vPlace;
    in float vOver; // metres over the edge of the hat
    
  vec3 folded(vec3 N, vec2 slope) {
    vec3 px = dFdx(vRay);
    vec3 py = dFdy(vRay);
    vec2 tx = dFdx(vPlace);
    vec2 ty = dFdy(vPlace);
    vec3 a = cross(py, N);
    vec3 b = cross(N, px);
    vec3 right = a * tx.x + b * ty.x;
    vec3 down = a * tx.y + b * ty.y;
    float size = inversesqrt(max(max(dot(right, right), dot(down, down)), 1e-20));
    return normalize(N + right * size * slope.x - down * size * slope.y);
  }

    void main() {
      vec3 P = cameraPosition + vRay;
      if (uMirror > .5 && P.y < 0.) discard;
      if (uShown < 1. && uMirror < .5 && isHole(1. - uShown)) discard;
      float dist = length(vRay);
      vec3 v = vRay / dist;
      vec3 N = normalize(vN);
      float lit = uLit * pastHero(P + N * .012 + uSun * .008);
      vec3 H = normalize(uSun - v);
      float edge = pow(clamp(1. + dot(v, N), 0., 1.), 4.);
  `,u2=`
      gl_FragColor = vec4(tone(hazed(col, v, dist)), 1.);
    }
  `,d2={solid:`void main() { gl_FragColor = vec4(1.); }`,hair:`
    uniform sampler2D uPicture;
    in vec2 vPlace;
    void main() {
      if (texture(uPicture, clamp(vPlace, .003, .997) * vec2(.5, 1.) + vec2(.5, 0.)).r < .42) discard;
      gl_FragColor = vec4(1.);
    }
  `},f2={skin:l2+`
      vec3 c = pow(texture(uPicture, vPlace).rgb, vec3(2.2)) / .55;
      c.gb *= 1. + uSecond.x * .8 * max(c.r / max(c.g, .01) - 1.12, 0.); // paler lips
      c *= uColour * .62;
      // light goes a little way under the skin and comes back red
      float d = dot(N, uSun);
      vec3 sunlit = uSunlight / PI * lit * clamp((vec3(d) + vec3(.16, .08, .05)) / vec3(1.16, 1.08, 1.05), 0., 1.);
      float gloss = .05 * pow(max(dot(N, H), 0.), 24.) + .22 * edge * pow(max(dot(N, H), 0.), 12.);
      vec3 col = c * (sunlit + ambient(N) + firelight(P, N)) + uSunlight * gloss * lit * .35
        + skyAt(reflect(v, N), 5.) * (.012 + .05 * edge);
  `+u2,eyes:l2+`
      vec3 c = pow(texture(uPicture, vPlace).rgb, vec3(2.2));
      float iris = ramp(.35, .75, (c.r - c.b) / max(c.r, .02)) * ramp(.0, .02, c.r);
      c = mix(c * .92, uColour * (.25 + 5.5 * c.r), iris);
      vec3 col = c * (uSunlight / PI * lit * max(dot(N, uSun), 0.) * .8 + ambient(N) * .75 + firelight(P, N));
      vec3 back = reflect(v, N);
      col += skyAt(back, 4.) * ramp(-.2, .3, back.y) * (.025 + .14 * edge)
        + uSunlight * lit * ramp(.990, .998, dot(N, H)) * 1.2;
  `+u2,cloth:l2+`
      if (dot(N, v) > 0.) N = -N;
      vec2 q = clamp(vPlace, .004, .996) * .5;
      vec4 light = texture(uPicture, q);
      if (light.a < .5) discard; // between the hairs of fur
      vec3 shade = light.rgb;
      float bright = dot(shade, vec3(.3, .59, .11)) * 2.;
      float second = texture(uPicture, q + vec2(.5, 0.)).r;
      vec2 slope = vec2(texture(uPicture, q + vec2(0., .5)).r, texture(uPicture, q + vec2(.5)).r) * 2. - 1.;
      N = folded(N, slope * 1.1);
      vec3 c = mix(uColour, uSecond, second) * pow(bright, 2.2);
      float own = ramp(.1, .2, max(shade.r, max(shade.g, shade.b)) - min(shade.r, min(shade.g, shade.b)));
      c = mix(c, pow(shade, vec3(2.2)), own) * .62; // metal and the like are not dyed
      c *= 1. - .3 * uRain;
      float d = max(dot(N, uSun), 0.);
      vec3 col = c * (uSunlight / PI * lit * d + ambient(N) * clamp(.35 + .65 * bright, 0., 1.) + firelight(P, N))
        + (c * .5 + .03) * skyAt(-v, 6.) * edge * .25
        + uSunlight * lit * uGloss * pow(max(dot(N, H), 0.), 30.) * bright;
  `+u2,hair:l2+`
      if (vOver > 0.) discard; // under the hat
      if (dot(N, v) > 0.) N = -N;
      vec2 q = clamp(vPlace, .003, .997) * vec2(.5, 1.);
      float bright = texture(uPicture, q).r * 2.;
      float a = texture(uPicture, q + vec2(.5, 0.)).r;
      float cover = clamp((a - .42) / max(fwidth(a), .02) + .5, 0., 1.);
      if (cover < .05) discard;
      vec3 c = uColour * (.2 + .6 * bright * bright);
      float d = dot(N, uSun);
      vec3 sunlit = uSunlight / PI * lit * clamp(d * .75 + .25, 0., 1.);
      float gloss = pow(max(dot(N, H), 0.), 14.) * min(bright * bright, 1.5);
      float halo = pow(max(dot(v, uSun), 0.), 6.) * edge;
      vec3 col = c * (sunlit + ambient(N) + firelight(P, N)) + (c * 1.4 + .012) * uSunlight * lit * (gloss * .28 + halo * .5)
        + skyAt(reflect(v, N), 5.) * .02 * bright;
  `+u2.replace(`1.);`,`cover);`),brows:l2+`
      float a = texture(uPicture, vPlace).r;
      vec3 col = uColour * (uSunlight / PI * lit * max(dot(N, uSun) * .8 + .2, 0.) + ambient(N) + firelight(P, N));
      gl_FragColor = vec4(tone(hazed(col, v, dist)), ramp(.02, .75, a) * uGloss);
    }
  `},p2={cloth:{side:2},hair:{side:2,alphaToCoverage:!0},brows:{transparent:!0,depthWrite:!1,side:2}};function m2(e,{lit:t,shown:n,...r}){let{glsl:i,uniforms:a}=s2(r);return o1(q+i+c2,f2[e],{...a,uLit:t,uShown:n,uPicture:{value:null},uColour:{value:new z(1,1,1)},uSecond:{value:new z(1,1,1)},uGloss:{value:e===`brows`?1:.02},uEdge:{value:new rr(0,0,0,-1)},uBehind:{value:0}},p2[e])}var h2=[`#1b1410`],g2={hair:Object.fromEntries([`crop`,`short`,`tousled`,`fringe`,`curls`,`bob`,`square`,`tail`,`braid`,`long`].map(e=>[e,h2])),top:{tee:[`#e9e6df`,`#23305c`],tank:[`#4f8fae`,`#e9e6df`],jumper:[`#6d3b2a`,`#c9a35b`],hoodie:[`#8b8f92`,`#e9e6df`],shirt:[`#4f8fae`,`#e9e6df`],plaid:[`#96281f`,`#22252b`],denim:[`#2f4f86`],jacket:[`#66753c`,`#22252b`],puffer:[`#c65a2e`,`#23305c`],dress:[`#1f5f6b`,`#e9e6df`],overall:[`#8f8f4c`,`#22252b`],robe:[`#2f4f86`,`#c9a35b`,`#6d3b2a`]},bottom:{jeans:[`#2f4f86`],slim:[`#3a4454`],trousers:[`#b98a58`],joggers:[`#8b8f92`,`#e9e6df`],leggings:[`#5a3d7a`],shorts:[`#4f8fae`],sweatshorts:[`#96281f`,`#e9e6df`],skirt:[`#a8506f`,`#e9e6df`]},shoes:{sneakers:[`#e9e6df`,`#96281f`],keds:[`#96281f`,`#e9e6df`],shoes:[`#6d3b2a`],boots:[`#8a5a34`],rubber:[`#66753c`,`#e3d3a4`],idik:[`#4a3324`,`#c65a2e`]},hat:{cap:[`#2f4f86`,`#e9e6df`],beanie:[`#c65a2e`,`#e3d3a4`],panama:[`#e3d3a4`,`#66753c`],fedora:[`#6d3b2a`],bort:[`#96281f`,`#22252b`]}},_2=Object.fromEntries(Object.entries(g2).map(([e,t])=>[e,Object.keys(t)])),v2=[`hair`,`hat`],y2=Object.assign({},...Object.values(g2)),b2=[`colour`,`second`,`sash`],x2={shoes:`leather`,boots:`leather`,idik:`leather`,rubber:`rubber`,puffer:`nylon`},S2=[`overall`,`dress`],C2=[`tee`,`tank`],w2=[`jeans`,`slim`,`trousers`,`joggers`],T2=40,E2={plaid:`shirt`,denim:`shirt`},e4=e=>b2.slice(0,y2[e].length),t4=(e,t)=>({id:e,...Object.fromEntries(e4(e).map((n,r)=>[n,t?.[n]??y2[e][r]]))}),J=(e,t,n,r)=>t4(e,{colour:t,second:n,sash:r}),n4={road:{male:{top:J(`jumper`,`#6d3b2a`,`#c9a35b`),bottom:J(`jeans`,`#3a4454`),shoes:J(`boots`,`#4a3324`),hat:null},female:{top:J(`jumper`,`#1f5f6b`,`#e3d3a4`),bottom:J(`slim`,`#3a4454`),shoes:J(`boots`,`#4a3324`),hat:null}},casual:{male:{top:J(`tee`,`#e9e6df`,`#23305c`),bottom:J(`jeans`,`#2f4f86`),shoes:J(`sneakers`,`#e9e6df`,`#23305c`),hat:null},female:{top:J(`denim`,`#4f8fae`),bottom:J(`slim`,`#23305c`),shoes:J(`keds`,`#e9e6df`,`#e9e6df`),hat:null}},city:{male:{top:J(`shirt`,`#4f8fae`,`#e9e6df`),bottom:J(`trousers`,`#b98a58`),shoes:J(`shoes`,`#6d3b2a`),hat:null},female:{top:J(`tee`,`#e9e6df`,`#22252b`),bottom:J(`skirt`,`#1f5f6b`,`#e3d3a4`),shoes:J(`shoes`,`#22252b`),hat:null}},sport:{male:{top:J(`hoodie`,`#8b8f92`,`#c65a2e`),bottom:J(`joggers`,`#22252b`,`#c65a2e`),shoes:J(`sneakers`,`#c65a2e`,`#e9e6df`),hat:J(`cap`,`#22252b`,`#c65a2e`)},female:{top:J(`tank`,`#3f8f7a`,`#e9e6df`),bottom:J(`leggings`,`#23305c`),shoes:J(`sneakers`,`#e9e6df`,`#3f8f7a`),hat:J(`cap`,`#e9e6df`,`#3f8f7a`)}},summer:{male:{top:J(`tank`,`#e9e6df`,`#1f5f6b`),bottom:J(`shorts`,`#1f5f6b`),shoes:J(`keds`,`#1f5f6b`,`#e9e6df`),hat:J(`panama`,`#e3d3a4`,`#1f5f6b`)},female:{top:J(`dress`,`#96281f`,`#e9e6df`),bottom:J(`skirt`,`#e9e6df`,`#96281f`),shoes:J(`keds`,`#e9e6df`,`#96281f`),hat:J(`panama`,`#e3d3a4`,`#96281f`)}},warm:{male:{top:J(`puffer`,`#c65a2e`,`#23305c`),bottom:J(`jeans`,`#23305c`),shoes:J(`boots`,`#8a5a34`),hat:J(`beanie`,`#23305c`,`#c65a2e`)},female:{top:J(`puffer`,`#a8506f`,`#23305c`),bottom:J(`slim`,`#23305c`),shoes:J(`boots`,`#6d3b2a`),hat:J(`beanie`,`#e9e6df`,`#a8506f`)}},fishing:{male:{top:J(`plaid`,`#2f5a44`,`#22252b`),bottom:J(`trousers`,`#66753c`),shoes:J(`rubber`,`#2f5a44`,`#e3d3a4`),hat:J(`panama`,`#8f8f4c`,`#4a3324`)},female:{top:J(`plaid`,`#96281f`,`#22252b`),bottom:J(`jeans`,`#3a4454`),shoes:J(`rubber`,`#c9a35b`,`#e9e6df`),hat:J(`panama`,`#66753c`,`#e3d3a4`)}},tuvan:{male:{top:J(`robe`,`#2f4f86`,`#c9a35b`,`#6d3b2a`),shoes:J(`idik`,`#4a3324`,`#c65a2e`),hat:J(`bort`,`#96281f`,`#22252b`)},female:{top:J(`robe`,`#96281f`,`#c9a35b`,`#4f8fae`),shoes:J(`idik`,`#6d3b2a`,`#e3d3a4`),hat:J(`bort`,`#2f4f86`,`#4a3324`)}}},r4=Object.keys(n4),i4=[...Object.values(_2).flat(),...r4.flatMap(e=>[`female`,`male`].map(t=>`${e} ${t}`))],a4=(e,t)=>n4[t][e],o4=[{top:[`tee`,`jumper`,`shirt`,`plaid`,`denim`,`hoodie`],bottom:[`jeans`,`slim`,`trousers`,`skirt`],shoes:[`sneakers`,`keds`,`shoes`,`boots`],hat:[null,null,`cap`,`fedora`]},{top:[`tee`,`tank`,`hoodie`],bottom:[`joggers`,`sweatshorts`,`leggings`],shoes:[`sneakers`,`keds`],hat:[null,`cap`]},{top:[`tee`,`tank`,`dress`],bottom:[`shorts`,`sweatshorts`,`skirt`],shoes:[`sneakers`,`keds`],hat:[null,`cap`,`panama`]},{top:[`puffer`,`jacket`,`jumper`],bottom:[`jeans`,`slim`,`trousers`,`joggers`],shoes:[`boots`],hat:[null,`beanie`]},{top:[`plaid`,`jacket`,`overall`],bottom:[`jeans`,`trousers`],shoes:[`rubber`,`boots`],hat:[null,`panama`,`cap`]},{top:[`robe`],bottom:[`jeans`],shoes:[`idik`],hat:[null,`bort`,`bort`]}],s4=[`dress`,`skirt`,`leggings`,`slim`];async function c4(e,t){let n=new Image;n.src=URL.createObjectURL(new Blob([await xg(`data/hero/${e}.webp`,t)],{type:`image/webp`})),await n.decode();let r=new nr(n);return r.flipY=!1,r.anisotropy=4,r.minFilter=d,r.onUpdate=()=>URL.revokeObjectURL(n.src),r.needsUpdate=!0,r}var l4=class{things=new Map;pictures=new Map;constructor(e){this.body=e}fetch(e){return u4(this.things,e,async()=>{let[t,n]=await Promise.all([b1((e=>E2[e]??e)(e)),this.picture(e)]);return{garment:new vy(t,this.body),picture:n}})}picture(e){return u4(this.pictures,e,()=>c4(e))}};function u4(e,t,n){if(!e.has(t)){let r=n();r.catch(()=>e.delete(t)),e.set(t,r)}return e.get(t)}var d4={usual:[`top`,`bottom`,`shoes`],highBoots:[`shoes`,`top`,`bottom`],tucked:[`shoes`,`bottom`,`top`]},f4=[...d4.usual,`sash`,`hat`,`hair`],p4=[`eyes`,`brows`],m4={cloth:.003,leather:.09,nylon:.045,rubber:.2},h4=[0,0,0,-1],g4=.11,_4=.012,v4=e=>`${e} hanging`,y4=new gi,b4=(e,t)=>{y4.set(t),e.value.set(y4.r,y4.g,y4.b)};function x4(e,t,n=!1){b4(e,t);let{value:r}=e,i=n?U((r.x-.3)/.25,0,1):1,[a,o,s]=r.toArray().map(e=>{let[t,n]=[2.51-2.43*e,.03-.59*e];return e+(1.05*(Math.sqrt(n*n+.56*t*e)-n)/(2*t)-e)*i});r.set(a,o,s)}var S4=class{constructor(e,t,n,r){let i=new po;for(let[e,[n,r,a=!1]]of Object.entries(t))i.setAttribute(e,new wa(n,r,a));i.setIndex(new wa(e,1)),this.mesh=new ms(i,n),this.mesh.frustumCulled=!1,this.uniforms=n.uniforms,this.shade=r&&new ms(i,r),this.shade&&(this.shade.frustumCulled=!1)}set picture(e){this.uniforms.uPicture.value=e,this.shade&&(this.shade.material.uniforms.uPicture.value=e)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.shade?.material.dispose()}},C4=class extends S4{constructor({points:e,uv:t,index:n,holders:r,holds:i},...a){let o={position:[new Float32Array(e.length*3),3],normal:[new Float32Array(e.length*3),3],uv:[t,2],holders:[T4(r,e,4),4],holds:[T4(i,e,4),4,!0]};super(n,o,...a),this.points=e,this.triangles=Uint32Array.from(n,t=>e[t]),this.all=n}shape(e){let{position:t,normal:n}=this.mesh.geometry.attributes;this.normals=yy(e,this.triangles,this.normals?.length===e.length?this.normals:void 0),E4(e,this.points,t.array),E4(this.normals,this.points,n.array),t.needsUpdate=n.needsUpdate=!0}hide(e){let{all:t,triangles:n}=this,r=[];for(let i=0;i<t.length;i+=3)e(n[i])&&e(n[i+1])&&e(n[i+2])||r.push(t[i],t[i+1],t[i+2]);this.mesh.geometry.setIndex(new wa(Uint32Array.from(r),1))}},w4=class extends S4{constructor({places:e,slopes:t,ends:n,uv:r,index:i},a,...o){super(i,{position:[e,3],normal:[t,3],ends:[n,4],uv:[r,2]},...o),this.grid=a}dispose(){super.dispose(),this.grid.dispose()}};function T4(e,t,n){let r=new Uint8Array(t.length*n);return t.forEach((t,i)=>{for(let a=0;a<n;a++)r[i*n+a]=e[t*n+a]}),r}function E4(e,t,n){for(let r=0;r<t.length;r++){let i=t[r]*3;n[r*3]=e[i],n[r*3+1]=e[i+1],n[r*3+2]=e[i+2]}}var e3=class{group=new li;shades=new li;parts={};lit={value:1};shown={value:1};look=null;worn={};constructor(e){this.body=new hv(e),this.skeleton=new r2(this.body),this.bones=i2(this.skeleton.matrices),this.wardrobe=new l4(this.body);let{body:t}=this,n=new Uint8Array(t.count*4),r=new Uint8Array(t.count*4);for(let e=0;e<t.count;e++)for(let i=0;i<4;i++)n[e*4+i]=t.holders[i*t.count+e],r[e*4+i]=t.holds[i*t.count+e];this.addBent(`skin`,`skin`,{points:t.skinPoints,uv:t.skinUv,index:t.skinIndex,holders:n,holds:r}),this.garments={eyes:new vy(e,t,`eyes.`),lashes:new vy(e,t,`lashes.`)},this.addBent(`eyes`,`eyes`,this.garments.eyes),this.addBent(`lashes`,`brows`,this.garments.lashes),this.archive=e}materials(e,t){let{lit:n,shown:r}=this,i=p4.includes(e)?null:function(e,t){let{glsl:n,uniforms:r}=s2(t);return new wc({vertexShader:`
      ${n}
      out vec2 vPlace;
      void main() {
        vec3 p = position;
        vec3 n = normal;
        bend(p, n);
        vPlace = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
      }
    `,fragmentShader:d2[e],uniforms:{...r,uPicture:{value:null}},side:2,colorWrite:!1})}(e===`hair`?`hair`:`solid`,t);return[m2(e,{...t,lit:n,shown:r}),i]}add(e,t,n){return n.mesh.renderOrder=t===`brows`?.9:.8,this.parts[e]=n,this.group.add(n.mesh),n.shade&&this.shades.add(n.shade),n}addBent(e,t,n){return this.add(e,t,new C4(n,...this.materials(t,{bones:this.bones})))}put(e,t,n,r){let{surface:i}=n;if(this.garments[e]=n,this.addBent(e,t,n).picture=r,i){let n=i2(i.grid,i.columns);this.add(v4(e),t,new w4(i,n,...this.materials(t,{grid:n}))).picture=r}}remove(e){for(let[t,n]of this.partsOf(e))this.group.remove(n.mesh),this.shades.remove(n.shade),n.dispose(),delete this.parts[t];delete this.garments[e]}partsOf(e){return[e,v4(e)].filter(e=>e in this.parts).map(e=>[e,this.parts[e]])}async dress(e){this.wanted=e;let{wardrobe:t}=this,n=f4.map(t=>e[t]?.id),[r,i,...a]=await Promise.all([t.picture(`face`),t.picture(n3(e)),...n.map(e=>e&&t.fetch(e))]);if(this.wanted===e){if(this.parts.eyes.picture=this.parts.lashes.picture=r,this.parts.skin.picture=i,f4.forEach((e,t)=>{this.worn[e]!==n[t]&&(this.remove(e),this.worn[e]=n[t],a[t]&&this.put(e,e===`hair`?`hair`:`cloth`,a[t].garment,a[t].picture))}),this.worn.brows!==e.brows){this.remove(`brows`),this.worn.brows=e.brows;let t=`eyebrow${String(e.brows).padStart(3,`0`)}.`;this.put(`brows`,`brows`,new vy(this.archive,this.body,t),r)}this.cover(e),this.shape(e),this.colour(e),this.look=e}}get eyes(){let{places:e}=this.garments.eyes,t=[0,0,0];return e.forEach((n,r)=>t[r%3]+=n*3/e.length),t}get hasHighBoots(){return!!this.garments.shoes?.rim}cover({isTucked:e,hidesSkirt:t}){let{garments:n,parts:r,body:i}=this,a=new Uint8Array(i.count);for(let t of d4[e?`tucked`:this.hasHighBoots?`highBoots`:`usual`]){let e=n[t];if(e){let{refs:n}=e;r[t].hide(e=>a[n[e*3]]&&a[n[e*3+1]]&&a[n[e*3+2]]),e.covers.forEach(e=>a[e]=1)}}r.skin.hide(e=>a[e]);let o=r[v4(`bottom`)];o&&(o.mesh.visible=o.shade.visible=!t)}shape(e){let{body:t,parts:n,garments:r,skeleton:i}=this;this.points=t.shape(e,this.points),i.fit(this.points),n.skin.shape(this.points);for(let e of Object.values(r))e.places=e.fit(this.points,t.size,e.places);let a=t.legsOf(this.points),{top:o,bottom:s,shoes:c}=r,l=s&&e.top.id===`robe`;l&&s.tighten(t.size),this.hasHighBoots&&([o,s].forEach(e=>e?.gather(c,t.size)),c.thicken(a)),l&&s.thicken(a);for(let{drapes:e}of Object.values(r))e.forEach(e=>e.fit(this.points,t.size,a));if(e.isTucked){let e=o,n=s,r=t.size,[,,i,a]=n.edge,c=Array.from(n.rim,e=>Ty(n.places,e)).sort((e,t)=>e.turn-t.turn);for(let t=0;t<e.count;t++){let n=Ty(e.places,t),o=c.findIndex(({turn:e})=>e>n.turn),[s,l]=[c.at(o<0?-1:o-1),c[Math.max(o,0)]],u=(n.turn-s.turn+wy)%wy/((l.turn-s.turn+wy)%wy),d=Math.max(n.y+i*n.z+a,0),f=s.far+(l.far-s.far)*u-2*xy*r+Cy*d;n.far>f&&Ey(e.places,t,n,f)}}else if(o.hem&&s){let{triangles:e}=n.bottom,r=s.drapes.map(e=>({...e,room:_4}));{let n=o,i=[{places:s.places,triangles:e,room:0},...r],a=t.size,{places:c,hem:l}=n,u=Array.from(l,e=>({point:e,...Ty(c,e)})),d=u.map(({y:e})=>e),[f,p]=[Math.min(...d),Math.max(...d)],m=i.map(e=>({...e,triangles:e2(e,f,p)}));for(let e of u){let t=Math.max(...m.map(t=>t2(t,e)+(t.room+xy)*a)),n=(e.far-t)/(Sy*a);n<20&&Ey(c,e.point,e,t+Sy*a*Math.log(1+Math.exp(n)))}}}s&&(n.bottom.uniforms.uBehind.value=l?g4:0);for(let[e,{places:t}]of Object.entries(r))n[e].shape(t);let u=(e,t)=>e.reduce((e,n,r)=>r%3==1?Math.max(e,t*n):e,0);this.lift=u(c.places,-1),this.top=Math.max(e.height/100,r.hat?u(r.hat.places,1):0),n.hair&&n.hair.uniforms.uEdge.value.set(...r.hat?.edge??h4)}colour(e){let{parts:t}=this;x4(t.skin.uniforms.uColour,e.skin,!0),t.skin.uniforms.uSecond.value.x=e.sex===`male`?1:.2,t.lashes.uniforms.uGloss.value=e.sex===`male`?.45:.9,b4(t.eyes.uniforms.uColour,e.eyes);for(let n of[`brows`,`lashes`])b4(t[n].uniforms.uColour,e.hair?.colour??`#1a1512`);for(let t of f4)for(let[,n]of this.partsOf(t)){let{colour:r,second:i=r,stuff:a=`cloth`}=e[t],o=t===`hair`?b4:x4;o(n.uniforms.uColour,r),o(n.uniforms.uSecond,i),n.uniforms.uGloss.value=m4[a]}}bend(e){this.skeleton.bend(e),this.bones.needsUpdate=!0}swing(e,t){for(let[n,{drapes:r}]of Object.entries(this.garments))r.length&&(r.forEach(n=>n.move(e,this.skeleton,this.group.matrixWorld.elements,t)),this.parts[v4(n)].grid.needsUpdate=!0)}settle(){for(let{drapes:e}of Object.values(this.garments))e.forEach(e=>e.isFresh=!0)}},t3=[[45,`young`],[66,`middleage`],[1/0,`old`]],n3=({sex:e,age:t})=>`skin-${e}-${t3.find(([e])=>t<e)[1]}`;async function r3(e){let[t,n]=await Promise.all([b1(`body`),b1(`moves`)]),r=new e3(t);return await r.dress(e),{figure:r,actor:new lv(r.skeleton,new m0(n,r.skeleton.names))}}var i3=1.4,a3=new cr().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),o3=new z(0,1,0),s3=new gi(1,1,1),c3=class{scene=new vi;camera=new nu(-1.4,i3,i3,-1.4,0,2*i3);middle=new z;constructor(e,t){this.figure=e,this.scene.add(e.shades);let n=new ac(t,t,_);n.compareFunction=515,n.minFilter=n.magFilter=l,this.target=new ar(t,t,{depthTexture:n}),K.uHeroShadow.value=n}draw(e){let{figure:t,camera:n,scene:r,middle:i,target:a}=this,{group:o,shades:s,skeleton:c}=t;K.uHeroSpot.value.w=0,o.visible&&(i.set(...c.at(`pelvis`)).applyMatrix4(o.matrixWorld),s.position.copy(o.position).sub(i),s.quaternion.copy(o.quaternion),n.up.copy(o3),n.position.copy(K.uSun.value).multiplyScalar(i3),n.lookAt(0,0,0),n.updateMatrixWorld(),K.uHeroLight.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).premultiply(a3),e.setRenderTarget(a),e.setClearColor(s3,1),e.clear(),e.render(r,n),K.uHeroSpot.value.set(i.x,i.y,i.z,i3))}},l3=22,u3=400,d3=48,f3={sun:{aside:44,height:30,light:[3.9,3.6,3.3]},sky:{mean:[.25,.265,.29],up:[.13,.14,.16]}},p3={whole:{middle:.51,tall:1.16},head:{middle:.905,tall:.31},hat:{middle:.93,tall:.42},feet:{middle:.15,tall:.5}},m3=.62,h3=1.45,g3=.75,_3=7,v3=26,y3=-12,b3=class{scene=new vi;camera=new tu(l3,1,.1,40);target=new ar(4,4,{minFilter:d,generateMipmaps:!0});turn=0;tilt=4;middle=p3.whole.middle;tall=p3.whole.tall;closer=1;view=`whole`;light=function(){let{mean:e,up:t}=f3.sky,n=[0,1,2].flatMap(n=>[0,t[n],0,e[n]]);return{uSun:new z,uSunlight:new z(...f3.sun.light),uAmbient:new cr().set(...n,0,0,0,1),uRain:0,uFire:new rr}}();constructor(e,{figure:t,actor:n}){Object.assign(this,{stage:e,figure:t,actor:n}),this.scene.add(function(e){let t=new ms(new mc(2,2),o1(`
        out vec2 vPlace;
        void main() {
          vPlace = uv;
          gl_Position = vec4(position.xy, 0., 1.);
        }
      `,`
        uniform sampler2D uPicture;
        in vec2 vPlace;
        void main() {
          vec2 size = vec2(textureSize(uPicture, 0));
          vec2 wide = vec2(.045) * max(size.x, size.y) / size;
          vec3 c = vec3(0.);
          for (int i = 0; i < 16; i++) {
            float a = float(i) * 2.4;
            c += textureLod(uPicture, vPlace + vec2(cos(a), sin(a)) * wide * sqrt((float(i) + .5) / 16.), 2.6).rgb;
          }
          vec2 q = vPlace - .5;
          float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5;
          gl_FragColor = vec4(c / 16. * (.86 - .55 * dot(q, q)) + grain / 255., 1.);
        }
      `,{uPicture:{value:e}},{depthTest:!1,depthWrite:!1}));return t.frustumCulled=!1,t.renderOrder=-1,t}(this.target.texture),x3()),this.floor=this.scene.children[1]}open(e,t){let{figure:n,stage:r}=this;Object.assign(this,{player:e,free:t,turn:-14,tilt:4,closer:1}),this.yaw=this.findYaw(e),function(e,t){let n=(t+180+f3.sun.aside)*H,r=f3.sun.height*H;e.set(Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r))}(this.light.uSun,this.yaw),this.drawBackdrop(),this.owner=n.group.parent,this.scene.add(n.group),n.group.visible=!0,n.shown.value=n.lit.value=1,this.floor.position.set(e.x,Math.max(r.world.floorAt(e.x,e.z),0),e.z),n.group.position.copy(this.floor.position),n.settle(),this.look(this.view,!0)}close(){this.owner?.add(this.figure.group),this.owner=null,this.figure.settle()}look(e,t=!1){if(this.view=e,this.closer=1,t){let{middle:t,tall:n}=p3[e];Object.assign(this,{middle:t,tall:n})}}findYaw({x:e,z:t}){let{lake:n}=this.stage.world,r=Math.atan2(-E_.x,E_.y)/H,i=r=>{let i=0;for(let a of[15,30,60,120,240,480])for(let o of[-16,0,16]){let s=(r+o)*H;i+=+(n.height(e+Math.sin(s)*a,t-Math.cos(s)*a)<0)}return i};return[r-d3,r+d3].sort((e,t)=>i(t)-i(e))[0]}drawBackdrop(){let{stage:e,target:t,player:n,yaw:r}=this,i=innerWidth/innerHeight,a=u3/Math.max(i,1);t.setSize(Math.round(a*i),Math.round(a)),e.drawBackdrop(t,n,r)}rotate(e,t){this.turn+=e,this.tilt=U(this.tilt-t*.5,y3,v3)}zoom(e){this.closer=U(this.closer*e,g3,h3)}draw(e,t=0){let{stage:n,figure:r,actor:i,camera:a,floor:o}=this,{renderer:s}=n,{middle:c,tall:l}=p3[this.view],u=((e,t)=>1-Math.exp(-e*t))(e,_3);this.middle+=(c-this.middle)*u,this.tall+=(l/this.closer-this.tall)*u,r.group.rotation.set(0,-(this.yaw+180+this.turn)*H,0,`YXZ`),r.group.position.y=o.position.y+r.lift;let d=U(-this.turn,-50,50)*U(2-Math.abs(this.turn)/60,0,1);i.update(e,{mode:`foot`,speed:t,gait:r.look.gait,posture:`up`,rise:null,turning:0,look:[d,0],ground:null,seat:null,hurry:0}),r.bend(i.pose),r.group.updateMatrixWorld();let f=r.group.matrixWorld.elements.slice(8,11);r.swing(e,{wind:f.map(e=>e*t),floor:o.position.y}),this.placeCamera(),s.info.reset(),K.uEye.value.copy(a.position),K.uFocus.value.set(r.group.position.x,r.group.position.z),K.uZoom.value=1,K.uDeep.value=K.uMirror.value=0,this.switchLight(),n.heroShadow.draw(s),s.setRenderTarget(null),s.render(this.scene,a),this.switchLight()}switchLight(){for(let[e,t]of Object.entries(this.light))this.light[e]=K[e].value,K[e].value=t}placeCamera(){let{camera:e,figure:t,free:n,yaw:r,tilt:i}=this,{left:a,top:o,width:s,height:c}=n(),l=t.look.height/100,u=U((this.tall-p3.head.tall)/(p3.whole.tall-p3.head.tall),0,1),d=(t.top-l)*u,f=Math.max(l*this.tall+d,l*m3*u*c/s)*innerHeight/c/2/Math.tan(l3/2*H);e.aspect=innerWidth/innerHeight,e.setViewOffset(innerWidth,innerHeight,innerWidth/2-(a+s/2),innerHeight/2-(o+c/2),innerWidth,innerHeight);let[p,m]=[Math.cos(i*H)*f,Math.sin(i*H)*f],h=t.group.position,g=h.y+this.middle*l+d/2;e.position.set(h.x-Math.sin(r*H)*p,g+m,h.z+Math.cos(r*H)*p),e.lookAt(h.x,g,h.z),e.updateMatrixWorld()}},x3=()=>Object.assign(new ms(new mc(5,5).rotateX(-Math.PI/2),o1(`
          out vec3 vP;
          out vec2 vAway;
          void main() {
            vAway = position.xz;
            vP = (modelMatrix * vec4(position, 1.)).xyz;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
          }
        `,q+r1+`
            in vec3 vP;
            in vec2 vAway;
            void main() {
              float r = length(vAway);
              float under = exp(-9. * r * r);
              float sun = min(dot(uSunlight, vec3(.12)), 1.);
              float shade = (1. - pastHero(vP + vec3(0., .01, 0.))) * sun * .42 * ramp(2.3, .4, r);
              gl_FragColor = vec4(vec3(.01, .03, .035), 1. - (1. - shade) * (1. - .5 * under));
            }
          `,{},{transparent:!0,depthWrite:!1})),{renderOrder:-.5}),S3=1.6,C3=11,w3=3.4,T3={foot:{farther:1,lift:.5},boat:{farther:1.35,lift:.5},water:{farther:1.2,lift:.9},deep:{farther:.8,lift:.6}},E3=[.5,4.6],e6=[.7,1.3],t6=4,n6=11,r6=2.5,i6=.25,a6=.45,o6=.3,s6=.22,c6=.3,l6=class{wanted=4.6;distance=0;short=0;reach=0;hasHero=!1;isDeep=!1;isBelow=!1;isCut=!1;eyes=new z;way=new z;spot=new z;constructor({tents:e,floorAt:t}){Object.assign(this,{tents:e,floorAt:t})}get shown(){return G(...e6,this.reach)}zoom(e){if(this.wanted===0){this.wanted=e<1?S3:0;return}let t=this.wanted/e;this.wanted=t<S3?0:Math.min(C3,t)}follow(e,t,n,{isInEyes:r,isPerforming:i}){this.isDeep=t.position.y<0&&(n.isDiving||this.isDeep&&!this.isCut);let{farther:a,lift:o}=T3[this.isDeep?`deep`:n.mode],s=i?Math.max(this.wanted,w3):this.wanted,c=this.hasHero&&!r?s*a:0,l=r?n6:t6;this.distance+=(c-this.distance)*(this.isCut?1:1-Math.exp(-e*l)),this.eyes.copy(t.position),!this.isDeep&&this.eyes.y<s6&&(this.eyes.y+=(s6-this.eyes.y)*G(0,1,this.distance)),this.isBelow=this.eyes.y<0,this.way.set(0,0,1).applyQuaternion(t.quaternion),this.lift=o;let u=this.distance-this.freeWay();this.short=this.isCut?u:Math.max(u,this.short*Math.exp(-e*r6)),this.reach=Math.max(0,this.distance-this.short),this.isCut=!1,t.position.copy(this.at(this.reach))}at(e){let{spot:t,eyes:n,way:r,lift:i,isBelow:a}=this;t.copy(n).addScaledVector(r,e),t.y+=i*G(...E3,e);let o=t.y,s=G(0,1,e),c=this.floorAt(t.x,t.z)+o6*s,l=a?c:Math.max(c,s6*s),u=a?-.2*s:1/0;return t.y=Math.min(Math.max(o,l),u),this.isFree=l<=u&&Math.abs(t.y-o)<=a6*e&&!this.isInTent(t.x,t.y,t.z),t}isFreeAt(e){return this.at(e),this.isFree}freeWay(){let{distance:e}=this,t=0;for(let n=Math.min(i6,e);t<e;n=Math.min(n+i6,e)){if(!this.isFreeAt(n)){let e=n;for(let n=0;n<5;n++){let n=(t+e)/2;this.isFreeAt(n)?t=n:e=n}return t}t=n}return e}isInTent(e,t,n){return this.tents.some(r=>{let i=r.radius*U(1-(t-r.y)/r.height,0,1);return i>0&&Math.hypot(e-r.x,n-r.z)<i+c6})}},u6=15,d6=12,f6=20,p6=12e3,m6={from:60,high:8},h6=.002,g6=new z,_6=new z;function v6(e,t,n){let r=t.position;if(g6.set(e,-1,.5).unproject(t).sub(r),g6.y>=0)return!1;_6.set(e,1,.5).unproject(t).sub(r),g6.multiplyScalar(-r.y/g6.y);let i=Math.hypot(g6.x,g6.z),a=Math.hypot(_6.x,_6.z),o=_6.y<0?Math.min(p6,r.y*a/-_6.y):p6;_6.multiplyScalar(o/a);let s=-1/0;for(let e=-12;e<=f6;e++){let t,a,c;if(e<0){let n=(e+d6+1)/13;t=i*n,[a,c]=[r.x+g6.x*n,r.z+g6.z*n]}else{t=i*(o/i)**(e/f6);let n=(t-i)/(o-i);[a,c]=[r.x+W(g6.x,_6.x,n),r.z+W(g6.z,_6.z,n)]}let l=n.height(a,c);if(e>=0&&l<0&&-r.y/t>s-h6)return!0;let u=t>m6.from&&n.cover(a,c)>.7,d=Math.max(0,l)+(u?m6.high:0);s=Math.max(s,(d-r.y)/t)}return!1}var y6={width:540,height:360},b6=1.32,x6=12,S6=.25,C6=.1,w6=.4,T6=.14,E6=8,eb=.94,tb=400,nb={speed:0,lean:0},rb={high:1.5,pitch:-5,angle:46},ib={bob:0,rock:0},ab=class{constructor(e,t){this.quality=t,this.renderer=new dg({canvas:e,context:e.getContext(`webgl2`,{alpha:!1,antialias:!0,powerPreference:`high-performance`})}),this.renderer.outputColorSpace=F,this.renderer.info.autoReset=!1,this.camera=new tu(60,1,S6,6e4),this.camera.rotation.order=`YXZ`,this.camera.layers.enable(1),this.scale=1,this.eyes=new z,this.heroShadow=null,this.frustum=new xs,this.matrix=new cr}show(e){this.world=e,this.follower=new l6({tents:e.camp.cones,floorAt:e.floorAt}),this.resize()}resize(){let{renderer:e,camera:t,quality:n,world:r}=this;e.setPixelRatio(Math.min(devicePixelRatio,n.ratio)*this.scale),e.setSize(innerWidth,innerHeight,!1),r.water.resize(e.domElement.width,e.domElement.height),t.aspect=innerWidth/innerHeight,this.bareEye=innerWidth>innerHeight?58:70,this.setLens(this.bareEye,S6)}setLens(e,t){let{camera:n}=this;(n.fov!==e||n.near!==t||this.aspect!==n.aspect)&&(Object.assign(n,{fov:e,near:t}),this.aspect=n.aspect,n.updateProjectionMatrix())}angleInGlass(e){let t=Math.tan(e/2*H)/eb;return 2*Math.atan(t*Math.max(1,1/this.camera.aspect))/H}follow(e,{clock:t,dt:n,calm:r,isInEyes:i,isPerforming:a,forPhoto:o}){let{camera:s,eyes:c,follower:l}=this;K.uTime.value=t,this.isAboard=e.aboard,this.isAfoot=e.mode===`foot`;let u=r?ib:{bob:Math.sin(t*.9)*.012+Math.sin(t*1.7+1)*.006,rock:Math.sin(t*.7)*.5+Math.sin(t*1.3)*.25};if(this.placeBoat(e,u),e.aboard){let[t,n]=[Math.sin(e.heading*H),Math.cos(e.heading*H)];s.position.set(e.x-t*b6,e.y+u.bob,e.z+n*b6),s.rotation.set((e.pitch+u.rock*.2)*H,-e.yaw*H,-(e.lean+u.rock)*.35*H)}else{let t=e.isSwimming&&e.y>0;s.position.set(e.x,e.y+(t?u.bob*1.4:0),e.z),s.rotation.set(e.pitch*H,-e.yaw*H,e.isSwimming?-u.rock*1.2*H:0)}c.copy(s.position),o||l.follow(n,s,e,{isInEyes:i,isPerforming:a}),this.giving=o?0:l.shown;let{glass:d}=e;if(this.focus=d??c,d)this.setLens(this.angleInGlass(d.field),E6);else{let{position:t}=s;Math.abs(t.y)<T6&&(t.y=t.y<0?-.14:T6);let n=Math.abs(t.y)<w6||e.isSwimming&&l.reach<1;this.setLens(this.bareEye,n?C6:S6)}s.updateMatrixWorld()}placeBoat(e,{bob:t,rock:n}){let{boat:r,water:i}=this.world,a=e.boat;if(r.visible=!!a&&Math.hypot(a.x-e.x,a.z-e.z)<tb,i.boat.w=0,!r.visible){K.uHull.value.set(0,0,0,0);return}let o=a.heading*H,{speed:s,lean:c}=e.aboard?e:nb;r.position.set(a.x,t,a.z),r.rotation.order=`YXZ`,r.rotation.set((s*.22+n*.4)*H,-o,-(c+n)*H),r.updateMatrixWorld(),i.boat.set(a.x,a.z,o,Math.abs(s)),K.uHull.value.set(a.x,a.z,Math.sin(o),Math.cos(o))}draw(e=null){let{renderer:t,camera:n,world:r,focus:i}=this,a=n.position.y<0;K.uEye.value.copy(n.position),K.uFocus.value.set(i.x,i.z),K.uBefore.value.set(i.before?.x??0,i.before?.z??0),K.uZoom.value=Math.tan(n.fov/2*H)/Math.tan(this.bareEye/2*H),K.uDeep.value=+!!a,r.land.place(i),t.info.reset(),this.heroShadow?.draw(t),a||this.isAfoot&&!function(e,t){for(let n=0;n<u6;n++)if(v6(2*n/14-1,e,t))return!0;return!1}(n,r.lake)||this.drawMirror(),this.prepare(n,!1,a),t.setRenderTarget(e),t.render(r.scene,n)}drawBackdrop(e,{x:t,z:n},r){let{camera:i,eyes:a,world:o}=this,{boat:s}=o;i.position.set(t,Math.max(o.floorAt(t,n),0)+rb.high,n),i.rotation.set(rb.pitch*H,-r*H,0),a.copy(i.position),this.focus=a,this.giving=0,this.setLens(rb.angle,S6),i.updateMatrixWorld();let c=s.visible;s.visible=!1,this.draw(e),s.visible=c}drawMirror(){let{renderer:e,camera:t,world:n}=this,{water:r,boat:i}=n,a=i.visible,o=r.mirrorCamera(t);i.visible=a&&!(this.isAboard&&this.follower.shown===0),this.prepare(o,!0,!1),e.setRenderTarget(r.mirror),e.render(n.scene,o),i.visible=a}prepare(e,t,n){let{land:r,water:i,underwater:a,sky:o,rain:s,forest:c,shore:l}=this.world,u=this.focus===this.eyes,d=u&&this.eyes.y>x6;K.uMirror.value=+!!t,K.uGiving.value=t||!u?0:this.giving,i.visible=!t&&!n,a.visible=n,o.visible=c.visible=!n,s.visible=K.uRain.value>0&&!t&&!n&&u,this.matrix.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.prepare(this.frustum.setFromProjectionMatrix(this.matrix),t),c.prepare(t,d),l.prepare(t,d,n)}photograph(e,t,n){let{camera:r,renderer:i}=this,a=i.domElement;n(!0);let{fov:o,near:s}=r,c=r.position.distanceTo(e),l=Math.min(a.width,a.height*1.5),u=l/1.5,d=Math.atan(t/2/c*a.height/u);this.world.boat.visible=!1,r.lookAt(e),this.setLens(U(2*d/H,.4,80),Math.max(s,Math.min(E6,c*.02))),r.updateMatrixWorld(),this.draw();let f=document.createElement(`canvas`);return f.width=y6.width,f.height=y6.height,f.getContext(`2d`).drawImage(a,(a.width-l)/2,(a.height-u)/2,l,u,0,0,y6.width,y6.height),this.setLens(o,s),n(!1),this.draw(),f.toDataURL(`image/jpeg`,.85)}},ob=23,sb=18,cb=.5,lb=.85,ub=160,db=3,fb=4,pb=120,mb=600,hb=class{scale=1;average=0;frames=0;elapsed=0;smoothSeconds=0;patience=5;sinceRise=1/0;secondsAtLowest=0;comparing=0;rest=0;frame(e){if(this.frames++,this.elapsed+=e,e<1e3&&(this.average=this.average?this.average*.94+e*.06:e),this.elapsed<=1e3)return null;let t=Math.round(this.frames*1e3/this.elapsed);this.frames=this.elapsed=0;let{scale:n}=this;return this.adapt(),{fps:t,rescaled:this.scale!==n}}adapt(){this.sinceRise++,this.rest--,this.comparing?this.compare():this.average>ob?(this.smoothSeconds=0,this.rest<=0&&this.lower()):this.average<sb&&this.scale<1&&++this.smoothSeconds>this.patience&&(this.scale=Math.min(1,this.scale/lb),this.smoothSeconds=this.sinceRise=0)}lower(){this.scale>cb?(this.sinceRise<10&&(this.patience=Math.min(ub,this.patience*2)),this.scale=Math.max(cb,this.scale*lb),this.secondsAtLowest=0):++this.secondsAtLowest>db&&(this.averageAtLowest=this.average,this.scale=1,this.comparing=fb)}compare(){if(--this.comparing>0)return;let e=this.average<this.averageAtLowest*1.1;this.scale=e?1:cb,this.rest=e?pb:mb,this.secondsAtLowest=0}},gb=[`deer`,`panther`,`horse`,`torc`],_b=[28,110],vb=w_(`stoibishche`),yb={x:vb.x-5.2,z:vb.z-8.8},bb={x:-1306,z:2424},xb=.75,Sb=[`n`,`ne`,`e`,`se`,`s`,`sw`,`w`,`nw`],Cb=[{side:`w`,steps:18},{side:`w`,steps:30},{side:`nw`,steps:25},{side:`n`,steps:20},{side:`ne`,steps:28},{side:`e`,steps:18},{side:`e`,steps:30}],wb=[[bb.x,bb.z,27]],Tb=w_(`zavod`),Eb=w_(`stoibishche`),e8=[[Eb.x-4,Eb.z-2,25],[Eb.x+16,Eb.z-6,16]],t8=[[-7.5,-14.5,.6,1],[3.5,-20.5,-.3,.92],[10.5,-9.5,-1.4,1.05]],n8={radius:2.55,height:4.3},r8=[-11,-7],i8=[[-13.1,-6.1,.9],[-9.5,-4.7,-.5]],a8={away:1.36,eyes:1.42,pitch:-17},o8={up:.74,radius:.205},s8={east:1.5,south:-6.5,radius:14},c8=[[-3.2,-10.6,1.9,`brown`],[1.2,-14.2,-1.2,`pale`],[5.6,-5.6,.7,`dark`],[-7.4,4.6,-2.3,`brown`],[9.8,1.4,1.3,`pale`]],l8={long:3.8,half:2.7,lift:.2},u8=(e,t,n)=>e.reduce((e,r)=>Math.hypot(e.x-t,e.z-n)<Math.hypot(r.x-t,r.z-n)?e:r),d8=34 .toFixed(1),f8=150 .toFixed(1),p8=q+i1+`
  uniform sampler2D uHeights, uFarHeights, uDetail;
  float spline(sampler2D t, vec2 p) {
    ivec2 s = textureSize(t, 0) - 1;
    vec2 i = floor(p);
    vec2 f = p - i - .5;
    ivec2 c = ivec2(i);
    float r = 0.;
    vec3 a = vec3(.5 * (.5 - f.x) * (.5 - f.x), .75 - f.x * f.x, .5 * (.5 + f.x) * (.5 + f.x));
    vec3 b = vec3(.5 * (.5 - f.y) * (.5 - f.y), .75 - f.y * f.y, .5 * (.5 + f.y) * (.5 + f.y));
    for (int y = 0; y < 3; y++) for (int x = 0; x < 3; x++) r += a[x] * b[y]
      * texelFetch(t, clamp(c + ivec2(x, y) - 1, ivec2(0), s), 0).r;
    return r;
  }
#define TX(x, y) texelFetch(uDetail, (c + ivec2(x, y)) & 255, 0).r
  float bump(vec2 p) {
    p = p * 256. - .5;
    vec2 i = floor(p);
    vec2 f = p - i;
    ivec2 c = ivec2(i);
    return mix(mix(TX(0, 0), TX(1, 0), f.x), mix(TX(0, 1), TX(1, 1), f.x), f.y);
  }
  float landHeight(vec2 p) {
    vec2 e = SIZE * .5 - abs(p);
    float k = ramp(0., 600., min(e.x, e.y));
    float h = 0.;
    float d = distance(p, uFocus);
    if (k > 0.) h = spline(uHeights, (p + SIZE * .5) / 12.);
    if (k < 1.) h = mix(spline(uFarHeights, p / 140.625 + 256.), h, k);
    float m = ramp(.25, 3.5, abs(h));
    if (d < 1500.) h += bump(p / 640.) * (.10 + 1.4 * m) * (1. - ramp(700., 1500., d));
    if (d < 150.) h += bump(p / 90.) * (.06 + .22 * m) * (1. - ramp(50., 150., d));
    if (d < 85.) h += trailAt(p).x * (1. - ramp(45., 85., d)); // the grid is too coarse for it farther away
    return h;
  }

    uniform float uHalf;
    out vec3 vP;
    void main() {
      float cell = modelMatrix[0][0];
      vec2 g = position.xz;
      vec2 p = modelMatrix[3].xz + g * cell;
      vec2 d = abs(p - uFocus) / cell;
      p -= mod(g, 2.) * cell * clamp((max(d.x, d.y) - uHalf * .72) / (uHalf * .28 - 4.), 0., 1.);
      vP = vec3(p.x, landHeight(p), p.y);
      gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
    }
  `,m8=q+i1+a1+r1+`
    uniform sampler2D uFarSlopes, uSunlit;
    uniform float uRows;
    in vec3 vP;
    vec2 slope(vec2 e) {
      e = e * 2. - 1.004;
      return e * abs(e) * 1.6;
    }
    // the lake bed before the eyes of a diver
    vec3 bed(vec2 p, vec3 v, float dist, vec2 m) {
      float depth = max(-vP.y, 0.);
      vec4 fine = texture(uNoise, p / .43);
      vec4 grain = texture(uNoise, p.yx / .17);
      vec2 s = (texture(uSlopes, p / 90.).xy * 2. - 1.) * ${d8} * .28 / 90.
        + (texture(uSlopes, p / 2.3).zw * 2. - 1.) * ${f8} * .008 / 2.3;
      vec3 N = normalize(vec3(-s.x, 1., -s.y));
      vec3 c = bedAt(p, depth, texture(uGround, m).b) * mix(1., .45 + 1.1 * fine.g * (.5 + grain.r), ramp(5., 1., dist));
      float lines = .55 + 3.6 * caustics(p * 1.4) * ramp(.05, .4, depth);
      vec3 sunny = uSunInWater * .55 / PI * lines * max(dot(N, uSunBelow), 0.) * texture(uSunlit, m).r;
      return c * (sunny + 2. * ambient(N));
    }
    vec2 perX, perY; // how p changes from pixel to pixel
    vec4 closeNoise(vec2 at, float scale) {
      return textureGrad(uNoise, at * scale, perX * scale, perY * scale);
    }
    // Things that lie apart on the ground, picked from the cells of the noise: x says how surely there is
    // one, y is above 0 on its sunny edge and below 0 in its shadow, z is its tone.
    vec3 lying(vec2 at, float scale, float rare, float high) {
      float b = closeNoise(at, scale).b;
      float here = ramp(rare, rare + .13, b);
      return vec3(here, here - ramp(rare, rare + .13, closeNoise(at + uSun.xz * high, scale).b), b);
    }
    // the beach before one's feet: sand, gravel and stones that lie apart
    vec3 closeBeach(vec2 p, vec3 sand, float patches) {
      const mat2 AWRY = mat2(.8, .6, -.6, .8);
      vec4 a = closeNoise(AWRY * p, 1. / .83);
      vec4 b = closeNoise(p.yx, 1. / .27);
      vec3 c = sand * (.55 + .55 * a.g + .55 * b.g);
      vec3 gravel = lying(p, 1. / .9, mix(.84, .60, patches), .006);
      c = mix(c * (1. + .5 * min(gravel.y, 0.)), sand * (.35 + 1.15 * gravel.z) * (1. + .5 * gravel.y), gravel.x);
      vec3 stones = lying(AWRY * p + 7.3, 1. / 3.1, mix(.95, .78, patches), .018);
      vec3 hue = mix(vec3(.15, .145, .145), vec3(.36, .32, .27), closeNoise(p, 1. / 5.1).r);
      return mix(c * (1. + .6 * min(stones.y, 0.)), hue * (.30 + .65 * stones.z) * (1. + .45 * stones.y) * (.7 + .6 * a.g),
        stones.x);
    }
    // grass and earth, or moss, needles and small leaves under the trees
    vec3 closeTurf(vec2 p, vec3 c, float dens, float patches) {
      const mat2 AWRY = mat2(.8, .6, -.6, .8);
      float a = closeNoise(AWRY * p, 1. / 1.63).g;
      float b = closeNoise(p.yx, 1. / .59).g;
      float blot = closeNoise(AWRY * p.yx, 1. / 4.3).r;
      float fine = (.35 + .8 * a) * (.45 + 1.1 * b);
      vec3 grass = c * (.65 + 1.2 * fine) + vec3(.045, .036, .014) * ramp(.45, .75, blot) * b;
      vec3 cushion = lying(AWRY * p, 1. / 8.7, .22, .03);
      vec3 needles = mix(vec3(.090, .062, .028), vec3(.165, .118, .056), a * b * 1.8) * (.65 + .6 * b);
      vec3 moss = mix(vec3(.055, .092, .018), vec3(.170, .190, .042), clamp(cushion.z * .8 + (blot - .5) * .9, 0., 1.))
        * (.50 + 1.05 * fine) * (1. + cushion.y * .35);
      return mix(grass, mix(needles, moss, max(cushion.x, .7) * ramp(-.60, -.05, patches + (blot - .5) * 1.3)), dens);
    }
    void main() {
      if (uMirror > .5 && vP.y < -.05) discard;
      vec3 ray = vP - cameraPosition;
      float dist = length(ray);
      vec3 v = ray / dist;
      vec2 p = vP.xz;
      perX = dFdx(p);
      perY = dFdy(p);
      vec2 m = p / SIZE + .5;
      if (uDeep > .5) {
        gl_FragColor = vec4(tone(hazed(bed(p, v, dist, m), v, dist)), 1.);
        return;
      }
      vec2 e = SIZE * .5 - abs(p);
      float k = ramp(0., 600., min(e.x, e.y));
      float h = vP.y;
      vec4 L = texture(uGround, m);
      vec4 Fr = texture(uFarSlopes, p / 72000. + .5);
      vec4 g90 = texture(uSlopes, p / 90.);
      vec4 g640 = texture(uSlopes, p / 640.);
      vec4 g5 = texture(uSlopes, p / 5.3);
      float near = ramp(.25, 3.5, abs(h));
      vec2 s = mix(slope(Fr.xy), slope(L.xy), k);
      vec4 n1 = texture(uNoise, p / 6.7);
      vec4 n2 = texture(uNoise, p / 47.);
      vec4 n3 = texture(uNoise, p / 430.);
      vec4 n4 = texture(uNoise, p / 2900.);
      vec4 n0 = texture(uNoise, p / 1.37);
      vec4 n5 = texture(uNoise, p.yx / 19.);
      float dens = mix(ramp(.75, 2., h) * (1. - ramp(850., 1010., h + 160. * (n4.a - .5))), L.a, k);
      float far = ramp(uRows * .55, uRows, dist);
      s += (g640.xy * 2. - 1.) * ${d8} * (.10 + 1.4 * near) / 640. + (g90.xy * 2. - 1.) * ${d8}
        * (.06 + .22 * near) / 90. + (g5.zw * 2. - 1.) * ${f8} * .010 / 5.3;
      vec4 trail = dist < 700. ? trailAt(p) : vec4(0., 0., 0., 9.);
      s += trail.yz * ramp(240., 90., dist);
      // crowns far away
      s += (texture(uSlopes, p / 1300.).zw * 2. - 1.) * ${f8} * 9. / 1300. * far * dens;
      vec3 N = normalize(vec3(-s.x, 1., -s.y));
      float steep = 1. - N.y;
      float tone1 = n1.r * .55 + n2.r * .45;
      float close = ramp(26., 9., dist * uZoom);
      vec3 stone = mix(vec3(.095, .086, .072), vec3(.285, .262, .23), .18 + .30 * n0.g + .22 * n1.g)
        * (.55 + .8 * n2.g);
      vec3 grass = mix(vec3(.070, .105, .024), vec3(.205, .185, .070),
        ramp(.30, .70, n2.r * .35 + n3.r * .3 + n5.r * .35)) * (.30 + .75 * tone1 + .35 * n5.g)
        * (.55 + .9 * n0.g);
      vec3 moss = mix(vec3(.040, .062, .016), vec3(.105, .078, .046), ramp(.35, .7, n1.g * .5 + n2.g * .5))
        * (.25 + .7 * tone1 + .35 * n5.g) * (.5 + n0.g);
      vec3 crown = mix(vec3(.022, .038, .014), vec3(.050, .068, .019), ramp(.3, .7, n3.r * .5 + n4.r * .5))
        * (.6 + .8 * n3.g);
      vec3 alp = mix(vec3(.105, .112, .052), vec3(.175, .155, .105), ramp(.3, .7, n3.r)) * (.6 + .8 * n3.g);
      vec3 rock = vec3(.20, .19, .18) * (.5 + n2.b * .4 + n3.g * .5);
      float green = ramp(.22, .60, h + (n2.r - .5) * .5);
      if (close > 0.) {
        float patches = ramp(.38, .64, n1.r * .6 + n2.r * .4);
        if (green < 1.) stone = mix(stone, closeBeach(p, stone, patches), close);
        vec3 turf = closeTurf(p, grass, dens, patches);
        grass = mix(grass, turf, close);
        moss = mix(moss, turf, close);
      }
      vec3 c = mix(stone, grass, green);
      c = mix(c, moss, dens);
      c = mix(c, crown, dens * far);
      c = mix(c, alp, ramp(800., 1000., h + 160. * (n4.a - .5)));
      float built = ramp(.04, .3, abs(trail.x)); // the banks of the trail are steep, but they are earth
      c = mix(c, rock, ramp(.26, .42, steep + (n3.b - .5) * .1) * mix(.35, 1., 1. - dens) * (1. - built));
      // the trail, trodden down to earth and small stones, and the bare bank above it
      float trodden = 0.;
      if (trail.w < 4.) {
        float aside = trail.w + (n1.g - .5) * .5 + (n0.g - .5) * .35;
        trodden = ramp(.98, .60, aside) * ramp(-.05, .3, h);
        float bank = ramp(.10, .5, -trail.x + (n1.r - .5) * .35 + (n0.g - .5) * .25);
        vec3 earth = mix(vec3(.115, .082, .052), vec3(.235, .182, .125), n0.g * .6 + n1.r * .4) * (.75 + .5 * n1.g);
        if (close > 0.) earth = mix(earth, closeBeach(p, earth * 1.15, .25), close);
        c = mix(c, earth * mix(.72, 1., trodden), max(trodden, bank * .85));
      }
      // wet edge
      c *= mix(.42, 1., ramp(-.02, .16, h + (n1.r - .5) * .06));
      c *= 1. - .34 * uRain * (1. - far);
      // long tree shadows, stretched away from the sun
      vec2 a = normalize(uSun.xz);
      vec2 q = vec2(dot(p, a), dot(p, vec2(-a.y, a.x)));
      float gaps = ramp(.50, .66, texture(uNoise, q * vec2(1. / 210., 1. / 46.)).r * .55
        + texture(uNoise, q * vec2(1. / 60., 1. / 17.) + .4).g * .45);
      float hill = mix(1., texture(uSunlit, m).r, k);
      // trees toward the sun
      float lee = ramp(.05, .5, mix(dens, texture(uGround, m + a * 16. / SIZE).a, k));
      float shade = mix(mix(1., gaps, ramp(0., .6, dens + .55 * ramp(.3, 1.2, h) * lee)), mix(.10, .22, gaps), dens);
      shade = mix(shade, 1., far * dens);
      shade = mix(shade, 1., ramp(850., 1000., h));
      if (close > 0.) {
        // spots of low sun between the trunks
        float spots = ramp(.50, .70, closeNoise(q * vec2(1. / 4.6, 1.), 1. / 3.7).r * .6 + texture(uNoise, q
          * vec2(1. / 31., 1. / 8.)).r * .4);
        shade = mix(shade, mix(.10, .75, spots), close * dens);
      }
      float under = mix(1., mix(.45, .8, close), dens * (1. - far));
      vec3 col = c * (uSunlight / PI * clamp(dot(N, uSun), 0., 1.) * hill * shade * pastHero(vP)
        + ambient(N) * under * underHero(vP) + firelight(vP, N));
      if (uRain > 0.) {
        // stones and earth shine with rain
        float wet = max(1. - green, trodden) * uRain * (1. - far);
        col += skyAt(reflect(v, N), 4.) * (.02 + .2 * pow(clamp(1. + dot(v, N), 0., 1.), 4.)) * wet * n0.g;
      }
      gl_FragColor = vec4(tone(hazed(col, v, dist)), 1.);
    }
  `,h8=[[-1,-1],[1,-1],[-1,1],[1,1]];function g8(e,t,{levels:n,rows:r}){let i=new li,a=e/2,{full:o,ring:s}=function(e){let t=e/2,n=e+1,r=t/2-3,i=new Float32Array(n*n*3);for(let e=0,r=0;e<n;e++)for(let a=0;a<n;a++,r+=3)i[r]=a-t,i[r+2]=e-t;let a=new wa(i,3),o=([i,o],s)=>{let c=[];for(let a=0;a<e;a++)for(let l=0;l<e;l++){let e=l-t,u=a-t,d=e<0!=i<0||u<0!=o<0,f=s&&Math.max(e<0?-e:e+1,u<0?-u:u+1)<=r;if(d||f)continue;let p=a*n+l;c.push(p,p+n,p+1,p+1,p+n,p+n+1)}let l=new po;return l.setAttribute(`position`,a),l.setIndex(new wa(new Uint16Array(c),1)),l};return{full:h8.map(e=>o(e,!1)),ring:h8.map(e=>o(e,!0))}}(e),c=o1(p8,m8,{uHalf:{value:a},uRows:{value:r}});for(let e=0;e<n;e++)h8.forEach((n,r)=>{let a=new ms((e?s:o)[r],c);a.matrixAutoUpdate=!1,a.frustumCulled=!1,a.renderOrder=3,a.box=new oa,a.quarter=n,a.cell=t*2**e,i.add(a)});return i.place=e=>{for(let{cell:t,quarter:n,matrix:r,matrixWorld:o,box:s}of i.children){let[i,c]=n,l=Math.round(e.x/(2*t))*2*t,u=Math.round(e.z/(2*t))*2*t,d=a*t;r.set(t,0,0,l,0,1,0,0,0,0,t,u,0,0,0,1),o.copy(r),s.min.set(i<0?l-d:l,-20,c<0?u-d:u),s.max.set(i<0?l:l+d,1500,c<0?u:u+d)}},i}var _8=e=>`
  uniform sampler2D uWaves;
  uniform vec4 uRings[${e}];
  // slopes of one layer of waves, turned by an angle
  vec2 waves(float angle, vec2 p, float size, vec2 drift) {
    float c = cos(angle);
    float s = sin(angle);
    return mat2(c, -s, s, c) * (texture(uWaves, mat2(c, s, -s, c) * p / size + drift).xy * 2. - 1.);
  }

  // rings from fish and oars
  vec2 ringsAt(vec2 p) {
    vec2 s = vec2(0.);
    for (int i = 0; i < ${e}; i++) {
      vec4 ring = uRings[i];
      float age = uTime - ring.z;
      if (age <= 0. || age >= 7.) continue;
      vec2 d = p - ring.xy;
      float r = length(d);
      if (r < age * .8 + 1.) {
        float w = (r - age * .62) * 5.5;
        s += d / max(r, .02) * cos(w) * exp(-w * w * .035) * exp(-age * .55) * .30 * ring.w;
      }
    }
    return s;
  }

  // three numbers 0..1 that depend on a cell of a grid
  vec3 chance(vec2 cell) {
    uvec2 c = uvec2(ivec2(cell)) * uvec2(1597334677u, 3812015801u);
    uint n = (c.x ^ c.y) * 1597334677u;
    return vec3(uvec3(n, n * 16807u, n * 48271u) >> 8u) / 16777216.;
  }

  // Rings of raindrops: drop after drop falls into every cell of a grid. x, y: slopes; z: the spray where one hits
  vec3 dripping(vec2 p) {
    vec3 sum = vec3(0.);
    for (int i = 0; i < 2; i++) {
      vec2 q = p / (.47 - .16 * float(i)) + 7.3 * float(i);
      vec2 cell = floor(q);
      vec3 own = chance(cell);
      float turn = uTime * (1.1 + .6 * own.x) + own.y;
      float age = fract(turn);
      vec2 d = q - cell - .28 - .44 * chance(cell + floor(turn) * vec2(17., 59.)).xy;
      float r = length(d);
      float w = (r - .03 - age * .30) * 34.;
      sum.xy += d / max(r, .02) * sin(w) * exp(-w * w * .12) * (1. - age) * (1. - age) * .9;
      sum.z += ramp(.16, 0., age) * ramp(.07, .02, r);
    }
    return sum * uRain;
  }
`,v8=e=>q+a1+_8(e)+`
    uniform sampler2D uReflection, uSunlit;
    uniform mat4 uReflectionView;
    uniform vec4 uBoat;
    uniform float uPads;
    in vec3 vP;

    // The noise at a point that depends on p, for branches: there the size of a pixel has to be given.
    vec2 perX, perY; // how p changes from pixel to pixel
    vec4 noise(vec2 at, mat2 turn) {
      return textureGrad(uNoise, at, turn * perX, turn * perY);
    }

    // ruffled streaks between mirror-calm patches
    float breeze(vec2 p) {
      return texture(uNoise, p / 2300. + uTime * vec2(.0005, .0002)).a * .5
        + texture(uNoise, p / 610. - uTime * vec2(.0018, .0006)).a * .32
        + texture(uNoise, p / 140. - uTime * vec2(.005, .002)).a * .18;
    }

    vec2 wakeAt(vec2 p) {
      vec2 d = p - uBoat.xy;
      vec2 f = vec2(sin(uBoat.z), -cos(uBoat.z));
      float behind = -dot(d, f);
      if (behind <= -3. || behind >= 90.) return vec2(0.);
      float side = dot(d, vec2(-f.y, f.x));
      float aside = abs(side);
      float arm = .42 + .33 * max(behind + 2., 0.);
      float w = (aside - arm) / (.35 + behind * .035);
      float k = sin((aside * .8 - behind * .55) * 4.2) * exp(-w * w) * .20
        + sin(behind * 2.4 - uTime * 2.) * exp(-aside * aside / (.3 + behind * .06)) * .05;
      return (vec2(-f.y, f.x) * sign(side) * .8 - f * .6) * k * exp(-max(behind, 0.) / 26.)
        * min(uBoat.w / 5., 1.);
    }

    // what the mirror image shows in the direction r
    vec3 mirror(vec3 r, float far) {
      vec4 q = uReflectionView * vec4(vP + r * far, 1.);
      vec2 at = q.xy / max(q.w, .05 * far); // a steep wave can mirror what is behind the eye: the nearest edge will do
      return untone(min(textureLod(uReflection, clamp(at * .5 + .5, .003, .997), 0.).rgb, .995));
    }

    // waves too small to see smear the image upwards and downwards
    vec3 reflection(vec3 r, float far, float blur) {
      if (blur < .012) return mirror(r, far);
      return mirror(normalize(r - vec3(0., min(blur * .6, r.y * .9), 0.)), far) * .16
        + mirror(r, far) * .26
        + mirror(normalize(r + vec3(0., blur * .6, 0.)), far) * .27
        + mirror(normalize(r + vec3(0., blur * 1.3, 0.)), far) * .2
        + mirror(normalize(r + vec3(0., blur * 2.2, 0.)), far) * .11;
    }

    // sun glitter from the waves too small to see. s: slopes of the waves, fp: metres of water in a pixel
    float glitter(vec2 p, vec3 v, vec2 s, float variance, float c, float dist, float fp) {
      vec3 h = normalize(uSun - v);
      vec2 d = -h.xz / h.y - s;
      float t = variance + .00009;
      float g = exp(-dot(d, d) / (2. * t)) / (2. * PI * t) / (4. * max(c, .04) * pow(h.y, 4.))
        * (.02 + .98 * pow(clamp(1. - dot(h, uSun), 0., 1.), 5.));
      if (g < 1e-5) return 0.; // away from the path of the sun
      float spark = noise(p * .83 + uTime * .021, mat2(.83, 0., 0., .83)).g
        * noise(p.yx * .57 - uTime * .017, mat2(0., .57, .57, 0.)).g;
      return g * mix(1., .10 + 90. * pow(spark, 4.), ramp(8., 60., dist) * ramp(5., .8, fp));
    }

    // the bottom seen through the water where the surface shows it at p, dep metres deep
    vec3 bottom(vec2 p, vec3 v, vec3 N, float dep, float dist, float shel, float hill, vec3 body) {
      vec3 ray = refract(v, N, .75);
      float slant = max(-ray.y, .25);
      vec2 q = p + ray.xz / slant * max(dep, 0.);
      float d = max(mix(dep, -landFine(q), .6), .0);
      vec3 bed = bedAt(q, d, shel);
      float lines = .62 + 1.9 * caustics(q) * ramp(.05, .4, d) * ramp(60., 10., dist * uZoom);
      vec3 light = uSunInWater * .21 / PI * hill * lines * exp(-FADE * d / .73)
        + ambient(vec3(0., 1., 0.)) * exp(-FADE * d * 1.2);
      float way = d / slant;
      return bed * light * exp(-FADE * way) + body * (1. - exp(-FADE * way * 1.4));
    }

    void main() {
      vec3 ray = vP - cameraPosition;
      float dist = length(ray);
      vec3 v = ray / dist;
      vec2 p = vP.xz;
      perX = dFdx(p);
      perY = dFdy(p);
      vec2 m = p / SIZE + .5;
      float dep = dist < 1200. ? -landFine(p) : 9.;
      if (dep < -.25) discard;
      float shel = texture(uGround, m).b;
      float hill = texture(uSunlit, m).r;
      float amp = mix(.17, 1., ramp(.50, .60, breeze(p))) * mix(1., .22, shel) * ramp(-.02, .8, dep + .15);
      float c = max(-v.y, .001);
      float fp = dist * uZoom * .0014 / c; // metres of water in one pixel
      vec2 s = (waves(.31, p, 2.9, uTime * vec2(.10, .04)) * .085 * ramp(1.1, .15, fp)
        + waves(1.87, p, 8.3, uTime * vec2(-.03, .045)) * .095 * ramp(3., .4, fp)
        + waves(.93, p, 31., uTime * vec2(.017, .006)) * .055 * ramp(11., 1.5, fp)
        + waves(2.6, p, 139., uTime * vec2(.004, .003)) * .022) * amp;
      // the waves that have become too small to see
      float variance = amp * amp * (.00065 * ramp(.06, .5, fp) + .0008 * ramp(.18, 1.5, fp)
        + .00027 * ramp(.7, 6., fp)) + .000012;
      s += ringsAt(p);
      float spray = 0.;
      if (uRain > 0.) {
        float close = ramp(30., 9., dist * uZoom);
        variance += .0011 * uRain * (1. - close); // the rings that are too far away to see
        if (close > 0.) {
          vec3 drops = dripping(p) * close;
          s += drops.xy;
          spray = drops.z;
        }
      }
      if (uBoat.w > .05) s += wakeAt(p);

      vec3 N = normalize(vec3(-s.x, 1., -s.y));
      float rough = sqrt(variance);
      float F = .02 + .98 * pow(clamp(1. + dot(N, v), 0., 1.), 5. * exp(-2.69 * rough)) / (1. + 22.7 * pow(rough, 1.5));
      vec3 r = reflect(v, N);
      // a ray that a steep wave sends downwards meets another wave, which sends it up again
      r.y = sqrt(r.y * r.y + .16 * c * c) * .928 + .001;
      vec3 R = reflection(r, 50. + dist * .7, rough * 2.2);
      vec3 under = vec3(.0065, .0150, .0125) * uInWater;
      if (dep < 8. && (1. - F) * exp(-.25 * dep) > .03) under = bottom(p, v, N, dep, dist, shel, hill, under);
      vec3 col = mix(under, R, F) + uSunlight * glitter(p, v, s, variance, c, dist, fp) * hill;
      col += ambient(vec3(0., 1., 0.)) * .8 * spray;

      // lily fields seen from afar, where the pads themselves are not drawn
      float away = distance(p, uFocus);
      if (p.x > LILIES && dep < 2.7 && away > uPads * .55) {
        float field = lilies(p) * ramp(.25, .5, dep) * (1. - ramp(2., 2.7, dep)) * ramp(.35, .62, shel)
          * ramp(uPads * .55, uPads * .95, away);
        const mat2 AWRY = mat2(.4, 1., 1., -.4) / 13.7;
        vec4 n = mix(noise(p / 3.1, mat2(1. / 3.1)), noise(AWRY * p, AWRY), ramp(.05, .4, fp));
        vec3 light = uSunlight * .26 / PI * hill + ambient(vec3(0., 1., 0.));
        col = mix(col, vec3(.060, .098, .026) * (.6 + .8 * n.r) * light + .05 * R, field * mix(.35, .8, n.g));
      }
      gl_FragColor = vec4(tone(hazed(col, v, dist)), ramp(-.01, .05, dep));
    }
  `,y8=q+`
    out vec3 vP;
    void main() {
      vP = vec3(uEye.x + position.x, 0., uEye.z + position.z);
      gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
    }
  `;function b8(){let e=[0,2,5,12,30,80,220,600,1700,5e3,14e3],t=[],n=[];e.forEach((e,r)=>{for(let i=0;i<28;i++){let a=i/28*Math.PI*2;if(t.push(Math.cos(a)*e,0,Math.sin(a)*e),r){let e=(i+1)%28,t=(r-1)*28,a=r*28;n.push(t+i,t+e,a+i,a+i,t+e,a+e)}}});let r=new po;return r.setAttribute(`position`,new wa(new Float32Array(t),3)),r.setIndex(n),r}var x8={transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205},S8=q+`
    in vec4 seed;
    out vec2 vQ;
    out float vShow;
    void main() {
      const vec3 BOX = vec3(15., 9., 15.); // the drops go along with the eye
      const vec3 FALL = vec3(-.9, -8.4, .6); // metres a second; the wind is from the east
      vec3 at = seed.xyz * BOX + FALL * mix(.85, 1.15, seed.w) * uTime;
      at = mod(at - uEye, BOX) - BOX * .5 + uEye;
      vec3 ray = at - uEye;
      float dist = length(ray);
      vec3 along = FALL * mix(.030, .055, fract(seed.w * 7.)); // as long as it falls while one looks
      float thin = .0014;
      float wide = max(thin, dist * .0012); // never thinner than a pixel
      vec3 P = at + along * position.y + normalize(cross(along, ray)) * position.x * wide;
      vQ = position.xy;
      vShow = ramp(7.4, 4., dist) * ramp(.35, 1., dist) * mix(.45, 1., thin / wide) * step(0., P.y);
      gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.);
    }
  `,C8=q+`
    in vec2 vQ;
    in float vShow;
    void main() {
      float a = vShow * (1. - vQ.x * vQ.x) * ramp(0., .35, vQ.y) * ramp(1., .6, vQ.y) * .42;
      vec3 c = ambient(vec3(0., 1., 0.)) * 1.25;
      gl_FragColor = vec4(tone(c) * a, a);
    }
  `,w8={x:0,z:0},T8=.75,E8=class{constructor({size:e,near:t=0,reach:n,plant:r,clear:i}){Object.assign(this,{size:e,plant:r,clear:i}),this.inner=t*.84-e*T8,this.outer=n+e*T8,this.plots=new Map}key(e,t){return e*16384+t}distance(e,t,{x:n,z:r,before:i=w8}){let a=(e+.5)*this.size-n,o=(t+.5)*this.size-r,s=U((a*i.x+o*i.z)/Math.max(1,i.x**2+i.z**2),0,1);return Math.hypot(a-i.x*s,o-i.z*s)}update(e,t){let{size:n,plots:r,outer:i,inner:a}=this,{x:o,z:s,before:c=w8}=e,l=(e,t)=>Math.floor((e+Math.min(0,t)-i)/n),u=(e,t)=>Math.ceil((e+Math.max(0,t)+i)/n),d=[];for(let t=l(s,c.z);t<=u(s,c.z);t++)for(let n=l(o,c.x);n<=u(o,c.x);n++){let o=this.distance(n,t,e);o<=i&&o>=a&&!r.has(this.key(n,t))&&d.push({distance:o,column:n,row:t})}d.sort((e,t)=>e.distance-t.distance);let f=d.length;for(let{column:e,row:n}of d){if(performance.now()>t)break;r.set(this.key(e,n),{column:e,row:n,content:this.plant(e,n)}),f--}for(let[t,n]of r)this.distance(n.column,n.row,e)>i*1.35&&(this.clear(n.content),r.delete(t));return f}clearAll(){for(let{content:e}of this.plots.values())this.clear(e);this.plots.clear()}within(e,t,n){for(let{column:r,row:i,content:a}of this.plots.values()){let o=this.distance(r,i,e);o<=t+this.size*T8&&n(a,o,r,i)}}};function ex(e){let t=e.length/8,n=new Float32Array(t*4),r=new Uint8Array(t*4);for(let i=0;i<t;i++)for(let t=0;t<4;t++)n[i*4+t]=e[i*8+t],r[i*4+t]=e[i*8+4+t];return{a:n,b:r,count:t}}function tx(e,{a:t,b:n,count:r,iA:i,iB:a}){let o=new ru;o.index=e.index;for(let t in e.attributes)o.setAttribute(t,e.attributes[t]);return o.setAttribute(`iA`,i??new _s(t,4)),o.setAttribute(`iB`,a??new _s(n,4,!0)),o.instanceCount=r??i.count,o}var nx=e=>{let t=Math.hypot(...e);return e.map(e=>e/t)},rx=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ix=class{sticks={rows:new Float32Array(48e4),count:0};leaves={rows:new Float32Array(48e4),count:0};constructor(e){this.random=fg(e)}about(e,t){return e*(1+t*(2*this.random()-1))}add(e,t,n,r,i,a,o,s,c,l,u,d){let{rows:f}=e,p=e.count++*12;f[p++]=t,f[p++]=n,f[p++]=r,f[p++]=i,f[p++]=a,f[p++]=o,f[p++]=s,f[p++]=c,f[p++]=l,f[p++]=u,f[p++]=d,f[p]=1}shoot({at:e,way:t,long:n,thick:r,bend:i=0,colour:a,parts:o=5,crook:s=.06}){let c=[{at:e,way:nx(t)}];for(let e=1;e<=o;e++){let t=c.at(-1),l=nx(t.way.map((e,t)=>e+(this.random()-.5)*s*2+(t===1?i/o:0))),u=t.at.map((e,t)=>e+l[t]*n/o),d=e=>r*(1-.72*e);this.add(this.sticks,...t.at,d((e-1)/o),...u,d(e/o),...a),c.push({at:u,way:l})}return c.long=n,c}aside(e,t){let[n,r]=ax(e),i=this.random()*2*Math.PI,[a,o]=[Math.cos(t),Math.sin(t)];return e.map((e,t)=>e*a+(n[t]*Math.cos(i)+r[t]*Math.sin(i))*o)}needles(e,{from:t=0,every:n,long:r,thick:i,spread:a,old:o,young:s,bunch:c=1,apart:l=.1}){let{random:u}=this,d=e.length-1;for(let f=0;f<d;f++){let[{at:p},{at:m,way:h}]=[e[f],e[f+1]],[g,_]=ax(h),v=n*d/e.long;for(let e=v*u();e<1;e+=v*(.5+u())){let n=(f+e)/d;if(n<t)continue;let v=(n-t)/(1-t),y=this.about(W(a[0],a[1],v*Math.sqrt(v)),.25),b=u()*2*Math.PI,[x,S,C]=[W(p[0],m[0],e),W(p[1],m[1],e),W(p[2],m[2],e)];for(let e=0;e<c;e++){let e=y+(u()-.5)*2*l,t=b+(u()-.5)*2*l/Math.max(.3,y),n=Math.cos(e),a=Math.cos(t)*Math.sin(e),c=Math.sin(t)*Math.sin(e),d=this.about(r,.2),f=this.about(1,.28),p=v*v;this.add(this.sticks,x,S,C,i,x+(h[0]*n+g[0]*a+_[0]*c)*d,S+(h[1]*n+g[1]*a+_[1]*c)*d,C+(h[2]*n+g[2]*a+_[2]*c)*d,i*.45,W(o[0],s[0],p)*f,W(o[1],s[1],p)*f,W(o[2],s[2],p)*f)}}}}tuft([e,t,n],r,{count:i,long:a,thick:o,open:s,old:c,young:l}){let{random:u}=this,[d,f]=ax(r),p=this.about(1,.25);for(let m=0;m<i;m++){let i=s*Math.sqrt(u()),m=u()*2*Math.PI,h=Math.cos(i),g=Math.cos(m)*Math.sin(i),_=Math.sin(m)*Math.sin(i),v=this.about(a,.3),y=u();this.add(this.sticks,e,t,n,o,e+(r[0]*h+d[0]*g+f[0]*_)*v,t+(r[1]*h+d[1]*g+f[1]*_)*v,n+(r[2]*h+d[2]*g+f[2]*_)*v,o*.6,W(c[0],l[0],y)*p,W(c[1],l[1],y)*p,W(c[2],l[2],y)*p)}}leaf(e,t,n,r,i){let a=this.about(1,.3),o=e.map((e,r)=>e+t[r]*n),s=this.random()*2*Math.PI;this.add(this.leaves,...e,r/2,...o,s,...i.map(e=>e*a))}};function ax(e){let t=nx(rx(e,Math.abs(e[1])<.9?[0,1,0]:[1,0,0]));return[t,rx(e,t)]}function ox(e,t){let n=U(t,0,.9999)*(e.length-1),r=Math.floor(n),[i,a]=[e[r],e[r+1]];return{at:i.at.map((e,t)=>W(e,a.at[t],n-r)),way:a.way}}var sx=(e,t,n=0)=>[Math.cos(t),n,e*Math.sin(t)],cx=28,lx=e=>U(Math.floor(e*cx),0,27),ux=[[0,0,2],[1,0,1],[-1,0,1],[0,1,1],[0,-1,1]],dx=ux.reduce((e,[,,t])=>e+t,0);function fx({sticks:e,leaves:t},n){let r=new Float32Array(cx**3),i=[{...e,fill:2},{...t,fill:1.3}],a=e=>{for(let{rows:t,count:n,fill:r}of i)for(let i=0;i<n*12;i+=12){let[n,a,o]=[t[i]+t[i+4],t[i+1]+t[i+5],t[i+2]+t[i+6]];e(lx(n/2),lx(a/2+.5),lx(o/2+.5),t,i,r)}};a((e,t,n,i,a,o)=>{let s=Math.hypot(i[a+4]-i[a],i[a+5]-i[a+1],i[a+6]-i[a+2]);r[(n*cx+e)*cx+t]+=s*i[a+3]*o*cx*cx});for(let e=0;e<784;e++){let t=0;for(let n=(e+1)*cx-1;n>=e*cx;n--){let e=r[n];r[n]=t+e/2,t+=e}}a((e,t,i,a,o)=>{let s=0;for(let[n,a,o]of ux){let[c,l]=[U(e+n,0,27),U(i+a,0,27)];s+=o*r[(l*cx+c)*cx+t]}a[o+11]=Math.exp(-n*s/dx)})}function px({sticks:e,leaves:t}){let n={z:[0,0],y:[0,0]};for(let{rows:r,count:i}of[e,t])for(let e=0;e<i*12;e+=4)e%12<8&&(n.y=[Math.min(n.y[0],r[e+1]),Math.max(n.y[1],r[e+1])],n.z=[Math.min(n.z[0],r[e+2]),Math.max(n.z[1],r[e+2])]);return n}var mx=4,hx=2,gx=([e,t])=>(e+t)/2,_x=e=>Math.min(.996,Math.max(.004,e)),vx=(e,t,n)=>[(e+_x(t))/mx,(1+_x(.5-n))/hx],yx=(e,t,n,r)=>[(e+_x(n))/mx,_x(.75+r-gx(t.y))/hx],bx=(e,t,n,r)=>[(e+_x(.5-n))/mx,_x(.25+r-gx(t.y))/hx],xx={points:[-1,0,1,0,-1,1,1,1],index:[0,1,2,2,1,3]},Sx={points:[0,0,-.72,.16,.72,.16,-1,.38,1,.38,-.62,.66,.62,.66,0,1,0,.4],index:[0,2,8,2,4,8,4,6,8,6,7,8,7,5,8,5,3,8,3,1,8,1,0,8]};function Cx({points:e,index:t},{rows:n,count:r},i){let a=new ru,o=[];for(let t=0;t<e.length;t+=2)o.push(e[t],e[t+1],0);a.setAttribute(`position`,new wa(new Float32Array(o),3)),a.setIndex(t);let s=new _u(n.subarray(0,r*12),12);[`from`,`to`,`tint`].forEach((e,t)=>a.setAttribute(e,new _o(s,4,t*4))),a.instanceCount=r;let c=new ms(a,i);return c.frustumCulled=!1,c}var wx=1.4,Tx=1.7,Ex=8,e5=e=>{let t=Math.hypot(...e);return e.map(e=>e/t)},t5=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],n5=(e,t,n)=>e.map((e,r)=>e+t[r]*n),r5=class{lists={position:[],normal:[],uv:[],aux:[],along:[],across:[]};index=[];count=0;add(e,t,n,r,i,a=[0,1,0],o=[0,1,0]){let{lists:s}=this;return s.position.push(...e),s.normal.push(...t),s.uv.push(...n),s.aux.push(r,i),s.along.push(...a),s.across.push(...o),this.count++}net(e,t,n){for(let r=0;r<t;r++)for(let t=0;t<n;t++){let i=e+r*(n+1)+t;this.index.push(i,i+n+1,i+1,i+1,i+n+1,i+n+2)}}trunk(e,t,n,r,i=7){let a=this.count;for(let a=0;a<=i;a++){let o=(a/i)**1.25,[s,c]=t(o),l=n(o);for(let t=0;t<=Ex;t++){let n=t/Ex*2*Math.PI,[i,u]=[Math.cos(n),Math.sin(n)];this.add([s+i*l,e*o-(a?0:.5),c+u*l],[i,.1,u],[t/Ex,e*o],r(o),0)}}this.net(a,i,Ex)}branch({at:e,heading:t,rise:n,sag:r=0,long:i,kind:a,span:o,shade:s,roll:c=0,slim:l=1,up:u=.5}){let[d,f]=[Math.cos(t),Math.sin(t)],[p,m]=[Math.cos(c),Math.sin(c)],h=i>Tx?3:2,g=e=>{let t=W(n[0],n[1],e)-r*4*e*(1-e);return[d*Math.cos(t),Math.sin(t),f*Math.cos(t)]},_=(e,t)=>{let n=g(t),r=e5(t5(n,[0,1,0])),i=t5(r,n);return{middle:e,along:n,top:n5(i.map(e=>e*p),r,m),side:n5(r.map(e=>e*p),i,-m)}},v=[_(e,0)];for(let e=0;e<h;e++)v.push(_(n5(v[e].middle,g((e+.5)/h),i/h),(e+1)/h));let y=(e,t,n,r,i,a=1)=>{let o=Math.hypot(e[0],e[2]),[s,c]=o>.3?[e[0]/o,e[2]/o]:[d,f];this.add(e,e5([s*.85,u,c*.85]),t,n,a,r,i)},b=e=>e.map(e=>-e),x=this.count,[S,C]=o.z;v.forEach(({middle:e,along:t,top:n,side:r},o)=>{for(let c of[C,0,S]){let u=n5(n5(e,r,c*i*l),n,-.22*Math.abs(c)*i);y(u,vx(a,o/h,c),W(...s,o/h),t,b(r))}}),this.net(x,h,2),x=this.count,v.forEach(({middle:e,along:t,top:n},r)=>{for(let c of o.y){let l=n5(e,n,c*i);y(l,yx(a,o,r/h,c),W(...s,r/h),t,n)}}),this.net(x,h,1),x=this.count;let{middle:w,top:T,side:ee}=v[h-1];for(let e of[C,S])for(let t of o.y)y(n5(n5(w,ee,e*i*l),T,t*i),bx(a,o,e,t),W(...s,.6),b(ee),T,wx);this.net(x,1,1)}stub(e,t,n){let r=this.count,i=e5(n5(t,e,-1)),a=e5(t5(i,[0,1,0])),o=t5(a,i);for(let t=0;t<3;t++){let r=t/3*2*Math.PI,i=n5(a.map(e=>e*Math.cos(r)),o,Math.sin(r));this.add(n5(e,i,n),i,[t/3,0],.5,0)}let s=this.add(t,i,[.5,1],.6,0);for(let e=0;e<3;e++)this.index.push(r+e,r+(e+1)%3,s)}done(){let e=new po;for(let[t,n]of Object.entries(this.lists)){let r=n.length/this.count;e.setAttribute(t,new wa(new Float32Array(n),r))}return e.setIndex(this.index),e}},i5=()=>[0,0],a5=(e,t)=>n=>e*((1-n)**t+.45*G(.035,0,n))+.012;function o5(e,t,n){let{high:r,thick:i,base:a,count:o,pack:s,reach:c,shape:l,foot:u,tip:d,kind:f,slim:p=1,stubs:m=0,dark:h=.25,sag:g=0}=n,_=new r5,v=fg(e);_.trunk(r*.985,i5,a5(i,.85),e=>W(.6,h,G(a-.04,a+.1,e)));let y=e=>i*(1-e/r),b=v()*6;for(let e=0;e<o;e++){let n=1-(1-(e+v()*.8)/o)**s,i=r*W(a,.975,n);b+=2.4+(v()-.5)*.8;let m=(v()-.5)*.3,h=Math.max(.5,c*l(n)*(.72+.45*v())),x=W(.62,1,n);_.branch({at:[Math.cos(b)*y(i)*.5,i,Math.sin(b)*y(i)*.5],heading:b,rise:[u(n)+m,d(n)+m],sag:g*(1-n),long:h,kind:f,span:t[f],shade:[.3*x,x],roll:(v()-.5)*.9,slim:p*(.9+.25*v()),up:.35+.45*n})}for(let e=0;e<2;e++)_.branch({at:[0,r*.955-.25,0],heading:e*1.6,rise:[1.45,1.57],long:Math.max(.9,r*.05),kind:f,span:t[f],shade:[.8,1],slim:.62,up:.9});for(let e=0;e<m;e++){let e=r*a*(.35+.7*v()),t=v()*2*Math.PI,n=.35+.9*v(),[i,o]=[Math.cos(t),Math.sin(t)];_.stub([i*y(e)*.8,e,o*y(e)*.8],[i*n,e-.12*n,o*n],.02+.012*v())}return _.done()}function s5(e,t,{high:n,thick:r,base:i,count:a,reach:o,lean:s}){let c=new r5,l=fg(e),u=e=>[s*e*e,.18*Math.sin(e*5)];c.trunk(n*.9,u,e=>r*((1-e)**.8*(e?1:1.35))+.012,()=>.6);for(let e=0;e<a;e++){let r=(e+l())/a,s=W(i,.93,r),[d,f]=u(s/.9),p=e*2.4+l(),m=o*Math.sin(Math.min(1,r*1.05+.2)*2.75)**.65*(.7+.5*l());c.branch({at:[d,n*s,f],heading:p,rise:[.75+.45*r+.4*(l()-.5),-.25+.75*r],long:Math.max(.7,m),kind:3,span:t[3],shade:[.4+.25*r,.75+.25*r],roll:(l()-.5)*1.6,up:.35+.6*r})}return c.done()}var[c5,l5,u5]=[0,1,2],d5=e=>e<.38?.7+.8*e:.16+.84*(1-((e-.38)/.62)**2)**.75,f5=e=>[o5(1,e,{high:20,thick:.32,base:.12,count:88,pack:1.15,reach:3.5,shape:d5,foot:e=>-.15+.75*e,tip:e=>.35+.75*e,kind:c5,stubs:5}),o5(2,e,{high:21.5,thick:.34,base:.3,count:74,pack:1.15,reach:3.2,shape:e=>d5(e)*(.86+.22*Math.sin(e*21)),foot:e=>-.1+.8*e,tip:e=>.4+.75*e,kind:c5,stubs:12}),o5(3,e,{high:23,thick:.29,base:.17,count:100,pack:1.4,reach:3.1,shape:e=>.1+.9*(1-e)**.75,foot:e=>.02+.4*e,tip:e=>.3+.55*e,kind:l5,stubs:6}),o5(4,e,{high:21.5,thick:.28,base:.26,count:84,pack:1.4,reach:3.4,shape:e=>(.12+.88*(1-e)**.62)*(.84+.22*Math.sin(e*17)),foot:e=>.05+.35*e,tip:e=>.35+.5*e,kind:l5,stubs:9}),o5(5,e,{high:21.5,thick:.25,base:.04,count:132,pack:1.45,reach:2.9,shape:e=>(.13+.87*(1-e)**.85)*(.88+.16*Math.sin(e*31)),foot:e=>-.12+.65*e,tip:e=>.12+.6*e,sag:.42,kind:u5,slim:1.12,dark:.1,stubs:3}),o5(6,e,{high:18,thick:.21,base:.05,count:116,pack:1.45,reach:2.5,shape:e=>(.14+.86*(1-e)**.75)*(.86+.18*Math.sin(e*24+1)),foot:e=>-.18+.7*e,tip:e=>.05+.65*e,sag:.36,kind:u5,slim:1.12,dark:.1,stubs:3}),s5(7,e,{high:13.5,thick:.13,base:.24,count:62,reach:2.7,lean:.5}),s5(8,e,{high:11.5,thick:.11,base:.18,count:54,reach:2.4,lean:-.7}),function(e,t){let n=new r5,r=fg(e);for(let e=0;e<16;e++){let i=e*2.4+r();n.branch({at:[(r()-.5)*.7,-.08,(r()-.5)*.7],heading:i,rise:[.7+.75*r(),.2+.5*r()],long:1.15+.6*r(),kind:3,span:t[3],shade:[.35,1],roll:(r()-.5)*1.8,slim:1.25,up:.8})}return n.done()}(9,e),function(e){let t=new r5,n=fg(e);for(let e=0;e<46;e++){let e=(n()-.5)*2,r=(n()-.5)*.6,i=1.2+n()*.9,a=(n()-.5)*.7,o=t.count;for(let[n,o]of[[-1,0],[1,0],[-.7,.6],[.7,.6],[0,1]]){let s=[e+a*o*o+n*.022,i*o,r];t.add(s,[.3*n,.5,.8],[0,0],.35+.65*o,2)}for(let e of[0,1,2,2,1,3,2,3,4])t.index.push(o+e)}return t.done()}(10)],p5=[[[.115,.092,.072],[1.22,1.2,1.12]],[[.135,.092,.066],[.92,.92,.92]],[[.098,.086,.074],[1,1,1]],[[.5,.485,.45],[.86,.88,.86]],[[.1,.07,.05],[.82,.92,.8]]],m5=e=>Math.min(4,e>>1),h5=e=>({uBark:{value:new z(...p5[e][0])},uTone:{value:new z(...p5[e][1])}}),g5=`
  uniform sampler2D uTwigs, uRelief, uBarkPhoto, uNoise;
  uniform vec3 uBark, uTone;
  in vec2 vT, vAux;
  in vec3 vN, vAlong, vAcross;
  struct Surface {
    vec3 colour, normal;
    float cover, shade;
  };
  float plates(vec2 q) {
    return dot(texture(uBarkPhoto, q).rgb, vec3(.6));
  }
  // the bark of a trunk; n: which way the trunk faces here
  vec3 bark(inout vec3 n) {
    if (uBark.x > .3) {
      // birch: dark patches, short dashes across the trunk, a rough black foot
      float grain = texture(uNoise, vT * vec2(1., .16) + .1).g;
      float patches = texture(uNoise, vT * vec2(.5, .9)).r;
      float dash = ramp(.60, .72, texture(uNoise, vT * vec2(.42, 2.3)).g);
      return uBark * (.55 + .9 * grain)
        * mix(1., .18, min(ramp(.60, .66, patches) + dash * .75 + ramp(.8, 0., vT.y) * .6, 1.));
    }
    vec2 q = vT * vec2(2., 1.05);
    vec3 photo = texture(uBarkPhoto, q).rgb;
    float high = dot(photo, vec3(.6));
    vec3 around = vec3(-n.z, 0., n.x);
    n = normalize(n + (around * (high - plates(q + vec2(.007, 0.))) + vec3(0., high - plates(q + vec2(0., .007)), 0.))
      * 1.6);
    return uBark * pow(photo, vec3(2.2)) * vec3(3.2, 3.75, 4.25);
  }
  // a tree model, seen in the direction v; what is covered less than cut is left out
  Surface surface(vec3 v, float cut) {
    Surface s = Surface(vec3(0.), normalize(vN), 1., vAux.x);
    if (vAux.y < .5) {
      s.colour = bark(s.normal) * mix(.3, 1., ramp(.1, .55, vAux.x)); // the crown keeps the sun off the trunk
      return s;
    }
    if (vAux.y > 1.5) {
      s.colour = mix(vec3(.050, .078, .022), vec3(.135, .150, .050), vAux.x);
      return s;
    }
    vec4 c = texture(uTwigs, vT, -.6);
    if (c.a < cut) discard;
    float part = max(c.a, .01);
    vec4 relief = texture(uRelief, vT, -.6) / part;
    vec3 n = relief.xyz * 2. - 1.;
    vec3 facing = cross(vAlong, vAcross);
    s.colour = pow(c.rgb / part, vec3(2.2)) * uTone;
    // no thin blades where a picture is seen from its edge; the one across a branch shows only from its tip
    float edge = vAux.y > 1.2 ? .4 : .03;
    s.cover = c.a * ramp(edge, edge + .2, abs(dot(facing, v)));
    s.normal = normalize(s.normal + (vAlong * n.x + vAcross * n.y - facing * n.z * sign(dot(facing, v))) * .8);
    s.shade *= min(relief.w, 1.);
    return s;
  }
`,_5=`
  vec3 lit(vec3 c, vec3 n, vec3 v, float shade, float sun) {
    float green = ramp(.0, .10, (c.g - c.r) / (c.g + .001));
    return leaf(c, n, v * green, shade, sun);
  }
`,v5=q+`
    in vec2 aux;
    in vec3 along, across;
    out vec2 vT, vAux;
    out vec3 vN, vAlong, vAcross;
    void main() {
      vT = uv;
      vAux = aux;
      mat3 turn = mat3(modelMatrix) / length(modelMatrix[1].xyz);
      vN = turn * normal;
      vAlong = turn * along;
      vAcross = turn * across;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,y5=q+g5+`
    layout(location = 0) out vec4 o0;
    layout(location = 1) out vec4 o1;
    void main() {
      Surface s = surface(vec3(0., 0., -1.), .35);
      o0 = vec4(pow(s.colour, vec3(1. / 2.2)), 1.);
      o1 = vec4(s.normal * .5 + .5, s.shade);
    }
  `,b5=q+`
    in vec2 aux;
    in vec3 along, across;
    in vec4 iA, iB;
    uniform float uNear;
    out vec2 vT, vAux;
    out vec3 vN, vAlong, vAcross, vP;
    out vec4 vI;
    out float vH;
    void main() {
      float d = distance(iA.xz, uFocus);
      float a = iB.y * 6.2832 * 7.;
      float c = cos(a);
      float s = sin(a);
      vT = uv;
      vAux = aux;
      vH = position.y / 21.;
      vec3 q = position * iA.w;
      q.xz *= mix(.88, 1.14, fract(iB.y * 37.));
      q.x += (sin(uTime * .9 + iA.x) + sin(uTime * 1.7 + iA.z)) * .0009 * q.y * q.y * .25
        + sin(uTime * 2.3 + position.x * 3. + position.y) * .02 * step(.5, aux.y);
      mat2 r = mat2(c, s, -s, c);
      q.xz = r * q.xz;
      vN = vec3(r * normal.xz, normal.y).xzy;
      vAlong = vec3(r * along.xz, along.y).xzy;
      vAcross = vec3(r * across.xz, across.y).xzy;
      vP = iA.xyz + q;
      vI = vec4(mix(.80, 1.2, iB.y), iB.zw,
        clamp((uNear * mix(.86, 1., iB.y) - d) / (uNear * .05) + 1., 0., 1.));
      gl_Position = vI.w > 0. ? projectionMatrix * viewMatrix * vec4(vP, 1.) : vec4(0., 0., 2., 1.);
    }
  `,x5=q+t1+n1+g5+_5+`
    in vec3 vP;
    in vec4 vI;
    in float vH;
    void main() {
      if (isHole(inTheWay(vP) * .92)) discard;
      vec3 ray = vP - cameraPosition;
      float dist = length(ray);
      vec3 v = ray / dist;
      Surface s = surface(v, .08);
      float a = vAux.y > .5 && vAux.y < 1.5 ? clamp((s.cover - .42) / max(fwidth(s.cover), .02) + .5, 0., 1.) : 1.;
      a *= vI.w;
      if (a < (uMirror > .5 ? .5 : .1)) discard;
      vec3 col = lit(s.colour * vI.x, s.normal, v, s.shade, vI.z * mix(ramp(.35, .95, vH), 1., vI.y));
      gl_FragColor = vec4(tone(hazed(col, v, dist)), a);
    }
  `,S5=q+`
    in vec4 iA, iB;
    uniform vec4 uCell[15];
    uniform vec2 uSpan[15], uRange;
    uniform float uReeds;
    out vec2 vT;
    flat out vec3 vR, vU, vF;
    out vec3 vV, vClear, vGlow;
    out vec4 vI;
    out float vH;
    void main() {
      int k = int(iB.x * 255. + .5);
      float d = distance(iA.xz, uFocus);
      float s = mix(.86, 1., iB.y);
      float flip = fract(iB.y * 91.) > .5 ? 1. : -1.;
      float from = k == 9 ? uReeds : uRange.x; // close reeds are drawn blade by blade
      float fade = min(clamp((d - from * s) / (from * .05 + .01), 0., 1.),
        clamp((uRange.y * s - d) / (uRange.y * .04), 0., 1.));
      vec2 z = uSpan[k] * iA.w;
      vec2 t = uEye.xz - iA.xz;
      float far = max(length(t), .01);
      vF = vec3(t.x / far, 0., t.y / far);
      vR = vec3(vF.z, 0., -vF.x);
      vU = normalize(vec3(0., 1., 0.) - vF * sin(atan((uEye.y - iA.y) / far) * .6));
      vec3 P = iA.xyz + vR * position.x * z.x * mix(.9, 1.12, fract(iB.y * 37.)) + vU * position.y * z.y;
      vR *= flip;
      vH = position.y * 1.18;
      vT = uCell[k].xy + uCell[k].zw * vec2(position.x * flip + .5, position.y);
      vec3 ray = P - cameraPosition;
      float l = length(ray);
      vV = ray / l;
      airTo(vV, l, vClear, vGlow);
      vI = vec4(mix(.80, 1.2, iB.y), iB.zw, fade);
      gl_Position = fade > 0. ? projectionMatrix * viewMatrix * vec4(P, 1.) : vec4(0., 0., 2., 1.);
    }
  `,C5=q+_5+`
    uniform sampler2D uAtlas, uAtlasN;
    uniform float uAtlasW;
    in vec2 vT;
    flat in vec3 vR, vU, vF;
    in vec3 vV, vClear, vGlow;
    in vec4 vI;
    in float vH;
    void main() {
      vec4 c = texture(uAtlas, vT, -.5);
      float lod = ramp(-.2, 1.6, log2(max(length(dFdx(vT)), length(dFdy(vT))) * uAtlasW));
      float a = mix(clamp((c.a - .45) / max(fwidth(c.a), .02) + .5, 0., 1.), ramp(.10, .62, c.a), lod) * vI.w;
      if (a < (uMirror > .5 ? .5 : .1)) discard;
      vec4 m = texture(uAtlasN, vT, -.5) / c.a;
      vec3 n = m.xyz * 2. - 1.;
      vec3 col = lit(pow(c.rgb / c.a, vec3(2.2)) * vI.x, normalize(vR * n.x + vU * n.y + vF * n.z),
        normalize(vV), min(m.w, 1.), vI.z * mix(ramp(.35, .95, vH), 1., vI.y));
      gl_FragColor = vec4(tone(col * vClear + vGlow), a);
    }
  `,w5=[...Array.from({length:8},(e,t)=>[t*256,256,256,768,8.5,25.5]),[0,0,128,96,3.2,2.4],[0,128,128,96,3.2,2.4],...[0,1,2].map(e=>[128+e*256,0,256,208,30.5,24.8]),...[0,1].map(e=>[896+e*512,0,512,208,61,24.8])],T5=[.36,.38,.32,.31,.28,.24,.15,.13];function E5(e,[t,n],r){let[i,a]=r;for(let r of e){let[e,o]=[i-r.x,a-r.z],s=Math.hypot(e,o),c=Math.hypot(t-r.x,n-r.z)<r.room-.05;s>0&&s<r.room&&!c&&([i,a]=[r.x+e/s*r.room,r.z+o/s*r.room])}return[i,a]}var e7=6,t7={depth:.5,radius:.1875},n7=8,r7=9,i7=e=>e<2||e===4||e===5,a7=e=>e===2||e===3;function o7(e,t=[]){let n=(e,t)=>Math.abs(e)<9964&&Math.abs(t)<7468,r=(t,r,i)=>n(t,r)?e.cover(t,r):G(.75,1.9,i)*(1-G(850,1010,i+80*e.noise(t/1100,r/1100))),i=(t,n)=>{let r=r=>e.cover(t+E_.x*r,n+E_.y*r);return Math.max(0,1-.5*(r(13)+r(30)))},a=(t,r,i,a,o,s,c,l)=>t.push(r,i-.05,a,o,s,c*255,l*255,(n(r,a)?e.sunlit(r,a):1)*255),o=(t,n,r,i)=>{let a=e.noise(t/760,n/760+.3)+.4*e.noise(t/140,n/140),o=1-G(1.5,9,r),s=i*1.15-.1+a*.35-o*.15;return[[.1,6],[.16,7],[.36,2],[.48,3],[.62,4],[.7,5],[.88,0]].find(([e])=>s<e)?.[1]??1},s=(t,n)=>e.shelter(t,n)*G(-.1,.35,e.noise(t/210+.1,n/210)+.5*e.noise(t/61,n/61)),c=(t,n,r,i,[a,o],s,c)=>{let l=r/i;for(let r=0;r<l;r++)for(let u=0;u<l;u++){let l=Math.round(t/i)+u,d=Math.round(n/i)+r,f=e=>pg(l,d,e),p=(l+s+(1-2*s)*f(a))*i,m=(d+s+(1-2*s)*f(o))*i;c(p,e.height(p,m),m,f)}};return{trees:(n,l,u,d)=>{for(let{x:e,y:r,z:o,radius:s}of t)if(e>=n&&e<n+u&&o>=l&&o<l+u){let t=s/t7.radius;a(d,e,r+.05+t7.depth*t,o,t,e7,.3,i(e,o))}c(n,l,u,5.5,[1,2],.1,(t,n,s,c)=>{if(n>=.5&&c(3)<r(t,s,n)*.93&&e.mayGrow(t,s)>.6){let e=(.62+.5*c(5))*(.72+.28*G(.8,5,n));a(d,t,n,s,e,o(t,s,n,c(4)),c(6),i(t,s))}}),c(n,l,u,4,[7,8],0,(t,n,r,o)=>{let c=o(9);n>.42&&n<2.6&&c<.42&&e.mayGrow(t,r)>.6?a(d,t,n,r,.45+.65*o(10),n7,o(6),i(t,r)):n<.04&&n>-.55&&c<s(t,r)*.8*G(-.62,-.3,n)&&a(d,t,0,r,.8+.4*o(10),r7,o(6),1)})},groups:(e,t,n,s)=>c(e,t,n,11,[11,12],0,(e,t,n,c)=>{if(t>=.6&&c(13)<r(e,n,t)){let r=o(e,n,t,c(14)),l=i7(r)?10:a7(r)?11:12;a(s,e,t,n,.74+.34*c(15),l,c(16),i(e,n))}}),rowsOfTrees:(e,t,n,s)=>c(e,t,n,36,[17,18],0,(e,t,n,c)=>{if(t>=.6&&c(19)<r(e,n,t)){let r=i7(o(e,n,t,c(20)))?13:14;a(s,e,t,n,.74+.32*c(21),r,c(22),i(e,n))}}),reeds:s}}var s7=`
  vec3 ray = vP - cameraPosition;
  float dist = length(ray);
  vec3 v = ray / dist;
`,c7=`
  vec2 parted(vec2 at) {
    vec2 way = at - uEye.xz;
    float r = max(length(way), .01);
    return abs(uEye.y) < .6 ? way / r * max(.66 - r, 0.) * .85 : vec2(0.);
  }
`,l7=`
  vec2 trodden(vec3 at) {
    if (uHeroSpot.w <= 0.) return vec2(0.);
    vec2 push = vec2(0.);
    for (int i = 0; i < 2; i++) {
      vec3 way = at - uHeroFeet[i];
      float r = max(length(way.xz), .01);
      push += way.xz / r * ramp(.34, .06, r) * ramp(.5, .1, abs(way.y)) * .22;
    }
    return push;
  }
`,u7=(e,t)=>{let n=new ru;for(let[t,r,i]of e)n.setAttribute(t,new wa(new Float32Array(r),i));return n.setIndex(t),n};function d7(e=8){let t=[],n=[],r=[],i=fg(3);for(let a=0;a<e;a++){let e=i()*6.283,a=i()**.5*.5,o=Math.cos(e)*a,s=Math.sin(e)*a,c=i()*6.283,l=.12+.45*i(),u=.6+.4*i(),d=t.length/3;for(let[e,r]of[[-1,0],[1,0],[-.8,.55],[.8,.55],[0,1]])t.push(o,r*u,s),n.push(Math.cos(c)*l,e,Math.sin(c)*l);r.push(d,d+1,d+2,d+2,d+1,d+3,d+2,d+3,d+4)}return u7([[`position`,t,3],[`lean`,n,3]],r)}var f7=e=>o1(q+r1+n1+l7+`
        in vec3 lean;
        in vec4 iA, iB;
        out vec3 vP, vN;
        out vec4 vC;
        void main() {
          float t = position.y;
          float len = iA.w;
          float a = iB.y * 40.;
          float c = cos(a);
          float s = sin(a);
          // never thinner than a pixel
          float wide = max(mix(.011, .0062, iB.x) * (1. + 2.4 * iB.w), distance(iA.xz, uEye.xz) * uZoom * .0009 / len);
          mat2 r = mat2(c, s, -s, c);
          vec2 foot = r * position.xz * mix(.34, .62, iB.x);
          vec2 bend = r * lean.xz * mix(1.15, .55, iB.x);
          vec3 cam = normalize(vec3(uEye.x - iA.x, 0., uEye.z - iA.z));
          bend += vec2(sin(uTime * 1.3 + iA.x * .7 + iA.z * .3), cos(uTime * 1.1 + iA.z * .6)) * .05;
          bend += trodden(iA.xyz) / len;
          vP = iA.xyz + vec3(foot.x + bend.x * t * t * len, t * len - .04, foot.y + bend.y * t * t * len)
            + vec3(cam.z, 0., -cam.x) * lean.y * wide * len;
          vN = normalize(vec3(bend.x, .75, bend.y) + cam * .35);
          vC = vec4(iB.x, iB.y, t, iB.z * pastHero(vP));
          bool isShown = apart(iA.xz) < ${e.toFixed(1)} * mix(.72, 1., iB.y) && !aboard(iA.xz)
            && inTheWay(iA.xyz + vec3(0., len * .6, 0.)) <= .05 + .9 * fract(iB.y * 7.);
          gl_Position = isShown ? projectionMatrix * viewMatrix * vec4(vP, 1.) : vec4(0., 0., 2., 1.);
        }
      `,q+`
        in vec3 vP, vN;
        in vec4 vC;
        void main() {
          ${s7} vec3 low = mix(vec3(.030, .046, .012), vec3(.036, .052, .016), vC.x),
            top = mix(vec3(.120, .142, .038), vec3(.128, .142, .052), vC.x) * mix(.65, 1.25, vC.y);
          vec3 c = mix(low, top, vC.z);
          c = mix(c, vec3(.20, .165, .085), ramp(.86, .97, vC.z) * vC.x * step(.55, fract(vC.y * 13.)));
          vec3 col = leaf(c, normalize(vN), v, .30 + .70 * vC.z, vC.w * mix(.45, 1., vC.z)) + c * firelight(vP, vec3(0., 1., 0.)) * vC.z;
          gl_FragColor = vec4(tone(hazed(col, v, dist)), 1.);
        }
      `,{},{side:2});function p7(e=11,t=1){let n=fg(17),r=t>1,i=r?[[0,0],[.6,-.4],[1,.25]]:[[0,0],[.5,-.3],[.5,.3],[1,0]],a=[],o=[],s=[],c=[];for(let l=0;l<e;l++){let e=l*2.4+n(),u=.1+.4*n(),d=.5+.5*n();for(let f=0;f<5;f++){let p=.12+.88*(f+n()*.6)/5,m=f*2.4+l,h=n(),g=.25+.5*n(),_=(.2+.09*n())*t,v=Math.cos(e)*u*(.35+.65*p),y=Math.sin(e)*u*(.35+.65*p),b=a.length/3,[x,S]=[Math.cos(m),Math.sin(m)];for(let[e,t]of i)a.push(v+(x*e-S*t)*_*.62,d*p+g*e*_,y+(S*e+x*t)*_*.62),o.push(e,h),s.push(v*1.6+x*.35,.8,y*1.6+S*.35);c.push(b,b+1,b+2),r||c.push(b+2,b+1,b+3)}}return u7([[`position`,a,3],[`normal`,s,3],[`tip`,o,2]],c)}var m7=e=>o1(q+r1+l7+`
        in vec2 tip;
        in vec4 iA, iB;
        out vec3 vP, vN;
        out vec4 vC;
        void main() {
          float a = iB.y * 40.;
          float c = cos(a);
          float s = sin(a);
          mat2 r = mat2(c, s, -s, c);
          float d = apart(iA.xz);
          // it sinks into the ground at the end of its reach
          float shown = ramp(${e.toFixed(1)}, ${(e*.75).toFixed(1)}, d * mix(1.2, 1., iB.y));
          vP = iA.xyz + vec3(r * position.xz * 1.5, position.y * shown - .02).xzy * iA.w;
          vP.xz += trodden(iA.xyz) * position.y;
          vN = normal;
          vN.xz = r * vN.xz;
          vC = vec4(iB.x, tip.y, tip.x * .5 + position.y * .5, iB.z * pastHero(vP));
          gl_Position = shown > 0. ? projectionMatrix * viewMatrix * vec4(vP, 1.) : vec4(0., 0., 2., 1.);
        }
      `,q+`
        in vec3 vP, vN;
        in vec4 vC;
        void main() {
          ${s7}
          // dark and glossy lingonberry, or light green bilberry with some red leaves
          vec3 c = vC.x < .5 ? mix(vec3(.026, .055, .014), vec3(.070, .118, .026), vC.y)
            : mix(vec3(.070, .120, .022), vec3(.150, .195, .042), vC.y);
          if (vC.x > .5 && vC.y > .93) c = vec3(.200, .060, .024);
          vec3 N = normalize(vN);
          vec3 col = leaf(c, N, v, .35 + .75 * vC.z, vC.w);
          if (vC.x < .5) col += skyAt(normalize(reflect(v, N) + vec3(0., .4, 0.)), 5.) * .035 * vC.z;
          gl_FragColor = vec4(tone(hazed(col, v, dist)), 1.);
        }
      `,{},{side:2});function h7(e=14){let t=[0,0,0],n=[];for(let r=0;r<=e;r++){let i=.16+r/e*5.963;t.push(Math.cos(i),.012+.03*Math.sin(i*3+1),Math.sin(i)),r&&n.push(0,r+1,r)}return u7([[`position`,t,3]],n)}var g7=e=>o1(q+c7+`
        in vec4 iA, iB;
        out vec3 vP, vN;
        out vec2 vQ;
        out vec4 vC;
        void main() {
          float a = iB.y * 6.2832;
          float c = cos(a);
          float s = sin(a);
          float d = apart(iA.xz);
          vec3 q = position * vec3(iA.w, iA.w, iA.w);
          q.xz = mat2(c, s, -s, c) * q.xz;
          float sway = sin(uTime * .8 + iA.x * 1.7) * .006;
          vP = iA.xyz + q + vec3(sway, sway * .4, sway);
          vP.xz += parted(iA.xz);
          if (uDeep > .5) vP.y = -.012 - vP.y * .5; // the leaf hangs into the water a little
          vQ = position.xz;
          vN = normalize(vec3((iB.z - .5) * .16 + q.x * .4, 1., (fract(iB.z * 17.) - .5) * .16 + q.z * .4));
          vC = iB;
          gl_Position = d < ${e.toFixed(1)} * mix(.62, 1., fract(iB.z * 7.)) && !aboard(iA.xz) ? projectionMatrix
            * viewMatrix * vec4(vP, 1.) : vec4(0., 0., 2., 1.);
        }
      `,q+`
        uniform sampler2D uNoise;
        in vec3 vP, vN;
        in vec2 vQ;
        in vec4 vC;
        void main() {
          ${s7} float r = length(vQ), a = atan(vQ.y, vQ.x), vein = pow(abs(sin(a * 9.)), 14.) * ramp(.1, .3, r)
            * .35, n = texture(uNoise, vP.xz * 1.7).g;
          vec3 N = normalize(vN);
          vec3 c = mix(vec3(.030, .066, .013), vec3(.098, .122, .024), vC.x * .75 + .35 * (n - .5));
          c = mix(c, vec3(.16, .085, .030), ramp(.80, 1., r) * ramp(.55, .9, vC.x) * .8);
          c *= 1. + vein;
          c = mix(c, vec3(.15, .12, .04), step(.93, vC.x) * .7);
          vec3 q = reflect(v, N);
          q.y = abs(q.y);
          float F = .035 + .55 * pow(clamp(1. + dot(N, v), 0., 1.), 4.);
          vec3 col;
          if (uDeep > .5) {
            // from below the light shines through the leaf, and its underside is reddish
            float ribs = pow(abs(sin(a * 9.)), 24.) * ramp(.06, .25, r) + ramp(.10, .02, r);
            col = mix(c * vec3(1.7, 1.9, .5), vec3(.15, .060, .030), .25 + .35 * n) * uSunInWater * mix(.11, .035, min(ribs, 1.));
          } else {
            col = c * (uSunlight / PI * max(dot(N, uSun), 0.) * vC.w + ambient(N)) + c * vec3(1.2, 1.3, .4)
              * uSunlight * .035 * vC.w;
            col = mix(col, skyAt(q, 4.5), F);
          }
          gl_FragColor = vec4(tone(hazed(col, v, dist)), 1.);
        }
      `,{},{side:2}),_7=()=>o1(q+c7+`
        in float kind;
        in vec4 iA, iB;
        uniform float uBlossom; // how far the flowers are open
        out vec3 vP;
        out float vK, vL;
        void main() {
          float a = iB.y * 6.2832;
          float c = cos(a);
          float s = sin(a);
          // a closing flower draws its petals together into a bud
          float r = length(position.xz);
          float open = clamp(uBlossom * mix(.8, 1.2, iB.z), 0., 1.);
          float bud = .030 * sin(min(r / .118, 1.) * 2.5) / max(r, .001);
          vec3 q = vec3(position.xz * mix(min(bud, 1.), 1., open), mix(position.y * .35 + r * .80, position.y, open)).xzy * iA.w;
          q.xz = mat2(c, s, -s, c) * q.xz;
          vP = iA.xyz + q;
          vP.xz += parted(iA.xz);
          vK = kind;
          vL = iB.w;
          gl_Position = aboard(iA.xz) ? vec4(0., 0., 2., 1.) : projectionMatrix * viewMatrix * vec4(vP, 1.);
        }
      `,q+`
        in vec3 vP;
        in float vK, vL;
        void main() {
          ${s7} vec3 N = normalize(cross(dFdx(vP), dFdy(vP)));
          if (dot(N, v) > 0.) N = -N;
          vec3 c = vK > 1.5 ? vec3(.72, .42, .03) : mix(vec3(.62, .60, .48), vec3(.86, .85, .82), vK);
          vec3 col = c * (uSunlight / PI * (.25 + .5 * abs(dot(N, uSun))) * vL
            + ambient(normalize(N + vec3(0., 1., 0.))));
          gl_FragColor = vec4(tone(hazed(col * .82, v, dist)), 1.);
        }
      `,{},{side:2}),v7=()=>o1(q+c7+`
        in vec2 top;
        in vec3 root;
        out vec3 vP;
        out vec2 vQ;
        out float vTone;
        void main() {
          float t = position.y;
          float tone = fract(dot(top, vec2(7.13, 3.71)));
          vec3 end = vec3(top.x, .0, top.y);
          end.xz += parted(top);
          // first straight up, then over to the leaf
          vec3 knee = mix(root, end, vec3(.30, .80, .30));
          vec3 at = mix(mix(root, knee, t), mix(knee, end, t), t);
          float bend = t * (1. - t) * 4.;
          at.xz += vec2(sin(uTime * .7 + tone * 30.), cos(uTime * .6 + tone * 50.)) * .05 * bend;
          vec3 along = normalize(mix(knee - root, end - knee, t) + vec3(0., 1e-4, 0.));
          vec3 side = normalize(cross(along, at - uEye));
          float dist = distance(at, uEye);
          float wide = max(mix(.0042, .0068, tone), dist * .0011);
          vP = at + side * position.x * wide;
          vQ = vec2(position.x, t);
          vTone = tone;
          gl_Position = dist < 11. ? projectionMatrix * viewMatrix * vec4(vP, 1.) : vec4(0., 0., 2., 1.);
        }
      `,q+`
        in vec3 vP;
        in vec2 vQ;
        in float vTone;
        void main() {
          ${s7} vec3 c = mix(vec3(.075, .082, .024), vec3(.120, .052, .026), ramp(.35, .8, vTone));
          c = mix(c, vec3(.105, .125, .034), vQ.y * .6);
          float round = 1. - .55 * vQ.x * vQ.x;
          vec3 col = c * round * (uSunInWater * .16 + ambient(vec3(0., 1., 0.)) * 1.6);
          gl_FragColor = vec4(tone(hazed(col, v, dist)), 1.);
        }
      `,{},{side:2}),y7=()=>o1(q+`
        in vec3 lean;
        in vec4 iA, iB;
        out vec3 vP;
        out vec3 vC;
        void main() {
          float t = position.y;
          float len = iA.w;
          float a = iB.y * 40.;
          float c = cos(a);
          float s = sin(a);
          mat2 r = mat2(c, s, -s, c);
          vec2 foot = r * position.xz * .55;
          vec2 bend = r * lean.xz * .7;
          bend += vec2(sin(uTime * .8 + iA.x * 2. - t * 2.), cos(uTime * .65 + iA.z * 2. - t * 2.)) * .16;
          vec3 cam = normalize(vec3(uEye.x - iA.x, 0., uEye.z - iA.z));
          float wide = max(.016 * (1. - .45 * t), distance(iA.xyz, uEye) * .0012 / len);
          vP = iA.xyz + vec3(foot.x + bend.x * t * t * len, t * len - .03, foot.y + bend.y * t * t * len)
            + vec3(cam.z, 0., -cam.x) * lean.y * wide * len;
          vC = vec3(iB.x, t, fract(iB.y * 9.));
          gl_Position = distance(iA.xyz, uEye) < 9. ? projectionMatrix * viewMatrix * vec4(vP, 1.) : vec4(0., 0., 2., 1.);
        }
      `,q+`
        in vec3 vP, vC;
        void main() {
          ${s7} vec3 c = mix(vec3(.040, .070, .018), vec3(.105, .110, .030), vC.x * .7 + vC.y * .3);
          vec3 col = c * (uSunInWater * .15 + ambient(vec3(0., 1., 0.)) * 1.4) * mix(.35, 1.15, vC.y) * mix(.7, 1.2, vC.z);
          gl_FragColor = vec4(tone(hazed(col, v, dist)), 1.);
        }
      `,{},{side:2}),b7=`
  vec3 stoneColour(vec3 p, vec3 N) {
    vec4 a = texture(uNoise, p.xz * .55 + p.y * .3);
    vec4 b = texture(uNoise, p.zy * 1.7 + p.x);
    vec3 c = mix(vec3(.105, .098, .092), vec3(.27, .255, .235), a.r * .6 + b.g * .4);
    c = mix(c, vec3(.17, .19, .10), ramp(.56, .66, a.g) * ramp(.2, .7, N.y) * .7);
    return c * (.7 + .5 * b.g) * mix(.38, 1. - .4 * uRain, ramp(.02, .16, p.y + (a.r - .5) * .1));
  }
`,x7=()=>o1(q+`
        in vec4 iA, iB;
        out vec3 vP;
        out float vL;
        void main() {
          float a = iB.y * 6.2832;
          float c = cos(a);
          float s = sin(a);
          vec3 q = position * iA.w * vec3(1., mix(.6, 1., iB.x), 1.);
          q.xz = mat2(c, s, -s, c) * q.xz;
          vP = iA.xyz + q;
          vL = iB.w;
          gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
        }
      `,q+r1+`
        uniform sampler2D uNoise;
        in vec3 vP;
        in float vL;
        ${b7} void main() {
          ${s7} vec3 N = normalize(cross(dFdx(vP), dFdy(vP)));
          if (dot(N, v) > 0.) N = -N;
          vec4 n = texture(uNoise, vP.xz * 1.3 + vP.y);
          N = normalize(N + (n.xyz - .5) * .5);
          vec3 col = stoneColour(vP, N) * (uSunlight / PI * max(dot(N, uSun), 0.) * vL * pastHero(vP) + ambient(N) * .85);
          col += uRain * skyAt(reflect(v, N), 4.) * (.02 + .2 * pow(clamp(1. + dot(v, N), 0., 1.), 4.));
          gl_FragColor = vec4(tone(hazed(col, v, dist)), 1.);
        }
      `),[S7,C7,w7,T7,E7,e9]=[0,1,2,3,4,5],t9=e=>Math.round(e*255);function n9(e,{reeds:t,starts:n,store:r,isBuilt:i=()=>!1,sparse:a}){let o=(t,n)=>Math.max(.12,1-e.cover(t+E_.x*14,n+E_.y*14)),s=(e,t)=>{let i=G(3.4,7,Math.hypot(e-r.x,t-r.z));for(let r of n){let n=Math.sin(r.yaw*H),a=Math.cos(r.yaw*H),o=n*(e-r.x)-a*(t-r.z),s=a*(e-r.x)+n*(t-r.z);o>-8&&o<30&&(i=Math.min(i,G(2.5,6,Math.abs(s)+Math.max(0,o-20)*.5)))}return i},c=(t,n,r)=>e.trail.offset(t,n)<r||i(t,n),l=[],u=(e,t,n,r,[i,a],o)=>{for(let s=0;s<n;s++)for(let c=0;c<n;c++){let l=e*n+c,u=t*n+s,d=e=>pg(l,u,e);o((l+d(i))*r,(u+d(a))*r,d)}};return{plant:function(n,r){let i=[[],[],[],[],[],[]];return[[0,0],[1,0],[0,1],[1,1],[.5,.5]].some(([t,i])=>e.height((n+t)*12,(r+i)*12)>-3.2)&&(function(n,r,i){let l=a?.62:.5;u(n,r,Math.round(12/l),l,[31,32],(n,r,a)=>{let l=e.height(n,r),u=a(33),d=a(34),f=a(35);if(l<.05&&l>-.62&&u<t(n,r)*.85*G(-.62,-.3,l)*s(n,r)){let t=(1.15+.55*d+.75*G(-.5,.5,e.noise(n/31+.2,r/31)))*(1+.15*l)-Math.min(0,l)*.4;i.push(n,Math.max(l,-.3),r,t,255,t9(f),255,0)}else if(l>-.04&&l<.75){if(u<.35+.6*G(-.4,.3,e.noise(n/23,r/23))){let e=.34+.42*d*(1-G(.3,.75,l)*.4);i.push(n,l,r,e,0,t9(f),t9(o(n,r)),0)}}else if(l>=.75&&u<.8-.58*e.cover(n,r)&&!c(n,r,.8)){let t=.22+.32*d*(.8+e.noise(n/27,r/27+.4));i.push(n,l,r,t,t9(.05),t9(.25+f*.6),t9(o(n,r)),0)}})}(n,r,i[S7]),function(t,n,r,i){u(t,n,30,.4,[41,42],(t,n,a)=>{let o=G(bg-60,bg+140,t)*G(.12,.42,e.noise(t/173,n/173)+.55*e.noise(t/57+.3,n/57+.3));if(o<=0)return;let s=G(.35,.62,e.shelter(t,n)),c=e.height(t,n),u=G(-.22,-.45,c)*G(-2.7,-2,c);if(a(43)>o*u*s*.92)return;let d=a(44),f=a(45);r.push(t,.008+.018*a(46),n,.1+.12*d),r.push(t9(f),t9(a(47)),t9(a(48)),255),f<.085&&!((e,t)=>l.some(n=>Math.hypot(n.x-e,n.z-t)<.02))(t+.1,n+.08)&&i.push(t+.1,.02,n+.08,.85+.5*d,t9(f),t9(a(49)),255,255)})}(n,r,i[C7],i[w7]),function(t,n,r){u(t,n,6,2,[51,52],(t,n,i)=>{let a=e.height(t,n),s=.34*G(-.25,.35,e.noise(t/75+.5,n/75));if(a<-.7||a>.6||i(53)>s)return;let c=i(54),l=.1+.55*c**4+.12*c;r.push(t,a+.02,n,l,t9(i(55)),t9(i(56)),0,t9(o(t,n)))})}(n,r,i[T7]),function(t,n,r){let i=a?16:22;u(t,n,i,12/i,[71,72],(t,n,i)=>{let a=e.height(t,n),s=G(-.6,.2,e.noise(t/13+.7,n/13))*(.1+.9*e.cover(t,n));if(a<.7||i(73)>s||c(t,n,.95))return;let l=e.noise(t/29,n/29+.4)+.5*i(74)>.3,u=(l?.27:.17)*(.75+.6*i(75));r.push(t,a,n,u,l?255:0,t9(i(76)),t9(Math.max(.3,o(t,n))),0)})}(n,r,i[E7]),function(t,n,r){let i=a?28:36;u(t,n,i,12/i,[81,82],(t,n,i)=>{let a=e.height(t,n),s=e.cover(t,n);if(a<.3||i(83)>G(.3,.7,a)*(.95-.7*s)||c(t,n,.62))return;let l=(.12+.16*i(84))*(.8+.4*e.noise(t/9,n/9));r.push(t,a,n,l,t9(.05),t9(i(85)),t9(o(t,n)),255)})}(n,r,i[e9])),i},weeds:function(t,n){let r=[];return u(t,n,14,12/14,[61,62],(t,n,i)=>{let a=e.height(t,n),o=.15+.75*G(-.3,.5,e.noise(t/19+.6,n/19));if(a<-.75&&a>-6&&i(63)<o){let e=Math.min(.2+.75*i(64)**2,-a-.3);r.push(t,a,n,e,t9(i(65)),t9(i(66)),255,0)}}),r},pick:(e,t)=>l.push({x:e,z:t})}}function r9(e,t,{reeds:n,starts:r,store:i,isBuilt:a}){let o=new li,s=n9(e,{reeds:n,starts:r,store:i,isBuilt:a,sparse:t.sparse}),c=[{shape:d7(),material:f7(t.blades),reach:t.blades,order:1.5},{shape:h7(),fine:h7(30),material:g7(t.pads),reach:t.pads,order:1.6},{shape:function(){let e=[],t=[],n=[];[[10,.115,.1,.3],[9,.1,.35,.29],[8,.078,.68,.26],[6,.05,1,.2]].forEach(([r,i,a,o],s)=>{for(let c=0;c<r;c++){let l=(c+s*.5)/r*6.283,u=Math.cos(l),d=Math.sin(l),f=e.length/3,p=(e,t)=>[u*Math.cos(a)*i*e-d*t*i*o,.012+s*.006+Math.sin(a)*i*e**1.4,d*Math.cos(a)*i*e+u*t*i*o];e.push(...p(.12,0),...p(.6,-1),...p(.6,1),...p(1,0)),t.push(.55,.85,.85,1),n.push(f,f+1,f+2,f+2,f+1,f+3)}});for(let r=0;r<12;r++){let i=r/12*6.283,a=e.length/3;e.push(0,.02,0,Math.cos(i)*.024,.058,Math.sin(i)*.024,Math.cos(i+.4)*.024,.058,Math.sin(i+.4)*.024),t.push(2,2.4,2.4),n.push(a,a+1,a+2)}return u7([[`position`,e,3],[`kind`,t,1]],n)}(),fine:function(){let e=[],t=[],n=[],r=fg(5),i=(r,i,a)=>{let o=e.length/3;for(let s=0;s<=r;s++)for(let c=-1;c<=1;c++)if(e.push(...i(s/r,c)),t.push(a(s/r)),s&&c<1){let e=o+s*3+c+1;n.push(e-3,e-2,e,e,e-2,e+1)}};for(let[e,t,n,a,o,s]of[[9,.118,.1,.45,.024,.008],[8,.108,.42,.72,.023,.012],[8,.09,.78,1.02,.019,.016],[6,.066,1.1,1.42,.014,.02]])for(let c=0;c<e;c++){let l=(c+e%3*.31)/e*6.283+.16*(r()-.5),u=Math.cos(l),d=Math.sin(l),f=t*(.94+.12*r());i(5,(e,t)=>{let r=n+(a-n)*e*.5,i=.008+Math.cos(r)*f*e,c=o*Math.sin(Math.PI*(.1+.9*e)**1.25)**.75,l=.3*c*t*t*(1-.4*e);return[u*(i-Math.sin(r)*l)-d*t*c,s+Math.sin(r)*f*e+Math.cos(r)*l,d*(i-Math.sin(r)*l)+u*t*c]},e=>.5+.5*e)}for(let[e,t,n]of[[16,.03,.042],[11,.017,.05]])for(let a=0;a<e;a++){let o=(a+.4*r())/e*6.283,s=Math.cos(o),c=Math.sin(o);i(2,(e,r)=>{let i=t*Math.sin(e*2.3)+.006,a=.0022*(1-.5*e);return[s*i-c*r*a,.018+n*e,c*i+s*r*a]},e=>2+.4*e)}return u7([[`position`,e,3],[`kind`,t,1]],n)}(),material:_7(),reach:t.pads,order:1.6},{shape:function(){let e=new fc(1,2).attributes.position,t=new Map,n=fg(9);for(let r=0;r<e.count;r++){let i=[e.getX(r),e.getY(r),e.getZ(r)].map(e=>e.toFixed(3)).join();t.has(i)||t.set(i,.8+.3*n());let a=t.get(i),o=e.getY(r);e.setXYZ(r,e.getX(r)*a,(o<-.2?o*.6:o)*a*.72,e.getZ(r)*a*.85)}return u7([[`position`,e.array,3]],Array.from({length:e.count},(e,t)=>t))}(),material:x7(),reach:90,order:.9},{shape:p7(5,1.6),fine:t.sparse?null:p7(),material:m7(t.undergrowth),reach:t.undergrowth,order:1.45},{shape:d7(5),material:f7(t.turf),reach:t.turf,order:1.5}].map(e=>({...e,group:new li})),l=v7(),u=y7(),d=new li;o.add(d),o.add(...c.map(e=>e.group));function f(e){if(!e.fine){let{iA:t,iB:n}=e.coarse.attributes;e.fine=tx(c[e.kind].fine,{iA:t,iB:n}),e.fine.boundingSphere=e.coarse.boundingSphere}return e.fine}let p=new E8({size:12,reach:Math.max(t.blades,t.pads),plant:(e,t)=>s.plant(e,t).map((n,r)=>n.length?function(e,t,n,r){let{shape:i,material:a,order:o,group:s}=c[e],l=ex(t),u=0;for(let e=1;e<l.a.length;e+=4)u=Math.max(u,l.a[e]);let d=tx(i,l);d.boundingSphere=new io(void 0,10+u);let f=new ms(d,a);return f.position.set((n+.5)*12,0,(r+.5)*12),f.updateMatrixWorld(),f.matrixAutoUpdate=!1,f.renderOrder=o,f.kind=e,f.coarse=d,s.add(f),f}(r,n,e,t):null).filter(Boolean),clear(e){for(let t of[...e,...e.depths?.children??[]])t.geometry.dispose(),t.fine?.dispose(),t.removeFromParent();e.depths?.removeFromParent()}});function m(e,t,n,r){let i=[];return p.within({x:t,z:n},r,a=>{for(let o of a){if(o.kind!==e)continue;let a=o.coarse.attributes.iA.array;for(let e=0;e<a.length;e+=4){let s=Math.hypot(a[e]-t,a[e+2]-n);s<r&&a[e+3]>0&&!i9(a[e],a[e+2])&&i.push({x:a[e],z:a[e+2],size:a[e+3],distance:s,mesh:o,index:e})}}}),i.sort((e,t)=>e.distance-t.distance)}return o.update=(t,n)=>{let r=p.update(t,n);return p.within(t,1/0,(n,r,i,a)=>{let o=r<13;for(let e of n)e.visible=r<c[e.kind].reach+9,e.geometry=o&&c[e.kind].fine?f(e):e.coarse;t.isSwimming&&o&&!n.depths&&(n.depths=function(t,n,r){let i=new li,a=[],o=[];for(let{coarse:n}of t.filter(({kind:e})=>e===C7||e===w7)){let t=n.attributes.iA.array;for(let n=0;n<t.length;n+=4){let r=e=>W((Math.floor(e/1.3)+.5)*1.3,e,.12),i=r(t[n]),s=r(t[n+2]);a.push(t[n],t[n+2]),o.push(i,e.height(i,s)-.03,s)}}let f=new ms(function(e,t){let n=[],r=[];for(let e=0;e<=10;e++)if(n.push(-1,e/10,0,1,e/10,0),e){let t=e*2;r.push(t-2,t-1,t,t,t-1,t+1)}let i=u7([[`position`,n,3]],r);return i.setAttribute(`top`,new _s(new Float32Array(e),2)),i.setAttribute(`root`,new _s(new Float32Array(t),3)),i.instanceCount=e.length/2,i}(a,o),l),p=new ms(tx(c[S7].shape,ex(s.weeds(n,r))),u);for(let e of[f,p])e.frustumCulled=!1,e.renderOrder=1.4,i.add(e);return d.add(i),i}(n,i,a))}),r},o.replant=()=>p.clearAll(),o.prepare=(e,t,n)=>{o.visible=!(e&&t),c[C7].group.visible=c[e9].group.visible=!e,d.visible=n},o.flowersNear=(e,t,n)=>m(w7,e,t,n),o.padsNear=(e,t,n)=>m(C7,e,t,n),o.pick=({x:e,z:t,mesh:n,index:r})=>{let{iA:i}=n.coarse.attributes;i.array[r+3]=0,i.needsUpdate=!0,s.pick(e,t)},o}function i9(e,t){let n=K.uHull.value;if(!n.z&&!n.w)return!1;let r=e-n.x,i=t-n.y;return Math.abs(r*n.z-i*n.w)<2.7&&Math.abs(r*n.w+i*n.z)<1}var a9=`
          float hair = min(1., vG.x * 2.);
          float strand = texture(uNoise, vL * vec2(2.1, vG.y * 1.6) + .4).g;
          strand = mix(strand, texture(uNoise, vL * vec2(5.3, vG.y * 5.7)).g, .6);
          N = normalize(N + (vec3(a.g, strand, a.g) - .5) * .55 * hair);
          c *= mix(1., .55 + .90 * strand, hair);
`,o9=`
          vec2 tile = vL.yx * vG.y; // toward the head, around the body
          vec2 fine = fwidth(tile);
          vec3 px = dFdx(vRay);
          vec3 py = dFdy(vRay);
          vec2 tx = dFdx(tile);
          vec2 ty = dFdy(tile);
          float turned = tx.x * ty.y - ty.x * tx.y < 0. ? -1. : 1.;
          vec3 toHead = normalize(px * ty.y - py * tx.y + 1e-9) * turned;
          vec3 toSide = normalize(py * tx.x - px * ty.x + 1e-9) * turned;
          float through = 0.;
          if (vG.x > 4.6) {
            float across = abs(vL.x);
            float barb = texture(uNoise, vec2((vL.y - across * .1) * vG.y * 9., vL.x * .06 + vG.y)).g;
            float isThin = step(5.9, vG.x);
            float look = (.84 + .32 * barb) * mix(.74, 1., ramp(.0, .45, across)) * mix(1., 1.3, ramp(.09, .04, across));
            c = vC * mix(1., look, vG.x - 5. - isThin);
            through = .4 * isThin;
          } else if (vG.x > 3.5) {
            // no two feathers lie quite alike
            vec4 stir = texture(uNoise, tile * .11);
            tile += (stir.rg - .5) * vec2(.9, .7);
            // the row whose tips end here, and where it leaves a gap, the row under it
            float row = floor(tile.x);
            float y = tile.y + .5 * mod(row, 2.);
            vec2 f = vec2(tile.x - row, fract(y) - .5);
            float rim = length(vec2(1. - f.x, f.y * 1.9));
            float shade = 1.;
            if (rim > 1.) {
              shade = mix(.70, 1., ramp(1., 1.35, rim));
              row -= 1.;
              y = tile.y + .5 * mod(row, 2.);
              f = vec2(tile.x - row, fract(y) - .5);
              rim = abs(f.y) * 1.9;
            }
            float own = textureLod(uNoise, vec2(row, floor(y)) * .137 + .05, 0.).r;
            float barb = texture(uNoise, vec2(tile.x * .22 + own, f.y * 1.1 + own * 3.)).g;
            float seen = ramp(.75, .3, max(fine.x, fine.y)) * (vG.x - 3.5);
            c = vC * mix(1., shade * (.68 + .4 * own + .3 * barb) * mix(.94, 1.1, ramp(.5, .95, rim)), seen);
            N = normalize(N + (toSide * f.y * .6 - toHead * max(0., 1. - f.x) * .32) * seen * (dot(N, vN) < 0. ? -1. : 1.));
          }
`,s9=({fur:e=!1,feathers:t=!1,lit:n=1,gloss:r=1,joints:i=null}={})=>o1(q+`
        in vec3 tint, grain;
        in vec2 place;
        out vec3 vRay, vN, vC, vG;
        out vec2 vL;
        ${i?`in float limb;
${i.code}`:``}
        void main() {
          vec3 p = position;
          vec3 n = normal;
          ${i?`bend(p, n);`:``}
          vec4 seen = modelViewMatrix * vec4(p, 1.);
          vRay = seen.xyz * mat3(viewMatrix); // from the eye: kilometres from the middle of the lake it is still exact
          vN = mat3(modelMatrix) * n;
          vC = tint;
          vG = grain;
          vL = place;
          gl_Position = projectionMatrix * seen;
        }
      `,q+r1+`
        uniform sampler2D uNoise;
        uniform float uLit, uGloss;
        in vec3 vRay, vN, vC, vG;
        in vec2 vL;
        void main() {
          vec3 P = cameraPosition + vRay;
          if (uMirror > .5 && P.y < 0.) discard;
          float dist = length(vRay);
          vec3 v = vRay / dist;
          vec3 N = normalize(vN);
          if (dot(N, v) > 0.) N = -N;
          vec4 a = texture(uNoise, vL * vec2(.9, vG.y));
          vec4 b = texture(uNoise, vL * .37 + .2);
          float rough = vG.x > 1.5 ? .3 : max(vG.x, 0.);
          vec3 c = vC * mix(1., .35 + .9 * a.g + .4 * a.r, rough) * mix(1., .6 + .8 * b.r, rough);
          float wrap = 0.;
          vec3 bounced = vec3(0.);
          if (vG.x > 1.5 && vG.x < 2.5) {
            // birch bark, with the same light as leaf() gives to the trunks of the forest
            wrap = .28;
            bounced = vec3(.125, .135, .045) * max(-dot(N, uSun), 0.);
            float dash = ramp(.60, .72, texture(uNoise, vL.yx * vec2(.42, 2.3)).g) * .75;
            c *= mix(1., .18, min(1., dash + ramp(.60, .66, texture(uNoise, vL.yx * vec2(.5, .9)).r)));
          }
          if (vG.x > 2.5 && vG.x < 3.5) {
            // scales in rows, each row between those of the last one
            vec2 at = vL.yx * vec2(33., 4.4);
            at.y += .5 * mod(floor(at.x), 2.);
            vec2 f = abs(fract(at) - .5);
            float scale = ramp(.52, .30, max(f.x, f.y));
            c = vC * mix(mix(.42, 1.25, scale), .95, ramp(.35, .9, fwidth(at.x))) * (.8 + .4 * a.g);
          }
          float seam = vL.y * 7.;
          if (rough > .6) c *= mix(.35, 1., ramp(.0, .10, abs(fract(seam) - .5) * 2.));
          ${e?a9:``}${t?o9:``}
          vec3 H = normalize(uSun - v);
          float lit = uLit * pastHero(P);
          float d = max(mix(dot(N, uSun), 1., wrap), 0.);
          float gloss = uGloss * pow(max(dot(N, H), 0.), 40.) * .10
            * mix(1., 1.9 * a.g * a.g + .15, min(1., rough * 1.6));
          vec3 light = uSunlight / PI * (d + bounced) * lit * vG.z + ambient(N) * mix(.55, 1., vG.z)
            + firelight(P, N);
          ${t?`light += uSunlight / PI * max(-dot(N, uSun), 0.) * through * uLit;`:``}
          vec3 shine = uSunlight * gloss * lit * vG.z;
          ${e?`light *= 1. + 1.6 * pow(1. - abs(dot(N, v)), 3.) * hair;`:``}
          if (uRain > 0.) {
            c *= 1. - .3 * uRain;
            ${e?``:`shine += uRain * skyAt(reflect(v, N), 4.) * (.02 + .16 * pow(clamp(1. + dot(v, N), 0., 1.), 4.)) * vG.z * vG.z;`}
          }
          if (vG.x < 0.) {
            // an eye: the sky and the sun in it
            float edge = pow(clamp(1. + dot(v, N), 0., 1.), 4.);
            shine = skyAt(reflect(v, N), 4.) * ramp(-.2, .3, reflect(v, N).y) * (.025 + .14 * edge) + uSunlight * uLit * ramp(.992, .998, dot(N, H)) * 1.4;
          }
          gl_FragColor = vec4(tone(hazed(c * light + shine, v, dist)), 1.);
        }
      `,{uLit:{value:n},uGloss:{value:r},...i?.uniforms},{side:2});function c9(e,t,n){let r=new po;return r.setAttribute(`position`,new wa(new Float32Array(e),3)),r.setAttribute(`uv`,new wa(new Float32Array(t),2)),r.setIndex(n),r.computeVertexNormals(),r}var l9=[.55,3,1,.5],u9=[2,.3,1,1],d9=[3,.5,1,5],f9=(e,t=.8)=>[3.5+t,e/9,1,1],p9=(e,t,n)=>[(n?6:5)+t,e,1,1],m9=class{positions=[];normals=[];tints=[];grains=[];places=[];limbs=[];index=[];planks=0;limb=0;add(e,t,n,r=[.8,.12,1],i=1){let a=n?e.clone().applyMatrix4(n):e,{position:o,normal:s,uv:c}=a.attributes,l=this.positions.length/3;for(let e=0;e<o.count;e++){let n=[o.getX(e),o.getY(e),o.getZ(e)];this.positions.push(...n),this.normals.push(s.getX(e),s.getY(e),s.getZ(e)),this.tints.push(...typeof t==`function`?t(...n):t),this.grains.push(r[0],r[1],r[2]),this.places.push(c.getY(e)*i,c.getX(e)*(r[3]??.14)),this.limbs.push(this.limb)}for(let e of a.index?.array??Array(o.count).keys())this.index.push(l+e);return this}rod(e,t,n,r,i,a=[.5,.1,1,.02]){let o=new z(...e),s=new z(...t),c=s.clone().sub(o),l=c.length(),u=new pn().setFromUnitVectors(new z(0,1,0),c.normalize()),d=o.add(s).multiplyScalar(.5);return this.add(new uc(r,n,l,7,1),i,new cr().compose(d,u,new z(1,1,1)),a,l)}plank(e,t,n,r,i,{grain:a=l9,isUpright:o=!1}={}){let s=new z(...e),c=new z(...t),l=c.clone().sub(s),u=l.length();l.normalize();let d=new z().crossVectors(l,new z(0,1,0));d.lengthSq()<1e-6&&d.set(1,0,0),d.normalize();let f=new z().crossVectors(d,l),p=new cr().makeBasis(...o?[f,l,d.negate()]:[d,l,f.negate()]).setPosition(s.add(c).multiplyScalar(.5)),m=new cc(n,u,r),{uv:h}=m.attributes,g=this.planks++*.73;for(let e=0;e<h.count;e++)h.setXY(e,h.getX(e)+g,h.getY(e)+g);return this.add(m,i,p,a,u*.14)}mesh(e){let t=new po;for(let[n,r,i]of[[`position`,this.positions,3],[`normal`,this.normals,3],[`tint`,this.tints,3],[`grain`,this.grains,3],[`place`,this.places,2],...e?.joints?[[`limb`,this.limbs,1]]:[]])t.setAttribute(n,new wa(new Float32Array(r),i));t.setIndex(this.index),t.computeBoundingSphere();let n=new ms(t,s9(e));return n.renderOrder=.8,n}};function h9(e,t,n=[0,1,0]){let r=new z(...t).normalize(),i=new z().crossVectors(r,new z(...n)).normalize(),a=new z().crossVectors(i,r);return new cr().makeBasis(i,a,r.negate()).setPosition(...e)}function g9(e,t,n,r){let i=new z(...n).normalize(),a=new z().crossVectors(i,new z(...t)).normalize().multiplyScalar(-r),o=new z().crossVectors(a,i).multiplyScalar(-r);return new cr().makeBasis(o,a,i).setPosition(...e)}var Y=(e,t,n,r=0,i=0,a=0,o=1)=>new cr().compose(new z(e,t,n),new pn().setFromEuler(new vr(r,i,a)),typeof o==`number`?new z(o,o,o):new z(...o));function _9(e,t,n,r,i=24,a=4,o=null){let s=(t.length-1)*a,c=t[0].length>5,l=r[0]>3.5&&r[0]<4.6,u=[],d=[],f=[],p=0,m=null;for(let e=0;e<=s;e++){let[n,r,o,s,f,h=0]=y9(t,e/a),g=l?2*Math.PI*Math.max(.004,(2*o+s+f)/4)/9:1;p+=m?Math.hypot(n-m.z,r-m.y)/g:0,m={z:n,y:r};let[_,v]=[Math.sin(h),Math.cos(h)];for(let e=0;e<=i;e++){let t=(e/i*2+1)*Math.PI,a=Math.cos(t),m=a*Math.max(.002,a>0?s:f);u.push(Math.sin(t)*Math.max(.002,o),r+m*v,n+m*_),d.push(c||l?p:n,e/i*9)}}let h=i+1;for(let e=0;e<s;e++)for(let t=0;t<i;t++){let n=e*h+t;f.push(n,n+1,n+h,n+1,n+h+1,n+h)}e.add(c9(u,d,f),n,o,r)}function v9(e,t,n,r,i=8,a=4){let o=(t.length-1)*a,s=[],c=[],l=[],u=e=>y9(t,U(e,0,o)/a),d=new z,f=0;for(let e=0;e<=o;e++){let[t,n,r,a]=u(e),[l,p]=[u(e-1),u(e+1)],m=new z(...[0,1,2].map(e=>p[e]-l[e])).normalize();e||d.set(+(Math.abs(m.x)<.8),0,Math.abs(m.x)<.8?0:1),d.addScaledVector(m,-d.dot(m)).normalize();let h=new z().crossVectors(m,d);f+=e?Math.hypot(t-l[0],n-l[1],r-l[2]):0;for(let[l,u]of e===o?[[1,0],[0,a]]:[[1,0]])for(let e=0;e<=i;e++){let o=e/i*2*Math.PI,[p,g]=[Math.cos(o)*a*l,Math.sin(o)*a*l];s.push(t+d.x*p+h.x*g+m.x*u,n+d.y*p+h.y*g+m.y*u,r+d.z*p+h.z*g+m.z*u),c.push(f+u,e/i)}}let p=i+1;for(let e=0;e<=o;e++)for(let t=0;t<i;t++){let n=e*p+t;l.push(n,n+p,n+1),e<o&&l.push(n+1,n+p,n+p+1)}e.add(c9(s,c,l),n,null,r)}function y9(e,t){let n=Math.min(e.length-2,Math.floor(t)),r=t-n;return e[0].map((t,i)=>{let[a,o,s,c]=[-1,0,1,2].map(t=>(t=>e[Math.min(e.length-1,Math.max(0,n+t))])(t)[i]);return .5*(2*o+(s-a)*r+(2*a-5*o+4*s-c)*r*r+(3*o-a-3*s+c)*r**3)})}var b9=[.225,.168,.107],x9=[.45,.1,1,.12],S9={handle:.64,blade:-1.46},C9=[.705,.475,1],w9={long:.56,wide:.145,thick:.02};function T9(){let e=new m9,{handle:t,blade:n}=S9,r=n+w9.long*.92;e.rod([0,r,0],[0,t-.13,0],.017,.0215,b9,x9),e.rod([0,t-.13,0],[0,t,0],.0155,.0165,[.3,.225,.145],x9),e.rod([0,-.05,0],[0,.05,0],.0245,.0245,[.07,.05,.035],[.6,.4,1,.2]);let i=new cc(w9.wide,w9.long,w9.thick,6,12,1),{position:a}=i.attributes;for(let e=0;e<a.count;e++){let[t,n,r]=[a.getX(e),a.getY(e),a.getZ(e)],i=n/w9.long+.5,o=1-.74*G(.45,1,i)-.12*G(.12,0,i),s=1-.55*Math.min(1,Math.abs(t)/(w9.wide/2));a.setXYZ(e,t*o,n,r*s*(.8+.8*G(.6,1,i)))}i.computeVertexNormals(),e.add(i,b9,Y(0,n+w9.long/2,0),x9,.4);let o=e.mesh();return o.frustumCulled=!1,o}function E9(e,[t,n,r]){let i=[.05,.052,.055];e.rod([t,n-.09,r],[t,n-.02,r],.011,.011,i,[.3,.4,1,.3]);for(let a of[-1,1])e.rod([t,n-.025,r],[t,n+.012,r+a*.032],.008,.008,i,[.3,.4,1,.3]),e.rod([t,n+.01,r+a*.032],[t,n+.05,r+a*.028],.008,.006,i,[.3,.4,1,.3])}var eS=4.4,tS=e=>-2.4+eS*e,nS=e=>.76*(1-(1-e)**2.7)**.85*(1-.13*e*e)+.004,rS=e=>.4+.3*(1-e)**2.3+.04*e*e,iS=e=>-.12+.42*(1-e)**4.5;function aS(e,{inset:t,lowest:n,colour:r,light:i}){let a=[],o=[],s=[];for(let e=0;e<=26;e++){let r=e/26,i=tS(r),s=iS(r)+t;for(let e=-9;e<=9;e++){let c=Math.abs(e)/9,l=Math.max(.002,nS(r)-t),u=s+(rS(r)-s)*c**1.75;a.push(Math.sign(e)*l*c**.62,Math.max(u,n),i+t*(r<.5?1:-1)),o.push(c*.85+(e<0?2:0),i*.5)}}for(let e=0;e<26;e++)for(let t=0;t<18;t++){let n=e*19+t;s.push(n,n+1,n+19,n+1,n+19+1,n+19)}e.add(c9(a,o,s),r,null,[.75,.5,i,1])}function oS(e,{y:t,from:n,to:r,inset:i,colour:a,grain:o,thick:s=.03}){let c=[],l=[],u=[];for(let e of[t,t-s])for(let a=0;a<=14;a++){let o=n+(r-n)*a/14,s=(o+2.4)/eS,u=U((t-iS(s))/(rS(s)-iS(s)),0,1)**(1/1.75),d=Math.max(0,nS(s)*u**.62-i);c.push(-d,e,o,d,e,o),l.push(-d,o,d,o)}for(let e of[0,30])for(let t=0;t<14;t++){let n=e+t*2;u.push(n,n+2,n+1,n+1,n+2,n+3)}u.push(0,1,30,1,31,30),u.push(28,58,29,29,58,59);let d=c9(c,l,u).toNonIndexed();d.computeVertexNormals(),e.add(d,a,null,o)}var sS={transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205},cS=q+`
    in float id;
    uniform vec3 uFoot;
    uniform float uPot; // metres from the ground to what boils in it
    uniform float uFlared; // when somebody treated it
    out vec2 vQ;
    out vec4 vK; // 1 for a flame, 2 for steam; age 0..1 of a puff, its number, how the fire flares
    out vec3 vP;
    void main() {
      float flare = ramp(0., .12, uTime - uFlared) * ramp(2.4, .3, uTime - uFlared);
      vec3 toRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
      vQ = position.xy;
      if (id < ${7 .toFixed(1)}) {
        // a sheet that stands upright and faces the eye
        float turn = id * 2.4;
        float away = id < .5 ? 0. : .055 + .02 * id;
        float tall = (id < .5 ? .62 : .34 + .05 * mod(id, 4.)) * (1. + .55 * flare);
        float wide = (id < .5 ? .27 : .17) * (1. + .25 * flare);
        vec3 side = normalize(vec3(toRight.x, 0., toRight.z));
        vP = uFoot + vec3(cos(turn) * away, .07, sin(turn) * away) + side * position.x * wide
          + vec3(0., (position.y * .5 + .5) * tall, 0.);
        vK = vec4(1., 0., id, flare);
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
        return;
      }
      vec3 toUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
      float n = id - ${7 .toFixed(1)};
      if (n >= ${30 .toFixed(1)}) {
        float t = fract(uTime / 2.6 + n * .311);
        float r = .05 + .13 * t;
        vP = uFoot + vec3(cos(n * 2.4) * .09 + .10 * t * t, uPot + .03 + t * .42, sin(n * 2.4) * .09)
          + (toRight * position.x + toUp * position.y) * r;
        vK = vec4(2., t, n, 0.);
      } else {
        float t = fract(uTime / 15. + n / ${30 .toFixed(1)});
        float r = .16 + 1.75 * t;
        vP = uFoot + vec3(sin(n * 4. + uTime) * (.12 + .5 * t) + t * t * 3.2, .9 + t * 11.5,
          cos(n * 7. + uTime * .8) * (.1 + .5 * t) + t * t * 1.2) + (toRight * position.x + toUp * position.y) * r;
        vK = vec4(0., t, n, 0.);
      }
      gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
    }
  `,lS=q+`
    uniform sampler2D uNoise;
    in vec2 vQ;
    in vec4 vK;
    in vec3 vP;
    void main() {
      if (abs(vK.x - 1.) < .5) {
        float y = vQ.y * .5 + .5;
        float seed = vK.z * .37;
        // the higher, the more the draught pulls it about
        float sway = (texture(uNoise, vec2(seed, y * .22 - uTime * .55)).r - .5) * 1.5 * y
          + (texture(uNoise, vec2(seed + .5, y * .7 - uTime * 1.3)).g - .5) * .7 * y;
        float x = vQ.x + sway;
        float wide = .78 * pow(max(1. - y, 0.), .75) * ramp(-.12, .16, y);
        float torn = texture(uNoise, vec2(x * .22 + seed, y * .32 - uTime * .9)).g;
        float heat = (wide - abs(x)) / max(wide, .05) + (torn - .62) * 1.7 * (.25 + y);
        float body = ramp(0., .55, heat) * ramp(1., .72, y) * ramp(1., .8, abs(vQ.x));
        if (body < .01) discard;
        vec3 c = mix(vec3(1.5, .20, .012), vec3(3.4, 1.25, .16), ramp(.15, .95, heat - y * .35));
        c = mix(c, vec3(4.2, 2.3, .62), ramp(.75, 1.25, heat) * (1. - y) * .8);
        gl_FragColor = vec4(tone(c * (.8 + .5 * vK.w)) * body * .92, body * .62);
        return;
      }
      float r = length(vQ);
      float n = texture(uNoise, vQ * .16 + vK.z * .37 + vec2(0., -vK.y * .35)).r;
      float e = ramp(1., .15, r + (n - .5) * .9) * ramp(1., .8, r);
      vec3 v = normalize(vP - cameraPosition);
      float a = e * .30 * ramp(0., .06, vK.y) * (1. - vK.y) * (.5 + n);
      if (vK.x > 1.5) a = e * .34 * ramp(0., .2, vK.y) * ramp(1., .3, vK.y) * n;
      vec3 c = vec3(vK.x > 1.5 ? .62 : .34) * (uSunlight / PI * (.30 + .9 * pow(max(dot(v, uSun), 0.), 6.)) + ambient(vec3(0., 1., 0.)) * (1. + uRain));
      gl_FragColor = vec4(tone(c) * a, a);
    }
  `;function uS({x:e,y:t,z:n},r){let i=new ru;i.setAttribute(`position`,new wa(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),i.setIndex([0,1,2,2,1,3]),i.setAttribute(`id`,new _s(new Float32Array(Array.from({length:46},(e,t)=>t)),1)),i.instanceCount=46;let a={value:-99},o=new ms(i,o1(cS,lS,{uFlared:a,uFoot:{value:[e,t,n]},uPot:{value:r}},sS));return o.frustumCulled=!1,o.renderOrder=20,o.flare=()=>a.value=K.uTime.value,o}var dS=q+`
    out vec3 vP;
    out vec2 vQ;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.);
      vP = w.xyz;
      vQ = position.xz;
      gl_Position = projectionMatrix * viewMatrix * w;
    }
  `,fS=q+`
    uniform sampler2D uNoise;
    in vec3 vP;
    in vec2 vQ;
    void main() {
      float r = length(vQ);
      vec4 a = texture(uNoise, vP.xz / .83);
      vec4 b = texture(uNoise, vP.zx / .27);
      float blot = texture(uNoise, vP.xz / 3.1).r;
      float bare = ramp(${1.5.toFixed(2)}, .75, r + (blot - .5) * .9 + (a.g - .5) * .35);
      vec3 earth = mix(vec3(.115, .082, .052), vec3(.215, .165, .115), a.r * .6 + b.g * .5) * (.55 + .6 * b.g);
      // ash and charcoal in the ring
      vec3 ash = mix(vec3(.022, .020, .018), vec3(.26, .245, .23), ramp(.45, .75, a.g * .6 + b.r * .4));
      vec3 c = mix(earth, ash, ramp(.62, .40, r + (a.r - .5) * .25));
      float lit = .35 + .65 * ramp(.35, .7, r);
      vec3 col = c * (uSunlight / PI * uSun.y * 1.6 * lit + ambient(vec3(0., 1., 0.)));
      float pulse = .7 + .5 * texture(uNoise, vec2(uTime * .05, vQ.x * .3)).r;
      float glow = ramp(.44, .14, r) * ramp(.42, .66, b.g * .55 + a.b * .45) * pulse;
      col += vec3(2.6, .42, .03) * glow;
      gl_FragColor = vec4(tone(col) * bare, bare);
    }
  `;function pS({x:e,y:t,z:n}){let r=new ms(new mc(3,3).rotateX(-Math.PI/2),o1(dS,fS,{},{...sS,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-12}));return r.position.set(e,t+.02,n),r.renderOrder=3.4,r}var mS=[.2,.155,.11],hS=[.03,.03,.032];function gS(e,t,n,r,i,a=1){let o=fg(t*7|0),s=4.3*a,c=2.55*a,l=new cr().makeRotationY(i).setPosition(t,n-.1,r),u=[],d=[],f=[];for(let e=0;e<=7;e++)for(let t=0;t<=40;t++){let n=.15+t/40*5.9832,r=e/7,i=1+.018*Math.sin(t*2.5)+.02*(o()-.5),a=(c*(1-r)+.2*r)*i;u.push(Math.sin(n)*a,s*.9*r,Math.cos(n)*a),d.push(t/40*9,r*3)}for(let e=0;e<7;e++)for(let t=0;t<40;t++){let n=e*41+t;f.push(n,n+1,n+40+1,n+1,n+40+2,n+40+1)}e.add(c9(u,d,f),[.4,.335,.25],l,[.62,.35,1,.16]);let p=e=>new z(...e).applyMatrix4(l).toArray();for(let t=0;t<14;t++){let n=t/14*6.283+o()*.2,[r,i]=[Math.sin(n),Math.cos(n)];e.rod(p([r*c,0,i*c]),p([-r*.34,s*(1.08+.06*o()),-i*.34]),.045,.028,[.17,.13,.095])}}function _S(e){let t=Array.from({length:9},()=>({way:new z(e()-.5,e()-.5,e()-.5).normalize(),at:.34+.1*e()})),n=new fc(1,4),{position:r,normal:i}=n.attributes,a=new z,o=new z;for(let e=0;e<r.count;e++){a.fromBufferAttribute(r,e).normalize();let n=1e-4;o.set(0,0,0);let s=.5;for(let{way:e,at:n}of t){let t=e.dot(a);t>.05&&(s=Math.min(s,n/t))}for(let{way:e,at:r}of t){let t=r-e.dot(a)*s,i=Math.exp(-t*70);o.addScaledVector(e,i),n+=i}o.divideScalar(n).addScaledVector(a,.25).normalize(),r.setXYZ(e,a.x*s,a.y*s,a.z*s),i.setXYZ(e,o.x,o.y,o.z)}return n}function vS(e,{x:t,y:n,z:r},i){let a=fg(4);for(let i=0;i<11;i++){let o=i*.571+.12*a(),s=.24+.1*a(),c=.7+.5*a(),l=[.15,.138,.122].map(e=>e*c),u=.56+.05*a(),[d,f]=[Math.cos(o),Math.sin(o)];e.add(_S(a),(e,i,a)=>{let o=G(.1,-.4,((e-t)*d+(a-r)*f-u)/s)*G(-.35,.1,(i-n)/s+.1);return l.map(e=>e*(1-.8*o))},Y(t+d*u,n+s*.2,r+f*u,0,a()*6,0,[s*1.25,s*.86,s]),[.75,1.9,1,2.4])}for(let i=0;i<7;i++){let o=i*.9+.2*a(),s=.2+.1*a(),c=[.1,.07,.048],[l,u]=[Math.cos(o)*.44,Math.sin(o)*.44],[d,f]=[Math.cos(o+2.7)*.07,Math.sin(o+2.7)*.07];e.rod([t+l,n+.05,r+u],[t+d,n+s,r+f],.036+.014*a(),.03,(e,n,i)=>c.map(n=>n*(Math.hypot(e-t,i-r)>.3?1.4:.22)),[.8,.7,1,.5])}for(let i of[-1,1])for(let a of[-.28,.28])e.rod([t+i*.95,n-.1,r+a],[t+i*.85,n+1.35,r],.035,.025,mS);e.rod([t-1.05,n+1.28,r],[t+1.05,n+1.28,r],.03,.026,mS),yS(e,i,n+1.28)}function yS(e,{x:t,y:n,z:r,radius:i},a){let o=new pc([[1e-4,-.17],[.11,-.165],[.18,-.12],[.215,-.04],[.222,.04],[.236,.05],[.236,.056],[.216,.052],[i,0],[i-.01,-.05]].map(([e,t])=>new R(e,t)),26);e.add(o,hS,Y(t,n,r),[.35,.5,1,.6],.5);let s=[.055,.052,.05];v9(e,[[t-.225,n+.035,r,.0055],[t-.215,n+.14,r,.0055],[t-.12,n+.265,r,.0055],[t,n+.31,r,.0055],[t+.12,n+.265,r,.0055],[t+.215,n+.14,r,.0055],[t+.225,n+.035,r,.0055]],s,[.2,.5,1,1],6),e.rod([t,n+.3,r],[t,a,r],.006,.006,s)}function bS(e,{x:t,y:n,z:r,turn:i}){let[a,o]=[Math.cos(i),Math.sin(i)];e.rod([t-a,n+.16,r-o],[t+a,n+.18,r+o],.17,.15,[.15,.115,.085])}function xS({tents:e,fire:t,logs:n,pot:r}){let i=new m9;for(let{x:t,y:n,z:r,turn:a,size:o}of e)gS(i,t,n,r,a,o);vS(i,t,r);for(let e of n)bS(i,e);let a=new li,o=uS(t,r.y-t.y);return a.add(i.mesh(),pS(t),o),a.flare=o.flare,a}var SS=[[.03,.16,.52],[.75,.74,.7],[.62,.42,.03],[.05,.3,.09],[.52,.04,.04]];function CS(e,{x:t,z:n}){let r=new m9,i=fg(12),a=e.height(t,n);for(let e=0;e<90;e++){let o=(e/90)**.8,s=1.25*(1-o)**.8,c=e*2.4+i(),l=.3*(1-.5*o)*(.7+.5*i()),u=[.2+.07*i(),.19+.06*i(),.18+.05*i()],d=Y(t+Math.cos(c)*s,a+o*1.25,n+Math.sin(c)*s,i()*6,i()*6,0,[l*1.1,l*.55,l*.85]);r.add(new fc(1,1),u,d,[.55,.35,1,.3])}for(let e=0;e<6;e++){let[o,s]=[Math.cos(e*1.05),Math.sin(e*1.05)],c=[t+o*.22,a+.9,n+s*.22],l=[t+o*.55,a+2.6+.7*i(),n+s*.55];r.rod(c,l,.028,.014,[.19,.15,.11]);for(let t=0;t<7;t++){let n=.45+.52*i(),a=c.map((e,t)=>e+(l[t]-e)*n);r.add(wS(a,t,i),SS[(e+t)%5],null,[.1,.3,1,.1])}}return r.mesh()}function wS([e,t,n],r,i){let a=.35+.35*i(),o=.75+.3*i(),s=.35*(i()-.5),c=[],l=[],u=[];for(let i=0;i<=5;i++){let d=i/5,f=e+o*a*d,p=t-a*.45*d*d+.03*Math.sin(d*7+r),m=n+s*a*d;c.push(f,p,m+.03*Math.sin(d*6+r*2)),c.push(f,p-.07,m+.03*Math.sin(d*6+r*2+.5)),l.push(0,d,1,d),i&&u.push(i*2-2,i*2-1,i*2,i*2,i*2-1,i*2+1)}return c9(c,l,u)}var TS=2,ES=.004,eC=7,tC=class{constructor({sections:e,matrix:t=new cr,sides:n=16,steps:r=3,limb:i=0,isApart:a=!1,lay:o=1}){Object.assign(this,{sections:e,matrix:t,sides:n,steps:r,limb:i,isApart:a,lay:o}),this.home=t.clone().invert().elements,this.count=(e.length-1)*TS+1,this.rings=new Float64Array(this.count*eC),this.low=[1/0,1/0,1/0],this.high=[-1/0,-1/0,-1/0];for(let t=0;t<this.count;t++){let[n,r,i,a,o,s=0]=y9(e,t/TS),c=[i,a,o].map(e=>Math.max(.002,e));this.rings.set([r,n,...c,Math.sin(s),Math.cos(s)],t*eC);let l=Math.max(c[1],c[2]);[0,r,n].forEach((e,t)=>{this.low[t]=Math.min(this.low[t],e-(t?l:c[0])),this.high[t]=Math.max(this.high[t],e+(t?l:c[0]))})}}distance(e,t,n,r){let{home:i,low:a,high:o,rings:s,count:c}=this,l=i[0]*e+i[4]*t+i[8]*n+i[12];if(l<a[0]-r||l>o[0]+r)return 1/0;let u=i[1]*e+i[5]*t+i[9]*n+i[13],d=i[2]*e+i[6]*t+i[10]*n+i[14];if(u<a[1]-r||u>o[1]+r||d<a[2]-r||d>o[2]+r)return 1/0;let f=1/0,p=0;for(let e=0;e<c;e++){let t=e*eC,n=(u-s[t])*s[t+5]-(d-s[t+1])*s[t+6],r=1/0;e&&p>=0&&n<0?r=nC(l,u,d,s,t-eC,p/(p-n)):!e&&n<0?r=Math.hypot(Math.max(0,nC(l,u,d,s,0,0)),n):e===c-1&&n>=0&&(r=Math.hypot(Math.max(0,nC(l,u,d,s,t-eC,1)),n)),r<f&&(f=r,this.nearest=Math.max(0,e-1)),p=n}return f}get way(){let e=this.nearest*eC;return new z(0,this.rings[e+5],-this.rings[e+6]).transformDirection(this.matrix).multiplyScalar(this.lay)}};function nC(e,t,n,r,i,a){let o=e=>r[i+e]+(r[i+e+eC]-r[i+e])*a,s=(t-o(0))*o(6)+(n-o(1))*o(5),c=o(2),l=o(s>0?3:4),u=Math.sqrt((e/c)**2+(s/l)**2);return u<.001?-Math.min(c,l):Math.sqrt(e*e+s*s)*(1-1/u)}function rC(e,t,n){let r=Math.abs(e-t),i=r<n?1-r/n:0;return Math.min(e,t)-i*i*n/4}function iC(e,t){let n=e.map(e=>new tC(e)),r=n.filter(({isApart:e})=>!e),i=[],a=[];for(let[e,o]of n.entries()){let n=o.isApart?[o]:r,s=aC(n,t),c=aC([o],t),{sides:l,steps:u,sections:d}=o,f=(d.length-1)*u,p=i.length,m=[],h=0,g=null;for(let r=0;r<=f;r++){let[a,p,_,v,y,b=0]=y9(d,r/u);h+=g?Math.hypot(a-g.z,p-g.y):0,g={z:a,y:p};let[x,S]=[Math.sin(b),Math.cos(b)],C=(!r||r===f)&&_<.015?0:1,w=(_+(v+y)/2)/2;for(let r=0;r<=l;r++){let u=(r/l*2-1)*Math.PI,d=Math.cos(u)*Math.max(.002,Math.cos(u)>0?v:y),f=new z(Math.sin(u)*Math.max(.002,_)*C,p+d*S*C,a+d*x*C).applyMatrix4(o.matrix).toArray(),g=n.every(e=>e===o||e.distance(...f,t)===1/0);g||(f=oC(f,s));let b=sC(g?c:s,f),{way:T,...ee}=cC(f,n,t),E=T.x*b[0]+T.y*b[1]+T.z*b[2],te=new z(...T.toArray().map((e,t)=>e-E*b[t])).normalize().toArray(),ne=s(...f.map((e,t)=>e+b[t]*.15),.15);i.push({part:e,at:f,normal:b,lie:te,place:[h,u*w],light:U(ne/.15,0,1),...ee});let D=1/0;for(let e of n)D=e===o?D:Math.min(D,e.distance(...f,t));m.push(D===1/0?D:D-o.distance(...f,t))}}let _=l+1;for(let e=0;e<f;e++)for(let n=0;n<l;n++){let r=e*_+n;for(let e of[[r,r+1,r+_],[r+1,r+_+1,r+_]])e.some(e=>m[e]>-t*.2)&&a.push(...e.map(e=>p+e))}}let o=aC(r,t);return{points:i,index:a,skin:(e,t=0)=>{let n=oC(e,o);return sC(o,n).map((e,r)=>n[r]+e*t)}}}var aC=(e,t)=>(n,r,i,a=t)=>{let o=1/0;for(let s of e){let e=s.distance(n,r,i,a);o=e===1/0?o:o===1/0?e:rC(o,e,t)}return o};function oC(e,t){let n=e;for(let e=0;e<6;e++){let e=t(...n);if(Math.abs(e)<2e-4)break;let r=sC(t,n);n=n.map((t,n)=>t-r[n]*e)}return n}function sC(e,[t,n,r]){let i=[e(t+ES,n,r)-e(t-ES,n,r),e(t,n+ES,r)-e(t,n-ES,r),e(t,n,r+ES)-e(t,n,r-ES)],a=Math.hypot(...i)||1;return i.map(e=>e/a)}function cC(e,t,n){let r=null,i=null,[a,o]=[1/0,1/0];for(let s of t){let t=s.distance(...e,n);!s.limb&&(t<a||!r)?[r,a]=[s,t]:s.limb&&t<o&&([i,o]=[s,t])}if(!i)return{limb:0,share:0,way:r.way};let s=a===1/0?1:G(-.8*n,.8*n,a-o)*G(0,6,i.nearest),c=r&&a<1/0?r.way.lerp(i.way,s):i.way;return{limb:s?i.limb:0,share:s,way:c}}var lC=e=>q+`
    in vec3 tint;
    in vec4 hair; // the way it lies along the skin, and its length in metres
    in vec2 place; // metres along the body and around it
    in float limb, light;
    uniform float uLayers;
    out vec3 vRay, vN, vLie, vC;
    out vec2 vPlace;
    out float vLayer, vLong, vLight;
    ${e?.code??`void bend(inout vec3 p, inout vec3 n) {}`}
    void main() {
      // the outermost layer comes first, it hides much of the others
      vLayer = uLayers > 0. ? 1. - float(gl_InstanceID) / uLayers : 0.;
      vec3 p = position + hair.w * (normal * vLayer * .72 + hair.xyz * vLayer * vLayer * .95);
      vec3 q = position;
      vec3 n = normal;
      vec3 lie = hair.xyz;
      bend(p, n);
      bend(q, lie);
      vec4 seen = modelViewMatrix * vec4(p, 1.);
      vRay = seen.xyz * mat3(viewMatrix); // from the eye: the layers lie too close together for less exact numbers
      vN = mat3(modelMatrix) * n;
      vLie = mat3(modelMatrix) * lie;
      vC = tint;
      vPlace = place;
      vLong = hair.w;
      vLight = light;
      gl_Position = projectionMatrix * seen;
    }
  `,uC=q+`
    uniform sampler2D uStrands;
    uniform float uBare, uGloss, uLit;
    in vec3 vRay, vN, vLie, vC;
    in vec2 vPlace;
    in float vLayer, vLong, vLight;
    void main() {
      vec3 P = cameraPosition + vRay;
      if (uMirror > .5 && P.y < 0.) discard;
      // short hair is fine hair
      vec4 strand = mix(texture(uStrands, vPlace * vec2(2.3, 6.1) + .6), texture(uStrands, vPlace * vec2(.85, 2.5)),
        ramp(.005, .016, vLong));
      vec4 lock = texture(uStrands, vPlace * vec2(.23, .41) + .3);
      float a = 1.;
      if (vLayer > 0.) {
        float tall = .40 + .66 * strand.r - .20 * lock.b;
        a = clamp((tall - vLayer) * 4.5 + .55, 0., 1.) * ramp(.0008, .003, vLong);
        if (a < .12) discard;
      }
      float dist = length(vRay);
      vec3 v = vRay / dist;
      vec3 n = normalize(vN);
      if (dot(n, v) > 0.) n = -n;
      vec3 lie = normalize(vLie);
      float furry = ramp(.0, .006, vLong);
      float hairy = ramp(.0, .0008, vLong); // also where the hair is too short for layers
      n = normalize(n + (strand.gab - .5) * mix(.3, .5, furry) * hairy + (lock.gab - .5) * .28 * furry);
      // little light comes down to the roots
      float deep = mix(1., mix(.36, 1.12, vLayer), furry * (1. - uBare));
      vec3 c = vC * deep * mix(1., .74 + .52 * strand.g, hairy) * mix(1., .90 + .20 * lock.b, hairy);
      float d = dot(n, uSun);
      float wrapped = mix(max(d, 0.), clamp(d * .8 + .2, 0., 1.), hairy);
      float side = 1. - abs(dot(n, v));
      // the ends of the hair glow when the sun is behind them
      float halo = pow(side, 3.) * hairy * (.25 + .75 * max(dot(v, uSun), 0.)) * mix(.3, vLayer * .8, furry) * vLight;
      vec3 h = normalize(uSun - v);
      float across = dot(lie, h);
      float sheen = pow(max(1. - across * across, 0.), 24.) * max(d, 0.) * uGloss * .045 * mix(.4, 1., strand.g);
      vec3 col = c * (uSunlight / PI * (wrapped + halo) * uLit * mix(.35, 1., vLight) + firelight(P, n)
        + ambient(n) * mix(.35, 1., vLight) * (1. + .5 * side * furry)) + uSunlight * sheen * uLit * vLight;
      col *= 1. - .3 * uRain;
      gl_FragColor = vec4(tone(hazed(col, v, dist)), a);
    }
  `,dC=null,fC=(e,t)=>new z(...e).add(new z(0,-12*t,0)).normalize().toArray(),pC=(e,t)=>new wa(new Float32Array(e.flat()),t);function mC(e,{coat:t,hair:n,gloss:r=1,joints:i=null}){let{points:a,index:o}=e,s=a.map(n),c={position:pC(a.map(({at:e})=>e),3),normal:pC(a.map(({normal:e})=>e),3),tint:pC(a.map(t),3),hair:pC(a.map(({lie:e},t)=>[...fC(e,s[t]),s[t]]),4),place:pC(a.map(({place:e})=>e),2),limb:pC(a.map(({limb:e,share:t})=>e+(e?.5*(1-t):0)),1),light:pC(a.map(({light:e})=>e),1)},u=new li,f=(e,t,n)=>{for(let t in c)e.setAttribute(t,c[t]);e.setIndex(t);let a={uStrands:{value:function(){if(!dC){let e=fg(77),t=Array.from({length:256},e),n=new Uint8Array(65536);for(let r=0;r<16384;r++){let[i,a]=[r%128/128*16,Math.floor(r/128)/128*16],[o,s]=[Math.floor(i),Math.floor(a)],c=(e,n)=>t[(s+n)%16*16+(o+e)%16],l=W(W(c(0,0),c(1,0),i-o),W(c(0,1),c(1,1),i-o),a-s);n.set([e(),e(),l,e()].map(e=>e*255),r*4)}dC=new gs(n,128,128),dC.wrapS=dC.wrapT=ml,dC.magFilter=l,dC.minFilter=d,dC.generateMipmaps=!0,dC.anisotropy=4,dC.needsUpdate=!0}return dC}()},uLayers:{value:0},uBare:{value:0},uGloss:{value:r},uLit:{value:1},...i?.uniforms},o=o1(lC(i),uC,a,{side:2,alphaToCoverage:n}),s=new ms(e,o);return s.renderOrder=n?.82:.8,s.frustumCulled=!1,s.onBeforeRender=(t,r,i)=>{let c=function(e,t){let n=hC.setFromMatrixPosition(e.matrixWorld).distanceTo(gC.setFromMatrixPosition(t.matrixWorld))*K.uZoom.value;return K.uMirror.value>.5||n>42?0:U(Math.round(vc.fur*5/n),2,vc.fur)}(i,s);a.uBare.value=c?0:.8,n&&(e.instanceCount=a.uLayers.value=c),o.uniformsNeedUpdate=!0},u.add(s),s};f(new po,o,!1);let p=[];for(let e=0;e<o.length;e+=3){let t=o.slice(e,e+3);t.some(e=>s[e]>.002)&&p.push(...t)}return f(new ru,p,!0),u}var hC=new z,gC=new z;function _C(e,t=[],n=1){let r=Array.from({length:4},(e,n)=>t[n]?new rr(...t[n].hip,...t[n].knee):new rr),i=r.map(()=>new R),a=new z;return{code:`
  uniform vec4 uNeck; // y, z of its foot; y, z of the joint with the head
  uniform vec3 uHold; // radians: the neck up, the head up, both to the right
  uniform vec4 uJoints[4]; // of each leg: y, z of the hip; y, z of the knee or the hock
  uniform vec2 uSwing[4]; // radians at both joints, forwards
  uniform float uSize; // of the animal, 1 for a deer: how far from a joint the skin still bends
  void turn(inout vec2 p, inout vec2 n, vec2 about, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    mat2 r = mat2(c, s, -s, c);
    p = r * (p - about) + about;
    n = r * n;
  }
  void bend(inout vec3 p, inout vec3 n) {
    int i = int(limb + .01);
    float hold = 1. - 2. * (limb - float(i));
    vec2 q = p.yz;
    vec2 m = n.yz;
    if (i > 0 && i < 5) {
      vec4 joint = uJoints[i - 1];
      vec2 swing = uSwing[i - 1];
      turn(q, m, joint.zw, swing.y * ramp(joint.z + .05 * uSize, joint.z - .05 * uSize, p.y));
      turn(q, m, joint.xy, hold * swing.x * ramp(joint.x + .04 * uSize, joint.x - .22 * uSize, p.y));
      p.yz = q;
      n.yz = m;
      return;
    }
    vec2 way = uNeck.zw - uNeck.xy;
    float along = i == 5 ? 2. : dot(p.yz - uNeck.xy, way) / dot(way, way);
    float neck = ramp(.02, .62, along);
    turn(q, m, uNeck.zw, uHold.y * ramp(.93, 1.12, along));
    turn(q, m, uNeck.xy, uHold.x * neck);
    p.yz = q;
    n.yz = m;
    q = p.xz;
    m = n.xz;
    turn(q, m, vec2(0., uNeck.y), uHold.z * neck);
    p.xz = q;
    n.xz = m;
  }
`,uniforms:{uNeck:{value:new rr(...e.foot,...e.head)},uHold:{value:a},uJoints:{value:r},uSwing:{value:i},uSize:{value:n}},hold:a,swings:i}}var vC=[[.2,.155,.105],[.115,.09,.066],[.3,.245,.165],[.36,.345,.315]],yC=[.62,.47,.27],bC=[.5,.485,.45];function xC({x:e,z:t}){let n=new m9,r=fg(8),i=[.4,.2,1,.02];for(let a=0;a<230;a++){let a=r()*6.283,o=r()**.6,s=e+Math.cos(a)*2.5*o,c=t+Math.sin(a)*1.7*o,l=.8+1.5*r(),u=1.1+(r()-.5)*1.7,d=(r()-.38)*.42,f=-.1+.42*(1-o*o)*r(),p=[Math.cos(u),d,Math.sin(u)].map(e=>e*l/2),m=vC[Math.floor(r()*4)],h=.01+.017*r()**2,g=e=>[s+p[0]*e,f+p[1]*e,c+p[2]*e];if(n.rod(g(-1),g(1),h*1.25,h*.7,m,i),r()<.45)for(let e=0;e<2;e++){let e=g(.15+.3*r()),t=u+(r()<.5?.7:-.7),a=.25+.3*r(),o=[e[0]+Math.cos(t)*a,e[1]+(.1+d)*a,e[2]+Math.sin(t)*a];n.rod(e,o,h*.6,h*.3,m,i)}}return n.mesh()}function SC(e,{at:t,birch:n,stumps:r,trunk:i}){let a=(n,r)=>{let[i,a]=t(n,r);return[i,e.height(i,a),a]},o=new m9,s=fg(14),c=[.35,.5,1,.3],l=([e,t,n],r,i,a,s,l,u=c)=>o.add(new uc(s,a,i-r,14,1,!0),l,Y(e,t+(r+i)/2,n),u),u=([e,t,n],r,i)=>{for(let a=0;a<r;a++){let r=s()*6.283,a=i*s()**.7,l=.8+.4*s();o.add(new cc(.02+.035*s(),.006,.012+.016*s()),yC.map(e=>e*l),Y(e+Math.cos(r)*a,t+.014+.012*s(),n+Math.sin(r)*a,(s()-.5)*.7,s()*6.283,(s()-.5)*.7),c)}},d=a(n[0],n[1]),f=n[2];l(d,-.1,.12,f*1.25,f*1.08,bC,u9),l(d,.12,.27,f*1.08,f*.34,yC),l(d,.27,.31,f*.34,f*.34,yC),l(d,.31,.46,f*.34,f*.93,yC),u(d,90,.62);for(let[e,t,n]of r){let r=a(e,t);l(r,-.1,.14,n*1.2,n,bC,u9),l(r,.14,.14+n*1.7,n,.012,yC),u(r,24,.4)}let p=a(...i.from),m=a(...i.to),h=[0,1,2].map(e=>m[e]-p[e]),g=e=>[p[0]+h[0]*e,p[1]+h[1]*e+.1,p[2]+h[2]*e];o.rod(g(0),g(.045),.012,.105,yC,c),o.rod(g(.045),g(.5),.105,.082,bC,u9),o.rod(g(.5),g(1),.082,.04,bC,u9);for(let e=0;e<15;e++){let t=.52+.46*s(),n=Math.atan2(h[2],h[0])+(e%2?1:-1)*(.5+.6*s()),r=.5+.8*s(),i=g(t),a=[i[0]+Math.cos(n)*r,i[1]+(.05+.5*s())*r,i[2]+Math.sin(n)*r];o.rod(i,a,.02,.008,e%3?vC[1]:yC,c)}for(let e=0;e<12;e++){let[e,t,n]=a(.9+3*s(),-3.4+5.5*s()),r=s()*6.283,i=.18+.32*s(),[l,u]=[Math.cos(r)*i,Math.sin(r)*i];o.rod([e-l,t+.02,n-u],[e+l,t+.035,n+u],.014,.01,yC,c)}return o.mesh()}var CC=(e,t,n)=>U((e-t)/(n-t),0,1),wC=(e,t,n)=>e.map((e,r)=>W(e,t[r],n)),TC=-Math.PI/2,EC=[.112,.064,.034],ew=[.15,.098,.058],tw=[.052,.043,.038],nw=[-1,.3,1],rw=(e,t,n)=>wC(wC([.108,.066,.037],[.058,.038,.024],CC(n,-.34,-.05)),[.155,.105,.066],CC(-n,.33,.47)*.6*CC(.09-t,0,.06)),iw=(e,t,n,r,i,a,o=[0,.3,1])=>e.add(new fc(1,3),a,Y(t,n,r,0,0,0,i),o),aw=[[-.31,.053,.088,.069,.066],[-.365,.058,.083,.07,.063],[-.42,.055,.072,.061,.057],[-.465,.051,.058,.048,.047],[-.494,.05,.043,.033,.035],[-.502,.05,.012,.01,.01]],ow=[0,.063,-.5],sw=[.057,.095,-.418],cw=[.064,.112,-.316],lw=[[.41,-.012,.03,.014,.02],[.48,-.004,.056,.014,.02],[.58,.001,.074,.012,.02],[.68,0,.07,.01,.02],[.75,-.004,.04,.007,.02],[.77,-.006,.006,.003,.01]];function uw(e,t=0,n=0){let r=([e,r,i],a=1)=>[a*e,r+t,i+n];iw(e,...r(ow),[.025,.018,.012],[.012,.01,.01],[.1,.3,1]);for(let t of[-1,1]){iw(e,...r(sw,t),[.0095,.0105,.0105],[.01,.006,.004],nw);let[n,i,a]=r(cw,t);iw(e,n+t*.002,i+.004,a-.008,[.01,.013,.005],[.03,.02,.014])}}var dw=([e,t,n],r=0,i=0)=>G(-.5,-.4,n-i)*G(.011,.026,Math.hypot(Math.abs(e)-sw[0],t-r-sw[1],n-i-sw[2])),fw=(e,t,n,[r,i,a])=>({sections:[-1,-.8,-.35,.35,.8,1].map(e=>{let t=Math.max(.05,Math.sqrt(1-e*e));return[-a*e,0,r*t,i*t,i*t,0]}),matrix:Y(e,t,n),steps:2}),pw=(e=0,t=0)=>[-1,1].map(n=>({...fw(n*cw[0],cw[1]+e+.004,cw[2]+t,[.016,.02,.009]),sides:10,isApart:!0})),mw=(e,t)=>_9(e,lw,tw,d9,16,3,t),hw=(e,t,n,r)=>{let i=t.map((t,n)=>t-e[n]),a=Math.hypot(...i);return{sections:[[.8*n,.1*n],[0,n],[-a/2,(n+r)/2],[-a,r],[-a-.8*r,.1*r]].map(([e,t])=>[e,0,t,t,t,0]),matrix:h9(e,i),sides:10,steps:2}};function gw(){let[e,t]=[-.055,.3],n=mC(iC([{sections:[[-.19,.03,.01,.01,.01],[-.215,.035,.066,.046,.05],[-.26,.045,.084,.06,.066],...aw].map(([n,r,...i])=>[n+t,r+e,...i]),sides:20,lay:-1},...pw(e,t)],.05),{coat:({at:[,e,t]})=>wC(EC,ew,CC(-t,.03,.17)*CC(.03-e,0,.06)),hair:({at:n,part:r})=>r?.007:.001+.017*dw(n,e,t),gloss:.8}),r=new m9;uw(r,e,t);for(let n of[-1,1])r.add(new cc(.009,.026,.006),[.62,.3,.06],Y(n*.0055,e+.018,t-.494,.25),[0,.3,1]);return n.add(r.mesh({gloss:.6})),n}var _w={hair:({share:e})=>W(.024,.014,e),gloss:.8},vw=[[-.185,.215,.015,.02,.02],[-.188,.18,.042,.05,.05],[-.193,.12,.034,.04,.042],[-.2,.06,.022,.026,.026],[-.205,.022,.02,.03,.022],[-.205,.01,.004,.004,.004]],yw=[[.2,.235,.02,.03,.03],[.2,.185,.058,.085,.08],[.195,.115,.05,.075,.068],[.203,.058,.03,.038,.042],[.196,.022,.026,.042,.028],[.196,.01,.004,.004,.004]];function bw(){let e=new m9,t=fg(23),n=[.4,.2,1,.02],r=(e,t=0,n=0)=>[.05+.3*e+t,.01-.05*e+n,-.14+1.45*e];e.rod(r(0),r(1),.014,.006,vC[0],n),e.add(new fc(.0145,1),yC,Y(...r(0)),n);let i=(n,r,i)=>{let a=Y(n,r,i,t()*3,t()*6,t()*3),[o,s]=[.034+.016*t(),.021],c=[0,0,0,s,0,o*.45,0,0,o,-s,0,o*.45],l=.7+.6*t();e.add(c9(c,Array(8).fill(0),[0,1,2,0,2,3]),[.095*l,.145*l,.034*l],a,[0,.3,1])};for(let a=0;a<13;a++){let a=.25+.72*t(),o=r(a),s=r(a+.14+.1*t(),(t()-.5)*.5,.05+.2*t());e.rod(o,s,.005,.002,vC[1],n);for(let e=0;e<8;e++){let e=.3+.75*t();i(...o.map((n,r)=>W(n,s[r],e)+(t()-.5)*.05))}}return e.mesh()}function xw(e,{at:t}){let n=bw(),[r,i]=t(-.9,-1.1);return n.position.set(r,.3,i),n.rotation.set(-.12,2.3,.1),n.visible=!1,n}var Sw=[0,.4,.75,1],Cw=[.6,.9,1];function ww(e,{root:t,way:n,up:r,long:i,wide:a,bend:o=0,notch:s=0,isThin:c=!1,relief:l=.8,colour:u},d){let f=new z(...n).normalize(),p=new z().crossVectors(f,new z(...r)).normalize(),m=new z().crossVectors(p,f),h=[],g=[],_=[],v=1-.5*a/i;[...Sw.map(e=>[e*v,1]),...Cw.map(e=>[W(v,1,e),Math.sqrt(1.01-e*e)])].forEach(([e,n],r)=>{let c=.5*a*Math.min(1,.6+1.3*e)*n*(1-s*G(.35,.6,e));for(let n of[-1,0,1]){let r=new z(...t).addScaledVector(f,i*e).addScaledVector(p,n*c).addScaledVector(m,-o*e*e-Math.abs(n)*c*.2);h.push(...r.toArray()),g.push(e,n)}if(r){let e=r*3-3;_.push(e,e+3,e+1,e+1,e+3,e+4,e+1,e+4,e+2,e+2,e+4,e+5)}}),e.add(c9(h,g,_),u,d,p9(i,l,c))}function Tw(e,t){let n=Math.min(e.length-1.0001,Math.max(0,t)*(e.length-1)),r=Math.floor(n);return e[r].map((t,i)=>W(t,e[r+1][i],n-r))}var Ew=[.032,.036];function eT(e,{long:t,wide:n,deep:r,around:i,relief:a,small:o,large:s},c){_9(e,[[.68,.16,.3],[.55,.36,.7],[.4,.48,.95],[.22,.46,1],[.08,.3,.8],[0,.06,.2]].map(([e,i,a])=>[e*t,0,i*n,a*r,.3*a*r]),o,f9(i,a),16,3,c);let l=(i,{from:o,to:l,root:u,tip:d,lift:f,size:p})=>{for(let m=0;m<i;m++){let h=m/(i-1),g=W(o[0],o[1],h),_=W(u[0],u[1],h)*t,v=(W(d[0],d[1],h)+.05*Math.sin(Math.PI*h))*t-_,y=Math.sqrt(1-(2*g)**2);ww(e,{root:[g*n,r*(f-1+y)+.0012*m,_],way:[(W(l[0],l[1],h)-g)*n/v,0,1],up:[4*g*r/(y*n)+.12,1,0],long:v,wide:p*n,bend:r*.85*(v/t),relief:a,colour:s(h,p)},c)}};l(7,{from:[-.22,.02],to:[-.1,.12],root:[.5,.42],tip:[.86,1],lift:.5,size:.2}),l(8,{from:[-.36,.34],to:[-.2,.3],root:[.36,.3],tip:[.74,.8],lift:.8,size:.25}),l(8,{from:[-.4,.38],to:[-.38,.36],root:[.3,.24],tip:[.56,.6],lift:1,size:.22})}var tT=[.15,.105,.066],nT=[.062,.046,.034],rT=[.36,.28,.18],iT=[.74,.72,.66],aT=[.58,.38,.06],oT=[.6,.4,.05],sT=(e,t,n)=>e.map((e,r)=>W(e,t[r],n)),cT=Math.PI/180,lT=[[-.03,-.14,.15,0,.034],[.14,-.17,.14,.012,.034],[.3,-.2,.09,.024,.03],[.45,-.232,.01,.034,.026],[.56,-.235,-.06,.04,.022],[.68,-.21,-.09,.044,.017],[.8,-.165,-.115,.047,.009]],uT=[[.02,0,.05],[.22,.016,.05],[.4,.03,-.06],[.54,.038,-.14],[.8,.046,-.135]],dT=18,fT=10;function pT(e){let t=new m9,n=fg(7),r=Y(0,0,0,0,0,0,[e,1,1]),i=e=>sT(e,[0,0,0],.22*n());for(let e=0;e<28;e++){let n=Math.max(0,(e-dT+1)/fT),a=e<dT?e/dT*.75:.75+.25*((e-dT)/9),o=(e<dT?9*G(.5,1,e/dT)-3:6+84*n**1.4)*cT,s=Tw(uT,a),c=[Math.sin(o),.02,Math.cos(o)],l=[-.16*Math.cos(o),1,.16*Math.sin(o)],u=e<dT?.31+.05*G(0,.3,e/dT):.36+.15*G(0,.7,n),d=e<dT?.068:.084;ww(t,{root:s,way:c,up:l,long:u,wide:d,notch:.42*G(.35,.6,n),bend:.02-.09*n,isThin:!0,colour:i(nT)},r);let f={way:c,long:u*.5,wide:d*.95},p=[s[0],s[1]+.012,s[2]],m=[s[0],s[1]-.012,s[2]];ww(t,{...f,root:p,up:l,bend:.012,colour:i(sT(tT,rT,.12))},r),ww(t,{...f,root:m,up:l,long:u*.42,bend:-.01,colour:i(sT(nT,tT,.6))},r)}(function(e,t,n,r){let i=[1,.8,.6,.42,.26,.13,.04,0,.04,.16,.4,.7,1],a=(t.length-1)*3,o=[],s=[],c=[],l=[];for(let e=0;e<=a;e++){let[r,u,d,f,p]=Tw(t,e/a),m=0,h=null;i.forEach((t,a)=>{let g=a<7,_=W(u,d,t),v=2.2*Math.sqrt(t)*(1-t)*p*(g?1:-.55),y=g?.0015:-.0015;if(m+=h?Math.hypot(_-h.z,f+v-h.y)*(g?1:-1):0,h={z:_,y:f+v},o.push(r,f+v+y,_),s.push(m/Ew[0],r/Ew[1]),c.push(n(t,g,r)),e&&a){let t=e*i.length+a;l.push(t,t-1,t-i.length,t-1,t-i.length-1,t-i.length)}})}let u=0;e.add(c9(o,s,l),()=>c[u++],r,f9(9))})(t,lT,(e,t)=>t?sT(sT(tT,rT,.55),tT,G(.1,.8,e)):sT(tT,nT,.35),r);let a=new li;return a.position.set(e*.07,.04,-.05),a.add(t.mesh({feathers:!0,gloss:.5})),a.side=e,a}var mT=q+`
    out vec2 vQ;
    void main() {
      vQ = position.xz * 2.;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,hT=q+`
    in vec2 vQ;
    void main() {
      float a = .66 * ramp(1., .1, length(vQ));
      gl_FragColor = vec4(vec3(.060, .055, .022) * a, a);
    }
  `,gT=(e,t,n)=>e.map((e,r)=>W(e,t[r],n)),_T=[-1,.3,1],vT=[0,.3,1],yT=[.2,.6,1,1],bT=-Math.PI/2,xT=[[.735,.97,.012,.012,.015,0],[.721,.99,.09,.11,.16,0],[.67,1.01,.15,.19,.24,0],[.558,1.02,.182,.24,.25,0],[.4,1.015,.192,.245,.225,0],[.167,.995,.205,.25,.245,0],[-.06,.985,.212,.255,.28,0],[-.28,.985,.195,.272,.3,0],[-.45,1.005,.17,.27,.295,.12],[-.58,1.05,.146,.242,.268,.42],[-.69,1.14,.122,.19,.212,.74],[-.785,1.26,.098,.148,.166,.9],[-.865,1.385,.083,.122,.138,.95],[-.935,1.495,.075,.106,.121,.88],[-.995,1.58,.074,.096,.114,.58],[-1.06,1.63,.078,.088,.104,.12],[-1.135,1.632,.073,.075,.092,-.2],[-1.225,1.606,.057,.058,.076,-.3],[-1.325,1.573,.042,.044,.056,-.32],[-1.41,1.545,.039,.041,.049,-.32],[-1.445,1.533,.028,.03,.036,-.32],[-1.457,1.529,.004,.004,.004,-.32]],ST=[[-.37,1.13,.02,.05,.05],[-.385,1.02,.07,.1,.1],[-.395,.87,.077,.1,.11],[-.375,.74,.047,.055,.07],[-.375,.62,.035,.039,.045],[-.38,.54,.036,.041,.038],[-.377,.47,.027,.028,.03],[-.375,.3,.0215,.022,.026],[-.375,.17,.023,.023,.028],[-.377,.125,.027,.028,.034],[-.39,.085,.022,.024,.028],[-.405,.055,.028,.036,.036],[-.415,0,.034,.052,.04],[-.415,-.004,.003,.003,.003]],CT=[[.495,1.12,.03,.08,.08],[.495,1.02,.085,.17,.15],[.5,.87,.092,.165,.155],[.505,.76,.07,.12,.13],[.53,.67,.046,.07,.085],[.57,.59,.035,.045,.055],[.6,.525,.032,.036,.05],[.605,.46,.027,.028,.04],[.595,.32,.0225,.024,.028],[.587,.18,.024,.025,.029],[.585,.13,.028,.029,.035],[.573,.088,.023,.025,.029],[.558,.055,.029,.037,.036],[.547,0,.035,.053,.04],[.547,-.004,.003,.003,.003]],wT=[.128,.069,.036],TT=[.27,.195,.118],ET=[.105,.076,.055],eE=[.03,.026,.023],tE=[.012,.009,.007],nE=(e,t,n)=>{let r=G(.55,.69,n)*G(.8,.92,t)*G(1.26,1.18,t),i=G(.86,.74,t)*G(-.4,-.2,n),a=G(-1.16,-1.36,n)*.75,o=G(1.58,1.52,t)*G(-1.03,-1.15,n);return gT(gT(gT(gT(wT,TT,r),TT,i*.8),ET,a),TT,o*.6)},rE=(e,t)=>t<.052?eE:gT(gT(wT,ET,G(.75,.35,t)*.6),tE,G(.14,.06,t)*.4),iE={body:xT,fore:{at:.115,sections:ST,hip:[.94,-.4],knee:[.54,-.38]},back:{at:.112,sections:CT,hip:[.98,.475],knee:[.53,.595]},neck:{foot:[1.05,-.56],head:[1.59,-1.01]},grazing:{neck:-1.95,head:.8},coat:nE,legs:rE,hair:(e,t,n)=>.001+(.008+.006*G(-.5,-.75,n))*G(-1.4,-1.12,n),legHair:e=>e<.055?0:.001+.006*G(.5,.72,e),eye:{at:[.0655,1.645,-1.135],size:.018},nose:{at:[0,1.546,-1.443],size:[.025,.02,.018]},ear:{at:[.058,1.69,-1.045],way:[.8,.5,.34],long:.2,wide:.05,hair:.006,inside:[.21,.155,.112]},tail:{at:[1.11,.715],long:.13,hair:.02,colour:TT},shade:[.62,1.35]},aE=[[.86,.9,.012,.012,.015,0],[.845,.91,.1,.12,.16,0],[.78,.925,.17,.19,.235,0],[.66,.93,.212,.23,.265,0],[.46,.915,.228,.235,.265,0],[.2,.89,.24,.235,.29,0],[-.05,.875,.242,.245,.315,0],[-.28,.88,.222,.265,.32,0],[-.46,.9,.19,.265,.31,.05],[-.62,.945,.155,.225,.28,.25],[-.76,1,.128,.175,.24,.42],[-.89,1.065,.108,.14,.21,.5],[-1,1.125,.094,.118,.172,.44],[-1.08,1.16,.09,.105,.135,.18],[-1.15,1.168,.087,.093,.112,-.12],[-1.24,1.15,.075,.076,.095,-.3],[-1.34,1.115,.056,.057,.078,-.36],[-1.42,1.084,.056,.056,.075,-.36],[-1.475,1.063,.055,.055,.069,-.36],[-1.503,1.052,.046,.047,.056,-.36],[-1.516,1.047,.026,.027,.032,-.36],[-1.52,1.046,.004,.004,.004,-.36]],oE=[[.0505,1.079,-1.36,.0016],[.0525,1.057,-1.42,.0026],[.05,1.037,-1.472,.003],[.035,1.027,-1.5,.003],[0,1.022,-1.513,.0026]],sE=[[-.37,1.02,.02,.05,.05],[-.39,.92,.08,.11,.11],[-.4,.78,.087,.11,.12],[-.38,.65,.054,.063,.078],[-.38,.54,.042,.046,.052],[-.384,.465,.043,.048,.045],[-.381,.4,.034,.034,.037],[-.38,.26,.028,.028,.033],[-.38,.16,.03,.03,.037],[-.382,.115,.036,.036,.044],[-.397,.078,.032,.034,.04],[-.412,.05,.043,.052,.05],[-.422,0,.056,.074,.056],[-.422,-.004,.003,.003,.003]],cE=[[.58,1.03,.03,.09,.08],[.58,.93,.1,.18,.16],[.585,.78,.106,.175,.165],[.59,.67,.072,.125,.13],[.615,.585,.052,.078,.092],[.655,.51,.041,.052,.062],[.685,.45,.038,.043,.056],[.69,.39,.033,.035,.046],[.68,.27,.029,.03,.035],[.672,.16,.031,.032,.038],[.67,.115,.036,.037,.045],[.656,.078,.032,.035,.041],[.642,.05,.043,.053,.05],[.63,0,.056,.075,.056],[.63,-.004,.003,.003,.003]],lE=[[[.035,1.24,-1.1,.024],[.085,1.34,-1.04,.0215],[.165,1.5,-.93,.0195],[.235,1.68,-.9,.018],[.265,1.85,-.99,.0165],[.245,1.96,-1.12,.0145],[.215,2.02,-1.24,.009]],[[.04,1.26,-1.09,.018],[.05,1.31,-1.19,.0165],[.038,1.37,-1.29,.0145],[.03,1.45,-1.35,.008]],[[.1,1.37,-1.02,.009],[.15,1.44,-1.13,.0155],[.19,1.54,-1.22,.0135],[.2,1.63,-1.27,.008]],[[.165,1.48,-1.16,.008],[.215,1.5,-1.25,.011],[.24,1.56,-1.31,.007]],[[.262,1.83,-.98,.009],[.3,1.93,-.93,.0115],[.315,2.02,-.93,.007]],[[.25,1.94,-1.1,.008],[.27,2.03,-1.09,.0105],[.27,2.11,-1.12,.0065]]],uE=(e,t)=>G(-.5,-.66,t)*G(-1.12,-1,t)*G(.1,-.06,e-.72+.42*t),dE={brown:[[.085,.06,.043],[.125,.09,.066],[.25,.215,.175],[.29,.255,.21]],dark:[[.066,.049,.038],[.1,.075,.057],[.23,.195,.16],[.25,.215,.18]],pale:[[.24,.21,.172],[.33,.295,.245],[.43,.4,.345],[.45,.42,.365]]},fE=([e,t,n,r])=>(i,a,o)=>{let s=o>-.55,c=gT(e,t,G(1.12,.92,a)*(s?1:.4));return c=gT(c,n,G(.74,.62,a)*+!!s),c=gT(c,n,G(.74,.83,o)*G(.7,.8,a)*.9),c=gT(c,r,uE(a,o)),c=gT(c,e.map(e=>e*.7),G(-1.16,-1.34,o)*.85),gT(c,[.4,.36,.31],G(-1.44,-1.49,o)*.7)},pE=([e,t])=>(n,r)=>r<.047?eE:gT(gT(t,e.map(e=>e*.75),G(.7,.4,r)),[.36,.31,.26],G(.13,.07,r)*.65),mE=e=>({body:aE,fore:{at:.135,sections:sE,hip:[.84,-.4],knee:[.465,-.384]},back:{at:.128,sections:cE,hip:[.89,.56],knee:[.455,.68]},neck:{foot:[.93,-.6],head:[1.14,-1.04]},grazing:{neck:-1.32,head:.5},coat:fE(dE[e]),legs:pE(dE[e]),hair:(e,t,n)=>W(.021+.012*G(.72,.6,t),.075,uE(t,n))*W(1,.16,G(-1.08,-1.34,n)),legHair:e=>e<.05?0:.001+.016*G(.42,.64,e),eye:{at:[.077,1.185,-1.17],size:.019},nostrils:{at:[.031,1.071,-1.507],size:[.0105,.015,.009]},mouth:oE,ear:{at:[.07,1.22,-1.05],way:[.86,.3,.42],long:.145,wide:.036,hair:.012,inside:[.2,.17,.142]},tail:{at:[.99,.855],long:.13,hair:.035,colour:dE[e][3]},antlers:e===`pale`?[.27,.215,.165]:[.165,.12,.088],shade:[.68,1.4]}),hE=({long:e,wide:t})=>[[.01,0,t*.3,.01,.012,0],[-e*.16,0,t*.66,.008,.015,0],[-e*.45,0,t,.005,.013,0],[-e*.78,0,t*.68,.004,.008,0],[-e,0,t*.05,.002,.002,0]],gE=({at:[e,t,n],way:r},i)=>h9([i*e,t,n],[i*r[0],r[1],r[2]],[0,.35,-1]),_E=new Map;function vE(e,{body:t,detail:n,fore:r,back:i,tail:a,ear:o}){if(!_E.has(e)){let s=[r,r,i,i].map(({at:e,sections:t},n)=>({sections:t.map(e=>[...e,bT]),matrix:Y(n%2?e:-e,0,0),sides:10,limb:n+1})),{long:c}=a,l=[[c*.1,0,.012,.012,.012,0],[-c*.15,0,.034,.02,.02,0],[-c*.6,0,.032,.018,.018,0],[-c,0,.006,.004,.004,0]],u=[-1,1].map(e=>({sections:hE(o),matrix:gE(o,e),sides:10,limb:5,isApart:!0})),d=[{sections:t,sides:20,lay:-1,...n},...s,{sections:l,matrix:h9([0,...a.at],[0,-.85,.5]),sides:8,isApart:!0},...u];_E.set(e,iC(d,.07))}return _E.get(e)}var yE=({at:[,e,t],size:n})=>({at:[n[0]*.95,e+.003,t+n[2]],size:n.map(e=>e*.42)});function bE({eye:e,nose:t,nostrils:n=yE(t),mouth:r,antlers:i},a){let o=new m9;o.limb=5;let s=new fc(1,3);t&&o.add(s,tE,Y(...t.at,.35,0,0,t.size),_T);for(let t of[-1,1]){for(let[{at:r,size:i},a]of[[n,vT],[e,_T]]){let[e,n,c]=r;o.add(s,tE,Y(t*e,n,c,0,0,0,i),a)}r&&v9(o,r.map(([e,n,r,i])=>[...a([t*e,n,r]),i]),tE,vT,5,3);for(let e of i?lE:[])v9(o,e.map(([e,n,r,i],a)=>[t*e,n+(t>0?0:.012*a),r-(t>0?0:.01*a),i]),i,yT,9,4)}return o}function xE({coat:e,legs:t,hair:n,legHair:r,eye:i,nostrils:a,tail:o,ear:s,mouth:c}){let l=[[i.at,i.size*1.1],...a?[[a.at,.016]]:[],...(c??[]).map(([e,t,n])=>[[e,t,n],.007])],u=[-1,1].map(e=>gE(s,e).invert()),d=({part:e,at:t})=>new z(...t).applyMatrix4(u[e-6]).y>5e-4;return{coat(n){let{part:r,share:i,at:a}=n;return r===5?o.colour:r>=6?d(n)?s.inside:e(0,s.at[1],s.at[2]):gT(e(...a),t(...a),i)},hair(e){let{part:t,share:i,at:a}=e;return t===5?o.hair:t>=6?d(e)?.001:s.hair:Math.min(1,...l.map(([[e,t,n],r])=>G(r,r*2.4,Math.hypot(Math.abs(a[0])-e,a[1]-t,a[2]-n))))*W(n(...a),r(a[1]),i)}}}var SE=[.25,.75,0,.5],CE=[0,.12,.5,.62],wE={hind:()=>iE,calf:()=>function(e){let t=e=>e>.74?.4588+(e-.74)*.5:e*.62,n=([e,n,...r])=>{let i=e<-.95;return[e*.5*(i?.94:1),t(n),...r.map((e,t)=>t<3?e*.5*(i?1.12:1):e)]},r=({at:e,sections:n,hip:r,knee:i})=>({at:e*.56,sections:n.map(([e,n,...r])=>[e*.5,t(n),...r.map(e=>e*.6)]),hip:[t(r[0]),r[1]*.5],knee:[t(i[0]),i[1]*.5]}),i=([e,n,r])=>[e*.5,t(n),r*.5*.94],a=(e,t,n)=>{let r=[e/.5,.74+(t-.4588)/.5,n/.5],i=Math.sin(Math.round(t*52)*12.9+Math.round(n*44)*78.2+Math.sign(e)*3.7)*43758.5;return i-Math.floor(i)>.86&&n>-.3&&t>.52?[.38,.3,.2]:nE(...r)};return{...e,detail:{sides:28,steps:5},body:e.body.map(n),fore:r(e.fore),back:r(e.back),neck:{foot:[t(e.neck.foot[0]),e.neck.foot[1]*.5],head:[t(e.neck.head[0]),e.neck.head[1]*.5*.97]},grazing:{neck:-2.05,head:.75},coat:a,legs:(e,t)=>rE(e,t/.62),hair:(e,t,n)=>.001+.011*G(-.68,-.54,n),legHair:e=>e<.0341?0:.001+.007*G(.3,.44,e),eye:{at:i(e.eye.at),size:.0125},nose:{at:i(e.nose.at),size:[.013,.011,.01]},ear:{...e.ear,at:i(e.ear.at),long:.13,wide:.034},tail:{at:[t(1.11),.3575],long:.06,hair:.012,colour:TT},shade:[.34,.75]}}(iE),reindeer:mE};function TE(e,t){let n=wE[e](t),{neck:r,fore:i,back:a,grazing:o}=n,s=_C(r,[i,i,a,a]),c=new li,l=vE(e,n),u=mC(l,{...xE(n),gloss:.6,joints:s}),d=bE(n,l.skin).mesh({fur:!0,gloss:.3,joints:s});d.frustumCulled=!1,u.add(d);let f=function(e,t){let n=new ms(new mc(1,1).rotateX(-Math.PI/2),o1(mT,hT,{},{transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}));return n.scale.set(e*2,1,t*2),n.position.y=.03,n.renderOrder=3.5,n.frustumCulled=!1,n}(...n.shade);return c.add(u,f),c.shade=f,c.rotation.order=`YXZ`,c.pose=({stride:e=0,pace:t=0,graze:n=0,aside:r=0,lick:i=0,nibble:a=0})=>{let c=t>1.2,l=c?.62:.34*Math.min(1,t),d=c?1.15:.8*Math.min(1,t);s.swings.forEach((n,r)=>{let i=((e+(c?CE:SE)[r])%1+1)%1;n.set(...function(e,t,n,r){if(e<.62)return[W(n,-n,e/.62),0];let i=(e-.62)/.38,a=Math.sin(Math.PI*i);return[W(-n,n,G(0,1,i))+a*r*.22,a*r*(t?-1.05:.85)]}(i,r<2,l,d)),n.x+=(1-Math.min(1,t))*[.05,-.07,.04,-.06][r]});let f=n*n,p=Math.sin(e*4*Math.PI)*Math.min(1,t);s.hold.set(o.neck*n+.05*Math.sin(a*.9)*f+.035*p-(c?.15:0)-i*(.34+.03*Math.sin(a*1.7)),o.head*n+.07*Math.sin(a*5.3)*f+i*(.3+.075*Math.sin(a*7.4)+.05*Math.sin(a*2.9)),r*(1-.6*n)+.16*Math.sin(a*.37)*f),u.position.y=c?.1*Math.sin(e*2*Math.PI):-.02*Math.min(1,t)+.008*p,u.rotation.x=c?.13*Math.sin(e*2*Math.PI+1.2):U(-.03*n,-1,1)},c.pose({}),c}var EE=[.285,.235,.175],eD=[.36,.265,.165],tD=[.16,.128,.095],nD=[.05,.055,.06];function rD(e,{stairs:t,deck:n,boards:r}){let i=new m9,a=fg(31),o=(e=EE)=>{let t=.78+.44*a();return e.map(e=>e*t)};for(let n of t)iD(i,e,n,o);aD(i,e,n,o),oD(i,n);for(let e of r)sD(i,e,o);return i.mesh()}function iD(e,t,{steps:n,half:r},i){let a=({x:e,z:t,heading:n},r)=>mg(e,t,n+90,r);for(let t of n){let[n,o]=a(t,-r),[s,c]=a(t,r);e.plank([n,t.y-.03,o],[s,t.y-.03,c],.31,.06,i())}let o=null;for(let s=0;s<n.length;s+=3){let c=n[s],l=n[Math.min(n.length-1,s+3)];for(let t of[-r+.09,r-.09]){let[n,r]=a(c,t),[i,o]=a(l,t);c!==l&&e.rod([n,c.y-.13,r],[i,l.y-.13,o],.06,.06,tD)}if(s%6==0||l===n.at(-1)){let[n,s]=a(c,r+.02),l=[n,c.y+.92,s];e.rod([n,t.height(n,s)-.25,s],l,.042,.036,i()),o&&e.rod(o,l,.036,.036,i(eD)),o=l}}}function aD(e,t,{at:n,long:r,half:i,y:a},o){let s=(e,t,r=0)=>{let[i,o]=n(e,t);return[i,a+r,o]},c=(e,r)=>{let[i,a]=n(e,r);return[i,t.height(i,a)-.3,a]};for(let t=.0725;t<r;t+=.153)e.plank(s(t,-i,-.02),s(t,i,-.02),.145,.04,o());for(let t of[.12,r/2,r-.12])e.plank(s(t,-i,-.11),s(t,i,-.11),.09,.14,tD);let l=[[.06,-i+.05],[r/2,-i+.05],[r-.05,-i+.05],[r-.05,0],[r-.05,i-.05],[r/2,i-.05],[.06,i-.05]];l.forEach(([t,n],r)=>{if(e.rod(c(t,n),s(t,n,1),.06,.055,o()),r){let i=l[r-1];e.plank(s(...i,1.02),s(t,n,1.02),.13,.045,o(eD));for(let r of[.34,.66])e.rod(s(...i,r),s(t,n,r),.028,.028,o())}});for(let t of[-i+.3,-i+.46])e.plank(s(.5,t,.45),s(r-.6,t,.45),.15,.045,o(eD));for(let t of[.7,r-.8])e.plank(s(t,-i+.38,0),s(t,-i+.38,.43),.28,.06,o())}function oD(e,{at:t,y:n,yaw:r,stand:i}){let[a,o]=t(i.out+.42,i.aside);e.rod([a,n,o],[a,n+1.18,o],.045,.04,nD,[0,.3,1]);let s=new cr().makeRotationY(-r*H).setPosition(a,n+1.3,o),c=(t,n,r,i,a=0)=>e.add(t,nD,new cr().multiplyMatrices(s,Y(n,r,i,a)),[.1,.3,1]);for(let e of[-1,1])c(new uc(.052,.04,.3,14),e*.072,0,-.05,Math.PI/2),c(new uc(.026,.03,.1,12),e*.072,0,.15,Math.PI/2);c(new cc(.1,.05,.14),0,-.01,0),c(new cc(.08,.1,.08),0,-.08,0)}function sD(e,{x:t,y:n,z:r,yaw:i},a){let o=new cr().makeRotationY(-i*H).setPosition(t,n,r),s=(e,t,n)=>new z(e,t,n).applyMatrix4(o).toArray();for(let t of[-1,1])e.rod(s(t*.42,-.3,0),s(t*.42,1.62,0),.05,.045,a());for(let t=0;t<3;t++){let n=.98+t*.165,r=.07-t*.035;e.plank(s(-.5,n,r),s(.5,n,r),.16,.03,a(eD),{isUpright:!0})}e.plank(s(-.33,1.15,.075),s(.33,1.15,.075),.36,.006,[.62,.59,.5],{grain:[.05,.3,1],isUpright:!0});for(let t=0;t<7;t++){let n=1.27-t*.038,r=t===6?0:.26;e.plank(s(-.27,n,.082),s(r,n,.082),.012,.003,[.09,.085,.075],{grain:[0,.3,1],isUpright:!0})}for(let t of[-1,1])e.plank(s(-.62,1.62+.03,t*.13),s(.62,1.62+.03,t*.13),.3,.03,a())}var cD=[.2,.185,.165],lD=[[.12,.095,.072],[.175,.145,.11],[.24,.215,.18]];function uD(e,[t,n,r],i){e.add(new uc(.62,.3,.46,14,1),lD[0],Y(t,n+.16,r),[.8,.4,.6,.4]);for(let a=0;a<330;a++){let a=i(),o=i()*6.283,s=W(.3,.68,a)*(.86+.2*i()),c=o+Math.PI/2+(i()-.5)*1.1,l=.24+.3*i(),[u,d,f]=[t+Math.cos(o)*s,n-.06+.5*a,r+Math.sin(o)*s],[p,m]=[Math.cos(c)*l,Math.sin(c)*l],h=(i()-.5)*.16,g=lD[Math.floor(i()*3)];e.rod([u-p,d-h,f-m],[u+p,d+h,f+m],.0095,.005,g)}}var dD=(e,t,n)=>e.map((e,r)=>W(e,t[r],n)),fD=[.082,.055,.037],pD=[.68,.655,.6],mD=[.014,.012,.011],hD=[[.092,0,.014,.014,.014],[.07,0,.024,.026,.026],[.02,0,.034,.042,.04],[-.04,0,.036,.048,.046],[-.09,0,.02,.03,.03]],gD=[[.17,-.09,.004,.004,.004,0],[.14,-.085,.04,.035,.04,0],[.08,-.075,.072,.066,.07,.1],[.01,-.06,.076,.07,.076,.5],[-.035,-.015,.05,.046,.05,1.1],[-.05,.03,.036,.034,.036,1.3],[-.068,.062,.036,.033,.034,.7],[-.1,.07,.03,.026,.028,-.1],[-.122,.064,.015,.013,.015,-.4]],_D=[.35,.265,.17],vD=[.085,.056,.037],yD=[[.56,.235,.004,.003,.003,0],[.5,.21,.05,.012,.022,0],[.4,.17,.105,.05,.08,0],[.26,.135,.165,.105,.14,0],[.08,.12,.2,.145,.16,0],[-.1,.12,.205,.145,.16,0],[-.25,.14,.172,.13,.155,.25],[-.35,.195,.115,.092,.12,.75],[-.39,.285,.068,.056,.07,1.2],[-.405,.4,.043,.036,.042,1.5],[-.402,.54,.034,.03,.033,1.62],[-.4,.665,.031,.028,.03,1.5],[-.415,.745,.035,.032,.034,1],[-.455,.782,.041,.035,.036,.2],[-.51,.772,.035,.029,.032,-.3],[-.55,.752,.024,.018,.024,-.45],[-.6,.726,.018,.011,.016,-.48],[-.64,.705,.015,.007,.009,-.48],[-.66,.695,.004,.003,.003,-.48]],bD={foot:[.22,-.35],head:[.745,-.415]},xD=[.8,.79,.76],SD=[.74,.68,.55],CD=[.185,.185,.19],wD=[.39,.39,.395],TD=[.68,.42,.02],ED=[.014,.013,.013],eO=(e,t,n)=>e.map((e,r)=>W(e,t[r],n));function tO(e=!1){return e?function(){let e=new li,t=_C(aO),n=mC(iC([{sections:iO,sides:18,steps:2,lay:-1}],.05),{coat:({at:[,e]})=>eO(wD,CD,G(.04,.13,e)),hair:({at:[,,e]})=>W(.004,.016,G(-.17,-.06,e)),gloss:.3,joints:t}),r=new m9;return nO(r,[.026,.268,-.182],.0055),_9(r,[[-.19,.254,.014,.012,.012],[-.215,.246,.0115,.007,.008],[-.24,.238,.0105,.005,.005],[-.252,.234,.004,.003,.003]],(e,t,n)=>n<-.24?ED:[.26,.15,.13],[.1,1,1,1],10,2),e.add(n,r.mesh({gloss:.4,joints:t})),e.children[1].frustumCulled=!1,e.pose=rO(t),e}():function(){let e=new m9;_9(e,yD,(e,t,n)=>n<-.545?n>-.6-.02*G(0,.012,Math.abs(e))?TD:ED:eO(xD,SD,G(.4,.78,t)*.8),f9(44,.35),22,4),function(e){let t=fg(9);for(let n of[-1,1])eT(e,{long:.84,wide:.27,deep:.07,around:26,relief:.7,small:()=>xD,large:()=>xD.map(e=>e*(1-.1*t()))},g9([n*.142,.205,-.23],[n*-.84,.54,.08],[n*-.13,.05,1],n))}(e),nO(e,[.031,.782,-.512],.0075);let t=_C(bD),n=e.mesh({feathers:!0,gloss:.4,joints:t});return n.frustumCulled=!1,n.pose=rO(t),n}()}function nO(e,[t,n,r],i){e.limb=5;for(let a of[-1,1])e.add(new fc(1,2),ED,Y(a*t,n,r,0,0,0,i),[-1,1,1])}var rO=e=>({dip:t=0,aside:n=0})=>e.hold.set(-2.35*t,.35*t,n*(1-t)),iO=[[.19,.1,.004,.004,.004,0],[.165,.09,.04,.03,.035,0],[.1,.075,.078,.062,.075,0],[.01,.068,.092,.075,.08,0],[-.075,.08,.074,.066,.074,.4],[-.115,.13,.044,.04,.046,1.1],[-.126,.19,.031,.029,.031,1.5],[-.136,.24,.032,.031,.031,1.1],[-.163,.264,.033,.03,.03,.2],[-.192,.258,.024,.02,.023,-.35],[-.205,.252,.01,.009,.01,-.45]],aO={foot:[.1,-.09],head:[.25,-.14]};function oO(){let e=new li;return e.follow=t=>{e.position.copy(t.position),e.quaternion.copy(t.quaternion),e.camera=t},e.aside=(t,n)=>{let{fov:r,aspect:i}=e.camera;return Math.min(t,.5*n*Math.tan(r*H/2)*i)},e}var sO=[.35,.5,1,.4],cO=(e,t,n)=>e.map((e,r)=>W(e,t[r],n)),lO=q+`
    uniform vec4 uFrom; // where from and when
    uniform vec4 uWay; // metres a second, and how far they scatter
    uniform vec3 uGrain; // size in metres, seconds from the first to the last, height at which they vanish
    uniform float uPixels; // of a metre one metre away
    in float late;
    out float vShow;
    void main() {
      float age = uTime - uFrom.w - late * uGrain.y;
      vec3 at = uFrom.xyz + position * .02 + (uWay.xyz + position * uWay.w) * age;
      at.y -= 4.9 * age * age;
      vShow = age < 0. || age > ${1.6.toFixed(1)} || at.y < uGrain.z ? 0. : 1.;
      gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.);
      gl_PointSize = clamp(uPixels * uGrain.x * (.6 + .8 * fract(late * 7.3)) / gl_Position.w, 1.5, 40.);
    }
  `,uO=q+`
    uniform vec3 uColour;
    in float vShow;
    void main() {
      float round = ramp(1., .7, length(gl_PointCoord * 2. - 1.));
      if (round * vShow < .05) discard;
      vec3 c = uColour * (uSunlight / PI * .8 + ambient(vec3(0., 1., 0.)));
      gl_FragColor = vec4(tone(c), round);
    }
  `,dO=[.05,.062,.06],fO=[.11,.063,.021],pO=[.4,.25,.135],mO=[.78,.75,.68],hO=[.036,.025,.013],gO=[.05,.037,.022],_O=[.8,.8,.8],vO=[.42,.29,.17],yO=[.3,.175,.09],bO=[.15,.08,.04],xO=[.35,.5,1,.4],SO=(e,t,n)=>e.map((e,r)=>W(e,t[r],n)),CO=q+`
    out vec3 vP;
    out vec2 vQ;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.);
      vP = w.xyz;
      vQ = position.xz;
      gl_Position = projectionMatrix * viewMatrix * w;
    }
  `,wO=q+`
    uniform sampler2D uNoise;
    uniform vec3 uBase, uOther;
    uniform vec4 uStir; // how much of the other colour, how unevenly, how far it is stirred, how it boils
    in vec3 vP;
    in vec2 vQ;
    void main() {
      vec3 v = normalize(vP - cameraPosition);
      float r = length(vQ);
      // clouds that the ladle draws out into a spiral
      float a = uStir.z * (1.6 - 4. * r);
      vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * vQ;
      float cloud = texture(uNoise, q * 1.7 + vec2(uTime * .013, .3)).r * .6 + texture(uNoise, q * 4.3 + .7).g * .4;
      float share = mix(uStir.x, ramp(.62 - .5 * uStir.x, .72 - .4 * uStir.x, cloud), uStir.y);
      vec3 c = mix(uBase, uOther, share);
      vec2 drift = vec2(uTime * .11, -uTime * .07);
      vec2 s = (texture(uNoise, vQ * 2.6 + drift).rg - .5) + (texture(uNoise, vQ.yx * 5.1 - drift).gb - .5);
      vec3 n = normalize(vec3(s.x * uStir.w, 1., s.y * uStir.w));
      // bubbles of the boil
      float bubble = ramp(.72, .80, texture(uNoise, vQ * 5.7 + floor(uTime * 3.) * .37).b) * uStir.w;
      c = mix(c, c * 1.5 + .03, bubble * .5);
      float shine = .012 + .35 * pow(1. - max(dot(n, -v), 0.), 5.);
      vec3 up = reflect(v, n);
      up.y = abs(up.y);
      vec3 col = c * (uSunlight / PI * max(dot(n, uSun), 0.) + ambient(n)) + shine * .6 * skyAt(up, 3.);
      gl_FragColor = vec4(tone(col), 1.);
    }
  `;function TO(e,t){let n={uBase:{value:new z(...t)},uOther:{value:new z(...t)},uStir:{value:new rr(0,0,0,0)}},r=new ms(new lc(e,32).rotateX(-Math.PI/2),o1(CO,wO,n));return r.renderOrder=.9,r.frustumCulled=!1,Object.assign(r,{paint:(e,t,r)=>{n.uBase.value.set(...e),n.uOther.value.set(...t),n.uStir.value.set(...r)}})}var EO=(e,t=22)=>new pc(e.map(([e,t])=>new R(e,t)),t);function ek(e){let[t,n]=[12,8],r=[],i=[],a=[];for(let e=0;e<=t;e++){let o=e/t,s=.0062*(1-.5*o);for(let t=0;t<=n;t++){let c=t/n*2*Math.PI;if(r.push(-.055*Math.sqrt(o)+Math.cos(c)*s,-(.12*o+.88*o*o),Math.sin(c)*s),i.push(t/n,o),e&&t){let r=e*(n+1)+t;a.push(r,r-1,r-n-1,r-1,r-n-2,r-n-1)}}}let o=new ms(c9(r,i,a),TO(1,e).material);return o.frustumCulled=!1,o}var tk=(e,t,n)=>G(t,n,e);function nk({pot:e,seat:t,fire:n}){let r=new li,i=TO(e.radius,dO);i.position.copy(e);let[a,o,s,c]=[function(){let e=new m9;e.add(EO([[1e-4,-.062],[.03,-.062],[.031,-.054],[.05,-.043],[.064,-.02],[.068,0],[.0655,.002],[.062,-.002],[.058,-.02],[.044,-.04],[1e-4,-.048]]),(e,t,n)=>SO(yO,bO,Math.hypot(e,n)<.063&&t>-.05?.5:0),null,xO,.4);let t=e.mesh({gloss:1.6}),n=TO(.0555,pO);return n.position.y=-.022,t.add(n),Object.assign(t,{tea:n})}(),function(){let e=new m9;e.add(new uc(.075,.068,.2,22,1,!0),[.5,.45,.37],null,u9,.6);for(let t of[-.098,.097])e.add(new uc(.079,.079,.014,22,1,!0),vO,Y(0,t,0),xO);e.add(new uc(.068,.068,.004,22),vO,Y(0,-.095,0),xO);let t=e.mesh(),n=TO(.0725,mO);return n.position.y=.055,t.add(n),t}(),function(){let e=new m9;e.add(new hc(.052,18,8,0,6.3,1.45,1.7),yO,Y(0,.012,0,0,0,0,[1,.85,1.15]),xO),v9(e,[[0,.01,.05,.008],[0,.05,.085,.0085],[0,.2,.17,.008],[0,.42,.285,.0095]],yO,xO,8);let t=e.mesh(),n=TO(.047,pO);return n.position.y=.006,n.scale.z=1.15,t.add(n),Object.assign(t,{tea:n})}(),function(){let e=new m9;e.plank([0,0,-.042],[0,0,.042],.084,.013,vO,{grain:xO});let t=new fc(1,2);for(let n of[-1,0,1])for(let r of[-1,0,1])e.add(t,bO,Y(n*.026,.0068,r*.026,0,0,0,[.0105,.0016,.0105]),[.2,.5,1]);return v9(e,[[0,0,.036000000000000004,.0075],[0,.004,.085,.0062],[0,.012,.13,.0092],[0,.02,.165,.0062],[0,.036,.25,.0075],[0,.05,.31,.0105]],vO,xO,8),e.mesh()}()],l=function(){let e=new m9,t=fg(8),[n,r,i]=[.062,.013,.04],a=new cc(n*2,r*2,i*2,14,3,9),{position:o}=a.attributes;for(let e=0;e<o.count;e++){let[r,i,a]=[o.getX(e),o.getY(e),o.getZ(e)],s=Math.max(0,-r-a-n*.95+.006*Math.sin(a*400+i*300)),c=.0012*(t()-.5),l=.0022*G(.004,.0015,Math.abs((r+.5)*32%1-.5)/32);o.setXYZ(e,r+s*.6+c,i-Math.sign(i)*l+c,a+s*.6+c)}return a.computeVertexNormals(),e.add(a,gO,null,[.6,.12,1,.12],.15),e.mesh()}(),[u,d]=[mO,pO].map(ek),f=function(){let e=fg(9),t=new Float32Array(330),n=new Float32Array(110);for(let r=0;r<110;r++)t.set([e()*2-1,e()*2-1,e()*2-1],r*3),n[r]=e();let r=new po;r.setAttribute(`position`,new wa(t,3)),r.setAttribute(`late`,new wa(n,1));let i={uFrom:{value:new rr(0,0,0,-99)},uWay:{value:new rr},uGrain:{value:new z},uColour:{value:new gi},uPixels:{value:1e3}},a=new nc(r,o1(lO,uO,i,{transparent:!0,depthWrite:!1}));a.frustumCulled=!1,a.renderOrder=21;let o=new R;return a.onBeforeRender=(e,t,n)=>{let r=e.getRenderTarget()?.height??e.getDrawingBufferSize(o).y;i.uPixels.value=n.projectionMatrix.elements[5]*r/2},a.throwOut=({from:e,way:t,scatter:n,size:r,lasts:a,floor:o,colour:s})=>{i.uFrom.value.set(e.x,e.y,e.z,K.uTime.value),i.uWay.value.set(t.x,t.y,t.z,n),i.uGrain.value.set(r,a,o),i.uColour.value.setRGB(...s)},a}(),p=oO(),m=new li;m.position.copy(e),m.rotation.y=-t.yaw*Math.PI/180,m.add(l,o,s,u,d),r.add(i,m,p,f);let h=()=>{for(let e of[l,a,o,s,c,u,d])e.visible=!1},g=(e,t,n,r,i,a=0,o=0,s=0)=>{e.parent!==t&&t.add(e),e.visible=!0,e.position.set(n,r,i),e.rotation.set(a,o,s)},_=new z,v=(e,t)=>{e.updateWorldMatrix(!0,!1),f.throwOut({from:_.setFromMatrixPosition(e.matrixWorld),...t})},y=``,b=(e,t)=>{y!==e&&(y=e,t())},x={leaves(t,n){let r=tk(t,0,.18)*(1-tk(t,.86,1)),i=tk(t,.2,.28)*(1-tk(t,.74,.82));g(l,m,.085+.12*(1-r)+.003*i*Math.sin(n*31),.17+.12*(1-r)+.003*i*Math.sin(n*23),.03,.5,.25,.35+.05*i*Math.sin(n*17)),i>.5&&b(`leaves`,()=>v(l,{way:S(-.42,.05,-.05),scatter:.15,size:.012,lasts:1.3,floor:e.y,colour:hO}))},milk(e,t){let n=tk(e,.08,.32)*(1-tk(e,.78,.96));g(o,m,.225,.3,0,0,0,1.52*n);let r=tk(e,.28,.36)*(1-tk(e,.74,.8));if(r>.01){g(u,m,.113,.243,0);let e=1+.12*Math.sin(t*19);u.scale.set(1.35*r*e,.243,1.35*r)}},salt(t){let n=tk(t,.1,.35)*(1-tk(t,.78,1));g(a,m,.16,.19+.04*(1-n),.03,.25,0,1.35*n),a.tea.visible=t<.72,a.tea.paint(_O,_O,[0,0,0,0]),t>.32&&b(`salt`,()=>v(a,{way:S(-.55,.05,0),scatter:.1,size:.0055,lasts:.85,floor:e.y,colour:_O}))},stir(e,t){let n=t*.55%1,r=tk(n,.45,.62)*(1-tk(n,.86,1)),i=t*4.4*(1-r),a=.095*(1-r),o=tk(n,.62,.72)*(1-tk(n,.84,.92));g(s,m,Math.cos(i)*a,-.02+.3*r,Math.sin(i)*a,0,.5,.95*o),s.tea.visible=r>.1&&o<.7,o>.25&&(g(d,m,-.04,-.02+.3*r,0),d.scale.set(1.3*o,.28*r+.01,1.3*o))},fire(t){let r=tk(t,0,.18)*(1-tk(t,.24,.42)),i=tk(t,.52,.6)*(1-tk(t,.66,.9)),a=tk(t,.86,1);g(c,m,.02,.2-.19*r+.05*i-.3*a,.3-.25*r+.5*a,.35-.75*i),t>.55&&b(`fire`,()=>{v(c,{way:S(0,.55,-.75),scatter:.22,size:.008,lasts:.1,floor:e.y-.5,colour:pO}),n.flare()})},sides(t){let n=Math.min(3,Math.floor(t*4)),r=t*4-n,i=tk(r,.38,.52)*(1-tk(r,.62,.95)),a=(n===0?1-tk(r,0,.25):0)+(n===3?tk(r,.8,1):0),o=.12+.88*i,[s,l]=[.31*Math.sin(o),-.31*Math.cos(o)];g(c,p,p.aside(.15,.42),-.3-.3*a+s,-.42+l,o,.1),r>.44&&b(`side ${n}`,()=>{let{x:t,z:n}=_.set(0,0,-1).applyQuaternion(p.quaternion),r=Math.hypot(t,n);v(c,{way:new z(t/r*3.4,3.1,n/r*3.4),scatter:.45,size:.009,lasts:.06,floor:e.y-.7,colour:pO})})},drink(e){let t=tk(e,.02,.26)*(1-tk(e,.84,1)),n=tk(e,.36,.5)*(1-tk(e,.74,.84));g(a,p,0,-.36+.2*t+.055*n,-.5+.06*n,.15+.62*n),a.tea.visible=e<.72,a.tea.paint(pO,pO,[0,0,0,.12]),a.tea.position.y=-.022-.016*tk(e,.42,.7)}};function S(e,t,n){return new z(e,t,n).applyQuaternion(m.quaternion)}function C(t,n,r){let a=e=>t.has(e)?1:n===e?r:0,o=G(.35,1,a(`leaves`)),s=G(.3,.85,a(`milk`)),c=a(`stir`),l=1-.55*c;if(!s)i.paint(dO,fO,[o,o<1?.8:0,.4*o,l]);else{let e=s*W(.62,1,c);i.paint(fO,pO,[e,1-c,5*c,l])}let u=.006*a(`fire`)+.012*a(`sides`)+.02*a(`drink`);i.position.y=e.y-u}return r.show=({step:e,done:t},n,r)=>{h(),p.follow(r),C(t,e?.id,U(e?.t??0,0,1)),e?x[e.id](e.t,n):y=``},h(),C(new Set,null,0),r}var rk={size:1.5,length:73,thick:1.35,wing:[46,12],eye:[.16,.1,.035],thorax:[.13,.065,.028],tail:e=>Math.abs(e-.06)<.05?[.1,.2,.42]:[.12,.058,.024],membrane:[.4,.22,.05,.5]},ik={size:2.1,length:36,thick:.85,wing:[21,4.6],eye:[.42,.035,.02],thorax:[.035,.034,.036],tail:e=>e<.1||e>.8?[.1,.24,.55]:[.022,.024,.028],membrane:[.5,.55,.55,.3]},ak=()=>sk(rk),ok=()=>sk(ik);function sk(e){let t=e.size/1e3,{length:n,thick:r,eye:i,thorax:a,tail:o}=e,s=new m9,c=[.25,.4,1,1],l=(e,n,r,i,a)=>s.add(new hc(1,12,9),a,Y(e*t,n*t,r*t,0,0,0,i.map(e=>e*t)),c),u=n*.17,d=-n*.24;l(0,0,d,[r*1.9,r*1.6,r*1.3],a);for(let e of[-1,1])l(e*r*1.55,r*.3,d-r*.2,[r*1.25,r*1.35,r*1.35],i);l(0,r*.2,d+u*.62,[r*2,r*2.5,u*.55],a);let f=d+u*1.02,p=n*.76;for(let e=0;e<18;e++){let n=e=>[0,(.25-.9*e*e)*r*t,(f+(p-f)*e)*t],i=e=>r*t*(.95-.35*Math.sin(Math.PI*Math.min(1,e*1.4))+(e>.85?.12:0)),a=e/18;s.rod(n(a),n(a+1/18),i(a),i(a+1/18),o(a+.5/18),c)}for(let e of[-1,1])for(let n of[.3,.5,.72]){let i=[e*r*.8*t,-r*1.6*t,(d+u*n)*t],a=[e*r*3.6*t,-r*1.4*t,(d+u*(n*1.9-.6))*t],o=[e*r*4.4*t,-r*4.4*t,(d+u*(n*2.3-.8))*t];s.rod(i,a,r*.17*t,r*.14*t,[.02,.02,.02],c),s.rod(a,o,r*.14*t,r*.08*t,[.02,.02,.02],c)}let m=new li;m.add(s.mesh());let h=ck(e.membrane),[g,_]=e.wing.map(e=>e*t);return m.wings=[0,1].flatMap(e=>[-1,1].map(n=>{let i=new ms(function(e,t,n){let r=[],i=[],a=[];for(let o=0;o<=12;o++){let s=o/12,c=t*(.16+.84*Math.sin(Math.PI*Math.min(1,s*.86+.09))**.8)*(s<1?1:.25);if(r.push(n*e*s,0,-t*.12*(1-s),n*e*s,0,c-t*.2),i.push(s,0,s,1),o){let e=o*2;a.push(e-2,e-1,e,e,e-1,e+1)}}let o=new po;return o.setAttribute(`position`,new wa(new Float32Array(r),3)),o.setAttribute(`place`,new wa(new Float32Array(i),2)),o.setIndex(a),o}(g*(e?.95:1),_*(e?1.18:1),n),h);return i.position.set(n*r*.7*t,r*2.1*t,(d+u*(e?.86:.55))*t),i.rotation.order=`YZX`,i.renderOrder=19,Object.assign(i,{side:n,pair:e}),i})),m.add(...m.wings),m.traverse(e=>{e.frustumCulled=!1}),m.fly=e=>{for(let{rotation:t,side:n,pair:r}of m.wings)t.set(0,n*(r?-.12:.1),n*.62*Math.sin(e*171+r*2.2))},m.rest=e=>{let t=Math.max(0,Math.sin(e*.9))**14*.7;for(let{rotation:e,side:n,pair:r}of m.wings)e.set(-1.5+t,n*-(1.5-t*.8),n*(.2-r*.07+t*.3))},m.fly(0),m}var ck=e=>o1(q+`
        in vec2 place;
        out vec3 vP, vN;
        out vec2 vQ;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.);
          vP = w.xyz;
          vN = mat3(modelMatrix) * vec3(0., 1., 0.);
          vQ = place;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,q+`
        in vec3 vP, vN;
        in vec2 vQ;
        void main() {
          vec3 v = normalize(vP - cameraPosition);
          vec3 N = normalize(vN);
          if (dot(N, v) > 0.) N = -N;
          // the net of veins: a few along the wing, many across
          vec2 net = vec2(vQ.x * 26., vQ.y * 6. + vQ.x * 1.5);
          net.x += .5 * mod(floor(net.y), 2.);
          vec2 cell = abs(fract(net) - .5);
          vec2 pixel = fwidth(net) + .02;
          float veins = max(ramp(.5 - pixel.x * 1.2 - .05, .5, cell.x), ramp(.5 - pixel.y * 1.2 - .05, .5, cell.y))
            * ramp(.9, .3, max(pixel.x, pixel.y));
          veins = max(veins, ramp(.10, .02, vQ.y));
          float spot = step(.80, vQ.x) * step(vQ.x, .88) * step(vQ.y, .20); // the dark mark at the front edge
          vec3 c = mix(vec3(${e.slice(0,3).join(`, `)}), vec3(.03, .022, .015), max(veins * .85, spot));
          vec3 H = normalize(uSun - v);
          float gloss = pow(max(dot(N, H), 0.), 60.);
          vec3 col = c * (uSunlight * .16 + ambient(vec3(0., 1., 0.))) + skyAt(reflect(v, N) * vec3(1., sign(reflect(v, N).y), 1.), 4.) * .12
            + uSunlight * gloss * .12;
          float a = clamp(max(${e[3].toFixed(2)}, max(veins * .8, spot)) + gloss * .4, 0., 1.);
          gl_FragColor = vec4(tone(col), a);
        }
      `,{},{side:2,transparent:!0,depthWrite:!1}),lk=[0,.06,.14,.25,.38,.52,.66,.78,.88],uk={shchuka:{up:[.006,.022,.036,.053,.064,.069,.068,.048,.03],low:[.006,.019,.034,.052,.066,.07,.062,.042,.028],wide:.66,back:[.05,.062,.02],side:[.15,.165,.05],belly:[.58,.56,.4],fin:[.34,.17,.06],eye:[.55,.42,.06],eyeAt:[.105,1.02,.034,.013],mark:2,shine:.7,dorsal:[[.66,.8,.085,.05]],anal:[.69,.8,.07,.05],tail:[.105,.55]},okun:{up:[.008,.052,.092,.137,.14,.12,.085,.05,.032],low:[.008,.042,.074,.102,.112,.105,.078,.045,.03],wide:.5,back:[.04,.058,.022],side:[.23,.235,.085],belly:[.66,.62,.5],fin:[.6,.085,.025],eye:[.6,.42,.08],eyeAt:[.085,1.05,.072,.019],mark:1,shine:.8,dorsal:[[.27,.53,.11,.03,[.1,.105,.07]],[.56,.72,.075,.03]],anal:[.62,.73,.075,.04],tail:[.115,.35]},soroga:{up:[.008,.046,.082,.116,.13,.118,.085,.05,.034],low:[.008,.041,.076,.108,.122,.112,.08,.048,.032],wide:.44,back:[.07,.085,.08],side:[.52,.55,.54],belly:[.78,.78,.74],fin:[.62,.095,.035],eye:[.72,.16,.04],eyeAt:[.075,1.2,.055,.019],mark:0,shine:1.5,dorsal:[[.45,.58,.11,.05,[.2,.13,.1]]],anal:[.66,.77,.07,.05],tail:[.12,.55]},elets:{up:[.008,.038,.066,.09,.098,.09,.068,.044,.03],low:[.008,.034,.062,.088,.096,.088,.064,.042,.028],wide:.54,back:[.06,.075,.072],side:[.54,.57,.56],belly:[.8,.8,.76],fin:[.42,.33,.2],eye:[.66,.55,.2],eyeAt:[.07,1.2,.046,.018],mark:0,shine:1.5,dorsal:[[.46,.57,.092,.05]],anal:[.67,.76,.06,.04],tail:[.105,.6]},sig:{up:[.008,.034,.062,.092,.108,.1,.074,.046,.03],low:[.006,.03,.058,.088,.104,.096,.07,.042,.028],wide:.52,back:[.045,.062,.068],side:[.56,.6,.61],belly:[.82,.83,.8],fin:[.2,.2,.19],eye:[.66,.62,.42],eyeAt:[.062,1.18,.042,.017],mark:0,shine:1.7,dorsal:[[.42,.53,.105,.05],[.765,.8,.032,.03]],anal:[.68,.77,.065,.05],tail:[.12,.62]},taimen:{up:[.01,.032,.052,.074,.086,.086,.072,.05,.034],low:[.008,.03,.052,.074,.088,.086,.07,.046,.032],wide:.66,back:[.075,.072,.058],side:[.265,.245,.195],belly:[.7,.66,.58],fin:[.5,.085,.035],eye:[.55,.46,.18],eyeAt:[.085,1,.038,.012],mark:3,shine:.9,dorsal:[[.45,.57,.085,.05,[.22,.16,.12]],[.775,.815,.036,.035]],anal:[.68,.78,.075,.05],tail:[.115,.4]}};function dk(e,t=56,n=26){let r=[],i=[],a=[],o=[],s=(e,t)=>{let n=0;for(;n<lk.length-2&&t>lk[n+1];)n++;let r=Math.min(1,Math.max(0,(t-lk[n])/(lk[n+1]-lk[n]))),i=t=>e[Math.min(e.length-1,Math.max(0,t))],[a,o,s,c]=[i(n-1),i(n),i(n+1),i(n+2)];return Math.max(.002,o+.5*r*(s-a+r*(2*a-5*o+4*s-c+r*(3*(o-s)+c-a))))};for(let c=0;c<=t;c++){let l=.88*(c/t)**1.15,u=s(e.up,l),d=s(e.low,l),f=(u+d)/2*e.wide*(1+.35*Math.max(0,1-l/.22));for(let e=0;e<=n;e++){let t=-Math.PI+e/n*2*Math.PI,s=Math.cos(t);if(r.push(s>0?s*u:s*d,-l,Math.sin(t)*f),i.push(l,t,0,0),a.push(0,0,0),c&&e){let t=c*(n+1)+e;o.push(t,t-1,t-n-1,t-1,t-n-2,t-n-1)}}}let c=(t,n,s,c=e.fin)=>{let l=r.length/3;for(let e=0;e<=t;e++){let u=e/t;if(r.push(...n(u),...s(u)),i.push(0,0,1,u*1.3,0,1,1,u*1.3+.001),a.push(...c,...c),e){let t=l+e*2;o.push(t-2,t-1,t,t,t-1,t+1)}}},l=(e,t)=>([n,r,i,a,o])=>c(9,i=>[e*s(t,n+(r-n)*i)*.92,-(n+(r-n)*i),0],o=>[e*(s(t,n+(r-n)*o)+i*(o<.2?.35+.65*o/.2:1-.66*(o-.2)/.8)),-(n+(r-n)*o+a*(.4+.6*o)),0],o);e.dorsal.forEach(l(1,e.up)),l(-1,e.low)(e.anal);let[u,d]=e.tail,f=s(e.up,.86);for(let e of[1,-1])c(8,t=>[e*f*t*.9,-.865,0],t=>[e*(f*.2+u*t**.9),-(.865+.135*(1-d*(1-t)**1.3)),0]);for(let t of[1,-1])for(let[n,r,i,a]of[[.235,2.15,.115,.045],[.47,2.75,.09,.045]]){let o=Math.cos(r)*s(e.low,n),l=t*Math.sin(r)*s(e.low,n)*e.wide;c(5,e=>[o+a*.5*(e-.5),-n-.01,l],e=>[o-.045+a*1.3*(e-.5),-n-i*(1-.35*Math.abs(e-.3)),l+t*.038])}let p=new po;return p.setAttribute(`position`,new wa(new Float32Array(r),3)),p.setAttribute(`body`,new wa(new Float32Array(i),4)),p.setAttribute(`tint`,new wa(new Float32Array(a),3)),p.setIndex(o),p.computeVertexNormals(),p}var fk=e=>`vec3(${e.map(e=>e.toFixed(3)).join(`,`)})`,pk=(e,t=0)=>o1(q+`
        uniform float uPhase;
        in vec4 body;
        in vec3 tint;
        out vec3 vP, vN, vC;
        out vec4 vB;
        void main() {
          vec3 q = position;
          float s = -q.y;
          q.z += sin(uTime * 7. - s * 5. + uPhase) * .030 * ramp(.25, 1., s)
            * (.4 + .6 * sin(uTime * .9 + uPhase));
          vec4 w = modelMatrix * vec4(q, 1.);
          vP = w.xyz;
          vN = mat3(modelMatrix) * normal;
          vB = body;
          vC = tint;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,q+`
        uniform sampler2D uNoise;
        in vec3 vP, vN, vC;
        in vec4 vB;
        void main() {
          vec3 ray = vP - cameraPosition;
          float dist = length(ray);
          vec3 v = ray / dist;
          vec3 N = normalize(vN);
          vec3 c;
          if (dot(N, v) > 0.) N = -N;
          float s = vB.x;
          float a = abs(vB.y);
          float u = cos(a);
          float shine = ${e.shine.toFixed(2)};
          if (vB.z > .5) {
            c = vC * (.50 + .75 * pow(abs(sin(vB.w * 34.)), 1.5));
            shine = .2;
          } else {
            vec4 n = texture(uNoise, vec2(s * 1.3, vB.y * .21));
            c = mix(${fk(e.belly)}, ${fk(e.side)}, ramp(-.95, -.40, u));
            c = mix(c, ${fk(e.back)}, ramp(.10, .80, u + (n.g - .5) * .4));
            // scales
            vec2 sc = vec2(s * 95., vB.y * 11.);
            sc.x += .5 * mod(floor(sc.y), 2.);
            vec2 f = fract(sc) - .5;
            c *= mix(1., .72 + .5 * ramp(.55, .1, length(f + vec2(.25, 0.))), ramp(.20, .25, s));
            ${e.mark===1?`float bar = ramp(.0, .75, sin((s - .25) * 50. + (n.r - .5) * 3.)) * ramp(-.62, .05, u) * ramp(.21, .26, s) * ramp(.90, .85, s); c *= mix(1., .24, bar);`:``} ${e.mark===2?`vec2 g = vec2(s * 25., a * 5.4); g.x += .5 * mod(floor(g.y), 2.) + n.r; vec2 h = (fract(g) - .5) * vec2(.8, 1.35); c = mix(c, vec3(.60, .57, .25), ramp(.115, .05, dot(h, h)) * ramp(-.80, -.45, u) * ramp(.86, .5, u) * ramp(.17, .24, s) * .85);`:``} ${e.mark===3?`vec2 g = vec2(s * 33., a * 7.); g.x += .5 * mod(floor(g.y), 2.) + n.r * 1.5; vec2 h = fract(g) - .5; c = mix(c, vec3(.022, .020, .018), ramp(.055, .02, dot(h, h)) * ramp(-.35, .1, u) * step(.42, fract(sin(dot(floor(g), vec2(12.9, 78.2))) * 437.5)) * .9); c = mix(c, vec3(.42, .13, .07), ramp(.70, .90, s) * .65);`:``}
            // gill cover
            c *= 1. - .55 * exp(-pow((s - ${(e.eyeAt[0]+.115).toFixed(3)} - .020 * cos(a)) / .0045, 2.)) * ramp(.75, .3, u);
            // mouth
            c = mix(c, vec3(.03, .02, .015), ramp(.10, .04, abs(a - 1.72 - s * 1.5)) * ramp(${(e.eyeAt[0]*.95).toFixed(3)}, ${(e.eyeAt[0]*.8).toFixed(3)}, s) * .9);
            float e = length(vec2(s - ${e.eyeAt[0].toFixed(3)}, (a - ${e.eyeAt[1].toFixed(2)}) * ${e.eyeAt[2].toFixed(3)}));
            float r = ${e.eyeAt[3].toFixed(4)};
            c = mix(c, ${fk(e.eye)}, ramp(r, r * .85, e));
            c = mix(c, vec3(.004), ramp(r * .60, r * .48, e));
            shine = mix(shine, 2.2, ramp(r, r * .8, e));
          }
          vec3 H = normalize(uSun - v);
          vec3 q = reflect(v, N);
          q.y = abs(q.y);
          float d = max(dot(N, uSun), 0.);
          float gloss = pow(max(dot(N, H), 0.), 70.) * .16 * shine;
          float F = (.05 + .45 * pow(clamp(1. + dot(N, v), 0., 1.), 4.)) * min(shine, 1.4);
          vec3 col = uDeep > .5
            // the light comes from above, scattered by the water; the sides flash when the fish turns
            ? c * (uSunInWater * .10 * (.55 + .45 * N.y) + 1.2 * ambient(N)) + vec3(.22, .32, .20) * uInWater * F * (.4 + .6 * N.y)
            : c * (uSunlight / PI * d + ambient(N)) + uSunlight * gloss + skyAt(q, 4.) * F;
          gl_FragColor = vec4(tone(uDeep > .5 ? hazed(col, v, dist) : col), 1.);
        }
      `,{uPhase:{value:t}},{side:2}),mk=new Map,hk=new Map,gk=new z(0,1,0);function _k(e,t,n){let r=function(e,t){hk.has(e)||hk.set(e,dk(uk[e],22,14));let n=new ms(hk.get(e),pk(uk[e],t));return n.frustumCulled=!1,n.renderOrder=.8,n}(e,n),i=new z,a=new z,o=new z,s=new cr;return r.scale.setScalar(t),r.phase=n,r.swimAlong=(e,t,n)=>{i.set(e,t,n).normalize(),o.crossVectors(gk,i).normalize(),a.crossVectors(i,o),r.quaternion.setFromRotationMatrix(s.makeBasis(a,i,o))},r}var vk=q+`
    uniform vec4 uBurst; // x, z, when, how strong
    uniform float uPixels; // of a metre one metre away
    out float vShow;
    void main() {
      float age = uTime - uBurst.z;
      vec3 at = position * uBurst.w * age;
      at.y -= 4.9 * age * age;
      at += vec3(uBurst.x + position.x * .06, 0., uBurst.y + position.z * .06);
      vShow = at.y < 0. ? 0. : ramp(${1.2.toFixed(1)}, .3, age);
      gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.);
      gl_PointSize = clamp(uPixels * (.018 + .05 * pow(fract(position.x * 91.7), 3.)) / gl_Position.w, 1.5, 24.);
    }
  `,yk=q+`
    in float vShow;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float round = ramp(1., .55, length(p));
      if (round * vShow < .02) discard;
      // light from the sky, and a spark of the sun
      vec3 c = ambient(vec3(0., 1., 0.)) * 1.2 + uSunlight * (.06 + .30 * ramp(.5, .1, length(p + vec2(.3, .3))));
      gl_FragColor = vec4(tone(c), round * vShow * .75);
    }
  `,bk=q+`
    out vec2 vQ;
    out float vFlare;
    void main() {
      vec4 seen = modelViewMatrix * vec4(0., 0., 0., 1.);
      float away = length(seen.xyz);
      float beat = fract(uTime / 3.1);
      vFlare = (ramp(0., .07, beat) * ramp(.30, .07, beat) + .5 * ramp(.36, .41, beat) * ramp(.58, .41, beat))
        * ramp(110., 60., away) * ramp(.8, 2.5, away);
      vQ = position.xy * 2.;
      // no smaller on the screen when it is far
      seen.xy += position.xy * max(.42, away * .05) * (.5 + .5 * vFlare);
      // far away it rises out of the grass, which would hide it
      seen.xyz += mat3(viewMatrix) * vec3(0., min(.7, away * .03), 0.);
      gl_Position = projectionMatrix * seen;
      vec4 nearer = projectionMatrix * vec4(seen.xyz * (1. - min(.3, away * .012)), 1.);
      gl_Position.z = nearer.z / nearer.w * gl_Position.w;
    }
  `,xk=q+`
    in vec2 vQ;
    in float vFlare;
    void main() {
      vec2 q = abs(vQ);
      float rays = max(0., 1. - q.x) * exp(-q.y * 26.) + max(0., 1. - q.y) * exp(-q.x * 26.);
      float glow = .8 * exp(-dot(vQ, vQ) * 16.);
      float edge = ramp(1., .7, length(vQ));
      gl_FragColor = vec4(vec3(1., .82, .42) * (rays + glow) * edge * vFlare, 1.);
    }
  `;function Sk(){let e=new ms(new mc(1,1),o1(bk,xk,{},{transparent:!0,depthWrite:!1,blending:2}));return e.renderOrder=6,e.frustumCulled=!1,e1(e,!1),e}var Ck=[.83,.47,.085],wk=[.12,.06,.012],Tk=[.12,.6,1,.3];function Ek(e,[t,n],r,i,a,o){let s=[];for(let e=0;e<=8;e++){let c=(i+a*e/8)*H,l=r*(1-.055*e);s.push([t+Math.cos(c)*l,n+Math.sin(c)*l,.02,o*(1-.06*e)])}v9(e,s,Ck,Tk,8,2)}function eA(e){let t=t=>v9(e,t,Ck,Tk,14,5);t([[-.72,.02,0,.1],[-.5,0,0,.21],[-.12,.02,0,.17],[.26,.05,0,.22],[.46,.27,0,.13],[.58,.46,0,.1],[.74,.5,0,.09],[.98,.42,0,.055]]),t([[.3,-.05,.02,.12],[.56,-.2,.03,.07],[.3,-.31,.03,.045],[.02,-.31,.03,.04]]),t([[-.5,-.06,.02,.14],[-.24,-.2,.03,.08],[-.52,-.32,.03,.05],[-.1,-.36,.03,.04]]),Ek(e,[-.5,.02],.13,30,300,.022),Ek(e,[.26,.06],.13,200,300,.022),e.add(new hc(.03,10,8),wk,Y(.68,.53,.08),Tk)}var tA={deer(e){eA(e),v9(e,[[.62,.56,0,.045],[.42,.68,0,.045],[0,.52,0,.042],[-.4,.46,0,.038],[-.82,.42,0,.02]],Ck,Tk,10,5);for(let t=0;t<5;t++)Ek(e,[.3-t*.25,.71-t*.05],.115-t*.008,-80,290,.034);Ek(e,[.78,.7],.09,200,-270,.03)},panther(e){let t=[];for(let e=0;e<=12;e++){let n=e/12,r=(150-330*n)*H,i=.5-.1*(1-n),a=.04+.16*Math.sin(Math.min(1,n*1.5)*90*H)-.05*Math.max(0,n-.8)*5;t.push([Math.cos(r)*i,Math.sin(r)*i,0,a])}v9(e,t,Ck,Tk,14,3),e.add(new hc(.19,20,14),Ck,Y(-.52,.2,.04,0,0,.5,[1.15,1,.8]),Tk),e.add(new hc(.1,16,12),Ck,Y(-.42,.38,.05,0,0,.5,[1,1.1,.8]),Tk);for(let[t,n,r]of[[-.55,.23,.055],[-.4,.42,.035],[-.67,.12,.06]])e.add(new gc(r,.017,8,20),Ck,Y(t,n,.17),Tk),e.add(new hc(r*.8,10,8),wk,Y(t,n,.14,0,0,0,[1,1,.5]),Tk);for(let[t,n,r]of[[-.08,-.12,60],[.14,.08,130],[.33,-.36,10],[.36,.33,100]])Ek(e,[t,n],.095,r,310,.032)},horse(e){eA(e);for(let t=0;t<7;t++){let n=t/6,[r,i]=[.18+.34*n,.3+.27*n];e.rod([r,i,0],[r-.12,i+.1,0],.035,.022,Ck,Tk)}e.rod([.56,.54,.02],[.56,.7,.02],.045,.008,Ck,Tk),v9(e,[[-.68,.08,0,.05],[-.86,.05,0,.055],[-.92,-.15,0,.045],[-.86,-.34,0,.012]],Ck,Tk,10,4)},torc(e){for(let t of[0,180]){let n=[];for(let e=0;e<=90;e++){let r=(-65+310*e/90)*H,i=(e*32+t)*H,a=.62+.05*Math.cos(i);n.push([Math.cos(r)*a,Math.sin(r)*a,.05*Math.sin(i),.055])}v9(e,n,Ck,Tk,8,1)}for(let t of[-65,245]){let[n,r]=[Math.cos(t*H)*.62,Math.sin(t*H)*.62];e.add(new hc(.13,18,14),Ck,Y(n,r,0),Tk)}}},nA={page:{title:`Азас хөл`,intro:`Рельеф настоящий, а лес, глубины и места пока условные.`,view:`Озеро Азас, вид глазами игрока`,sound:`Звук`,speed:`{fps} кадров/с`,speedAndSharpness:`{fps} кадров/с, чёткость {percent}\xA0%`},answers:{next:`Дальше`,understood:`Понятно`,close:`Закрыть`},pause:{open:`Пауза`,hint:`Пауза (Esc)`,begin:`Начать`,resume:`Продолжить`,go:`Отправиться сюда`},controls:{title:`Управление`,go:`Идти, грести и плыть. Держите, и шаг перейдёт в бег`,turn:`Поворачивать`,mouse:`Мышь`,look:`С зажатой кнопкой смотреть вокруг. На трекпаде хватит двух пальцев`,wheel:`Колесо`,wheelDoes:`Камера ближе или дальше, вплоть до вида из глаз`,act:`Большая кнопка: удочка, костёр, бинокль`,others:`Лодка или берег, купание, фото`,stick:`Круг слева`,stickDoes:`Идти, грести и поворачивать. До упора вперёд, и шаг перейдёт в бег`,finger:`Палец`,fingerDoes:`Ведите по экрану, чтобы смотреть вокруг`,pinch:`Два пальца`,buttons:`Кнопки`,buttonsDo:`Появляются справа, когда есть что делать`,aside:`Шаг в сторону`,hurry:`Ускориться на 8 секунд. Потом надо отдышаться`,space:`Пробел`,postures:`Красться, сесть, лечь и смотреть на небо`,round:`Круглые кнопки`,roundDo:`Прыгнуть, ускориться, присесть, лечь, помахать, станцевать`,gestures:`Помахать, поклониться, хлопать, радоваться, танцевать, танец орла`},loading:{files:`Загружаем рельеф и небо`,trees:`Рисуем деревья`,forest:`Сажаем тайгу`,noFiles:`Файлы сцены не загрузились. Обновите страницу.`,noStart:`Сцена не запустилась. Нужен браузер с WebGL 2: свежий Chrome, Safari, Edge или Firefox.`,noSky:`Небо не загрузилось, попробуйте ещё раз`},map:{chart:`Карта озера с местами старта`,places:`Места старта`,reserve:`заповедник`,mini:`Мини-карта`,toLarge:`Мини-карта, открыть большую`},places:{ostrova:{name:`Два острова`,story:`Открытая вода между островами. Здесь можно рыбачить, лучше на заре: берут щука, окунь, сиг, а иногда таймень. Над водой кружит орлан.`},kuvshinki:{name:`Залив кувшинок`,story:`Заповедная часть озера. Искупайтесь, нырните к рыбам под листьями, а потом замрите, и рядом сядет стрекоза. Кувшинки снимают на фото, а рвать их нельзя.`},zavod:{name:`Бобровая заводь`,story:`Устье реки Азас. На берегу тувинский бобр грызёт берёзу. Подбирайтесь, пока он занят, и замирайте, когда он поднимет голову: спугнёте, и он уйдёт под воду.`},gora:{name:`Смотровая гора`,story:`Тропа через кедрач ведёт на край плато, 178 метров над водой. Наверху площадка с биноклем и оваа с лентами, а у тропы стоят доски с рассказами.`},stoibishche:{name:`Стойбище`,story:`Чумы, костёр и олени у большой воды. Сядьте к огню: чай здесь варят с молоком и солью, а за чаем рассказывают. Соль любят и олени, позовите их.`}},hours:{title:`Время и погода`,now:`Время и погода, сейчас {hour}`,morning:{name:`Утро`,line:`Туман над водой, рыба клюёт чаще`},day:{name:`День`,line:`Кувшинки раскрыты, летают стрекозы`},evening:{name:`Вечер`,line:`Закат, костёр, и бобр за работой`},rain:{name:`Дождь`,line:`Круги на воде, цветы закрыты`}},boat:{toShore:`На берег`,toBoat:`В лодку`,shoreIsFar:`Подойдите ближе к берегу`,waterIsFar:`Вода далеко, спуститесь к берегу`,boatIsFar:`До лодки {metres} м, плывите к ней`,noBoat:`Лодки рядом нет, плывите к берегу`},fishing:{cast:`Забросить удочку`,reelIn:`Смотать леску`,strike:`Подсечь!`,pull:`Тянуть`,wait:`Ждите: поплавок нырнёт, и сразу подсекайте`,shallow:`Здесь мелко. Забросьте туда, где глубже`,reeledIn:`Леска смотана`,boatMoved:`Леска смотана: лодка пошла`,late:`Не успели. Подсекайте, как только поплавок нырнёт`,fight:`Держите метку в зелёном. До рыбы {metres} м`,surge:`Рыба рвётся, отпустите!`,slack:`Леска провисла, тяните`,snapped:`Леска лопнула. Когда рыба рвётся, отпускайте`,escaped:`Рыба сошла с крючка`,grams:`{number} г`,kilograms:`{number} кг`,size:`{weight}, {length} см`,record:`Новый рекорд, раньше было {weight}.`,letGo:`Отпустить`,keep:`Взять, {sum}`,keepTaimen:`Забрать`,swimsAway:`{fish} снова в озере`,taimenSwimsAway:`Таймень ушёл в глубину. Фонд благодарит: +{sum}`,sold:`Рыба продана: +{sum}`},fish:{shchuka:{name:`Щука`,about:`Хозяйка кувшинок: стоит в листьях и ждёт мелкую рыбу.`},okun:{name:`Окунь`,about:`Полосатый хищник, ходит стаями вдоль берега.`},soroga:{name:`Сорога`,about:`Так в Сибири зовут плотву. Её узнают по красным плавникам.`},elets:{name:`Елец`,about:`Небольшая быстрая рыба чистой и холодной воды.`},sig:{name:`Сиг`,about:`Серебристая рыба глубоких и холодных озёр.`},taimen:{name:`Таймень`,about:`Самый крупный лосось сибирских рек. Он в Красной книге, поэтому его отпускают.`}},swimming:{jumpIn:`Искупаться`,water:`Вода прохладная и мягкая`,shallow:`Здесь мелко, вода по пояс`,dive:`Нырнуть`,comeUp:`Всплыть`,firstDive:`Плывите, куда смотрите. Воздуха хватит на {seconds} секунд`,air:`Воздуха на {seconds} с`,lastAir:`Пора наверх`,noAir:`Воздух кончился, всплываем`},dragonfly:{sits:`Рядом села стрекоза. Не двигайтесь, и она останется`},beaver:{busy:`Бобр занят, подбирайтесь ближе`,listens:`Бобр слушает, замрите`,dived:`Бобр хлопнул хвостом и нырнул. В следующий раз подходите тише`},lookout:{shortCut:`Сразу наверх`,read:`Прочитать`,raise:`Смотреть в бинокль`,lower:`Опустить бинокль`,zoomByMouse:`Ближе и дальше: колесо мыши или клавиши + и −`,zoomByFingers:`Ближе и дальше: разведите или сведите два пальца`,osprey:`Скопа: гнездо слева, на верхушке сухой лиственницы`,swans:`Лебеди: внизу в заливе, между полями кувшинок`,maral:`Маралы: на поляне позади площадки`,allFound:`Всех, кого видно с горы, вы уже нашли`},boards:{trail:{title:`Тропа на край плато`,text:`До смотровой площадки 280 метров и четыре лестницы. Не сходите с тропы: мох и ягодник рядом с ней растут медленно. Идите тихо, а мусор забирайте с собой, и тайга останется такой же.`},cedar:{title:`Кедр и кедровка`,text:`Три четверти лесов заповедника «Азас» кедровые, и сажает их птица. За осень одна кедровка прячет в мох до 60 килограммов орехов, а находит потом меньше половины. Из забытых кладовых поднимаются новые кедры.`},larch:{title:`Лиственница`,text:`Хвойное дерево, которое на зиму сбрасывает хвою. Живёт обычно 300–400 лет, а иногда до 900. Смола бережёт её древесину от гнили, поэтому лестницы и площадка здесь из лиственницы.`},shore:{title:`Кто живёт у воды`,text:`На Азасе гнездятся две пары орланов-белохвостов и одна пара скоп. В конце июня к воде выходят маралухи с телятами. Смотрите на них сверху, в бинокль: потревоженная птица может бросить гнездо.`}},tea:{sit:`Сесть к огню`,rise:`Встать`,justWalk:`Чтобы встать, просто идите`,listen:`Послушать рассказ`,steps:{leaves:{label:`Бросить чай`,hint:`Вода закипела. Плиточный чай крошат прямо в котёл`},milk:{label:`Подлить молока`,hint:`Чай варят минут десять, а потом забеливают молоком`},salt:{label:`Посолить`,hint:`Вместо сахара в него кладут соль`},stir:{label:`Мешать`,hint:`Чай черпают и льют обратно. Держите кнопку`},fire:{label:`Угостить огонь`,hint:`Первый чай достаётся огню`},sides:{label:`Брызнуть на четыре стороны`,hint:`Теперь очередь озера и тайги. Ложка с девятью лунками зовётся тос-карак`},drink:{label:`Выпить чай`,hint:`Гостю наливают две трети чашки и подают двумя руками`}}},stories:{fire:{title:`Огонь`,text:`Огонь в чуме кормят раньше всех. Через него не перешагивают, в него не плюют и не бросают мусор. Летом рядом разводят дымокуры: дым спасает оленей от гнуса.`},herd:{title:`Олени приходят сами`,text:`К вечеру олени возвращаются к чумам без пастуха, потому что там их ждёт соль. На них ездят верхом и возят вещи, а летом пьют их молоко. Оно жирнее коровьего, и чай с ним гуще.`},master:{title:`Хозяин места`,text:`Охотник отдаёт духу-хозяину тайги первый кусок мяса и первые брызги утреннего чая. Белых животных не трогают, а лишнего не берут.`},left:{title:`Сколько их осталось`,text:`В 1941 году в Туве держали около 19 тысяч домашних оленей, теперь их примерно три с половиной тысячи. Летом стада уходят в горы, к прохладе. К озеру они спустились только в этой игре.`}},herd:{call:`Позвать оленей солью`,putAway:`Убрать соль`,come:`Олени идут на соль. Постойте спокойно`,lick:`Олени слизывают соль с руки`,done:`Соль съели, и олени снова пасутся`},relics:{rumour:`Говорят, где-то рядом дождём вымыло древнее золото`,near:`В траве что-то блестит`,look:`Рассмотреть находку`,leave:`Важно, где и как лежит вещь: сдвинете её, и археологи этого уже не узнают.`,report:`Позвать археологов`,take:`Забрать себе`,thanks:`Археологи уже едут, фонд благодарит: +{sum}. Находок {count} из {most}, следующая ждёт в другом месте.`,allFound:`Археологи уже едут, фонд благодарит: +{sum}. Вы нашли все {most} вещи, но золото ещё будет попадаться.`,finds:{deer:{title:`Золотой олень`,text:`Олень подогнул ноги, а рога волнами лежат вдоль спины. Таких зверей носили на одежде и конской сбруе скифского времени: этой бляхе больше двух с половиной тысяч лет.`},panther:{title:`Свернувшаяся пантера`,text:`Хищник свёрнут в кольцо, нос у хвоста. Это один из самых узнаваемых образов раннего звериного стиля. В кургане Аржаан-2 одну только накидку украшали около 2\xA0500 золотых кошек.`},horse:{title:`Золотой конь`,text:`Конь был для кочевника и дорогой, и домом, и богатством. Бляхи с конями, оленями и барсами лежали и в кургане Аржаан-2. Его не разграбили за две с лишним тысячи лет.`},torc:{title:`Золотая гривна`,text:`Гривну носили на шее, и массивная золотая доставалась только самым знатным. Такую нашли у мужчины, которого похоронили в кургане Аржаан-2 в VII веке до нашей эры.`}}},hunt:{seeTin:`На пне у костра блестит старая жестянка`,openTin:`Открыть жестянку`,reread:`Перечитать письмо`,readLetter:`Прочитать письмо`,tin:{title:`Жестянка из-под чая`,text:`Её возят со стойбища на стойбище уже сто лет. Внутри сложенный листок, исписанный по-русски. Адреса на нём нет, только имя: Анне.`},letter:{title:`Сентябрь 1926 года`,text:`Аннушка, пишу с Азаса, дальше мне хода нет. Лето мыл золото на Харале и намыл сорок золотников, ровно столько за вас и просят.

От самого прииска за мной идут трое. Кто-то из своих сказал им, что я иду не пустой. С собой золото не понесу: и его отнимут, и вас не отпустят.`},hiding:{title:`Где искать`,text:`Спрятал на большом острове, на южном мысу. Там сухая лиственница с моим затёсом. От неё шагов\xA0{steps}, на {side}, под плоским камнем.

Сандак свезёт тебе это письмо, верь ему как мне. Отдай им всё до крупинки, лишь бы тебя и детей не тронули. А я уведу этих троих в тайгу. Жив буду, приду.

Твой Степан`},goToIsland:`Большой остров у места «Два острова», мыс на его южном конце`,count:`От лиственницы: {side}, шагов\xA0{steps}. В письме: {goalSide}, шагов\xA0{goalSteps}`,lift:`Поднять камень`,empty:`Под этим камнем только мох. Отсчитайте шаги ещё раз`,lookIn:`Заглянуть в котелок`,kettle:{title:`Котелок под камнем`,text:`Золото на месте, все сорок золотников. Сверху лежит ещё одно письмо, и почерк в нём уже другой.`},rescue:{title:`Июнь 1927 года`,text:`Кто найдёт этот котелок, знай, чем дело кончилось.

Сандак золота не взял и ждать не стал. Прошёл с оленями через Саяны и ночью вывел из деревни меня и детей. Бандиты пришли за выкупом в пустую избу.

Степан водил тех троих по тайге, пока не лёг снег. Двое повернули назад, а третий провалился под лёд. Степан мог уйти, а он его вытащил.`},ending:{title:`Чем кончилось`,text:`Тот третий и сказал, кто нас продал: Савелий, с которым Степан всё лето ел из одного котелка. Вот из этого.

К стойбищу Степан вышел в декабре. Зиму мы прожили в чуме у Сандака. Весной пришли за золотом, посидели над ним и положили камень обратно. За золото нас чуть не убили, а спасли даром.

Нашёл, так пусти его на доброе дело.

Анна`},choice:{title:`Сорок золотников`,text:`Это около 170 граммов золота и два письма, которым сто лет. Вместе они рассказывают больше, чем каждая вещь отдельно.`},give:`Отдать в музей`,take:`Забрать себе`,thanks:`Золото и оба письма теперь лежат в музее рядом. Вам выплатили долю нашедшего, {sum}: часть можно дать фонду «Помоги озеру» в книге озера.`},sides:{n:`север`,ne:`северо-восток`,e:`восток`,se:`юго-восток`,s:`юг`,sw:`юго-запад`,w:`запад`,nw:`северо-запад`},book:{button:`Книга озера {filled}/{size}`,title:`Книга озера`,toFill:`Снимайте редких жителей озера: за первый снимок фонд платит.`,isFull:`Книга собрана. Спасибо, что бережёте Азас.`,records:`Рекорды: {list}.`,fund:`В фонде «Помоги озеру» от вас {sum}. Фонд и суммы игровые.`,give:`Дать фонду {sum}`,thanks:`Спасибо. Озеру станет легче`,noMoney:`Денег пока не хватает`,takePhoto:`Снять фото: {what}`,firstPhoto:`Снимок в книге озера. Фонд платит за него {sum}.`,newPhoto:`Новый снимок заменил старый в книге озера.`,newPage:`Новая страница в книге озера. За чаем есть что послушать.`,afterTea:`За чаем есть что послушать.`},sights:{beaverwork:{title:`Бобр за работой`,label:`бобр за работой`,where:`Бобровая заводь, если подобраться тихо`,text:`Бобр ест кору берёзы и ивы, а ветки прячет под водой на зиму: семья запасает до 60–80 кубометров. Работает он в сумерках и всё время слушает. Удар хвостом по воде предупреждает своих, и все ныряют.`},beaver:{title:`Тувинский бобр`,label:`бобр`,where:`Бобровая заводь`,text:`По-тувински сарыг кундус. Коренная семья этих бобров живёт только на реке Азас. В начале 1960-х их оставалось не больше 25, в 2020 году насчитали 150–170. Они роют норы, а плотин почти не строят.`},eagle:{title:`Орлан-белохвост`,label:`орлан`,where:`Два острова, Смотровая гора`,text:`Размах крыльев больше двух метров. В заповеднике «Азас» он живёт рядом со скопой и чёрным аистом: все они в Красной книге.`},osprey:{title:`Скопа`,label:`скопа`,where:`Смотровая гора, в бинокль`,text:`Ест только свежую рыбу: складывает крылья, падает в воду и порой уходит в неё целиком. На Азасе гнездится одна пара, её гнездо служит много лет. Скопа занесена в Красную книгу России.`},swans:{title:`Лебеди-кликуны`,label:`лебеди`,where:`Залив под Смотровой горой, в бинокль`,text:`Летом лебедь-кликун на Азасе большая редкость. Пара держится вместе много лет, а серые птенцы станут совсем белыми только на третий год.`},maral:{title:`Маралуха с телёнком`,label:`маралы`,where:`Поляна за Смотровой горой`,text:`Маралы это таёжные благородные олени, рога носят только самцы. Телёнок рождается пятнистым, и пятна прячут его в траве и солнечных бликах. В конце июня матери приводят телят к озеру.`},ovaa:{title:`Оваа`,label:`оваа`,where:`Смотровая гора`,text:`Камни и ленты в честь хозяев места. У оваа ведут себя тихо, ничего не берут и не ломают.`},chum:{title:`Чумы тоджинцев`,label:`чумы`,where:`Стойбище`,text:`Тоджинцы веками пасут оленей в этой тайге. Летом чум крыли берестой, зимой шкурами, а кочуя, увозили с собой почти всё.`},reindeer:{title:`Северные олени`,label:`олень`,where:`Стойбище`,text:`У северных оленей рога носят и самцы, и самки: у других оленей так не бывает. Тувинские олени крупные, на них ездят верхом. К человеку они идут за солью.`},lily:{title:`Кувшинка чисто-белая`,label:`кувшинка`,where:`Залив кувшинок`,text:`Цветёт с конца июня до середины июля. Раскрывается днём, а в холод и ненастье остаётся бутоном. В Туве растёт только на Азасе и занесена в Красную книгу республики.`},dragonfly:{title:`Красноглазка-наяда`,label:`стрекоза`,where:`Залив кувшинок днём, если замереть`,text:`Самец сидит на листе кувшинки и стережёт свой кусочек воды. Его детство прошло на дне, среди стеблей. На Азасе этих стрекоз находили энтомологи.`},shoal:{title:`Сорога под листьями`,label:`стая сороги`,where:`Залив кувшинок, под водой`,text:`Под кувшинками тень и тишина. Здесь держатся стаи сороги, а между стеблями неподвижно стоит щука и ждёт.`},tea:{title:`Чай у огня`,where:`Стойбище, у костра`,text:`Плиточный чай, молоко и соль. Первым угощают огонь, потом все четыре стороны, и только после этого пьют сами.`},taimen:{title:`Отпущенный таймень`,where:`Два острова`,text:`Царь-рыба сибирских рек. Вы вернули его в озеро, и он ещё вырастет.`},relic:{title:`Скифское золото`,where:`Блестит в траве, каждый раз в новом месте`,text:`Находку забрали археологи. Настоящее золото из кургана Аржаан-2, больше 20 килограммов, хранит Национальный музей в Кызыле. А эта находка у Азаса придумана для игры.`},hoard:{title:`Золото Степана`,where:`Стойбище: жестянка на пне у костра`,text:`Степан, Анна и Сандак придуманы, а прииск на Харале был. К 1925 году там мыли золото до 600 человек, и до 1927 года на прииске не было никакой законной власти.`}},law:{pick:`Сорвать кувшинку`,noFishing:`Заповедник: рыбачить нельзя`,fines:`Штраф {count} из {most}`,fine:`Штраф {sum}`,toFund:`Деньги ушли в фонд «Помоги озеру». Второй штраф закончится арестом.`,wasted:`ПОТРАЧЕНО`,arrest:`{what}. Это второй штраф, и инспектор вас задержал.`,againIn:`Заново через {seconds}`,again:`Начать заново`,reserve:`В настоящем заповеднике за такое тоже отвечают: статья\xA08.39 КоАП, штраф от 3\xA0000 до 4\xA0000\xA0₽, а за серьёзный вред статья\xA0262 УК\xA0РФ.`,redBook:`За редкие виды отвечают и вне заповедника: статья\xA08.35 КоАП, штраф от 2\xA0500 до 5\xA0000\xA0₽.`,heritage:`Древности и клады с исторической ценностью принадлежат государству: статья 233 ГК РФ, нашедшему платят вознаграждение. За раскопки без разрешения штрафуют по статье 7.15 КоАП. Сам штраф за утаённую находку есть только в игре.`},offences:{beaver:{what:`Вы сбили бобра`,why:`Он цел и нырнул в нору. Тувинских бобров всего около 160, поэтому рядом с ними идут на малом ходу.`},lily:{what:`Вы сорвали кувшинку`,why:`Белая кувшинка в Красной книге Тувы. В республике она растёт только на Азасе, и сорванный цветок обратно не поставить.`},reserve:{what:`Вы забросили удочку в заповеднике`,why:`Восточная треть озера входит в заповедник «Азас». Ловить рыбу здесь нельзя, а у двух островов можно.`},taimen:{what:`Вы забрали тайменя`,why:`Таймень в Красной книге. Если он попался на крючок, по закону его отпускают.`},treasure:{what:`Вы утаили древнее золото`,why:`В чужом кармане оно просто металл. В музее его увидят все, а археологи узнают, кто его сделал и как оно сюда попало.`}},voices:{diver:`Слышите? Это чернозобая гагара кричит над озером`,crane:`Слышите? Это трубит серый журавль`,swan:`Слышите? Это перекликаются лебеди-кликуны`,osprey:`Слышите? Это скопа у своего гнезда`,sandpiper:`Слышите тонкий свист у воды? Это кулик перевозчик`,mallard:`Слышите? В заводи крякает дикая утка, кряква`,teal:`Слышите короткий свист? Это чирок-свистунок, совсем маленькая утка`,snipe:`Слышите? Так тикает в траве бекас`,cuckoo:`Слышите? Кукушка`,orientalCuckoo:`Слышите глухое «ду-ду»? Это глухая кукушка, её дом в тайге`},moves:{leap:`Прыгнуть`,hurry:`Ускориться`,posture:`Присесть, лечь, помахать, станцевать`,low:`Присесть`,sit:`Сесть`,lie:`Лечь и смотреть на небо`,tired:`Отдышитесь ещё {seconds} с`,wave:`Помахать`,bow:`Поклониться`,clap:`Хлопать`,cheer:`Радоваться`,dance:`Танцевать`,eagle:`Танец орла`},hero:{title:`Герой`,done:`Готово`,any:`Случайный`,reset:`Сбросить`,own:`свой вариант`,nothing:`нет`,before:`назад`,after:`дальше`,ownColour:`Свой цвет`,colourNumber:`Цвет {number}`,faceNumber:`{number} из {count}`,pages:{body:`Тело`,face:`Лицо`,hair:`Волосы`,clothes:`Одежда`},units:{cm:`{count} см`,years:`{count}`},sex:`Пол`,sexes:{female:`Женщина`,male:`Мужчина`},gait:`Походка`,gaits:{walk:`Обычная`,march:`Чёткая`,stroll:`Весёлая`,glide:`Плавная`},height:`Рост`,age:`Возраст`,muscle:`Мышцы`,weight:`Полнота`,skin:`Кожа`,eyes:`Глаза`,brows:`Брови`,face:`Лицо`,hair:`Причёска`,outfit:`Наряд`,outfits:{road:`Дорожный`,casual:`Обычный`,city:`Городской`,sport:`Спортивный`,summer:`Летний`,warm:`Тёплый`,fishing:`Рыбацкий`,tuvan:`Тувинский`},top:`Верх`,bottom:`Низ`,shoes:`Обувь`,hat:`Голова`,colour:`Цвет`,second:`Второй цвет`,sash:`Пояс`,groups:{figure:`Фигура`,shape:`Форма лица`,eyes:`Глаза и брови`,nose:`Нос`,mouth:`Рот`,ears:`Уши`},sliders:{shoulders:`Плечи`,waist:`Талия`,hips:`Бёдра`,arms:`Длина рук`,legs:`Длина ног`,neck:`Длина шеи`,faceWidth:`Ширина лица`,faceFullness:`Щёки`,forehead:`Лоб`,cheekbones:`Скулы`,jaw:`Челюсть`,chinWidth:`Ширина подбородка`,chinLength:`Длина подбородка`,chinForward:`Подбородок вперёд`,eyeSize:`Размер глаз`,eyeOpen:`Разрез глаз`,eyeTilt:`Наклон глаз`,eyeDistance:`Расстояние между глазами`,eyeFold:`Складка века`,browHeight:`Высота бровей`,browTilt:`Наклон бровей`,noseLength:`Длина носа`,noseWidth:`Ширина носа`,noseForward:`Нос вперёд`,noseBridge:`Горбинка`,noseTip:`Кончик носа`,mouthWidth:`Ширина рта`,mouthHeight:`Высота рта`,mouthCorners:`Уголки рта`,upperLip:`Верхняя губа`,lowerLip:`Нижняя губа`,earSize:`Размер ушей`,earWing:`Оттопыренность`},things:{crop:`Гладкая`,short:`Короткая`,tousled:`Лохматая`,fringe:`С чёлкой`,curls:`Кудри`,bob:`Каре с чёлкой`,square:`Каре`,tail:`Хвост`,braid:`Коса`,long:`Длинные`,tee:`Футболка`,tank:`Майка`,jumper:`Свитер`,hoodie:`Худи`,shirt:`Рубашка`,plaid:`Клетчатая рубашка`,denim:`Джинсовая рубашка`,jacket:`Куртка`,puffer:`Пуховик`,dress:`Платье`,overall:`Комбинезон`,robe:`Халат тон`,jeans:`Джинсы`,slim:`Узкие джинсы`,trousers:`Брюки`,joggers:`Спортивные штаны`,leggings:`Леггинсы`,shorts:`Шорты`,sweatshorts:`Спортивные шорты`,skirt:`Юбка`,sneakers:`Кроссовки`,keds:`Кеды`,shoes:`Туфли`,boots:`Ботинки`,rubber:`Резиновые сапоги`,idik:`Сапоги идик`,cap:`Кепка`,beanie:`Вязаная шапка`,panama:`Панама`,fedora:`Шляпа`,bort:`Шапка бөрт`}}},rA={ru:{name:`Русский`,texts:nA},tyv:{name:`Тыва дыл`,texts:cA(nA,{page:{title:`Азас хөл`,intro:`Даглар биле хөлдүң хевири шын, а арга, сугнуң ханызы болгаш черлер ам дээрезинде чогаадып каан.`,view:`Азас хөл, ойнакчының көрүп турары`,sound:`Үн`,speed:`{fps}\xA0кадр/с`,speedAndSharpness:`{fps}\xA0кадр/с, шынары {percent}\xA0%`},answers:{next:`Улаштыр`,understood:`Билдим`,close:`Хаар`},pause:{open:`Пауза`,hint:`Пауза (Esc)`,begin:`Эгелээр`,resume:`Уламчылаар`,go:`Бо черже баар`},controls:{title:`Канчаар ойнаарыл`,go:`Кылаштаар, эжер, эштир. Тудуп туруңар, ынчан маңнап эгелээр`,turn:`Солагай, оң талаже долганыр`,mouse:`Күске`,look:`Кнопказын баскаш, шимчедир: долгандыр көөр. Трекпадка ийи салаа четчир`,wheel:`Дугуй`,wheelDoes:`Камераны чоокшуладыр азы ырадыр`,act:`Улуг кнопка: сыырткыыш, одаг, дуран`,others:`Хеме азы эрик, эштир, чурукка тырттырар`,stick:`Төгерик`,stickDoes:`Солагай талада: кылаштаар, эжер, долганыр. Бурунгаар төнчүзүнге чедир идиңер, ынчан маңнап эгелээр`,finger:`Салаа`,fingerDoes:`Экранга шимчедирге, долгандыр көөр`,pinch:`Ийи салаа`,buttons:`Кнопкалар`,buttonsDo:`Кылыр чүве бар болза, оң талада көстүп кээр`,aside:`Солагай, оң талаже базар`,hurry:`8 секундада дүргедээр. Ооң соонда тынып алыр`,space:`Пробел`,postures:`Чөгедеп кылаштаар, олурар, чыдып алгаш, дээрже көөр`,round:`Төгерик кнопкалар`,roundDo:`Шураар, дүргедээр, чөгедээр, чыдар, хол чаяр, самнаар`,gestures:`Хол чаяр, мөгеер, адыш часкаар, өөрүүр, самнаар, девиг`},loading:{files:`Дагларны болгаш дээрни белеткеп тур бис`,trees:`Ыяштарны чуруп тур бис`,forest:`Тайганы олуртуп тур бис`,noFiles:`Файлдар келбеди. Арынны катап ажыдыңар.`,noStart:`Оюн ажыттынмады. WebGL 2 херек: чаа Chrome, Safari, Edge азы Firefox ажыглаңар.`,noSky:`Дээр ажыттынмады, катап оралдажып көрүңер`},map:{chart:`Хөлдүң картазы, эгелээр черлери-биле`,places:`Эгелээр черлер`,reserve:`заповедник`,mini:`Биче карта`,toLarge:`Биче карта, улуун ажыдар`},places:{ostrova:{name:`Ийи ортулук`,story:`Ортулуктар аразында ажык суг. Маңаа балыктап болур, эң эки үези даң бажы: шортан, ала-буга, ак-балык, чамдыкта бел-даа таваржыр. Суг кырында эзир дескинип ужуп чор.`},kuvshinki:{name:`Ак чечектер ээтпээ`,story:`Хөлдүң заповедник кезээ. Эштип алыңар, бүрүлер адаанда балыктарже шымныңар, оон шимчевейн туруңар: чаныңарга инелик кээп хонар. Чечектерни чурукка тырттырып болур, а үзүп болбас.`},zavod:{name:`Кундус ээтпээ`,story:`Азас хемниң аксы. Эрикте тыва кундус хадың кезип олур. Ол ажылдап турда чоокшулаңар, бажын көдүре бээрге, шимчевейн туруңар: коргудуптар болзуңарза, суг адаанче кире бээр.`},gora:{name:`Хараар даг`,story:`Пөштүг арга таварты кокпа тейже үндүрер, суг кырындан 178 метр бедик. Кырында дуранныг шөл болгаш чаламалыг оваа бар, а кокпа кыдыында чугаалыг самбыралар тур.`},stoibishche:{name:`Ивижилер аалы`,story:`Улуг суг кыдыында чадырлар, одаг болгаш ивилер. Одаг чанынга олуруңар: мында шайны сүттүг болгаш дустуг хайындырар, шайлавышаан чугаалажыр. Ивилер база дуска ынак, оларны кыйгырыңар.`}},hours:{title:`Үе болгаш агаар-бойдус`,now:`Үе болгаш агаар-бойдус, ам {hour}`,morning:{name:`Эртен`,line:`Суг кырында туман, балык эки чемней берди`},day:{name:`Хүндүс`,line:`Чечектер частып каан, инеликтер ужуп турар`},evening:{name:`Кежээ`,line:`Хүн ажып тур, одаг хып тур, кундус ажылдап тур`},rain:{name:`Чаъс`,line:`Суг кырында төгериктер, чечектер хагдынган`}},boat:{toShore:`Эрикче`,toBoat:`Хемеже`,shoreIsFar:`Эрикке чоокшулаңар`,waterIsFar:`Суг ырак, эрикче бадыңар`,boatIsFar:`Хемеге чедир {metres}\xA0м, олче эштиңер`,noBoat:`Чоокта хеме чок, эрикче эштиңер`},fishing:{cast:`Сыырткыыш октаар`,reelIn:`Хылды ораар`,strike:`Дүрген тырт!`,pull:`Тыртар`,wait:`Манаңар: поплавок шымны бээрге, дораан тыртыңар`,shallow:`Мында сыык. Ханы черже октаңар`,reeledIn:`Хылды ораап каан`,boatMoved:`Хылды ораап каан: хеме шимчей берди`,late:`Четтикпедиңер. Поплавок шымны бээри билек, тыртыңар`,fight:`Демдекти ногаан черге тудуңар. Балыкка чедир {metres}\xA0м`,surge:`Балык чүткүй берди, салыңар!`,slack:`Хыл сула-дыр, тыртыңар`,snapped:`Хыл үстү берди. Балык чүткүй бээрге, салып туруңар`,escaped:`Балык сыырткыыштан адырлы берди`,grams:`{number}\xA0г`,kilograms:`{number}\xA0кг`,size:`{weight}, {length}\xA0см`,record:`Чаа рекорд, мурнунда {weight} турган.`,letGo:`Салыптар`,keep:`Алыр, {sum}`,keepTaimen:`Ап алыр`,swimsAway:`{fish} катап хөлде`,taimenSwimsAway:`Бел ханы сугже кире берди. Фонд четтиргенин илередип тур: +{sum}`,sold:`Балыкты садыпкан: +{sum}`},fish:{shchuka:{name:`Шортан`,about:`Суг чечектериниң ээзи: бүрүлер аразынга бичии балыктар манап турар.`},okun:{name:`Ала-буга`,about:`Ала-шокар араатан балык, эрик дургаар бөлүк-бөлүк эштип чоруур.`},soroga:{name:`Шереш`,about:`Орус ады сорога. Ону кызыл чакпаларындан танып болур.`},elets:{name:`Шор`,about:`Арыг болгаш соок сугнуң бичии, дүрген балыы.`},sig:{name:`Ак-балык`,about:`Ханы, соок хөлдерниң мөңгүн өңнүг балыы.`},taimen:{name:`Бел`,about:`Сибирь хемнериниң эң улуг балыы. Ол Кызыл номче кирген, ынчангаш ону катап салыптар.`}},swimming:{jumpIn:`Эштип алыр`,water:`Суг сериин болгаш чымчак`,shallow:`Мында сыык, суг белге чедир`,dive:`Шымныр`,comeUp:`Үнүп келир`,firstDive:`Көрген чериңерже эштиңер. Агаар {seconds} секундага чедер`,air:`Агаар: {seconds}\xA0с`,lastAir:`Үнер үе келди`,noAir:`Агаар төндү, үнүп келир бис`},dragonfly:{sits:`Чаныңарга инелик кээп хонду. Шимчевеңер, ынчан ол артып каар`},beaver:{busy:`Кундус ажылдап тур, чоокшулаңар`,listens:`Кундус дыңнаалап тур, шимчевеңер`,dived:`Кундус кудуруу-биле сугну каккаш, шымны берди. Дараазында оожум чоокшулаңар`},lookout:{shortCut:`Дораан өрү`,read:`Номчуур`,raise:`Дуран-биле көөр`,lower:`Дуранны бадырар`,zoomByMouse:`Чоокшуладыр азы ырадыр: күскениң дугуйу азы + биле − клавишалары`,zoomByFingers:`Чоокшуладыр азы ырадыр: ийи салааңарны чарыңар азы каттыштырыңар`,osprey:`Балыкчы эзир: солагай талада, кургаг дыттың бажында уязында`,swans:`Куулар: куду ээтпекте, ак чечектер аразында`,maral:`Мыйгактар: шөлдүң артында аяңда`,allFound:`Дагдан көстүр амытаннарның шуптузун тып алдыңар`},boards:{trail:{title:`Тейже үнер кокпа`,text:`Хараар шөлге чедир 280 метр болгаш дөрт чада бар. Кокпадан ыраваңар: кыдыында чиңгис болгаш кат үнүштери оожум өзер. Шимээн чокка чоруңар, богуңарны бодуңар-биле кады ап алыңар, ынчан тайга ол-ла хевээр артар.`},cedar:{title:`Пөш биле кээрген`,text:`«Азас» заповеднигиниң арга-арыының дөрттүң үш кезээ пөш, а ону куш олуртуп турар. Чаңгыс кээрген бир күзүн 60 килограмм чедир тооруктарны чиңгисче чажырар, оон чартыындан эвээжин тып алыр. Уттундурган курлавырлардан чаа пөштер үнүп келир.`},larch:{title:`Дыт`,text:`Күзүрүмүн кыжын дүжүрүптер ыяш. Колдуунда 300–400 чыл, чамдыкта 900 чыл чедир чурттаар. Чугу ыяжын ириирден камгалаар, ынчангаш мында чадалар болгаш шөл дыттан кылган.`},shore:{title:`Суг чанында кымнар чурттап турар`,text:`Азаска ийи эжеш ак-кудуруктуг эзир болгаш чаңгыс эжеш балыкчы эзир уя тудар. Июнь төнчүзүнде мыйгактар бызаалары-биле сугже бадып келир. Оларны кырындан, дуран-биле көрүңер: дүвүредипкен куш уязын каап болур.`}},tea:{sit:`Одаг чанынга олурар`,rise:`Туруп келир`,justWalk:`Туруп келир дээш, чоруптуңар`,listen:`Чугаа дыңнаар`,steps:{leaves:{label:`Шай каар`,hint:`Суг хайны берди. Тууйбу шайны үүрмектеп тургаш, пашче каар`},milk:{label:`Сүт кудар`,hint:`Шайны он минута хире хайындыргаш, сүттээр`},salt:{label:`Дузаар`,hint:`Чигир орнунга дус каар`},stir:{label:`Былгаар`,hint:`Шайны узуп алгаш, катап кудар. Кнопканы тудуп туруңар`},fire:{label:`Отту чемгерер`,hint:`Шайның үстүн отка өргүүр`},sides:{label:`Дөрт чүкче чажар`,hint:`Ам хөл биле тайганың ээлчээ. Тос карактыг омаашты тос-карак дээр`},drink:{label:`Шай ижер`,hint:`Аалчыга аякты долдурбайн куткаш, ийи холдап сунар`}}},stories:{fire:{title:`От`,text:`Чадырның одун эң баштай чемгерер. Ооң кырын артап, олче дүкпүрүп, бок октап болбас. Чайын чанынга ыштыг одаглар салыр: ыш ивилерни ымыраа-сээктен камгалаар.`},herd:{title:`Ивилер боттары ээп келир`,text:`Кежээликтей ивилер кадарчы чокка-ла чадырларже ээп келир, чүге дээрге аңаа оларны дус манап турар. Ивилерни мунар, чүък чүдүрер, а чайын сүдүн ижер. Ол инек сүдүнден чаглыг, ооң-биле шай коюг болур.`},master:{title:`Чер ээзи`,text:`Аңчы тайга ээзинге эъттиң бир дугаар кезээн болгаш эртенги шайның үстүн өргүүр. Ак дүктүг амытаннарга дегбес, артыкты албас.`},left:{title:`Чежези арткан`,text:`1941 чылда Тывага 19 муң хире иви азырап турган, ам үш чартык муң хире иви арткан. Чайын сүрүглер сериин дагларже үне бээр. Хөлге олар чүгле бо оюнда бадып келген.`}},herd:{call:`Ивилерни дуска кыйгырар`,putAway:`Дусту шыгжап алыр`,come:`Ивилер дуска келип чор. Шимчевейн туруңар`,lick:`Ивилер холуңардан дус чылгап тур`,done:`Дус төндү, ивилер катап оъттап тур`},relics:{near:`Оът аразында бир чүве чайынналып тур`,report:`Археологтарны кыйгырар`,take:`Бодунга алыр`},hunt:{openTin:`Хааржакты ажыдар`,reread:`Чагааны катап номчуур`,readLetter:`Чагааны номчуур`,count:`Дыттан: {side}, базым\xA0{steps}. Чагаада: {goalSide}, базым\xA0{goalSteps}`,lift:`Дашты көдүрер`,empty:`Бо даш адаанда чүү-даа чок. Базымнарны катап санаңар`,give:`Музейге бээр`,take:`Бодунга алыр`},sides:{n:`соңгу чүк`,ne:`соңгу-чөөн чүк`,e:`чөөн чүк`,se:`мурнуу-чөөн чүк`,s:`мурнуу чүк`,sw:`мурнуу-барыын чүк`,w:`барыын чүк`,nw:`соңгу-барыын чүк`},book:{button:`Хөл ному {filled}/{size}`,title:`Хөл ному`,toFill:`Хөлдүң ховар амытаннарын чурукка тырттырыңар: бирги чурук дээш фонд төлээр.`,isFull:`Ном долган. Азасты камгалап турарыңар дээш четтирдивис.`,records:`Рекордтар: {list}.`,fund:`«Хөлге дузала» фондузунче силерден {sum}. Фонд болгаш акша чүгле оюнда.`,give:`Фондуга {sum} бээр`,thanks:`Четтирдивис. Хөлге чиик болур`,noMoney:`Акша ам дээрезинде четпес`,takePhoto:`Чурукка тырттырар: {what}`,firstPhoto:`Чурук хөл номунда. Фонд ол дээш {sum} төлээр.`,newPhoto:`Хөл номунда эрги чурукту чаазы-биле солаан.`,newPage:`Хөл номунда чаа арын. Шайлавышаан дыңнаар чүве бар.`,afterTea:`Шайлавышаан дыңнаар чүве бар.`},sights:{beaverwork:{title:`Ажылдап турар кундус`,label:`ажылдап турар кундус`,where:`Кундус ээтпээ, оожум чоокшулаар болза`,text:`Кундус хадың болгаш тал чөвүрээзин чиир, а будуктарны кышка белеткеп, суг адаанга шыгжаар: бир өг-бүлези 60–80 кубометрге чедир курлавырлаар. Ол имирде ажылдаар, үргүлчү дыңнаалаар. Кудуруу-биле сугну кагарга, өскелери билип кааш, шупту шымныптар.`},beaver:{title:`Тыва кундус`,label:`кундус`,where:`Кундус ээтпээ`,text:`Тывалап сарыг кундус дээр. Бо кундустарның төрүмел бөлүү чүгле Азас хемде чурттап турар. 1960 чылдар эгезинде 25-тен хөй эвес кундус арткан турган, 2020 чылда 150–170 кундус санаан. Олар үңгүр казар, а боогдал тутпас чыгыы.`},eagle:{title:`Ак-кудуруктуг эзир`,label:`эзир`,where:`Ийи ортулук, Хараар даг`,text:`Чалгыннарының делгеми ийи метрден хөй. «Азас» заповеднигинге ол балыкчы эзир болгаш кара шилен-биле кады чурттап турар: олар шупту Кызыл номче кирген.`},osprey:{title:`Балыкчы эзир`,label:`балыкчы эзир`,where:`Хараар даг, дуран-биле`,text:`Орус ады скопа. Чүгле чаа туткан балык чиир: чалгыннарын чыый салгаш, сугже кире халыыр, чамдыкта бүрүнү-биле шымны бээр. Азаска чаңгыс эжеш уя тудар, уязын хөй чылдар дургузунда ажыглаар. Россияның Кызыл номунче кирген.`},swans:{title:`Куулар`,label:`куулар`,where:`Хараар даг адаанда ээтпек, дуран-биле`,text:`Чайын Азаска куу дыка ховар таваржыр. Эжеш куулар хөй чылдар дургузунда кады чоруур, а бора оолдары чүгле үш дугаар чылында шуут ак апаар.`},maral:{title:`Бызаалыг мыйгак`,label:`мыйгактар`,where:`Хараар дагның артында аяң`,text:`Сыын болгаш мыйгак тайга аңы, чүгле сыын мыйыстыг. Бызаазы шокар төрүттүнер, ол шокары ону оът аразынга болгаш хүн херелинге чажырар. Июнь төнчүзүнде иелери бызааларын хөлче эдертип эккээр.`},ovaa:{title:`Оваа`,label:`оваа`,where:`Хараар даг`,text:`Чер ээлеринге хүндүткел кылдыр салган даштар болгаш чаламалар. Оваа чанынга шимээргевес, чүнү-даа албас, үревес.`},chum:{title:`Тожуларның чадырлары`,label:`чадырлар`,where:`Ивижилер аалы`,text:`Тожулар бо тайгага хөй чүс чылдар дургузунда иви азырап келген. Чайын чадырны тос-биле, кыжын кеш-биле шывар турган, а көжерде, шупту чыгыы чүвезин ап алыр.`},reindeer:{title:`Ивилер`,label:`иви`,where:`Ивижилер аалы`,text:`Ивиниң эри-даа, кызы-даа мыйыстыг, өске ындыг аңнар чок. Тыва ивилер улуг, оларны мунар. Кижиге олар дус дээш чоокшулаар.`},lily:{title:`Ак суг чечээ`,label:`ак чечек`,where:`Ак чечектер ээтпээ`,text:`Орус ады кувшинка чисто-белая. Июнь төнчүзүнден июль ортузунга чедир частыр. Хүндүс ажыттынар, а соокта болгаш чаъста хагдынып алыр. Тывага чүгле Азаска үнер, республиканың Кызыл номунче кирген.`},dragonfly:{title:`Кызыл карактыг инелик`,label:`инелик`,where:`Хүндүс Ак чечектер ээтпээнде, шимчевейн турар болза`,text:`Эр инелик чечек бүрүзүнге олурупкаш, бодунуң бичии суун кадарар. Чаш үезин ол суг дүвүнге, уннар аразынга эрттирген. Бо инеликтерни Азаска энтомологтар тып турган.`},shoal:{title:`Бүрүлер адаанда шереш`,label:`шереш бөлүү`,where:`Ак чечектер ээтпээ, суг адаанда`,text:`Чечектер адаанда хөлегелиг болгаш ыржым. Мында шереш бөлүктери эштип чоруур, а уннар аразында шортан шимчевейн манап турар.`},tea:{title:`Одаг чанында шай`,where:`Ивижилер аалы, одаг чаны`,text:`Тууйбу шай, сүт болгаш дус. Баштай отту чемгерер, оон дөрт чүкче чажар, чүгле ооң соонда боттары ижер.`},taimen:{title:`Салыпкан бел`,where:`Ийи ортулук`,text:`Сибирь хемнериниң хаан-балыы. Силер ону хөлче салыптыңар, ол ам-даа өзер.`}},law:{pick:`Ак чечек үзер`,noFishing:`Заповедник: балыктап болбас`,fines:`Торгаал {count}/{most}`,fine:`Торгаал {sum}`,toFund:`Акша «Хөлге дузала» фондузунче кирген. Ийи дугаар торгаал соонда силерни тудуп хоруур.`,wasted:`ЧАРДЫНГАН`,arrest:`{what}. Бо ийи дугаар торгаал, ынчангаш инспектор силерни тудуп алган.`,againIn:`Катап эгелээри: {seconds}`,again:`Катап эгелээр`,reserve:`Шын заповедникке база ындыг чүүл дээш харыылаар: КоАП-тың 8.39 дугаар чүүлү, торгаал 3\xA0000-ден 4\xA0000\xA0₽ чедир, а улуг хора чедирген болза, РФ УК-ниң 262 дугаар чүүлү.`,redBook:`Ховар амытаннар болгаш үнүштер дээш заповедник даштынга база харыылаар: КоАП-тың 8.35 дугаар чүүлү, торгаал 2\xA0500-ден 5\xA0000\xA0₽ чедир.`},offences:{beaver:{what:`Хемеңер кундуска үскүлешкен`,why:`Ол дириг, үңгүрүнче шымныпкан. Тыва кундустар шуптузу 160 хире, ынчангаш оларның чанынга оожум эжер.`},lily:{what:`Ак чечекти үзүптүңер`,why:`Ак суг чечээ Тываның Кызыл номунче кирген. Республикада ол чүгле Азаска үнер, а үзүпкен чечекти катап тургузуп шыдавас.`},reserve:{what:`Заповедникке сыырткыыш октаптыңар`,why:`Хөлдүң чөөн талазында үштүң бир кезээ «Азас» заповеднигинге хамааржыр. Мында балыктап болбас, а ийи ортулук чанынга болур.`},taimen:{what:`Белди ап алдыңар`,why:`Бел Кызыл номче кирген. Ол сыырткыышка кирген болза, хоойлу езугаар салыптар.`}},voices:{diver:`Дыңнап тур силер бе? Хөл кырында оңгук алгырып тур`,crane:`Дыңнап тур силер бе? Бора дуруяа эдип тур`,swan:`Дыңнап тур силер бе? Куулар бот-боттарынга эдип тур`,osprey:`Дыңнап тур силер бе? Балыкчы эзир уязының чанында эдип тур`,sandpiper:`Суг чанында чиңге сыгыт дыңнап тур силер бе? Ол кулик перевозчик`,mallard:`Дыңнап тур силер бе? Ээтпекте чыргырааш өдүрек эдип тур`,teal:`Кыска сыгыт дыңнап тур силер бе? Ол чирок, эң бичии өдүрек`,snipe:`Дыңнап тур силер бе? Оът аразында дылбый эдип тур`,cuckoo:`Дыңнап тур силер бе? Хек эдип тур`,orientalCuckoo:`Дүлей «ду-ду» дыңнап тур силер бе? Ол тайга хеги`},moves:{leap:`Шураар`,hurry:`Дүргедээр`,posture:`Чөгедээр, чыдар, хол чаяр, самнаар`,low:`Чөгедээр`,sit:`Олурар`,lie:`Чыдып алгаш, дээрже көөр`,tired:`Ам-даа {seconds} с тынып алыңар`,wave:`Хол чаяр`,bow:`Мөгеер`,clap:`Адыш часкаар`,cheer:`Өөрүүр`,dance:`Самнаар`,eagle:`Девиг`},hero:{title:`Маадыр`,done:`Белен`,any:`Душ бооп`,reset:`Эгезинден`,own:`силерниңи`,nothing:`чок`,before:`мурнундагы`,after:`дараазындагы`,ownColour:`Өске өң`,colourNumber:`Өң {number}`,faceNumber:`{number} / {count}`,pages:{body:`Мага-бот`,face:`Арын`,hair:`Баш дүгү`,clothes:`Хеп`},units:{cm:`{count} см`,years:`{count}`},sex:`Эр бе, херээжен бе`,sexes:{female:`Херээжен`,male:`Эр`},gait:`Кылажы`,gaits:{walk:`Анаа`,march:`Быжыг`,stroll:`Хөглүг`,glide:`Оожум`},height:`Дурт-сын`,age:`Назы-хар`,muscle:`Шыңган`,weight:`Семис`,skin:`Кеш`,eyes:`Карактар`,brows:`Кирбик`,face:`Арын`,hair:`Баш дүгү`,outfit:`Хеп`,outfits:{road:`Орук хеви`,casual:`Анаа хеп`,city:`Хоорай хеви`,sport:`Спорт хеви`,summer:`Чайгы хеп`,warm:`Чылыг хеп`,fishing:`Балыкчы хеви`,tuvan:`Тыва хеп`},top:`Үстү`,bottom:`Алды`,shoes:`Идик`,hat:`Бөрт`,colour:`Өң`,second:`Ийиги өң`,sash:`Кур`,groups:{figure:`Мага-бот хевири`,shape:`Арын хевири`,eyes:`Карак, кирбик`,nose:`Думчук`,mouth:`Аас`,ears:`Кулак`},sliders:{shoulders:`Эгиннер`,waist:`Бел`,hips:`Бел кежи`,arms:`Хол узуну`,legs:`Бут узуну`,neck:`Моюн узуну`,faceWidth:`Арын калбаа`,faceFullness:`Чаактар`,forehead:`Хавак`,cheekbones:`Чаак сөөгү`,jaw:`Сегел сөөгү`,chinWidth:`Сегел калбаа`,chinLength:`Сегел узуну`,chinForward:`Сегел бурунгаар`,eyeSize:`Карак хемчээли`,eyeOpen:`Карак бедии`,eyeTilt:`Карак ужу өрү-куду`,eyeDistance:`Карактар аразы`,eyeFold:`Карак кежиниң каъды`,browHeight:`Кирбик бедии`,browTilt:`Кирбик ужу өрү-куду`,noseLength:`Думчук узуну`,noseWidth:`Думчук калбаа`,noseForward:`Думчук бурунгаар`,noseBridge:`Думчук мөгени`,noseTip:`Думчук бажы`,mouthWidth:`Аас калбаа`,mouthHeight:`Аас бедии`,mouthCorners:`Аас булуңнары`,upperLip:`Үстүкү эрин`,lowerLip:`Алдыкы эрин`,earSize:`Кулак хемчээли`,earWing:`Кулак калбаа`},things:{crop:`Дески`,short:`Кыска`,tousled:``,fringe:``,curls:`Дыдыраш`,bob:``,square:`Каре`,tail:`Кудурук`,braid:`Чаш`,long:`Узун`,tee:`Футболка`,tank:`Майка`,jumper:`Свитер`,hoodie:`Худи`,shirt:`Хөйлең`,plaid:`Хээлиг хөйлең`,denim:`Джинсы хөйлең`,jacket:`Куртка`,puffer:`Чылыг куртка`,dress:`Платье`,overall:`Комбинезон`,robe:`Тон`,jeans:`Джинсы`,slim:`Тар джинсы`,trousers:`Чүвүр`,joggers:`Спорт чүвүрү`,leggings:`Леггинсы`,shorts:`Шорты`,sweatshorts:`Спорт шортызы`,skirt:`Юбка`,sneakers:`Кроссовка`,keds:`Кеды`,shoes:`Туфли`,boots:`Ботинка`,rubber:`Резин сапык`,idik:`Кадыг идик`,cap:`Кепка`,beanie:`Аргаан бөрт`,panama:`Панама`,fedora:`Шляпа`,bort:`Маактыг бөрт`}}})}},iA=`ru`,{texts:X}=rA.ru;function aA(e){iA=e,{texts:X}=rA[e]}var oA=(e,t)=>e.replace(/\{(\w+)\}/g,(e,n)=>t[n]),sA=e=>e.split(`.`).reduce((e,t)=>e[t],X);function cA(e,t){return typeof e==`string`?t||e:Object.fromEntries(Object.entries(e).map(([e,n])=>[e,cA(n,t?.[e])]))}var lA=2.2,uA=15,dA=1.9,fA=46,pA=2.4;function mA(e,{side:t,steps:n}){let[r,i]=mg(bb.x,bb.z,Sb.indexOf(t)*45,n*xb);return{x:r,y:e.height(r,i),z:i}}var hA=class{lifting=null;constructor({lake:e,models:t,player:n,book:r,openNote:i,say:a,hear:o,onGive:s,onTake:c,random:l=Math.random}){Object.assign(this,{models:t,player:n,book:r,openNote:i,say:a,hear:o,onGive:s,onTake:c,random:l}),this.stones=Cb.map(t=>mA(e,t)),this.showModels()}get stage(){return this.book.hunt?.stage??`new`}get goal(){return Cb[this.book.hunt.stone]}get marks(){return this.stage===`new`?[{...yb,kind:`tin`}]:this.stage===`done`?[]:[{...bb,kind:`larch`}]}showModels(){let e=this.stage===`open`||this.stage===`done`;this.models.show({isRead:this.stage!==`new`,moved:e?this.book.hunt.stone:null,hasGold:this.stage===`open`})}isWithin(e,{x:t,z:n}){return Math.hypot(this.player.x-t,this.player.z-n)<e}get offer(){if(this.player.mode!==`foot`||this.lifting)return null;let e=X.hunt;if(this.isWithin(lA,yb))return this.stage===`new`?{label:e.openTin,run:()=>this.openTin()}:{label:e.reread,run:()=>this.readFirst()};if(this.stage!==`read`&&this.stage!==`open`)return null;let t=this.stones.findIndex(e=>this.isWithin(dA,e));return t<0?null:this.stage===`read`?{label:e.lift,run:()=>this.lift(t)}:t===this.book.hunt.stone?{label:e.lookIn,run:()=>this.lookIn()}:null}get status(){let e=X.hunt;if(this.stage===`new`)return this.isWithin(uA,yb)?e.seeTin:``;if(this.stage!==`read`||this.player.mode!==`foot`)return``;let{steps:t,side:n}=function(e,t){let[n,r]=[e-bb.x,t-bb.z],i=Math.atan2(n,-r)/H;return{steps:Math.round(Math.hypot(n,r)/xb),side:Sb[Math.round(i/45+8)%8]}}(this.player.x,this.player.z);return t>fA?``:oA(e.count,{steps:t,side:X.sides[n],goalSteps:this.goal.steps,goalSide:X.sides[this.goal.side]})}openTin(){this.hear(`cup`),this.openNote({look:`find`,...X.hunt.tin,actions:[[X.hunt.readLetter,()=>this.readFirst()]]})}readFirst(){this.book.hunt||(this.book.keepHunt({stage:`read`,stone:Math.floor(this.random()*Cb.length)}),this.showModels());let{steps:e,side:t}=this.goal,n={steps:e,side:X.sides[t]},r=this.stage===`read`?[X.answers.next,()=>this.say(X.hunt.goToIsland)]:[X.answers.close,()=>{}];this.readLetter([X.hunt.letter,X.hunt.hiding],n,r)}readLetter([e,...t],n,r){this.hear(`page`),this.openNote({look:`letter`,title:e.title,text:oA(e.text,n),actions:[t.length?[X.answers.next,()=>this.readLetter(t,n,r)]:r]})}lift(e){this.lifting={index:e,t:0},this.hear(`sand`,{strength:2})}stop(){this.lifting=null,this.models.lift(null)}lookIn(){this.hear(`cup`),this.openNote({look:`find`,...X.hunt.kettle,actions:[[X.hunt.readLetter,()=>this.readSecond()]]})}readSecond(){let e=[X.answers.next,()=>this.decide()];this.readLetter([X.hunt.rescue,X.hunt.ending],{},e)}decide(){this.openNote({...X.hunt.choice,actions:[[X.hunt.give,()=>this.give()],[X.hunt.take,()=>this.onTake()]],onEscape:()=>{}})}give(){let{x:e,y:t,z:n}=this.stones[this.book.hunt.stone];this.onGive(new z(e,t+.12,n)),this.book.keepHunt({...this.book.hunt,stage:`done`}),this.showModels()}update(e){let{lifting:t}=this;if(!t)return;let n=pA/2;t.t<n&&t.t+e>=n&&this.hear(`sand`,{strength:2}),t.t+=e,this.models.lift(t.index,Math.min(1,t.t/pA)),t.t<pA||(this.stop(),t.index===this.book.hunt.stone?(this.book.keepHunt({...this.book.hunt,stage:`open`}),this.showModels(),this.lookIn()):this.say(X.hunt.empty))}},gA=[.25,.22,.185],_A=[.5,.36,.2],vA=[.03,.025,.02],yA=[.045,.04,.037];function bA(e,t){let n=new m9,r=fg(300+t),i=.8+.4*r(),a=new hc(1,40,20),{position:o}=a.attributes;for(let e=0;e<o.count;e++){let n=Math.atan2(o.getZ(e),o.getX(e)),r=1+.09*Math.sin(n*3+t)+.06*Math.sin(n*5+t*2),i=Math.sign(o.getY(e))*Math.abs(o.getY(e))**.4;o.setXYZ(e,o.getX(e)*r,i,o.getZ(e)*r)}return a.computeVertexNormals(),n.add(a,[.2,.185,.15].map(e=>e*i),Y(0,.04,0,0,r()*6,0,[.62,.11,.5]),[.55,1.1,1,.5]),n.mesh({gloss:.3})}var xA=new z(0,1,0),SA={grip:new z(.64,.42,.74),tip:new z(1.02,1.62,-1.55)},CA={grip:new z(.2,.6,1.2),tip:new z(.52,1.92,-1.05)},wA=new z(0,0,1.44),TA=w_(`ostrova`),EA=[...e8,...a_,...wb];function ej(e,{nest:t}){let n=new li,r=function(e){let t=new m9,n=fg(41),r=[.55,.5,1,.5],i=[];for(let t=0;t<=8;t++){let n=t/8;i.push([.22*Math.sin(n*2.6),e*n-.4*(1-n),.16*Math.sin(n*3.7+1),W(.29,.1,n**.85)])}v9(t,i,cD,r,12,4);let a=e=>{let[t,n]=[i[Math.min(7,Math.floor(e*8))],i[Math.min(7,Math.floor(e*8))+1]];return t.map((t,r)=>W(t,n[r],e*8-Math.min(7,Math.floor(e*8))))};for(let e=0;e<34;e++){let i=.2+e/34*.78,[o,s,c,l]=a(i),u=e*2.4+n(),d=(.5+2.1*n())*(1.15-.55*i),[f,p]=[Math.cos(u),Math.sin(u)],m=-.12-.35*n();v9(t,[[o,s,c,l*.32],[o+f*d*.5,s+m*d*.35,c+p*d*.5,.026],[o+f*d,s+m*d*.55,c+p*d,.009]],cD,r,6,2)}return uD(t,a(1),n),t.mesh()}(t.height);r.position.set(t.x,t.y-t.height,t.z);let i=new li;i.position.set(t.x,t.y,t.z),i.rotation.y=-t.yaw*H;let a=function(){let e=new m9;_9(e,[[.27,-.03,.004,.003,.003,.95],[.25,0,.034,.012,.014,.95],[.16,.115,.05,.026,.034,.95],[.09,.21,.082,.062,.082,1],[.035,.31,.096,.078,.092,1.08],[-.01,.405,.088,.072,.08,1.15],[-.04,.475,.06,.054,.056,1.1],[-.065,.525,.05,.046,.046,.7],[-.1,.548,.047,.043,.042,.1],[-.137,.542,.034,.03,.031,-.2],[-.16,.534,.016,.014,.016,-.45],[-.178,.522,.009,.008,.009,-.9],[-.184,.506,.002,.002,.002,-1.3]],(e,t,n)=>{if(n<-.158)return mD;if(t>.49){let r=G(.018,.03,Math.abs(e))*G(.512,.527,t)*G(.568,.553,t);return dD(pD,fD,Math.max(r,G(-.07,-.03,n)))}let r=G(-.02,.03,n-.09+.5*(t-.21));return dD(dD(pD,fD,G(.4,.43,t)*G(.475,.445,t)*.45),fD,r)},f9(34,.55),22,4);let t=fg(5);for(let n of[-1,1]){eT(e,{long:.57,wide:.17,deep:.03,around:22,small:()=>dD(fD,pD,.03*t()),large:(e,n)=>dD(dD(fD,mD,n<.21?.5:.1),pD,.03*t())},g9([n*.071,.432,.004],[n*-.8,.22,.52],[n*-.1,-.86,.5],n));let r=Y(n*.043,.155,.024,Math.PI/2+.25);_9(e,hD,pD,f9(16,.5),14,3,r),e.rod([n*.05,.08,.012],[n*.052,.045,-.004],.013,.012,[.3,.32,.33]);for(let[t,r]of[[-.022,-.04],[.004,-.052],[.028,-.036],[.004,.038]]){let[i,a]=[[n*.052,.048,0],[n*(.052+t),.046,r]];e.rod(i,a,.0095,.0065,[.3,.32,.33]),e.rod(a,[n*(.052+t*1.35),.034,r*1.35],.005,.001,mD)}}e.limb=5;for(let t of[-1,1]){let n=new fc(1,2);e.add(n,[.75,.5,.03],Y(t*.037,.55,-.118,0,0,0,.0088),[0,.3,1]),e.add(n,mD,Y(t*.0415,.55,-.121,0,0,0,.0058),[0,.3,1])}let n=_C({foot:[.43,-.02],head:[.53,-.07]}),r=e.mesh({feathers:!0,gloss:.4,joints:n});return r.frustumCulled=!1,r.pose=({nod:e=0,aside:t=0})=>n.hold.set(e,0,t),r}();a.position.set(.12,.38,-.42);let o=function(){let e=new li,t=iC([{sections:gD,sides:16,steps:2,lay:-1}],.03),n={coat({at:[e,t,n],normal:r}){let i=G(.35,.8,r[1])*G(.05,.02,Math.abs(e))*G(-.07,-.03,n),a=G(.012,.004,Math.abs(t-.07))*G(.016,.026,Math.abs(e))*G(-.03,-.06,n);return dD(_D,vD,Math.max(i,.8*a))},hair:({at:[,,e]})=>W(.003,.012,G(-.11,-.05,e)),gloss:.3};for(let[r,i,a]of[[-.16,.1,.5],[.14,.2,-.7]]){let o=new m9;o.rod([0,.066,-.115],[0,.056,-.142],.011,.005,mD,[.1,1,1,1]),o.rod([0,.057,-.14],[0,.044,-.149],.0055,.001,mD,[.1,1,1,1]);for(let e of[-1,1]){let t=Y(e*.0265,.074,-.1,0,0,0,.0062);o.add(new fc(1,2),mD,t,[-1,1,1])}let s=new li;s.add(mC(t,n),o.mesh({gloss:.3})),s.position.set(r,0,i),s.rotation.y=a,e.add(s)}return e}();o.position.set(0,.42,0),i.add(a,o);let s=[!1,!0,!0,!0,!1].map(e=>tO(e)),c=TE(`hind`),l=TE(`calf`);return n.add(r,i,c,l),e1(n,!1),n.add(...s),Object.assign(n,{osprey:a,chicks:o,swans:s,hind:c,calf:l})}function tj(e,{at:t,birch:[n,r,i]}){let[a,o]=t(n,r);return{x:a,y:e.height(a,o)+.44,z:o,radius:i}}var nj=(e,t,n,r)=>new z(t,e.height(t,r)+n,r);function rj(e,t,n,r){let[i,a]=mg(e.x,e.z,e.yaw,t);return{x:i,z:a,height:n,radius:r}}var ij=8,aj=14,oj=.35,sj=.6,cj=class{breath=1;isOn=!1;idle=0;press(){return this.isOn?(this.isOn=!1,!0):(this.isOn=this.breath>=oj,this.idle=0,this.isOn)}get wait(){return Math.max(0,Math.ceil((oj-this.breath)*aj))}update(e,t){this.isOn?(this.breath=Math.max(0,this.breath-e/ij),this.idle=t?0:this.idle+e,this.isOn=this.breath>0&&this.idle<sj):this.breath=Math.min(1,this.breath+e/aj)}reset(){this.breath=1,this.isOn=!1}},lj=1.22,uj=.2,dj=7.5,fj=3.2,pj=6.5,mj=1.5,hj=1.1,gj=1.8,_j={row:12,walk:10,swim:2.7},vj=.6,yj=.85,bj=[1.1,2.3],xj=12,Sj=1.2,Cj=125,wj=520,Tj=1600,Ej=700,eM=1.6,tM=1.5,nM=[2.9,1.25],rM=-.95,iM=-.8,aM=.35,oM=9.8,sM=1.5,cM=4.6,lM=8.5,uM={up:{eyes:1.7},low:{eyes:1.05},sit:{eyes:.85,isAtRest:!0},lie:{eyes:.32,isAtRest:!0,gaze:64,high:89}},dM=5,fM=.3,pM=70,mM=46,hM=12,gM=6,_M=16,vM=(e,t,{forward:n,aside:r,hurry:i})=>W(e,t,i)*(n<0?vj:1)/Math.max(1,Math.hypot(n,r)),yM=class{place=null;mode=`boat`;x=0;z=0;y=2;yaw=0;pitch=0;heading=0;look=0;speed=0;lean=0;boat=null;glass=null;turning=0;warm=0;gait={forward:0,aside:0};sprint=new cj;posture=`up`;eyes=uM.up.eyes;gaze=null;isInAir=!1;rise=0;climb=0;hurry=0;isDiving=!1;glide=[0,0,0];stroke=0;constructor(e,t={floorAt:()=>null,keep:(e,t)=>t}){Object.assign(this,{lake:e,wood:t})}floor(e,t){return this.wood.floorAt(e,t)??this.lake.height(e,t)}get aboard(){return this.mode===`boat`}get isSwimming(){return this.mode===`water`}get isLow(){return this.mode===`foot`&&this.posture!==`up`}get haste(){return this.aboard?Math.abs(this.speed):this.pace}pace=0;startAt(e){let{x:t,z:n,yaw:r,pitch:i}=e;Object.assign(this,{place:e,x:t,z:n,yaw:r,pitch:i,heading:r,look:0,speed:0,lean:0,pace:0}),this.glass=null,this.sprint.reset(),this.straighten(),this.stopSwimming(),e.boat?(this.mode=`boat`,this.boat={x:t,z:n,heading:r},this.y=lj):(this.mode=`foot`,this.boat=this.findMooring(),this.y=Math.max(this.floor(t,n),0)+this.eyes)}standAt({x:e,z:t,yaw:n,pitch:r}){this.straighten(),Object.assign(this,{x:e,z:t,yaw:n,pitch:r,y:this.floor(e,t)+this.eyes}),this.stop()}turnHead(e,t){let{glass:n}=this;if(t&&(this.gaze=null),n){let{share:r,low:i,high:a}=n;this.yaw+=e*r,this.pitch=U(this.pitch+t*r,i,a)}else this.aboard?this.look=U(this.look+e,-170,170):this.yaw+=e,this.pitch=U(this.pitch+t,-75,Math.max(this.pitch,this.stance.high??pM))}turnRound(e,t){let n=t*Math.abs(t)*Cj,r=(Math.abs(n)>Math.abs(this.turning)?wj:Tj)*e;this.turning+=U(n-this.turning,-r,r),this.turnHead(this.turning*e,0)}move(e,{forward:t,turn:n,aside:r=0,isShyNear:i=!1}){let{x:a,z:o}=this;if(this.sprint.update(e,t>fM),this.aboard)this.row(e,t,U(n+r,-1,1));else{this.turnRound(e,n);let a=t>yj&&!i;this.warm=U(this.warm+(a?e:-3*e),0,bj[1]);let o=G(...bj,this.warm);this.hurry=this.sprint.isOn&&t>0?1:o,this.isSwimming?this.swim(e,t,r,o):this.walk(e,t,r,o)}this.x=U(this.x,-_g/2+Ej,_g/2-Ej),this.z=U(this.z,-vg/2+Ej,vg/2-Ej),this.pace=e>0?Math.hypot(this.x-a,this.z-o)/e:0}drift(e){this.stop(),this.speed*=1-Math.min(1,e*1.5),this.isSwimming||this.aboard&&Math.abs(this.speed)>=.05?this.move(e,{forward:0,turn:0}):this.sprint.update(e,!1)}stop(){this.gait={forward:0,aside:0},this.warm=this.pace=this.hurry=this.climb=0}row(e,t,n){let r=this.sprint.isOn?_j.row:dj;this.speed+=(U(t,-.35,1)*r-this.speed)*e*.55,this.heading+=n*e*34*U(.35+Math.abs(this.speed)/5,0,1),this.lean+=(n*this.speed*.35-this.lean)*e*2;let[i,a]=mg(this.x,this.z,this.heading,this.speed*e);this.lake.height(...mg(i,a,this.heading,eM))<-.24?(this.x=i,this.z=a):this.speed*=-.15,this.boat={x:this.x,z:this.z,heading:this.heading},this.yaw=this.heading+this.look,this.y=lj}switchBoat(){if(this.aboard)return this.stepAshore();let e=this.isSwimming?gM:mM;if(!this.boat||this.distanceToBoat>e){let e=this.isSwimming?null:this.findDepth(mM);if(!e)return!1;this.boat={x:e[0],z:e[1],heading:this.yaw}}let{x:t,z:n,heading:r}=this.boat,i=(this.yaw-r+540)%360-180;return Object.assign(this,{mode:`boat`,x:t,z:n,heading:r,look:U(i,-170,170),speed:0,lean:0}),this.straighten(),this.stopSwimming(),this.y=lj,this.yaw=this.heading+this.look,!0}get isAtLanding(){return this.aboard?!!this.findLanding():this.isSwimming||this.distanceToBoat<hM||!!this.findDepth(hM)}findLanding(){return this.findSpot(e=>e>.15,_M)}findDepth(e){return this.findSpot(e=>e<-.7,e)}stepAshore(){let e=this.findLanding();return e?([this.x,this.z]=e,this.mode=`foot`,this.straighten(),this.speed=this.lean=0,this.y=this.lake.height(...e)+this.eyes,!0):!1}get distanceToBoat(){return this.boat?Math.hypot(this.boat.x-this.x,this.boat.z-this.z):1/0}findMooring(){let e=this.findSpot(e=>e<-.45&&e>-1);return e&&{x:e[0],z:e[1],heading:this.bearingFrom(...e)+24}}bearingFrom(e,t){return Math.atan2(this.x-e,t-this.z)/H}findSpot(e,t=mM){for(let n=2;n<t;n+=1.5)for(let t=0;t<360;t+=12){let r=(t%24?-t:t)/2,[i,a]=mg(this.x,this.z,this.yaw+r,n);if(e(this.lake.height(i,a)))return[i,a]}return null}get stance(){return uM[this.posture]}take(e){if(this.mode!==`foot`||this.isInAir)return;let t=this.stance;this.posture=this.posture===e?`up`:e,this.sprint.isOn=!1,t.gaze!==this.stance.gaze&&(this.gaze=this.stance.gaze??0)}straighten(){this.posture=`up`,this.eyes=uM.up.eyes,this.gaze=null,this.isInAir=!1,this.rise=this.climb=0}jump(){this.mode!==`foot`||this.isInAir||(this.posture===`up`?(this.isInAir=!0,this.rise=cM+U(this.climb,0,lM)):this.take(`up`))}walk(e,t,n,r){let{x:i,z:a,gait:o}=this,s=this.floor(i,a);Math.hypot(t,n)>fM&&this.stance.isAtRest&&this.take(`up`);let[c,l]=this.paces(t),u=this.stance.isAtRest?0:vM(c,l,{forward:t,aside:n,hurry:r}),d=1-Math.exp(-e*(this.isInAir?Sj:xj));o.forward+=(t*u-o.forward)*d,o.aside+=(n*u-o.aside)*d;let f=Math.sin(this.yaw*H),p=Math.cos(this.yaw*H),[m,h]=[f*o.forward+p*o.aside,f*o.aside-p*o.forward];[this.x,this.z]=this.wood.keep([i,a],[i+m*e,a+h*e]),this.bend(e),this.fall(e);let g=this.floor(this.x,this.z);if(g<rM&&this.y-this.eyes<0){this.mode=`water`,this.glide=[m,this.rise,h],this.straighten();return}let _=e>0?(g-s)/e:0;if(this.y-this.eyes<=g&&this.rise<=_&&(this.isInAir=!1,this.rise=0),!this.isInAir){let t=(g+this.eyes-this.y)*Math.min(1,e*9);this.y+=t,this.climb=e>0?t/e:0}}paces(e){return this.sprint.isOn&&e>0?[_j.walk,_j.walk]:this.posture===`low`?[mj,mj]:[fj,pj]}bend(e){let t=1-Math.exp(-e*dM);this.eyes+=(this.stance.eyes-this.eyes)*t,this.gaze!==null&&(this.pitch+=(this.gaze-this.pitch)*t*.6,Math.abs(this.gaze-this.pitch)<.5&&(this.gaze=null))}fall(e){this.isInAir&&(this.rise-=oM*e,this.y+=this.rise*e)}jumpIn(){let[e,t]=[-90,90].map(e=>mg(this.x,this.z,this.heading+e,tM));[this.x,this.z]=this.lake.height(...e)<this.lake.height(...t)?e:t,this.speed=this.lean=0,this.straighten(),this.stopSwimming(),this.mode=this.lake.height(this.x,this.z)<rM?`water`:`foot`}stopSwimming(){this.stop(),this.isDiving=!1,this.glide=[0,0,0],this.stroke=0}dive(){this.isDiving=!0,this.sinking=.8}comeUp(){this.isDiving=!1}keepOffBoat(){if(!this.boat||this.y<-.6)return;let{x:e,z:t,heading:n}=this.boat,r=Math.sin(n*H),i=Math.cos(n*H),a=r*(this.x-e)-i*(this.z-t),o=i*(this.x-e)+r*(this.z-t),s=Math.hypot(a/nM[0],o/nM[1]);if(s<1){let n=1/Math.max(s,.05);this.x=e+(r*a+i*o)*n,this.z=t+(-i*a+r*o)*n}}swim(e,t,n,r){let{glide:i}=this,a=this.isDiving?this.pitch*H:0,o=Math.sin(this.yaw*H),s=Math.cos(this.yaw*H);this.stroke=t||n?this.stroke+e:0;let c=.72+.56*Math.max(0,Math.sin(this.stroke*3.6)),[l,u]=this.sprint.isOn&&t>0?[_j.swim,_j.swim]:[hj,gj],d=c*vM(l,u,{forward:t,aside:n,hurry:r}),f=[(o*Math.cos(a)*t+s*n)*d,Math.sin(a)*t*d,(-s*Math.cos(a)*t+o*n)*d];this.isDiving&&this.sinking>0&&(this.sinking-=e,f[1]=-1.3);let p=Math.min(1,e*2.4);i[0]+=(f[0]-i[0])*p,i[2]+=(f[2]-i[2])*p,this.x+=i[0]*e,this.z+=i[2]*e,this.keepOffBoat();let m=this.lake.height(this.x,this.z);if(this.isDiving){i[1]+=(f[1]-i[1])*p,this.y=U(this.y+i[1]*e,m+aM,0),this.sinking<=0&&(this.y>-.14||m>rM)&&(this.isDiving=!1);return}if(m>iM){this.mode=`foot`,this.stopSwimming();return}let h=this.y>uj?-9.8:(uj-this.y)*9-i[1]*5;i[1]=Math.min(sM,i[1]+h*e),this.y=Math.max(this.y+i[1]*e,m+aM)}},bM={beaverwork:{size:1.9,range:15},beaver:{size:1.55,range:45},eagle:{size:3,range:230,rangeInGlass:500},osprey:{size:2.3,range:45,rangeInGlass:190},swans:{size:7,range:90,rangeInGlass:700},maral:{size:4.6,range:75,rangeInGlass:260},ovaa:{size:4.2,range:34,isRooted:!0},chum:{size:8,range:70,isRooted:!0},reindeer:{size:2.7,range:30},lily:{size:.62,range:9,isRooted:!0},dragonfly:{size:.19,range:5.6},shoal:{size:1.7,range:6,isDeep:!0},tea:{size:1.5},taimen:{},relic:{size:.75},hoard:{size:1.3}},xM=`azas`,SM=` `,CM=class{constructor(e){this.storage=e,this.pages={},this.records={},this.fund=0,this.finds=[],this.hunt=null;try{let t=JSON.parse(e?.getItem(xM)||`{}`);this.pages=t.book||{},this.records=t.best||{},this.fund=Number(t.fund)||0,this.finds=Array.isArray(t.finds)?t.finds.filter(e=>gb.includes(e)):[],this.hunt=t.hunt?.stone in Cb?t.hunt:null}catch{}}save(){try{let{fund:e,pages:t,records:n,finds:r,hunt:i}=this;this.storage?.setItem(xM,JSON.stringify({fund:e,book:t,best:n,finds:r,hunt:i}))}catch{}}get size(){return Object.keys(bM).length}get filled(){return Object.keys(bM).filter(e=>this.has(e)).length}has(e){return!!this.pages[e]}picture(e){let t=this.pages[e]||``;return t.startsWith(`data:`)?t:``}fill(e,t=``){let n=!this.has(e);return this.pages[e]=t||this.pages[e]||SM,this.save(),n}weigh(e,t){let n=this.records[e]||0;return t<=n?null:(this.records[e]=Number(t.toFixed(2)),this.save(),n)}addFind(e){this.finds.includes(e)||(this.finds.push(e),this.save())}keepHunt(e){this.hunt=e,this.save()}addToFund(e){this.fund+=e,this.save()}},wM={shchuka:{water:{weeds:1,open:.4},kg:[.8,7],lw:[.0045,3.08],price:250,fight:.75,stamina:9,rarity:.8},okun:{water:{weeds:.8,open:.8},kg:[.1,1.2],lw:[.0112,3.09],price:300,fight:.35,stamina:4,rarity:1},soroga:{water:{weeds:1,open:.5},kg:[.08,.7],lw:[.0083,3.14],price:150,fight:.2,stamina:3,rarity:.9},elets:{water:{weeds:.3,open:.7},kg:[.04,.25],lw:[.0083,3.07],price:200,fight:.15,stamina:2.5,rarity:.6},sig:{water:{open:.6,deep:1},kg:[.4,2],lw:[.0051,3.2],price:600,fight:.45,stamina:6,rarity:.8},taimen:{water:{weeds:.15,open:.5,deep:.7},kg:[3,12],lw:[.0076,3.02],price:0,fight:.8,stamina:12,rarity:.5,guarded:!0}},TM={beaver:{sum:3e3,law:`reserve`},lily:{sum:3e3,law:`reserve`},reserve:{sum:3e3,law:`reserve`},treasure:{sum:2500,law:`heritage`},taimen:{sum:2500,law:`redBook`}},EM=e=>`${e.toLocaleString(`ru-RU`)}\xA0₽`,eN=e=>e<1?oA(X.fishing.grams,{number:Math.round(e*100)*10}):oA(X.fishing.kilograms,{number:e.toFixed(1).replace(`.`,`,`)}),tN=Object.keys(wM);function nN(e,t=Math.random){let n=tN.map(t=>{let n=0;for(let r in wM[t].water)n+=wM[t].water[r]*e[r];return n*wM[t].rarity}),r=n.reduce((e,t)=>e+t,0);if(r<1e-4)return null;let i=t()*r;for(let e=0;e<tN.length;e++)if((i-=n[e])<=0)return tN[e];return tN.at(-1)}var rN=(e,t=Math.random)=>{let[n,r]=wM[e].kg;return n+(r-n)*t()**2.2},iN=(e,t)=>{let[n,r]=wM[e].lw;return(t*1e3/n)**(1/r)},aN=(e,t)=>{let{price:n,kg:r}=wM[e],i=(t-r[0])/(r[1]-r[0]);return Math.round(n*t*(1+.25*Math.max(0,i-.7)/.3)/10)*10},oN=(e=1,t=Math.random)=>2.5-Math.log(1-t()*.95)*3*e,sN=[.3,.85],cN=class{state=`fighting`;stamina=1;tension=.3;surge=0;run=0;over=0;slack=0;constructor({id:e,kg:t,distance:n,lineKg:r=10.5,reel:i=1.15,random:a=Math.random}){let o=wM[e];Object.assign(this,{id:e,kg:t,distance:n,reel:i,random:a}),this.farthest=n+30,this.nextRun=1.2+a()*2,this.power=Math.min(2.2,(.25+.75*o.fight)*(t/(r*.5))**.55),this.endurance=o.stamina*Math.max(t/o.kg[1],.15)**.35}update(e,t){if(this.state!==`fighting`)return this.state;let n=1-this.stamina;(this.nextRun-=e)<=0&&this.run<=0&&(this.run=.8+this.random()*1.2*(1-n*.6),this.nextRun=(2+this.random()*3)*(1+n)),this.run-=e,this.surge+=(+(this.run>0)-this.surge)*(1-Math.exp(-e*6));let r=this.power*(.35+.65*this.surge)*(1-.65*n),i=t?.5+r*.95:r*.72;this.tension+=(i-this.tension)*(1-Math.exp(-e*(t?2.2:3)));let a=t?-this.reel*(1.15-.6*this.surge*(1-n)):r*1.4;this.distance=Math.max(0,this.distance+a*e);let[o,s]=sN,c=this.tension>=o&&this.tension<=s;return this.stamina=Math.max(0,this.stamina-e/this.endurance*(c?1:.3)),this.over=this.tension>1?this.over+e:Math.max(0,this.over-e*2),this.slack=this.tension<.12?this.slack+e:Math.max(0,this.slack-e*2),this.over>.45?this.state=`snapped`:this.slack>4||this.distance>this.farthest?this.state=`escaped`:this.distance<2.2&&(this.state=`caught`),this.state}},lN=5e3,uN=1e3,dN=1e4,fN=1e3,pN=class{money=lN;fines=0;constructor(e){this.book=e}earn(e){this.money+=e}fine(e){let{sum:t}=TM[e];return this.fines++,this.money-=t,this.book.addToFund(t),this.fines>=2}give(){return this.money<1e3?!1:(this.money-=fN,this.book.addToFund(fN),!0)}reset(){this.money=lN,this.fines=0}},mN=1.15,hN=[11,8,14,6],gN=-.55,_N=class{stage=`idle`;time=0;target=null;fight=null;reeling=!1;patience=1;float={x:0,y:0,z:0};constructor({lake:e,water:t,player:n,biteTime:r,on:i}){Object.assign(this,{lake:e,water:t,player:n,biteTime:r,on:i})}get isBusy(){return this.stage===`cast`||this.stage===`fight`||this.stage===`show`}enter(e){this.stage=e,this.time=0}press(){this.stage===`idle`?this.cast():this.stage===`wait`?this.stop(X.fishing.reeledIn):this.stage===`bite`?this.strike():this.stage===`fight`&&(this.reeling=!0)}release(){this.reeling=!1}cast(){let{player:e,lake:t}=this,n=hN.find(n=>t.height(...mg(e.x,e.z,e.yaw,n))<gN);if(!n){this.on.say(X.fishing.shallow);return}let[r,i]=mg(e.x,e.z,e.yaw,n);this.target={x:r,z:i,distance:n,heading:e.yaw*H,fish:null},e.speed*=.3,this.enter(`cast`),this.on.hear(`swish`),this.on.hear(`lineOut`,{after:.2})}strike(){let{fish:e,distance:t}=this.target;this.fight=new cN({id:e,kg:rN(e),distance:t}),this.enter(`fight`),this.reeling=!0,this.on.hear(`swish`,{strength:.7})}stop(e){this.enter(`idle`),this.on.hear(`click`),this.fight=null,this.reeling=!1,e&&this.on.say(e)}boatMoved(){(this.stage===`wait`||this.stage===`bite`)&&this.stop(X.fishing.boatMoved)}ring(e,t){let{x:n,z:r}=this.float;this.water.ring(n,r,e),this.on.hear(t,{at:{x:n,y:0,z:r},strength:Math.min(1,.3+.5*e)})}waitForBite(){this.enter(`wait`),this.delay=oN(this.patience)}update(e){this.time+=e,this.stage===`cast`&&this.time>mN?(this.ring(1.4,`plop`),this.waitForBite(),this.target.fish=nN((e=>e<.5?{weeds:0,open:0,deep:0}:{weeds:1-G(1.4,3.2,e),open:G(1.3,3.5,e),deep:G(6,11,e)})(-this.lake.height(this.target.x,this.target.z))),this.on.landed()):this.stage===`wait`&&this.time>this.delay?(this.enter(`bite`),this.ring(1.2,`rise`),this.on.buzz(90)):this.stage===`bite`&&this.time>this.biteTime?(this.waitForBite(),this.on.say(X.fishing.late)):this.stage===`fight`&&this.updateFight(e)}splash=0;updateFight(e){let{fight:t}=this,n=t.surge,r=t.update(e,this.reeling);(this.splash-=e)<0&&(this.splash=.5-.3*t.surge,this.ring(.5+1.1*t.surge,t.surge>.5?`thrash`:`rise`)),t.surge>.5&&n<=.5&&this.on.buzz(40),r===`snapped`?(this.on.hear(`snap`),this.stop(X.fishing.snapped)):r===`escaped`?this.stop(X.fishing.escaped):r===`caught`&&(this.enter(`show`),this.reeling=!1,this.on.caught(t))}},vN=e=>G(0,1,e),yN=class{lift=0;tip=new z;pull=new z;float=new z;helper=new z;constructor({angling:e,player:t,world:n,camera:r,calm:i}){Object.assign(this,{angling:e,player:t,world:n,camera:r,calm:i})}place(e,t,n){let{angling:r,player:i,camera:a}=this,{tackle:o,boat:s}=this.world;if(o.visible=i.aboard&&!n,o.rod.visible=!n,!i.aboard)return;let{stage:c,target:l}=r,{lift:u,bend:d}=this.rodFor(c);if(this.lift+=(u-this.lift)*(c===`cast`?1:1-Math.exp(-t*6)),this.pull.set(0,0,0),d&&l){let e=s.worldToLocal(this.helper.set(l.x,0,l.z));e.sub(o.rod.tip).normalize(),this.pull.copy(e).multiplyScalar(d),this.pull.y-=d*.35}s.updateMatrixWorld(),o.rod.turn=a.aspect<1?14:0,o.rod.pose(this.lift,this.pull),s.localToWorld(this.tip.copy(o.rod.tip)),o.float.rotation.set(0,0,0);let{size:f,sag:p}=this[c](e);o.float.visible=c!==`show`,o.float.position.copy(this.float),o.float.scale.setScalar(f),r.float=this.float,o.line.a.copy(this.tip),o.line.b.copy(this.float),c!==`show`&&(o.line.b.y+=.3*f),o.line.sag(p)}rodFor(e){let{time:t,fight:n}=this.angling;return e===`cast`?t<.35?{lift:34*vN(t/.35),bend:0}:t<.6?{lift:W(34,-14,vN((t-.35)/.25)),bend:0}:{lift:-14*(1-vN((t-.6)/.5)),bend:0}:e===`fight`?{lift:13,bend:.16+.62*Math.min(1.1,n.tension)}:{bite:{lift:0,bend:.22},show:{lift:27,bend:.3}}[e]??{lift:0,bend:0}}idle(e){return this.float.copy(this.tip),this.float.y-=.62,this.float.x+=Math.sin(e*1.9)*.03,{size:.5,sag:.02}}cast(e){let{time:t,target:n}=this.angling;if(t<.5)return this.idle(e);let r=Math.min(1,(t-.5)/.65);return this.float.set(W(this.tip.x,n.x,r),W(this.tip.y-.4,.02,r)+7*r*(1-r),W(this.tip.z,n.z,r)),{size:.5+.5*r,sag:-.5*r*(1-r)}}wait(e){let{time:t,target:n}=this.angling,r=this.calm?0:Math.sin(e*1.3)*.012,i=Math.max(0,Math.sin(t*2.1)-.93)*1.4;return this.float.set(n.x,.015+r-i,n.z),this.world.tackle.float.rotation.set(.1+r*6,0,.16),{size:1,sag:.55}}bite(){let{time:e,target:t}=this.angling;return this.float.set(t.x+Math.sin(e*9)*.12,-.2-.16*Math.sin(e*7),t.z+Math.cos(e*6)*.12),{size:1,sag:.1}}fight(){let{time:e,target:t,fight:n}=this.angling,r=(Math.sin(e*.9)*.35+Math.sin(e*2.3)*.12)*Math.min(1,e),i=t.heading+r,a=Math.max(2.4,n.distance);return this.float.set(this.player.x+Math.sin(i)*a,-.12-.1*n.surge,this.player.z-Math.cos(i)*a),{size:1,sag:.25*Math.max(0,.5-n.tension)}}show(e){let{camera:t,player:n}=this,{fish:r}=this.world.tackle,i=t.aspect<1,a=Math.max(.62,r.scale.x*(i?2.1:1.6)),o=Math.tan(t.fov*H/2)*a;return this.float.set((i?0:.4)*o*t.aspect,(i?.52:.74)*o,-a),t.localToWorld(this.float),r.position.copy(this.float),r.rotation.set(0,-n.yaw*H+Math.sin(e*.8)*.55,Math.sin(e*1.7)*.05,`YXZ`),{size:1,sag:0}}},bN=[{does:`gnaw`,spot:`birch`,seconds:30},{does:`go`,by:[`trunk`]},{does:`gnaw`,spot:`trunk`,seconds:4},{does:`go`,by:[`bank`,`shallows`,`store`],carries:!0},{does:`push`,spot:`store`,seconds:3,carries:!0},{does:`round`,seconds:45},{does:`go`,by:[`shallows`,`bank`,`birch`]}],xN=bN.findIndex(({does:e})=>e===`round`),SN=150,CN=-.13,wN={walk:.6,swim:.85,run:2,dash:2.4},TN=.13,EN=2.6,eP=10,tP=.9,nP=[5,9],rP=[2.4,3.6],iP=.6,aP=.35,oP=[9,36],sP=.3,cP=.5,lP=.7,uP=4.2,dP=2.2,fP=([e,t])=>e+Math.random()*(t-e),pP=class{x=0;z=0;turn=0;step=0;since=0;passed=0;angle=0;strides=0;pace=0;flight=null;divedAt=-99;alarm=0;listening=0;heard=0;nextListening=0;isShown=!1;photoPoint=new z;constructor({world:e,player:t,say:n,hear:r}){let{lake:i,water:a,splash:o,beaver:s,storedBranch:c,backwater:l}=e;Object.assign(this,{lake:i,water:a,splash:o,model:s,storedBranch:c,player:t,say:n,hear:r}),this.spots=l.spots,this.round=l.round,this.beginDay()}beginDay(){this.begin(0),Object.assign(this,{flight:null,alarm:0,divedAt:-99}),this.stand(this.spots.birch),this.work()}begin(e){this.step=e%bN.length,this.since=this.passed=0}work(){this.heard=0,this.nextListening=fP(nP)}stand({x:e,z:t,turn:n}){Object.assign(this,{x:e,z:t,turn:n})}get ground(){return this.lake.height(this.x,this.z)}get isAfloat(){return this.ground<CN}get isHiding(){return this.flight===`hides`}get isListening(){return this.heard>0}get isGnawing(){return this.isShown&&!this.flight&&!this.isListening&&bN[this.step].does===`gnaw`}get isAtWork(){let{does:e,carries:t}=bN[this.step];return!this.flight&&(e===`gnaw`||!!t)}get distance(){return Math.hypot(this.player.x-this.x,this.player.z-this.z)}get isInEarshot(){return this.isShown&&!this.flight&&!this.isAfloat&&this.distance<oP[1]+8}get status(){return this.flight||this.isAfloat||this.distance>60?``:this.isListening?X.beaver.listens:X.beaver.busy}update(e,t){this.isShown=this.distance<SN,this.isShown?(this.pace=0,this.flight?this.flee(e,t):(this.listen(e),this.isFrightened()?(this.flight=`runs`,this.wayOut=this.isAfloat?[`deep`]:[`bank`,`shallows`,`deep`],this.passed=0,this.flee(e,t)):this.isListening||this.live(e))):this.beginDay()}live(e){let{does:t,by:n,spot:r,seconds:i}=bN[this.step];this.since+=e;let a=this.since>i;t===`go`?a=this.follow(e,n,!1):t===`round`?this.swimRound(e):this.turnTo(this.spots[r].turn,e),a&&(this.storedBranch.visible||=t===`push`,this.begin(this.step+1))}swimRound(e){let[t,n]=this.round(this.angle);Math.hypot(t-this.x,n-this.z)<.9&&(this.angle+=TN*e),this.go(e,{x:t,z:n},wN.swim)}follow(e,t,n){let r=this.spots[t[this.passed]],i=this.isAfloat?n?wN.dash:wN.swim:n?wN.run:wN.walk;return this.go(e,r,i)&&this.passed++,this.passed>=t.length}go(e,{x:t,z:n},r){let[i,a]=[t-this.x,n-this.z],o=Math.hypot(i,a);if(o<.06)return!0;let s=this.turnTo(Math.atan2(-i,-a),e),c=Math.min(o,r*e*U(1.25-s,.1,1));return this.x+=i/o*c,this.z+=a/o*c,this.pace=e>0?c/e:0,this.strides+=e*Math.min(26,this.pace*22),!1}turnTo(e,t){let n=Math.atan2(Math.sin(e-this.turn),Math.cos(e-this.turn));return this.turn+=U(n,-2.6*t,EN*t),Math.abs(n)}listen(e){let{player:t}=this,n=!this.isAfloat;n?this.isListening?(this.heard+=e,this.heard>this.patience&&this.alarm<.5&&this.work()):(this.nextListening-=e,this.nextListening<=0&&(this.heard=e,this.patience=fP(rP))):this.work();let r=+!!this.isListening;this.listening+=U(r-this.listening,-2.5*e,4*e);let i=1-G(...oP,this.distance),a=this.isListening?+(this.heard>iP):aP,o=t.haste*(t.isLow?cP:1),s=n?Math.max(0,o*i*a-sP):0;this.alarm=U(this.alarm+(s?s*lP:-.16)*e,0,1)}isFrightened(){return this.isAfloat?!this.player.aboard&&this.distance<dP:this.alarm>=1||this.distance<uP}flee(e,t){this.flight===`hides`?t>this.divedAt+eP&&this.comeBack():(this.listening=Math.max(0,this.listening-4*e),(this.follow(e,this.wayOut,!0)||this.ground<-.36)&&(this.slap(t),this.say(X.beaver.dived)))}slap(e){this.flight=`hides`,this.divedAt=e,this.splash.burst(this.x,this.z,1),this.hear(`slap`,{at:{x:this.x,y:0,z:this.z}});for(let e of[2,1.3,1.6])this.water.ring(this.x+(Math.random()-.5)*.7,this.z+(Math.random()-.5)*.7,e)}comeBack(){let e=e=>{let[t,n]=this.round(e);return Math.hypot(t-this.player.x,n-this.player.z)};this.angle=[0,1.57,3.14,4.71].sort((t,n)=>e(n)-e(t))[0],[this.x,this.z]=this.round(this.angle),this.flight=null,this.alarm=0,this.begin(xN)}isHit(e){let{player:t}=this;if(!t.aboard||Math.abs(t.speed)<=tP||this.isHiding||!this.isShown||!this.isAfloat)return!1;let n=Math.sin(t.heading*H),r=Math.cos(t.heading*H),i=this.x-t.x,a=this.z-t.z,o=n*i-r*a,s=r*i+n*a;return o<=-2.4||o>=2.9||Math.abs(s)>=1.15?!1:(t.speed*=.15,this.slap(e),!0)}find(e){return this.isShown&&!this.isHiding&&(!e||this.isAtWork)?this.photoPoint:null}place(e,t){let{model:n,x:r,z:i,isAfloat:a}=this,o=this.isHiding?U((e-this.divedAt)/.5,0,1):0;if(n.visible=this.isShown&&o<1,!n.visible)return;let{does:s,carries:c}=bN[this.step],l=!this.flight&&s===`gnaw`,u=a?`swim`:l?`sit`:`walk`;n.position.set(r,a?-.5*o:this.ground,i),n.rotation.set(-.5*o,this.turn,0,`YXZ`),this.photoPoint.set(r,a?0:this.ground+(l?.33:.15),i),n.pose(u,{time:l?e:this.strides,listening:this.listening,toward:this.bearingOfPlayer(),carries:!this.flight&&!!c}),a&&this.pace>.2&&t&&e%.7<t&&this.water.ring(r,i,.6)}bearingOfPlayer(){let e=Math.atan2(this.x-this.player.x,this.z-this.player.z)-this.turn;return U(Math.atan2(Math.sin(e),Math.cos(e)),-1.1,1.1)}},mP=12,hP=2.5,gP=.14,_P=.45,vP=.42,yP=1.5,bP=6,xP=3.2,SP={small:1,big:.5},CP=new z,wP=new z,TP=class{isHome=!1;sinceSearch=9;quiet=0;stage=`away`;time=0;rested=bP;leaf=new z;from=new z;hasCome=!1;warm=1;constructor({shore:e,lake:t,player:n,eyes:r,hawkers:i,damselfly:a,say:o}){Object.assign(this,{shore:e,lake:t,player:n,eyes:r,damselfly:a,say:o}),this.hawkers=i.map((e,t)=>({mesh:e,at:e.position,speed:new z,goal:new z,pause:t,isNew:!0}))}get photoPoint(){return this.stage===`sitting`?this.damselfly.position:null}isOut(e){return this.warm>=SP[e]&&this.player.y>0}update(e,t){let{player:n}=this;this.sinceSearch+=e,this.sinceSearch>1&&(this.sinceSearch=0,this.isHome=this.shore.padsNear(n.x,n.z,7).length>mP),this.quiet=n.haste<gP&&this.isOut(`small`)?this.quiet+e:0,this.time+=e,this.rested+=e,this[this.stage](t),this.hawkers.forEach(n=>this.patrol(n,e,t))}enter(e){this.stage=e,this.time=0}away(){if(this.isHome&&this.quiet>hP&&this.rested>bP){let e=this.chooseLeaf();if(e){this.leaf.set(e.x+e.size*.3,.05,e.z);let{x:t,z:n}=this.eyes,r=Math.atan2(e.x-t,n-e.z)+.9;this.from.set(e.x+Math.sin(r)*5,1.3,e.z-Math.cos(r)*5),this.enter(`coming`)}}}chooseLeaf(){let{x:e,z:t}=this.eyes,[n,r]=this.player.aboard?[2.4,4.4]:[.72,2];return this.shore.padsNear(e,t,r).filter(r=>{let i=Math.atan2(r.x-e,t-r.z)/H-this.player.yaw;return r.distance>n&&r.size>.14&&Math.abs((i+540)%360-180)<22})[0]}flyBetween(e,t){let{damselfly:n,leaf:r,from:i}=this,a=1-(1-e)**2;wP.copy(n.position),n.position.lerpVectors(i,r,a),n.position.x+=Math.sin(t*7)*.05*(1-e),n.position.y+=Math.sin(e*Math.PI)*.16+Math.sin(t*9)*.02*(1-e),wP.sub(n.position),wP.lengthSq()>1e-8&&n.rotation.set(0,Math.atan2(wP.x,wP.z),0),n.fly(t)}coming(e){if(this.flyBetween(U(this.time/yP,0,1),e),this.player.haste>_P)this.fleeFrom(this.damselfly.position);else if(this.time>yP){let{x:t,z:n}=this.eyes;this.damselfly.position.copy(this.leaf),this.damselfly.rotation.set(.05,Math.atan2(t-this.leaf.x,n-this.leaf.z)+1.25,0),this.damselfly.rest(e),this.enter(`sitting`),this.hasCome||(this.hasCome=!0,this.say(X.dragonfly.sits))}}sitting(e){this.damselfly.rest(e);let t=this.damselfly.position.distanceTo(this.eyes)<vP;(this.player.haste>_P||t||!this.isOut(`small`))&&this.fleeFrom(this.leaf)}fleeFrom(e){let t=Math.random()*6.283;this.leaf.copy(e),this.from.set(e.x+Math.sin(t)*6,2,e.z+Math.cos(t)*6),this.enter(`leaving`)}leaving(e){this.flyBetween(U(1-this.time/1.2,0,1),e),this.time>1.2&&(this.rested=0,this.enter(`away`))}patrol(e,t,n){let{mesh:r,at:i,speed:a}=e;if(!this.isHome){e.isNew=!0;return}let{x:o,z:s}=this.player,c=Math.hypot(i.x-o,i.z-s)>22;(e.isNew||c)&&(e.isNew=!1,this.chooseGoal(e,13),i.copy(e.goal)),e.pause-=t,e.pause<0&&i.distanceTo(e.goal)<.4&&(this.chooseGoal(e,8),e.pause=Math.random()<.5?.3+Math.random():0),CP.copy(e.goal).sub(i);let l=CP.length();if(CP.multiplyScalar(Math.min(xP,l*2.6)/Math.max(l,.01)),a.lerp(CP,Math.min(1,t*3.4)),i.addScaledVector(a,t),a.lengthSq()>.05){let e=Math.atan2(-a.x,-a.z),n=Math.atan2(Math.sin(e-r.rotation.y),Math.cos(e-r.rotation.y));r.rotation.order=`YXZ`,r.rotation.y+=n*Math.min(1,t*9),r.rotation.z=U(n,-.8,.8),r.rotation.x=-U(a.length()*.06,0,.25)}r.fly(n)}chooseGoal(e,t){let{x:n,z:r}=this.player;for(let i=0;i<8;i++){let i=Math.random()*6.283,a=1.6+Math.random()*t;if(e.goal.set(n+Math.sin(i)*a,.45+Math.random()*1.3,r+Math.cos(i)*a),this.lake.height(e.goal.x,e.goal.z)<-.1)return}}place(){this.damselfly.visible=this.stage!==`away`&&this.isOut(`small`);for(let{mesh:e,isNew:t}of this.hawkers)e.visible=this.isHome&&!t&&this.isOut(`big`)}};function EP(e,t,{x:n,z:r}){let[i,a]=[t.x-e.x,t.z-e.z],o=i*i+a*a||1,s=Math.min(1,Math.max(0,((n-e.x)*i+(r-e.z)*a)/o));return{t:s,gap:Math.hypot(e.x+i*s-n,e.z+a*s-r)}}var eF=(e,t,n)=>t.every(({x:t,z:r,radius:i})=>Math.hypot(e.x-t,e.z-r)>i+n),tF=1.5,nF=.3,rF=2.5,iF=.16,aF=(e,t)=>{let n=(t-e)%(2*Math.PI);return n>Math.PI?n-2*Math.PI:n<-Math.PI?n+2*Math.PI:n},oF=class{target=null;wish={graze:1,aside:0};graze=1;aside=0;lick=0;pace=0;stride=Math.random();time=Math.random()*60;constructor({lake:e,x:t,z:n,turn:r=0,strideLength:i,legs:a}){Object.assign(this,{lake:e,x:t,z:n,turn:r,strideLength:i,legs:a})}goTo(e,t,n){this.target={x:e,z:t,speed:n}}distanceTo({x:e,z:t}){return Math.hypot(e-this.x,t-this.z)}bearingTo({x:e,z:t}){return Math.atan2(this.x-e,this.z-t)}asideTo(e){return U(-aF(this.turn,this.bearingTo(e)),-1.15,1.15)}face(e,t){let n=aF(this.turn,this.bearingTo(e));return this.turn+=U(n,-1.5*t,tF*t),Math.abs(n)}update(e){let{target:t}=this,n=!!t,r=0;if(t){let n=this.distanceTo(t),i=t.speed>rF,a=aF(this.turn,this.bearingTo(t)),o=tF*(i?2.2:1)*e;this.turn+=U(a,-o,o);let s=t.speed*U(1.25-Math.abs(a),.2,1)*(i?1:U(n,.25,1));this.x-=Math.sin(this.turn)*s*e,this.z-=Math.cos(this.turn)*s*e,this.stride+=s*e/(this.strideLength*(i?2.1:1)),r=i?2:U(s/t.speed,.35,1),n<Math.max(nF,s*e)&&(this.target=null)}this.time+=e;let i=t=>1-Math.exp(-e*t);this.pace+=(r-this.pace)*i(5),this.graze+=((n?r>1?0:iF:this.wish.graze)-this.graze)*i(2.2),this.aside+=((n?0:this.wish.aside)-this.aside)*i(3),this.lick+=((n?0:this.wish.lick??0)-this.lick)*i(3)}place(e){let{lake:t,x:n,z:r,turn:i,legs:a,stride:o,pace:s,graze:c,aside:l,lick:u,time:d}=this,[f,p]=[Math.sin(i)*a*.5,Math.cos(i)*a*.5],m=t.height(n-f,r-p),h=t.height(n+f,r+p);e.position.set(n,(m+h)/2,r),e.rotation.set(Math.atan2(m-h,a),i,0);let g=t.height(n+p*.4,r-f*.4)-t.height(n-p*.4,r+f*.4);e.shade.rotation.z=Math.atan2(g,a*.4),e.pose({stride:o,pace:s,graze:c,aside:l,lick:u,nibble:d})}},sF={strideLength:1.3,legs:1.05},cF=[7,16],lF=[2.5,5],uF=[3,8],dF=40,fF=.85,pF=1.45,mF=3.4,hF=.95,gF=1.35,_F=.95,vF={radius:.42,along:.42},yF=4.5,bF=4.2,xF=2.35,SF=[0,34,-34,68,-68,102,-102],CF=7,wF=1.4,TF=24,EF=500,eI=([e,t])=>e+Math.random()*(t-e),tI=class extends oF{doing=`eat`;since=0;lasts=eI(cF);goal=null;pause=0;isTreated=!1;start(e,t,n={graze:0,aside:0}){Object.assign(this,{doing:e,wish:n,lasts:t,since:0,goal:null,target:null})}headFor(e,t,n){if(this.goal=e,this.distanceTo(e)<.4)return this.goal=this.target=null,!1;let{x:r,z:i}=function(e,t,n,r){let i=null;for(let a of n){let{t:n,gap:o}=EP(e,t,a);o<a.radius+r&&n>.02&&n<.98&&(!i||n<i.t)&&(i={t:n,solid:a})}if(!i)return t;let{solid:a}=i,[o,s]=[t.x-e.x,t.z-e.z],c=Math.hypot(o,s)||1,l=(a.x-e.x)*s-(a.z-e.z)*o>0?-1:1,u=a.radius+r*1.35;return{x:a.x+l*s*u/c,z:a.z-l*o*u/c}}(this,e,n,hF);return this.goTo(r,i,t),this.speed=t,!0}},nI=class{salt=null;sinceCall=0;constructor({lake:e,camp:t,models:n,bag:r,player:i,say:a}){Object.assign(this,{lake:e,camp:t,models:n,bag:r,player:i,say:a}),this.animals=n.map((n,r)=>new tI({lake:e,...t.herd[r],...sF})),this.solids=[...t.solids,...t.logs.map(({x:e,z:t})=>({x:e,z:t,radius:.7}))]}get obstacles(){let{player:e,solids:t}=this;return e.mode===`foot`?[...t,{x:e.x,z:e.z,radius:_F}]:t}distanceToMeadow({x:e,z:t}){let{meadow:n}=this.camp;return Math.hypot(e-n.x,t-n.z)}get isNear(){return this.distanceToMeadow(this.player)<EF}get offer(){if(this.salt)return{label:X.herd.putAway,run:()=>this.putAway()};let{player:e}=this;return e.mode!==`foot`||this.distanceToMeadow(e)>TF?null:{label:X.herd.call,run:()=>this.callAll()}}get isLicked(){return this.animals.some(({doing:e})=>e===`lick`)}get status(){return this.salt?this.isLicked?X.herd.lick:X.herd.come:``}photoPoint(e){if(!this.isNear)return null;let t=e.getWorldDirection(new z),n=null,r=.3;for(let i of this.animals){let[a,o]=[i.x-Math.sin(i.turn)*.3,i.z-Math.cos(i.turn)*.3],s=new z(a,this.lake.height(a,o)+1,o),c=s.clone().sub(e.position).normalize().dot(t);c>r&&(r=c,n=s)}return n}callAll(){this.sinceCall=0,this.animals.forEach((e,t)=>{e.isTreated=!1,e.pause=.5+.45*t}),this.gather()}gather(){let{player:e,lake:t,solids:n}=this;this.salt={x:e.x,z:e.z};let r=this.animals.filter(e=>!e.isTreated).sort((t,n)=>t.distanceTo(e)-n.distanceTo(e)),i=SF.map(t=>mg(e.x,e.z,e.yaw+t,xF)).map(([e,t])=>({x:e,z:t})).filter(e=>eF(e,n,.6)&&t.height(e.x,e.z)>.1).slice(0,r.length);for(let e of r)i.length&&(i.sort((t,n)=>e.distanceTo(n)-e.distanceTo(t)),e.start(`come`,dF),e.spot=i.pop())}putAway(){this.salt=null;for(let e of this.animals)(e.doing===`come`||e.doing===`lick`)&&e.start(`listen`,eI(lF),{graze:0,aside:e.asideTo(this.player)})}holdSalt(e){let{salt:t,player:n,animals:r}=this;this.sinceCall+=e,n.mode!==`foot`||this.distanceToMeadow(n)>30?this.putAway():r.every(({isTreated:e})=>e)?(this.salt=null,this.say(X.herd.done)):Math.hypot(n.x-t.x,n.z-t.z)>wF&&this.gather()}update(e){if(this.isNear){this.salt&&this.holdSalt(e);for(let t of this.animals)this.mind(t,e),t.update(e);this.keepApart(e),this.keepOff(this.player)}}mind(e,t){let{player:n}=this;e.since+=t,e.doing===`come`?this.come(e,t):e.doing===`lick`?(e.face(n,t),e.since>CF&&(e.isTreated=!0,this.walkOn(e))):this.isStartled(e)?this.stepAside(e):e.goal?this.goOn(e):e.since>e.lasts&&this.next(e)}come(e,t){let{player:n}=this;e.pause-=t,e.pause>0?e.wish={graze:0,aside:e.asideTo(n)}:(e.target||!e.headFor(e.spot,pF,this.obstacles)&&e.face(n,t)<.12&&e.start(`lick`,CF,{graze:0,aside:0,lick:1}),e.since>e.lasts&&(e.isTreated=!0,this.graze(e)))}get isInEarshot(){return this.animals.some(e=>e.distanceTo(this.player)<2*bF)}isStartled(e){let{player:t}=this;return t.mode===`foot`&&t.pace>yF&&e.distanceTo(t)<bF}stepAside(e){if(e.speed===mF&&e.goal){this.goOn(e);return}let{player:t}=this,n=Math.atan2(e.z-t.z,e.x-t.x);for(let t of[0,.6,-.6,1.2,-1.2]){let r={x:e.x+Math.cos(n+t)*6,z:e.z+Math.sin(n+t)*6};if(this.isGrass(r)){e.start(`walk`,dF),e.headFor(r,mF,this.obstacles);return}}}goOn(e){let{player:t,obstacles:n}=this;e.speed<mF&&this.isInWayOf(e)?e.start(`listen`,eI(lF),{graze:0,aside:e.asideTo(t)}):(e.since>e.lasts||!e.target&&!e.headFor(e.goal,e.speed,n))&&this.graze(e)}isInWayOf(e){let{player:t}=this,{x:n,z:r,turn:i,target:a}=e;return t.mode!==`foot`||!a||Math.abs(aF(i,e.bearingTo(a)))>.5?!1:Math.hypot(t.x-n+Math.sin(i)*1.2,t.z-r+Math.cos(i)*1.2)<_F}graze(e){e.start(`eat`,eI(cF),{graze:1,aside:0})}next(e){if(e.doing===`eat`&&Math.random()<.55){let{player:t}=this,n=t.mode===`foot`&&e.distanceTo(t)<14?e.asideTo(t):(Math.random()-.5)*2;e.start(`listen`,eI(lF),{graze:0,aside:n})}else e.doing===`walk`?this.graze(e):this.walkOn(e)}walkOn(e){let{meadow:t}=this.camp,n=this.distanceToMeadow(e)>t.radius;for(let r=0;r<20;r++){let r=Math.random()*2*Math.PI,i=n?t:e,a=n?Math.random()*t.radius*.8:eI(uF),o={x:i.x+Math.cos(r)*a,z:i.z+Math.sin(r)*a};if(this.isGrass(o)&&this.isAlone(o,e)){e.start(`walk`,dF),e.headFor(o,fF,this.obstacles);return}}this.graze(e)}isGrass(e){let{camp:t,solids:n,lake:r}=this;return this.distanceToMeadow(e)<t.meadow.radius&&eF(e,n,1.15)&&r.height(e.x,e.z)>.4}isAlone(e,t){return[...this.animals.filter(e=>e!==t).map(e=>e.goal??e),this.player].every(({x:t,z:n})=>Math.hypot(e.x-t,e.z-n)>2.6)}keepApart(e){let{animals:t,solids:n,obstacles:r}=this,i=Math.min(1,e*2.5)/2;for(let e=0;e<t.length;e++)for(let n=0;n<e;n++){let[r,a]=[t[e],t[n]],o=r.distanceTo(a);if(o<gF&&o>0){let[e,t]=[(r.x-a.x)/o*(gF-o)*i,(r.z-a.z)/o*(gF-o)*i];r.x+=e,r.z+=t,a.x-=e,a.z-=t}}for(let e of t)for(let{x:t,z:i,radius:a}of e.goal?r:n){let[n,r]=[e.x-t,e.z-i],o=Math.hypot(n,r),s=a+hF/2;o<s&&o>0&&(e.x=t+n/o*s,e.z=i+r/o*s)}}keepOff(e){if(e.mode!==`foot`)return;let t=vF.radius+.3;for(let{x:n,z:r,turn:i}of this.animals)for(let a of[-vF.along,vF.along]){let[o,s]=[e.x-n+Math.sin(i)*a,e.z-r+Math.cos(i)*a],c=Math.hypot(o,s);c<t&&c>0&&(e.x+=o/c*(t-c),e.z+=s/c*(t-c))}}place(e,t,n){let{models:r,animals:i,bag:a,isNear:o}=this,s=this.player.mode!==`foot`;r.forEach((e,t)=>{e.visible=o,o&&(i[t].place(e),e1(e,s))}),a.visible=!!this.salt&&!n,a.visible&&(this.shaken=this.isLicked?0:Math.max(0,Math.sin(this.sinceCall*1.5+.6)),a.hold(t,e,this.shaken))}},rI=5.5,[iI,aI]=[1.5,8],oI=64,sI={low:-52,high:16},cI=.9,[lI,uI]=[40,700],dI=8,fI=42,pI=6,mI=class{constructor({lake:e,player:t,deck:n}){Object.assign(this,{lake:e,player:t,deck:n}),[this.x,this.z]=n.at(n.stand.out,n.stand.aside)}get isRaised(){return!!this.player.glass}get isInReach(){let{player:e}=this;return e.mode===`foot`&&Math.hypot(e.x-this.x,e.z-this.z)<cI}raise(){let{player:e}=this;e.glass={...sI},this.show(rI),e.turnHead(0,0),this.pointAt(this.spot())}lower(){this.player.glass=null}show(e){let t=U(e,iI,aI);Object.assign(this.player.glass,{field:t,share:t/oI})}zoom(e){this.show(this.player.glass.field/e)}update(e){let{glass:t}=this.player,{x:n,z:r}=this.spot(),i=1-Math.exp(-e*pI);this.pointAt({x:t.x+(n-t.x)*i,z:t.z+(r-t.z)*i})}pointAt({x:e,z:t}){let{player:n}=this,[r,i]=[n.x-e,n.z-t],a=fI/Math.max(fI,Math.hypot(r,i));Object.assign(n.glass,{x:e,z:t,before:{x:r*a,z:i*a}})}spot(){let{lake:e,player:t}=this,n=Math.tan(t.pitch*H),r,i;for(let a=lI;a<=uI&&([r,i]=mg(t.x,t.z,t.yaw,a),!(t.y+n*a<Math.max(0,e.height(r,i))));a+=dI);return{x:r,z:i}}},hI=2.3,gI=115,_I=7,vI=[`osprey`,`swans`,`maral`],yI=class{knowsZoom=!1;constructor({world:e,player:t,book:n,behindCurtain:r,openNote:i,say:a,touch:o}){let{lake:s,hill:c}=e;Object.assign(this,{hill:c,player:t,book:n,behindCurtain:r,openNote:i,say:a,touch:o}),this.binoculars=new mI({lake:s,player:t,deck:c.deck})}get offer(){let{binoculars:e,player:t,hill:n}=this;if(e.isRaised)return{label:X.lookout.lower,run:()=>this.lower()};if(t.mode!==`foot`)return null;if(e.isInReach)return{label:X.lookout.raise,run:()=>this.raise()};let r=e=>n=>Math.hypot(n.x-t.x,n.z-t.z)<e,i=n.boards.find(r(hI));return i?{label:X.lookout.read,run:()=>this.read(i)}:[n.start].some(r(_I))?{label:X.lookout.shortCut,run:()=>this.behindCurtain(()=>t.standAt(n.top))}:null}get status(){if(!this.binoculars.isRaised)return``;let e=vI.find(e=>!this.book.has(e));return X.lookout[e??`allFound`]}read({id:e}){this.openNote({...X.boards[e],actions:[[X.answers.next,()=>{}]]})}async raise(){await this.behindCurtain(()=>this.binoculars.raise()),this.knowsZoom||=(this.say(this.touch?X.lookout.zoomByFingers:X.lookout.zoomByMouse),!0)}lower(){this.binoculars.isRaised&&this.behindCurtain(()=>this.binoculars.lower())}zoom(e){this.binoculars.isRaised&&this.binoculars.zoom(e)}update(e,t){if(this.binoculars.isRaised){let n=t.turn+(t.aside??0);this.player.turnHead(n*gI*e,t.forward*gI*e),this.binoculars.update(e)}}},bI=60,xI=.9,SI=.4,CI=.6,wI=4,TI=2.8,EI=44,eL=8,tL=70,nL=130,rL=14,iL=16,aL=2.4,oL=class{spot=null;rumour=0;constructor({lake:e,model:t,player:n,book:r,camp:i,openNote:a,onReport:o,onTake:s,random:c=Math.random}){Object.assign(this,{lake:e,model:t,player:n,book:r,camp:i,openNote:a,onReport:o,onTake:s,random:c}),this.planting=o7(e),this.hide()}hide(){let{book:e,random:t,spot:n}=this,r=gb.filter(t=>!e.finds.includes(t)),i=(e=>e[Math.floor(t()*e.length)])(r.length?r:gb),a=C_.filter(e=>e!==n?.place);for(this.spot=null,this.rumour=0;a.length&&!this.spot;){let[e]=a.splice(Math.floor(t()*a.length),1),n=this.findSpot(e);this.spot=n&&{id:i,place:e,...n}}this.model.show(this.spot)}findSpot(e){let[t,n]=_b;for(let r=0;r<bI;r++){let r=t+(n-t)*this.random(),[i,a]=mg(e.x,e.z,this.random()*360,r);if(this.isGood(i,a,e))return{x:i,y:this.lake.height(i,a),z:a}}return null}isGood(e,t,{boat:n}){let{lake:r,player:i,camp:a}=this;return r.height(e,t)<xI||i.wood.floorAt(e,t)!==null?!1:Math.hypot(r.height(e+1,t)-r.height(e-1,t),r.height(e,t+1)-r.height(e,t-1))/2<SI&&r.cover(e,t)<CI&&r.trail.offset(e,t)>wI&&a.solids.every(n=>Math.hypot(n.x-e,n.z-t)>n.radius+1)&&(!n||this.isNearWater(e,t))&&this.isOpen(e,t)}isOpen(e,t){let n=e=>Math.floor((e-TI)/EI)*EI,r=[];for(let i=n(e);i<e+TI;i+=EI)for(let e=n(t);e<t+TI;e+=EI)this.planting.trees(i,e,EI,r);for(let n=0;n<r.length;n+=eL)if(Math.hypot(r[n]-e,r[n+2]-t)<TI)return!1;return!0}isNearWater(e,t){for(let n=5;n<=tL;n+=5)for(let r=0;r<360;r+=30)if(this.lake.height(...mg(e,t,r,n))<-.7)return!0;return!1}get distance(){let{spot:e,player:t}=this;return e?Math.hypot(e.x-t.x,e.z-t.z):1/0}get offer(){return this.player.mode===`foot`&&this.distance<aL?{label:X.relics.look,run:()=>this.look()}:null}get status(){let{distance:e}=this;return e<iL&&!this.player.aboard?X.relics.near:e<nL&&this.rumour<rL?X.relics.rumour:``}look(){let{title:e,text:t}=X.relics.finds[this.spot.id];this.openNote({look:`find`,title:e,text:t,foot:X.relics.leave,actions:[[X.relics.report,()=>this.report()],[X.relics.take,()=>this.take()]]})}report(){let{id:e,x:t,y:n,z:r}=this.spot;this.book.addFind(e),this.onReport(e,new z(t,n+this.model.height,r)),this.hide()}take(){this.hide(),this.onTake()}get thanks(){let e=this.book.finds.length;return oA(e<gb.length?X.relics.thanks:X.relics.allFound,{sum:EM(uN),count:e,most:gb.length})}update(e){this.distance<nL&&(this.rumour+=e)}},sL=[9,17],cL=[3,5.5],lL=[4,9],uL=.95,dL=7.5,fL={low:40,up:62},pL={low:24,walk:40,run:58},mL=55,hL=110,gL=([e,t])=>e+Math.random()*(t-e),_L=class{since=0;doing=`eat`;lasts=8;constructor({lake:e,player:t,glade:n}){Object.assign(this,{player:t,glade:n});let{x:r,z:i}=n;this.hind=new oF({lake:e,x:r,z:i,turn:1.2,strideLength:1.35,legs:.98}),this.calf=new oF({lake:e,x:r+2.1,z:i+1.4,turn:2,strideLength:.72,legs:.5}),this.calf.wish.graze=0}get photoPoint(){if(this.doing===`hide`)return null;let{hind:e,calf:t}=this;return new z(e.x+(t.x-e.x)*.42,e.lake.height(e.x,e.z)+.85,e.z+(t.z-e.z)*.42)}get isInEarshot(){return![`flee`,`hide`].includes(this.doing)&&this.hind.distanceTo(this.player)<pL.run+8}start(e,t){Object.assign(this,{doing:e,lasts:t,since:0})}update(e){let{hind:t,calf:n,player:r,glade:i}=this;this.since+=e;let a=this.since>this.lasts,o=t.distanceTo(r),s=r.mode===`foot`,{isLow:c,pace:l}=r;this.doing===`hide`?a&&Math.hypot(r.x-i.x,r.z-i.z)>hL&&this.comeBack():(this.doing!==`flee`&&s&&o<pL[c?`low`:l>4?`run`:`walk`]&&this.flee(),this.doing===`flee`?t.target||this.start(`hide`,25):s&&o<fL[c?`low`:`up`]?(this.start(`listen`,2),t.target=null,t.wish={graze:0,aside:t.asideTo(r)}):(this.doing===`walk`?!t.target:a)&&this.goOn(),this.doing!==`flee`&&this.mindCalf(e),t.update(e),n.update(e))}goOn(){let{hind:e,glade:t}=this;if(this.doing===`eat`)this.start(`listen`,gL(cL)),e.wish={graze:0,aside:(Math.random()-.5)*2};else if(this.doing===`listen`&&Math.random()<.7){this.start(`walk`,60);for(let n=0;n<12;n++){let n=Math.random()*2*Math.PI,r=gL(lL),i=e.x+Math.cos(n)*r,a=e.z+Math.sin(n)*r;if(Math.hypot(i-t.x,a-t.z)<t.radius){e.goTo(i,a,uL);return}}e.goTo(t.x,t.z,uL)}else this.start(`eat`,gL(sL)),e.wish={graze:1,aside:0}}mindCalf(){let{hind:e,calf:t}=this,n={x:e.x+Math.cos(e.turn)*1.7,z:e.z-Math.sin(e.turn)*1.7};!t.target&&t.distanceTo(e)>3.6&&t.goTo(n.x+Math.random()-.5,n.z+Math.random()-.5,uL*1.25);let r=this.doing===`listen`;t.wish={graze:r?0:Math.max(0,Math.sin(t.time*.35))*.9,aside:r?e.wish.aside*.7:.5*Math.sin(t.time*.5)}}flee(){let{hind:e,calf:t,player:n}=this;this.start(`flee`,30);let r=Math.atan2(e.z-n.z,e.x-n.x),[i,a]=[Math.cos(r),Math.sin(r)];e.goTo(e.x+i*mL,e.z+a*mL,dL),t.goTo(e.x+i*mL-a*3,e.z+a*mL+i*3,dL*.98)}comeBack(){let{hind:e,calf:t,glade:n}=this;Object.assign(e,{x:n.x,z:n.z,target:null,pace:0}),Object.assign(t,{x:n.x+2,z:n.z+1.2,target:null,pace:0}),this.start(`listen`,3)}place({hind:e,calf:t}){e.visible=t.visible=this.doing!==`hide`,this.hind.place(e),this.calf.place(t)}},vL=[30,17],yL=.016,bL=.09,xL=[0,1.9,2.9,3.8,5.6],SL=1.4,CL=75,wL=class{angle=.6;time=0;sinceRing=0;shift={x:0,z:0};constructor({lake:e,water:t,player:n,bay:r}){Object.assign(this,{lake:e,water:t,player:n,bay:r})}at(e){let{bay:t,shift:n}=this,[r,i]=[Math.sin(t.turn),Math.cos(t.turn)],a=e=>[vL[0]*Math.cos(e),vL[1]*Math.sin(e)*(1+.25*Math.cos(e))],[o,s]=a(e),[c,l]=a(e+.01),u=t.x+n.x+r*o+i*s,d=t.z+n.z-i*o+r*s,f=r*(c-o)+i*(l-s),p=-i*(c-o)+r*(l-s);return{x:u,z:d,turn:Math.atan2(-f,-p)}}get photoPoint(){let{x:e,z:t}=this.at(this.angle-.12);return new z(e,.3,t)}get way(){return .5+.5*Math.cos(this.time*bL)}update(e){let{player:t,shift:n,water:r}=this;this.time+=e,this.angle+=yL*2*this.way*e;let{x:i,z:a}=this.at(this.angle),o=Math.hypot(t.x-i,t.z-a);if(o<CL){let[r,s]=[(i-t.x)/o*1.3*e,(a-t.z)/o*1.3*e];this.lake.height(i+r*60,a+s*60)<-.8&&(n.x+=r,n.z+=s)}else n.x*=1-.01*e,n.z*=1-.01*e;this.sinceRing+=e,this.sinceRing>SL&&(this.sinceRing=0,r.ring(i,a,.25+.35*this.way))}place(e){let t=G(.3,.08,this.way),n=Math.floor(this.time*bL/(2*Math.PI))%2?0:e.length-1;e.forEach((r,i)=>{let a=i===0||i===e.length-1,o=Math.sin(this.time*.6+i*2.1),{x:s,z:c,turn:l}=this.at(this.angle-(xL[i]+.25*o)/24),u=a?0:.5*Math.sin(this.time*.23+i*2.4);r.position.set(s+Math.cos(l)*u,.006*Math.sin(this.time*1.7+i),c-Math.sin(l)*u),r.rotation.set(0,l+.2*t*o,0);let d=i===n?t*G(-.2,.25,Math.sin(this.time*.8)):0;r.pose({dip:d,aside:(a?.7:.4)*Math.sin(this.time*.37+i*1.7)})})}},TL=1300,EL=60;function eR(e,t,n){let r=e/t,i=e=>pg(e,n,7)*2-1;return W(i(Math.floor(r)),i(Math.floor(r)+1),G(0,.14,r-Math.floor(r)))}var tR=class{constructor({world:e,player:t}){let{lake:n,water:r,hill:i}=e;Object.assign(this,{player:t,hill:i,models:e.seenFromAbove}),this.marals=new _L({lake:n,player:t,glade:i.glade}),this.swans=new wL({lake:n,water:r,player:t,bay:i.bay}),this.osprey=new z(i.nest.x,i.nest.y+.3,i.nest.z)}get isNear(){let{player:e,hill:t}=this;return Math.hypot(e.x-t.start.x,e.z-t.start.z)<TL}find(e){return this.isNear?e===`osprey`?this.osprey:this[e].photoPoint:null}update(e){this.isNear&&(this.marals.update(e),this.swans.update(e))}place(e){let{models:t,player:n,isNear:r}=this;if(t.visible=r,!r)return;this.marals.place(t),this.swans.place(t.swans);let[i]=t.swans,a=Math.hypot(i.position.x-n.x,i.position.z-n.z)<EL;for(let e of t.swans)e1(e,a);t.osprey.pose({aside:1.15*eR(e,2.3,1),nod:.22*eR(e,3.1,2)}),t.chicks.children.forEach((t,n)=>{t.position.y=.03+.04*eR(e,4+n,3+n),t.rotation.y=n+.9*eR(e,1.9+.4*n,5+n)})}},nR=7.5,rR=11,iR=1.7,aR=.45,oR=2.2,sR=new z,cR=new z,lR=class{at=new z;heading=0;speed=aR;isHere=!1;members=[];constructor({lake:e,fish:t,pike:n}){Object.assign(this,{lake:e,pike:n}),this.members=t.map(e=>({mesh:e,at:e.position,speed:new z})),this.pikeAt=new z}get photoPoint(){return this.isHere?this.at:null}level(e,t,n){return U(n,this.lake.height(e,t)+.28,-.3)}appear(e){for(let t=0;t<12;t++){let n=(Math.random()-.5)*(70+t*24),r=(e.yaw+n)*H,i=e.x+Math.sin(r)*nR,a=e.z-Math.cos(r)*nR;if(this.lake.height(i,a)<-1){this.at.set(i,this.level(i,a,e.y-.2),a),this.heading=r+Math.PI+(n>0?.5:-.5);for(let{mesh:e,at:t,speed:n}of this.members)t.copy(this.at).add(e.home),n.set(0,0,0);this.isHere=!0;return}}}update(e,t,n){if(!n.isDiving){this.isHere=!1;return}let r=Math.hypot(this.at.x-n.x,this.at.z-n.z);if((!this.isHere||r>rR)&&(this.appear(n),this.placePike(n)),this.isHere){this.lead(e,t,n,r);for(let n of this.members)this.follow(n,e,t);this.watchPike(e,n)}}lead(e,t,n,r){let i=Math.atan2(n.x-this.at.x,this.at.z-n.z),a=r<iR,o=a?i+Math.PI:i+(r>4.5?.5:1.45),s=Math.atan2(Math.sin(o-this.heading),Math.cos(o-this.heading));this.heading+=s*Math.min(1,e*(a?5:.7))+Math.sin(t*.7)*e*.25,this.speed+=((a?oR:aR)-this.speed)*Math.min(1,e*(a?6:.8));let c=this.at.x+Math.sin(this.heading)*this.speed*e,l=this.at.z-Math.cos(this.heading)*this.speed*e;this.lake.height(c,l)<-1?(this.at.x=c,this.at.z=l):this.heading+=e*3;let u=this.level(this.at.x,this.at.z,n.y-.1+.25*Math.sin(t*.3));this.at.y+=(u-this.at.y)*Math.min(1,e*.8)}follow({mesh:e,at:t,speed:n},r,i){let a=Math.sin(this.heading),o=Math.cos(this.heading),{home:s,phase:c}=e;cR.set(this.at.x+o*s.x-a*s.z,this.at.y+s.y+.05*Math.sin(i*.9+c),this.at.z+a*s.x+o*s.z),cR.y=this.level(cR.x,cR.z,cR.y),sR.copy(cR).sub(t).multiplyScalar(2.2+Math.sin(c*3)),n.lerp(sR,Math.min(1,r*3)),t.addScaledVector(n,r),e.swimAlong(n.x+a*.2,n.y*.6,n.z-o*.2)}placePike(e){let t=(e.yaw+(Math.random()<.5?-1:1)*(24+20*Math.random()))*H,n=e.x+Math.sin(t)*5,r=e.z-Math.cos(t)*5;this.pikeAt.set(n,this.level(n,r,this.lake.height(n,r)+.4),r),this.pikeHeading=t+1.9,this.pikeSpeed=0,this.isPikeHere=this.lake.height(n,r)<-1}watchPike(e,t){let{pike:n,pikeAt:r}=this;r.distanceTo(t)<iR&&(this.pikeSpeed=4.5),this.pikeSpeed*=Math.exp(-e*.8),this.pikeSpeed>.05&&(r.x+=Math.sin(this.pikeHeading)*this.pikeSpeed*e,r.z-=Math.cos(this.pikeHeading)*this.pikeSpeed*e,r.y=this.level(r.x,r.z,r.y)),n.position.copy(r),n.swimAlong(Math.sin(this.pikeHeading),0,-Math.cos(this.pikeHeading))}place(e){for(let{mesh:t}of this.members)t.visible=e&&this.isHere;this.pike.visible=e&&this.isHere&&this.isPikeHere}},uR=18,dR=4,fR=5,pR=-1.15,mR=.3,hR=-1.5,gR=class{air=1;sinceRing=0;hasDived=!1;wasDiving=!1;wasSwimming=!1;constructor({lake:e,water:t,drops:n,player:r,say:i,hear:a}){Object.assign(this,{lake:e,water:t,drops:n,player:r,say:i,hear:a})}jumpIn(){let{player:e}=this;e.jumpIn(),this.splash(2),this.hear(`plunge`),this.say(e.isSwimming?X.swimming.water:X.swimming.shallow)}splash(e){let{x:t,z:n}=this.player;this.drops.burst(t,n,.4*e);for(let r of[1,.7,.8])this.water.ring(t+(Math.random()-.5)*.7,n+(Math.random()-.5)*.7,e*r)}get offer(){let{player:e}=this;return e.isSwimming?e.isDiving?{label:X.swimming.comeUp,run:()=>e.comeUp()}:this.air<mR||this.lake.height(e.x,e.z)>pR?null:{label:X.swimming.dive,run:()=>this.dive()}:null}dive(){this.player.dive(),this.wasDiving=!0,this.splash(1.1),this.hear(`submerge`),this.hear(`splash`,{strength:.6}),this.hasDived||(this.hasDived=!0,this.say(oA(X.swimming.firstDive,{seconds:uR})))}get status(){let e=Math.max(0,Math.ceil(this.air*uR));return this.player.isDiving?oA(X.swimming.air,{seconds:e}):``}update(e){let{player:t}=this;if(t.isSwimming&&!this.wasSwimming&&t.glide[1]<hR&&(this.splash(1.6),this.hear(`plunge`)),this.wasSwimming=t.isSwimming,!t.isDiving){this.wasDiving&&(this.wasDiving=!1,t.isSwimming&&this.hear(`emerge`)),this.air=Math.min(1,this.air+e/dR),this.leaveRings(e);return}let n=this.air*uR;this.air-=e/uR,this.air<=0?(this.air=0,t.comeUp(),this.say(X.swimming.noAir)):n>fR&&this.air*uR<=fR&&this.say(X.swimming.lastAir)}leaveRings(e){let{player:t}=this;this.sinceRing+=e*(.25+t.pace),t.isSwimming&&t.y>0&&this.sinceRing>.95&&(this.sinceRing=0,this.water.ring(t.x,t.z,.35+.4*Math.min(1,t.pace)))}},_R=[{id:`leaves`,seconds:2.8},{id:`milk`,seconds:3.2},{id:`salt`,seconds:2.2},{id:`stir`,seconds:4.5,isHeld:!0},{id:`fire`,seconds:2.4},{id:`sides`,seconds:7},{id:`drink`,seconds:5}],vR=[`fire`,`herd`,`master`,`left`],yR=3.2,bR=5,xR=.3,SR=class{isSeated=!1;isSettled=!1;done=new Set;step=null;isHeld=!1;told=0;constructor({camp:e,things:t,player:n,calm:r,onDrunk:i,openNote:a}){Object.assign(this,{camp:e,things:t,player:n,calm:r,onDrunk:i,openNote:a})}get next(){return _R.find(({id:e})=>!this.done.has(e))??null}get isInReach(){let{player:e,camp:t}=this;return e.mode===`foot`&&Math.hypot(e.x-t.fire.x,e.z-t.fire.z)<yR}get offer(){if(!this.isSeated)return this.isInReach?{label:X.tea.sit,run:()=>this.sit()}:null;let{next:e}=this;return this.step&&!e.isHeld?null:e?{label:X.tea.steps[e.id].label,run:()=>this.begin(e),isHot:e.isHeld}:this.told<vR.length?{label:X.tea.listen,run:()=>this.openNote(this.tell())}:{label:X.tea.rise,run:()=>this.rise()}}get isWaiting(){return this.next?.isHeld&&!this.isHeld}get status(){return this.isSeated?this.next?X.tea.steps[this.next.id].hint:X.tea.justWalk:``}sit(){this.isSeated=!0,this.isSettled=!1,this.told===vR.length&&(this.told=0,this.done.clear())}rise(){this.isSeated=this.isHeld=!1,this.step=null}begin({id:e,isHeld:t}){this.isHeld=!!t,this.step??={id:e,t:0},this.turnFrom=this.player.yaw}release(){this.isHeld=!1}tell(){let e=vR[this.told++];return{...X.stories[e],actions:[[X.answers.next,()=>{}]]}}update(e,t){if(!this.isSeated)return;if(Math.hypot(t.forward,t.aside??0)>xR){this.rise();return}this.settle(e),this.isSettled&&this.player.turnRound(e,t.turn);let{step:n,next:r}=this;n&&!this.isWaiting&&(n.t=Math.min(1,n.t+e/r.seconds),n.id===`sides`&&!this.calm&&this.turnRound(n.t),n.t===1&&(this.done.add(n.id),this.step=null,this.isHeld=!1,this.next||this.onDrunk()))}settle(e){let{player:t,camp:n}=this,{seat:r}=n,i=1-Math.exp(-e*bR);for(let e of[`x`,`y`,`z`])t[e]+=(r[e]-t[e])*i;if(!this.isSettled){let e=aF(t.yaw*H,r.yaw*H)/H;t.yaw+=e*i,t.pitch+=(r.pitch-t.pitch)*i,this.isSettled=Math.abs(e)<.5&&Math.abs(t.pitch-r.pitch)<.5}}turnRound(e){let t=e*4,n=Math.min(3,Math.floor(t)),r=t-n,i=n+(r>.6?((r-.6)/.4)**2*(3-2*((r-.6)/.4)):0);this.player.yaw=this.turnFrom+i*90}place(e,t){this.things.show(this,e,t)}},CR=3.1,wR=1.2,TR=.06,ER=.8,ez=class{sight=null;lastSight=null;flower=null;flowerInReach=null;onScreen=new z;constructor({world:e,camera:t,eyes:n=t.position,player:r,animals:i,book:a}){Object.assign(this,{world:e,camera:t,eyes:n,player:r,animals:i,book:a})}isFramed(e){let{x:t,y:n,z:r}=this.onScreen.copy(e).project(this.camera);if(this.player.glass){let{aspect:e}=this.camera;return r<1&&Math.hypot(t*Math.max(1,e),n*Math.max(1,1/e))<ER}return r<1&&Math.abs(t)<.82&&Math.abs(n)<.9}find(e){return e===`lily`?this.flower&&new z(this.flower.x,TR,this.flower.z):this.world.landmarks[e]??this.animals[e]?.()??null}look(e){let{player:t,eyes:n}=this,r=t.y<0,i=r?[]:this.world.shore.flowersNear(t.x,t.z,bM.lily.range);this.flower=i.find(e=>this.isFramed(new z(e.x,TR,e.z)))||null,this.flowerInReach=i.find(e=>e.distance<CR)||null,this.sight=null;let a=1/0;for(let[i,{range:o,rangeInGlass:s,isDeep:c=!1,isRooted:l}]of Object.entries(bM)){let u=t.glass?s:o,d=u&&c===r&&this.find(i);if(!d||d.distanceTo(n)>u||!this.isFramed(d))continue;let f=Math.hypot(this.onScreen.x,this.onScreen.y)+(this.book.has(i)?2:0)+ +!!l;f<a&&(a=f,this.sight=this.lastSight={id:i,at:d.clone(),seen:e})}}subject(e){let{lastSight:t}=this,n=this.sight||(t&&e-t.seen<wR?t:null);return n&&{id:n.id,at:this.find(n.id)||n.at}}},tz=700,nz=.13,rz={away:9,height:34,radius:17},iz=420,az=15,oz=class{eagleAt=new z;circle=null;nextRise=2;constructor({world:e,hear:t}){Object.assign(this,{world:e,hear:t})}get eaglePoint(){return this.world.eagle.visible?this.eagleAt:null}circleFor(e){if(e.posture===`lie`){let[t,n]=mg(e.x,e.z,e.yaw,rz.away);return{x:t,z:n,height:e.y+rz.height,radius:rz.radius}}return this.world.eagleCircles.find(t=>Math.hypot(t.x-e.x,t.z-e.z)<tz)??null}moveCircle(e,t){let n=this.circleFor(t);if(!this.circle||n&&Math.hypot(n.x-this.circle.x,n.z-this.circle.z)>2*tz){let e=t.posture===`lie`,[r,i]=mg(t.x,t.z,t.yaw+35,iz);return this.circle=n&&(e?{...n,x:r,z:i}:{...n}),[0,0]}let{circle:r}=this,i=n??{...r,x:2*r.x-t.x,z:2*r.z-t.z},[a,o]=[i.x-r.x,i.z-r.z],s=Math.hypot(a,o);if(!n&&s>iz)return this.circle=null,[0,0];let c=s>0?Math.min(1,az*e/s):1;return r.x+=a*c,r.z+=o*c,r.height+=(i.height-r.height)*c,r.radius+=(i.radius-r.radius)*c,c<1?[a/s*az,o/s*az]:[0,0]}placeEagle(e,t,n){let{eagle:r}=this.world,[i,a]=this.moveCircle(t,n),{circle:o}=this;if(r.visible=!!o,!o)return;let s=e*nz+1.2;this.eagleAt.set(o.x+Math.cos(s)*o.radius,o.height+3*Math.sin(e*.21),o.z+Math.sin(s)*o.radius),r.position.copy(this.eagleAt);let c=nz*o.radius,l=Math.atan2(c*Math.sin(s)-i,-c*Math.cos(s)-a);r.rotation.set(0,l,-.5*c/Math.max(c,Math.hypot(i,a)),`YXZ`);let u=Math.max(0,Math.sin(e*.5))**3;for(let t of r.wings)t.rotation.z=t.side*(.12+u*.5*Math.sin(e*9))}riseFish(e,t){if(e<this.nextRise)return;this.nextRise=e+1.2+Math.random()*3;let{lake:n,water:r}=this.world,i=(Math.random()-.5)*70,[a,o]=mg(t.x,t.z,t.yaw+i,6+Math.random()*26);if(n.height(a,o)<-.4){let e=.5+Math.random()*.5;r.ring(a,o,e),this.hear(`rise`,{at:{x:a,y:0,z:o},strength:e})}}},sz={mouse:1.6,finger:2},cz={forward:0,turn:0,aside:0},lz=.4,uz=class{clock=0;hour=s1.day;note=null;isArrested=!1;isTravelling=!0;wish=cz;gesture=null;constructor({world:e,camera:t,eyes:n=t.position,player:r,book:i,ui:a,photograph:o,restart:s,behindCurtain:c,chooseHour:l,calm:u,touch:d}){Object.assign(this,{world:e,camera:t,player:r,book:i,ui:a,photograph:o,restart:s,chooseHour:l,calm:u});let{lake:f,water:p,splash:m,shore:h,shoal:g,hawkers:_,damselfly:v,camp:y}=e,b=e=>a.say(e),x=(e,t)=>a.hear(e,t),S=e=>this.openNote(e);this.purse=new pN(i),this.wildlife=new oz({world:e,hear:x}),this.beaver=new pP({world:e,player:r,say:b,hear:x}),this.fromAbove=new tR({world:e,player:r}),this.swimming=new gR({lake:f,water:p,drops:m,player:r,say:b,hear:x}),this.lookout=new yI({world:e,player:r,book:i,behindCurtain:c,openNote:S,say:b,touch:d}),this.tea=new SR({camp:y,things:e.tea,player:r,calm:u,openNote:S,onDrunk:()=>this.teaDrunk()}),this.herd=new nI({lake:f,camp:y,models:e.reindeer,bag:e.saltBag,player:r,say:b});let C=()=>this.commit(`treasure`);this.relics=new oL({lake:f,model:e.relic,player:r,book:i,camp:y,openNote:S,onReport:(e,t)=>this.relicReported(t),onTake:C}),this.hunt=new hA({lake:f,models:e.hoard,player:r,book:i,openNote:S,say:b,hear:x,onGive:e=>this.hoardGiven(e),onTake:C}),this.shoal=new lR({lake:f,fish:g.fish,pike:g.pike}),this.dragonflies=new TP({shore:h,lake:f,player:r,eyes:n,hawkers:_,damselfly:v,say:b}),this.viewfinder=new ez({world:e,camera:t,eyes:n,player:r,book:i,animals:{beaver:()=>this.beaver.find(!1),beaverwork:()=>this.beaver.find(!0),eagle:()=>this.wildlife.eaglePoint,dragonfly:()=>this.dragonflies.photoPoint,shoal:()=>this.shoal.photoPoint,osprey:()=>this.fromAbove.find(`osprey`),swans:()=>this.fromAbove.find(`swans`),maral:()=>this.fromAbove.find(`marals`),reindeer:()=>this.herd.photoPoint(t)}}),this.angling=new _N({lake:f,water:p,player:r,biteTime:d?sz.finger:sz.mouse,on:{say:b,hear:x,buzz:e=>a.buzz(e),landed:()=>this.floatLanded(),caught:e=>this.fishCaught(e)}}),this.anglingView=new yN({angling:this.angling,player:r,world:e,camera:t,calm:u}),a.showMoney(this)}get isInReserve(){return this.player.x>bg}get marks(){return this.hunt.marks}get isFree(){return!this.note&&!this.isArrested&&!this.isTravelling}get isStill(){let{note:e,isArrested:t,angling:n,lookout:r,tea:i,hunt:a}=this;return!!(e||a.lifting)||t||n.isBusy||r.binoculars.isRaised||i.isSeated}get isInEyes(){return!!this.player.glass||this.tea.isSeated||this.angling.stage===`show`}get isShyNear(){return[this.beaver,this.herd,this.fromAbove.marals].some(e=>e.isInEarshot)}get pace(){return this.isArrested?.12:1}turnTo(e){this.hour=s1[e],this.angling.patience=this.hour.wait,this.dragonflies.warm=this.hour.warm}openHours(){this.isFree&&!this.angling.isBusy&&this.openNote({look:`hours`,title:X.hours.title,choices:Object.entries(s1).map(([e,t])=>({...X.hours[e],picture:`data/${t.view}`,isChosen:t===this.hour,action:()=>this.chooseHour(e)})),actions:[[X.answers.close,()=>{}]]})}sinceLook=0;canSwitchBoat=!1;update(e,t){let{player:n,wildlife:r,angling:i}=this;this.clock+=e,this.wish=this.isStill?cz:t,this.isStill?(n.drift(e),this.lookout.update(e,t),this.note||this.tea.update(e,t)):(this.swimming.update(e),(t.forward||t.turn||t.aside)&&i.boatMoved(),n.move(e,{...t,isShyNear:this.isShyNear}),r.riseFish(this.clock,n)),this.gesture&&!this.canGoOnWith(this.gesture)&&(this.gesture=null),i.update(e),this.shoal.update(e,this.clock,n),this.dragonflies.update(e,this.clock),this.beaver.update(e,this.clock),this.fromAbove.update(e),this.tea.isSeated&&this.herd.putAway(),this.herd.update(e),this.relics.update(e),this.hunt.update(e),this.beaver.isHit(this.clock)&&this.commit(`beaver`),this.sinceLook+=e,this.sinceLook>.15&&(this.sinceLook=0,this.lookAround())}lookAround(){this.viewfinder.look(this.clock),this.canSwitchBoat=this.player.isAtLanding}place(e,t=!1){this.wildlife.placeEagle(this.clock,e,this.player),this.beaver.place(this.clock,e),this.fromAbove.place(this.clock),this.tea.place(this.clock,this.camera),this.herd.place(this.clock,this.camera,t),this.shoal.place(this.camera.position.y<0),this.dragonflies.place(),this.anglingView.place(this.clock,e,t)}get offer(){let{swimming:e,lookout:t,tea:n,herd:r,relics:i,hunt:a}=this,o=n.isSeated?null:i.offer??a.offer??r.offer;return e.offer??t.offer??n.offer??o}press(){if(!this.isFree)return;let{player:e,offer:t}=this;e.aboard?this.angling.press():t&&(e.isLow&&e.take(`up`),t.run())}release(){this.angling.release(),this.tea.release()}zoom(e){this.isFree&&this.lookout.zoom(e)}get isAfoot(){return this.isFree&&!this.isStill&&this.player.mode===`foot`}leap(){let{player:e}=this;this.isAfoot?e.jump():e.isDiving?e.comeUp():e.isSwimming||this.press()}take(e){this.isAfoot&&(this.player.take(e),this.ui.hear(`grass`,{strength:.6}))}gesticulate(e){let{player:t}=this;this.isAfoot&&!t.isInAir&&(t.posture!==`up`&&t.take(`up`),this.gesture={id:e})}canGoOnWith({id:e}){let{player:t}=this;return this.isAfoot&&t.posture===`up`&&!t.isInAir&&(S_[e].isUpper||t.pace<lz)}goDown(){let{player:e}=this;e.aboard?this.jumpIn():e.isSwimming&&!e.isDiving?this.press():e.isSwimming||this.take(`low`)}hurry(){let{player:e}=this;this.isFree&&!this.isStill&&(e.isLow&&e.take(`up`),e.sprint.press()||this.ui.say(oA(X.moves.tired,{seconds:e.sprint.wait})))}jumpIn(){this.isFree&&this.player.aboard&&!this.angling.isBusy&&(this.dropEverything(),this.swimming.jumpIn())}stopAngling(){this.angling.stop(),this.world.tackle.unhang()}floatLanded(){this.isInReserve?this.commit(`reserve`):this.ui.say(X.fishing.wait)}fishCaught({id:e,kg:t}){let n=wM[e],r=X.fishing,i=Math.round(iN(e,t)),a=aN(e,t),o=n.guarded?null:this.book.weigh(e,t);this.world.tackle.hang(e,i/100),this.ui.hear(`flop`),this.openNote({look:`side`,title:X.fish[e].name,big:oA(r.size,{weight:eN(t),length:i}),text:X.fish[e].about,foot:o?oA(r.record,{weight:eN(o)}):``,actions:[[r.letGo,()=>this.letGo(e)],[n.guarded?r.keepTaimen:oA(r.keep,{sum:EM(a)}),()=>this.keep(e,a)]]})}letGo(e){this.stopAngling(),this.ui.hear(`thrash`),wM[e].guarded?(this.earn(500),this.book.fill(`taimen`),this.ui.showMoney(this),this.ui.say(oA(X.fishing.taimenSwimsAway,{sum:EM(500)}))):this.ui.say(oA(X.fishing.swimsAway,{fish:X.fish[e].name}))}keep(e,t){this.stopAngling(),wM[e].guarded?this.commit(`taimen`):(this.earn(t),this.ui.say(oA(X.fishing.sold,{sum:EM(t)})))}earn(e){this.purse.earn(e),this.ui.hear(`coins`),this.ui.showMoney(this)}commit(e){let{sum:t,law:n}=TM[e],{what:r,why:i}=X.offences[e],a=this.purse.fine(e);this.angling.stage!==`idle`&&this.stopAngling(),this.ui.showMoney(this),this.ui.hear(a?`arrest`:`stamp`),a?(this.isArrested=!0,this.closeNote(),this.ui.showArrest({what:r,why:i,law:X.law[n],seconds:10})):this.openNote({look:`law`,title:r,big:oA(X.law.fine,{sum:EM(t)}),text:i,foot:X.law.toFund,actions:[[X.answers.understood,()=>{}]]})}startAgain(){this.isArrested=!1,this.purse.reset(),this.ui.hideArrest(),this.ui.showMoney(this),this.restart()}takePhoto(){let e=this.viewfinder.subject(this.clock);if(!e||!this.isFree||this.angling.stage!==`idle`)return;let t=this.photograph(e.at,bM[e.id].size);this.ui.flash(),this.ui.hear(`shutter`);let n=this.book.fill(e.id,t);n&&this.purse.earn(300),this.ui.showMoney(this);let{title:r,text:i}=X.sights[e.id];this.openNote({title:r,picture:t,text:i,foot:n?oA(X.book.firstPhoto,{sum:EM(300)}):X.book.newPhoto,actions:[[X.answers.next,()=>{}]]})}teaDrunk(){let{title:e,text:t}=X.sights.tea,{x:n,y:r,z:i}=this.world.camp.pot,a=this.photograph(new z(n,r,i),bM.tea.size),o=this.book.fill(`tea`,a);this.ui.showMoney(this),this.openNote({title:e,picture:a,text:t,foot:o?X.book.newPage:X.book.afterTea,actions:[[X.answers.next,()=>{}]]})}relicReported(e){this.fillPage(`relic`,this.photograph(e,bM.relic.size),uN,this.relics.thanks)}hoardGiven(e){let t=oA(X.hunt.thanks,{sum:EM(dN)});this.fillPage(`hoard`,this.photograph(e,bM.hoard.size),dN,t)}fillPage(e,t,n,r){this.book.fill(e,t),this.earn(n),this.openNote({...X.sights[e],picture:t,foot:r,actions:[[X.answers.next,()=>{}]]})}pickFlower(){let{flowerInReach:e}=this.viewfinder;e&&this.isFree&&(this.world.shore.pick(e),this.viewfinder.flowerInReach=null,this.commit(`lily`))}openBook(){if(!this.isFree)return;let{book:e}=this,t=Object.entries(e.records).map(([e,t])=>`${X.fish[e].name.toLowerCase()} ${eN(t)}`).join(`, `),n=()=>{};this.ui.hear(`page`),this.openNote({look:`wide`,title:X.book.title,text:e.filled===e.size?X.book.isFull:X.book.toFill,book:e,foot:[t&&oA(X.book.records,{list:t}),oA(X.book.fund,{sum:EM(e.fund)})].filter(Boolean).join(` `),actions:[[oA(X.book.give,{sum:EM(fN)}),()=>this.giveToFund()],[X.answers.close,n]],onEscape:n})}giveToFund(){let e=this.purse.give();this.ui.showMoney(this),e&&this.ui.hear(`coins`),this.ui.say(e?X.book.thanks:X.book.noMoney)}openNote(e){this.note=e,this.ui.showNote(e,e=>{this.closeNote(),e()})}closeNote(){this.note=null,this.ui.closeNote()}escape(){if(this.note&&!this.isArrested){let{onEscape:e,actions:t}=this.note;return this.closeNote(),(e??t[0][1])(),!0}return this.isFree&&!this.player.glass&&!this.tea.isSeated?!1:(this.isFree&&(this.lookout.lower(),this.tea.rise()),!0)}dropEverything(){this.angling.stage!==`idle`&&this.stopAngling(),this.tea.rise(),this.hunt.stop(),this.note&&this.closeNote()}},dz=1.9,fz=1.2,pz=[-15,21],mz=26,hz=14,gz=12,_z=.6,vz=62,yz=class{drive=0;depth=0;constructor(e){this.side=e}update(e,t,n){this.drive+=(e-this.drive)*n;let{drive:r}=this,i=Math.sin(t*2*Math.PI)*Math.sign(r),a=this.depth;return this.depth=G(-.05,.4,i)*G(.08,.35,Math.abs(r)),a<.3&&this.depth>=.3}pose(e){let{side:t,drive:n,depth:r}=this,i=G(0,.6,Math.abs(n)),a=((pz[0]+pz[1])/2+Math.cos(e*2*Math.PI)*((pz[1]-pz[0])/2)*i)*H,o=W(W(gz,hz,i),mz,r)*H,s=[-t*Math.cos(a)*Math.cos(o),Math.sin(o),Math.sin(a)*Math.cos(o)],c=[t*C9[0],C9[1],C9[2]];return{lock:c,way:s,hand:c.map((e,t)=>e+s[t]*_z),feather:vz*(1-r)*i}}},bz=class{phase=0;effort=0;left=new yz(-1);right=new yz(1);update(e,{forward:t,turn:n,speed:r},i){let a=1-Math.exp(-e*6),[o,s]=[t+n,t-n].map(e=>U(e,-1,1)),c=Math.max(Math.abs(o),Math.abs(s));this.effort+=(G(.05,.5,c)-this.effort)*a;let l=W(dz,fz,U(Math.abs(r)/11,0,1));this.phase=(this.phase+e/l*G(0,.3,this.effort))%1;for(let[e,t]of[[this.left,o],[this.right,s]])if(e.update(t,this.phase,a)){let{lock:t,way:n}=e.pose(this.phase);i?.(t[0]-n[0]*1.25,t[2]-n[2]*1.25)}}get reach(){return W(.5,.5-.5*Math.cos(this.phase*2*Math.PI),this.effort)}},xz=10,Sz=4,Cz={calm:{sink:.1,tilt:12},crawl:{sink:.25,tilt:9}},wz=6,Tz=7,Ez=.15,eB=100,tB=115,nB=55,rB=22,iB=130,aB=.35,oB={y:.1,z:1.44,hips:.375},sB={l:[-.17,.085,-.62],r:[.17,.085,-.58]},cB=[2,11],lB={at:[.44,.415,.42],way:[.05,-.035,1]},uB=14,dB=75,fB=.13,pB=.035,mB=9,hB={at:[.2,.64,-.3],way:[.1,1,-.12]},gB=[.012,.022],_B=.03,vB=[`foot`,`water`],yB=3,bB=.3,xB={id:`pickUp`},SB={id:`read`,isUpper:!0,isEndless:!0},CB=(e,t)=>((t-e)%360+540)%360-180,wB=(e,t)=>1-Math.exp(-e*t),TB=([e,t,n])=>[e,t-oB.y,n-oB.z],EB=class{heading=0;look=[0,0];twist=0;pitch=0;sink=0;oars=0;grip=0;aim=0;doing=null;wound=0;windTime=0;rowing=new bz;slip=new z;spot=new z;turn=new pn;axes=[new z,new z,new z];matrix=new cr;constructor({figure:e,actor:t,world:n,player:r}){Object.assign(this,{figure:e,actor:t,world:n,player:r}),this.mode=null}async dress(e){await this.figure.dress(e),this.fit()}fit(){this.actor.fit(),this.eyes=this.figure.eyes}hide(){this.figure.group.visible=!1}place(e,t,n){let{figure:r,player:i,actor:a}=this,{group:o}=r,s=n>0;if(o.visible=s,this.handle(e,t,s),this.act(t),!s){this.mode=null;return}let c=this.mode!==i.mode&&[this.mode,i.mode].every(e=>vB.includes(e));c?(this.mode=i.mode,this.slip.copy(o.position)):this.mode!==i.mode&&this.arrive(),r.shown.value=n,r.lit.value=this.sunlight;let l=this[i.mode](e,t);a.update(e,{...eV,look:this.look,twist:this.twist,...l}),i.isSwimming&&this.floatByEyes(),c&&this.slip.sub(o.position),o.position.add(this.slip.multiplyScalar(1-wB(e,wz))),r.bend(a.pose),o.updateMatrixWorld(),r.swing(e,{wind:this.wind(e),isInWater:i.isSwimming,floor:this.floor}),t.herd.salt&&this.carrySalt(),[`ball_l`,`ball_r`].forEach((e,t)=>K.uHeroFeet.value[t].set(...a.skeleton.at(e)).applyMatrix4(o.matrixWorld))}act({gesture:e,note:t,hunt:n}){let{actor:r}=this,i=n.lifting&&xB||t?.look===`letter`&&SB||e;i!==this.doing&&(this.doing=i,i?r.play(i.id,{...S_[i.id],...i}):r.stopActing())}get isPerforming(){return!!(this.actor.act&&S_[this.actor.act.name])}arrive(){let{player:e}=this;this.mode=e.mode,this.heading=e.aboard?e.heading:e.yaw,this.look=[0,0],this.twist=this.pitch=this.sink=0,this.slip.set(0,0,0),this.figure.settle()}get floor(){let{group:e,lift:t}=this.figure;return this.player.isSwimming?-1/0:e.position.y-(this.player.mode===`foot`?t:0)}wind(e){this.windTime+=e;let t=this.windTime,n=.5+.3*Math.sin(t*.7)+.35*Math.sin(t*1.9+1.3)*Math.sin(t*.43),r=this.player.isSwimming?0:yB*Math.max(n,0)*(1+.6*K.uRain.value);return[-.83*r,0,.56*r]}get sunlight(){let{lake:e}=this.world,{x:t,z:n}=this.player;return e.sunlit(t,n)*W(1,bB,G(.15,.8,e.cover(t,n)))}turnHead(e,t,n,r=0){let i=CB(this.heading,t),a=Math.abs(i)>tB?[0,0]:[i,n],o=wB(e,Tz);this.look=this.look.map((e,t)=>e+(a[t]-e)*o),this.twist+=(r-this.twist)*o}turnTo(e,t,n){this.heading+=CB(this.heading,t)*wB(e,n)}foot(e,{wish:t,note:n,herd:r}){let{figure:i,player:a,actor:o}=this,{gait:s,stance:c}=a,l=n?.look===`find`?`low`:a.posture,u=o.act&&{...S_[o.act.name],...o.act},d=Math.min(Math.hypot(s.forward,s.aside),a.pace*1.3+.05),f=d>Ez&&!c.isAtRest,p=Math.atan2(s.aside,s.forward)/H,m=Math.abs(p)>eB,h=this.heading;u?.turns?this.heading+=u.turns*e:f?this.turnTo(e,a.yaw+p+(m?180:0),xz):(Math.abs(t.turn)>.02||t.isSteering)&&!c.isAtRest&&this.turnTo(e,a.yaw,xz);let g=e>0?CB(h,this.heading)/e:0,_=f?U(CB(this.heading,a.yaw),-55,nB):0;u&&!(u.isUpper&&S_[u.name])?this.turnHead(e,this.heading,0):this.turnHead(e,a.yaw,a.pitch+(l===`low`?rB:0),_);let v=a.y-a.eyes;i.group.position.set(a.x,v+i.lift,a.z),this.pitch-=this.pitch*wB(e,wz),this.sink=0,i.group.rotation.set(this.pitch,-this.heading*H,0,`YXZ`);let y=!a.isInAir&&!c.isAtRest;return{mode:`foot`,speed:f?m?-d:d:0,posture:l,gait:i.look.gait,rise:a.isInAir?a.rise:null,turning:f||!y||u?0:U(g/iB,-1,1),ground:y&&(!u||u.isUpper)?this.groundUnderFeet(v):null,holds:r.salt&&!u?this.saltHold(r):void 0}}saltHold({shaken:e,sinceCall:t}){let n=this.eyes[1],[r,i,a]=hB.at.map(e=>e*n);return{r:{point:[r+gB[0]*e*Math.sin(t*13),i+gB[1]*e*Math.sin(t*21),a],way:hB.way,ahead:[-.3,0,-1],pole:[.5,-1,.4],grip:.45,share:1}}}carrySalt(){let{actor:e,figure:t,world:n,spot:r}=this,{wrist:i,hollow:a,palm:o}=e.hands.sides.r,s=r0(r0(i,a),o,_B);r.set(...e.skeleton.carried(e.pose,`hand_r`,s)),n.saltBag.carry(t.group.localToWorld(r),t.group.quaternion)}groundUnderFeet(e){let{actor:t,player:n,spot:r}=this,{group:i}=this.figure;return[`foot_l`,`foot_r`].map(a=>{let[o,,s]=t.skeleton.at(a);return r.set(o,0,s).applyQuaternion(i.quaternion).add(i.position),U(n.floor(r.x,r.z)-e,-.35,aB)})}water(e,{wish:t}){let{figure:n,player:r}=this,[i,a,o]=r.glide,s=Math.hypot(i,o),c=r.isDiving?Math.hypot(s,a):s;s>Ez?this.turnTo(e,Math.atan2(i,-o)/H,Sz):(Math.abs(t.turn)>.02||t.isSteering||r.isDiving)&&this.turnTo(e,r.yaw,Sz),this.turnHead(e,r.yaw,c>Ez?0:r.pitch);let l=r.isDiving?0:r.hurry,[u,d]=[0,0];if(c>Ez){let{calm:e,crawl:t}=Cz;u=r.isDiving?Math.atan2(a,Math.max(s,.05)):W(e.tilt,t.tilt,l)*H,d=r.isDiving?0:W(e.sink,t.sink,l)}let f=wB(e,Sz);return this.pitch+=(u-this.pitch)*f,this.sink+=(d-this.sink)*f,n.group.rotation.set(this.pitch,-this.heading*H,0,`YXZ`),{mode:`water`,speed:c,hurry:l}}floatByEyes(){let{actor:e,figure:t,player:n,eyes:r,spot:i}=this;i.set(...e.skeleton.carried(e.pose,`head`,r)).applyQuaternion(t.group.quaternion),t.group.position.set(n.x,n.y-this.sink,n.z).sub(i)}boat(e){let{figure:t,player:n,world:r,grip:i,oars:a,rowing:o}=this;return this.heading=n.heading,this.turnHead(e,n.yaw,n.pitch,this.aim*.75+uB*i),t.group.position.set(0,oB.y,oB.z).applyMatrix4(r.boat.matrixWorld),t.group.quaternion.copy(r.boat.quaternion),{mode:`seat`,seat:oB.hips,feet:sB,lean:-W(...cB,o.reach)*a,holds:i>a?this.rodHolds:this.oarHolds}}handle(e,t,n){let{player:r,world:i,rowing:a}=this,{rod:o}=i.tackle,{stage:s,target:c,reeling:l}=t.angling,u=s!==`idle`,d=e=>r.aboard&&n&&e?1:0;this.grip+=(d(u)-this.grip)*wB(e,9),this.oars+=(d(!u)-this.oars)*wB(e,7);let f=d(u)&&c?CB(r.heading,Math.atan2(c.x-r.x,r.z-c.z)/H):0;this.aim+=(U(f,-75,dB)-this.aim)*wB(e,5),o.hold(G(0,1,this.grip),this.aim),this.wound+=l?mB*e:0;let p=d(!u)?t.wish:{forward:0,turn:0},m=U(p.turn+(p.aside??0),-1,1);a.update(e,{forward:p.forward,turn:m,speed:r.speed},(e,t)=>{let{x:n,z:r}=i.boat.localToWorld(this.spot.set(e,0,t));i.water.ring(n,r,.28)}),this.placeOar(i.oars[0],a.left),this.placeOar(i.oars[1],a.right)}placeOar(e,t){let[n,r,i]=this.axes,{lock:a,way:o,feather:s}=t.pose(this.rowing.phase);r.set(...o),n.set(0,0,1).cross(r).normalize(),i.crossVectors(n,r),e.quaternion.setFromRotationMatrix(this.matrix.makeBasis(n,r,i)),e.rotateY(t.side*s*H),e.position.set(...a);let c=G(0,1,this.oars);if(c<1){let{at:a,way:o}=lB;r.set(t.side*o[0],o[1],o[2]).normalize(),i.set(0,1,0).addScaledVector(r,-r.y).normalize(),n.crossVectors(r,i),this.turn.setFromRotationMatrix(this.matrix.makeBasis(n,r,i)),e.quaternion.slerp(this.turn,1-c),e.position.lerp(this.spot.set(t.side*a[0],a[1],a[2]),1-c)}}get oarHolds(){let{rowing:e,oars:t}=this,n=n=>{let{hand:r,way:i}=n.pose(e.phase);return{point:TB(r),way:i,ahead:[0,-.3,-1],pole:[n.side*.7,-.8,.45],share:G(.3,1,t)}};return{l:n(e.left),r:n(e.right)}}get rodHolds(){let{rod:e}=this.world.tackle,t=e.way.toArray(),n=G(.2,1,this.grip),[r,i,a]=e.at(fB),[o,s]=[Math.sin(this.wound)*pB,Math.cos(this.wound)*pB];return{r:{point:TB(e.at(.25)),way:t,ahead:null,pole:[.6,-.9,.5],share:n},l:{point:TB([r-.05,i-.04+o,a+s]),way:t,ahead:null,pole:[-.7,-.8,.35],share:n}}}},eV={speed:0,rise:null,turning:0,ground:null,seat:null,hurry:0,posture:`up`},tV=[{id:`diver`,home:`water`,far:[160,420]},{id:`crane`,home:`bog`,silent:[`rain`],far:[250,800]},{id:`swan`,home:`swans`,silent:[`rain`],far:[0,1600],times:[2,4],every:1.3},{id:`osprey`,home:`nest`,silent:[`evening`,`rain`],far:[0,260]},{id:`sandpiper`,home:`edge`,far:[20,110],times:[3,5],every:1.5},{id:`mallard`,home:`bay`,far:[35,170]},{id:`teal`,home:`bay`,far:[30,130],times:[4,7],every:.7},{id:`snipe`,home:`bog`,silent:[`rain`],far:[40,200]},{id:`cuckoo`,home:`woods`,silent:[`rain`],far:[120,420],times:[5,10],every:1.45},{id:`orientalCuckoo`,home:`woods`,silent:[`rain`],far:[90,320]},{id:`blackWoodpecker`,home:`woods`,silent:[`evening`,`rain`],far:[70,300]},{id:`raven`,home:`woods`,silent:[`evening`],far:[80,350],times:[2,4],every:1.1}],nV=[{id:`willowTit`,home:`woods`,silent:[`evening`],far:[12,60],times:[1,3],every:3.4},{id:`coalTit`,home:`woods`,silent:[`evening`,`rain`],far:[15,80],times:[1,3],every:3},{id:`nuthatch`,home:`woods`,silent:[`evening`,`rain`],far:[15,90],times:[1,3],every:2.4},{id:`brambling`,home:`woods`,silent:[`evening`,`rain`],far:[15,90],times:[2,4],every:4.2},{id:`rosefinch`,home:`bog`,silent:[`rain`],far:[15,120],times:[2,4],every:5}],rV=[14,34],iV=[4,13],aV=[2,7],oV=70,sV=14,cV=([e,t])=>e+Math.random()*(t-e),lV=([e,t])=>Math.floor(cV([e,t+1])),uV={water:{up:.2,fits:(e,t,n)=>e.height(t,n)<-1.5&&e.shelter(t,n)<.85},bay:{up:.2,fits:(e,t,n)=>e.shelter(t,n)>.5&&e.height(t,n)<-.15&&e.height(t,n)>-1.6},edge:{up:.3,fits:(e,t,n)=>Math.abs(e.height(t,n))<.35},bog:{up:.6,fits:(e,t,n)=>e.height(t,n)>.2&&e.height(t,n)<5&&e.cover(t,n)<.35},woods:{up:9,fits:(e,t,n)=>e.cover(t,n)>.45}},dV=class{songs=[];clock=0;heardAt={};constructor({lake:e,spots:t}){Object.assign(this,{lake:e,spots:t}),this.arrive(`day`)}arrive(e){let t=t=>t.filter(({silent:t=[]})=>!t.includes(e)),[n,r]=s1[e].pauses;this.songs=[],this.lines=[{voices:t(tV),pause:rV,times:n,wait:cV(aV)},{voices:t(nV),pause:iV,times:r,wait:cV(aV)}]}update(e,t,n){this.clock+=e;for(let n of this.lines)n.wait-=e,n.wait<=0&&(n.wait=cV(n.pause)*n.times,this.begin(n.voices,t));for(let t of this.songs)t.wait-=e,t.wait<=0&&(n(t.voice,t.at),t.wait=t.voice.every*(.92+.16*Math.random()),t.left--);this.songs=this.songs.filter(({left:e})=>e>0)}begin(e,t){let n=e.map(e=>{let t=this.clock-(this.heardAt[e.id]??-1/0)<oV;return{voice:e,turn:Math.random()+ +!!t}}).sort((e,t)=>e.turn-t.turn);for(let{voice:e}of n){let n=this.findHome(e,t);if(n){let{id:t,times:r=[1,1]}=e;this.heardAt[t]=this.clock,this.songs.push({voice:e,at:n,left:lV(r),wait:0});return}}}findHome({home:e,far:t},n){let[r,i]=t,a=this.spots[e];if(a){let e=Math.hypot(a.x-n.x,a.z-n.z);return e>=r&&e<=i?a:null}let{up:o,fits:s}=uV[e];for(let e=0;e<sV;e++){let[e,t]=mg(n.x,n.z,Math.random()*360,r+(i-r)*Math.random());if(s(this.lake,e,t))return{x:e,y:U(this.lake.height(e,t),0,2e3)+o,z:t}}return null}},fV=2,pV=30,mV=.6,hV=7.5,gV=-.06,_V=.3,vV=3.6/(2*Math.PI),yV=[2.4,4.4],bV=.27,xV=.55,SV={leaves:[[.4,`salt`,.8]],milk:[[.26,`pour`,.8]],salt:[[.32,`salt`,.7]],fire:[[.55,`sizzle`,1]],sides:[.11,.36,.61,.86].map(e=>[e,`swish`,.4]),drink:[[.1,`cup`,.4],[.9,`cup`,1]]},CV=([e,t])=>e+Math.random()*(t-e),wV=class{mode=null;speed=0;walked=0;wasInAir=!1;push=-1;nextBreath=0;nextShake=0;brewed=null;turned=0;constructor({lake:e,speakers:t}){Object.assign(this,{lake:e,speakers:t})}arrive(){this.mode=null,this.speed=0}update(e,t){let{player:n,angling:r,tea:i,herd:a,clock:o}=t;this.changeMode(n),n.boat&&this.sail(n,o),n.mode===`foot`&&!t.isStill?this.walk(e,n):n.isSwimming&&this.swim(e,n),r.stage===`fight`&&this.fight(r),this.brew(i,o),a.salt&&!a.isLicked&&this.shake(e,a)}changeMode({mode:e}){let t=this.mode;t&&e!==t&&((e===`boat`||t===`boat`)&&this.speakers.play(`knock`,{strength:.9}),e===`boat`?this.speakers.play(`slosh`,{strength:.8,after:.12}):e===`foot`&&this.speakers.play(`wading`,{after:t===`boat`?.25:0})),this.mode=e}sail(e,t){let{speakers:n}=this,{boat:r,aboard:i}=e,a=i?e.speed:0,o=Math.min(1,Math.abs(a)/hV),s=1-.8*G(.15,.7,o);if(i){n.keep(`hull`,s);let r=1+.16*Math.sin(t*3.3);if(n.keep(`rush`,G(.05,1,o)*r,{rate:.84+.26*o}),Math.abs(this.speed)>mV&&a*this.speed<0){let[t,r]=mg(e.x,e.z,e.heading,fV),i=U(Math.abs(this.speed)/4,.3,1);n.play(`knock`,{at:{x:t,y:0,z:r},strength:i}),n.play(`sand`,{at:{x:t,y:0,z:r},strength:2*i,after:.05})}}else e.distanceToBoat<pV&&n.keep(`hull`,s,{at:{x:r.x,y:0,z:r.z}});this.speed=a}walk(e,t){let{pace:n,isInAir:r}=t;r!==this.wasInAir&&(this.wasInAir=r,this.walked=0,this.speakers.play(this.floorUnder(t),{strength:r?.7:1.4})),r||(this.walked+=n*e,this.walked>.85+.2*n&&(this.walked=0,this.speakers.play(this.floorUnder(t),{strength:.5+.6*G(.6,6,n)})))}floorUnder({x:e,z:t,wood:n}){if(n.floorAt(e,t)!==null)return`wood`;let r=this.lake.height(e,t);return r<gV?`wading`:r<_V?`sand`:`grass`}swim(e,t){let{speakers:n}=this,r=t.stroke>0?Math.floor(t.stroke*vV):-1;r>this.push&&n.play(t.isDiving?`kick`:`stroke`),this.push=r,t.isDiving?(this.nextBreath-=e,this.nextBreath<0&&(this.nextBreath=CV(yV),n.play(`bubbles`))):this.nextBreath=1.2}fight({fight:e,reeling:t}){let{speakers:n}=this,{surge:r,tension:i}=e;n.keep(`reel`,+!!t,{rate:1.05-.35*r}),n.keep(`drag`,G(.2,.9,r)*(t?.5:1),{rate:.8+.4*r}),n.keep(`strain`,G(.6,1,i),{rate:.85+.35*i})}brew({step:e,isHeld:t},n){let r=this.brewed;if(this.brewed=e&&{...e},!e)return;let i=r?.id===e.id?r.t:0;for(let[t,n,r]of SV[e.id]??[])i<t&&e.t>=t&&this.speakers.play(n,{strength:r});e.id===`stir`&&t&&this.stir(n)}stir(e){let t=Math.floor(e*xV+.3);t!==this.turned&&(this.turned=t,this.speakers.play(`slosh`,{strength:.5}),this.speakers.play(`cup`,{strength:.3,after:.7}))}shake(e,{sinceCall:t}){this.nextShake-=e,this.nextShake<0&&Math.sin(t*1.5+.6)>.25&&(this.nextShake=bV*(.85+.3*Math.random()),this.speakers.play(`salt`,{strength:.7+.5*Math.random()}))}},TV={loops:{pines:{file:`pines`,loudness:-23,from:.05,seconds:24},shore:{file:`shore`,loudness:-27.1,from:.05,seconds:30},reeds:{file:`reeds`,loudness:-23,from:.05,seconds:14},rain:{file:`rain`,loudness:-23,from:.05,seconds:24},rainOnWater:{file:`rainOnWater`,loudness:-23,from:.05,seconds:26},rainOnTent:{file:`rainOnTent`,loudness:-25.7,from:.05,seconds:18},drips:{file:`drips`,loudness:-37.9,from:.05,seconds:24},deep:{file:`deep`,loudness:-24.4,from:.05,seconds:20},hull:{file:`hull`,loudness:-25.6,from:.05,seconds:12},rush:{file:`rush`,loudness:-23,from:.05,seconds:12},fire:{file:`fire`,loudness:-33.4,from:.05,seconds:20},pot:{file:`pot`,loudness:-23,from:.05,seconds:9},wings:{file:`wings`,loudness:-23,from:.05,seconds:1.9},reel:{file:`reel`,loudness:-23.2,from:.05,seconds:3.2},drag:{file:`drag`,loudness:-23,from:.05,seconds:3.2},strain:{file:`strain`,loudness:-25.2,from:.05,seconds:.95}},shorts:{diver:{file:`birds`,loudness:-18,takes:[[.2,6.85],[7.25,4.6]]},crane:{file:`birds`,loudness:-18,takes:[[12.05,3.18]]},swan:{file:`birds`,loudness:-18,takes:[[15.43,.76]]},osprey:{file:`birds`,loudness:-18,takes:[[16.39,4.28],[20.87,5.1]]},sandpiper:{file:`birds`,loudness:-18,takes:[[26.17,.73]]},mallard:{file:`birds`,loudness:-18,takes:[[27.1,4.05]]},teal:{file:`birds`,loudness:-18,takes:[[31.35,.25],[31.8,.23],[32.23,.25]]},snipe:{file:`birds`,loudness:-18,takes:[[32.68,3.1]]},cuckoo:{file:`birds`,loudness:-18,takes:[[35.98,.75],[36.93,1],[38.13,.8]]},orientalCuckoo:{file:`birds`,loudness:-18,takes:[[39.13,6.7]]},blackWoodpecker:{file:`birds`,loudness:-18,takes:[[46.03,4.1]]},raven:{file:`birds`,loudness:-18,takes:[[50.33,.75]]},rosefinch:{file:`birds`,loudness:-18,takes:[[51.28,1.2]]},brambling:{file:`birds`,loudness:-18,takes:[[52.68,1],[53.88,1.1]]},willowTit:{file:`birds`,loudness:-18,takes:[[55.18,2.23]]},coalTit:{file:`birds`,loudness:-18,takes:[[57.61,2]]},nuthatch:{file:`birds`,loudness:-18,takes:[[59.81,1.15]]},stroke:{file:`water`,loudness:-23.5,takes:[[.2,.754],[1.154,.555],[1.909,.604],[2.713,.804]]},kick:{file:`water`,loudness:-25.9,takes:[[3.717,.626],[4.543,.836],[5.579,.786],[6.565,1.105]]},submerge:{file:`water`,loudness:-26.6,takes:[[7.87,.804],[8.874,.754]]},emerge:{file:`water`,loudness:-19.3,takes:[[9.828,.904]]},splash:{file:`water`,loudness:-19.5,takes:[[10.932,1.604],[12.736,2.207]]},plunge:{file:`water`,loudness:-18,takes:[[15.143,2.213],[17.556,1.906]]},bubbles:{file:`water`,loudness:-18,takes:[[19.662,.7],[20.562,.9]]},slosh:{file:`water`,loudness:-21,takes:[[21.662,.554],[22.416,.754],[23.37,.404],[23.974,.509],[24.683,.406]]},knock:{file:`water`,loudness:-26.3,takes:[[25.289,.45],[25.939,.47],[26.609,.45],[27.259,.32]]},rise:{file:`water`,loudness:-18,takes:[[27.779,.464],[28.443,.324],[28.967,.504]]},thrash:{file:`water`,loudness:-18,takes:[[29.671,1.204],[31.075,1.304]]},plop:{file:`water`,loudness:-21.6,takes:[[32.579,.624],[33.403,.264]]},swish:{file:`tackle`,loudness:-19.2,takes:[[.2,.404],[.804,.424],[1.428,.604]]},click:{file:`tackle`,loudness:-30.7,takes:[[2.232,.164],[2.596,.174]]},lineOut:{file:`tackle`,loudness:-18,takes:[[2.97,.644]]},snap:{file:`tackle`,loudness:-21.5,takes:[[3.814,.554],[4.568,.504]]},flop:{file:`tackle`,loudness:-24.9,takes:[[5.272,1.354]]},coins:{file:`tackle`,loudness:-18,takes:[[6.826,1.604]]},shutter:{file:`tackle`,loudness:-28.4,takes:[[8.63,.238]]},stamp:{file:`tackle`,loudness:-20.3,takes:[[9.068,.682]]},grass:{file:`ground`,loudness:-19.7,takes:[[.2,.304],[.704,.355],[1.259,.284],[1.743,.254],[2.197,.247]]},wood:{file:`ground`,loudness:-22.9,takes:[[2.644,.427],[3.271,.424],[3.895,.424],[4.519,.417],[5.136,.433]]},sand:{file:`ground`,loudness:-27.8,takes:[[5.769,.191],[6.16,.315],[6.675,.224],[7.099,.516],[7.815,.436]]},wading:{file:`ground`,loudness:-23.5,takes:[[8.451,.854],[9.505,.704],[10.409,.624],[11.233,.624],[12.057,.854]]},hoof:{file:`ground`,loudness:-19.2,takes:[[13.111,.35],[13.661,.35],[14.211,.35]]},pour:{file:`camp`,loudness:-18.5,takes:[[.2,4.45]]},cup:{file:`camp`,loudness:-21,takes:[[4.85,.45]]},page:{file:`camp`,loudness:-18,takes:[[5.5,1.4],[7.1,1.55]]},salt:{file:`camp`,loudness:-25.6,takes:[[8.85,.185],[9.235,.304],[9.739,.256]]},grunt:{file:`camp`,loudness:-19.6,takes:[[10.195,.4],[10.795,.2],[11.195,.28],[11.675,.35]]},sizzle:{file:`camp`,loudness:-18,takes:[[12.225,1.5]]},gnaw:{file:`wild`,loudness:-25.4,takes:[[.2,.2],[.6,.2],[1,.2],[1.4,.2],[1.8,.2],[2.2,.2],[2.6,.2],[3,.2]]},slap:{file:`wild`,loudness:-18,takes:[[3.4,1.432]]},arrest:{file:`wild`,loudness:-18,takes:[[5.032,2.6]]}}},EV={fall:.7,vary:.015,echo:1},eH={level:-28,near:12,fall:.8,vary:.02,echo:.6},tH={level:-42,vary:.07},nH={bus:`page`,vary:.03},rH={pines:{level:-31,ease:.7},reeds:{level:-36,ease:.7},shore:{level:-32,near:5,ease:.4},rain:{level:-32,ease:.7},rainOnWater:{level:-35,ease:.7},rainOnTent:{level:-33,near:3,ease:.4},drips:{level:-37,ease:.7},deep:{level:-32,ease:.2,bus:`deep`},fire:{level:-36,near:2},pot:{level:-41,near:1.3},wings:{level:-35,near:.6,fall:1.4,ease:.05},hull:{level:-41,ease:.3},rush:{level:-34,ease:.25},reel:{level:-36,ease:.03},drag:{level:-31,ease:.05},strain:{level:-36,ease:.1},diver:{...EV,level:-27,near:130},crane:{...EV,level:-28,near:200},swan:{...EV,level:-28,near:200},osprey:{...EV,level:-29,near:40},sandpiper:{...EV,level:-30,near:25},mallard:{...EV,level:-29,near:40},teal:{...EV,level:-32,near:35},snipe:{...EV,level:-31,near:40},cuckoo:{...EV,level:-28,near:120},orientalCuckoo:{...EV,level:-28,near:100},blackWoodpecker:{...EV,level:-29,near:80},raven:{...EV,level:-29,near:80},rosefinch:eH,brambling:eH,willowTit:eH,coalTit:eH,nuthatch:eH,plunge:{level:-25,bus:`skin`},splash:{level:-27,bus:`skin`},submerge:{level:-28,bus:`skin`},emerge:{level:-30,bus:`skin`},stroke:{level:-34,bus:`skin`},kick:{level:-36,bus:`deep`},bubbles:{level:-37,bus:`deep`},slosh:{level:-34,near:4},knock:{level:-32,near:4,gap:.4},rise:{level:-29,near:5,gap:.45},thrash:{level:-26,near:5,gap:.8},plop:{level:-30,near:5},swish:{level:-31},click:{level:-40},lineOut:{level:-36},snap:{level:-24},flop:{level:-31},grass:tH,wood:{...tH,level:-39},sand:tH,wading:{...tH,level:-35},hoof:{level:-38,near:3,vary:.08},pour:{level:-32},cup:{level:-35},salt:{level:-36},sizzle:{level:-29},grunt:{level:-27,near:4,vary:.06},gnaw:{level:-26,near:5,fall:.8,vary:.08},slap:{level:-20,near:9,fall:.8,echo:1},arrest:{level:-22,bus:`page`,vary:0},stamp:{...nH,level:-24},coins:{...nH,level:-29},shutter:{...nH,level:-31},page:{...nH,level:-34}},iH=e=>10**(e/20),aH=2e4,oH=130;function sH({near:e=3,fall:t=1,echo:n=0},r){return{strength:(e/Math.max(e,r))**t,highest:U(aH/(1+r/oH),1200,aH),echo:n*G(15,260,r)*.7}}var cH=24,lH=.001,uH=2,dH=20,fH=.02,pH=.08,mH=5,hH=.09,gH=2,_H={highest:420,strength:.4},vH={highest:700,strength:.5},yH=new z,bH=class{constructor(e,t){Object.assign(this,{param:e,value:t}),e.value=t}turn(e,t,n){Math.abs(e-this.value)>.01*Math.abs(this.value)&&(this.value=e,this.param.setTargetAtTime(e,t,n))}},xH=class{context=null;ears={matrixWorldInverse:new cr};buffers=new Map;loops=new Map;voices=new Set;sounding=0;freeAt={};lastTake={};constructor({isOn:e,isRich:t}){Object.assign(this,{isOn:e,isRich:t})}wake(){this.isOn&&!document.hidden&&(this.context??=this.build(),this.context.state!==`running`&&this.context.resume().catch(()=>{}))}turn(e){this.isOn=e,e?this.wake():this.context?.suspend()}pageHidden(e){e?this.context?.suspend():this.context&&this.wake()}get isRunning(){return this.context?.state===`running`}build(){navigator.audioSession&&(navigator.audioSession.type=`ambient`);let e=new AudioContext,t=(t,n)=>{let r=e.createGain();return r.gain.value=t,r.connect(n),r},n=new DynamicsCompressorNode(e,{threshold:-9,knee:6,ratio:12,attack:.003,release:.2});n.connect(e.destination);let r=t(0,n);r.gain.setTargetAtTime(iH(mH),e.currentTime,.6);let i=t(1,r),a=t(1,i),o=new BiquadFilterNode(e,{type:`lowpass`,frequency:2e4,Q:.5});o.connect(a);let s=t(0,i),c=new ConvolverNode(e,{buffer:function(e){let{sampleRate:t}=e,n=e.createBuffer(2,2.6*t,t);for(let e=0;e<2;e++){let r=n.getChannelData(e),i=0;for(let e=0;e<r.length;e++){let n=e/t,a=Math.max(0,1-Math.exp(-(n-.16)*9)),o=Math.exp(-n*2.3);i+=(Math.random()*2-1-i)*(.34*Math.exp(-n*.9)),r[e]=i*a*o}}return n}(e)});return c.connect(o),this.buses={air:o,deep:s,skin:i,page:r,echo:c},this.knobs={world:new bH(i.gain,1),air:new bH(a.gain,1),highest:new bH(o.frequency,2e4),deep:new bH(s.gain,0)},e}buffer(e){return this.buffers.has(e)||(this.buffers.set(e,null),this.load(e).catch(t=>{console.warn(`No sound from ${e}`,t),setTimeout(()=>this.buffers.delete(e),dH*1e3)})),this.buffers.get(e)}async load(e){let t=await fetch(`sounds/${e}.mp3`);if(!t.ok)throw Error(`HTTP ${t.status}`);this.buffers.set(e,await this.context.decodeAudioData(await t.arrayBuffer()))}preload(){for(let{file:e}of Object.values(TV.shorts))this.buffer(e)}connect(e,t,n){let{context:r,buses:i}=this,{bus:a=`air`}=rH[t],o=r.createGain();e.connect(o);let s={name:t,at:n,source:e,strength:new bH(o.gain,0)};if(!n)return o.connect(i[a]),s;let c=new BiquadFilterNode(r,{type:`lowpass`,Q:.3}),l=new PannerNode(r,{panningModel:this.isRich?`HRTF`:`equalpower`,rolloffFactor:0});if(o.connect(c).connect(l).connect(i[a]),s.highest=new bH(c.frequency,2e4),s.panner=l,rH[t].echo){let e=r.createGain();c.connect(e).connect(i.echo),s.echo=new bH(e.gain,0)}return s}aim(e,t){if(!e.at)return 1;let n=this.context.currentTime,{x:r,y:i,z:a}=yH.copy(e.at).applyMatrix4(this.ears.matrixWorldInverse),o=Math.hypot(r,i,a),{strength:s,highest:c,echo:l}=sH(rH[e.name],o);e.highest.turn(c,n,t),e.echo?.turn(l,n,t);let u=Math.max(o,gH),d=a/u-(1-o/u)-.01;for(let[t,n]of[[`positionX`,r/u],[`positionY`,i/u],[`positionZ`,d]])Math.abs(e.panner[t].value-n)>.01&&(e.panner[t].value=n);return s}play(e,{at:t=null,strength:n=1,after:r=0}={}){if(!this.isRunning||this.sounding>=cH)return;let{file:i,loudness:a,takes:o}=TV.shorts[e],{level:s,gap:c=0,vary:l=.05}=rH[e],u=this.buffer(i),d=this.context.currentTime;if(!u||d<(this.freeAt[e]??0))return;this.freeAt[e]=d+c;let[f,p]=this.pickTake(e,o),m=new AudioBufferSourceNode(this.context,{buffer:u,playbackRate:1+(Math.random()*2-1)*l}),h=this.connect(m,e,t&&new z(t.x,t.y,t.z));h.loudest=iH(s-a)*n,h.strength.param.value=h.loudest*this.aim(h,.001),this.sounding++,this.voices.add(h),m.onended=()=>{this.sounding--,this.voices.delete(h)};let g=Math.max(0,f-fH);m.start(d+r,g,f-g+p+pH)}pickTake(e,t){let n=t.filter(t=>t!==this.lastTake[e]),r=n.length?n[Math.floor(Math.random()*n.length)]:t[0];return this.lastTake[e]=r,r}keep(e,t,{at:n=null,rate:r=1}={}){if(!this.isRunning)return;let i=n?`${e} there`:e,a=this.loops.get(i);if(!a){if(t<lH||!(a=this.startLoop(e,n)))return;this.loops.set(i,a)}n&&a.at.copy(n),a.wish=t,a.rate.turn(r,this.context.currentTime,.1)}startLoop(e,t){let{file:n,loudness:r,from:i,seconds:a}=TV.loops[e],o=this.buffer(n);if(!o)return null;let s=new AudioBufferSourceNode(this.context,{buffer:o,loop:!0,loopStart:i,loopEnd:i+a}),c=this.connect(s,e,t&&new z);return c.rate=new bH(s.playbackRate,1),c.loudest=iH(rH[e].level-r),c.quietSince=1/0,s.start(0,i+Math.random()*a),c}update(e,{isDeep:t,isMuffled:n}){if(!this.isRunning)return;this.ears=e;let r=this.context.currentTime,{world:i,air:a,highest:o,deep:s}=this.knobs,c=t?_H:n?vH:{highest:2e4,strength:1};i.turn(1,r,hH),a.turn(c.strength,r,.06),o.turn(c.highest,r,.06),s.turn(+!!t,r,.05);for(let e of this.voices)e.strength.param.setTargetAtTime(e.loudest*this.aim(e,.05),r,.05);for(let[e,t]of this.loops)this.follow(e,t,r)}leave(){this.knobs?.world.turn(0,this.context.currentTime,hH)}follow(e,t,n){let{ease:r=.15}=rH[t.name],i=(t.wish??0)*this.aim(t,r);t.wish=0,t.strength.turn(t.loudest*i,n,r),i>lH?t.quietSince=1/0:n-t.quietSince>uH?(t.source.stop(),this.loops.delete(e)):t.quietSince=Math.min(t.quietSince,n)}},SH=.5,CH=Array.from({length:16},(e,t)=>t*22.5),wH=[2,5,9,15,24,38,60],TH=.2,EH=[25,170],eU=.35,tU=25,nU=2,rU=60,iU=9,aU=3.5,oU=22,sU=40,cU=[12,32],lU=[3,7],uU=[.19,.34],dU=[5,11],fU=[.7,1.9],pU=90,mU=([e,t])=>e+Math.random()*(t-e),hU=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),gU=class{sinceLook=1/0;woods=0;reeds=0;water=0;shore=null;bites=0;nextBite=1;nextGrunt=mU(cU);strides=[];constructor({world:e,speakers:t}){Object.assign(this,{world:e,speakers:t})}arrive(){this.sinceLook=1/0,this.strides=[]}update(e,t,n){this.sinceLook+=e,this.sinceLook>SH&&(this.lookAround(t),this.sinceLook=0),this.blow(t,n.clock),this.rain(t,n.hour.rain),this.burn(t),this.hearBeaver(e,t,n.beaver),this.hearHerd(e,t,n.herd),this.hearDragonflies(t,n.dragonflies)}lookAround(e){let{lake:t}=this.world,n=e=>e.reduce((e,t)=>e+t,0)/e.length,r=(t,r)=>n(CH.map(n=>r(...mg(e.x,e.z,n,t))));this.woods=.3*t.cover(e.x,e.z)+.4*r(22,t.cover)+.3*r(110,t.cover),this.reeds=n([this.reedsAt(e.x,e.z),r(4,(e,t)=>this.reedsAt(e,t)),r(9,(e,t)=>this.reedsAt(e,t))]);let i=(e,n)=>+(t.height(e,n)<0);this.water=(i(e.x,e.z)+r(6,i)+r(25,i))/3,this.shore=this.findShore(e,t),this.isSheltered=t.shelter(e.x,e.z)}reedsAt(e,t){let{lake:n,forest:r}=this.world,i=n.height(e,t);return i>-.7&&i<.1?r.reeds(e,t):0}findShore(e,t){let n=t.height(e.x,e.z)<0;for(let r of wH)for(let i of CH){let[a,o]=mg(e.x,e.z,i,r);if(t.height(a,o)<0!==n)return{x:a,y:0,z:o}}return null}blow(e,t){let{speakers:n,woods:r,reeds:i,shore:a,isSheltered:o}=this,s=.72+.2*Math.sin(t*.31)+.13*Math.sin(t*.173+1.3),c=G(...EH,e.y),l=s*(TH+.8*G(0,.7,r)+.35*c);if(n.keep(`pines`,l,{rate:.96+.06*s}),n.keep(`reeds`,G(.02,.3,i)*s),a){let e=(1-.6*o)*(.75+.25*Math.sin(t*.47));n.keep(`shore`,e,{at:a})}}rain(e,t){if(!t)return;let{speakers:n,woods:r,water:i}=this,a=G(0,.6,r);n.keep(`rain`,t*(eU+.65*a)*(1-.5*i)),n.keep(`rainOnWater`,t*i),n.keep(`drips`,t*a);let{tents:o}=this.world.camp,{x:s,y:c,z:l}=o.reduce((t,n)=>hU(n,e)<hU(t,e)?n:t);hU({x:s,z:l},e)<tU&&n.keep(`rainOnTent`,t,{at:{x:s,y:c+nU,z:l}})}burn(e){let{fire:t,pot:n}=this.world.camp,r=hU(e,t);r<rU&&this.speakers.keep(`fire`,1,{at:t}),r<iU&&this.speakers.keep(`pot`,1,{at:n})}hearHerd(e,t,n){if(!n.isNear)return;let r=n.animals.filter(e=>hU(e,t)<sU);if(this.nextGrunt-=e,this.nextGrunt<0&&r.length){this.nextGrunt=mU(n.salt?lU:cU);let{x:e,z:t}=r[Math.floor(Math.random()*r.length)];this.speakers.play(`grunt`,{at:{x:e,y:this.world.lake.height(e,t)+1.1,z:t}})}n.animals.forEach(({x:e,z:n,stride:r,pace:i},a)=>{let o=Math.floor(r*2);if(o!==this.strides[a]&&this.strides[a]!==void 0&&hU({x:e,z:n},t)<oU){let t={x:e,y:this.world.lake.height(e,n),z:n};this.speakers.play(`hoof`,{at:t,strength:.5+.4*U(i,0,2)})}this.strides[a]=o})}hearBeaver(e,t,n){if(!n.isGnawing||hU(n,t)>pU){this.bites=0;return}if(this.nextBite-=e,this.nextBite>0)return;if(this.bites<=0){this.bites=Math.round(mU(dU)),this.nextBite=mU(fU);return}this.bites--,this.nextBite=mU(uU);let{x:r,z:i}=n,a={x:r,y:this.world.lake.height(r,i)+.35,z:i};this.speakers.play(`gnaw`,{at:a,strength:.6+.4*Math.random()})}hearDragonflies(e,{hawkers:t,isHome:n}){if(!n)return;let r=({at:t})=>t.distanceTo(e),i=t.reduce((e,t)=>r(t)<r(e)?t:e);if(r(i)<aU){let{at:e,speed:t}=i;this.speakers.keep(`wings`,1-r(i)/aU,{at:e,rate:.9+.09*t.length()})}}},_U=40,vU=class{named=new Set;sinceLine=_U/2;constructor({world:e,isOn:t,isRich:n,tell:r,speakers:i=new xH({isOn:t,isRich:n})}){let{lake:a,hill:o}=e,{nest:s,bay:c}=o;this.speakers=i,this.tell=r,this.surroundings=new gU({world:e,speakers:i}),this.doings=new wV({lake:a,speakers:i}),this.birdsong=new dV({lake:a,spots:{nest:s,swans:{x:c.x,y:.5,z:c.z}}})}hear(e,t){this.speakers.play(e,t)}leave(){this.speakers.leave()}arrive(e){for(let t of[this.surroundings,this.doings,this.birdsong])t.arrive(e)}update(e,t,n){let{speakers:r}=this;if(!r.isRunning)return;r.preload();let i=n.position,a=i.y<0;a?r.keep(`deep`,1):this.birdsong.update(e,i,(e,n)=>this.call(e,n,t)),this.sinceLine+=e,this.surroundings.update(e,i,t),this.doings.update(e,t),r.update(n,{isDeep:a,isMuffled:t.isArrested})}call(e,t,n){let{id:r}=e,i=X.voices[r];this.speakers.play(r,{at:t});let a=n.isFree&&!n.isStill&&n.angling.stage===`idle`;i&&a&&!this.named.has(r)&&this.sinceLine>_U&&this.tell(i)&&(this.named.add(r),this.sinceLine=0)}},Z=e=>document.getElementById(e);function Q(e,t={},...n){let r=Object.assign(document.createElement(e),t);return r.append(...n.filter(Boolean)),r}var yU=(e,t)=>{e.hidden===t&&(e.hidden=!t)},bU=(e,t)=>{e.textContent!==t&&(e.textContent=t)},xU={step(e,t){Z(`stage`).textContent=e,Z(`bar`).style.width=`${Math.round(t*100)}%`},done(){Z(`load`).classList.add(`gone`)},fail(e){let t=/fetch|load|: \d/i.test(e.message)?`loading.noFiles`:`loading.noStart`;Z(`stage`).dataset.text=t,Z(`stage`).textContent=sA(t),Z(`bar`).parentNode.hidden=!0}},SU=0,CU=0,wU={say(e){let t=Z(`say`);t.textContent=e,t.classList.add(`on`),clearTimeout(SU),SU=setTimeout(()=>t.classList.remove(`on`),2600)},get isSaying(){return Z(`say`).classList.contains(`on`)},buzz(e){navigator.vibrate?.(e)},flash(){if(ts)return;let e=Z(`flash`);e.classList.remove(`go`),e.offsetWidth,e.classList.add(`go`)},showNote({look:e=``,title:t,picture:n,big:r,text:i,book:a,choices:o,foot:s,actions:c},l){let u=Z(`note`);u.className=e,u.replaceChildren(...[n&&Q(`img`,{src:n,alt:t}),Q(`h2`,{id:`noteTitle`},t),r&&Q(`p`,{className:`big`},r),i&&Q(`p`,{},i),a&&function(e){return Q(`ul`,{},...Object.keys(bM).map(t=>{let{title:n,text:r,where:i}=X.sights[t],a=e.has(t),o=e.picture(t);return Q(`li`,{className:a?``:`none`},o?Q(`img`,{src:o,alt:``}):Q(`i`,{},a?`✓`:`?`),Q(`div`,{},Q(`b`,{},n),Q(`span`,{},a?r:i)))}))}(a),o&&function(e,t){return Q(`div`,{className:`tiles`},...e.map(({name:e,line:n,picture:r,isChosen:i,action:a})=>{let o=Q(`button`,{type:`button`,className:`tile`,onclick:()=>t(a)},Q(`img`,{src:r,alt:``}),Q(`b`,{},e),Q(`span`,{},n));return o.setAttribute(`aria-pressed`,String(i)),o}))}(o,l),s&&Q(`p`,{className:`foot`},s),Q(`div`,{className:`acts`},...c.map(([e,t])=>Q(`button`,{type:`button`,onclick:()=>l(t)},e)))].filter(Boolean)),u.hidden=!1,Z(`pause`).inert=!0,u.querySelector(`[aria-pressed="true"], .acts button`).focus({preventScroll:!0})},closeNote(){Z(`note`).hidden=!0,Z(`pause`).inert=!1,Z(`resume`).focus({preventScroll:!0})},showArrest({what:e,why:t,law:n,seconds:r}){document.body.classList.add(`wasted`),Z(`wasted`).hidden=!1,Z(`crime`).textContent=oA(X.law.arrest,{what:e}),Z(`moral`).textContent=t,Z(`law`).textContent=n;let i=Z(`again`),a=r,o=()=>{i.disabled=a>0,i.textContent=a>0?oA(X.law.againIn,{seconds:a}):X.law.again,a===0&&(clearInterval(CU),i.focus()),a--};clearInterval(CU),CU=setInterval(o,1e3),o()},hideArrest(){Z(`wasted`).hidden=!0,document.body.classList.remove(`wasted`)}},TU=2.5,EU=4500,eW={idle:`cast`,wait:`reelIn`,bite:`strike`,fight:`pull`},tW=(e,t)=>{yU(Z(e),!!t),t&&bU(Z(e).firstChild,t)},nW=0,rW={showMoney({purse:e}){let t=Z(`money`),n=EM(e.money),r=t.textContent&&t.textContent!==n;t.textContent=n,r&&(yU(t,!0),clearTimeout(nW),nW=setTimeout(()=>yU(t,!1),EU))},showSpeed(e,t){let{speed:n,speedAndSharpness:r}=X.page;Z(`fps`).textContent=oA(t<1?r:n,{fps:e,percent:Math.round(t*100)})},update(e){let{angling:t,viewfinder:n,player:r,isFree:i}=e,{stage:a,fight:o}=t,s=i&&a===`idle`,c=r.aboard&&Math.abs(r.speed)<TU,{sight:l,flowerInReach:u}=n;document.body.classList.toggle(`angling`,a===`fight`||a===`show`),document.body.classList.toggle(`glass`,!!r.glass),yU(Z(`glass`),!!r.glass);let d=r.aboard&&(a!==`idle`||c)?X.fishing[eW[a]]:!r.aboard&&e.offer?.label;tW(`main`,i&&d);let f=r.aboard?a===`bite`||a===`fight`:e.offer?.isHot;Z(`main`).classList.toggle(`hot`,!!f),tW(`swim`,s&&c&&X.swimming.jumpIn),tW(`swap`,s&&!e.isStill&&e.canSwitchBoat&&(r.aboard?X.boat.toShore:X.boat.toBoat));let p=l&&X.sights[l.id].label;tW(`photo`,s&&p&&oA(X.book.takePhoto,{what:p})),tW(`pick`,s&&u&&X.law.pick);let m=[e.swimming.status,e.beaver.status,e.lookout.status,e.tea.status,e.herd.status,e.isInReserve&&c&&X.law.noFishing].filter(Boolean).join(`. `)||e.relics.status||e.hunt.status;yU(Z(`status`),!!m),bU(Z(`status`),m),yU(Z(`fight`),a===`fight`),a===`fight`&&(bU(Z(`tug`),iW(o)),Z(`pin`).style.left=`${Math.min(100,o.tension/1.15*100)}%`,Z(`fight`).classList.toggle(`over`,o.tension>.88))}};function iW({surge:e,tension:t,distance:n}){return e>.45&&t>.6?X.fishing.surge:t<.3?X.fishing.slack:oA(X.fishing.fight,{metres:Math.max(1,Math.round(n))})}var aW=()=>w_(location.hash.slice(1)),oW=10,sW=3,cW=class{left=0;place=null;show(e){this.place=e,this.left=oW,this.showWords(),Z(`card`).classList.add(`on`)}showWords(){if(this.place){let{name:e,story:t}=X.places[this.place.id];Z(`name`).textContent=e,Z(`story`).textContent=t}}update(e,t){this.left<=0||(this.left=Math.min(this.left-e,t?sW:oW),this.left<=0&&Z(`card`).classList.remove(`on`))}};function lW(e,t,{column:n=0,row:r=0,step:i=1}={}){let{width:a,height:o,data:s}=e,c=(e,n)=>t.heights[U(n,0,gg-1)*hg+U(e,0,hg-1)];for(let e=0,t=0;e<o;e++)for(let o=0;o<a;o++,t+=4){let[a,l]=[n+o*i,r+e*i],u=c(a,l);if(u<0){let e=G(-9,0,u);s[t]=18+34*e,s[t+1]=78+52*e,s[t+2]=98+40*e}else{let e=U(1+(c(a-i,l-i)-u)/i*.088,.7,1.35),n=G(0,420,u);s[t]=(62+96*n)*e,s[t+1]=(88+62*n)*e,s[t+2]=(56+62*n)*e}s[t+3]=255}}var uW=2,dW={ostrova:`left low`,stoibishche:`right high`,kuvshinki:`left low`,zavod:`left high`,gora:`left`},fW=({x:e,z:t})=>({left:`${(e/_g+.5)*100}%`,top:`${(t/vg+.5)*100}%`}),pW=class{constructor(e,t){let n=Z(`chart`);n.width=hg/uW,n.height=gg/uW,this.pen=n.getContext(`2d`),this.relief=this.pen.createImageData(n.width,n.height),lW(this.relief,e,{step:uW}),this.buttons=C_.map(e=>{let n=Q(`button`,{type:`button`,className:dW[e.id]},Q(`span`));return n.dataset.place=e.id,n.onclick=()=>t(e),Object.assign(n.style,fW(e)),Z(`map`).append(n),n}),this.showWords()}showWords(){this.pen.putImageData(this.relief,0,0),function(e){let{width:t,height:n}=e.canvas,r=(bg/_g+.5)*t;e.fillStyle=`rgb(214 236 190 / .17)`,e.fillRect(r,0,t-r,n),e.strokeStyle=`rgb(244 247 243 / .8)`,e.lineWidth=2.5,e.setLineDash([10,9]),e.beginPath(),e.moveTo(r,0),e.lineTo(r,n),e.stroke(),e.fillStyle=`rgb(244 247 243 / .92)`,e.font=`700 27px "Alegreya Sans", "Segoe UI", sans-serif`,e.textAlign=`right`,e.fillText(X.map.reserve,t-18,n-20)}(this.pen);for(let e of this.buttons)e.firstChild.textContent=X.places[e.dataset.place].name}mark(e){for(let t of this.buttons)t.setAttribute(`aria-pressed`,String(t.dataset.place===e.id))}showPlayer(e){yU(Z(`me`),!!e),e&&Object.assign(Z(`me`).style,fW(e),{transform:`rotate(${e.yaw}deg)`})}},mW=60,hW=class{isOpen=!1;isBeginning=!1;chosen=null;constructor({lake:e,game:t,player:n,onResume:r,onGo:i}){Object.assign(this,{game:t,player:n,onResume:r,onGo:i}),this.map=new pW(e,e=>this.choose(e)),Z(`resume`).onclick=()=>this.resume(),Z(`go`).onclick=()=>i(this.chosen)}open({isBeginning:e=!1}={}){Object.assign(this,{isOpen:!0,isBeginning:e}),document.body.classList.add(`paused`),yU(Z(`pause`),!0),Z(`pause`).scrollTop=0,Z(`hour`).disabled=this.game.angling.isBusy,this.map.showPlayer(e?null:this.player),this.choose(this.player.place),this.showWords(),Z(`resume`).focus({preventScroll:!0})}close(){this.isOpen=this.isBeginning=!1,document.body.classList.remove(`paused`),yU(Z(`pause`),!1)}resume(){this.isBeginning&&this.chosen!==this.player.place?this.onGo(this.chosen):this.onResume()}choose(e){this.chosen=e,this.map.mark(e);let{x:t,z:n}=this.player,r=e!==this.player.place||Math.hypot(e.x-t,e.z-n)>mW;yU(Z(`go`),!this.isBeginning&&r),this.showStory()}showStory(){let{name:e,story:t}=X.places[this.chosen.id];bU(Z(`chosen`),e),bU(Z(`about`),t)}showWords(){if(!this.isOpen)return;let{purse:e,book:t}=this.game,n=e.fines&&oA(X.law.fines,{count:e.fines,most:2});bU(Z(`wallet`),[EM(e.money),n].filter(Boolean).join(` · `));let r={filled:t.filled,size:t.size};bU(Z(`book`).querySelector(`span`),oA(X.book.button,r)),bU(Z(`resume`).firstChild,this.isBeginning?X.pause.begin:X.pause.resume),yU(Z(`resume`).lastChild,!this.isBeginning),this.map.showWords(),this.showStory()}},gW=sr?.32:.22,_W=.16,vW=2,yW=3,bW=/^(Key[WASDQE]|Arrow)/,xW=[`KeyF`,`Space`],SW=/^(?:Digit|Numpad)([1-6])$/,CW={Equal:1.25,NumpadAdd:1.25,Minus:.8,NumpadSubtract:.8},wW={step:.0015,pinch:.01,line:16},TW=({deltaMode:e,deltaY:t,wheelDeltaY:n=0})=>e>0||Math.abs(Math.abs(n)-3*Math.abs(t))>3,EW=class{keys=new Set;stick={x:0,y:0};pointers=new Map;buttons=0;constructor(e){this.actions=e,this.listenToKeys(),this.listenToView(Z(`view`)),this.listenToStick(Z(`stick`),Z(`knob`)),this.listenToButtons(),document.body.classList.toggle(`touch`,sr)}get wish(){let e=(...e)=>+!!e.some(e=>this.keys.has(e)),t=e(`KeyD`,`ArrowRight`)-e(`KeyA`,`ArrowLeft`),n=this.pointers.size>0;return{forward:this.buttons===yW?1:e(`KeyW`,`ArrowUp`)-e(`KeyS`,`ArrowDown`)+this.stick.y,turn:(n?0:t)+this.stick.x,aside:U(e(`KeyE`)-e(`KeyQ`)+(n?t:0),-1,1),isSteering:!!(this.buttons&vW)}}letGo(){this.keys.clear(),this.pointers.clear(),this.buttons=0,this.actions.release()}listenToKeys(){let{actions:e,keys:t}=this,n={KeyF:()=>e.press(),Space:()=>e.leap(),ShiftLeft:()=>e.hurry(),ShiftRight:()=>e.hurry(),KeyC:()=>e.goDown(),KeyX:()=>e.take(`sit`),KeyZ:()=>e.take(`lie`),KeyG:()=>e.switchBoat(),KeyR:()=>e.takePhoto(),KeyV:()=>e.pickFlower()},r={KeyB:()=>e.openBook(),KeyT:()=>e.openHours(),KeyM:()=>e.switchSound(),KeyN:()=>e.switchMinimap(),KeyP:()=>e.switchPause(),KeyH:()=>e.openHero(),Escape:()=>e.escape()};addEventListener(`keydown`,i=>{let{code:a,repeat:o}=i,s=i.target.closest?.(`button`)&&(a===`Space`||a===`Enter`);if(!(i.metaKey||i.ctrlKey||s)&&(o||r[a]?.(),e.isPlaying()&&(bW.test(a)&&t.add(a),a in CW&&e.zoom(CW[a]),(a.startsWith(`Arrow`)||xW.includes(a))&&i.preventDefault(),!o))){n[a]?.();let t=SW.exec(a)?.[1];t&&e.gesticulate(t-1)}}),addEventListener(`keyup`,({code:n})=>{t.delete(n),n.startsWith(`Meta`)&&t.clear(),xW.includes(n)&&e.release()}),addEventListener(`blur`,()=>this.letGo())}listenToView(e){let{actions:t,pointers:n}=this,r=()=>{let[e,t]=n.values();return t?Math.hypot(e.x-t.x,e.y-t.y):0};e.addEventListener(`pointerdown`,t=>{e.setPointerCapture(t.pointerId),n.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.buttons=t.buttons}),e.addEventListener(`pointermove`,e=>{let i=n.get(e.pointerId);if(!i)return;this.buttons=e.buttons;let a=gW/n.size,o=r();n.set(e.pointerId,{x:e.clientX,y:e.clientY}),t.turnHead((e.clientX-i.x)*a,(i.y-e.clientY)*a),o>0&&t.zoom(r()/o)}),e.addEventListener(`wheel`,e=>{e.preventDefault();let n=e.deltaMode?wW.line:1,[r,i]=[e.deltaX*n,e.deltaY*n],a=e.ctrlKey,o=t.hasGlass()||TW(e);a||o&&Math.abs(i)>Math.abs(r)?t.zoom(Math.exp(-i*(a?wW.pinch:wW.step))):t.turnHead(-r*_W,o?0:i*_W)},{passive:!1});for(let t of[`pointerup`,`pointercancel`])e.addEventListener(t,e=>{n.delete(e.pointerId),this.buttons=0});e.addEventListener(`contextmenu`,e=>e.preventDefault())}listenToStick(e,t){let n=n=>{let r=e.getBoundingClientRect(),i=(n.clientX-r.left)/r.width*2-1,a=(n.clientY-r.top)/r.height*2-1,o=Math.max(1,Math.hypot(i,a));this.stick={x:i/o,y:-a/o},t.style.transform=`translate(${i/o*34}px, ${a/o*34}px)`};e.addEventListener(`pointerdown`,t=>{e.setPointerCapture(t.pointerId),e.classList.add(`held`),n(t)}),e.addEventListener(`pointermove`,t=>{e.hasPointerCapture(t.pointerId)&&n(t)});for(let n of[`pointerup`,`pointercancel`])e.addEventListener(n,()=>{this.stick={x:0,y:0},e.classList.remove(`held`),t.style.transform=``})}listenToButtons(){let{actions:e}=this;addEventListener(`click`,({target:t,detail:n})=>{n>0&&e.isPlaying()&&t.closest?.(`button`)?.blur()});let t=Z(`main`);t.addEventListener(`pointerdown`,n=>{n.preventDefault(),t.setPointerCapture(n.pointerId),e.press()});for(let n of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(n,()=>e.release());t.addEventListener(`click`,t=>{t.detail===0&&(e.press(),setTimeout(()=>e.release(),250))}),Z(`photo`).onclick=()=>e.takePhoto(),Z(`pick`).onclick=()=>e.pickFlower(),Z(`swap`).onclick=()=>e.switchBoat(),Z(`swim`).onclick=()=>e.jumpIn(),Z(`leap`).onclick=()=>e.leap(),Z(`hurry`).onclick=()=>e.hurry(),Z(`stop`).onclick=()=>e.switchPause(),Z(`minimap`).onclick=()=>e.switchPause(),Z(`book`).onclick=()=>e.openBook(),Z(`hour`).onclick=()=>e.openHours(),Z(`again`).onclick=()=>e.startAgain()}};function eG(){try{return window.localStorage}catch{return null}}function tG(e){try{return eG()?.getItem(e)??null}catch{return null}}function nG(e,t){try{eG()?.setItem(e,t)}catch{}}var rG=`azas-language`,iG=()=>Object.keys(rA).find(e=>e!==iA),aG=class{constructor(e){this.buttons=document.querySelectorAll(`.language`);for(let t of this.buttons)t.onclick=()=>{aA(iG()),nG(rG,iA),this.show(),e()};let t=tG(rG);t in rA&&aA(t),this.show()}show(){document.documentElement.lang=iA;for(let e of this.buttons)e.lang=iG(),e.querySelector(`span`).textContent=rA[e.lang].name;for(let e of document.querySelectorAll(`[data-text]`))e.textContent=sA(e.dataset.text);for(let e of document.querySelectorAll(`[data-label]`))e.setAttribute(`aria-label`,sA(e.dataset.label));for(let e of document.querySelectorAll(`[data-hint]`))e.title=sA(e.dataset.hint)}},oG={boat:800,water:330,foot:330},sG=2.5,cG=224,lG=200,uG=9,dG=2,fG={ink:`#f4f7f3`,deep:`#0c2d36`,signal:`#ffde59`,find:`#ff9d5c`},pG=class{reach=oG.boat;last=``;constructor(e){this.lake=e,this.canvas=Z(`minimap`).querySelector(`canvas`),this.pen=this.canvas.getContext(`2d`),this.patch=document.createElement(`canvas`),this.patch.width=this.patch.height=cG,this.patchPen=this.patch.getContext(`2d`),this.image=this.patchPen.createImageData(cG,cG),this.corner=null}update(e,{player:t,marks:n}){let r=this.canvas.clientWidth;if(!r)return;this.reach+=(oG[t.mode]-this.reach)*(1-Math.exp(-e*sG));let i=Math.min(devicePixelRatio,dG),a=r/2/this.reach,o=t.aboard?t.heading:t.yaw,s=[r*i,Math.round(t.x*a*i),Math.round(t.z*a*i),Math.round(o/2),Math.round(this.reach),t.mode,...n.map(({kind:e})=>e)].join();s!==this.last&&(this.last=s,this.canvas.width!==Math.round(r*i)&&(this.canvas.width=this.canvas.height=Math.round(r*i)),this.draw({player:t,marks:n,facing:o,scale:a,side:r,pixels:i}))}draw({player:e,marks:t,facing:n,scale:r,side:i,pixels:a}){let{pen:o}=this,s=i/2,c=({x:t,z:n})=>[s+(t-e.x)*r,s+(n-e.z)*r];this.keepPatch(e),o.setTransform(a,0,0,a,0,0);let[l,u]=this.corner,[d,f]=c({x:l*12-_g/2,z:u*12-vg/2});o.drawImage(this.patch,d,f,cG*12*r,cG*12*r),this.drawReserve(c({x:bg,z:0})[0],i),this.drawTrail(c);for(let e of C_)this.drawDot(...c(e),fG.deep,fG.ink);let p=e=>{let[t,n]=c(e).map(e=>e-s),r=Math.min(1,(s-uG)/Math.max(1,Math.hypot(t,n)));return[s+t*r,s+n*r]};e.boat&&!e.aboard&&this.drawBoat(...p(e.boat),e.boat.heading);for(let e of t)this.drawDot(...p(e),fG.find,fG.deep);this.drawPlayer(s,n)}keepPatch({x:e,z:t}){let[n,r]=[(e+_g/2)/12,(t+vg/2)/12],i=(oG.boat+lG)/12,a=(e,t)=>t-e>i&&e+cG-t>i;if(this.corner&&a(this.corner[0],n)&&a(this.corner[1],r))return;this.corner=[Math.round(n-cG/2),Math.round(r-cG/2)];let[o,s]=this.corner;lW(this.image,this.lake,{column:o,row:s}),this.patchPen.putImageData(this.image,0,0)}drawReserve(e,t){let{pen:n}=this;if(e>t)return;let r=U(e,0,t);n.fillStyle=`rgb(214 236 190 / .17)`,n.fillRect(r,0,t-r,t),n.strokeStyle=`rgb(244 247 243 / .8)`,n.lineWidth=1.2,n.setLineDash([4,4]),n.beginPath(),n.moveTo(e,0),n.lineTo(e,t),n.stroke(),n.setLineDash([])}drawTrail(e){let{pen:t}=this;t.strokeStyle=`rgb(233 214 172 / .9)`,t.lineWidth=1.6,t.beginPath();for(let[n,r]of s_)t.lineTo(...e({x:n,z:r}));t.stroke()}drawDot(e,t,n,r){let{pen:i}=this;i.beginPath(),i.arc(e,t,4.2,0,2*Math.PI),i.fillStyle=n,i.fill(),i.lineWidth=1.6,i.strokeStyle=r,i.stroke()}drawBoat(e,t,n){this.turned(e,t,n,e=>(e.moveTo(0,-8),e.quadraticCurveTo(5.4,-1,3,6.5),e.lineTo(-3,6.5),e.quadraticCurveTo(-5.4,-1,0,-8),fG.ink))}drawPlayer(e,t){this.turned(e,e,t,e=>(e.moveTo(0,-9),e.lineTo(6.2,7),e.lineTo(0,3.6),e.lineTo(-6.2,7),fG.signal))}turned(e,t,n,r){let{pen:i}=this;i.save(),i.translate(e,t),i.rotate(n*H),i.beginPath(),i.fillStyle=r(i),i.closePath(),i.lineJoin=`round`,i.lineWidth=2.4,i.strokeStyle=fG.deep,i.stroke(),i.fill(),i.restore()}},mG=[`female`,`male`],hG=[`walk`,`march`,`stroll`,`glide`],gG={height:[148,200],age:[18,80],muscle:[0,1],weight:[0,1],brows:[1,12]},_G=[`shoulders`,`waist`,`hips`,`arms`,`legs`,`neck`],vG={shape:[`faceWidth`,`faceFullness`,`forehead`,`cheekbones`,`jaw`,`chinWidth`,`chinLength`,`chinForward`],eyes:[`eyeSize`,`eyeOpen`,`eyeTilt`,`eyeDistance`,`eyeFold`,`browHeight`,`browTilt`],nose:[`noseLength`,`noseWidth`,`noseForward`,`noseBridge`,`noseTip`],mouth:[`mouthWidth`,`mouthHeight`,`mouthCorners`,`upperLip`,`lowerLip`],ears:[`earSize`,`earWing`]},yG=[..._G,...Object.values(vG).flat()],bG={skin:[`#e6bfa0`,`#d9a985`,`#cc9770`,`#c08a66`,`#ab7753`,`#946244`,`#7b4f37`,`#603d2b`,`#472d20`],eyes:[`#3b2415`,`#5a3a1e`,`#7d5729`,`#6a6a35`,`#4a6b4c`,`#4b7186`,`#7391a5`,`#7f858b`],hair:[`#1b1410`,`#2e1f16`,`#4a3020`,`#6b4527`,`#8f6236`,`#c79f63`,`#7d3119`,`#8d8a86`,`#dedbd4`],cloth:[`#6d3b2a`,`#96281f`,`#c65a2e`,`#c9a35b`,`#e3d3a4`,`#8f8f4c`,`#66753c`,`#2f5a44`,`#3f8f7a`,`#1f5f6b`,`#4f8fae`,`#2f4f86`,`#23305c`,`#5a3d7a`,`#a8506f`,`#3a4454`,`#22252b`,`#8b8f92`,`#e9e6df`],shoes:[`#22252b`,`#4a3324`,`#6d3b2a`,`#8a5a34`,`#b98a58`,`#66753c`,`#2f4f86`,`#96281f`,`#e9e6df`]},xG=7,SG=[`#2f4f86`,`#23305c`,`#3a4454`,`#22252b`,`#8b8f92`,`#6d3b2a`],CG=[{people:[.8,.2,0],sliders:{jaw:.4,chinWidth:.3,cheekbones:.3,mouthCorners:.4}},{people:[1,0,0],sliders:{faceWidth:.35,cheekbones:.5,faceFullness:.2,mouthCorners:.35}},{people:[1,0,0],sliders:{faceWidth:-.25,jaw:.3,noseWidth:-.3,mouthCorners:.35}},{people:[.9,.1,0],sliders:{faceFullness:.7,faceWidth:.3,eyeSize:.2,chinLength:-.3,mouthCorners:.5}},{people:[.65,.35,0],sliders:{jaw:.6,chinWidth:.4,browTilt:-.3,noseBridge:.3,mouthCorners:.3}},{people:[.5,.5,0],sliders:{cheekbones:.4,eyeSize:.2,upperLip:.3,mouthCorners:.4}},{people:[.2,.8,0],sliders:{jaw:.2,noseLength:-.2,mouthCorners:.35}},{people:[0,1,0],sliders:{chinLength:.2,noseBridge:.3,faceWidth:-.2,mouthCorners:.35}},{people:[0,1,0],sliders:{faceFullness:.4,noseTip:.4,eyeSize:.3,mouthCorners:.5}},{people:[.35,.15,.5],sliders:{cheekbones:.3,mouthCorners:.35}},{people:[0,.35,.65],sliders:{jaw:.3,noseWidth:-.2,mouthCorners:.35}},{people:[0,0,1],sliders:{cheekbones:.4,chinLength:.2,mouthCorners:.35}}],wG={male:{sex:`male`,age:30,height:174,muscle:.6,weight:.45,...CG[0],skin:bG.skin[3],eyes:bG.eyes[0],brows:9,gait:`walk`,hair:{id:`tousled`,colour:bG.hair[0]},...a4(`male`,r4[0])},female:{sex:`female`,age:28,height:163,muscle:.5,weight:.42,...CG[0],skin:bG.skin[2],eyes:bG.eyes[0],brows:1,gait:`glide`,hair:{id:`braid`,colour:bG.hair[0]},...a4(`female`,r4[0])}},TG=e=>[.3,.59,.11].reduce((t,n,r)=>t+n*parseInt(e.slice(1+2*r,3+2*r),16)/255,0),EG=(e,t)=>JSON.stringify(e)===JSON.stringify(t),eK=(e,t)=>Object.entries(a4(e.sex,t)).every(([t,n])=>EG(e[t],n)),tK=e=>/^#[0-9a-f]{6}$/i.test(e);function nK(e){let t=wG[e?.sex]??wG.male;if(typeof e!=`object`||!e)return t;let n={...t};for(let[t,[r,i]]of Object.entries(gG))Number.isFinite(e[t])&&(n[t]=Math.min(i,Math.max(r,e[t])));n.brows=Math.round(n.brows);for(let r of[`skin`,`eyes`])n[r]=tK(e[r])?e[r]:t[r];n.gait=hG.includes(e.gait)?e.gait:t.gait;let{people:r,sliders:i}=e;if(Array.isArray(r)&&r.length===3&&r.every(e=>e>=0&&e<=1)){let e=r.reduce((e,t)=>e+t,0);n.people=e>0?r.map(t=>t/e):t.people}i&&typeof i==`object`&&(n.sliders=Object.fromEntries(yG.filter(e=>Number.isFinite(i[e])).map(e=>[e,Math.min(1,Math.max(-1,i[e]))])));for(let[t,r]of Object.entries(_2)){let i=e[t];if(i===null&&v2.includes(t))n[t]=null;else if(r.includes(i?.id)){let e=Object.entries(i).filter(([,e])=>tK(e));n[t]=t4(i.id,Object.fromEntries(e))}}return n}function rK(e,t=Math.random){let n=e=>e[Math.floor(t()*e.length)],r=(e,n)=>e+(n-e)*t(),i=e===`male`,a=n(CG),o=Math.round(r(19,66)),s=Object.fromEntries(yG.map(e=>{let n=(a.sliders[e]??0)+((t()+t()+t())/1.5-1)*(_G.includes(e)?.5:.7);return[e,Math.round(Math.min(1,Math.max(-1,n))*20)/20]}));s.mouthCorners=Math.max(.2,s.mouthCorners);let c=a.people[2]>.4?bG.skin.slice(4):bG.skin.slice(0,5),l=a.people[1]>.6,u=o>55?bG.hair.slice(xG):bG.hair.slice(0,l?xG:3),d=(e,t)=>{let r=n(t),i=bG.cloth.filter(e=>Math.abs(TG(e)-TG(r))>.2);return t4(e,{colour:r,second:n(i),sash:n(i)})},f=n(o4),p=e=>n(f[e].filter(e=>!i||!s4.includes(e))),m=p(`hat`);return{sex:e,age:o,height:Math.round(i?r(163,190):r(152,178)),muscle:Math.round(r(.3,.9)*20)/20,weight:Math.round(r(.2,.75)*20)/20,people:a.people,sliders:s,skin:n(c),eyes:n(l?bG.eyes:bG.eyes.slice(0,3)),brows:n(i?[1,9,12]:[1,2,3,5,7,10]),gait:n(hG),hair:{id:n(i?_2.hair.slice(0,5):_2.hair.slice(3)),colour:n(u)},top:d(p(`top`),bG.cloth),bottom:d(p(`bottom`),SG),shoes:d(p(`shoes`),bG.shoes),hat:m&&d(m,bG.cloth)}}var iK=`azas-hero`,aK=1.45,oK=3.4,sK=2.2,cK=2e3,lK={body:`whole`,face:`head`,hair:`head`,clothes:`whole`},uK={outfit:`whole`,top:`whole`,bottom:`whole`,shoes:`feet`,hat:`hat`},dK=class{isOpen=!1;page=`body`;shelf=`outfit`;rows=[];walking=0;unfolded=new Set([`figure`]);isDressed=!0;last={};constructor(){this.look=this.recallLook(),this.tabs=Object.keys(lK).map(e=>{let t=Q(`button`,{type:`button`,onclick:()=>this.turnTo(e)});return t.setAttribute(`role`,`tab`),t.dataset.text=`hero.pages.${e}`,t}),Z(`heroTabs`).append(...this.tabs),Z(`heroDone`).onclick=()=>this.close(),Z(`heroAny`).onclick=()=>this.wear(rK(this.look.sex)),Z(`heroReset`).onclick=()=>this.wear(wG[this.look.sex])}recallLook(){try{return nK(JSON.parse(tG(iK)))}catch{return nK(null)}}get worn(){return function(e){let{top:t,bottom:n}=e,r={...e,bottom:S2.includes(t.id)?null:t.id===`robe`?function(e){let[t,n]=[1,5].map(t=>parseInt(e.colour.slice(t,t+2),16));return w2.includes(e.id)&&t-n<T2?e:t4(`trousers`,{colour:`#22252b`})}(n):n,sash:t.sash?{id:`sash`,colour:t.sash}:null,isTucked:n.id===`skirt`&&C2.includes(t.id),hidesSkirt:t.id===`robe`};for(let e of[`top`,`bottom`,`shoes`,`hat`])r[e]&&(r[e]={...r[e],stuff:x2[r[e].id]??`cloth`});return r}(this.look)}bring(e){Object.assign(this,e),Z(`heroOpen`).disabled=!1}open(e){Object.assign(this,{isOpen:!0,onClose:e}),document.body.classList.add(`dressing`),yU(Z(`hero`),!0),this.studio.view=this.view,this.turnTo(this.page),this.studio.open(this.player,()=>this.freeSpace()),Z(`heroDone`).focus({preventScroll:!0})}close(){this.isOpen&&(this.isOpen=!1,document.body.classList.remove(`dressing`),yU(Z(`hero`),!1),this.studio.close(),this.onClose())}get view(){return this.page===`clothes`?uK[this.shelf]:lK[this.page]}freeSpace(){let{left:e,top:t}=Z(`hero`).getBoundingClientRect();return e>innerWidth*.3?{left:0,top:0,width:e,height:innerHeight}:{left:0,top:0,width:innerWidth,height:t}}turnTo(e,t=this.shelf){Object.assign(this,{page:e,shelf:t}),this.studio?.look(this.view),this.tabs.forEach((t,n)=>t.setAttribute(`aria-selected`,String(Object.keys(lK)[n]===e))),this.write(),Z(`heroRows`).scrollTop=0}write(){this.isOpen&&(this.rows=[],Z(`heroRows`).replaceChildren(...this[`${this.page}Page`]()),this.refresh())}refresh(){this.rows.forEach(e=>e.show())}wear(e){this.look=e,this.isDressed=!1,this.refresh()}change(e){this.wear({...this.look,...e})}frame(e){!this.isDressed&&!this.isDressing&&this.dress(),this.walking=Math.max(0,this.walking-e),this.studio.draw(e,this.walking>0?aK:0)}async dress(){this.isDressed=this.isDressing=!0,nG(iK,JSON.stringify(this.look));try{await this.hero.dress(this.worn)}catch(e){console.warn(e),await new Promise(e=>setTimeout(e,cK)),this.isDressed=!1}this.isDressing=!1}rotate(e,t){this.studio.rotate(-e*sK,t*sK)}zoom(e){this.studio.zoom(e)}bodyPage(){return[this.choice(`sex`,mG,{words:X.hero.sexes,set:e=>this.wear(function(e,t){let[n,r]=[wG[e.sex],wG[t]],i=r4.find(t=>eK(e,t)),a={...e,...i&&a4(t,i)};for(let t of Object.keys(r))EG(e[t],n[t])&&(a[t]=r[t]);return{...a,sex:t}}(this.look,e))}),this.range(`height`,{unit:`cm`}),this.range(`age`,{unit:`years`}),this.range(`muscle`,{step:.05}),this.range(`weight`,{step:.05}),this.colours(`skin`,bG.skin,{get:()=>this.look.skin,set:e=>this.change({skin:e})}),this.choice(`gait`,hG,{words:X.hero.gaits,set:e=>{this.walking=oK,this.change({gait:e})}}),this.group(`figure`,_G)]}facePage(){return[this.steps(`face`,{count:CG.length,name:e=>oA(X.hero.faceNumber,{number:e+1,count:CG.length}),get:()=>CG.findIndex(({people:e,sliders:t})=>function(e,t,n){let r=Object.values(vG).flat();return t.every((t,n)=>Math.abs(t-e.people[n])<.001)&&r.every(t=>Math.abs((n[t]??0)-(e.sliders[t]??0))<.001)}(this.look,e,t)),set:e=>this.change(pK(this.look,CG[e]))}),this.colours(`eyes`,bG.eyes,{get:()=>this.look.eyes,set:e=>this.change({eyes:e})}),this.steps(`brows`,{count:gG.brows[1],name:e=>String(e+1),get:()=>this.look.brows-1,set:e=>this.change({brows:e+1})}),...Object.entries(vG).map(([e,t])=>this.group(e,t))]}hairPage(){return[this.shelfWith(`hair`),...this.dyes(`hair`,bG.hair)]}clothesPage(){let{shelf:e}=this,t=this.choice(`shelf`,Object.keys(uK),{title:X.hero.pages.clothes,words:X.hero,isOn:t=>t===e,set:e=>this.turnTo(`clothes`,e)});if(e!==`outfit`)return[t,this.shelfWith(e),...this.dyes(e,e===`shoes`?bG.shoes:bG.cloth)];let{sex:n}=this.look;return[t,this.tiles(`outfit`,r4,{words:X.hero.outfits,tileOf:e=>`${e} ${n}`,isOn:e=>eK(this.look,e),set:e=>this.change(a4(n,e))})]}shelfWith(e){let t=v2.includes(e)?[null,..._2[e]]:_2[e];return this.tiles(e,t,{words:X.hero.things,isOn:t=>t===(this.look[e]?.id??null),set:t=>this.change({[e]:this.pickThing(e,t)})})}dyes(e,t){return(e===`hair`?[`colour`]:[`colour`,`second`,`sash`]).map(n=>this.colours(n,n===`colour`?t:bG.cloth,{get:()=>this.look[e]?.[n],set:t=>this.change({[e]:{...this.look[e],[n]:t}}),isShown:()=>this.look[e]&&e4(this.look[e].id).includes(n)}))}pickThing(e,t){let n=t=>e===`hair`?`hair`:t,r=this.look[e];return r&&(this.last[n(r.id)]=r),t&&t4(t,this.last[n(t)])}choice(e,t,{title:n=X.hero[e],words:r,set:i,isOn:a=t=>t===this.look[e]}){let o=t.map(e=>Q(`button`,{type:`button`,onclick:()=>i(e)},r[e])),s=Q(`fieldset`,{className:`choice ${e}`},Q(`legend`,{},n),Q(`div`,{},...o));return this.rows.push({show:()=>o.forEach((e,n)=>e.setAttribute(`aria-pressed`,String(a(t[n]))))}),s}tiles(e,t,{words:n,isOn:r,set:i,tileOf:a=e=>e}){let o=t.map(e=>{let t=Q(`i`,{className:e?``:`nothing`});return e&&fK(t,a(e)),Q(`button`,{type:`button`,onclick:()=>i(e)},t,Q(`span`,{},e?n[e]:X.hero.nothing))}),s=Q(`div`,{className:`tiles`,role:`group`,ariaLabel:X.hero[e]},...o);return this.rows.push({show:()=>o.forEach((e,n)=>e.setAttribute(`aria-pressed`,String(r(t[n]))))}),s}range(e,{unit:t,step:n=1}){let[r,i]=gG[e],a=Q(`output`),o=Q(`input`,{type:`range`,min:r,max:i,step:n,oninput:()=>this.change({[e]:Number(o.value)})});return this.rows.push({show:()=>{o.value=this.look[e];let n=t?oA(X.hero.units[t],{count:this.look[e]}):``;bU(a,n)}}),Q(`label`,{className:`range`},Q(`span`,{},X.hero[e]),a,o)}group(e,t){let n=t.map(e=>{let t=Q(`input`,{type:`range`,className:`both`,min:-1,max:1,step:.05,oninput:()=>this.change({sliders:{...this.look.sliders,[e]:Number(t.value)}})});return this.rows.push({show:()=>t.value=this.look.sliders[e]??0}),Q(`label`,{className:`range`},Q(`span`,{},X.hero.sliders[e]),t)}),r=Q(`details`,{},Q(`summary`,{},X.hero.groups[e]),...n);return r.open=this.unfolded.has(e),r.ontoggle=()=>this.unfolded[r.open?`add`:`delete`](e),r}steps(e,{count:t,name:n,get:r,set:i}){let a=Q(`output`),o=(n,a,o)=>{let s=Q(`button`,{type:`button`,className:`arrow`,onclick:(e=>()=>i((Math.max(r(),e>0?-1:0)+e+t)%t))(n)});return s.setAttribute(`aria-label`,`${X.hero[e]}: ${a}`),s.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${o}"/></svg>`,s};return this.rows.push({show:()=>bU(a,r()<0?X.hero.own:n(r()))}),a.setAttribute(`aria-live`,`polite`),Q(`div`,{className:`steps`},Q(`span`,{},X.hero[e]),o(-1,X.hero.before,`M14.5 5.5 8 12l6.5 6.5`),a,o(1,X.hero.after,`M9.5 5.5 16 12l-6.5 6.5`))}colours(e,t,{get:n,set:r,isShown:i=()=>!0}){let a=t.map((e,t)=>{let n=Q(`button`,{type:`button`,onclick:()=>r(e)});return n.style.setProperty(`--dot`,e),n.setAttribute(`aria-label`,oA(X.hero.colourNumber,{number:t+1})),n}),o=Q(`input`,{type:`color`,oninput:()=>r(o.value)});o.setAttribute(`aria-label`,X.hero.ownColour);let s=Q(`label`,{className:`own`,title:X.hero.ownColour},o),c=Q(`fieldset`,{className:`colours`},Q(`legend`,{},X.hero[e]),Q(`div`,{},...a,s));return this.rows.push({show:()=>{yU(c,!!i());let e=n();a.forEach((n,r)=>n.setAttribute(`aria-pressed`,String(t[r]===e)));let r=!!e&&!t.includes(e);s.classList.toggle(`on`,r),s.style.setProperty(`--dot`,r?e:`transparent`),e&&(o.value=e)}}),c}};function fK({style:e},t){let n=i4.indexOf(t),r=[7,Math.ceil(i4.length/8)-1],[i,a]=[n%8,Math.floor(n/8)];e.backgroundSize=`800% auto`,e.backgroundPosition=`${i/r[0]*100}% ${a/r[1]*100}%`}function pK(e,{people:t,sliders:n}){return{people:t,sliders:{...Object.fromEntries(_G.filter(t=>t in e.sliders).map(t=>[t,e.sliders[t]])),...n}}}var mK=[`low`,`sit`,`lie`],hK=class{isOpen=!1;constructor({onTake:e,onGesture:t}){this.onTake=e,this.list=Z(`postures`);let n=(e,t)=>{let n=Q(`button`,{type:`button`,onclick:t});return n.dataset.word=e,n};this.items=[...Object.keys(S_).map(e=>n(e,()=>{this.open(!1),t(e)})),...mK.map(e=>n(e,()=>this.take(e)))],this.list.append(...this.items),Z(`posture`).onclick=()=>{this.posture===`up`?this.open(!this.isOpen):this.take(this.posture)}}take(e){this.open(!1),this.onTake(e)}open(e){this.isOpen=e,yU(this.list,e),Z(`posture`).setAttribute(`aria-expanded`,String(e))}update({player:e,isAfoot:t,isFree:n,isStill:r}){let{sprint:i,posture:a}=e;this.posture=a,this.isOpen&&!t&&this.open(!1),yU(Z(`moves`),n&&!r),yU(Z(`leap`),t),yU(Z(`posture`),t),Z(`posture`).setAttribute(`aria-pressed`,String(a!==`up`)),Z(`hurry`).setAttribute(`aria-pressed`,String(i.isOn)),Z(`hurry`).classList.toggle(`tired`,i.breath<1),Z(`hurry`).style.setProperty(`--breath`,i.breath.toFixed(3));for(let e of this.items)bU(e,X.moves[e.dataset.word]);let o=i.breath<1;Z(`breath`).classList.toggle(`on`,o&&n),o&&(Z(`breath`).firstElementChild.style.transform=`scaleX(${i.breath.toFixed(3)})`)}},gK=class{constructor({id:e,key:t,onChange:n}){Object.assign(this,{key:t,onChange:n}),this.isOn=tG(t)!==`off`,this.button=Z(e),this.button.onclick=()=>this.press(),this.show()}press(){this.isOn=!this.isOn,this.show(),nG(this.key,this.isOn?`on`:`off`),this.onChange(this.isOn)}show(){this.button.setAttribute(`aria-pressed`,this.isOn)}},_K={show(e){let t=Z(`hour`);t.dataset.hour=e,t.setAttribute(`aria-label`,oA(X.hours.now,{hour:X.hours[e].name.toLowerCase()}))}},vK={eye:3,glass:8},yK=(e=0)=>new Promise(t=>setTimeout(t,e)),bK,xK,SK,$,CK,wK,TK,EK,eq=null,tq=new y1,nq=new hb,rq=0;async function iq(){let{renderer:e,camera:t,follower:n}=bK,r;try{r=await r3(Tq.worn),await e.compileAsync(r.figure.group,t,xK.scene)}catch(e){console.warn(e);return}(CK=new EB({...r,world:xK,player:SK})).fit(),xK.scene.add(r.figure.group),bK.heroShadow=new c3(r.figure,vc.heroShadow),n.hasHero=!0,Tq.bring({hero:CK,player:SK,studio:new b3(bK,r)}),wK.isOpen&&(n.isCut=!0,uq(0))}async function aq(e){let t=0,n=e=>{t+=e,xU.step(X.loading.files,Math.min(1,t/4e6)*.6)},[r,i]=await Promise.all([c_(n,EA),c1(`bark.jpg`,n),tq.fetchSky(e,n)]);for(let e in r.textures)K[e].value=r.textures[e];let{x:a,z:o,columns:s,rows:c,cell:u}=r.trail.field;K.uTrailBox.value.set(a,o,s*u,c*u),K.uBarkPhoto.value=await l1(i,!0),await tq.turnTo(e,r),xU.step(X.loading.trees,.65),await yK(),xK=function(e,t,n){let r=function(e){let t=function(e){let t={x:Tb.x-9,z:Tb.z-17,cost:1e9};for(let n=0;n<6.28;n+=.1)for(let r=10;r<34;r+=1.5){let[i,a]=mg(Tb.x,Tb.z,n/H,r),o=Math.abs((n/H-Tb.yaw+540)%360-180),s=Math.abs(e.height(i,a)+.02)*30+o*.25+Math.abs(r-17)*.3;s<t.cost&&(t={x:i,z:a,cost:s})}return t}(e),n=Math.hypot(Tb.x-t.x,Tb.z-t.z),r=(Tb.x-t.x)/n,i=(Tb.z-t.z)/n,a=(e,n)=>[t.x-r*e+i*n,t.z-i*e-r*n],o=(e,t,[n,r])=>{let[i,o]=a(e,t),[s,c]=a(n,r);return{x:i,z:o,turn:Math.atan2(i-s,o-c)}},s=[5.2,-4];return{store:t,at:a,birch:[...s,.15],stumps:[[6.7,-6.6,.1],[3.5,-1.3,.055],[7.6,-2.2,.075]],trunk:{from:[6.2,-6.75],to:[-.8,-7.7]},spots:{birch:o(5.2,-3.53,s),trunk:o(1.7,-6.85,[1.7,-7.4]),bank:o(1.6,-4.6,[0,-4.6]),shallows:o(-3.4,-4.4,[0,0]),deep:o(-7.5,-5.5,[-9,-5.5]),store:o(-3,-.3,[0,0])},round:function(e,t){let n=6,r=e=>t(-12-1.6*Math.sin(2*e),n*Math.sin(e)),i=()=>Array.from({length:24},(e,t)=>r(t/24*6.283)).some(([t,n])=>e.height(t,n)>-.3);for(;n>1.5&&i();)n-=.5;return r}(e,a)}}(t),{store:i}=r,a=function(e){let{trail:t}=e,n=function(e){let{trail:t}=e,n=n=>{let{x:r,z:i}=t.along(n);return e.height(r,i)},r=[];for(let e=2;e<t.length-2;e+=.5)if((n(e-1.5)-n(e+1.5))/3>.36){let t=r.at(-1);t&&e-t[1]<4?t[1]=e:r.push([e,e])}return r.filter(([e,t])=>t-e>3).map(([e,t])=>[e-1.1,t+1.9])}(e).map(([t,n])=>function(e,t,n){let r=Math.round((n-t)/.36),i=[],a;for(let o=0;o<=r;o++){let{x:s,z:c,heading:l}=e.trail.along(t+(n-t)*o/r),[u,d,f]=[-.62,0,.62].map(t=>e.height(...mg(s,c,l+90,t))),p=G(0,5,Math.min(o,r-o)),m=W(d+.12,Math.max(u,d,f)+.08,p);a=o?U(m,a-.34,a-.02):m,i.push({x:s,z:c,y:a,heading:l})}let o=i[Math.floor(i.length/2)];return{steps:i,middle:o,reach:Math.max(...i.map(e=>Math.hypot(e.x-o.x,e.z-o.z)))+1,half:.62}}(e,t,n)),r=function(e){let{x:t,z:n,yaw:r}=t_,{long:i,half:a,lift:o}=l8,s=Math.sin(r*H),c=Math.cos(r*H),l=(e,r)=>[t+s*e+c*r,n-c*e+s*r],u=(e,r)=>({out:s*(e-t)-c*(r-n),aside:c*(e-t)+s*(r-n)}),d=(e,t)=>{let{out:n,aside:r}=u(e,t);return n>0&&n<i&&Math.abs(r)<a};return{at:l,holds:d,yaw:r,long:i,half:a,y:Math.max(...[-a,0,a].map(t=>e.height(...l(0,t))))+o,stand:{out:i-.75,aside:.55},keep([e,t],[n,r]){let o=u(e,t),s=u(n,r);if(!d(e,t))return d(n,r)&&o.out>.02?[e,t]:[n,r];let c=s.out>0?U(s.aside,.32-a,a-.32):s.aside;return l(Math.min(s.out,i-.32),c)}}}(e),i=o_.map(({id:n,at:r,side:i})=>{let{x:a,z:o,heading:s}=t.along(r),[c,l]=mg(a,o,s+180+i*90,1.25);return{id:n,x:c,z:l,y:e.height(c,l),yaw:s+180+i*38}}),a=(e,t)=>{if(r.holds(e,t))return r.y;for(let{middle:r,reach:i,steps:a}of n)if(Math.hypot(e-r.x,t-r.z)<i){let n=u8(a,e,t);if(Math.hypot(e-n.x,t-n.z)<.77)return n.y}return null},o=t.along(288),[s,c]=r.at(.9,.3);return{stairs:n,deck:r,boards:i,floorAt:a,keep:r.keep,start:{x:o.x,z:o.z,yaw:(o.heading+180)%360},nest:{...n_,y:e.height(n_.x,n_.z)+n_.height,yaw:Math.atan2(t_.x-n_.x,n_.z-t_.z)/H},glade:r_,bay:{...i_,turn:i_.yaw*H},top:{x:s,z:c,yaw:r.yaw,pitch:t_.pitch}}}(t),o=function(e){let t=(t,n)=>{let[r,i]=[Eb.x+t,Eb.z+n];return{x:r,y:e.height(r,i),z:i}},n=t8.map(([e,n,r,i])=>({...t(e,n),turn:r,size:i})),r=i8.map(([e,n,r])=>({...t(e,n),turn:r})),i=t(...r8),[a,o]=[i.x-r[1].x,i.z-r[1].z],s=Math.hypot(a,o),[c,l]=[a/s,o/s],u={x:i.x-c*a8.away,z:i.z-l*a8.away,y:i.y+a8.eyes,yaw:Math.atan2(c,-l)*180/Math.PI,pitch:a8.pitch},d=[...n.map(({x:e,z:t,size:n})=>({x:e,z:t,radius:n8.radius*n})),{x:i.x,z:i.z,radius:.75}];return{tents:n,logs:r,fire:i,seat:u,solids:d,cones:n.map(({size:e,...t})=>({...t,radius:n8.radius*e,height:n8.height*e})),pot:{x:i.x,y:i.y+o8.up,z:i.z,radius:o8.radius},meadow:{...t(s8.east,s8.south),radius:s8.radius},herd:c8.map(([e,n,r,i])=>({...t(e,n),turn:r,colour:i})),keep(e,[t,n]){for(let e of d){let[r,i]=[t-e.x,n-e.z],a=Math.hypot(r,i),o=e.radius+.35;if(a<o&&a>0)return[e.x+r/a*o,e.z+i/a*o]}return[t,n]}}}(t),s=xS(o),{x:c,y:u,z:p}=o.fire;Object.assign(K.uFire.value,{x:c,y:u+.35,z:p});let[m,h]=mg(t_.x,t_.z,t_.yaw+84,9),g=function(e,t,n,r){let i=function(e,t){let n=Math.round(512*t),r=new ar(n*mx,n*hx,{count:2,samples:4,magFilter:l,minFilter:d,generateMipmaps:!0});for(let e of r.textures)e.anisotropy=4;let i={glslVersion:`300 es`,side:2,blending:0},a=o1(`
  in vec4 from, to; // x, y, z and half the width
  in vec4 tint; // colour and shade
  uniform float uPixel;
  out vec4 vTint;
  out vec3 vAside, vOut;
  void main() {
    vec3 a = (modelViewMatrix * vec4(from.xyz, 1.)).xyz;
    vec3 b = (modelViewMatrix * vec4(to.xyz, 1.)).xyz;
    vec2 way = b.xy - a.xy;
    float seen = length(way);
    way = seen > 1e-5 ? way / seen : vec2(1., 0.);
    vec2 side = vec2(-way.y, way.x) * position.x;
    float wide = max(mix(from.w, to.w, position.y), uPixel * .55);
    vAside = vec3(side, position.x);
    // a needle points away from its shoot, and so does the light on it
    vOut = from.w < .0014 ? normalize(b - a) : vec3(0.);
    vTint = tint;
    gl_Position = projectionMatrix * vec4(mix(a, b, position.y) + vec3(side * wide, 0.), 1.);
  }
`,`
  layout(location = 0) out vec4 o0;
  layout(location = 1) out vec4 o1;
  in vec4 vTint;
  in vec3 vAside, vOut;
  void main() {
    vec3 n = vec3(vAside.xy, sqrt(max(1. - vAside.z * vAside.z, .02))) + vOut * 1.1;
    o0 = vec4(pow(vTint.rgb, vec3(1. / 2.2)), 1.);
    o1 = vec4(normalize(n) * .5 + .5, vTint.a);
  }
`,{uPixel:{value:1/n}},i),o=o1(`
  in vec4 from, to; // x, y, z and half the width; x, y, z and the turn about its length
  in vec4 tint;
  out vec4 vTint;
  out vec2 vAt;
  out vec3 vN;
  void main() {
    vec3 way = normalize(to.xyz - from.xyz);
    vec3 a = normalize(cross(way, abs(way.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.)));
    vec3 b = cross(way, a);
    // a hanging leaf mostly turns its face up and outward
    vec3 side = a * cos(to.w) + b * sin(to.w) * .55;
    vec3 n = normalize(cross(side, way));
    vec3 p = mix(from.xyz, to.xyz, position.y) + side * position.x * from.w - n * position.x * position.x * from.w * .3;
    vN = mat3(modelViewMatrix) * normalize(n * sign(n.y + .001) + side * position.x * .35);
    vAt = position.xy;
    vTint = tint;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
  }
`,`
  layout(location = 0) out vec4 o0;
  layout(location = 1) out vec4 o1;
  in vec4 vTint;
  in vec2 vAt;
  in vec3 vN;
  void main() {
    vec3 n = normalize(vN);
    if (n.z < 0.) n = -n;
    float rib = 1. - smoothstep(.02, .09, abs(vAt.x));
    float veins = .5 + .5 * sin((vAt.y - abs(vAt.x) * .55) * 44.);
    vec3 c = vTint.rgb * (.93 + .14 * veins * step(.1, abs(vAt.x)) + .35 * rib);
    o0 = vec4(pow(c, vec3(1. / 2.2)), 1.);
    o1 = vec4(n * .5 + .5, vTint.a);
  }
`,{},i),s=new nu(0,1,.5,-.5,-2,2);s.rotation.x=-Math.PI/2;let c=new nu(0,1,.25,-.25,-2,2),u=new nu(-.5,.5,.25,-.25,-2,2);u.rotation.y=Math.PI/2,e.setRenderTarget(r),e.setClearColor(0,0),e.clear();let{autoClear:f}=e;e.autoClear=!1;let p=[[function(){let e=new ix(11),{random:t}=e,n=[.085,.062,.045],r={every:.0042,long:.043,thick:95e-5,spread:[1.05,.32],old:[.012,.026,.013],young:[.052,.092,.034],bunch:3,apart:.14},i=(t,n)=>{e.needles(t,{...r,from:Math.max(0,1-n/t.long)})},a=e.shoot({at:[0,0,0],way:[1,-.12,0],long:.94,thick:.011,bend:.42,colour:n,parts:9});i(a,.16);for(let r=.1;r<.95;r+=.052*(.7+.6*t()))for(let o of[-1,1]){let s=.42*G(1.08,.45,r)*(.35+.65*G(.02,.3,r))*(.6+.5*t()),{at:c}=ox(a,r),l=e.shoot({at:c,way:sx(o,.95-.35*r+.3*(t()-.5),.45*(t()-.25)),long:s+.06,thick:.0052,bend:.5,colour:n});i(l,.15);for(let r=.1;r<.9;r+=.055*(.6+.8*t())/(s+.06)){let a=ox(l,r);i(e.shoot({at:a.at,way:e.aside(a.way,.75+.3*t()).map((e,t)=>t===1?Math.abs(e)*.6:e),long:.045+s*.3*(1.1-r)*(.6+.6*t()),thick:.003,bend:.4,colour:n,parts:3}),.105)}}return e}(),.35],[function(){let e=new ix(23),{random:t}=e,n=[.12,.083,.055],r={count:14,long:.0165,thick:8e-4,open:1.15,old:[.05,.085,.022],young:[.125,.19,.05]},i=(n,i)=>{for(let a=i*n.long;a<=n.long;a+=.012*(.7+.6*t())){let{at:t,way:i}=ox(n,a/n.long),[o,s,c]=e.aside(i,1.35);e.tuft(t,nx([o,s+.55,c]),r)}},a=e.shoot({at:[0,0,0],way:[1,-.05,0],long:.97,thick:.0088,bend:.32,colour:n,parts:10,crook:.09});i(a,.2);for(let r=.12;r<.96;r+=.036*(.6+.8*t())){let o=t()<.5?-1:1,s=.4*G(1.06,.35,r)*(.45+.55*G(0,.3,r))*(.45+.7*t()),c=e.shoot({at:ox(a,r).at,way:sx(o,1.1-.45*r+.4*(t()-.5),.3*(t()-.7)),long:s+.05,thick:.0036,bend:-.25,colour:n,crook:.1});i(c,.12);for(let r=.25;r<.9;r+=.17*(.6+.8*t())){let a=ox(c,r);i(e.shoot({at:a.at,way:e.aside(a.way,.9).map((e,t)=>t===1?e*.4-.25:e),long:.05+s*.35*t(),thick:.002,bend:-.35,colour:n,parts:3}),.1)}}return e}(),.35],[function(){let e=new ix(37),{random:t}=e,n=[.06,.043,.032],r={every:.00145,long:.0145,thick:85e-5,spread:[1,.5],old:[.011,.0245,.0125],young:[.042,.078,.029]},i=e.shoot({at:[0,0,0],way:[1,0,0],long:.97,thick:.0095,bend:.12,colour:n,parts:10,crook:.04});e.needles(i,{...r,from:.03});for(let a=.035;a<.97;a+=.034*(.7+.6*t()))for(let o of[-1,1]){let s=.4*(1.03-a)**.72*(.5+.5*G(0,.2,a))*(.72+.4*t()),c=e.shoot({at:ox(i,a).at,way:sx(o,1.05-.25*a+.2*(t()-.5),.12*(t()-.5)),long:s+.03,thick:.0036,bend:-.38,colour:n,crook:.05});e.needles(c,r);for(let i=.2;i<.93;i+=.032/(s+.03)+.05*t()){let l=ox(c,i),u=t()<.62,d=t()<.5?-1:1,f=nx([l.way[0]+.9*d*o*l.way[2],0,l.way[2]-.9*d*o*l.way[0]]),p=e.shoot({at:l.at,way:u?[f[0]*.35,-1,f[2]*.35]:[f[0],-.15,f[2]],long:(u?.05+.17*t()*G(1.05,.5,a):.03+s*.32*(1.05-i))*(.7+.5*t()),thick:.0019,bend:-.3,colour:n,parts:3});e.needles(p,r)}}return e}(),.3],[function(){let e=new ix(53),{random:t}=e,n=[.075,.048,.038],r=[.082,.142,.03],i=(n,i)=>{for(let a=i*n.long;a<=n.long;a+=.0115*(.6+.8*t())){let{at:i,way:o}=ox(n,a/n.long),s=nx(e.aside(o,1+.4*t()).map((e,t)=>t===1?e*.7-.45:e)),c=i.map((e,t)=>e+s[t]*.012),l=nx([s[0],s[1]-.5,s[2]]),u=e.about(.036,.28);e.leaf(c,l,u,u*.8,r)}},a=e.shoot({at:[0,0,0],way:[1,.12,0],long:.97,thick:.0072,bend:-.42,colour:n,parts:10,crook:.08});i(a,.3);for(let r=.1;r<.96;r+=.04*(.6+.8*t())){let o=t()<.5?-1:1,s=.46*G(1.1,.4,r)*(.5+.5*G(0,.25,r))*(.5+.6*t()),c=e.shoot({at:ox(a,r).at,way:sx(o,.95-.3*r+.4*(t()-.5),.5*(t()-.35)),long:s+.05,thick:.003,bend:-.75,colour:n,crook:.08});i(c,.18);for(let r=.25;r<.92;r+=.2*(.6+.8*t())){let a=ox(c,r);i(e.shoot({at:a.at,way:e.aside(a.way,.8).map((e,t)=>t===1?e*.5-.2:e),long:.06+s*.4*t(),thick:.0017,bend:-.8,colour:n,parts:3}),.05)}}return e}(),.3]].map(([e,t])=>(fx(e,t),Object.assign(e,{span:px(e)}))).map(({sticks:t,leaves:i,span:l},d)=>{let f=new vi;f.add(Cx(xx,t,a)),i.count&&f.add(Cx(Sx,i,o)),c.position.y=u.position.y=gx(l.y);for(let[t,i,a]of[[s,1,1],[c,.5,.5],[u,0,.5]])t.updateMatrixWorld(),r.viewport.set(d*n,i*n,n,a*n),r.scissor.copy(r.viewport),r.scissorTest=!0,e.setRenderTarget(r),e.render(f,t);return f.traverse(e=>e.geometry?.dispose()),l});e.autoClear=f,e.setRenderTarget(null),a.dispose(),o.dispose();let[m,h]=r.textures;return{colour:m,relief:h,spans:p}}(e,n.twigs),a={uTwigs:{value:i.colour},uRelief:{value:i.relief}},o=f5(i.spans),s=function(e,t,n,r){let i=new ar(2048*r,1024*r,{count:2,samples:4,magFilter:l,minFilter:d,generateMipmaps:!0}),a=new vi,o=new nu(0,2048,1024,0,-2e3,2e3),s=fg(31);for(let e of i.textures)e.anisotropy=4;let c=p5.map((e,t)=>o1(v5,y5,{...n,...h5(t)},{glslVersion:`300 es`,side:2,blending:0})),u=(e,n,r,i,o)=>{let l=new ms(t[e],c[m5(e)]),[u,d,f,,p]=w5[n],m=f/p;l.position.set(u+f/2+r*m,d+.02*f,i*m),l.scale.set(m*o,m*o,m*o),l.rotation.y=e===9?0:s()*6,l.frustumCulled=!1,a.add(l)};for(let e=0;e<10;e++)u(e,e,0,0,1);[[0,1,4,5,0,4,2],[2,3,6,2,7,0,3],[0,2,4,6,1,3,5]].forEach((e,t)=>e.forEach((e,n)=>u(e,10+t,-10+n*3.2+s(),(s()-.5)*14,.7+.36*s())));for(let e=0;e<2;e++)for(let t=0;t<19;t++)u(e?[2,3,0,6,2,1,4][t%7]:[0,4,1,0,5,2,0][t%7],13+e,-24+t*2.6+s(),(s()-.5)*22,.66+.4*s());return e.setRenderTarget(i),e.setClearColor(0,0),e.clear(),e.render(a,o),e.setRenderTarget(null),i}(e,o,a,n.atlas),c=o7(t,r),u=new li,f=function(){let e=new po,t=new Float32Array([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0]);return e.setAttribute(`position`,new wa(t,3)),e.setIndex(new wa(new Uint16Array([0,1,2,2,1,3]),1)),e}(),p={uAtlas:{value:s.textures[0]},uAtlasN:{value:s.textures[1]},uAtlasW:{value:2048*n.atlas},uCell:{value:w5.map(([e,t,n,r])=>new rr(e/2048,t/1024,n/2048,r/1024))},uSpan:{value:w5.map(e=>new R(e[4],e[5]))},uReeds:{value:n.blades*.8}},m={value:n.near},h=[{size:132,from:n.near,near:0,reach:n.trees,grow:c.trees},{size:352,near:n.trees,reach:n.groups,grow:c.groups},{size:1152,near:n.groups,reach:n.rows,grow:c.rowsOfTrees}].map(({size:e,near:t,from:n=t,reach:r,grow:i},a)=>{let o=new R(n,r),s=o1(S5,C5,{...p,uRange:{value:o}},{side:2,alphaToCoverage:!0}),c=new E8({size:e,near:t,reach:r,plant(t,n){let r=[];i(t*e,n*e,e,r);let o=ex(r);return o.count&&(o.mesh=function(e,t,n,r,i,a){let o=1e9,s=-1e9;for(let e=1;e<t.a.length;e+=4)o=Math.min(o,t.a[e]),s=Math.max(s,t.a[e]);let c=tx(e,t);c.boundingSphere=new io,c.boundingSphere.radius=Math.hypot(r*.72+26,(s-o)/2+16);let l=new ms(c,n);return l.position.set((i+.5)*r,(o+s)/2+12,(a+.5)*r),l.updateMatrixWorld(),l.matrixAutoUpdate=!1,l}(f,o,s,e,t,n),o.mesh.renderOrder=1+a*.1,u.add(o.mesh)),o},clear({mesh:e}){e&&(u.remove(e),e.geometry.dispose())}});return Object.assign(c,{range:o})}),g=o.slice(0,9).map((e,t)=>{let n=o1(b5,x5,{...a,uNear:m,...h5(m5(t))},{side:2,alphaToCoverage:!0}),r=new ms(tx(e,{a:new Float32Array(1040),b:new Uint8Array(1040),count:0}),n);return r.frustumCulled=!1,r.renderOrder=.5,u.add(r),r}),_=g.map(()=>0),v=g.map(()=>0),y=[];function b(e,t,n){h[0].within(e,n,({a:r,b:i,count:a})=>{for(let o=0;o<a*4;o+=4){let a=i[o],s=Math.hypot(r[o]-e.x,r[o+2]-e.z);if(a>=9||_[a]>=260||s<t||s>=n)continue;let{iA:c,iB:l}=g[a].geometry.attributes,u=_[a]++*4;c.array.set(r.subarray(o,o+4),u),l.array.set(i.subarray(o,o+4),u)}})}u.prepare=(e,t)=>{let r=e?t?0:.4:1;m.value=h[0].range.x=n.near*r,g.forEach((t,n)=>{let i=r&&(e?v:_)[n];t.geometry.instanceCount=i,t.visible=i>0})};let x=null;return u.update=(e,t)=>{let r=h.reduce((n,r)=>n+r.update(e,t),0);return(r||!x||Math.hypot(e.x-x.x,e.z-x.z)>4)&&(function(e){let t=n.near*.4+6,r=n.near+6;_.fill(0),b(e,0,t),_.forEach((e,t)=>v[t]=e),b(e,t,r);for(let{geometry:e}of g)e.attributes.iA.needsUpdate=e.attributes.iB.needsUpdate=!0;y=function(e,t){let n=[];return e.within(t,8,({a:e,b:r,count:i})=>{for(let a=0;a<i*4;a+=4){let i=T5[r[a]]*e[a+3];i&&Math.hypot(e[a]-t.x,e[a+2]-t.z)<8&&n.push({x:e[a],z:e[a+2],room:i+.24})}}),n}(h[0],e)}(e),x=r?null:{x:e.x,z:e.z}),r},u.replant=()=>{h.forEach(e=>e.clearAll()),x=null},u.reeds=c.reeds,u.keep=(e,t)=>E5(y,e,t),u}(e,t,n,[tj(t,r)]),_=function(){let e=new m9;aS(e,{inset:0,lowest:-1,colour:[.045,.125,.15],light:1}),aS(e,{inset:.028,lowest:.085,colour:[.16,.122,.081],light:.82}),function(e){for(let t of[-1,1]){let n=e=>[t*nS(e),rS(e)+.008,tS(e)];for(let t=0;t<26;t++){let[r,i]=[n(t/26),n((t+1)/26)];e.rod(r,i,.026,.026,[.215,.162,.103],[.4,.1,1,.02])}}}(e),oS(e,{y:.1,from:-1.75,to:1.9,inset:.05,colour:[.145,.113,.076],grain:[.85,.1,.72,.95]});for(let[t,n]of[[-1.05,.4],[.1,.37],[1.3,.37]])oS(e,{y:n,from:t,to:t+.27,inset:.03,thick:.035,colour:[.205,.154,.1],grain:[.5,.1,1,.3]});oS(e,{y:.625,from:-2.36,to:-1.86,inset:.02,colour:[.195,.146,.095],grain:[.5,.1,1,.5]});let t=new cc(1.24,.5,.04);e.add(t,[.15,.116,.078],Y(0,.2,1.99),[.7,.2,.9,.5]);let[n,r,i]=C9;E9(e,[-n,r,i]),E9(e,[n,r,i]),function(e){let t=new uc(.15,.125,.25,20,1,!0);e.add(t,[.15,.158,.162],Y(-.3,.225,-.55),[.15,.3,.9,.3]);let n=new uc(.142,.142,.01,20);e.add(n,[.012,.022,.02],Y(-.3,.26,-.55),[0,.3,.3,.3])}(e);let a=e.mesh();return a.frustumCulled=!1,a}(),v=[T9(),T9()];_.add(...v);let y=function(e){let t=new ar(4,4,{magFilter:l,minFilter:l,samples:0}),n=Array.from({length:e.rings},()=>new rr(0,0,-99,0)),r={uReflection:{value:t.texture},uWaves:{value:function(){let e=fg(21),t=new Float32Array(65536),n=new Float32Array(65536),r=Math.PI*2;for(let i=0;i<56;i++){let i=2+30*e()**1.5,a=.5+(e()+e()+e()-1.5)*1.5,o=Math.round(i*Math.cos(a)),s=Math.round(i*Math.sin(a)),c=Math.hypot(o,s)||1,l=c**-.45,u=e()*r,d=[],f=[],p=[],m=[];for(let e=0;e<256;e++)d.push(Math.cos(r*o*e/256+u)),f.push(Math.sin(r*o*e/256+u)),p.push(Math.cos(r*s*e/256)),m.push(Math.sin(r*s*e/256));for(let e=0,r=0;e<256;e++)for(let i=0;i<256;i++,r++){let a=l*(d[i]*p[e]-f[i]*m[e]);t[r]+=a*o/c,n[r]+=a*s/c}}let i=0;for(let e=0;e<65536;e++)i+=t[e]**2+n[e]**2;i=.3/Math.sqrt(i/131072);let a=new Uint8Array(262144);for(let e=0;e<65536;e++)a[e*4]=Math.max(0,Math.min(255,127.5+127.5*t[e]*i)),a[e*4+1]=Math.max(0,Math.min(255,127.5+127.5*n[e]*i)),a[e*4+3]=255;let o=new gs(a,256,256,E,f);return o.wrapS=o.wrapT=ml,o.magFilter=l,o.minFilter=d,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}()},uReflectionView:{value:new cr},uRings:{value:n},uBoat:{value:new rr},uPads:{value:e.pads}},i=new ms(b8(),o1(y8,v8(e.rings),r,{alphaToCoverage:!0}));i.frustumCulled=!1,i.renderOrder=2,i.mirror=t,i.boat=r.uBoat.value,i.surface={uWaves:r.uWaves,uRings:r.uRings};let a=0;i.ring=(e,t,r=1)=>n[a++%n.length].set(e,t,K.uTime.value,r),i.resize=(n,r)=>t.setSize(Math.max(64,Math.round(n*e.mirror)),Math.max(64,Math.round(r*e.mirror)));let o=new tu,s=new z,c=new z;return i.mirrorCamera=e=>(e.getWorldDirection(s),c.set(0,1,0).applyQuaternion(e.quaternion),o.position.set(e.position.x,-e.position.y,e.position.z),o.up.set(c.x,-c.y,c.z),o.lookAt(s.set(s.x,-s.y,s.z).add(o.position)),o.fov=2*Math.atan(Math.tan(e.fov*Math.PI/360)*1.12)*180/Math.PI,o.aspect=e.aspect,o.near=1,o.far=e.far,o.updateProjectionMatrix(),o.updateMatrixWorld(),r.uReflectionView.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),o),i}(n),b={lake:t,scene:new vi,land:function(e){let t=new li,n=g8(e.grid,e.cell,e),r=g8(e.grid/2,e.cell*8,{...e,levels:e.levels-2});return t.add(n,r),t.place=e=>{n.place(e),r.place(e)},t.prepare=(e,t)=>{n.visible=!t,r.visible=t;for(let i of(t?r:n).children)i.visible=e.intersectsBox(i.box)},t}(n),water:y,underwater:function(e,t){let n=new li;n.add(function(e,t){let n=q+_8(t.rings)+`
      uniform sampler2D uNoise;
      in vec3 vP;
      void main() {
        vec3 ray = vP - cameraPosition;
        float dist = length(ray);
        vec3 v = ray / dist;
        vec2 p = vP.xz;
        float fp = dist * .0014 / max(v.y, .02); // metres of the surface in one pixel
        vec2 s = waves(.31, p, 1.1, uTime * vec2(.16, .07)) * .050 * ramp(.5, .06, fp)
          + waves(1.87, p, 2.9, uTime * vec2(-.07, .09)) * .075 * ramp(1.1, .15, fp)
          + waves(.93, p, 8.3, uTime * vec2(.04, .02)) * .080 * ramp(3., .4, fp) + ringsAt(p);
        if (uRain > 0. && dist < 14.) s += dripping(p).xy * .5;
        vec3 N = normalize(vec3(s.x, -1., s.y));
        float c = max(-dot(v, N), .001);
        vec3 down = reflect(v, N);
        down.y = -abs(down.y);
        // outside the window: the dark bottom straight down, the glowing distance at a slant
        vec3 col = murk(down) * mix(.55, 1.7, ramp(-.75, -.05, down.y));
        vec3 t = refract(v, N, 1.333);
        if (dot(t, t) > .5) {
          float q = max(-dot(t, N), 0.);
          float across = (1.333 * c - q) / (1.333 * c + q);
          float along = (c - 1.333 * q) / (c + 1.333 * q);
          float mirrored = .5 * (across * across + along * along);
          vec3 above = skyAt(t, 1.5);
          float woods = .07 + .05 * texture(uNoise, vec2(azim(t) * 3., .3)).r;
          above = mix(vec3(.020, .036, .012), above, ramp(woods, woods + .04, t.y));
          above += uSunlight * 2.4 * pow(max(dot(t, uSun), 0.), 500.);
          col = mix(above, col, mirrored);
        }
        gl_FragColor = vec4(tone(hazed(col, v, dist)), 1.);
      }
    `,r=new ms(b8(),o1(y8,n,e.surface,{side:2}));return r.renderOrder=2,r}(e,t),function(){let e=fg(31),t=new ru;t.setAttribute(`position`,new wa(new Float32Array([-1,0,0,1,0,0,-1,1,0,1,1,0]),3)),t.setIndex([0,1,2,2,1,3]);let n=Float32Array.from({length:88},e);t.setAttribute(`seed`,new _s(n,4)),t.instanceCount=22;let r=new ms(t,o1(q+`
      in vec4 seed;
      out vec2 vQ;
      out vec4 vS;
      out vec3 vP;
      void main() {
        const float BOX = 13.;
        vec2 at = mod(seed.xy * BOX - uEye.xz, BOX) - BOX * .5 + uEye.xz; // the veils go along with the eye
        vec3 foot = vec3(at.x, -.02, at.y) - uSunBelow * position.y * mix(2.2, 4.2, seed.z);
        vec3 side = normalize(cross(foot - uEye, uSunBelow));
        vP = foot + side * position.x * mix(.10, .34, seed.w);
        vQ = position.xy;
        vS = seed;
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
      }
    `,q+`
      in vec2 vQ;
      in vec4 vS;
      in vec3 vP;
      void main() {
        vec3 ray = vP - cameraPosition;
        float dist = length(ray);
        float glow = .5 + .5 * sin(uTime * (.35 + .5 * vS.z) + vS.w * 40.);
        float a = pow(1. - abs(vQ.x), 1.6) * ramp(0., .08, vQ.y) * pow(1. - vQ.y, 1.4) * glow;
        a *= ramp(.5, 2.2, dist) * ramp(6.5, 4.2, dist);
        float sunward = .35 + .65 * pow(max(dot(ray / dist, uSunBelow), 0.), 2.);
        gl_FragColor = vec4(uSunInWater * vec3(.048, .093, .086) * exp(-FADE * dist * .5) * a * sunward * .62, 0.);
      }
    `,{},x8));return r.renderOrder=21,r}(),function(e){let t=fg(32),n=new ru;n.setAttribute(`position`,new wa(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),n.setIndex([0,1,2,2,1,3]);let r=Float32Array.from({length:e*4},t);n.setAttribute(`seed`,new _s(r,4)),n.instanceCount=e;let i=new ms(n,o1(q+`
      in vec4 seed;
      out vec2 vQ;
      out float vA;
      void main() {
        const vec3 BOX = vec3(5., 2.6, 5.);
        vec3 at = seed.xyz * BOX + vec3(.05, -.02, .03) * uTime
          + .06 * sin(uTime * .4 + seed.wxy * 40.);
        at = mod(at - uEye, BOX) - BOX * .5 + uEye;
        vec4 q = viewMatrix * vec4(at, 1.);
        float r = mix(.0012, .0036, seed.w * seed.w);
        vA = ramp(2.4, 1.2, -q.z) * ramp(.12, .4, -q.z) * step(at.y, -.03) * mix(.25, .8, seed.w);
        q.xy += position.xy * max(r, -q.z * .0011);
        vQ = position.xy;
        gl_Position = projectionMatrix * q;
      }
    `,q+`
      in vec2 vQ;
      in float vA;
      void main() {
        float a = ramp(1., .2, length(vQ)) * vA * .8;
        gl_FragColor = vec4(tone(vec3(.30, .38, .22) * uInWater * exp(FADE * uEye.y)) * a, a * .6);
      }
    `,{},x8));return i.renderOrder=22,i}(t.sparse?160:320));for(let e of n.children)e.frustumCulled=!1;return n.visible=!1,n}(y,n),sky:function(){let e=new po;e.setAttribute(`position`,new wa(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let t=new ms(e,o1(q+`
          out vec3 vD;
          void main() {
            vD = (inverse(viewMatrix)
              * vec4((inverse(projectionMatrix) * vec4(position.xy, 1., 1.)).xyz, 0.)).xyz;
            gl_Position = vec4(position.xy, 1., 1.);
          }
        `,q+`
          in vec3 vD;
          void main() {
            vec3 d = normalize(vD);
            vec3 c = skyAt(d, 0.);
            float a = acos(clamp(dot(d, uSun), -1., 1.));
            c += uSunlight * (6. * ramp(.0085, .0060, a) + .9 * exp(-a * 95.) + .10 * exp(-a * 22.) + .014
              * exp(-a * 5.));
            if (uMist.x > 0.) c = mix(mistAt(d), c, throughMist(d, 1e5));
            gl_FragColor = vec4(tone(c), 1.);
          }
        `,{},{depthWrite:!1}));return t.frustumCulled=!1,t.renderOrder=9,t}(),rain:function(e){let t=fg(41),n=new ru;n.setAttribute(`position`,new wa(new Float32Array([-1,0,0,1,0,0,-1,1,0,1,1,0]),3)),n.setIndex([0,1,2,2,1,3]);let r=Float32Array.from({length:e*4},t);n.setAttribute(`seed`,new _s(r,4)),n.instanceCount=e;let i=new ms(n,o1(S8,C8,{},{transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205}));return i.frustumCulled=!1,i.renderOrder=25,e1(i,!1),i}(n.drops),forest:g,shore:r9(t,n,{reeds:g.reeds,starts:C_.filter(e=>e.boat),store:i,isBuilt:a.deck.holds}),boat:_,oars:v,tackle:function(e){let t=new li;return t.rod=function(){let e=new Float32Array(306),t=new Float32Array(306),n=new Float32Array(306),r=[];for(let e=0;e<=16;e++)for(let t=0;t<6;t++)if(n.set(e<3?[.3,.22,.13]:[.035,.035,.038],(e*6+t)*3),e){let n=(e-1)*6+t,i=(e-1)*6+(t+1)%6;r.push(n,i,n+6,n+6,i,i+6)}let i=new po;for(let[r,a,o]of[[`position`,e,3],[`normal`,t,3],[`tint`,n,3],[`grain`,new Float32Array(306).map((e,t)=>+(t%3==2)),3],[`place`,new Float32Array(204),2]])i.setAttribute(r,new wa(a,o));i.setIndex(r);let a=new ms(i,s9()),o=a.tip=new z,s=new z,c=new z,l=new z,u=new z,d=new z,f=new z,p=new z;a.frustumCulled=!1,a.renderOrder=.8,a.turn=0;let[m,h]=[0,0];return a.hold=(e,t)=>{m=e,h=t},a.way=new z,a.at=e=>u.copy(s).addScaledVector(a.way,e).toArray(),a.pose=(n,r)=>{s.lerpVectors(SA.grip,CA.grip,m),c.lerpVectors(SA.tip,CA.tip,m).sub(s),s.sub(wA).applyAxisAngle(xA,-h*m*H).add(wA);let g=Math.cos(n*H),_=Math.sin(n*H);d.set(c.x,c.y*g-c.z*_,c.z*g+c.y*_).applyAxisAngle(xA,(a.turn*(1-m)-h*m)*H),l.copy(s).addScaledVector(d,.58),a.way.copy(d).normalize(),o.copy(s).add(d).add(r);for(let n=0;n<=16;n++){let r=n/16,i=n<3?.016:.0115*(1-r)+.0032*r;u.set(0,0,0).addScaledVector(s,(1-r)**2).addScaledVector(l,2*r*(1-r)).addScaledVector(o,r*r),p.copy(l).sub(s).multiplyScalar(1-r).addScaledVector(o,r).addScaledVector(l,-r).normalize(),f.set(1,0,0).addScaledVector(p,-p.x).normalize(),p.cross(f);for(let r=0;r<6;r++){let a=r/6*6.2832,o=(n*6+r)*3,s=Math.cos(a),c=Math.sin(a);for(let[n,r]of[`x`,`y`,`z`].entries())t[o+n]=f[r]*s+p[r]*c,e[o+n]=u[r]+t[o+n]*i}}i.attributes.position.needsUpdate=i.attributes.normal.needsUpdate=!0},a.pose(0,new z),a}(),t.line=function(){let e=[],t=[];for(let n=0;n<=26;n++)e.push(n/26,-1,0,n/26,1,0),n&&t.push(n*2-2,n*2-1,n*2,n*2,n*2-1,n*2+1);let n=new po;n.setAttribute(`position`,new wa(new Float32Array(e),3)),n.setIndex(t);let r={uA:{value:new z},uB:{value:new z},uSag:{value:0}},i=new ms(n,o1(q+`
          uniform vec3 uA, uB;
          uniform float uSag;
          void main() {
            float t = position.x;
            vec3 p = mix(uA, uB, t) - vec3(0., uSag * 4. * t * (1. - t), 0.);
            vec3 along = uB - uA - vec3(0., uSag * 4. * (1. - 2. * t), 0.);
            vec3 eye = cameraPosition - p;
            float d = length(eye);
            p += normalize(cross(along, eye) + vec3(1e-5, 0., 0.)) * position.y * max(.0008, d * .00065);
            gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
          }
        `,q+`
          void main() {
            gl_FragColor = vec4(tone(vec3(.62) * (uSunlight * .16 + ambient(vec3(0., 1., 0.)))), 1.);
          }
        `,r,{side:2}));return i.frustumCulled=!1,i.renderOrder=.8,i.a=r.uA.value,i.b=r.uB.value,i.sag=e=>{r.uSag.value=e},i}(),t.float=function(){let e=new m9,t=(t,n,r,i)=>e.add(new fc(1,3),i,Y(0,t,0,0,0,0,[n,r,n]),[0,.3,1]);t(-.02,.062,.085,[.8,.79,.74]),t(.045,.058,.06,[.74,.045,.025]),e.rod([0,.08,0],[0,.33,0],.011,.008,[.8,.06,.03],[0,.1,1]),e.rod([0,.28,0],[0,.335,0],.014,.014,[.85,.6,.05],[0,.1,1]);let n=e.mesh();return n.frustumCulled=!1,n}(),t.fish=null,e.add(t.rod),t.add(t.line,t.float),t.hang=(e,n)=>{t.unhang(),t.fish=function(e){if(!mk.has(e)){let t=new ms(dk(uk[e]),pk(uk[e]));t.frustumCulled=!1,t.renderOrder=.8,mk.set(e,t)}return mk.get(e)}(e),t.fish.scale.setScalar(n),t.add(t.fish)},t.unhang=()=>{t.fish&&t.remove(t.fish),t.fish=null},t}(_),beaver:function(){let e=new li,t=function(){let e=new m9,t=[[.46,-.05,.046,.034,.04],[.38,-.044,.102,.06,.06],[.27,-.032,.152,.092,.08],[.14,-.024,.168,.104,.09],[0,-.026,.15,.086,.09],[-.12,-.03,.114,.048,.08],[-.19,-.01,.096,.036,.07],[-.25,.028,.09,.054,.07]];mw(e),uw(e);let n=mC(iC([{sections:[...t,...aw],sides:22,lay:-1},...pw()],.05),{coat:({at:e})=>rw(...e),hair:({at:e})=>.001+.008*dw(e),gloss:1.1});return n.add(e.mesh({gloss:.6})),n}(),n=function(){let e=[[.42,.14,.012,.01,.01],[.39,.15,.056,.05,.06],[.31,.184,.116,.1,.118],[.2,.205,.156,.136,.138],[.06,.212,.156,.14,.138],[-.08,.202,.134,.115,.12],[-.2,.19,.108,.09,.096],[-.27,.185,.078,.068,.07],[-.3,.185,.02,.02,.02]],t=[vw,vw,yw,yw],n=[.165,.165,.175,.175],r=t.map((e,t)=>({sections:e.map(e=>[...e,TC]),matrix:Y((t%2?1:-1)*.095,0,0),sides:10,steps:2,limb:t+1})),i=_C({foot:[.2,-9],head:[.2,-10]},t.map((e,t)=>({hip:[n[t],e[1][0]],knee:[.06,e[3][0]]})),.3),a=new m9;mw(a,Y(0,.21,.02,.2)),t.forEach((e,t)=>{a.limb=t+1;let[n,r]=[t%2?1:-1,t>1],i=r?.078:.046;iw(a,n*.099,.016,e[4][0]-.03,[r?.037:.024,.014,i],tw,[.4,.8,1])});let o=new li;o.head=gw(),o.head.position.set(0,.2,-.27),o.head.rotation.order=`YXZ`;let s=({at:[,e],share:t})=>wC(EC,ew,CC(.12-e,0,.06)*.6*(1-t)),c=iC([{sections:e,sides:22,lay:-1},...r],.045),l=e=>_w.hair(e)*W(.35,1,G(-.29,-.14,e.at[2])),u=mC(c,{..._w,hair:l,coat:s,joints:i});return o.add(u,a.mesh({gloss:.4,joints:i}),o.head),o.step=e=>{i.swings.forEach((t,n)=>{let r=e+(n===0||n===3?0:Math.PI);t.set(Math.sin(r)*.6,Math.max(0,Math.cos(r))*(n<2?-.7:.6))})},o}(),r=function(){let e=[{sections:[[.13,0,.012,.01,.01],[.1,0,.1,.09,.09],[.02,0,.158,.135,.13],[-.09,.004,.162,.14,.138],[-.2,.006,.135,.115,.115],[-.29,.004,.106,.088,.09],[-.36,0,.082,.068,.07],[-.4,0,.03,.03,.03]],matrix:Y(0,.13,.05,1.2),sides:22,lay:-1}],t=new m9;mw(t,Y(0,.035,-.32,.03));for(let n of[-1,1]){let[r,i,a]=[[n*.088,.36,-.13],[n*.078,.325,-.25],[n*.04,.37,-.35]];e.push({...fw(n*.118,.118,-.01,[.07,.104,.105]),sides:14,limb:1},{...hw(r,i,.042,.029),limb:1},{...hw(i,a,.028,.016),limb:1}),iw(t,n*.13,.024,-.085,[.036,.022,.1],tw,[.4,.8,1]),iw(t,n*.038,.375,-.36,[.017,.024,.014],tw,[.4,.8,1])}let n=new li,r=({at:[,,e]})=>wC(EC,ew,CC(-e,.02,.16)*.7);return n.head=gw(),n.head.position.set(0,.485,-.135),n.head.rotation.order=`YXZ`,n.add(mC(iC(e,.045),{..._w,coat:r}),t.mesh({gloss:.4}),n.head),n}(),i=bw();e.add(t,n,r,i),e.traverse(e=>{e.frustumCulled=!1});let a={swim:t,walk:n,sit:r};return e.pose=(e,{time:t=0,listening:o=0,toward:s=0,carries:c=!1})=>{for(let t in a)a[t].visible=t===e;if(i.visible=c&&e!==`sit`,e===`swim`){i.position.set(0,.045,-.47);return}let{head:l}=a[e],u=1-o;if(e===`walk`){n.step(t),n.position.y=Math.abs(Math.sin(t))*.012,n.rotation.z=Math.sin(t)*.05,l.rotation.set(-.1+.35*o,s*o,0),i.position.set(0,.17,-.47);return}let d=Math.max(-1,Math.min(1,Math.sin(t*.8)*2.4));l.rotation.set((-.28+.045*Math.sin(t*31))*u+.3*o,s*o+d*.12*u,d*.55*u),r.rotation.y=d*.06*u},e.pose(`swim`,{}),e}(),storedBranch:xw(t,r),eagle:function(){let e=new li;return e.add(function(){let e=new m9;_9(e,[[.36,0,.012,.006,.006],[.29,0,.052,.024,.026],[.19,0,.08,.05,.06],[.07,-.004,.106,.076,.098],[-.09,-.006,.12,.086,.114],[-.22,0,.098,.074,.092],[-.32,.01,.07,.06,.066],[-.41,.016,.06,.056,.054],[-.462,.012,.046,.044,.042],[-.49,.004,.026,.03,.028]],(e,t,n)=>sT(rT,tT,G(-.42,-.2,n)),f9(30),20,3),_9(e,[[-.47,.006,.022,.028,.026],[-.5,.008,.02,.028,.024],[-.53,.006,.016,.024,.02],[-.553,-.004,.011,.017,.018],[-.566,-.02,.006,.008,.017],[-.567,-.038,.002,.003,.004]],aT,[.1,1,1,1],12,3);for(let t of[-1,1]){let n=Y(t*.045,.028,-.448,0,0,0,[.008,.01,.01]);e.add(new fc(1,2),[.02,.014,.004],n,[-1,1,1]),e.rod([t*.04,-.07,.13],[t*.036,-.045,.27],.03,.012,tT),e.rod([t*.036,-.045,.26],[t*.034,-.042,.34],.011,.013,oT,[.2,1,1,1]);for(let n of[-1,0,1]){let r=[t*.034+n*.014,-.05,.4];e.rod([t*.034,-.042,.335],r,.01,.004,oT,[.2,1,1,1])}}for(let t=0;t<12;t++){let n=t/11-.5,r=62*n*cT;ww(e,{root:[.05*n,.008-.012*Math.abs(n),.2],way:[Math.sin(r),-.02,Math.cos(r)],up:[-.3*n,1,0],long:.37-.14*Math.abs(n),wide:.09,isThin:!0,colour:iT})}return e.mesh({feathers:!0,gloss:.5})}()),e.wings=[1,-1].map(pT),e.add(...e.wings),e.scale.setScalar(.85),e.traverse(e=>{e.frustumCulled=!1}),e}(),shoal:function(){let e=fg(17),t=new li;t.fish=Array.from({length:13},(t,n)=>{let r=_k(`soroga`,.15+.1*e(),n*1.7),i=n*2.4,a=.24*Math.sqrt(n);return r.home=new z(Math.cos(i)*a*.8,(e()-.5)*.5,Math.sin(i)*a*1.25),r}),t.pike=_k(`shchuka`,.72,4),t.add(...t.fish,t.pike);for(let e of t.children)e.visible=!1;return t}(),hawkers:Array.from({length:n.hawkers},ak),damselfly:ok(),splash:function(){let e=fg(5),t=new Float32Array(510);for(let n=0;n<170;n++){let r=e()*6.283,i=.3+1.9*e(),a=1.6+3.4*e()**1.5;t.set([Math.cos(r)*i,a,Math.sin(r)*i],n*3)}let n=new po;n.setAttribute(`position`,new wa(t,3));let r={uBurst:{value:new rr},uPixels:{value:1e3}},i=new nc(n,o1(vk,yk,r,{transparent:!0,depthWrite:!1}));i.frustumCulled=!1,i.renderOrder=3,i.visible=!1;let a=new R;return i.onBeforeRender=(e,t,n)=>{let i=e.getRenderTarget()?.height??e.getDrawingBufferSize(a).y;r.uPixels.value=n.projectionMatrix.elements[5]*i/2},i.onAfterRender=()=>{i.visible=K.uTime.value-r.uBurst.value.z<1.2},i.burst=(e,t,n)=>{r.uBurst.value.set(e,t,K.uTime.value,n),i.visible=!0},i}(),backwater:r,hill:a,camp:o,tea:nk({...o,fire:s}),reindeer:o.herd.map(({colour:e})=>TE(`reindeer`,e)),saltBag:function(){let e=new m9,t=new pc([[1e-4,-.125],[.036,-.122],[.062,-.1],[.07,-.068],[.064,-.034],[.053,-.008],[.053,.008],[.066,.03],[.064,.032],[.048,.008],[.046,-.01]].map(([e,t])=>new R(e,t)),54),{position:n}=t.attributes;for(let e=0;e<n.count;e++){let[t,r,i]=[n.getX(e),n.getY(e),n.getZ(e)],a=Math.atan2(i,t),o=1+G(-.07,.01,r)*(.035*Math.sin(a*9)+.035*Math.sin(a*5+1.3)*Math.sin(a*2));n.setXYZ(e,t*o,r+.004*Math.sin(Math.atan2(i,t)*4+1)*G(0,.03,r),i*o)}t.computeVertexNormals(),e.add(t,(e,t,n)=>cO([.2,.12,.066],[.1,.058,.034],G(.056,.047,Math.hypot(e,n))*G(-.03,0,t)),null,[.55,.3,1,.45],.4),e.add(new uc(.0565,.0565,.009,30,1,!0),[.34,.04,.022],Y(0,-.003,0),sO);let r=new hc(.05,28,14,0,6.3,0,1.6),i=r.attributes;for(let e=0;e<i.uv.count;e++)i.uv.setXY(e,i.position.getX(e)*30,i.position.getZ(e)*30);e.add(r,[.8,.8,.8],Y(0,-.004,0,0,0,0,[1,.24,1]),[.5,1,1,1]);for(let t=0;t<6;t++){let n=.35+t*1.05,[r,i]=[Math.cos(n),Math.sin(n)],a=t%3*.012;e.rod([r*.056,-.004,i*.056],[r*.072,-.05-a,i*.072],.0017,.0017,[.1,.06,.04]),e.rod([r*.072,-.048-a,i*.072],[r*.077,-.09-a,i*.077],.0045,.0064,[.52,.47,.37])}let a=e.mesh(),o=oO();return o.add(a),o.hold=(e,t,n)=>{o.follow(e),a.position.set(o.aside(.15,.47),-.2+.012*n*Math.sin(t*21),-.47),a.rotation.set(.35+.1*n*Math.sin(t*13),0,.12+.24*n*Math.sin(t*10.5))},o.carry=(e,t)=>{o.position.copy(e),o.quaternion.copy(t),a.position.set(0,0,0),a.rotation.set(.12,0,0)},o}(),relic:function(){let e=new li,t=gb.map(e=>{let t=new m9;tA[e](t);let n=t.mesh({gloss:7});return n.name=e,n.position.set(0,.2,0),n.rotation.x=-58*H,n.scale.set(.17,.17,.17*.6),n}),n=Sk();return n.position.y=.36,e.add(function(){let e=new m9,t=fg(77),n=(n,r,i,a)=>e.add(new fc(1,2),[.185,.155,.105].map(e=>e*(.75+.5*t())),Y(n,r,i,.1*t(),t()*6,.1*t(),a),[.55,1.1,1,.9]);n(0,.04,0,[.42,.115,.34]);for(let e=0;e<15;e++){let r=e*2.4,i=.42+.34*t(),a=.05+.08*t();n(Math.cos(r)*i,.01,Math.sin(r)*i,[a*1.2,a*.7,a])}return e.mesh({gloss:.3})}(),...t,n),e.visible=!1,Object.assign(e,{height:.2,show(n){if(e.visible=!!n,n){e.position.set(n.x,n.y,n.z),e.rotation.y=pg(Math.round(n.x),Math.round(n.z),5)*2*Math.PI;for(let e of t)e.visible=e.name===n.id}}})}(),hoard:function(e){let t=new li,n=Cb.map(t=>mA(e,t)),r=n.map(bA),i=function(){let e=new li,t=new m9;t.add(new pc([[.001,0],[.12,.005],[.185,.06],[.2,.13],[.18,.2],[.19,.215],[.172,.215],[.165,.2],[.18,.13],[.001,.12]].map(([e,t])=>new R(e,t)),32),yA,Y(0,.02,0),[.5,.5,1,.6]),v9(t,[0,1,2,3,4,5,6].map(e=>{let t=e/6*Math.PI;return[Math.cos(t)*.19,.22+Math.sin(t)*.05,-Math.sin(t)*.17,.007]}),yA,[.3,.5,1,.3],8,3),t.add(new hc(1,28,10),[.05,.036,.024],Y(0,0,0,0,0,0,[.6,.05,.5]),[.5,2,1,1]),t.add(new cc(.13,.012,.075),[.55,.47,.32],Y(.07,.19,.06,.25,.5,.12),[.1,.5,1,.5]);let n=new m9;n.add(new hc(.16,32,12),Ck,Y(0,.13,0,0,0,0,[1,.3,1]),[.5,1.5,1,1.6]);let r=fg(40);for(let e=0;e<40;e++){let t=e*2.4,i=.14*Math.sqrt(r()),a=.006+.01*r();n.add(new fc(a,0),Ck,Y(Math.cos(t)*i,.135+.045*Math.sqrt(Math.max(0,1-(i/.16)**2)),Math.sin(t)*i),[.1,1,1])}return e.add(t.mesh({gloss:1.5}),n.mesh({gloss:7})),e}();t.add(function(e){let t=new m9,{x:n,z:r}=yb,i=e.height(n,r);t.add(new uc(.24,.31,.72,18),gA,Y(n,i+.26-.1,r),[.8,.3,1,.8]),t.add(new uc(.225,.225,.012,18),_A,Y(n,i+.52+.004,r),[.4,.4,1,.5]);let a=i+.52+.01;return t.add(new cc(.2,.13,.14),[.27,.045,.028],Y(n,a+.065,r,0,.5),[.4,.8,1,.8]),t.add(new cc(.21,.022,.15),[.3,.2,.08],Y(n,a+.137,r,0,.5),[.3,.8,1,.8]),t.add(new cc(.11,.06,.143),[.42,.3,.12],Y(n,a+.065,r,0,.5),[.3,.8,1,.8]),t.mesh({gloss:2})}(e),function(e){let t=new m9,n=fg(1926),{x:r,z:i}=bb,a=e.height(r,i),o=[.58,.22,1,.5],s=e=>.045*e+.004*e*e;v9(t,[-.4,.3,1.2,3,5,7,8.5].map(e=>[r+s(Math.max(0,e)),a+e,i,.46-.036*e-(e<1?0:.05)]),gA,o,16,4);for(let e=0;e<15;e++){let c=2.6+e*.39,l=e*2.4+n(),u=(.5+1.3*n())*(1.25-c/12),d=[r+s(c),a+c,i],f=[d[0]+Math.cos(l)*u,d[1]+(.25-.4*n())*u,d[2]+Math.sin(l)*u];t.rod(d,f,.05,.012,gA,o)}let c=i-.375;t.add(new cc(.3,.62,.05),_A,Y(r+s(1.5),a+1.5,c,.03),[.6,.35,1,.6]);let l=(e,n,i,o)=>t.rod([r+s(1.5)+e,a+1.5+n,c-.028],[r+s(1.5)+i,a+1.5+o,c-.028],.013,.013,vA,[0,1,1]);l(0,.02,0,.25),l(-.08,.16,.08,.16);for(let e=0;e<4;e++)l(-.09+e*.06,-.24,-.09+e*.06,-.08);return t.mesh()}(e),i,...r);let a=Sk();a.position.set(yb.x,e.height(yb.x,yb.z)+.52+.16,yb.z),t.add(a);let o=null,s=(t,i)=>{let{x:a,y:o,z:s}=n[t],c=G(0,1,i),l=a+.95*c,u=o+(e.height(l,s)-o)*c;r[t].position.set(l,u+.05+.22*Math.sin(Math.PI*c)+.02*c,s),r[t].rotation.z=-.5*Math.sin(Math.PI*c)-.05*c},c=()=>n.forEach((e,t)=>s(t,+(t===o)));return c(),Object.assign(t,{show({isRead:e,moved:t,hasGold:r}){if(a.visible=!e,o=t,c(),i.visible=r,t!==null){let{x:e,y:r,z:a}=n[t];i.position.set(e,r,a)}},lift(e,t){e===null?c():s(e,t)}})}(t),footing:{floorAt:a.floorAt,keep:(e,t)=>o.keep(e,a.keep(e,g.keep(e,t)))},floorAt:(e,n)=>a.floorAt(e,n)??t.height(e,n),seenFromAbove:ej(t,a),eagleCircles:[rj(TA,74,22,22),rj(t_,74,t.height(t_.x,t_.z)+15,26)],landmarks:{ovaa:nj(t,m,1.6,h),chum:nj(t,o.tents[0].x-.7,1.9,o.tents[0].z+1.5)}};return b.scene.add(b.land,b.water,b.underwater,b.forest,b.shore,b.sky,b.rain,b.boat,b.beaver,b.storedBranch,b.seenFromAbove,b.eagle,b.shoal,...b.hawkers,b.damselfly,b.splash,b.tackle,xC(i),SC(t,r),rD(t,a),CS(t,{x:m,z:h}),s,b.tea,...b.reindeer,b.saltBag,b.relic,b.hoard),b}(bK.renderer,r,vc)}function oq(e){rW.showMoney(e),wK?.showWords()}function sq(e){return!wU.isSaying&&(wU.say(e),!0)}function cq(e){requestAnimationFrame(cq);let t=e-rq;if(rq=e,Tq.isOpen&&t>0){Tq.frame(Math.min(t/1e3,.1));return}if($.isTravelling||wK.isOpen||document.hidden||t<=0)return;let n=Math.min(t/1e3,.1)*$.pace;$.update(n,oJ.wish),rW.update($),rJ.update($),EK.update(n,$),Eq.update(n,SK.haste>.5),dq(SK.glass?vK.glass:vK.eye),uq(n),TK.update(n,$,bK.camera);let r=nq.frame(t);r&&(rW.showSpeed(r.fps,nq.scale),r.rescaled&&(bK.scale=nq.scale,bK.resize()))}function lq(e,t){let{isInEyes:n,clock:r}=$;bK.follow(SK,{clock:r,dt:e,calm:ts,isInEyes:n,isPerforming:CK?.isPerforming,forPhoto:t}),$.place(e,t),t?CK?.hide():CK?.place(e,$,bK.follower.shown)}function uq(e){lq(e,!1),bK.draw()}function dq(e){let{forest:t,shore:n}=xK,r=SK.glass??SK,{x:i,z:a}=r;return t.update({x:i,z:a},performance.now()+e)+n.update(r,performance.now()+e)}async function fq(e){let t=1;for(let n=dq(40);n>0;n=dq(40))t=Math.max(t,n),e?.(1-n/t),await yK()}async function pq(e){$&&!$.isTravelling&&($.dropEverything(),await vq(async()=>{wK.close(),await _q(mq(e)),SK.startAt(e),Eq.show(e)}))}var mq=e=>eq??e.hour;async function hq(e){eq=e,e!==tq.hour&&await vq(async()=>{wK.isBeginning||wK.close(),await _q(e)})}function gq(e){$.turnTo(e),_K.show(e)}async function _q(e){if(e!==tq.hour){try{await tq.turnTo(e,xK.lake)}catch(e){console.warn(e),wU.say(X.loading.noSky);return}xK.forest.replant(),xK.shore.replant(),gq(e)}}async function vq(e){$.isTravelling||($.isTravelling=!0,Z(`fade`).classList.add(`on`),TK.leave(),await yK(ts?0:260),await e(),CK?.arrive(),bK.follower.isCut=!0,TK.arrive(tq.hour),$.lookAround(),rW.update($),rJ.update($),EK.update(1,$),await fq(),wK.isOpen&&uq(0),$.isTravelling=!1,rq=performance.now(),Z(`fade`).classList.remove(`on`))}function yq(){$?.isFree&&!wK.isOpen&&(oJ.letGo(),TK.leave(),wK.open())}function bq(){wK.close(),rq=performance.now()}function xq(){if(!CK||$.note||Tq.isOpen)return;let e=!wK.isOpen;yq(),wK.isOpen&&Tq.open(e?bq:Sq)}function Sq(){bK.follower.isCut=!0,uq(0)}var Cq=()=>!!$&&!wK.isOpen,wq=e=>(...t)=>{Cq()&&e(...t)},Tq=new dK;Z(`heroOpen`).onclick=xq;var Eq=new cW;(function(e){addEventListener(`hashchange`,()=>{let t=aW();t&&e(t)})})(pq),new aG(()=>{SK?.place&&(Eq.showWords(),wK.showWords(),_K.show(tq.hour))});var eJ=new gK({id:`sound`,key:`azas-sound`,onChange:e=>TK?.speakers.turn(e)}),tJ=e=>document.body.classList.toggle(`mini`,e),nJ=new gK({id:`mini`,key:`azas-minimap`,onChange:tJ});tJ(nJ.isOn);var rJ=new hK({onTake:e=>$?.take(e),onGesture:e=>$?.gesticulate(e)}),iJ=wq((e,t)=>SK.turnHead(e,t)),aJ=wq(e=>SK.glass?$.zoom(e):bK.follower.zoom(e)),oJ=new EW({isPlaying:Cq,hasGlass:()=>!!SK?.glass,turnHead:(e,t)=>Tq.isOpen?Tq.rotate(e,t):iJ(e,t),zoom:e=>Tq.isOpen?Tq.zoom(e):aJ(e),press:wq(()=>$.press()),release:()=>$?.release(),takePhoto:wq(()=>$.takePhoto()),pickFlower:wq(()=>$.pickFlower()),switchBoat:wq(function(){$.isTravelling||$.isStill&&!$.tea.isSeated||($.dropEverything(),SK.switchBoat()||wU.say(SK.aboard?X.boat.shoreIsFar:SK.isSwimming?SK.boat?oA(X.boat.boatIsFar,{metres:Math.round(SK.distanceToBoat)}):X.boat.noBoat:X.boat.waterIsFar))}),jumpIn:wq(()=>$.jumpIn()),leap:wq(()=>$.leap()),hurry:wq(()=>$.hurry()),goDown:wq(()=>$.goDown()),take:wq(e=>$.take(e)),gesticulate:wq(e=>$.gesticulate(Object.keys(S_)[e])),openBook:()=>Tq.isOpen||$?.openBook(),openHours:()=>Tq.isOpen||$?.openHours(),switchSound:()=>eJ.press(),switchMinimap:()=>nJ.press(),switchPause:function(){Tq.isOpen?Tq.close():wK?.isOpen&&!$.note?wK.resume():yq()},openHero:xq,escape:function(){Tq.isOpen?Tq.close():wK?.isOpen&&!$.note?wK.resume():$&&!$.escape()&&yq()},startAgain:()=>$?.startAgain()});for(let e of[`pointerdown`,`pointerup`,`touchend`,`click`,`keydown`])addEventListener(e,()=>TK?.speakers.wake(),{capture:!0,passive:!0});document.addEventListener(`visibilitychange`,()=>TK?.speakers.pageHidden(document.hidden)),addEventListener(`resize`,()=>{bK?.world&&(bK.resize(),Tq.isOpen?Tq.studio.drawBackdrop():wK.isOpen&&uq(0))}),window.claude?.hot?.snapshot?.(()=>({place:SK?.place?.id,hour:eq})),async function(){bK=new ab(Z(`view`),vc);let e=window.claude?.hot?.data??{},t=aW()||w_(e.place)||C_[0];eq=e.hour??null,await aq(mq(t)),SK=new yM(xK.lake,xK.footing),TK=new vU({world:xK,isOn:eJ.isOn,isRich:!sr,tell:sq}),$=new uz({world:xK,camera:bK.camera,eyes:bK.eyes,player:SK,book:new CM(eG()),ui:{...wU,showMoney:oq,hear:(e,t)=>TK.hear(e,t)},photograph:(e,t)=>bK.photograph(e,t,e=>lq(0,e)),restart:()=>pq(SK.place),behindCurtain:vq,chooseHour:hq,calm:ts,touch:sr}),xU.step(X.loading.forest,.8),await yK(),wK=new hW({lake:xK.lake,game:$,player:SK,onResume:bq,onGo:e=>function(e,t){aW()===e?t(e):location.hash=e.id}(e,pq)}),EK=new pG(xK.lake),SK.startAt(t),Eq.show(t),gq(tq.hour),TK.arrive(tq.hour),bK.show(xK),await fq(e=>xU.step(X.loading.forest,.8+.2*e)),uq(0),$.isTravelling=!1;let n=aW();n&&n!==SK.place&&await pq(n),e.place||wK.open({isBeginning:!0}),xU.done(),rq=performance.now(),requestAnimationFrame(cq),await iq()}().catch(e=>{console.error(e),xU.fail(e)}),window.azas={get stage(){return bK},get world(){return xK},get player(){return SK},get game(){return $},get hero(){return CK},get sound(){return TK},get pausePage(){return wK},heroPage:Tq,get minimap(){return EK},hud:rW,moveButtons:rJ,placeById:w_,goTo:pq,goOn:bq,chooseHour:hq,plant:dq,drawFrame:uq,step(e,t){$.update(e,t),lq(e,!1)}};