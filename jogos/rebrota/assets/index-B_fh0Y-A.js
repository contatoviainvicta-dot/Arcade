(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ir=1e3,To=1001,vl=1002,mu=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,te=1033,ne=33776,A=33777,j=33778,re=33779,ie=35840,ae=35841,M=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2300,lt=2301,ut=2302,dt=2303,N=2400,ft=2401,pt=2402,mt=3200,ht=`srgb`,P=`srgb-linear`,gt=`linear`,F=`srgb`,_t=7680,vt=35044,yt=35048,bt=2e3;function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var St={};function Ct(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tt(...e){let t=e.join(` `);t in St||(St[t]=!0,I(...e))}var Et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},en=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nn=Math.PI/180,rn=180/Math.PI;function an(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tn[e&255]+tn[e>>8&255]+tn[e>>16&255]+tn[e>>24&255]+`-`+tn[t&255]+tn[t>>8&255]+`-`+tn[t>>16&15|64]+tn[t>>24&255]+`-`+tn[n&63|128]+tn[n>>8&255]+`-`+tn[n>>16&255]+tn[n>>24&255]+tn[r&255]+tn[r>>8&255]+tn[r>>16&255]+tn[r>>24&255]).toLowerCase()}function on(e,t,n){return Math.max(t,Math.min(n,e))}function sn(e,t,n){return(1-n)*e+n*t}function cn(e){return 2**Math.floor(Math.log2(e))}function ln(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=on(this.x,e.x,t.x),this.y=on(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=on(this.x,e,t),this.y=on(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(on(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(on(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=on(this.x,e.x,t.x),this.y=on(this.y,e.y,t.y),this.z=on(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=on(this.x,e,t),this.y=on(this.y,e,t),this.z=on(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(on(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dn.copy(this).projectOnVector(e),this.sub(dn)}reflect(e){return this.sub(dn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dn=new z,fn=new un,B=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(pn.makeScale(e,t)),this}rotate(e){return Tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(pn.makeRotation(-e)),this}translate(e,t){return Tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(pn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pn=new B,mn=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hn=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),gn=function(){let e={enabled:!0,workingColorSpace:P,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=_n(e.r),e.g=_n(e.g),e.b=_n(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=vn(e.r),e.g=vn(e.g),e.b=vn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[P]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:mn,fromXYZ:hn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:F,toXYZ:mn,fromXYZ:hn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function _n(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function vn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var yn,bn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yn===void 0&&(yn=xt(`canvas`)),yn.width=e.width,yn.height=e.height;let t=yn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=yn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=_n(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(_n(t[e]/255)*255):t[e]=_n(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},xn=0,Sn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xn++}),this.uuid=an(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Cn(r[t].image)):e.push(Cn(r[t]))}else e=Cn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Cn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?bn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var wn=0,Tn=new z,En=class e extends en{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=To,i=To,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=an(),this.name=``,this.source=new Sn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tn).x}get height(){return this.source.getSize(Tn).y}get depth(){return this.source.getSize(Tn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ir:e.x-=Math.floor(e.x);break;case To:e.x=e.x<0?0:1;break;case vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ir:e.y-=Math.floor(e.y);break;case To:e.y=e.y<0?0:1;break;case vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null,En.DEFAULT_MAPPING=300,En.DEFAULT_ANISOTROPY=1;var er=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=on(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=on(this.x,e.x,t.x),this.y=on(this.y,e.y,t.y),this.z=on(this.z,e.z,t.z),this.w=on(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=on(this.x,e,t),this.y=on(this.y,e,t),this.z=on(this.z,e,t),this.w=on(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(on(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tr=class extends en{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new er(0,0,e,t),this.scissorTest=!1,this.viewport=new er(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new En({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Sn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},nr=class extends tr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rr=class extends En{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mu,this.minFilter=mu,this.wrapR=To,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends En{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mu,this.minFilter=mu,this.wrapR=To,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ar=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/or.setFromMatrixColumn(e,0).length(),i=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cr,e,lr)}lookAt(e,t,n){let r=this.elements;return fr.subVectors(e,t),fr.lengthSq()===0&&(fr.z=1),fr.normalize(),ur.crossVectors(n,fr),ur.lengthSq()===0&&(Math.abs(n.z)===1?fr.x+=1e-4:fr.z+=1e-4,fr.normalize(),ur.crossVectors(n,fr)),ur.normalize(),dr.crossVectors(fr,ur),r[0]=ur.x,r[4]=dr.x,r[8]=fr.x,r[1]=ur.y,r[5]=dr.y,r[9]=fr.y,r[2]=ur.z,r[6]=dr.z,r[10]=fr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*re,i[12]=a*w+o*O+s*ne+c*ie,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*re,i[13]=l*w+u*O+d*ne+f*ie,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*re,i[14]=p*w+m*O+h*ne+g*ie,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*re,i[15]=_*w+v*O+y*ne+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=or.set(r[0],r[1],r[2]).length(),o=or.set(r[4],r[5],r[6]).length(),s=or.set(r[8],r[9],r[10]).length();i<0&&(a=-a),sr.copy(this);let c=1/a,l=1/o,u=1/s;return sr.elements[0]*=c,sr.elements[1]*=c,sr.elements[2]*=c,sr.elements[4]*=l,sr.elements[5]*=l,sr.elements[6]*=l,sr.elements[8]*=u,sr.elements[9]*=u,sr.elements[10]*=u,t.setFromRotationMatrix(sr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new z,sr=new ar,cr=new z(0,0,0),lr=new z(1,1,1),ur=new z,dr=new z,fr=new z,pr=new ar,mr=new un,hr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-on(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(on(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-on(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(on(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mr.setFromEuler(this),this.setFromQuaternion(mr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hr.DEFAULT_ORDER=`XYZ`;var gr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_r=0,vr=new z,yr=new un,br=new ar,xr=new z,Sr=new z,Cr=new z,wr=new un,Tr=new z(1,0,0),Er=new z(0,1,0),ei=new z(0,0,1),ti={type:`added`},ni={type:`removed`},ri={type:`childadded`,child:null},ii={type:`childremoved`,child:null},ai=!0,oi=!0,si=class e extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_r++}),this.uuid=an(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new hr,r=new un,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ar},normalMatrix:{value:new B}}),this.matrix=new ar,this.matrixWorld=new ar,this.matrixAutoUpdate=ai,this.matrixWorldAutoUpdate=oi,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Tr,e)}rotateY(e){return this.rotateOnAxis(Er,e)}rotateZ(e){return this.rotateOnAxis(ei,e)}translateOnAxis(e,t){return vr.copy(e).applyQuaternion(this.quaternion),this.position.add(vr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tr,e)}translateY(e){return this.translateOnAxis(Er,e)}translateZ(e){return this.translateOnAxis(ei,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xr.copy(e):xr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(Sr,xr,this.up):br.lookAt(xr,Sr,this.up),this.quaternion.setFromRotationMatrix(br),r&&(br.extractRotation(r.matrixWorld),yr.setFromRotationMatrix(br),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?L(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),br.multiply(e.parent.matrixWorld)),e.applyMatrix4(br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Cr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,wr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ai}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ai=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oi=e}};si.DEFAULT_UP=new z(0,1,0);var ci=class extends si{constructor(){super(),this.isGroup=!0,this.type=`Group`}},li={type:`move`},ui=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(li)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},di={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},fi={h:0,s:0,l:0},pi={h:0,s:0,l:0};function mi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gn.workingColorSpace){return this.r=e,this.g=t,this.b=n,gn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=on(t,0,1),n=on(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=mi(i,r,e+1/3),this.g=mi(i,r,e),this.b=mi(i,r,e-1/3)}return gn.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=di[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}copyLinearToSRGB(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return gn.workingToColorSpace(hi.copy(this),e),Math.round(on(hi.r*255,0,255))*65536+Math.round(on(hi.g*255,0,255))*256+Math.round(on(hi.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gn.workingColorSpace){gn.workingToColorSpace(hi.copy(this),t);let n=hi.r,r=hi.g,i=hi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=gn.workingColorSpace){return gn.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=ht){gn.workingToColorSpace(hi.copy(this),e);let t=hi.r,n=hi.g,r=hi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(pi),fi.s===0&&(fi.h=pi.h),pi.s===0&&(pi.h=fi.h);let n=sn(fi.h,pi.h,t),r=sn(fi.s,pi.s,t),i=sn(fi.l,pi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new V;V.NAMES=di;var gi=class extends si{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hr,this.environmentIntensity=1,this.environmentRotation=new hr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new z,vi=new z,yi=new z,bi=new z,xi=new z,Si=new z,Ci=new z,wi=new z,Ti=new z,Ei=new z,ea=new er,ta=new er,na=new er,ra=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_i.subVectors(e,t),r.cross(_i);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_i.subVectors(r,t),vi.subVectors(n,t),yi.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(vi),s=_i.dot(yi),c=vi.dot(vi),l=vi.dot(yi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bi)!==null&&bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bi.x),s.addScaledVector(a,bi.y),s.addScaledVector(o,bi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ea.setScalar(0),ta.setScalar(0),na.setScalar(0),ea.fromBufferAttribute(e,t),ta.fromBufferAttribute(e,n),na.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ea,i.x),a.addScaledVector(ta,i.y),a.addScaledVector(na,i.z),a}static isFrontFacing(e,t,n,r){return _i.subVectors(n,t),vi.subVectors(e,t),_i.cross(vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),_i.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xi.subVectors(r,n),Si.subVectors(i,n),wi.subVectors(e,n);let s=xi.dot(wi),c=Si.dot(wi);if(s<=0&&c<=0)return t.copy(n);Ti.subVectors(e,r);let l=xi.dot(Ti),u=Si.dot(Ti);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xi,a);Ei.subVectors(e,i);let f=xi.dot(Ei),p=Si.dot(Ei);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Si,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ci.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ci,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xi,a).addScaledVector(Si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ia=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,oa):oa.fromBufferAttribute(r,t),oa.applyMatrix4(e.matrixWorld),this.expandByPoint(oa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,oa),oa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ma),ha.subVectors(this.max,ma),ca.subVectors(e.a,ma),la.subVectors(e.b,ma),ua.subVectors(e.c,ma),!ya(va,ca,la,ua,ha)))return!1;da.subVectors(la,ca),fa.subVectors(ua,la),pa.subVectors(ca,ua);let t=[0,-da.z,da.y,0,-fa.z,fa.y,0,-pa.z,pa.y,da.z,0,-da.x,fa.z,0,-fa.x,pa.z,0,-pa.x,-da.y,da.x,0,-fa.y,fa.x,0,-pa.y,pa.x,0];return ya(t,ca,la,ua,ha)?(ga.crossVectors(da,fa),t=[ga.x,ga.y,ga.z],ya(t,ca,la,ua,ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(aa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},aa=[new z,new z,new z,new z,new z,new z,new z,new z],oa=new z,sa=new ia,ca=new z,la=new z,ua=new z,da=new z,fa=new z,pa=new z,ma=new z,ha=new z,ga=new z,_a=new z,va=[1,0,0,0,1,0,0,0,1];function ya(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_a.fromArray(e,a);let o=i.x*Math.abs(_a.x)+i.y*Math.abs(_a.y)+i.z*Math.abs(_a.z),s=t.dot(_a),c=n.dot(_a),l=r.dot(_a);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ba=new z,xa=new R,Sa=0,Ca=class extends en{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=vt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:ln(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix4(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyNormalMatrix(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.transformDirection(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},wa=class extends Ca{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ta=class extends Ca{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ea=class extends Ca{constructor(e,t,n){super(new Float32Array(e),t,n)}},eo=new ia,to=new z,no=new z,ro=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?eo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(to,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(no.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(no)),this.expandByPoint(to.copy(e.center).sub(no)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},io=0,ao=new ar,oo=new si,so=new z,co=new ia,lo=new ia,uo=new z,fo=new z,po=new z,mo=class e extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:io++}),this.uuid=an(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ta:wa)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ao.makeRotationFromQuaternion(e),this.applyMatrix4(ao),this}rotateX(e){return ao.makeRotationX(e),this.applyMatrix4(ao),this}rotateY(e){return ao.makeRotationY(e),this.applyMatrix4(ao),this}rotateZ(e){return ao.makeRotationZ(e),this.applyMatrix4(ao),this}translate(e,t,n){return ao.makeTranslation(e,t,n),this.applyMatrix4(ao),this}scale(e,t,n){return ao.makeScale(e,t,n),this.applyMatrix4(ao),this}lookAt(e){return oo.lookAt(e),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ea(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ia);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];co.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,co.min),po.addVectors(this.boundingBox.max,co.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(co.min),this.boundingBox.expandByPoint(co.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(co.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(co.min,lo.min),po.addVectors(co.max,lo.max),co.expandByPoint(fo),co.expandByPoint(po)):(co.expandByPoint(lo.min),co.expandByPoint(lo.max))}co.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)uo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(uo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)uo.fromBufferAttribute(a,t),o&&(so.fromBufferAttribute(e,t),uo.add(so)),r=Math.max(r,n.distanceToSquared(uo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ca(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ca(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)uo.fromBufferAttribute(e,t),uo.normalize(),e.setXYZ(t,uo.x,uo.y,uo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ca(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ho=new z,go=new z,_o=new B,vo=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ho.subVectors(n,t).cross(go.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ho),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_o.getNormalMatrix(e),r=this.coplanarPoint(ho).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yo=0,bo=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=an(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_t,this.stencilZFail=_t,this.stencilZPass=_t,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new vo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},xo=new z,So=new z,Co=new z,wo=new z,t=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xo.copy(this.origin).addScaledVector(this.direction,t),xo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){So.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),wo.copy(this.origin).sub(So);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Co),o=wo.dot(this.direction),s=-wo.dot(Co),c=wo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(So).addScaledVector(Co,d),f}intersectSphere(e,t){if(e.radius<0)return null;xo.subVectors(e.center,this.origin);let n=xo.dot(this.direction),r=xo.dot(xo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,A;if(y>=b&&y>=x?(w=s,D=u,k=p,A=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,A=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,A=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let j=S/w,re=C/w,ie=1/w,ae=T-j*D,M=E-re*D,oe=O-j*k,se=ee-re*k,ce=te-j*A,le=ne-re*A,ue=ce*se-le*oe,de=ae*le-M*ce,fe=oe*M-se*ae;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=ie*(ue*D+de*k+fe*A);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Eo=class extends bo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},es=new ar,ts=new t,ns=new ro,rs=new z,is=new z,as=new z,os=new z,ss=new z,cs=new z,ls=new z,us=new R,ds=new R,fs=new R,ps=new er,ms=new er,hs=new z,gs=new z,_s=class extends si{constructor(e=new mo,t=new Eo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ms.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ps.fromBufferAttribute(a[e],t),o?ms.addScaledVector(ps,r):ms.addScaledVector(ps.sub(n),r))}n.add(ms)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ns.copy(n.boundingSphere),ns.applyMatrix4(i),ts.copy(e.ray).recast(e.near),ns.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ns,rs)===null||ts.origin.distanceToSquared(rs)>(e.far-e.near)**2)||(es.copy(i).invert(),ts.copy(e.ray).applyMatrix4(es),(n.boundingBox===null||ts.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=vs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=vs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=vs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=vs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function vs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,is),e.getVertexAttribute(`position`,c,as),e.getVertexAttribute(`position`,l,os);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;gs.copy(s),gs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(gs);return c<n.near||c>n.far?null:{distance:c,point:gs.clone(),object:e}}(e,t,n,r,is,as,os,hs);if(u){let t=new z;ra.getBarycoord(hs,is,as,os,t),i&&(e.getVertexAttribute(`uv`,s,us),e.getVertexAttribute(`uv`,c,ds),e.getVertexAttribute(`uv`,l,fs),u.uv=new R().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,us),e.getVertexAttribute(`uv1`,c,ds),e.getVertexAttribute(`uv1`,l,fs),u.uv1=new R().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ss),e.getVertexAttribute(`normal`,c,cs),e.getVertexAttribute(`normal`,l,ls),u.normal=new z().addScaledVector(ss,t.x).addScaledVector(cs,t.y).addScaledVector(ls,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new z,materialIndex:0};ra.getNormal(is,as,os,n.normal),u.face=n,u.barycoord=t}return u}var ys=class extends En{constructor(e=null,t=1,n=1,r,i,a,o,s,c=mu,l=mu,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bs=class extends Ca{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new ar,Ss=new ar,Cs=[],ws=new ia,Ts=new ar,Es=new _s,ec=new ro,tc=class extends _s{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ts)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ia),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),ws.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(ws)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ro),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),ec.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(ec)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ec.copy(this.boundingSphere),ec.applyMatrix4(n),e.ray.intersectsSphere(ec)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,xs),Ss.multiplyMatrices(n,xs),Es.matrixWorld=Ss,Es.raycast(e,Cs);for(let e=0,n=Cs.length;e<n;e++){let n=Cs[e];n.instanceId=i,n.object=this,t.push(n)}Cs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ys(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nc=new ro,rc=new R(.5,.5),ic=new z,ac=class{constructor(e=new vo,t=new vo,n=new vo,r=new vo,i=new vo,a=new vo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nc)}intersectsSprite(e){return nc.center.set(0,0,0),nc.radius=.7071067811865476+rc.distanceTo(e.center),nc.applyMatrix4(e.matrixWorld),this.intersectsSphere(nc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ic.x=r.normal.x>0?e.max.x:e.min.x,ic.y=r.normal.y>0?e.max.y:e.min.y,ic.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ic)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oc=new ar,sc=class e{constructor(){this.coordinateSystem=bt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];oc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ac),n[e].setFromProjectionMatrix(oc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ac),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},cc=class extends En{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lc=class extends En{constructor(e,t,n=m,r,i,a,o=mu,s=mu,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},uc=class extends lc{constructor(e,t=m,n=301,r,i,a=mu,o=mu,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dc=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fc=class e extends mo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ea(c,3)),this.setAttribute(`normal`,new Ea(l,3)),this.setAttribute(`uv`,new Ea(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function pc(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=mc(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=mc(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Tc(o))}i.sort(xc);for(let e=0;e<i.length;e++)n=Sc(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return gc(a,o,n,s,c,l,0),o}function mc(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ll(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ll(i/r|0,e[i],e[i+1],a);return a&&rl(a,a.next)&&(ul(a),a=a.next),a}function hc(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(rl(n,n.next)||nl(n.prev,n,n.next)===0)){if(ul(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function gc(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=wc(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?vc(e,r,i,a):_c(e))t.push(c.i,e.i,l.i),ul(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=yc(hc(e),t),gc(e,t,n,r,i,a,2)):o===2&&bc(e,t,n,r,i,a):gc(hc(e),t,n,r,i,a,1);break}}}function _c(e){let t=e.prev,n=e.next;if(nl(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&el(r,o,i,s,a,c,p.x,p.y)&&nl(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function vc(e,t,n,r){let i=e.prev,a=e.next;if(nl(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=wc(f,p,t,n,r),_=wc(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&el(o,l,s,u,c,d,v.x,v.y)&&nl(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&el(o,l,s,u,c,d,y.x,y.y)&&nl(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&el(o,l,s,u,c,d,v.x,v.y)&&nl(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&el(o,l,s,u,c,d,y.x,y.y)&&nl(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function yc(e,t){let n=e;do{let r=n.prev,i=n.next.next;!rl(r,i)&&il(r,n,n.next,i)&&sl(r,i)&&sl(i,r)&&(t.push(r.i,n.i,i.i),ul(n),ul(n.next),n=e=i),n=n.next}while(n!==e);return hc(n)}function bc(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&tl(o,e)){let s=cl(o,e);o=hc(o,o.next),s=hc(s,s.next),gc(o,t,n,r,i,a,0),gc(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function xc(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function Sc(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(rl(e,n))return n;do{if(rl(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ec(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);sl(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Cc(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=cl(n,e);return hc(r,r.next),hc(n,n.next)}function Cc(e,t){return nl(e.prev,e,t.prev)<0&&nl(t.next,e,e.next)<0}function wc(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Tc(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ec(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function el(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ec(e,t,n,r,i,a,o,s)}function tl(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&il(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(sl(e,t)&&sl(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(nl(e.prev,e,t.prev)||nl(e,t.prev,t))||rl(e,t)&&nl(e.prev,e,e.next)>0&&nl(t.prev,t,t.next)>0)}function nl(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function rl(e,t){return e.x===t.x&&e.y===t.y}function il(e,t,n,r){let i=ol(nl(e,t,n)),a=ol(nl(e,t,r)),o=ol(nl(n,r,e)),s=ol(nl(n,r,t));return!!(i!==a&&o!==s||i===0&&al(e,n,t)||a===0&&al(e,r,t)||o===0&&al(n,e,r)||s===0&&al(n,t,r))}function al(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ol(e){return e>0?1:e<0?-1:0}function sl(e,t){return nl(e.prev,e,e.next)<0?nl(e,t,e.next)>=0&&nl(e,e.prev,t)>=0:nl(e,t,e.prev)<0||nl(e,e.next,t)<0}function cl(e,t){let n=dl(e.i,e.x,e.y),r=dl(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ll(e,t,n,r){let i=dl(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ul(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function dl(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var fl=class{static triangulate(e,t,n=2){return pc(e,t,n)}},pl=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ml(e),hl(n,e);let a=e.length;t.forEach(ml);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,hl(n,t[e]);let o=fl.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ml(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function hl(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var gl=class e extends mo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ea(p,3)),this.setAttribute(`normal`,new Ea(m,3)),this.setAttribute(`uv`,new Ea(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function _l(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(yl(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(yl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=_l(e[n]);for(let e in r)t[e]=r[e]}return t}function yl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function bl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:gn.workingColorSpace}var xl={clone:_l,merge:n},Sl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wl=class extends bo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sl,this.fragmentShader=Cl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_l(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new er().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ar().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tl=class extends wl{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},El=class extends bo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eu=class extends bo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function nu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ru=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},iu=class extends ru{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:N,endingEnd:N}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ft:i=e,o=2*t-n;break;case pt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ft:a=e,s=2*n-t;break;case pt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},au=class extends ru{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ou=class extends ru{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},su=class extends ru{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=uu(n,t,g,y,r);i[p]=cu(x,o,_,b,m)}return i}};function cu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function lu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function uu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=cu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=lu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var du=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=tu(t,this.TimeBufferType),this.values=tu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tu(e.times,Array),values:tu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),nu(e.settings)&&(n.settings={inTangents:tu(e.settings.inTangents,Array),outTangents:tu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new au(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new su(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ct:t=this.InterpolantFactoryMethodDiscrete;break;case lt:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case dt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ct;case this.InterpolantFactoryMethodLinear:return lt;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return dt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;nu(this.settings)&&(fu(this.settings.inTangents,e),fu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;nu(this.settings)&&(pu(this.settings.inTangents,e),pu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,nu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function fu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function pu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}du.prototype.ValueTypeName=``,du.prototype.TimeBufferType=Float32Array,du.prototype.ValueBufferType=Float32Array,du.prototype.DefaultInterpolation=lt;var r=class extends du{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=ct,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var hu=class extends du{constructor(e,t,n,r){super(e,t,n,r)}};hu.prototype.ValueTypeName=`color`;var gu=class extends du{constructor(e,t,n,r){super(e,t,n,r)}};gu.prototype.ValueTypeName=`number`;var _u=class extends ru{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)un.slerpFlat(i,0,a,c-o,a,c,s);return i}},vu=class extends du{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new _u(this.times,this.values,this.getValueSize(),e)}};vu.prototype.ValueTypeName=`quaternion`,vu.prototype.InterpolantFactoryMethodSmooth=void 0;var yu=class extends du{constructor(e,t,n){super(e,t,n)}};yu.prototype.ValueTypeName=`string`,yu.prototype.ValueBufferType=Array,yu.prototype.DefaultInterpolation=ct,yu.prototype.InterpolantFactoryMethodLinear=void 0,yu.prototype.InterpolantFactoryMethodSmooth=void 0;var bu=class extends du{constructor(e,t,n,r){super(e,t,n,r)}};bu.prototype.ValueTypeName=`vector`;var xu=new z,Su=new un,Cu=new z,wu=class extends si{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ar,this.projectionMatrix=new ar,this.projectionMatrixInverse=new ar,this.coordinateSystem=bt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xu,Su,Cu),Cu.x===1&&Cu.y===1&&Cu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xu,Su,Cu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(xu,Su,Cu),Cu.x===1&&Cu.y===1&&Cu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xu,Su,Cu.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Tu=new z,Eu=new R,ed=new R,td=class extends wu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rn*2*Math.atan(Math.tan(nn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tu.x,Tu.y).multiplyScalar(-e/Tu.z),Tu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tu.x,Tu.y).multiplyScalar(-e/Tu.z)}getViewSize(e,t){return this.getViewBounds(e,Eu,ed),t.subVectors(ed,Eu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nd=class extends wu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rd=-90,id=1,ad=class extends si{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new td(rd,id,e,t);r.layers=this.layers,this.add(r);let i=new td(rd,id,e,t);i.layers=this.layers,this.add(i);let a=new td(rd,id,e,t);a.layers=this.layers,this.add(a);let o=new td(rd,id,e,t);o.layers=this.layers,this.add(o);let s=new td(rd,id,e,t);s.layers=this.layers,this.add(s);let c=new td(rd,id,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},od=class extends td{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},sd=RegExp(`[\\[\\]\\.:\\/]`,`g`),cd=`[^\\[\\]\\.:\\/]`,ld=`((?:WC+[\\/:])*)`.replace(`WC`,cd),ud=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,cd),dd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,cd),fd=RegExp(`^`+ld+`([^\\[\\]:\\/]+)?`+ud+dd+`$`),pd=[`material`,`materials`,`bones`,`map`],md=[`__proto__`,`constructor`,`prototype`],hd=class{constructor(e,t,n){let r=n||gd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(sd,``)}static parseTrackName(e){let t=fd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(md.includes(r)||md.includes(n.objectIndex)||md.includes(i)||md.includes(a)){L(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){L(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function _d(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case ne:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case M:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}gd.Composite=hd,gd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gd.prototype.GetterByBindingType=[gd.prototype._getValue_direct,gd.prototype._getValue_array,gd.prototype._getValue_arrayElement,gd.prototype._getValue_toArray],gd.prototype.SetterByBindingTypeAndVersioning=[[gd.prototype._setValue_direct,gd.prototype._setValue_direct_setNeedsUpdate,gd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gd.prototype._setValue_array,gd.prototype._setValue_array_setNeedsUpdate,gd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gd.prototype._setValue_arrayElement,gd.prototype._setValue_arrayElement_setNeedsUpdate,gd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gd.prototype._setValue_fromArray,gd.prototype._setValue_fromArray_setNeedsUpdate,gd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function vd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function yd(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var bd={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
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
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
}`},xd=class extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new cc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fc(5,5,5),i=new wl({name:`CubemapFromEquirect`,uniforms:_l(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new _s(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new ad(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Sd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ad(1,10,null),this._boxMesh=new _s(new fc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Td(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cd(e,t,n){return new xd(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:P,depthBuffer:n})}function wd(e,t,n){return new wl({name:e,uniforms:t,vertexShader:bd.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Td(e){return wd(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Ed(e){return wd(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ef=256,tf=256,nf=512,rf=class{constructor(e){this._cubeMapGenerator=new Sd(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(cn(6/i),16),ef),s=Math.min(2*a,tf),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Cd(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=wd(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(cn(n),tf),nf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cd(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},H={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},af={basic:{uniforms:n([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:bd.meshbasic_vert,fragmentShader:bd.meshbasic_frag},lambert:{uniforms:n([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:bd.meshlambert_vert,fragmentShader:bd.meshlambert_frag},phong:{uniforms:n([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bd.meshphong_vert,fragmentShader:bd.meshphong_frag},standard:{uniforms:n([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bd.meshphysical_vert,fragmentShader:bd.meshphysical_frag},toon:{uniforms:n([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new V(0)}}]),vertexShader:bd.meshtoon_vert,fragmentShader:bd.meshtoon_frag},matcap:{uniforms:n([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:bd.meshmatcap_vert,fragmentShader:bd.meshmatcap_frag},points:{uniforms:n([H.points,H.fog]),vertexShader:bd.points_vert,fragmentShader:bd.points_frag},dashed:{uniforms:n([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bd.linedashed_vert,fragmentShader:bd.linedashed_frag},depth:{uniforms:n([H.common,H.displacementmap]),vertexShader:bd.depth_vert,fragmentShader:bd.depth_frag},normal:{uniforms:n([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:bd.meshnormal_vert,fragmentShader:bd.meshnormal_frag},sprite:{uniforms:n([H.sprite,H.fog]),vertexShader:bd.sprite_vert,fragmentShader:bd.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bd.background_vert,fragmentShader:bd.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:bd.backgroundCube_vert,fragmentShader:bd.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bd.cube_vert,fragmentShader:bd.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bd.equirect_vert,fragmentShader:bd.equirect_frag},distance:{uniforms:n([H.common,H.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bd.distance_vert,fragmentShader:bd.distance_frag},shadow:{uniforms:n([H.lights,H.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:bd.shadow_vert,fragmentShader:bd.shadow_frag}};af.physical={uniforms:n([af.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:bd.meshphysical_vert,fragmentShader:bd.meshphysical_frag};var of={r:0,b:0,g:0},sf=new ar,cf=new B;cf.set(-1,0,0,0,1,0,0,0,1);function lf(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new rf(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(of,bl(e)),n.buffers.color.setClear(of.r,of.g,of.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new _s(new fc(1,1,1),new wl({name:`BackgroundCubeMaterial`,uniforms:_l(af.backgroundCube.uniforms),vertexShader:af.backgroundCube.vertexShader,fragmentShader:af.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cf),l.material.toneMapped=gn.getTransfer(i.colorSpace)!==F,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new _s(new gl(2,2),new wl({name:`BackgroundMaterial`,uniforms:_l(af.background.uniforms),vertexShader:af.background.vertexShader,fragmentShader:af.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=gn.getTransfer(i.colorSpace)!==F,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function uf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function df(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ff(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function pf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new vo,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var mf=256,hf=3,gf=20,_f=256,vf=16,yf=3,bf=new z,xf=new V,Sf=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sd(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=bf}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(xf));let h=new ad(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mf,cn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?mf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cd(e,!1,!1),n=Math.log2(e)-hf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cd(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wd(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_f}u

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
	`),this._integrationMaterial=wd(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vf}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/vf);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-yf)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(_f*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wd(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gf}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Cf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Sf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new Sf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new xd(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function wf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Tf(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ta:wa)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Ef(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ep(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function tp(e,t,n){let r=new WeakMap,i=new er;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new rr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new R(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function np(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var rp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ip(e,t,n,r,i,a){let o=new nr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new mo;u.setAttribute(`position`,new Ea([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ea([0,2,0,0,2,0],2));let d=new Tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new _s(u,d),p=new nd(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new nr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new nr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new lc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},gn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=rp[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ap=new En,op=new lc(1,1),sp=new uc(1),cp=new rr,lp=new e,up=new cc,dp=[],fp=[],pp=new Float32Array(16),mp=new Float32Array(9),hp=new Float32Array(4);function gp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=dp[i];if(a===void 0&&(a=new Float32Array(i),dp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _p(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function vp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function yp(e,t){let n=fp[t];n===void 0&&(n=new Int32Array(t),fp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function bp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function xp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_p(n,t))return;e.uniform2fv(this.addr,t),vp(n,t)}}function Sp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_p(n,t))return;e.uniform3fv(this.addr,t),vp(n,t)}}function Cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_p(n,t))return;e.uniform4fv(this.addr,t),vp(n,t)}}function wp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_p(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vp(n,t)}else{if(_p(n,r))return;hp.set(r),e.uniformMatrix2fv(this.addr,!1,hp),vp(n,r)}}function Tp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_p(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vp(n,t)}else{if(_p(n,r))return;mp.set(r),e.uniformMatrix3fv(this.addr,!1,mp),vp(n,r)}}function Ep(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_p(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vp(n,t)}else{if(_p(n,r))return;pp.set(r),e.uniformMatrix4fv(this.addr,!1,pp),vp(n,r)}}function em(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_p(n,t))return;e.uniform2iv(this.addr,t),vp(n,t)}}function nm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_p(n,t))return;e.uniform3iv(this.addr,t),vp(n,t)}}function rm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_p(n,t))return;e.uniform4iv(this.addr,t),vp(n,t)}}function im(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function am(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_p(n,t))return;e.uniform2uiv(this.addr,t),vp(n,t)}}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_p(n,t))return;e.uniform3uiv(this.addr,t),vp(n,t)}}function sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_p(n,t))return;e.uniform4uiv(this.addr,t),vp(n,t)}}function cm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function lm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?cm(op):ap,n.setTexture2D(t||a,i)}function um(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||lp,i)}function dm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?cm(sp):up,n.setTextureCube(t||a,i)}function fm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cp,i)}function pm(e,t){e.uniform1fv(this.addr,t)}function mm(e,t){let n=gp(t,this.size,2);e.uniform2fv(this.addr,n)}function hm(e,t){let n=gp(t,this.size,3);e.uniform3fv(this.addr,n)}function gm(e,t){let n=gp(t,this.size,4);e.uniform4fv(this.addr,n)}function _m(e,t){let n=gp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vm(e,t){let n=gp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ym(e,t){let n=gp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bm(e,t){e.uniform1iv(this.addr,t)}function xm(e,t){e.uniform2iv(this.addr,t)}function Sm(e,t){e.uniform3iv(this.addr,t)}function Cm(e,t){e.uniform4iv(this.addr,t)}function wm(e,t){e.uniform1uiv(this.addr,t)}function Tm(e,t){e.uniform2uiv(this.addr,t)}function Em(e,t){e.uniform3uiv(this.addr,t)}function eh(e,t){e.uniform4uiv(this.addr,t)}function th(e,t,n){let r=this.cache,i=t.length,a=yp(n,i),o;_p(r,a)||(e.uniform1iv(this.addr,a),vp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?cm(op):ap;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function nh(e,t,n){let r=this.cache,i=t.length,a=yp(n,i);_p(r,a)||(e.uniform1iv(this.addr,a),vp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||lp,a[e])}function rh(e,t,n){let r=this.cache,i=t.length,a=yp(n,i),o;_p(r,a)||(e.uniform1iv(this.addr,a),vp(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?cm(sp):up;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ih(e,t,n){let r=this.cache,i=t.length,a=yp(n,i);_p(r,a)||(e.uniform1iv(this.addr,a),vp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cp,a[e])}var ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return bp;case 35664:return xp;case 35665:return Sp;case 35666:return Cp;case 35674:return wp;case 35675:return Tp;case 35676:return Ep;case 5124:case 35670:return em;case 35667:case 35671:return tm;case 35668:case 35672:return nm;case 35669:case 35673:return rm;case 5125:return im;case 36294:return am;case 36295:return om;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return fm}}(t.type)}},oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return pm;case 35664:return mm;case 35665:return hm;case 35666:return gm;case 35674:return _m;case 35675:return vm;case 35676:return ym;case 5124:case 35670:return bm;case 35667:case 35671:return xm;case 35668:case 35672:return Sm;case 35669:case 35673:return Cm;case 5125:return wm;case 36294:return Tm;case 36295:return Em;case 36296:return eh;case 35678:case 36198:case 36298:case 36306:case 35682:return th;case 35679:case 36299:case 36307:return nh;case 35680:case 36300:case 36308:case 36293:return rh;case 36289:case 36303:case 36311:case 36292:return ih}}(t.type)}},sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ch=/(\w+)(\])?(\[|\.)?/g;function lh(e,t){e.seq.push(t),e.map[t.id]=t}function uh(e,t,n){let r=e.name,i=r.length;for(ch.lastIndex=0;;){let a=ch.exec(r),o=ch.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){lh(n,l===void 0?new ah(s,e,t):new oh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new sh(s),lh(n,e)),n=e}}}var dh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);uh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function fh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ph=37297,mh=0,hh=new B;function gh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var _h={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},vh=new z;function yh(e){return e!==``}function bh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sh=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(e){return e.replace(Sh,wh)}function wh(e,t){let n=bd[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ch(n)}var Th=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(e){return e.replace(Th,eg)}function eg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function tg(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ng={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},rg={302:`ENVMAP_MODE_REFRACTION`},ig={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ag(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ng[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:rg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ig[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(yh).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yh).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yh).join(`
`)).length>0&&(g+=`
`)):(h=[tg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yh).join(`
`),g=[tg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:bd.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=_h[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,bd.colorspace_pars_fragment,function(e,t){let n=function(e){gn._getMatrix(hh,gn.workingColorSpace,e);let t=`mat3( ${hh.elements.map(e=>e.toFixed(4))} )`;switch(gn.getTransfer(e)){case gt:return[t,`LinearTransferOETF`];case F:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(gn.getLuminanceCoefficients(vh),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${vh.x.toFixed(4)}, ${vh.y.toFixed(4)}, ${vh.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(yh).join(`
`)),o=Ch(o),o=bh(o,n),o=xh(o,n),s=Ch(s),s=bh(s,n),s=xh(s,n),o=Eh(o),s=Eh(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=fh(i,i.VERTEX_SHADER,v),x=fh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=gh(i,b,`vertex`),n=gh(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new dh(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ph)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mh++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var og=0,sg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cg(e),t.set(e,n)),n}},cg=class{constructor(e){this.id=og++,this.code=e,this.usedTimes=0}};function lg(e,t,n,r,i,a){let o=new gr,s=new sg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=af[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,M=ae&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,dt=i.alphaTest>0,N=!!i.alphaHash,ft=!!i.extensions,pt=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(pt=e.toneMapping);let mt=M?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ht={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:gn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:M,envMapMaxLod:M?mt.length-1:null,envMapSize:M?mt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:N,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||ut),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:pt,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&gn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&gn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ft&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ft&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=af[t];n=xl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ag(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ug(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function dg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function pg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||dg),r.length>1&&r.sort(t||fg),i.length>1&&i.sort(t||fg)}}}function mg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new pg,e.set(t,[i])):n>=r.length?(i=new pg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function hg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new V};break;case`SpotLight`:n={position:new z,direction:new z,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}var gg=0;function _g(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function vg(e){let t=new hg,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new ar,o=new ar;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(_g);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=gg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function yg(e){let t=new vg(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function bg(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new yg(e),t.set(n,[a])):r>=i.length?(a=new yg(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Cg=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],wg=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Tg=new ar,Eg=new z,e_=new z;function t_(e,t,n){let r=new ac,i=new R,a=new R,s=new er,c=new El,l=new eu,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new wl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:xg,fragmentShader:Sg}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new mo;v.setAttribute(`position`,new Ca(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new _s(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){I(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new nr(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new lc(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=mu,f.map.depthTexture.magFilter=mu}else u.isPointLight?(f.map=new xd(i.x),f.map.depthTexture=new uc(i.x,m)):(f.map=new nr(i.x,i.y),f.map.depthTexture=new lc(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=mu,f.map.depthTexture.magFilter=mu);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Eg.setFromMatrixPosition(u.matrixWorld),e.position.copy(Eg),e_.copy(e.position),e_.add(Cg[t]),e.up.copy(wg[t]),e.lookAt(e_),e.updateMatrixWorld(),n.makeTranslation(-Eg.x,-Eg.y,-Eg.z),Tg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(Tg,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new nr(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function n_(e,t){let n=new function(){let t=!1,n=new er,r=null,i=new er(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let A=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new er().fromArray(re),M=new er().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),A!==t&&(e.activeTexture(t),A=t)},bindTexture:function(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+ee-1:A);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},A=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function r_(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new R,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):xt(`canvas`)}function C(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gt:gn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function A(e){re(e.target)}function j(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,A),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ie(t){t.removeEventListener(`dispose`,j),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let M=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=gn.getPrimaries(gn.workingColorSpace),r=i.colorSpace===``?null:gn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Se(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[ir]:e.REPEAT,[To]:e.CLAMP_TO_EDGE,[vl]:e.MIRRORED_REPEAT},le={[mu]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=mu,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:mu),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),te(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=gn.getPrimaries(gn.workingColorSpace),r=i.colorSpace===``?null:gn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=Se(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=_d(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=_d(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Ce(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,be(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);xe(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)xe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(l.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(gn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=M;return e>=l.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,j),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&xe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}y.clear(),g.clear()}}function i_(e,t){return{convert:function(n,r=``){let i,a=gn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var a_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`,s_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new dc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wl({vertexShader:a_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _s(new gl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},c_=class extends en{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new s_,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new R,ee=null,k=null,te=new td;te.viewport=new er;let ne=new td;ne.viewport=new er;let A=[te,ne],j=new od,re=null,ie=null;function ae(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,oe),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new nr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new lc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new nr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=ne.near=te.near=t,j.far=ne.far=te.far=n,(re!==j.near||ie!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,ie=j.far),j.layers.mask=e.layers.mask|6,te.layers.mask=j.layers.mask&-5,ne.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new vd;le.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=A[n];o===void 0&&(o=new td,o.layers.enable(n),o.viewport=new er,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new dc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},l_=new ar,u_=new B;u_.set(-1,0,0,0,1,0,0,0,1);function d_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(u_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,bl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function f_(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var p_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),m_=null,h_=class{constructor(e={}){let{canvas:t=function(){let e=xt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,re=[],ie=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,oe=!1,se=null,ce=null,le=null,ue=null;this._outputColorSpace=ht;let de=0,fe=0,pe=null,me=-1,he=null,ge=new er,_e=new er,ve=null,ye=new V(0),be=0,xe=t.width,Se=t.height,Ce=1,we=null,Te=null,Ee=new er(0,0,xe,Se),et=new er(0,0,xe,Se),tt=!1,nt=new ac,rt=new sc,it=!1,at=!1,ot=new ar,st=new z,ct=new er,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return pe===null?Ce:1}let N=n;function ft(e,n){return t.getContext(e,n)}let pt,mt,P,gt,F,_t,vt,yt,St,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln,R,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,B,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),N===null){let t=`webgl2`;if((N=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,B,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),L(`WebGLRenderer: `+e.message),e}function dn(){pt=new wf(N),pt.init(),ln=new i_(N,pt),mt=new ff(N,pt,e,ln),P=new n_(N,pt),mt.reversedDepthBuffer&&b&&P.buffers.depth.setReversed(!0),ce=N.createFramebuffer(),le=N.createFramebuffer(),ue=N.createFramebuffer(),gt=new ep(N),F=new ug,_t=new r_(N,pt,P,F,mt,ln,gt),vt=new Cf(M),yt=new yd(N),R=new uf(N,yt),St=new Tf(N,yt,gt,R),wt=new np(N,St,yt,R,gt),on=new tp(N,mt,_t),nn=new pf(F),Tt=new lg(M,vt,pt,mt,R,nn),Et=new d_(M,F),en=new mg,tn=new bg(pt),an=new lf(M,vt,P,wt,S,u),rn=new t_(M,wt,mt),un=new f_(N,gt,mt,P),sn=new df(N,pt,gt),cn=new Ef(N,pt,gt),gt.programs=Tt.programs,M.capabilities=mt,M.extensions=pt,M.properties=F,M.renderLists=en,M.shadowMap=rn,M.state=P,M.info=gt}C!==1009&&(ae=new ip(C,t.width,t.height,s,r,i));let fn=new c_(M,N);function B(e){e.preventDefault(),Ct(`WebGLRenderer: Context Lost.`),oe=!0}function pn(){Ct(`WebGLRenderer: Context Restored.`),oe=!1;let e=gt.autoReset,t=rn.enabled,n=rn.autoUpdate,r=rn.needsUpdate,i=rn.type;dn(),gt.autoReset=e,rn.enabled=t,rn.autoUpdate=n,rn.needsUpdate=r,rn.type=i}function mn(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){Tt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Tt.releaseShaderCache(e)})(e),F.remove(e)}(t)}function _n(e,t,n,r){se!==null&&e.isNodeMaterial&&se.setObject(r,e),it===!0&&nn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,rr(e,t,r),e.side=0,e.needsUpdate=!0,rr(e,t,r),e.side=2):rr(e,t,r)}this.xr=fn,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(e){e!==void 0&&e!==Ce&&(Ce=e,this.setSize(xe,Se,!1))},this.getSize=function(e){return e.set(xe,Se)},this.setSize=function(e,n,r=!0){fn.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(xe=e,Se=n,t.width=Math.floor(e*Ce),t.height=Math.floor(n*Ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(xe*Ce,Se*Ce).floor()},this.setDrawingBufferSize=function(e,n,r){xe=e,Se=n,Ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(Ee)},this.setViewport=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),P.viewport(ge.copy(Ee).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(et)},this.setScissor=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),P.scissor(_e.copy(et).multiplyScalar(dt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(e){P.setScissorTest(tt=e)},this.setOpaqueSort=function(e){we=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(an.getClearColor())},this.setClearColor=function(){an.setClearColor(...arguments)},this.getClearAlpha=function(){return an.getClearAlpha()},this.setClearAlpha=function(){an.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(pe!==null){let t=pe.texture.format;e=w.has(t)}if(e){let e=pe.texture.type,t=T.has(e),n=an.getClearColor(),r=an.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferuiv(N.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,N.clearBufferiv(N.COLOR,0,D))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),se=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,B,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),ae!==null&&ae.dispose(),an.dispose(),en.dispose(),tn.dispose(),_t.dispose(),F.dispose(),vt.dispose(),wt.dispose(),St.dispose(),R.dispose(),un.dispose(),Tt.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,yn),fn.removeEventListener(`sessionend`,bn),xn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=lt),_t.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=pe===null?M.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:gn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=vt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(_=M.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=F.get(r),x=j.state.lights;if(it===!0&&(at===!0||e!==he)){let t=e===he&&r.id===me;nn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==nn.numPlanes||b.numIntersection!==nn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===tr(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=rr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):rr(r,t,i),se&&r.isNodeMaterial&&se.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(P.useProgram(w.program)&&(D=E=T=!0),r.id!==me&&(me=r.id,E=!0),T||he!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(N,`projectionMatrix`,e.projectionMatrix),O.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(N,st.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&O.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),he!==e&&(he=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(N,`sunShadowMap`,x.state.sunShadowMap,_t),x.state.directionalShadowMap.length>0&&O.setValue(N,`directionalShadowMap`,x.state.directionalShadowMap,_t),x.state.spotShadowMap.length>0&&O.setValue(N,`spotShadowMap`,x.state.spotShadowMap,_t),x.state.pointShadowMap.length>0&&O.setValue(N,`pointShadowMap`,x.state.pointShadowMap,_t)),i.isSkinnedMesh){O.setOptional(N,i,`bindMatrix`),O.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(N,`boneTexture`,e.boneTexture,_t))}i.isBatchedMesh&&(O.setOptional(N,i,`batchingTexture`),O.setValue(N,`batchingTexture`,i._matricesTexture,_t),O.setOptional(N,i,`batchingIdTexture`),O.setValue(N,`batchingIdTexture`,i._indirectTexture,_t),O.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(N,`batchingColorTexture`,i._colorsTexture,_t));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&on.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(m_===null&&(m_=new ys(p_,16,16,ee,g),m_.name=`DFG_LUT`,m_.minFilter=o,m_.magFilter=o,m_.wrapS=To,m_.wrapT=To,m_.generateMipmaps=!1,m_.needsUpdate=!0),m_)),E){if(O.setValue(N,`toneMappingExposure`,M.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&Et.refreshFogUniforms(k,a),Et.refreshMaterialUniforms(k,r,Ce,Se,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ne,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}dh.upload(N,ir(b),k,_t)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(dh.upload(N,ir(b),k,_t),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(N,`center`,i.center),O.setValue(N,`modelViewMatrix`,i.modelViewMatrix),O.setValue(N,`normalMatrix`,i.normalMatrix),O.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,w),un.bind(n,w)}}return w}(e,t,n,r,i);P.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=St.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;R.setup(i,r,c,n,l);let _,v=sn;if(l!==null&&(_=yt.get(l),(v=cn).setIndex(_)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*dt()),v.setMode(N.LINES)):v.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*dt()),i.isLineSegments?v.setMode(N.LINES):i.isLineLoop?v.setMode(N.LINE_LOOP):v.setMode(N.LINE_STRIP)}else i.isPoints?v.setMode(N.POINTS):i.isSprite&&v.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?yt.get(l).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),se!==null&&se.renderStart(e,t,n),j=tn.get(n),j.init(t),ie.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),se!==null&&se.updateLights(j.state.lightsArray),at=this.localClippingEnabled,(it=nn.init(this.clippingPlanes,at))===!0&&nn.setGlobalState(this.clippingPlanes,t),se!==null&&rn.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),j=ie.pop(),se!==null&&se.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function yn(){xn.stop()}function bn(){xn.start()}let xn=new vd;function Sn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ct.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let i=wt.update(e),a=e.material;a.visible&&A.push(e,i,a,n,ct.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=wt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ct.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ct.copy(e.boundingSphere.center)),ct.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,ct.z,s,t)}}else a.visible&&A.push(e,i,a,n,ct.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Sn(i[e],t,n,r)}function Cn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),it===!0&&nn.setGlobalState(M.clippingPlanes,n),r&&P.viewport(ge.copy(r)),i.length>0&&Tn(i,t,n),a.length>0&&Tn(a,t,n),o.length>0&&Tn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function wn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new nr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,mt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||ge;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),u=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ye),(be=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),ut&&an.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),it===!0&&nn.setGlobalState(M.clippingPlanes,r),Tn(e,n,r),_t.updateMultisampleRenderTarget(a),_t.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,En(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(_t.updateMultisampleRenderTarget(a),_t.updateRenderTargetMipmap(a))}M.setRenderTarget(s,u,d),M.setClearColor(ye,be),p!==void 0&&(r.viewport=p),M.toneMapping=f}function Tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&En(o,t,n,s,l,c)}}function En(e,t,n,r,i,a){se!==null&&i.isNodeMaterial&&se.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function tr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function rr(e,t,n){t.isScene!==!0&&(t=lt);let r=F.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Tt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=vt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return or(e,s),d}else s.uniforms=Tt.getUniforms(e),se!==null&&e.isNodeMaterial&&se.build(e,n,s),e.onBeforeCompile(s,M),d=Tt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nn.uniform),or(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tr(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ir(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=dh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function or(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function sr(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=mt.textureFormatReadable(e.format),t.__typeReadable=mt.textureTypeReadable(e.type)),t}xn.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&xn.setContext(self),this.setAnimationLoop=function(e){vn=e,fn.setAnimationLoop(e),e===null?xn.stop():xn.start()},fn.addEventListener(`sessionstart`,yn),fn.addEventListener(`sessionend`,bn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;se!==null&&se.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=ae!==null&&(pe===null||n)&&ae.begin(M,pe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,pe),j=tn.get(e,ie.length),j.init(t),j.state.textureUnits=_t.getTextureUnits(),ie.push(j),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?rt.setFromArrayCamera(t):nt.setFromProjectionMatrix(ot,bt,t.reversedDepth),at=this.localClippingEnabled,it=nn.init(this.clippingPlanes,at),A=en.get(e,re.length),A.init(),re.push(A),this.info.render.frame++,fn.enabled===!0&&fn.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&Sn(e,t,-1/0,M.sortObjects)}Sn(e,t,0,M.sortObjects),A.finish(),se!==null&&se.updateLights(j.state.lightsArray),M.sortObjects===!0&&A.sort(we,Te),(ut=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&an.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),it===!0&&nn.beginShadows();let i=j.state.shadowsArray;if(rn.render(i,e,t),it===!0&&nn.endShadows(),(r&&ae.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wn(n,r,e,i[t]);ut&&an.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Cn(A,e,n,n.viewport)}}else r.length>0&&wn(n,r,e,t),ut&&an.render(e),Cn(A,e,t)}pe!==null&&fe===0&&(_t.updateMultisampleRenderTarget(pe),_t.updateRenderTargetMipmap(pe)),r&&ae.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),R.resetDefaultState(),me=-1,he=null,ie.pop(),ie.length>0?(j=ie[ie.length-1],_t.setTextureUnits(j.state.textureUnits),it===!0&&nn.setGlobalState(M.clippingPlanes,j.state.camera)):j=null,re.pop(),A=re.length>0?re[re.length-1]:null,se!==null&&se.renderEnd()},this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){pe=e,de=t,fe=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest,P.viewport(ge),P.scissor(_e),P.setScissorTest(ve),me=-1;return}if(o.__webglFramebuffer===void 0)_t.setupRenderTarget(e);else if(o.__hasExternalTextures)_t.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);_t.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&_t.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest}else ge.copy(Ee).multiplyScalar(Ce).round(),_e.copy(et).multiplyScalar(Ce).round(),ve=tt;if(n!==0&&(r=ce),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(ge),P.scissor(_e),P.setScissorTest(ve),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=F.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}me=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=sr(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,ln.convert(c),ln.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=sr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,ln.convert(u),ln.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;_t.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ln.convert(t.format),_=ln.convert(t.type),v;t.isData3DTexture?(_t.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(_t.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(_t.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,le),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,ue);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&_t.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?_t.setTextureCube(e,0):e.isData3DTexture?_t.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?_t.setTexture2DArray(e,0):_t.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){de=0,fe=0,pe=null,P.reset(),R.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gn._getDrawingBufferColorSpace(e),t.unpackColorSpace=gn._getUnpackColorSpace()}},g_=1/60,__=6500,v_=520/.12,y_=520/.06,b_=512/.36**2,x_=b_*.36,S_=b_*1.35,C_=1500,w_=224/(17*g_),T_=.45,E_=-430,e1=Math.sqrt(2*b_*3*64),t1={"#":1,"=":2,"/":3,"\\":4,"^":5,G:6,R:7,T:8,d:9,D:10,m:11,W:12,s:13,"~":14,o:15,w:16,f:20,j:21,t:22},n1={x:[18,0],y:[0,18],v:[16,0]},r1={q:[17,0,0],b:[0,0,2]},i1={P:`podao`,S:`sino`,M:`marco`,B:`braseiro`,I:`inicio`,F:`fim`,c:`monte`,H:`galhada`,C:`catador`,U:`fuligem`,O:`copeiro`,L:`rolha`,Z:`raizcega`,A:`aceiro`,N:`no`,V:`flor`,K:`alavanca`,k:`pavio`,E:`fogueira`,Q:`matriz`,J:`lasca`,X:`cantiga`,Y:`veio`,"*":`dom`},a1=class e{ficha;nivel;estado;cols;lins;w;h;t;coisas=[];moveis=[];mergulha=!1;baixas=[];temPrensa=!1;constructor(e,t=[],n=0,r=0){this.ficha=e,this.nivel=n,this.estado=r;let i=e.mapa;this.lins=i.length,this.cols=i[0].length,this.w=this.cols*64,this.h=this.lins*64,this.t=new Uint8Array(this.cols*this.lins),i.forEach((t,i)=>{if(t.length!==this.cols)throw Error(`${e.id}: linha ${i} tem ${t.length} colunas, esperadas ${this.cols}`);[...t].forEach((t,a)=>{if(t in t1)this.t[i*this.cols+a]=t1[t];else if(t in n1)this.t[i*this.cols+a]=n1[t][n];else if(t in r1)this.t[i*this.cols+a]=r1[t][r];else if(t in i1)this.coisas.push({tipo:i1[t],id:`${e.id}:${a},${i}`,x:(a+.5)*64,y:(i+1)*64,c:a,l:i});else if(t!==`.`)throw Error(`${e.id}: símbolo desconhecido "${t}" em ${a},${i}`)})});for(let{tipo:t,nome:n,c:r,l:i}of e.postos??[])this.coisas.push({tipo:t,id:`${e.id}:${r},${i}`,x:(r+.5)*64,y:(i+1)*64,c:r,l:i,...n?{nome:n}:{}});for(let e of t)this.quebrar(e);this.moveis=(e.moveis??[]).map(e=>({x0:e.x*64,x1:(e.x+e.w)*64,y:(e.y+(n?e.nivel??0:0))*64,f:e,d:0,n:n?(e.nivel??0)*64:0})),this.temPrensa=!!e.prensas}fechadaE=!1;fechadaD=!1;em(e,t){if(this.temPrensa&&this.sobPrensa(e,t,!0))return 19;if(e>=0&&e<this.cols&&t>=0&&t<this.lins)return this.t[t*this.cols+e];for(let n of this.ficha.saidas)if(n.lado===`E`&&e<0&&t>=n.de&&t<=n.ate||n.lado===`D`&&e>=this.cols&&t>=n.de&&t<=n.ate||n.lado===`C`&&t<0&&e>=n.de&&e<=n.ate||n.lado===`B`&&t>=this.lins&&e>=n.de&&e<=n.ate)return 0;return 1}copia(){let t=Object.create(e.prototype);return Object.assign(t,this),t.moveis=this.moveis.map(e=>({...e})),t.baixas=[...this.baixas],t}baixar(e,t){this.baixas[e]=t}sobPrensa(e,t,n=!1){return!!this.ficha.prensas?.some((r,i)=>e>=r.x&&e<r.x+r.w&&t>=r.y0&&t<r.y1&&(!n||this.baixas[i]))}solido(e,t){let n=this.em(e,t);return n===0?!1:n===14||n===15?!this.mergulha:n===1||n===11||n===12||n===13||n===17||n===18||n===19||n===6||n===7||n===8||n===20||n===21||n===22||n===9&&this.fechadaE||n===10&&this.fechadaD}rampa(e,t){let n=this.em(e,t);return n===3||n===4}yRampa(e,t,n){let r=Math.max(0,Math.min(64,n-e*64));return(t+1)*64-(this.em(e,t)===3?r:64-r)}grupo(e,t){let n=this.em(e,t);if(n!==6&&n!==7&&n!==8&&n!==12&&n!==20&&n!==21&&n!==22)return null;let r=new Set,i=[[e,t]],a=[];for(;i.length;){let[e,t]=i.pop(),o=t*this.cols+e;r.has(o)||e<0||t<0||e>=this.cols||t>=this.lins||this.em(e,t)!==n||(r.add(o),a.push([e,t]),i.push([e+1,t],[e-1,t],[e,t+1],[e,t-1]))}return a.sort((e,t)=>e[1]-t[1]||e[0]-t[0]),{id:`${this.ficha.id}:${a[0][0]},${a[0][1]}`,tipo:n,blocos:a}}quebrar(e){let[t,n]=e.split(`:`);if(t!==this.ficha.id||!n)return[];let[r,i]=n.split(`,`).map(Number),a=this.grupo(r,i);if(!a)return[];this.t=this.t.slice();for(let[e,t]of a.blocos)this.t[t*this.cols+e]=0;return a.blocos}queimarPalha(e,t){let n=[];for(let r=t-3;r<=t+3;r++)for(let t=e-3;t<=e+3;t++)this.em(t,r)===13&&n.push([t,r]);n.length&&(this.t=this.t.slice());for(let[e,t]of n)this.t[t*this.cols+e]=0;return n}},o1=class{s;h;moveis=[];constructor(e){this.s=e,this.h=e.h}em(e,t){return this.s.em(e,this.s.lins-1-t)}solido(e,t){let n=this.s.lins-1-t;return this.s.solido(e,n)||this.s.rampa(e,n)}rampa(){return!1}yRampa(){return 0}},s1=.001,c1=8,l1=31,u1=e=>Math.floor(e/64);function d1(e,t,n,r,i){for(let a=u1(n+s1),o=u1(i-s1);a<=o;a++)for(let n=u1(t+s1),i=u1(r-s1);n<=i;n++)if(e.solido(n,a))return!0;return!1}var f1=(e,t,n=t.x,r=t.y)=>!d1(e,n-t.w/2,r-t.h,n+t.w/2,r);function p1(e,t,n){let r=u1(t);for(let i of[u1(n-s1),u1(n-l1),u1(n+1)])if(e.rampa(r,i))return e.yRampa(r,i,t);return null}var m1=(e,t)=>{let n=p1(e,t.x,t.y);return n!==null&&t.y>=n-2};function h1(e,t,n){let r=Math.max(1,Math.ceil(Math.abs(n)/c1)),i=n/r,a=t.w/2;for(let n=0;n<r;n++){let n=t.x+i,r=m1(e,t)||(()=>{let r=p1(e,n,t.y);return t.chao&&r!==null&&r<t.y+2})();if(d1(e,n-a,t.y-t.h,n+a,t.y-(r?l1:0))){let e=i>0?u1(n+a-s1)*64-a:(u1(n-a+s1)+1)*64+a;return(i>0?e>=t.x-s1:e<=t.x+s1)&&(t.x=e),t.vx=0,!0}let o=t.x;t.x=n;let s=p1(e,n,t.y);if(s===null&&r){let r=u1(t.y-s1);e.solido(u1(n),r)&&(s=r*64)}if(s!==null&&t.y>s){if(d1(e,n-a,s-t.h,n+a,s-l1))return t.x=o,t.vx=0,!0;t.y=s}}return!1}function g1(e,t,n,r=!1){let i=Math.max(1,Math.ceil(Math.abs(n)/c1)),a=n/i,o=t.w/2;for(let n=0;n<i;n++){let n=t.y+a;if(a>=0){let i=p1(e,t.x,n);if(i!==null&&n>=i)return t.y=i,t.vy=0,1;let a=u1(n-s1),s=a*64;if(t.y<=s+s1){for(let n=u1(t.x-o+s1),i=u1(t.x+o-s1);n<=i;n++)if(e.solido(n,a)||!r&&e.em(n,a)===2)return t.y=s,t.vy=0,1}for(let i of e.moveis)if(!r&&t.y<=i.y+s1&&n>=i.y&&t.x+o>i.x0&&t.x-o<i.x1)return t.y=i.y,t.vy=0,1;t.y=n}else{if(d1(e,t.x-o,n-t.h,t.x+o,n-t.h+2)){let r=!1;for(let i=1;i<=10&&!r;i++)for(let a of[-i,i])if(!d1(e,t.x+a-o,n-t.h,t.x+a+o,n)){t.x+=a,r=!0;break}if(!r)return t.y=(u1(n-t.h+s1)+1)*64+t.h,t.vy=0,-1}t.y=n}}return 0}var _1=(e,t)=>e.moveis.find(e=>Math.abs(t.y-e.y)<=1.5&&t.x+t.w/2>e.x0&&t.x-t.w/2<e.x1),v1={poda1:{dano:10,de:3,ate:7,encadeia:16,fim:16,x0:-14,x1:104,y0:-104,y1:-4,pausa:3},poda2:{dano:10,de:3,ate:7,encadeia:16,fim:16,x0:-14,x1:104,y0:-104,y1:-4,pausa:3},poda3:{dano:16,de:5,ate:10,encadeia:25,fim:25,x0:-20,x1:122,y0:-116,y1:-2,pausa:5,empurra:!0},alto:{dano:10,de:3,ate:8,encadeia:17,fim:19,x0:-52,x1:60,y0:-184,y1:-70,pausa:3},enganche:{dano:10,de:2,ate:20,encadeia:20,fim:20,x0:-40,x1:40,y0:-24,y1:46,pausa:3},aerea1:{dano:10,de:3,ate:8,encadeia:15,fim:15,x0:-14,x1:104,y0:-108,y1:4,pausa:3},aerea2:{dano:14,de:4,ate:10,encadeia:22,fim:22,x0:-24,x1:112,y0:-120,y1:14,pausa:5},passagem:{dano:14,de:1,ate:11,encadeia:15,fim:15,x0:-70,x1:96,y0:-84,y1:-4,pausa:3},colheita:{dano:32,de:6,ate:17,encadeia:31,fim:31,x0:-136,x1:136,y0:-128,y1:4,pausa:5,empurra:!0,quebraArmadura:!0}};function y1(e,t=1){let n=v1[e];if(t===1)return n;let r=e===`colheita`;return{x0:r?n.x0*t:n.x0,x1:e===`enganche`?n.x1:n.x1*t,y0:e===`alto`||r?n.y0*t:n.y0,y1:e===`enganche`?n.y1*t:n.y1}}var b1=()=>({corrida:1,parada:1,planar:1,vento:1,esquivas:1,esqVel:1,recarga:0,rodopio:!1,impacto:!1,dano:1,alcance:1,ritmo:1,carga:42,colheita:1,enganche:1,prende:11,soltaSo:!1,faisca:!1,gasto:0,ultima:1,brasa:100,brasaGolpe:0,curaCusto:35,curaPassos:54,andaCura:!1,escudo:!1,inv:66,pesado:0,sobra:!1,agua:1,emBrasa:70,forca:1.25,ardor:!1,aparaCura:!1,recuo:1,firme:!1,revela:0,vigia:!1,atrai:1,carocos:1,muda:1,cega:!1,rastro:!1,ima:!1,frutos:!1,flores:!1,flor:!1}),x1=b1(),S1={cabeca:`Cabeça`,asa:`Asa`,braco:`Braço`,pernas:`Pernas`,casca:`Casca`},C1={madeira:{nome:`Madeira`,dois:`apanhar empurra metade`,quatro:`nada interrompe a Colheita`,faz2:e=>{e.recuo*=.5},faz4:e=>{e.firme=!0}},flor:{nome:`Flor`,dois:`flores do cenário dão 5 de Brasa`,quatro:`o Enganche deixa uma flor que explode`,faz2:e=>{e.flores=!0},faz4:e=>{e.flor=!0}},palha:{nome:`Palha`,dois:`Em Brasa começa em 60`,quatro:`Em Brasa dá 40% de dano a mais, e não 25%`,faz2:e=>{e.emBrasa=60},faz4:e=>{e.forca=1.4}},fruto:{nome:`Fruto`,dois:`os caroços voam até você`,quatro:`quem é serenado pode deixar um fruto que cura`,faz2:e=>{e.ima=!0},faz4:e=>{e.frutos=!0}}},w1=(e,t,n,r,i,a)=>({nome:e,encaixe:t,familia:n,ganho:r,custo:i,faz:a}),T1={"olho-de-no":w1(`Olho-de-nó`,`cabeca`,`madeira`,`paredes falsas brilham a até 4 blocos`,`Brasa máxima 10 menor`,e=>{e.revela=4,e.brasa-=10}),"flor-vigia":w1(`Flor-vigia`,`cabeca`,`flor`,`avisa quando o golpe vem de trás`,`o brilho é visto de mais longe`,e=>{e.vigia=!0,e.atrai=1.3}),"cabaca-de-mola":w1(`Cabaça de mola`,`cabeca`,`fruto`,`15% a mais de caroços`,`a muda guarda 10% a menos`,e=>{e.carocos=1.15,e.muda=.9}),"espiga-cega":w1(`Espiga cega`,`cabeca`,`palha`,`20% a mais de dano com 1 Casca`,`as Cascas somem da tela`,e=>{e.ultima=1.2,e.cega=!0}),"asa-de-paina":w1(`Asa de paina`,`asa`,`flor`,`plana 30% mais longe`,`o vento empurra mais`,e=>{e.planar=1.3,e.vento=1.3}),"asa-chamuscada":w1(`Asa chamuscada`,`asa`,`palha`,`a esquiva deixa um rastro de fogo`,`a esquiva volta 0,1 s mais tarde`,e=>{e.rastro=!0,e.recarga=6}),"asa-de-cortica":w1(`Asa de cortiça`,`asa`,`madeira`,`depois de 5 acertos, esquivar no último instante cura 1 Casca`,`plana 20% menos`,e=>{e.aparaCura=!0,e.planar=.8}),"vagem-dupla":w1(`Vagem dupla`,`asa`,`fruto`,`uma segunda esquiva em sequência`,`cada uma cobre 1 bloco a menos`,e=>{e.esquivas=2,e.esqVel=2.5/3.5}),"cipo-longo":w1(`Cipó longo`,`braco`,`madeira`,`o podão alcança 20% mais`,`golpes 10% mais lentos`,e=>{e.alcance=1.2,e.ritmo=.9}),"espinho-de-mandacaru":w1(`Espinho de mandacaru`,`braco`,`flor`,`a Colheita carrega em 0,45 s`,`a Colheita tira 15% menos`,e=>{e.carga=27,e.colheita=.85}),"punho-de-sabugo":w1(`Punho de sabugo`,`braco`,`palha`,`o terceiro golpe solta fagulhas`,`cada sequência gasta 3 de Brasa`,e=>{e.faisca=!0,e.gasto=3}),"gancho-de-jatoba":w1(`Gancho de jatobá`,`braco`,`fruto`,`o Enganche tira o dobro`,`ele segura só 0,12 s e, sem direção, solta`,e=>{e.enganche=2,e.prende=7,e.soltaSo=!0}),"raiz-tabular":w1(`Raiz-tabular`,`pernas`,`madeira`,`golpes não empurram`,`corrida 6% mais lenta`,e=>{e.recuo=0,e.corrida=.94}),"haste-de-capim":w1(`Haste de capim`,`pernas`,`palha`,`corrida 10% mais rápida`,`parar leva o dobro do tempo`,e=>{e.corrida=1.1,e.parada=.5}),"pe-de-flor":w1(`Pé-de-flor`,`pernas`,`flor`,`pousar de mais de 4 blocos abala quem está perto`,`esse pouso prende por 0,15 s`,e=>{e.impacto=!0}),"talo-suculento":w1(`Talo suculento`,`pernas`,`fruto`,`cicatrizar andando devagar`,`a cura leva 0,3 s a mais`,e=>{e.andaCura=!0,e.curaPassos+=18}),"cerne-duro":w1(`Cerne duro`,`casca`,`madeira`,`uma Casca a mais a cada descanso, até perdê-la`,`cada acerto rende 1 de Brasa a menos`,e=>{e.sobra=!0,e.brasaGolpe=-1}),"palha-trancada":w1(`Palha trançada`,`casca`,`palha`,`os primeiros 5 s de cada luta contam como Em Brasa`,`água e abafadores tiram o dobro`,e=>{e.ardor=!0,e.agua=2}),"petala-espessa":w1(`Pétala espessa`,`casca`,`flor`,`cicatrizar protege de 1 golpe por 2 s`,`a cura custa 42 de Brasa`,e=>{e.escudo=!0,e.curaCusto=42}),polpa:w1(`Polpa`,`casca`,`fruto`,`1,5 s sem novo dano depois de apanhar`,`golpes de 2 Cascas tiram 3`,e=>{e.inv=90,e.pesado=1})};function E1(e){let t={madeira:0,flor:0,palha:0,fruto:0};for(let n of Object.values(e))n&&T1[n]&&t[T1[n].familia]++;return t}var e0={x:0,y:0,pulo:!1,ataque:!1,esquiva:!1},t0=(e,t,n=1,r=!1,i=``,a=x1)=>({x:e,y:t,vx:0,vy:0,w:44,h:88,chao:!0,dir:n,fora:0,subindo:!1,memPulo:0,memAtaque:0,memEsquiva:0,pAntes:!1,aAntes:!1,eAntes:!1,esq:0,esqRec:0,esqDir:1,golpe:``,gt:0,gn:0,combo:0,comboT:0,aereos:0,carga:0,soltar:!1,preso:0,presoX:0,presoY:0,lancada:0,atravessa:0,inv:0,pouso:0,virada:0,temPodao:r,cura:0,embalo:0,enganches:0,dons:i,plana:!1,folego:!1,parede:0,nada:!1,puxa:0,puxaX:0,puxaY:0,avesso:0,m:a,esqN:0,rodou:!1,noAr:!1,fimEsq:!1,sobraRitmo:0,topo:t,travada:0,larga:!1}),n0=(e,t,n)=>{e.golpe=t,e.gt=0,e.gn++,e.memAtaque=0,n(`golpe`)};function r0(e,t,n,r,i=0,a=!1){if(!e.avesso){o0(e,t,n,r,i,a);return}let o=new o1(t),s=()=>{e.y=t.h-e.y+e.h,e.vy=-e.vy,e.presoY=t.h-e.presoY+e.h,e.puxaY=t.h-e.puxaY+e.h};s(),o0(e,o,{...n,y:-n.y},r,i,!1),s()}var i0=(e,t,n,r)=>t.em(Math.floor((e.x+n*(e.w/2+3))/64),Math.floor(r/64))===11,a0=(e,t)=>e.dons.includes(`S`)&&t.em(Math.floor(e.x/64),Math.floor((e.y-30)/64))===14;function o0(e,t,n,r,i,a){for(let t of[`memPulo`,`memAtaque`,`memEsquiva`,`esqRec`,`comboT`,`inv`,`pouso`,`virada`,`atravessa`,`lancada`,`embalo`,`travada`])e[t]>0&&e[t]--;let o=Math.abs(n.x)>.35&&e.travada===0?Math.sign(n.x):0,s=e.m;if(e.esqRec===0&&e.esq===0&&(e.esqN=0),e.preso>0){e.preso--;let i=(e.presoX-e.x)*.4,a=(e.presoY-e.y)*.4;h1(t,e,i),g1(t,e,a,!0),e.vx=e.vy=0,e.chao=!1;let s=e.preso<=7&&(o!==0||n.y<-.35||e.memPulo>0);(s||e.preso===0)&&(e.preso=0,e.memPulo=0,e.lancada=14,e.fora=99,o&&n.y>-.35?(e.vx=o*640,e.vy=-1060,e.dir=o):e.vy=s||!e.larga?-1240:-120,s||!e.larga)&&r(`lanca`,o);return}if(e.puxa>0){let n=e.puxaX-e.x,r=e.puxaY-e.y,i=Math.hypot(n,r),a=Math.min(1,22/(i||1)),o=e.x,s=e.y;e.puxa--,h1(t,e,n*a),g1(t,e,r*a,!0),e.vx=e.vy=0,e.chao=!1,i<24?(e.puxa=0,e.preso=14,e.larga=!1,e.rodou=!1,e.topo=e.y,e.presoX=e.puxaX,e.presoY=e.puxaY,e.aereos=0,e.folego=!1,e.esqRec=0):(Math.hypot(e.x-o,e.y-s)<3||e.puxa===0)&&(e.puxa=0,e.fora=99);return}if(a0(e,t)){e.nada||(e.nada=!0,e.vy*=.3,e.golpe=``,e.esq=0,e.plana=!1,e.parede=0,r(`mergulho`,e.vy)),o&&(e.dir=o);let i=Math.abs(n.y)>.35?Math.sign(n.y)*330:50;e.vx+=(o*330-e.vx)*.14,e.vy+=(i-e.vy)*.12,e.memPulo>0&&(e.memPulo=0,e.vy=-640),e.chao=!1,e.fora=0,e.folego=!1,e.rodou=e.noAr=!1,e.topo=e.y,e.subindo=!1,h1(t,e,e.vx*g_),g1(t,e,e.vy*.016666666666666666,!0)===1&&(e.vy=0),!a0(e,t)&&e.vy<0&&n.y<-.35&&(e.vy=-760);return}e.nada=!1;let c=!e.chao&&s.rodopio&&!e.rodou&&e.lancada===0;if(e.memEsquiva>0&&e.travada===0&&(e.chao||c)&&e.esq===0&&(e.esqRec===0||e.esqN>0&&e.esqN<s.esquivas)&&(!e.golpe||e.gt>v1[e.golpe].ate)&&(e.memEsquiva=0,e.esq=17,e.esqDir=o||e.dir,e.dir=e.esqDir,e.golpe=``,e.esqRec=44+s.recarga,e.esqN++,e.fimEsq=!1,e.noAr=!e.chao,e.noAr&&(e.rodou=!0,e.vy=0,e.subindo=e.plana=!1,e.parede=0,e.fora=99,e.topo=e.y),r(`esquiva`)),e.temPodao){e.carga=n.ataque?e.carga===0&&e.embalo>0?Math.floor(s.carga/2):e.carga+1:e.soltar?e.carga:0,e.carga===s.carga&&r(`carga`);let t=e.golpe?v1[e.golpe]:null,i=!t||e.gt>=t.encadeia;if(i&&e.soltar&&e.esq===0)e.soltar=!1,e.carga=0,e.combo=0,n0(e,`colheita`,r);else if(i&&e.memAtaque>0){if(e.esq>0)n0(e,`passagem`,r);else if(o&&(e.dir=o),!e.chao&&n.y>.35)n0(e,`enganche`,r);else if(n.y<-.35)n0(e,`alto`,r);else if(e.chao){let t=e.comboT>0?e.combo:0;n0(e,[`poda1`,`poda2`,`poda3`][t],r),e.combo=(t+1)%3,e.comboT=v1[e.golpe].fim+14}else e.aereos<2&&(n0(e,e.aereos?`aerea2`:`aerea1`,r),e.aereos++)}}if(e.sobraRitmo+=1-s.ritmo,e.sobraRitmo>=1?e.sobraRitmo--:e.golpe&&++e.gt>v1[e.golpe].fim&&(e.golpe=``),e.golpe===`enganche`&&e.chao&&(e.golpe=``),e.esq>0)e.esq--,e.vx=e.esqDir*w_*s.esqVel,e.esq===0&&(e.fimEsq=!0,e.noAr=!1);else{e.fimEsq&&(e.fimEsq=!1,e.lancada===0&&(e.vx=o===e.esqDir?o*520*s.corrida:0));let t=e.cura>0?.3:e.carga>16?T_:e.golpe&&e.chao&&e.golpe!==`passagem`?.7:1,n=o*520*s.corrida*t;if(o&&o!==e.dir&&!e.golpe&&(e.dir=o,e.chao&&(e.virada=6,r(`vira`))),!(e.lancada>0)){let t=(e.chao?o===0||Math.sign(e.vx)===-o?y_*s.parada:__:v_)*g_,r=n-e.vx;e.vx=Math.abs(r)<=t?n:e.vx+Math.sign(r)*t}}e.travada>0&&(e.memPulo=Math.min(e.memPulo,1)),e.memPulo>0&&e.chao&&n.y>.35&&function(e,t){if(e.moveis.length&&_1(e,t))return!0;let n=u1(t.y+1),r=t.w/2,i=!1;for(let a=u1(t.x-r+s1),o=u1(t.x+r-s1);a<=o;a++){if(e.solido(a,n))return!1;e.em(a,n)===2&&(i=!0)}return i&&p1(e,t.x,t.y+1)===null}(t,e)?(e.memPulo=0,e.atravessa=9,e.chao=!1,e.fora=99,e.vy=120):e.memPulo>0&&(e.chao||e.fora<=6)?(e.memPulo=0,e.chao=!1,e.fora=99,e.vy=-x_,e.subindo=!0,e.esq>0&&(e.esq=0,e.vx=e.esqDir*520*s.corrida),e.golpe&&e.golpe!==`colheita`&&(e.golpe=``),r(`pulo`)):e.memPulo>0&&e.parede?(e.memPulo=0,e.vy=-x_*.86,e.vx=-e.parede*520,e.dir=-e.parede,e.parede=0,e.lancada=9,e.subindo=!1,r(`pulo`)):e.memPulo>0&&e.dons.includes(`F`)&&!e.folego&&!e.chao&&e.esq===0&&(e.memPulo=0,e.folego=!0,e.plana=!1,e.vy=-e1,e.subindo=!0,e.golpe&&e.golpe!==`colheita`&&(e.golpe=``),r(`folego`)),e.subindo&&!n.pulo&&(e.vy<-650&&(e.vy=-650),e.subindo=!1),e.vy>=0&&(e.subindo=!1);let l=e.parede||o,u=e.y-44,d=e.parede;if(e.dons.includes(`U`)&&!e.chao&&l&&e.esq===0&&e.lancada===0&&!e.golpe&&o!==-l&&(d||e.vy>-300)&&i0(e,t,l,u)){d||r(`agarra`),e.parede=l,e.dir=l,e.vx=0,e.vy=Math.abs(n.y)>.35?Math.sign(n.y)*270:0,e.folego=!1,e.plana=!1,e.rodou=!1,e.topo=e.y,e.aereos=0,e.subindo=!1,h1(t,e,l*4),g1(t,e,e.vy*.016666666666666666,!0)===1&&(e.chao=!0,e.fora=0,e.parede=0);return}e.parede=0,d&&e.vy<0&&i0(e,t,d,e.y-4)&&(e.vy=-760,e.vx=d*200);let f=e.chao;if(h1(t,e,(e.vx+i*s.vento*(e.chao?.55:1))*g_),e.chao&&!function(e,t,n){let r=p1(e,t.x,t.y+Math.min(n,20));if(r!==null&&r>=t.y-1&&r-t.y<=n)return t.y=r,!0;let i=u1(t.y+n)*64;return i>t.y&&i-t.y<=n&&e.solido(u1(t.x),u1(i+1))&&f1(e,t,t.x,i)?(t.y=i,!0):!1}(t,e,Math.abs(e.vx*.016666666666666666)*1.1+6)&&!function(e,t){let n=p1(e,t.x,t.y+1);if(n!==null&&t.y+1.5>=n||e.moveis.length&&_1(e,t))return!0;let r=u1(t.y+1),i=t.w/2;if(Math.abs(t.y-r*64)>1.5)return!1;for(let n=u1(t.x-i+s1),a=u1(t.x+i-s1);n<=a;n++)if(e.solido(n,r)||e.em(n,r)===2)return!0;return!1}(t,e)&&(e.chao=!1,e.fora=0,e.vy=0),e.chao&&(e.folego=!1,e.plana=!1,e.rodou=e.noAr=!1,e.topo=e.y),!e.chao&&e.noAr&&e.esq>0)e.vy=0;else if(!e.chao){(e.y<e.topo||e.plana)&&(e.topo=e.y);let i=e.golpe===`aerea2`&&e.gt>=3&&e.gt<=12&&e.vy>-200;if(i&&(e.vy=Math.min(e.vy,30)),e.dons.includes(`A`)&&n.pulo&&!e.golpe&&e.esq===0&&e.lancada===0&&e.carga<16?!e.plana&&e.vy>=0&&(e.plana=!0,r(`asa`)):e.plana=!1,e.plana){let t=a?E_:150/s.planar;e.vy=a?Math.max(t,e.vy-55):Math.min(t,e.vy+30)}let o=e.vy<0?b_:S_,c=e.vy,l=e.plana||i?c:Math.min(C_,c+o*g_);e.vy=l;let u=g1(t,e,(c+l)/2*g_,e.atravessa>0);u===1?(e.chao=!0,e.fora=0,e.aereos=0,e.enganches=0,e.subindo=!1,e.lancada=0,e.pouso=8,e.folego=!1,e.plana=!1,f||(r(`pouso`,l),s.impacto&&e.y-e.topo>=268.8&&(e.travada=9,e.vx=0,r(`impacto`))),e.topo=e.y):u===-1?e.subindo=!1:e.fora<99&&e.fora++}}function s0(e,t,n,r,i,a,o=1,s=1){let c=y1(t,s),l=a>0?r+c.x0:r-c.x1,u=a>0?r+c.x1:r-c.x0,d=[];for(let r of e){if(r.vida<=0||r.ultimo===n||r.x1<l||r.x0>u||r.y1<i+c.y0||r.y0>i+c.y1)continue;r.ultimo=n;let e=r.armadura&&!v1[t].quebraArmadura,a=e?0:Math.round(v1[t].dano*o);r.eterno?(r.vida=Math.max(1,r.vida-(r.tipo===`marco`?a:0)),r.volta=120):r.vida=Math.max(0,r.vida-a),d.push({a:r,dano:a,aparado:e})}return d}var c0=(e,t,n,r,i,a,o,s)=>{e.lancar({tipo:t,x:n,y:r,vx:i,vy:a,g:o,r:s,dano:0,dono:`tardia`});let c=e.tiros[e.tiros.length-1];return c.meu=!0,c},l0={labareda:35,semente:12,faisca:7},u0={labareda:{nome:`Labareda`,texto:`Uma linha de fogo corre pelo chão. Acende palha e pavios.`,faz:e=>{let t=e.p;return!t.chao||t.avesso?!1:(c0(e,`labareda`,t.x+t.dir*30,t.y-20,t.dir*760,0,0,22),!0)}},estalo:{nome:`Estalo`,texto:`Quatro sementes estouram para cima e para os lados.`,faz:e=>{let t=e.p,n=t.avesso?-1:1;for(let[r,i]of[[-620,-260],[-240,-760],[240,-760],[620,-260]])c0(e,`semente`,t.x,t.y-56,r,i*n,1300*n,15);return!0}},cinzeiro:{nome:`Cinzeiro`,texto:`Deixa um vulto de cinza. Por 2 s, é ele que procuram.`,faz:e=>(e.vulto={p:{...e.p,vx:0,vy:0},t:120},!0)},toco:{nome:`Toco`,texto:`Um tronco cai à frente: fere, barra projéteis e serve de degrau.`,faz:e=>{let t=e.p,n=e.sala,r=t.x+t.dir*92,i=Math.floor(r/64),a=Math.floor((t.y-8)/64);if(t.avesso)return!1;let o=a;for(;o<a+6&&!n.solido(i,o)&&n.em(i,o)!==2&&!n.rampa(i,o);)o++;if(o>=a+6||o===a||n.rampa(i,o)||n.solido(i,o-1)||n.solido(i,o-2))return!1;e.derrubarToco();let s=o*64,c=2;for(;c<5&&!n.solido(i,o-c-1);)c++;return e.toco={x:(i+.5)*64,y:s-c*64+96,chao:s,t:0,feriu:[]},!0}},enxame:{nome:`Enxame de faíscas`,texto:`Seis faíscas procuram alvos, mesmo fora da tela.`,faz:e=>{for(let t=0;t<6;t++){let n=-2.7+t*.45;c0(e,`faisca`,e.p.x,e.p.y-60,Math.cos(n)*420,Math.sin(n)*420,0,11).t=-t*3}return!0}}},d0={quirera:{nome:`Dona Quirera`,oficio:`semeadeira`},lasca:{nome:`Mestre Lasca`,oficio:`ferreiro de madeira`},barro:{nome:`Seu Barro`,oficio:`oleiro`},goiva:{nome:`Goiva`,oficio:`gravadora`},macela:{nome:`Vó Macela`,oficio:`a mais velha`}},f0=(e,t,n,r)=>({id:e,nome:T1[e].nome,texto:T1[e].ganho,preco:t,de:n,...r?{pede:r}:{}}),p0=`barro-acordou`,m0=e=>!e.compras.includes(p0),h0=e=>m0(e)?`Ele repete a mesma venda`:``,g0=[{id:`lasca:quirera1`,nome:`Lasca de cerne`,texto:`Quatro fazem uma Casca`,preco:300,de:`quirera`},f0(`cabaca-de-mola`,220,`quirera`),f0(`espiga-cega`,380,`quirera`),f0(`polpa`,650,`quirera`,e=>Ey(e)<1?`Quando o canteiro brotar`:``),{id:`lasca:quirera2`,nome:`Lasca de cerne`,texto:`Quatro fazem uma Casca`,preco:900,de:`quirera`,pede:e=>Ey(e)<2?`Quando o canteiro der flor`:``},f0(`pe-de-flor`,180,`barro`),f0(`espinho-de-mandacaru`,420,`barro`,h0),f0(`cerne-duro`,560,`barro`,h0)],_0=(e,t)=>t.de===`quirera`&&Ey(e)>=4?Math.round(t.preco*.8):t.preco,v0=(e,t)=>e.compras.includes(t.id)?`Já é seu`:t.pede?.(e)||(e.carocos<_0(e,t)?`Faltam caroços`:``);function y0(e,t){if((t=Math.min(Math.floor(t),e.carocos))<=0)return[];let n=Ey(e);e.carocos-=t,e.plantados+=t;let r=[];for(let t=n;t<Ey(e);t++){let n=Ty[t];n.da!==`desconto`&&!e.compras.includes(n.da)&&e.compras.push(n.da),r.push(n.texto)}return r}var b0=e=>e.fio>=4?`Não há fio melhor`:t2(e)<Sy[e.fio]?`Falta Resina-mãe`:e.carocos<xy[e.fio]?`Faltam caroços`:``;function x0(e,t){let n=e.map(e=>[...e]),r=(e,t,r,i=1,a=1)=>{for(let o=r;o<r+a;o++)for(let s=t;s<t+i;s++){if(!n[o]||s<0||s>=n[o].length)throw Error(`fora da sala: ${e},${t},${r},${i},${a}`);n[o][s]=e}};for(let e of t.split(/\s+/).filter(Boolean)){let t=e[0],n=e.slice(2).split(`,`).map(Number);if(e[1]!==`,`||n.length<2||n.some(e=>!Number.isInteger(e)))throw Error(`obra mal escrita: ${e}`);if(t===`|`){let[e,t,i,a]=n,o=Math.floor(i/2);for(let n=a,s=0;n>=t;n-=3,s++)r(`=`,s%2?e+i-o:e,n,o)}else r(t,n[0],n[1],n[2],n[3])}return n.map(e=>e.join(``))}function S0(e,t){let n=[],r={};for(let i of t.split(/\s+/).filter(Boolean)){let t=/^([EDCB])(\d+)-(\d+)>([a-z]+)(?:@(\d+),(\d+),(-?1))?(?:!([A-Z|]+))?$/.exec(i);if(!t)throw Error(`passagem mal escrita: ${i}`);let a=t[1],o=+t[2],s=+t[3],c=t[4];if(n.push({lado:a,de:o,ate:s,para:c,entrada:``,...t[8]?{precisa:t[8]}:{}}),!t[5]&&(a===`C`||a===`B`))throw Error(`${i}: passagem vertical pede ponto de chegada`);r[c]=t[5]?[+t[5],+t[6],+t[7]]:a===`E`?[2,s,1]:[e-3,s,-1]}return{saidas:n,entradas:r}}function U(e,t,n,r,i,a,o,s={}){let c=S0(r,o),l=c.saidas.map(e=>e.lado===`E`?`.,0,${e.de},2,${e.ate-e.de+1}`:e.lado===`D`?`.,${r-2},${e.de},2,${e.ate-e.de+1}`:``).join(` `);return c.saidas.forEach(e=>{e.entrada=t}),{id:t,nome:n,regiao:e,mapa:x0(Array(i).fill(`#`.repeat(r)),`${l} ${a}`),...c,...s}}function C0(e,t,n,r={}){let i=S0(e.mapa[0].length,n);return i.saidas.forEach(t=>{t.entrada=e.id}),{...e,mapa:x0(e.mapa,t),saidas:[...e.saidas,...i.saidas],entradas:{...e.entradas,...i.entradas},...r}}var w0={despensa:[9,`f,28,10,2,2 .,30,9,6,3`],bosque:[9,`f,42,11,2,2 .,44,10,6,3`],camarim:[9,`f,32,10,2,2 .,34,9,6,3`],borralho:[0,`f,52,19,2,2 .,54,18,5,3`],samaras:[9,`f,44,15,2,2 .,46,14,6,3`],quarto:[9,`t,44,17,2,2 .,46,16,6,3`],moldes:[9,`t,52,8,2,2 .,54,7,6,3`],criancas:[9,`t,52,17,2,2 .,54,16,6,3`],canal:[0,`t,30,18,2,2 .,32,17,4,3`],mirante:[0,`j,28,24,2,2 .,30,23,5,3`]},T0={cova:`tabua=0@21,10`,galhadas:`tabua=1@31,11`,sinos:`tabua=2@13,19`,beira:`tabua=3@14,11`,borralho:`xale@37,20 enxerto=gancho-de-jatoba@57,20`,bosque:`resina@48,12`,torrao:`pessoa=macela@6,21 pessoa=barro@10,21 pessoa=quirera@36,21 canteiro@40,21 pessoa=lasca@56,21 pessoa=goiva@61,21`,soleira:`tabua=4@19,15`,adega:`tabua=5@21,15`,cordame:`tabua=6@46,12`,raizes:`enxerto=olho-de-no@33,10 tabua=7@9,13`,banquete:`tabua=8@33,17`,despensa:`tabua=9@14,11 especial=estalo@33,11`,galeria:`tabua=10@28,19`,poco:`enxerto=raiz-tabular@26,32 xale@23,17`,canoa:`tabua=11@42,15`,correntes:`enxerto=asa-de-paina@19,46`,cachoeira:`tabua=12@15,19 tabua=13@17,13`,casadagua:`enxerto=flor-vigia@21,17`,vala:`apito@64,10`,canal:`tabua=14@28,19 alforje@34,19`,comportas:`xale@49,14`,mergulho:`mecha@41,26`,mastro:`enxerto=punho-de-sabugo@45,28`,terreiro:`enxerto=haste-de-capim@43,12`,moinho:`tabua=15@35,19`,camarim:`xale@18,11 enxerto=palha-trancada@37,11`,roda:`especial=labareda@39,17 tabua=16@57,17`,silo:`tabua=17@29,37`,vestibulo:`mecha@33,2!V tabua=18@40,20`,prensas:`tabua=19@26,15`,arquivo:`enxerto=cipo-longo@23,13 tabua=20@16,28`,moldes:`xale@37,12 resina@57,9`,mesa:`tabua=21@23,17`,estante:`mecha@8,35 tabua=22@25,35`,boca:`enxerto=asa-chamuscada@45,28 tabua=23@44,16`,ventania:`tabua=24@26,15`,forja:`especial=cinzeiro@27,28 tabua=25@33,19`,criancas:`xale@19,18 resina@57,18`,peito:`tabua=26@21,13`,cais:`tabua=27@21,25`,boias:`chave@26,10 tabua=28@52,8`,relogio:`enxerto=asa-de-cortica@33,34 tabua=29@17,16`,conselho:`resina@23,14 tabua=30@46,17`,mirante:`xale@26,25 especial=toco@33,25`,jardim:`tabua=31@46,22`,nevoeiro:`tabua=32@48,16`,saleta:`enxerto=vagem-dupla@17,25 tabua=33@21,19`,quarto:`tabua=34@27,18 alforje@49,18`,ama:`xale@22,14 tabua=35@42,17`,teto:`mecha@48,3!V`,limiar:`enxerto=talo-suculento@23,15 tabua=36@20,21`,samaras:`xale@5,16 especial=enxame@49,16`,ciranda:`tabua=39@6,15`,portal:`rodopio@24,17 tabua=38@39,17`,berco:`resina@48,24 tabua=37@69,33`},E0=[`vestibulo:33,2`,`mergulho:41,26`,`teto:48,3`,`estante:8,35`,`berco:48,24`],ev=(e,t,n,r,i)=>({id:t,tipo:e,x:n,y:r,vx:0,vy:0,w:i.w,h:i.h,chao:!0,dir:-1,vida:i.vida,vidaMax:i.vida,estado:`gesto`,t:0,n:0,feriu:-1,evitado:-1,ultimo:-1,turno:!1,area:null,dano:1,ataque:``,x0:n,y0:r,brilho:0,a:0,b:0,carga:0,ids:[],seq:0});function W(e,t,n,r=e.ataque){e.estado=t,e.t=0,e.area=null,e.ataque=r,t===`atacar`&&e.n++,t!==`avisar`&&t!==`atacar`&&(e.turno=!1),(t===`avisar`||t===`atacar`)&&n.eventos.push({t:t===`avisar`?`aviso`:`ataque`,e})}var tv=(e,t)=>Math.abs(t.p.x-e.x)<860&&Math.abs(t.p.y-e.y)<480&&t.turno(e),nv=e=>Math.floor(e/64);function rv(e,t,n){let r=t.p,i=r.x-e.x,a=r.y-50-(e.y-e.h*.6),o=Math.hypot(i,a);if(o>n*t.brilho()||Math.sign(i)!==e.dir&&o>190&&!(r.chao&&Math.abs(r.vx)>300&&o<320))return!1;for(let n=1,r=Math.ceil(o/40);n<r;n++)if(t.sala.solido(nv(e.x+i*n/r),nv(e.y-e.h*.6+a*n/r)))return!1;return!0}var iv=(e,t,n)=>{for(let r of[6,40]){let i=nv(t),a=nv(n+r);if(e.solido(i,a)||e.em(i,a)===2||e.rampa(i,a))return!0}return!1};function av(e,t,n,r=!1){let i=!0;return e.vx=n,n&&e.chao&&!r&&!iv(t,e.x+Math.sign(n)*(e.w/2+10),e.y)&&(e.vx=0,i=!1),e.vx&&h1(t,e,e.vx*.016666666666666666)&&(i=!1),e.vy=Math.min(1400,e.vy+S_*g_),e.chao=g1(t,e,e.vy*g_)===1,i}var ov=(e,t,n,r,i)=>({x0:e.x+(e.dir>0?t:-n),x1:e.x+(e.dir>0?n:-t),y0:e.y+r,y1:e.y+i}),sv=(e,t)=>{e.dir=t.p.x>=e.x?1:-1},cv={estocada:27,estocada2:22,varrida:40,abafador:30},lv=e=>e.vida<=e.vidaMax/2,uv={nome:`Aceiro`,vida:330,w:46,h:100,carocos:60,notas:[3,4,1],passo(e,t){let n=t.sala,r=Math.abs(t.p.x-e.x);if(e.seq===0)av(e,n,0),e.dir=1,t.p.chao&&r<620&&Math.abs(t.p.y-e.y)<90&&(e.seq=1,n.fechadaE=!0,W(e,`perceber`,t),t.eventos.push({t:`chefe`,e,fase:`entra`}));else if(e.seq===1)av(e,n,0),e.t>34&&sv(e,t),e.t>=100&&(e.seq=2,W(e,`aproximar`,t),t.eventos.push({t:`chefe`,e,fase:`luta`}));else if(e.seq===3)av(e,n,0);else if(e.estado===`aproximar`){sv(e,t);let i=lv(e)?190:230;av(e,n,r>i+30?e.dir*250:r<i-70?-e.dir*190:0),e.t>=(lv(e)?52:78)&&t.turno(e)&&(e.carga=0,W(e,`avisar`,t,function(e,t){let n=Math.abs(t.p.x-e.x),r=t.sorte(),i=n<200?r<.48?`varrida`:`estocada`:n<470?r<.66?`estocada`:r<.86?`varrida`:`abafador`:r<.55?`abafador`:`estocada`;return[`estocada`,`varrida`,`abafador`].indexOf(i)===e.a&&(i=i===`estocada`?`varrida`:`estocada`),e.a=[`estocada`,`varrida`,`abafador`].indexOf(i),i}(e,t)))}else if(e.estado===`avisar`){let i=e.ataque===`estocada`?e.carga?cv.estocada2:cv.estocada:e.ataque===`varrida`?cv.varrida:cv.abafador;e.t<i-6&&sv(e,t),av(e,n,e.ataque===`varrida`&&r>150&&e.t<i-8?e.dir*210:0),e.t>=i&&W(e,`atacar`,t)}else if(e.estado===`atacar`){if(e.dano=e.ataque===`varrida`?2:1,e.ataque===`estocada`)av(e,n,e.t<=14?e.dir*1150:e.dir*200),e.area=e.t<=14?ov(e,0,138,-80,-34):null,e.t>=18&&(lv(e)&&!e.carga?(e.carga=1,W(e,`avisar`,t,`estocada`)):W(e,`recuperar`,t));else if(e.ataque===`varrida`)av(e,n,0),e.area=e.t<=9?ov(e,-110,178,-48,0):null,e.t>=13&&W(e,`recuperar`,t);else{if(av(e,n,0),e.t===1){let n=e.x+e.dir*30,r=e.y-104;t.lancar({tipo:`abafador`,x:n,y:r,vx:Math.max(-900,Math.min(900,(t.p.x-n)/.72)),vy:(t.p.y-44-r-388.8)/.72,g:1500,r:26,dano:0,dono:e.id})}e.t>=12&&W(e,`recuperar`,t)}}else{let r=e.ataque===`caido`?84:e.ataque===`recuo`?16:lv(e)?46:58;av(e,n,e.ataque===`recuo`?-e.dir*620*(1-e.t/16):0),e.t>=r&&(e.carga=0,W(e,`aproximar`,t))}},corpo:e=>e.seq===2?ov(e,-26,26,-102,0):null,defesa(e,t,n,r){return e.estado!==`aproximar`||r||t===`passagem`||t===`enganche`?{dano:n,aparado:!1}:(e.t+=10,{dano:0,aparado:!0})},aoSofrer(e,t,n,r){e.b+=n,e.estado!==`atacar`&&(e.b>=90?(e.b=0,e.seq=2,W(e,`recuperar`,r,`caido`)):e.estado===`recuperar`&&e.ataque!==`caido`&&e.ataque!==`recuo`&&e.t>24&&r.sorte()<.5&&W(e,`recuperar`,r,`recuo`))}},dv={nome:`Galhada`,vida:50,w:60,h:190,carocos:7,notas:[0,3,1],passo(e,t){let n=t.p;e.estado===`gesto`?e.t>40&&Math.abs(n.x-e.x)<105&&n.y>e.y-170&&n.y<e.y+20&&tv(e,t)&&W(e,`avisar`,t,`fecho`):e.estado===`avisar`?e.t>=34&&W(e,`atacar`,t):e.estado===`atacar`?(e.area=e.t<=8?ov(e,-118,118,-142,0):null,e.t>=11&&W(e,`recuperar`,t)):e.t>=96&&W(e,`gesto`,t)},corpo:e=>e.estado===`recuperar`?ov(e,-116,116,-124,0):ov(e,-26,26,-180,0),defesa:(e,t,n,r)=>e.estado===`recuperar`?{dano:t===`enganche`?Math.round(n*2.5):n,aparado:!1}:r?{dano:Math.round(n/2),aparado:!1}:{dano:0,aparado:!0}},fv={nome:`Catador de Cinza`,vida:20,w:40,h:54,carocos:4,notas:[5,4,5],passo(e,t){let n=t.p,r=t.sala,i=n.x-e.x,a=Math.abs(i)<330&&Math.abs(n.y-e.y)<200,o=()=>t.soltos.filter(t=>t.chao&&t.t>20&&Math.abs(t.y-e.y)<70&&Math.abs(t.x-e.x)<760).sort((t,n)=>Math.abs(t.x-e.x)-Math.abs(n.x-e.x))[0];if(e.b>0)e.b--,e.b===0&&Math.abs(i)<420?e.b=30:e.b===0&&W(e,`gesto`,t);else if(e.estado===`gesto`){let n=e.x0+Math.sin(e.t/90)*60;av(e,r,Math.abs(n-e.x)>8?Math.sign(n-e.x)*50:0),e.vx&&(e.dir=Math.sign(e.vx)),e.t>30&&(o()||a&&e.carga)&&W(e,`perceber`,t)}else if(e.estado===`perceber`)av(e,r,0),e.t>=18&&W(e,o()&&!(a&&e.carga)?`aproximar`:`recuperar`,t);else if(e.estado===`aproximar`){let n=o();if(!n||a&&e.carga){W(e,`recuperar`,t);return}let i=n.x-e.x;e.dir=Math.sign(i)||e.dir,Math.abs(i)<24?W(e,`avisar`,t,`catar`):!av(e,r,e.dir*300)&&e.t>30&&W(e,`recuperar`,t)}else if(e.estado===`avisar`){if(av(e,r,0),e.t>=22){let n=o();n&&Math.abs(n.x-e.x)<60&&(e.carga+=n.v,n.id&&e.ids.push(n.id),t.soltos.splice(t.soltos.indexOf(n),1),t.eventos.push({t:`roubo`,x:n.x,y:n.y})),W(e,o()&&!a?`aproximar`:`recuperar`,t)}}else{let n=Math.sign(e.x0-e.x)||1;if(Math.abs(e.x0-e.x)<26){e.carga?(e.b=260,e.area=null,t.eventos.push({t:`toca`,x:e.x,y:e.y})):W(e,`gesto`,t);return}e.dir=a&&Math.sign(i)===n&&Math.abs(i)<Math.abs(e.x0-e.x)&&Math.abs(i)<240?-n:n,e.a=+!av(e,r,e.dir*455)}},corpo:e=>e.b>0?null:ov(e,-26,26,-58,0)},pv={nome:`Fuligem`,vida:30,w:52,h:52,carocos:5,notas:[8,6,7],passo(e,t){let n=t.p,r=(n,r,i)=>{let a=n-e.x,o=r-e.y,s=Math.hypot(a,o)||1,c=Math.min(1,s/40)*i;e.vx+=(a/s*c-e.vx)*.06,e.vy+=(o/s*c-e.vy)*.06;let l=e.x+e.vx*g_,u=e.y+e.vy*g_;f1(t.sala,e,l,e.y)&&(e.x=l),f1(t.sala,e,e.x,u)&&(e.y=u)};if(e.estado===`gesto`)r(e.x0+Math.sin(e.t/70)*90,e.y0+Math.sin(e.t/41)*30,60),Math.hypot(n.x-e.x,n.y-e.y)<520&&mv(e,t)&&W(e,`perceber`,t);else if(e.estado===`perceber`)r(e.x,e.y,0),e.t>=24&&W(e,`aproximar`,t);else if(e.estado===`aproximar`){sv(e,t),r(n.x-e.dir*190,n.y-120,210);let i=Math.hypot(n.x-e.x,n.y-44-e.y+26);if(i>950){W(e,`gesto`,t);return}e.t>48&&i<300&&tv(e,t)&&W(e,`avisar`,t,`bote`)}else if(e.estado===`avisar`){if(e.vx*=.86,e.vy*=.86,e.t<=24){let r=n.x-e.x,i=n.y-44-(e.y-26),a=Math.hypot(r,i)||1;e.a=r/a,e.b=i/a,sv(e,t)}e.t>=32&&W(e,`atacar`,t)}else if(e.estado===`atacar`){let n=e.x+e.a*860*g_,r=e.y+e.b*860*g_;f1(t.sala,e,n,r)?(e.x=n,e.y=r):e.t=99,e.area=ov(e,-22,22,-48,-4),e.t>=20&&W(e,`recuperar`,t)}else e.vx=e.vy=0,e.t>=46&&W(e,`aproximar`,t)},corpo:e=>e.estado===`avisar`?e.t>8?ov(e,-36,36,-62,10):null:e.estado===`atacar`||e.estado===`recuperar`?ov(e,-34,34,-60,8):null,aoSofrer(e,t,n,r){e.estado===`avisar`&&(W(e,`recuperar`,r),e.t=12)}},mv=(e,t)=>(sv(e,t),rv(e,t,620)),hv={galhada:dv,catador:fv,fuligem:pv,copeiro:{nome:`Copeiro`,vida:60,w:48,h:108,carocos:9,notas:[3,5,3],passo(e,t){let n=t.p,r=t.sala,i=Math.abs(n.x-e.x);if(e.estado===`gesto`)e.carga=4,av(e,r,0),rv(e,t,700)&&W(e,`perceber`,t);else if(e.estado===`perceber`)sv(e,t),av(e,r,0),e.t>=26&&W(e,`aproximar`,t);else if(e.estado===`aproximar`){if(sv(e,t),av(e,r,i<360?-e.dir*130:i>560?e.dir*130:0),i>1100){W(e,`gesto`,t);return}e.t>24&&tv(e,t)&&W(e,`avisar`,t,`prato`)}else if(e.estado===`avisar`)sv(e,t),av(e,r,0),e.t>=(e.carga===1?36:24)&&W(e,`atacar`,t);else if(e.estado===`atacar`){if(av(e,r,0),e.t===1){let r=e.x+e.dir*26,i=e.y-96;if(e.carga--,e.carga===0)t.lancar({tipo:`pratao`,x:r,y:e.y-50,vx:e.dir*430,vy:0,g:0,r:24,dano:1,dono:e.id});else{let a=42*g_;t.lancar({tipo:`prato`,x:r,y:i,vx:Math.max(-760,Math.min(760,(n.x-r)/a)),vy:(n.y-50-i-950*a*a)/a,g:1900,r:15,dano:1,dono:e.id})}}e.t>=7&&(e.carga>0?W(e,`avisar`,t):W(e,`recuperar`,t))}else e.t%46==1&&(e.dir=t.sorte()<.5?1:-1),av(e,r,e.dir*250)||(e.dir=-e.dir),e.t>=190&&(e.carga=4,W(e,`perceber`,t))},corpo:e=>ov(e,-28,28,-112,0)},rolha:{nome:`Rolha`,vida:40,w:54,h:56,carocos:8,notas:[1,1,6],passo(e,t){let n=t.p,r=t.sala;if(e.seq===0){e.seq=1;let t=Math.floor(e.x/64),n=Math.floor((e.y-20)/64);e.dir=r.solido(t+1,n)?-1:1,e.a=e.dir}if(e.estado===`gesto`)e.dir=e.a,e.t>50&&Math.sign(n.x-e.x)===e.dir&&Math.abs(n.x-e.x)<850&&n.y>e.y-130&&n.y-88<e.y&&tv(e,t)&&W(e,`avisar`,t,`disparo`);else if(e.estado===`avisar`)e.t>=52&&W(e,`atacar`,t);else if(e.estado===`atacar`){e.dano=2,e.area=ov(e,-24,30,-50,-4);let n=e.x+e.dir*1150*g_,i=n+e.dir*(e.w/2+2),a=Math.floor((e.y-24)/64),o=Math.floor(i/64);t.romper(o,a)?(e.x=n,W(e,`recuperar`,t)):!f1(r,e,n,e.y)||e.t>110||n<40||n>r.w-40?(t.eventos.push({t:`baque`,x:i,y:e.y-26}),W(e,`recuperar`,t)):e.x=n}else if(e.estado===`recuperar`)av(e,r,0),e.t>=110&&W(e,`aproximar`,t);else if(e.estado===`aproximar`){let n=e.x0-e.x;e.dir=Math.sign(n)||1,Math.abs(n)<6||e.t>700?(e.x=e.x0,e.y=e.y0,W(e,`gesto`,t)):av(e,r,e.dir*Math.min(210,Math.abs(n)*30),!0)}else W(e,`gesto`,t)},corpo:e=>ov(e,-30,30,-60,0),defesa:(e,t,n,r)=>e.estado===`recuperar`||e.estado===`aproximar`||r?{dano:n,aparado:!1}:{dano:0,aparado:!0}},raizcega:{nome:`Raiz-cega`,vida:40,w:56,h:130,carocos:8,notas:[2,0,4],passo(e,t){let n=t.p,r=t.sala,i=n.chao&&Math.abs(n.vx)>200&&n.esq===0&&Math.abs(n.x-e.x)<760&&Math.abs(n.y-e.y)<90;i?(e.a=n.x+n.vx*.42,e.b=0):e.b++,e.estado===`gesto`?i&&W(e,`perceber`,t):e.estado===`perceber`?e.t>=16&&W(e,`aproximar`,t):e.estado===`aproximar`?(t=>{let n=e.a-e.x,i=Math.sign(n)*Math.min(t*g_,Math.abs(n)),a=e.x+i+Math.sign(n)*40;return iv(r,a,e.y)&&!r.solido(Math.floor(a/64),Math.floor((e.y-8)/64))&&(e.x+=i),Math.abs(n)})(640)<60&&e.b<10&&e.t>20&&tv(e,t)?W(e,`avisar`,t,`brotar`):e.b>170&&W(e,`gesto`,t):e.estado===`avisar`?e.t>=26&&W(e,`atacar`,t):e.estado===`atacar`?(e.area=e.t<=9?ov(e,-38,38,-134,0):null,e.t>=12&&W(e,`recuperar`,t)):e.t>=72&&W(e,`gesto`,t)},corpo:e=>e.estado===`atacar`||e.estado===`recuperar`?ov(e,-34,34,-136,0):null},aceiro:uv},gv=[{id:`clareira`,nome:`O fundo da beira`,arena:{sala:`beira`,c:34,l:13},mapa:[`#......##############################`,`#...===##############################`,`#......#..........................###`,`#......#..........................###`,`#===...#..........................###`,`#......#..........................###`,`#......#..........................###`,`#...===#..........................###`,`#......#..........................###`,`#......#..........................###`,`#===...d..........................D..`,`#......d..........................D..`,`#......d...............A..........D..`,`#####################################`,`#####################################`,`#####################################`,`#####################################`],saidas:[{lado:`C`,de:1,ate:6,para:`beira`,entrada:`fundo`},{lado:`D`,de:10,ate:12,para:`soleira`,entrada:`oeste`}],entradas:{alto:[2,3,1],leste:[35,12,-1]}},{id:`soleira`,nome:`A soleira`,regiao:`raizame`,mapa:[`######################################################################`,`######################################################################`,`######################################################################`,`######################################################################`,`......................................................................`,`##########............................................................`,`##########............................................................`,`##########............................................................`,`##########............................................................`,`.........................................................#############`,`............................................===..........#############`,`..................................................c......#############`,`........B.........................................===.................`,`###############\\.............O........................................`,`################\\.........######\\.....................................`,`#################\\......./#######\\..c......Z................../#######`,`######################################################################`,`######################################################################`,`######################################################################`],saidas:[{lado:`E`,de:9,ate:12,para:`clareira`,entrada:`leste`},{lado:`D`,de:12,ate:14,para:`adega`,entrada:`oeste`}],entradas:{oeste:[2,12,1],leste:[67,14,-1]},dicas:[{x:8,y:10.5,acao:`cura`,texto:`parado, com 35 de Brasa: cicatrizar`}]},{id:`adega`,monte:20,nome:`A adega`,regiao:`raizame`,mapa:[`##################################################################`,`##################################################################`,`##################################################################`,`##################################################################`,`##################################################################`,`#########...##....T...................###....................#####`,`#########...##....T...................###....................#####`,`#########...##....T...................###....................#####`,`#########...##.cc.T..................L###....................#####`,`#########...########====#################....................#####`,`#########....................................................#####`,`#########...........===......................................#####`,`#########............................................O............`,`........................====.................===..######..........`,`..................................................######..........`,`.................................Z................######..........`,`##################################################################`,`##################################################################`,`##################################################################`,`##################################################################`],saidas:[{lado:`E`,de:13,ate:15,para:`soleira`,entrada:`leste`},{lado:`D`,de:12,ate:15,para:`torrao`,entrada:`adega`}],entradas:{oeste:[2,15,1],torrao:[63,15,-1]},dicas:[{x:31,y:7,acao:`esquiva`,texto:`deixe a Rolha disparar`}]}],_v=C0(gv[1],`.,60,0,6,4 =,60,3,3 =,62,6,4 =,52,9,3 =,54,14,3 Q,67,8`,`C60-65>cordame@61,2,-1`),vv=[gv[0],_v,gv[2],U(`raizame`,`cordame`,`O elevador de cortiça`,66,14,`
    .,2,2,62,11 .,3,13,6,1 x,52,2,2,11 K,58,12 C,30,12 =,18,10,6 =,34,10,6 c,37,9 N,26,6`,`B3-8>soleira@11,12,1 D9-12>torrao`,{atalho:`torrao`}),U(`raizame`,`torrao`,`A vila do Torrão`,78,26,`
    .,2,2,74,20 #,0,6,9,2 =,11,19,6 =,4,16,5 =,11,13,6 =,4,10,5 =,11,8,5 .,44,22,4,4
    B,20,21 Y,30,21 #,66,10,12,2 =,58,19,5 =,63,16,4 =,57,13,6 =,26,19,8 q,50,20,3,2
    N,38,15 N,41,10 N,37,5 =,34,4,5 J,36,3`,`E18-21>adega E2-5>cordame D18-21>raizes D6-9>galeria B44-47>poco@41,21,-1`,{exige:{J:`G`},dicas:[{x:20,y:18.5,acao:`cima`,texto:`descansar e gravar`}]}),U(`raizame`,`raizes`,`As raízes moles`,70,22,`
    .,2,4,66,15 #,0,14,10,8 #,60,14,10,8 ^,10,18,50,1 b,13,14,4,1 b,20,14,4,1 b,27,14,4,1 b,34,14,4,1 b,41,14,4,1 b,48,14,4,1 b,55,14,3,1
    =,29,11,5 Q,31,10 U,45,8 c,6,13`,`E10-13>torrao D10-13>banquete`,{moveis:[13,20,27,34,41,48,55].map(e=>({x:e,y:14,w:e===55?3:4,tipo:`afunda`,amp:3}))}),U(`raizame`,`banquete`,`O salão de Dona Fartura`,58,22,`
    .,2,4,50,14 =,15,15,20 *,25,14 E,42,17 .,52,14,4,4 R,52,14,2,4 O,10,17`,`E14-17>raizes D14-17>despensa`),U(`raizame`,`despensa`,`A despensa`,30,16,`.,2,4,26,8 =,16,9,6 J,18,8 c,8,11 c,24,11 C,20,11`,`E8-11>banquete`,{monte:30}),U(`raizame`,`galeria`,`A galeria das ceras`,60,24,`
    .,2,2,56,18 #,30,2,3,18 W,30,16,3,4 .,30,3,3,4 =,26,7,4 N,22,15 N,24,8 =,33,17,4 =,38,14,4 =,33,11,4 =,38,8,4 Z,16,19 c,48,19`,`E16-19>torrao D16-19>vestibulo!G|B`),U(`raizame`,`poco`,`O poço`,50,46,`
    .,2,15,46,26 .,20,3,10,12 .,22,0,4,3 =,21,3,6 |,20,6,10,36 #,0,20,8,4 #,42,20,8,4 ~,2,37,46,4 ~,22,41,6,2 J,24,42
    =,40,20,2 =,36,34,6 Q,39,33 c,8,36 N,35,25 U,12,28 =,31,31,5`,`C22-25>torrao@23,2,1 E16-19>canoa!A D16-19>mastro!A`,{exige:{J:`S`}})],yv=[U(`veredas`,`canoa`,`O porto das canoas`,64,26,`
    .,2,2,60,17 .,24,19,21,2 w,24,21,21,1 b,24,19,21,1 =,30,14,9 Q,34,13 B,52,18 Y,14,18 M,8,18 =,40,16,4 c,20,18`,`D15-18>poco E15-18>correntes`,{moveis:[{x:26,y:19,w:4,tipo:`boia`,amp:1,per:220},{x:33,y:19,w:4,tipo:`boia`,amp:1,per:220,fase:70},{x:40,y:19,w:3,tipo:`boia`,amp:1,per:220,fase:140}]}),U(`veredas`,`correntes`,`As correntes`,46,50,`
    .,2,3,42,44 #,0,12,11,2 #,30,24,16,2 #,0,37,9,2 =,6,44,5 =,12,41,5 =,34,18,5 c,36,17 =,26,9,5 J,28,8 U,30,32 H,34,23`,`D43-46>canoa D20-23>canal E8-11>comportas E33-36>vala`,{ventos:[{x:15,y:8,w:6,h:39,forca:0,ligado:1,parado:0,fase:0,sobe:!0},{x:24,y:12,w:4,h:18,forca:0,ligado:120,parado:90,fase:0,sobe:!0}]}),U(`veredas`,`comportas`,`As comportas`,72,28,`
    .,2,3,68,11 .,2,20,12,4 .,14,14,38,10 v,14,17,38,7 =,48,21,4 =,43,18,5 =,48,15,4 =,14,21,4 =,18,18,5 =,14,15,4 K,8,13 K,6,23 C,60,13 c,11,23 Q,31,23`,`D10-13>correntes E20-23>casadagua E10-13>cachoeira`,{moveis:[20,27,34,41].map((e,t)=>({x:e,y:15.5,w:4,tipo:`boia`,amp:.5,per:200,fase:t*50,nivel:7})),dicas:[{x:8,y:10,acao:`ataque`,texto:`bater na comporta muda o nível da água`,precisa:`podao`}]}),U(`veredas`,`cachoeira`,`A cachoeira que canta`,44,26,`
    .,2,3,40,17 =,8,17,5 =,14,14,5 =,8,11,5 =,24,17,5 =,30,14,5 K,26,16 K,10,10 K,33,13 x,2,14,3,1 x,5,14,1,6 X,3,19 c,38,19`,`D16-19>comportas`,{ordem:[1,2,0]}),U(`veredas`,`casadagua`,`A casa do Comporteiro`,58,22,`
    .,2,4,54,14 =,11,15,7 *,14,14 E,30,17 .,40,18,5,4`,`D14-17>comportas B40-44>vala@37,17,-1`),U(`veredas`,`vala`,`A vala`,92,18,`
    .,2,2,88,9 .,4,0,5,2 =,3,2,6 =,8,5,5 =,3,8,5 x,18,2,2,9 K,12,10 ~,52,11,10,7 Z,36,10 C,74,10 c,46,10 =,70,8,5 Q,82,10`,`C4-8>casadagua@4,1,1 D7-10>correntes B54-59>mergulho@49,10,-1!S`,{atalho:`casadagua`}),U(`veredas`,`canal`,`O canal partido`,74,24,`
    .,2,2,70,18 #,30,14,44,6 .,44,14,9,5 w,44,18,9,1 c,24,19 M,12,19 O,62,13`,`E16-19>correntes D10-13>cais!F`,{moveis:[{x:47,y:14,w:3,tipo:`boia`,amp:2,per:200}]}),U(`veredas`,`mergulho`,`O mergulho`,52,32,`
    ~,18,0,7,27 .,25,3,9,4 .,25,0,2,3 ~,25,21,13,6 ~,38,17,7,10 .,38,7,12,10 #,45,17,7,10 c,31,6 J,41,26`,`C18-26>vala@28,6,1!S D13-16>jardim!S`)],bv=[U(`palhal`,`mastro`,`O mastro`,70,42,`
    .,2,2,66,36 #,56,16,14,2 x,56,2,2,14 K,63,15 |,43,17,12,35 B,12,37 Y,24,37 s,28,36,8,2 C,38,37 =,26,33,6 Q,28,32
    N,20,33 N,23,28 N,19,23 N,22,17 N,17,11 =,10,10,8 J,13,9 c,62,37 q,50,36,2,2`,`E34-37>poco D34-37>terreiro D12-15>roda`,{exige:{J:`G`},atalho:`roda`}),U(`palhal`,`terreiro`,`O terreiro de palha`,76,22,`
    .,2,2,72,18 #,0,16,12,6 #,64,16,12,6 ^,12,19,52,1 b,22,16,42,1 s,12,16,10,1 s,25,16,9,1 s,37,16,9,1 s,49,16,11,1 =,40,13,5 c,42,12 H,55,15 C,30,15 Q,40,12`,`E12-15>mastro D12-15>moinho`),U(`palhal`,`moinho`,`O moinho`,52,44,`
    .,2,3,48,35 #,0,16,12,2 #,40,10,12,2 =,6,35,5 =,30,35,6 =,36,32,5 c,38,31 U,26,24 G,44,34,2,4 .,46,34,4,4 =,18,35,4 =,32,20,5 C,20,37 Q,8,34`,`E34-37>terreiro E12-15>roda D34-37>camarim D6-9>silo`,{ventos:[{x:14,y:5,w:8,h:33,forca:0,ligado:1,parado:0,fase:0,sobe:!0},{x:29,y:4,w:5,h:30,forca:0,ligado:100,parado:100,fase:0,sobe:!0}]}),U(`palhal`,`camarim`,`O camarim`,34,16,`.,2,4,30,8 =,20,9,6 J,22,8 c,10,11 c,28,11 s,14,9,4,3`,`E8-11>moinho`,{monte:30}),U(`palhal`,`roda`,`A roda do Boi de Palha`,76,22,`
    .,2,3,72,15 *,30,17 E,48,17 s,18,15,5,3 s,58,15,5,3 b,24,14,5,1`,`E14-17>mastro D14-17>moinho`),U(`palhal`,`silo`,`O silo`,46,42,`
    .,2,3,42,35 #,30,12,16,26 m,30,12,2,26 N,23,33 N,26,28 N,23,23 N,26,18 N,25,11 c,8,37 s,10,35,6,3 Z,18,37 =,26,11,3`,`E34-37>moinho D8-11>boca!G|U`)],xv=(e,t,n,r=200)=>e.map((e,i)=>({x:e,w:5,y0:t,y1:n,per:r,fase:Math.round(i*r*2/5)%r})),Sv=[U(`matrizes`,`vestibulo`,`O vestíbulo`,66,40,`
    .,2,2,62,34 #,52,16,14,2 x,52,2,2,14 K,59,15 |,39,17,12,33 B,10,35 Y,20,35 V,23,35 J,33,2 #,35,2,2,2 C,56,35 =,26,32,6 c,31,31 Q,61,35`,`E32-35>galeria D32-35>prensas D12-15>mesa`,{exige:{J:`V`},atalho:`mesa`}),U(`matrizes`,`prensas`,`O corredor das prensas`,80,22,`
    .,2,3,76,13 #,0,16,80,6 c,40,15 C,48,15`,`E12-15>vestibulo D12-15>arquivo`,{prensas:xv([12,23,34,53,64],3,16)}),U(`matrizes`,`arquivo`,`O arquivo`,50,44,`
    .,2,3,46,35 #,0,18,12,2 #,38,10,12,2 |,15,12,14,35 =,31,13,5 m,36,20,2,10 =,32,31,5 c,34,30 O,24,37 U,20,22 =,13,20,2 Q,34,12`,`E34-37>prensas E14-17>mesa D34-37>moldes D6-9>estante`,{prensas:[{x:31,w:4,y0:3,y1:13,per:220,fase:0}]}),U(`matrizes`,`moldes`,`A matriz vazia`,54,18,`
    .,2,3,50,10 #,44,10,8,3 X,48,9 =,41,10,3 c,24,12`,`E9-12>arquivo`,{prensas:xv([8,18,28],3,13,150)}),U(`matrizes`,`mesa`,`A mesa da Mestra Matriz`,80,22,`
    .,2,3,76,15 *,34,17 E,52,17 =,28,14,13 Q,30,13`,`E14-17>vestibulo D14-17>arquivo`),U(`matrizes`,`estante`,`A estante dos séculos`,48,42,`
    .,2,3,44,33 #,26,10,22,26 m,26,10,2,26 c,12,35 J,8,35 L,40,9`,`E32-35>arquivo D6-9>cais!U`)],Cv={ligado:720,parado:60,vira:!0,estado:[0,1]},wv=[U(`fole`,`boca`,`A boca do Fole`,70,42,`
    .,2,2,66,36 #,56,16,14,2 x,56,2,2,14 K,63,15 |,43,17,12,35 B,22,37 Y,32,37 #,0,12,9,2
    =,11,32,5 =,4,26,5 =,11,20,5 =,4,18,4 =,12,12,3 c,62,37 C,38,37`,`E34-37>silo E8-11>chamine!F D34-37>ventania D12-15>peito`,{atalho:`peito`}),U(`fole`,`ventania`,`O corredor que respira`,76,22,`
    .,2,2,72,18 #,0,16,14,6 #,18,16,10,6 #,32,16,12,6 #,48,16,10,6 #,62,16,14,6 ^,14,19,4,1 ^,28,19,4,1 ^,44,19,4,1 ^,58,19,4,1 =,34,13,5 Q,36,12 U,52,9`,`E12-15>boca D12-15>forja`,{ventos:[{x:8,y:2,w:60,h:18,forca:250,fase:0,...Cv}]}),U(`fole`,`forja`,`A forja`,52,46,`
    .,2,3,48,35 #,0,16,12,2 #,40,10,12,2 |,26,13,12,35 =,13,18,5 =,18,15,6 =,37,12,2 R,44,34,2,4 O,16,37 c,8,15 =,6,34,5 Z,34,37 b,13,26,8,1 Q,21,14`,`E34-37>ventania E12-15>peito D34-37>criancas D6-9>porta`,{ventos:[{x:14,y:4,w:8,h:33,forca:0,ligado:200,parado:120,fase:0,sobe:!0}]}),U(`fole`,`criancas`,`O quarto das crianças`,54,24,`
    .,2,3,50,16 =,10,16,5 =,16,13,5 K,18,12 =,26,16,5 K,28,15 K,34,18 x,40,3,2,16 J,47,18 c,50,18`,`E15-18>forja`,{todas:3,ventos:[{x:4,y:3,w:34,h:16,forca:220,fase:0,...Cv}]}),U(`fole`,`peito`,`O peito do Fole`,76,22,`.,2,3,72,15 *,30,17 E,48,17 =,20,14,6 =,52,14,6 Q,55,13`,`E14-17>boca D14-17>forja`),U(`fole`,`chamine`,`A chaminé`,32,54,`
    .,2,3,28,47 =,14,44,6 =,8,38,6 =,15,32,6 =,8,26,6 =,15,20,6 =,8,14,6 #,0,8,9,2 =,10,11,4 =,15,8,3 c,24,49 J,27,49`,`E4-7>borralho!F D46-49>boca`),U(`fole`,`porta`,`A porta de cera`,64,26,`
    .,2,2,60,20 #,18,16,46,10 #,34,2,3,14 W,34,12,3,4 .,34,3,3,4 =,38,13,4 =,43,10,4 =,38,7,4 c,10,21 L,56,15`,`E18-21>forja D12-15>cais!BF`)],Tv=(e,t,n,r,i=300,a=0)=>({x:e,y:t,w:n,tipo:`boia`,amp:r,per:i,fase:a}),Ev=[U(`cortica`,`cais`,`O cais`,76,44,`
    .,2,2,72,36 #,0,26,10,2 #,0,14,10,2 |,12,14,12,35 #,62,16,14,2 x,62,2,2,14 K,69,15 |,49,17,12,35 B,28,37 Y,38,37
    #,49,24,1,14 #,42,24,1,14 #,42,23,7,1 .,45,23,2,1 =,43,33,4 =,45,29,4 =,43,26,3 J,44,37 C,66,37 c,6,25`,`E34-37>canal E22-25>estante E10-13>porta D34-37>boias D12-15>conselho`,{atalho:`conselho`}),U(`cortica`,`boias`,`As boias de cortiça`,82,26,`
    .,2,2,78,16 #,0,16,14,10 ~,14,20,10,4 .,14,16,10,4 #,24,11,10,15 ~,34,20,12,4 .,34,11,12,9 #,46,9,8,17 ~,54,20,12,4 .,54,9,12,11 #,66,16,16,10 c,30,10 U,40,6 M,70,15 Q,49,8`,`E12-15>cais D12-15>relogio`,{moveis:[Tv(18,11,4,5),Tv(36,10,3,7,340,60),Tv(41,9,3,7,340,200),Tv(56,9,4,9,360),Tv(62,12,3,5,300,120)]}),U(`cortica`,`relogio`,`A torre do relógio`,52,46,`
    .,2,3,48,35 #,0,16,12,2 #,40,10,12,2 =,16,35,5 =,32,35,5 =,14,17,5 =,34,11,4 O,24,37 c,8,15 U,24,20 Q,37,10`,`E34-37>boias E12-15>conselho D34-37>porao D6-9>mirante`,{moveis:[Tv(20,15,4,20,620),Tv(26,12,4,22,620,310),Tv(14,24,3,8,320)]}),U(`cortica`,`conselho`,`O Conselho dos Anéis`,82,22,`.,2,3,78,15 *,36,17 E,56,17 =,20,15,9 =,23,12,3 =,48,15,9 C,66,17`,`E14-17>cais D14-17>relogio`),U(`cortica`,`porao`,`O porão do orvalho`,60,26,`
    .,2,3,56,17 o,20,3,3,17 ~,30,18,16,6 .,30,14,16,4 #,37,3,3,18 c,12,19 c,26,19 Z,50,19 Q,9,19`,`E16-19>relogio D16-19>jardim!S`),U(`cortica`,`mirante`,`O mirante virado`,60,32,`
    .,2,2,56,24 #,28,8,32,18 V,12,25 c,20,25 c,50,7 O,46,7`,`E22-25>relogio D4-7>limiar!V`,{dicas:[{x:12,y:22,acao:`mover`,texto:`a flor vira o mundo por quatro segundos`}]})],ey=[U(`sereno`,`jardim`,`O jardim coberto`,70,42,`
    .,2,2,66,36 #,0,26,10,2 |,12,26,10,35 #,56,16,14,2 x,56,2,2,14 K,63,15 |,43,17,12,35 B,26,37 Y,34,37 c,6,25 C,38,37 o,36,28,4,2 =,30,30,11 Q,38,29 =,30,33,4`,`E34-37>mergulho E22-25>porao D34-37>nevoeiro D12-15>ama`,{atalho:`ama`}),U(`sereno`,`nevoeiro`,`O nevoeiro`,76,22,`
    .,2,2,72,18 #,0,16,10,6 #,66,16,10,6 w,10,19,56,1 =,13,16,4 =,20,14,4 =,27,16,3 =,33,14,4 =,40,16,3 =,46,17,4 =,53,15,4 =,60,16,3 =,33,11,4 c,35,10 b,10,18,56,1 U,43,9 Q,34,10`,`E12-15>jardim D12-15>saleta`),U(`sereno`,`saleta`,`A sala de visitas`,52,44,`
    .,2,3,48,35 #,0,16,12,2 #,40,10,12,2 =,6,35,7 =,15,32,8 =,25,29,9 =,16,26,7 =,8,23,6 =,16,20,8 =,13,17,3 =,27,17,7 =,34,14,5 =,37,12,3 c,28,28 O,30,37 Q,30,16`,`E34-37>nevoeiro E12-15>ama D34-37>quarto D6-9>teto`),U(`sereno`,`quarto`,`O quarto pequeno`,46,24,`.,2,3,42,16 V,14,18 #,24,3,2,2 X,30,3 #,34,3,2,2 c,40,18 =,34,15,6`,`E15-18>saleta`,{exige:{X:`V`}}),U(`sereno`,`ama`,`A cadeira da Ama`,76,22,`.,2,3,72,15 *,34,17 E,50,17 =,20,15,6 b,22,12,4,1`,`E14-17>jardim D14-17>saleta`),U(`sereno`,`teto`,`A sala de cabeça para baixo`,70,24,`
    .,2,3,66,17 #,0,16,16,8 #,54,16,16,8 w,16,19,38,1 #,24,6,2,14 V,12,15 =,32,14,6 V,34,13 V,57,15 J,48,3 #,52,3,1,1`,`E12-15>saleta D12-15>limiar!V`,{exige:{J:`V`}})],ty=[U(`copa`,`limiar`,`O limiar da copa`,64,34,`
    .,2,3,60,25 #,0,16,12,2 |,13,16,12,25 B,34,27 Q,48,27 c,6,15 =,44,24,8 M,26,27`,`E24-27>mirante E12-15>teto D24-27>ciranda`),U(`copa`,`ciranda`,`A ciranda`,88,26,`
    .,2,2,84,18 #,0,16,14,10 #,74,16,14,10 w,14,19,60,1 #,26,2,5,4 #,44,2,5,2 =,36,15,4 =,60,16,4 c,38,14 U,54,10 .,79,0,5,2 Q,37,14`,`E12-15>limiar D12-15>portal C79-83>samaras@76,15,-1`,{avessos:[{x:18,y:2,w:14,h:18},{x:42,y:2,w:15,h:18}],ventos:[{x:78,y:0,w:7,h:16,forca:0,ligado:1,parado:0,fase:0,sobe:!0}]}),U(`copa`,`samaras`,`O descanso das sâmaras`,46,22,`.,2,3,42,14 .,22,17,5,5 x,34,3,2,14 J,39,16 c,42,16 =,8,14,6`,`B22-26>ciranda@19,16,-1`,{quieto:3600,dicas:[{x:12,y:11,acao:`mover`,texto:`ou não. ficar.`}]}),U(`copa`,`portal`,`A porta das sete lamparinas`,64,24,`.,2,3,60,15 x,44,3,3,15 B,16,17 c,8,17 Q,30,17`,`E14-17>ciranda D14-17>berco`,{porta:4}),U(`berco`,`berco`,`O Berço`,96,40,`.,2,2,92,32 =,20,31,8 =,68,31,8 =,29,28,8 =,59,28,8 =,40,25,16 J,48,24`,`E30-33>portal`)],ny={A:{nome:`Asa de Sâmara`,acao:`pulo`,texto:`segure na queda para abrir a asa`},G:{nome:`Raiz-Gancho`,acao:`especial`,texto:`perto de um nó de madeira: ser puxada até ele`},B:{nome:`Brasa Lançada`,acao:`especial`,texto:`gasta 30 de Brasa: derrete cera e queima palha`},U:{nome:`Unha de Casca`,acao:`mover`,texto:`contra a madeira nua: agarrar, subir e descer`},F:{nome:`Fôlego`,acao:`pulo`,texto:`de novo, no ar: mais três blocos`},S:{nome:`Seiva Grossa`,acao:`mover`,texto:`mergulhar na seiva e atravessar o orvalho denso`},V:{nome:`Avesso`,acao:`mover`,texto:`tocar uma flor-avessa: quatro segundos andando no teto`}},ry={raso:{nome:`O Raso`,monte:10,osso:`#8C8478`,noite:`#2B2733`,x:0,y:0,raiz:`cova`},raizame:{nome:`Raizame`,monte:10,osso:`#B98A4A`,noite:`#4A2E1F`,dom:`A`,x:282,y:18,raiz:`soleira`},veredas:{nome:`Veredas Suspensas`,monte:25,osso:`#7FA650`,noite:`#12474F`,dom:`G`,x:250,y:130,raiz:`canoa`},palhal:{nome:`Palhal`,monte:30,osso:`#C98A1B`,noite:`#8E2F1B`,dom:`B`,x:500,y:130,raiz:`mastro`},matrizes:{nome:`Salão das Matrizes`,monte:40,osso:`#C9B48A`,noite:`#5B1F3A`,dom:`U`,x:700,y:10,raiz:`vestibulo`},fole:{nome:`O Fole`,monte:50,osso:`#B03A5B`,noite:`#2A2F3A`,dom:`F`,x:830,y:120,raiz:`boca`},cortica:{nome:`Cidade de Cortiça`,monte:50,osso:`#9C5A3C`,noite:`#2F5D50`,dom:`S`,x:330,y:230,raiz:`cais`},sereno:{nome:`Sereno Velho`,monte:60,osso:`#C7D3D6`,noite:`#6F8FA0`,dom:`V`,x:0,y:240,raiz:`jardim`},copa:{nome:`Copa Funda`,monte:80,osso:`#E5B52E`,noite:`#6E4BA3`,x:640,y:250,raiz:`limiar`},berco:{nome:`O Berço`,monte:80,osso:`#EFE3C8`,noite:`#8C8478`,x:880,y:262,raiz:`berco`}},iy=[{id:`cova`,nome:`A cova`,mapa:[`######....................................`,`######....................................`,`######....................................`,`######....................................`,`######....................................`,`######....................................`,`######....................................`,`######........................../#########`,`######..................##################`,`######..................##################`,`######..................##################`,`######.......===....######################`,`######..............######################`,`######...I..........######################`,`##########################################`,`##########################################`,`##########################################`],saidas:[{lado:`D`,de:0,ate:6,para:`galhadas`,entrada:`oeste`}],entradas:{leste:[39,6,-1]},dicas:[{x:9.5,y:11,acao:`mover`,texto:`andar`},{x:17.5,y:11,acao:`pulo`,texto:`segure para ir mais alto`}]},{id:`galhadas`,nome:`Campo das galhadas`,mapa:[`..................................................................`,`..................................................................`,`..................................................................`,`..................................................................`,`..................................................................`,`..................................................################`,`...............................................S..################`,`..................................................################`,`..............................................S...################`,`..................................................################`,`...............................................S..################`,`######\\...............................................GG..........`,`#######\\.................../######\\...........S.......GG..........`,`########\\................./########\\..................GG..........`,`#########\\......P....M.../##########\\....B.....H...c..GG...C......`,`##################################################################`,`##################################################################`,`##################################################################`],saidas:[{lado:`E`,de:0,ate:10,para:`cova`,entrada:`leste`},{lado:`D`,de:11,ate:14,para:`redemoinhos`,entrada:`oeste`},{lado:`D`,de:0,ate:4,para:`sinos`,entrada:`alto`}],entradas:{oeste:[2,10,1],leste:[63,14,-1],alto:[63,4,-1]},dicas:[{x:21,y:11.5,acao:`ataque`,texto:`podar, três vezes seguidas`,precisa:`podao`},{x:41,y:11.5,acao:`cima`,texto:`descansar e gravar`}]},{id:`redemoinhos`,nome:`Os redemoinhos`,mapa:[`..................................................................`,`..................................................................`,`..................................................................`,`..................................................................`,`..................................................................`,`..................................................................`,`..................................................................`,`..................................................................`,`..............................U...................................`,`............................................................U.....`,`..................................................................`,`.................................M................................`,`......................../################...##........############`,`......................./#################...##........############`,`#########....############################...##........############`,`#########....############################...##........############`,`#########^^^^############################^^^##^^^^^^^^############`,`##################################################################`],saidas:[{lado:`E`,de:0,ate:13,para:`galhadas`,entrada:`leste`},{lado:`D`,de:0,ate:11,para:`sinos`,entrada:`baixo`}],entradas:{oeste:[2,13,1],leste:[63,11,-1]},ventos:[{x:25,y:4,w:14,h:8,forca:-640,ligado:150,parado:80,fase:0},{x:46,y:2,w:9,h:14,forca:430,ligado:130,parado:90,fase:40}],dicas:[{x:28,y:9,acao:`esquiva`,texto:`a esquiva corta o vento`}]},{id:`sinos`,nome:`Poço dos sinos`,mapa:`##########......................##,##########......................##,##########......................##,##########......................##,##########......................##,##########......................##,##########......................##,##########......................##,.....RR.........................##,.....RR.........................##,.....RR...........................,.....RR...........................,##########........................,##########........................,##...........====.........########,##........................########,##..............................##,##.................====.........##,##..............................##,##..............................##,##........=====.................##,##....S.........................##,##..............................##,##.....S........................##,##..............................##,##....S.........................##,##..............................##,##......................U.......##,######..........................##,##......S.......................##,##...........S..................##,##................S.............##,##....................====......##,##..............................##,##..............................##,##............====..............##,##..............................##,................................##,........====....................##,................................##,.........................H...c..##,##################################,##################################,##################################`.split(`,`),saidas:[{lado:`E`,de:37,ate:40,para:`redemoinhos`,entrada:`leste`},{lado:`D`,de:10,ate:13,para:`beira`,entrada:`oeste`},{lado:`E`,de:8,ate:11,para:`galhadas`,entrada:`alto`}],entradas:{baixo:[3,40,1],leste:[30,13,-1],alto:[3,11,1]},dicas:[{x:23.5,y:29,acao:`enganche`,texto:`no ar, acima do sino`,precisa:`podao`},{x:8.5,y:10,acao:`carga`,texto:`segure e solte: Colheita`,precisa:`podao`}]},{id:`beira`,nome:`A beira`,mapa:[`..................................................`,`..................................................`,`..................................................`,`..................................................`,`..................................................`,`..................................................`,`..................................................`,`..................................................`,`..................................................`,`..................................................`,`..................................................`,`.........B........................................`,`################\\.................................`,`#################\\...............C................`,`##################\\..c.M.../##########............`,`######################################............`,`######################################............`,`######################################............`],saidas:[{lado:`E`,de:0,ate:11,para:`sinos`,entrada:`leste`},{lado:`B`,de:38,ate:49,para:`clareira`,entrada:`alto`}],entradas:{oeste:[2,11,1],fundo:[36,13,-1]},dicas:[{x:9,y:8.5,acao:`cima`,texto:`descansar e gravar`}]}],ay=C0(iy[4],`#,46,13,4,5`,`D9-12>borralho!A`),oy=[iy[0],C0(iy[1],`Q,55,4`,``),iy[2],C0(iy[3],`Q,24,31`,``),ay,U(`raso`,`borralho`,`O borralho`,74,26,`
    .,2,2,70,19 #,0,15,12,8 =,14,18,5 #,52,15,22,8 =,58,12,5 Q,60,11 V,32,20 M,24,20 c,48,20 H,42,20 U,64,10 .,31,0,5,2`,`E11-14>beira D11-14>chamine!F C31-35>bosque@28,20,1!V`,{exige:{Q:`F`}}),U(`raso`,`bosque`,`O bosque pendurado`,44,22,`
    .,2,2,40,14 .,18,16,5,6 #,30,13,12,3 J,38,12 c,34,12 c,8,15 S,14,11`,`B18-22>borralho@15,15,-1`,{monte:40})],sy=Object.fromEntries([...oy,...vv,...yv,...bv,...Sv,...wv,...Ev,...ey,...ty].map(e=>[e.id,function(e){let t=w0[e.id],n=(T0[e.id]??``).split(/\s+/).filter(Boolean).map(e=>{let t=/^([a-z]+)(?:=([a-z0-9-]+))?@(\d+),(\d+)(?:!([A-Z|]+))?$/.exec(e);if(!t)throw Error(`objeto mal escrito: ${e}`);return{tipo:t[1],...t[2]?{nome:t[2]}:{},c:+t[3],l:+t[4],...t[5]?{precisa:t[5]}:{}}});if(!t&&!n.length)return e;let r=e.mapa.map((t,n)=>[...t].map((t,r)=>t===`J`&&E0.includes(`${e.id}:${r},${n}`)?`.`:t).join(``));return t&&(r=x0(r.map(e=>e+`#`.repeat(t[0])),t[1])),{...e,mapa:r,...n.length?{postos:n}:{}}}(e)])),cy=()=>({podao:!1,quebrados:[],visitadas:[],braseiro:null,vida:5,passos:0,dons:``,achados:[],niveis:[],fogueiras:{},marcas:[],brasa:0,carocos:0,mortos:[],chefes:[],muda:null,arvores:[],usados:{},compras:[],vestidos:{},reserva:[],postos:[``,``],fio:0,plantados:0,sobra:0}),ly=e=>e2(e,`lasca`),uy=e=>5+Math.floor(ly(e)/4),dy=(e,t)=>e.fogueiras[t.regiao??`raso`]??0,fy=(e,t)=>new a1(sy[t],e.quebrados,((e,t)=>(t.porta?Object.keys(e.fogueiras).length>=t.porta:e.niveis.includes(t.id))?1:0)(e,sy[t]),dy(e,sy[t])),py=Object.values(sy).flatMap(e=>new a1(e).coisas),my=Object.fromEntries(py.map(e=>[e.id,e.tipo])),hy=Object.fromEntries(py.filter(e=>e.nome).map(e=>[e.id,e.nome])),gy=9,_y=class{g;inimigos=[];tiros=[];soltos=[];combate=0;nTiro=0;semente=7;sala;alvos=[];p;cena=null;eventos=[];nevoa=0;acende=0;parada=0;espAntes=!1;queimando=new Map;cantou=[];pausa=0;relogio=0;firmeX=0;firmeY=0;pausaDeImpacto=!0;m=x1;vulto=null;toco=null;fogos=[];flores=[];bombas=[];escudo=0;ardor=0;acertos=0;resto=0;artes=[!1,!1];faiscou=-1;gastou=-1;constructor(e=cy()){this.g=e,this.renascer()}atualizar(){o2(this.g),this.m=a2(this.g),this.p&&(this.p.m=this.m),this.g.vida=Math.min(this.g.vida,uy(this.g)),this.florir()}emBrasa(){return this.ardor>0||this.g.brasa>=this.m.emBrasa}brilho(){return(this.emBrasa()?1.5:1)*this.m.atrai}avisa=(e,t=0)=>{this.eventos.push({t:`mov`,a:e,v:t})};inicio(){let e=this.g.braseiro??`cova:`,t=e.split(`:`)[0],n=fy(this.g,t in sy?t:`cova`),r=n.coisas.find(t=>t.id===e)??n.coisas.find(e=>e.tipo===`inicio`)??n.coisas[0];return[n.ficha.id,r.x,r.y]}renascer(){let[e,t,n]=this.inicio();this.g.vida=uy(this.g),this.entrar(e,t,n,1)}morrer(){let e=this.g,t=this.sala.ficha.arena;e.muda&&(e.arvores.push({...e.muda,carocos:Math.ceil(e.muda.carocos/2),usada:!1}),e.arvores.length>12&&e.arvores.shift()),e.muda=t?{sala:t.sala,x:(t.c+.5)*64,y:(t.l+1)*64,carocos:Math.floor(e.carocos*this.m.muda)}:{sala:this.sala.ficha.id,x:this.firmeX,y:this.firmeY,carocos:Math.floor(e.carocos*this.m.muda)},e.carocos=0,e.brasa=0,e.mortos=[],e.arvores.forEach(e=>{e.usada=!1}),this.renascer()}povoar(){this.inimigos=[],this.tiros=[],this.soltos=[];let e=this.sala.ficha;for(let t of this.sala.coisas)if(t.tipo in hv&&!this.g.mortos.includes(t.id)&&!this.g.chefes.includes(t.id)&&this.inimigos.push(ev(t.tipo,t.id,t.x,t.y,hv[t.tipo])),t.tipo===`monte`&&!this.g.quebrados.includes(t.id))for(let n=0;n<5;n++)this.soltos.push({x:t.x-24+n*12,y:t.y,vx:0,vy:0,v:Math.round((e.monte??ry[e.regiao??`raso`].monte)/5),t:60,id:`${t.id}:${n}`,chao:!0});this.soltos=this.soltos.filter(e=>!this.g.quebrados.includes(e.id)),this.sala.fechadaE=!1,this.sala.fechadaD=!!e.arena&&this.inimigos.some(e=>e.tipo===`aceiro`)}entrar(e,t,n,r){this.sala=fy(this.g,e),this.sala.mergulha=this.g.dons.includes(`S`),this.alvos=function(e){let t=[],n=new Set,r=(e,n,r,i,a,o,s,c={})=>t.push({id:e,tipo:n,x0:r,y0:i,x1:a,y1:o,vida:s,vidaMax:s,armadura:!1,eterno:!1,ultimo:-1,volta:0,...c});for(let t of e.coisas)t.tipo===`marco`&&r(t.id,`marco`,t.x-24,t.y-120,t.x+24,t.y,60,{eterno:!0}),t.tipo===`alavanca`&&r(t.id,`alavanca`,t.x-26,t.y-92,t.x+26,t.y,1,{eterno:!0}),t.tipo===`sino`&&r(t.id,`sino`,t.x-30,t.y-58,t.x+30,t.y-4,1,{eterno:!0});for(let t=0;t<e.lins;t++)for(let i=0;i<e.cols;i++){let a=e.grupo(i,t);if(!a||a.tipo===8||a.tipo===12||a.tipo===22||a.tipo===21||n.has(a.id))continue;n.add(a.id);let o=a.blocos.map(e=>e[0]),s=a.blocos.map(e=>e[1]),c=a.tipo===6,l=a.tipo===20;r(a.id,c?`galho`:l?`falsa`:`raiz`,Math.min(...o)*64,Math.min(...s)*64,(Math.max(...o)+1)*64,(Math.max(...s)+1)*64,c?20:l?1:30,{armadura:!c&&!l})}return t}(this.sala),o2(this.g),this.m=a2(this.g),this.vulto=this.toco=null,this.fogos=[],this.bombas=[],this.flores=[],this.escudo=this.ardor=0,this.nevoa=this.acende=this.parada=0,this.queimando=new Map,this.cantou=[],this.p=t0(t,n,r,this.g.podao,this.g.dons,this.m),this.florir(),this.firmeX=t,this.firmeY=n,this.relogio=0,this.g.visitadas.includes(e)||this.g.visitadas.push(e),this.semente=7+this.g.passos*7919%0xf4243,this.povoar(),this.eventos.push({t:`sala`,id:e})}coisas(e){return this.sala.coisas.filter(t=>t.tipo===e)}ventoLigado(e){let t=this.sala.ficha.ventos[e],n=(this.relogio+t.fase)%(t.ligado+t.parado);return n<t.ligado?1:n>t.ligado+t.parado-40?1-(t.ligado+t.parado-n)/40:0}ladoDoVento(e){let t=this.sala.ficha.ventos[e];return t.vira&&Math.floor((this.relogio+t.fase)/(t.ligado+t.parado))%2?-1:1}sopra(e){let t=this.sala.ficha.ventos[e];return!t.estado||t.estado.includes(this.sala.estado)}corrente(){let e=this.p;return!!this.sala.ficha.ventos?.some((t,n)=>t.sobe&&e.x>t.x*64&&e.x<(t.x+t.w)*64&&e.y>t.y*64&&e.y-88<(t.y+t.h)*64&&this.sopra(n)&&this.ventoLigado(n)===1)}vento(){let e=this.p;if(e.esq>0)return 0;let t=0;return this.sala.ficha.ventos?.forEach((n,r)=>{!n.sobe&&this.sopra(r)&&e.x>n.x*64&&e.x<(n.x+n.w)*64&&e.y>n.y*64&&e.y-88<(n.y+n.h)*64&&this.ventoLigado(r)===1&&(t+=n.forca*this.ladoDoVento(r))}),t}passo(e){let t=this.p;if(this.g.passos++,this.cena){this.passoCena();return}if(function(e,t){t.pulo&&!e.pAntes&&(e.memPulo=8),t.ataque&&!e.aAntes&&(e.memAtaque=9),!t.ataque&&e.aAntes&&e.carga>=e.m.carga&&(e.soltar=!0),t.esquiva&&!e.eAntes&&(e.memEsquiva=8),e.pAntes=t.pulo,e.aAntes=t.ataque,e.eAntes=t.esquiva}(t,e),this.pausa>0){this.pausa--;return}this.relogio++;for(let e of this.alvos)e.eterno&&e.volta>0&&--e.volta===0&&(e.vida=e.vidaMax);this.moverChao(),this.virar(),this.especial(e);let n=t.gn;r0(t,this.sala,this.cicatrizar(e),this.avisa,this.vento(),this.corrente()),this.corpo(n),this.arte(e),this.nevoa=Math.max(0,Math.min(1,this.nevoa+(Math.abs(t.vx)>330?.012:-.016))),this.golpes(),this.golpesInimigos(),this.passoInimigos(),this.passoTiros(),this.passoCarocos(),this.esfriar(),this.cena||this.perigos(),this.cena||this.palha(),this.lugares(e),this.quietude(e)}prensa(e){let t=this.sala.ficha.prensas[e],n=(this.relogio+t.fase)%t.per;return n<t.per-68?0:n<t.per-60?(n-t.per+69)/9:n<t.per-20?1:(t.per-n)/20}prensaTreme(e){let t=this.sala.ficha.prensas[e],n=(this.relogio+t.fase)%t.per;return n>=t.per-104&&n<t.per-68}moverChao(){let e=this.sala,t=this.p,n=!t.avesso&&t.chao&&e.moveis.length?_1(e,t):void 0;for(let r of e.moveis){let i=r.f;if(i.tipo===`toco`)continue;let a=e.nivel?(i.nivel??0)*64:0;r.n+=Math.max(-5,Math.min(5,a-r.n)),r.d=i.tipo===`afunda`?r===n?Math.min(i.amp*64,r.d+1.9):Math.max(0,r.d-1.3):i.amp*64*(.5-.5*Math.cos(6.28318*(this.relogio+(i.fase??0))/i.per));let o=i.y*64+r.n+r.d,s=o-r.y;r.y=o,r===n&&(s>0||f1(e,t,t.x,o))&&(t.y=o)}e.ficha.prensas?.forEach((n,r)=>{let i=this.prensa(r),a=i===1,o=(this.relogio+n.fase)%n.per;o===n.per-60&&this.eventos.push({t:`prensa`,i:r}),e.baixar(r,a),i>0&&o<n.per-52&&t.x+18>n.x*64&&t.x-18<(n.x+n.w)*64&&t.y>n.y0*64&&t.y-74<(n.y0+(n.y1-n.y0)*i)*64&&t.y<=n.y1*64+2&&this.ferirNoCenario()})}virar(){let e=this.p,t=e.avesso>0,n=e.y-44;if(e.avesso>0&&e.avesso--,this.sala.ficha.avessos?.some(t=>e.x>t.x*64&&e.x<(t.x+t.w)*64&&n>t.y*64&&n<(t.y+t.h)*64)&&(e.avesso=Math.max(e.avesso,2)),e.dons.includes(`V`)&&e.avesso<210){for(let t of this.coisas(`flor`))if(Math.abs(t.x-e.x)<44&&Math.abs(t.y-30-n)<70){e.avesso=240;break}}t!==e.avesso>0&&(e.chao=!1,e.fora=99,e.subindo=e.plana=!1,e.parede=0,e.preso=e.puxa=0,this.eventos.push({t:`avesso`,sim:!t}))}especial(e){let t=this.p,n=!!e.especial&&!this.espAntes;if(this.espAntes=!!e.especial,!n||t.puxa>0||t.cura>0)return;let r=this.noPerto();if(r){(function(e,t,n){e.puxa=40,e.puxaX=t,e.puxaY=n+74,e.golpe=``,e.esq=0,e.plana=!1,e.parede=0,e.chao=!1,e.fora=99,e.subindo=!1,e.vx=e.vy=0,e.dir=Math.sign(t-e.x)||e.dir})(t,r.x,r.y-32),this.eventos.push({t:`mov`,a:`gancho`,v:0});return}if(!t.dons.includes(`B`)||t.preso>0)return;if(this.g.brasa<30){this.eventos.push({t:`semBrasa`});return}this.g.brasa-=30;let i=(t.avesso?-e.y:e.y)<-.5;this.lancar({tipo:`brasa`,x:t.x+(i?0:t.dir*26),y:t.y-46,vx:i?0:t.dir*900,vy:i?(t.avesso?1:-1)*900:0,g:0,r:15,dano:0,dono:`tardia`}),this.tiros[this.tiros.length-1].meu=!0,this.eventos.push({t:`brasa`})}noPerto(){let e=this.p;if(!e.dons.includes(`G`))return null;let t=null,n=1/0,r=e.y-46,i=e=>Math.floor(e/64);for(let a of this.coisas(`no`)){let o=a.x-e.x,s=a.y-32-r,c=Math.hypot(o,s);if(c>404||c<70||o*e.dir<-96)continue;let l=!0;for(let t=1,n=Math.ceil(c/30);t<n&&l;t++)l=!this.sala.solido(i(e.x+o*t/n),i(r+s*t/n));if(!l)continue;let u=c+(Math.sign(o)===e.dir?0:120)+(s>0?200:0);u<n&&(n=u,t=a)}return t}mudarNivel(e){let t=this.sala.ficha.id,n=this.sala;this.g.niveis=this.g.niveis.filter(e=>e!==t),e&&this.g.niveis.push(t);let r=fy(this.g,t);r.mergulha=n.mergulha,r.fechadaE=n.fechadaE,r.fechadaD=n.fechadaD,r.moveis=n.moveis,this.sala=r,this.eventos.push({t:`nivel`,id:t},{t:`gravar`})}trocarEstado(){let e=this.sala;this.sala=fy(this.g,e.ficha.id),this.sala.mergulha=e.mergulha,this.sala.moveis=e.moveis,this.eventos.push({t:`nivel`,id:e.ficha.id})}acionar(e){let t=this.sala.ficha,n=this.sala.coisas.filter(e=>e.tipo===`alavanca`||e.tipo===`pavio`).findIndex(t=>t.id===e.id);if(!t.ordem&&!t.todas){let t=!this.sala.nivel;this.eventos.push({t:`alavanca`,id:e.id,certa:!0}),(e.tipo===`alavanca`||t)&&this.mudarNivel(t);return}if(this.sala.nivel||this.cantou.includes(n))return;let r=!0;t.ordem&&((r=t.ordem[this.cantou.length]===n)||(this.cantou=t.ordem[0]===n?[n]:[])),r&&this.cantou.push(n),this.eventos.push({t:`alavanca`,id:e.id,certa:r}),this.cantou.length===(t.ordem?.length??t.todas)&&this.mudarNivel(!0)}tocadas(){let e=this.sala.coisas.filter(e=>e.tipo===`alavanca`||e.tipo===`pavio`),t=this.sala.ficha;return t.ordem||t.todas?(this.sala.nivel?e:this.cantou.map(t=>e[t])).map(e=>e.id):this.sala.nivel?e.map(e=>e.id):[]}palha(){let e=this.p,t=this.sala,n=Math.floor(e.x/64),r=Math.floor((e.y+2)/64);if(e.chao&&!e.avesso&&this.emBrasa()&&t.em(n,r)===13){let e=`${n},${r}`;!this.queimando.has(e)&&![...this.queimando.keys()].some(e=>Math.abs(+e.split(`,`)[0]-n)<3)&&(this.queimando.set(e,40),this.eventos.push({t:`esquentaPalha`,x:(n+.5)*64,y:r*64}))}for(let[e,t]of this.queimando){if(t>0){this.queimando.set(e,t-1);continue}let[n,r]=e.split(`,`).map(Number);this.queimando.delete(e),this.incendiar(n,r)}}incendiar(e,t){let n=this.sala.queimarPalha(e,t);n.length&&this.eventos.push({t:`palha`,blocos:n})}acendeu(e,t,n=!0){let r=Math.floor(e/64),i=Math.floor(t/64),a=this.sala.em(r,i);if(a===12&&n){let e=this.sala.grupo(r,i);return this.sala.quebrar(e.id),this.g.quebrados.push(e.id),this.eventos.push({t:`derreteu`,id:e.id,blocos:e.blocos},{t:`gravar`}),!0}if(a===13)return this.incendiar(r,i),!0;for(let n of this.coisas(`pavio`))if(Math.abs(n.x-e)<40&&Math.abs(n.y-40-t)<56&&!this.tocadas().includes(n.id))return this.eventos.push({t:`pavio`,id:n.id}),this.acionar(n),!0;return!1}quietude(e){let t=this.sala.ficha.quieto;!t||this.sala.nivel||this.cena||(this.parada=this.p.chao&&!e.x&&!e.y&&!e.pulo&&!e.ataque&&!e.esquiva&&!e.especial?this.parada+1:0,this.parada>=t&&this.mudarNivel(!0))}calma(){let e=this.sala.ficha.quieto;return e?this.sala.nivel?1:Math.min(1,this.parada/e):0}ferirNoCenario(){this.cena||this.p.inv>0||(this.g.sobra>0?this.g.sobra--:this.g.vida--,this.eventos.push({t:`dano`,vida:this.g.vida}),this.cena={tipo:`queda`,n:0,morte:this.g.vida<=0})}queimar(e){this.g.fogueiras[e]||(this.g.fogueiras[e]=1,this.p.vx=0,this.cena={tipo:`queima`,n:0},this.eventos.push({t:`queima`,regiao:e},{t:`gravar`}))}destinos(){return Object.values(sy).filter(e=>dy(this.g,e)===2&&this.g.visitadas.includes(e.id)).flatMap(e=>new a1(e).coisas.filter(e=>e.tipo===`veio`))}viajar(e){let t=e.id.split(`:`)[0];!this.cena&&this.destinos().some(t=>t.id===e.id)&&(this.entrar(t,e.x,e.y,1),this.cena={tipo:`troca`,n:gy,sala:t,entrada:``},this.eventos.push({t:`gravar`}))}sorte(){return this.semente=(Math.imul(this.semente,48271)>>>0)%0x7fffffff,this.semente/0x7fffffff}turno(e){return!e.turno&&this.inimigos.filter(e=>e.turno).length>=2?!1:(e.turno=!0,!0)}lancar(e){this.tiros.push({...e,n:++this.nTiro,t:0,meu:!1,ultimo:-1,evitado:!1}),this.eventos.push({t:`tiro`,tipo:e.tipo,x:e.x,y:e.y})}romper(e,t){let n=this.sala.em(e,t)===8?this.sala.grupo(e,t):null;return n?(this.sala.quebrar(n.id),this.g.quebrados.push(n.id),this.eventos.push({t:`rompeu`,id:n.id,blocos:n.blocos},{t:`gravar`}),!0):!1}forca(e){let t=this.m;return t.dano*(this.emBrasa()?t.forca:1)*(this.g.vida+this.g.sobra<=1?t.ultima:1)*(e===`colheita`?t.colheita:e===`enganche`?t.enganche:1)}abalar(e,t,n,r){for(let i of[...this.inimigos]){let a=hv[i.tipo].corpo(i);a&&Math.hypot((a.x0+a.x1)/2-e,(a.y0+a.y1)/2-t)<n&&this.ferir(i,`fagulhas`,r,!1,i.x,i.y-40)}}maisPerto(e,t,n){let r=null;for(let i of this.inimigos){let a=hv[i.tipo].corpo(i);if(!a)continue;let o=(a.x0+a.x1)/2,s=(a.y0+a.y1)/2,c=Math.hypot(o-e,s-t);c<n&&(n=c,r=[o,s])}return r}florir(){if(!this.m.flores){this.flores=[];return}if(this.flores.length)return;let e=this.sala;for(let t=4;t<e.cols-4;t+=9)for(let n=3+t*7%5;n<e.lins-1;n++)if(!e.solido(t,n)&&e.em(t,n+1)===1&&e.em(t,n)===0){this.flores.push({x:(t+.5)*64,y:(n+1)*64,usada:!1});break}}corpo(e){let t=this.p,n=this.m;if(this.escudo>0&&this.escudo--,t.gn!==e&&t.golpe===`poda1`&&n.gasto&&(this.gastou=this.g.brasa>=n.gasto?t.gn:-9,this.gastou>0&&(this.g.brasa-=n.gasto)),n.faisca&&t.golpe===`poda3`&&t.gt>=v1.poda3.de&&this.faiscou!==t.gn&&this.gastou===t.gn-2){this.faiscou=t.gn;let e=t.x+t.dir*70;this.eventos.push({t:`fagulhas`,x:e,y:t.y}),this.abalar(e,t.y-50,170,8)}if(n.rastro&&t.esq>0&&t.esq%4==0){let e=t.esq<13?this.fogos.at(-1):void 0;this.fogos.push({x:t.x,y:t.y,t:48,feriu:e&&e.feriu[0]!==`*`?e.feriu:[]})}for(let e of this.fogos)if(e.t--,e.feriu[0]!==`*`)for(let t of[...this.inimigos]){let n=hv[t.tipo].corpo(t);n&&!e.feriu.includes(t.id)&&n.x0<e.x+26&&n.x1>e.x-26&&n.y1>e.y-60&&n.y0<e.y&&(e.feriu.push(t.id),this.ferir(t,`fagulhas`,6,!1,e.x,e.y-30))}this.fogos=this.fogos.filter(e=>e.t>0);for(let e of this.bombas)--e.t===0&&(this.eventos.push({t:`estouro`,x:e.x,y:e.y}),this.abalar(e.x,e.y,150,18));this.bombas=this.bombas.filter(e=>e.t>0);for(let e of this.flores)!e.usada&&Math.abs(e.x-t.x)<36&&Math.abs(e.y-t.y)<60&&(e.usada=!0,this.esquenta(5),this.eventos.push({t:`flor`,x:e.x,y:e.y}));this.vulto&&--this.vulto.t<=0&&(this.vulto=null);let r=this.toco;if(r){r.t++;let e=r.chao-96;if(r.y<e){r.y=Math.min(e,r.y+10+r.t*2.4);for(let e of[...this.inimigos]){let t=hv[e.tipo].corpo(e);t&&!r.feriu.includes(e.id)&&t.x0<r.x+40&&t.x1>r.x-40&&t.y0<r.y+96&&t.y1>r.y&&(r.feriu.push(e.id),this.ferir(e,`fagulhas`,20,!1,r.x,t.y0))}r.y===e&&(this.sala.moveis.push({x0:r.x-40,x1:r.x+40,y:e,f:{x:0,y:0,w:1.25,tipo:`toco`,amp:0},d:0,n:0}),this.eventos.push({t:`toco`,x:r.x,y:r.chao,cai:!0}))}else r.t>480&&this.derrubarToco()}for(let e of this.eventos)if(e.t===`mov`&&e.a===`impacto`){this.eventos.push({t:`impacto`,x:t.x,y:t.y}),this.abalar(t.x,t.y-30,190,14);break}}derrubarToco(){this.toco&&(this.eventos.push({t:`toco`,x:this.toco.x,y:this.toco.chao,cai:!1}),this.toco=null,this.sala.moveis=this.sala.moveis.filter(e=>e.f.tipo!==`toco`))}arte(e){let t=this.p;[e.arte1,e.arte2].forEach((e,n)=>{let r=!!e&&!this.artes[n];this.artes[n]=!!e;let i=u0[this.g.postos[n]];!r||!i||t.preso>0||t.puxa>0||t.cura>0||(this.g.brasa<30?this.eventos.push({t:`semBrasa`}):i.faz(this)?(this.g.brasa-=30,this.eventos.push({t:`especial`,nome:this.g.postos[n],x:t.x,y:t.y})):this.eventos.push({t:`semLugar`}))})}noBraseiro(){return this.p.chao&&this.coisas(`braseiro`).some(e=>Math.abs(e.x-this.p.x)<130&&Math.abs(e.y-this.p.y)<60)}vestir(e){let t=function(e,t,n){let r=T1[t];if(!r||!r2(e).includes(t))return!1;let i=e.vestidos[r.encaixe],a=e.reserva.indexOf(t);return i===t?n?(delete e.vestidos[r.encaixe],!0):!1:!n&&a<0?!1:(e.vestidos[r.encaixe]=t,a>=0&&(i?e.reserva[a]=i:e.reserva.splice(a,1)),!0)}(this.g,e,this.noBraseiro());return t&&(this.atualizar(),this.eventos.push({t:`vestiu`,id:e},{t:`gravar`})),t}guardar(e){let t=function(e,t,n){if(!n||!r2(e).includes(t))return!1;let r=e.reserva.indexOf(t);return r>=0?(e.reserva.splice(r,1),!0):Object.values(e.vestidos).includes(t)||e.reserva.length>=e2(e,`alforje`)?!1:(e.reserva.push(t),!0)}(this.g,e,this.noBraseiro());return t&&this.eventos.push({t:`vestiu`,id:e},{t:`gravar`}),t}preparar(e,t){let n=this.g.postos;return n[t]===e?n[t]=``:(n[1-t]===e&&(n[1-t]=n[t]),n[t]=e),this.atualizar(),this.eventos.push({t:`vestiu`,id:e},{t:`gravar`}),!0}comprado(e,t,n){return e?(this.atualizar(),uy(this.g)>n&&(this.g.vida=uy(this.g)),this.eventos.push({t:`comprou`,id:t},{t:`gravar`}),!0):!1}comprar(e){let t=uy(this.g),n=function(e,t){let n=g0.find(e=>e.id===t);if(!n||v0(e,n))return{ok:!1,deu:[]};let r=_0(e,n);return e.compras.push(n.id),n.de===`quirera`?{ok:!0,deu:y0(e,r)}:(e.carocos-=r,{ok:!0,deu:[]})}(this.g,e);return this.comprado(n.ok,e,t)?n.deu:null}plantar(e){let t=uy(this.g),n=this.g.carocos,r=y0(this.g,e);return this.comprado(this.g.carocos<n,`plantio`,t),r}afiar(){var e;return this.comprado((e=this.g,!b0(e)&&(e.carocos-=xy[e.fio],e.fio++,!0)),`fio`,99)}falar(e){e===`barro`&&m0(this.g)&&e2(this.g,`cantiga`)>0&&(this.g.compras.push(p0),this.eventos.push({t:`acordou`},{t:`gravar`})),this.p.vx=0,this.eventos.push({t:`fala`,quem:e})}abrirPassagem(e){let t=this.p,n=this.sala;for(let r of[-1,1]){let i=Math.floor((t.x+r*50)/64),a=Math.floor((t.y-20)/64),o=n.em(i,a);if(o!==21&&o!==22||(o===21?!e2(this.g,`chave`):!e2(this.g,`apito`)||e.y>-.5))continue;let s=n.grupo(i,a);n.quebrar(s.id),this.g.quebrados.push(s.id),this.eventos.push({t:`abriu`,tipo:o===21?`tranca`:`terra`,id:s.id,blocos:s.blocos},{t:`gravar`})}}esquenta(e){let t=this.g.brasa;this.g.brasa=Math.max(0,Math.min(this.m.brasa,t+e)),t<this.m.emBrasa&&this.g.brasa>=this.m.emBrasa&&this.eventos.push({t:`emBrasa`})}esfriar(){this.inimigos.some(e=>e.estado===`avisar`||e.estado===`atacar`)&&(this.combate=180),this.ardor>0&&this.ardor--,this.m.ardor&&this.combate>0&&!this.lutando&&(this.ardor=300,this.eventos.push({t:`emBrasa`})),this.combate>0?this.combate--:this.g.brasa>70&&(this.g.brasa=Math.max(70,this.g.brasa-.05)),this.lutando=this.combate>0}lutando=!1;cicatrizar(e){let t=this.p;return!e.cura||!t.chao||t.golpe||t.esq||this.g.brasa<this.m.curaCusto||this.g.vida>=uy(this.g)?(t.cura=0,e):(++t.cura>=this.m.curaPassos&&(t.cura=0,this.g.brasa-=this.m.curaCusto,this.g.vida++,this.m.escudo&&(this.escudo=120,this.eventos.push({t:`escudo`,quebrou:!1})),this.eventos.push({t:`cura`,vida:this.g.vida})),{x:this.m.andaCura?e.x:0,y:0,pulo:!1,ataque:!1,esquiva:!1})}caixaTardia(){let e=this.p,t=e.esq>0?46:80;return{x0:e.x-16,x1:e.x+16,y0:e.y-t,y1:e.y-3}}atingir(e,t,n,r,i=!1){let a=this.p,o=17-a.esq;if(this.cena)return!1;if(a.esq>0&&o>=2&&o<=13)return n&&r()&&(this.esquenta(12),a.embalo=50,this.eventos.push({t:`perfeita`}),this.m.aparaCura&&this.acertos>=5&&this.g.vida<uy(this.g)&&(this.acertos=0,this.g.vida++,this.eventos.push({t:`cura`,vida:this.g.vida}))),!1;if(a.inv>0)return!1;if(this.escudo>0)return this.escudo=0,a.inv=30,this.eventos.push({t:`escudo`,quebrou:!0}),!0;if(a.cura>0&&(this.g.brasa=Math.max(0,this.g.brasa-this.m.curaCusto/2)),this.combate=180,function(e,t){let n=e.m.recuo,r=e.m.firme&&(e.carga>0||e.soltar||e.golpe===`colheita`);n>0&&(e.vx=t*400*n,e.vy=-430*Math.sqrt(n),e.lancada=12,e.chao=!1,e.fora=99,e.subindo=!1),r||(e.golpe=``,e.carga=0,e.soltar=!1),e.esq=0,e.noAr=!1,e.preso=0,e.cura=0,e.plana=!1,e.parede=0,e.puxa=0}(a,t),i)return this.g.brasa=Math.max(0,this.g.brasa-30*this.m.agua),this.eventos.push({t:`apagada`}),a.inv=30,!0;e>1&&(e+=this.m.pesado),a.inv=this.m.inv;let s=Math.min(e,this.g.sobra);return this.g.sobra-=s,this.g.vida=Math.max(0,this.g.vida-e+s),this.eventos.push({t:`ferida`,dano:e,vida:this.g.vida,dir:t}),this.pausaDeImpacto&&(this.pausa=6),this.g.vida<=0&&(this.cena={tipo:`queda`,n:0,morte:!0}),!0}passoInimigos(){let e=this,t=this.vulto?.p,n=t?{sala:this.sala,p:t,g:this.g,tiros:this.tiros,soltos:this.soltos,eventos:this.eventos,turno:t=>e.turno(t),sorte:()=>e.sorte(),lancar:t=>e.lancar(t),romper:(t,n)=>e.romper(t,n),brilho:()=>2}:this;for(let e of[...this.inimigos]){this.m.vigia&&e.estado===`avisar`&&e.t===0&&Math.sign(e.x-this.p.x)===-this.p.dir&&this.eventos.push({t:`vigia`,lado:-this.p.dir}),e.t++,e.brilho>0&&e.brilho--,hv[e.tipo].passo(e,n);let t=e.area,r=this.caixaTardia();t&&e.feriu!==e.n&&t.x0<r.x1&&t.x1>r.x0&&t.y0<r.y1&&t.y1>r.y0&&this.atingir(e.dano,Math.sign(this.p.x-e.x)||e.dir,e.t<=6,()=>e.evitado!==e.n&&(e.evitado=e.n,!0))&&(e.feriu=e.n)}}passoTiros(){let e=this.sala,t=this.caixaTardia(),n=e=>{e.t=9999,this.eventos.push({t:`tiroQuebra`,tipo:e.tipo,x:e.x,y:e.y})};for(let r of this.tiros){r.t++,r.vy+=r.g/60,r.x+=r.vx/60,r.y+=r.vy/60;let i=r.r*.75;if(r.tipo===`faisca`){let e=this.maisPerto(r.x,r.y,2200);if(e&&r.t>8){let t=Math.hypot(e[0]-r.x,e[1]-r.y)||1,n=Math.min(980,420+r.t*9);r.vx+=((e[0]-r.x)/t*n-r.vx)*.14,r.vy+=((e[1]-r.y)/t*n-r.vy)*.14}if(r.t>150){n(r);continue}}if(r.tipo===`labareda`){let t=Math.floor(r.x/64),i=Math.floor((r.y+24)/64),a=e.rampa(t,i)?e.yRampa(t,i,r.x):e.rampa(t,i-1)?e.yRampa(t,i-1,r.x):e.solido(t,i)||e.em(t,i)===2?i*64:0;if(this.acendeu(r.x,r.y,!1),e.em(t,i)===13&&this.incendiar(t,i),!a||r.t>46){n(r);continue}r.y=a-20,r.t%3==0&&this.fogos.push({x:r.x,y:a,t:24,feriu:[`*`]})}if(this.toco&&!r.meu&&Math.abs(r.x-this.toco.x)<40+i&&r.y>this.toco.y-i&&r.y<this.toco.chao)n(r);else if(r.tipo===`brasa`&&(this.acendeu(r.x+Math.sign(r.vx)*i,r.y+Math.sign(r.vy)*i)||r.t*Math.hypot(r.vx,r.vy)/60>896))n(r);else if(r.tipo!==`faisca`&&e.solido(Math.floor(r.x/64),Math.floor((r.y+(r.vy>0?i:-i))/64))||r.t>300||r.x<-99||r.x>e.w+99||r.y>e.h+99)n(r);else if(r.meu){let e=this.inimigos.find(e=>{let t=hv[e.tipo].corpo(e);return t&&!r.passou?.includes(e.id)&&r.x+i>t.x0&&r.x-i<t.x1&&r.y+i>t.y0&&r.y-i<t.y1});if(e){let t=l0[r.tipo]??30;this.ferir(e,t<30?`fagulhas`:`rebatida`,t,!1,r.x,r.y),r.tipo===`labareda`?(r.passou??=[]).push(e.id):n(r)}}else r.x+i>t.x0&&r.x-i<t.x1&&r.y+i>t.y0&&r.y-i<t.y1&&this.atingir(r.dano,Math.sign(r.vx)||1,!0,()=>!r.evitado&&(r.evitado=!0),r.tipo===`abafador`)&&n(r)}this.tiros=this.tiros.filter(e=>e.t<9999)}ferir(e,t,n,r,i,a){if(e.vida=Math.max(0,e.vida-n),r||(e.brilho=5),this.combate=180,this.eventos.push({t:`golpeou`,e,golpe:t,dano:n,aparado:r,x:i,y:a}),e.vida>0){r||hv[e.tipo].aoSofrer?.(e,t===`rebatida`||t===`fagulhas`?`poda1`:t,n,this);return}this.inimigos=this.inimigos.filter(t=>t!==e);let o=hv[e.tipo].carocos+e.carga*(e.tipo===`catador`?2:0);this.g.quebrados.push(...e.ids);for(let t=0;o>0;t++){let t=Math.min(o,o>24?5:o>9?2:1);o-=t,this.soltos.push({x:e.x,y:Math.min(e.y,e.y-e.h*.4),vx:(this.sorte()-.5)*420,vy:-260-this.sorte()*300,v:t,t:0,id:``,chao:!1})}this.m.frutos&&this.sorte()<.25&&this.soltos.push({x:e.x,y:e.y-30,vx:0,vy:-320,v:0,t:0,id:``,chao:!1,cura:!0}),this.eventos.push({t:`derrotado`,e}),e.tipo===`aceiro`?(this.g.chefes.push(e.id),this.sala.fechadaE=this.sala.fechadaD=!1,this.tiros=[],e.seq=3,e.vida=1,e.turno=!1,this.eventos.push({t:`chefe`,e,fase:`cai`},{t:`gravar`})):this.g.mortos.push(e.id)}golpesInimigos(){let e=this.p;if(!e.golpe)return;let t=e.golpe,n={...v1[t],...y1(t,this.m.alcance)};if(e.gt<n.de||e.gt>n.ate)return;let r=e.dir>0?e.x+n.x0:e.x-n.x1,i=e.dir>0?e.x+n.x1:e.x-n.x0,a=e.avesso?e.y-88-n.y1:e.y+n.y0,o=e.avesso?e.y-88-n.y0:e.y+n.y1,s=this.forca(t),c=null;for(let l of[...this.inimigos]){let u=hv[l.tipo].corpo(l);if(!u||l.ultimo===e.gn||u.x1<r||u.x0>i||u.y1<a||u.y0>o)continue;l.ultimo=e.gn;let d=Math.round(n.dano*s),f=hv[l.tipo].defesa?.(l,t,d,!!n.quebraArmadura)??{dano:d,aparado:!1};l.tipo===`aceiro`&&!f.aparado&&(this.g.usados[t]=(this.g.usados[t]??0)+1),f.aparado?t!==`enganche`&&(e.vx=-e.dir*260):(this.acertos=Math.min(5,this.acertos+1),this.esquenta((t===`colheita`?16:7)+this.m.brasaGolpe)),this.pausaDeImpacto&&(this.pausa=Math.max(this.pausa,n.pausa)),t===`enganche`&&!e.chao&&(c??=[(u.x0+u.x1)/2,u.y0-4]),this.ferir(l,t,f.dano,f.aparado,Math.max(u.x0,Math.min(u.x1,e.x+e.dir*70)),Math.max(u.y0,Math.min(u.y1,e.y-50)))}for(let n of this.tiros)n.meu||n.ultimo===e.gn||n.tipo===`abafador`||n.x+n.r<r||n.x-n.r>i||n.y+n.r<a||n.y-n.r>o||(n.ultimo=e.gn,n.tipo===`pratao`?t===`enganche`&&!e.chao?(c??=[n.x,n.y-n.r],n.t=9e3):(n.meu=!0,n.t=0,n.vx=e.dir*900,this.eventos.push({t:`rebateu`,x:n.x,y:n.y}),this.esquenta(7)):(n.t=9999,this.eventos.push({t:`tiroQuebra`,tipo:n.tipo,x:n.x,y:n.y})));c&&this.fincar(...c)}fincar(e,t){let n=this.p;(function(e,t,n){e.preso=e.m.prende,e.larga=e.m.soltaSo,e.rodou=e.noAr=!1,e.topo=n,e.presoX=t,e.presoY=n,e.vx=0,e.vy=0,e.golpe=``,e.aereos=0,e.subindo=!1,e.esqRec=0,e.enganches++,e.folego=!1,e.plana=!1})(n,e,t),this.m.flor&&this.bombas.push({x:e,y:t,t:60}),n.enganches===3&&(this.eventos.push({t:`fagulhas`,x:n.x,y:n.y}),this.abalar(n.x,n.y,230,12))}passoCarocos(){let e=this.p,t=this.sala,n=this.g,r=e=>Math.floor(e/64);this.soltos=this.soltos.filter(i=>{if(i.t++,!i.chao){i.vy+=25;let e=i.x+i.vx/60;t.solido(r(e),r(i.y-8))?i.vx*=-.5:i.x=e;let n=i.y+i.vy/60,a=r(n);i.vy>0&&(t.solido(r(i.x),a)||t.em(r(i.x),a)===2&&i.y<=a*64+1)?(i.y=a*64,i.vy*=-.35,i.vx*=.5,Math.abs(i.vy)<60&&(i.chao=!0)):i.vy>0&&t.rampa(r(i.x),a)&&n>=t.yRampa(r(i.x),a,i.x)?(i.y=t.yRampa(r(i.x),a,i.x),i.chao=!0):i.y=n}if(this.m.ima&&i.t>16){let t=e.x-i.x,n=e.y-40-i.y,r=Math.hypot(t,n);r<320&&(i.chao=!0,i.x+=t/r*Math.min(r,11),i.y+=n/r*Math.min(r,11))}if(i.y>t.h+80)return!1;if(i.t<16||Math.abs(i.x-e.x)>46||i.y<e.y-100||i.y>e.y+14)return!0;if(i.cura)return n.vida<uy(n)&&n.vida++,this.eventos.push({t:`cura`,vida:n.vida}),!1;this.resto+=i.v*(this.m.carocos-1);let a=Math.floor(this.resto+1e-6);return this.resto-=a,n.carocos+=i.v+a,i.id&&n.quebrados.push(i.id),this.eventos.push({t:`caroco`,v:i.v,x:i.x,y:i.y}),!1});let i=n=>n.sala===t.ficha.id&&Math.abs(n.x-e.x)<44&&Math.abs(n.y-e.y)<70;n.muda&&i(n.muda)&&(n.carocos+=n.muda.carocos,n.brasa=Math.max(n.brasa,30),this.eventos.push({t:`muda`,x:n.muda.x,y:n.muda.y},{t:`gravar`}),n.muda=null);for(let e of n.arvores)i(e)&&(e.carocos&&=(n.carocos+=e.carocos,this.eventos.push({t:`caroco`,v:e.carocos,x:e.x,y:e.y-60},{t:`gravar`}),0),!e.usada&&n.vida<uy(n)&&(e.usada=!0,n.vida++,this.eventos.push({t:`arvore`,x:e.x,y:e.y},{t:`cura`,vida:n.vida})))}golpes(){let e=this.p;if(!e.golpe)return;let t=v1[e.golpe],n=e.golpe;if(!(e.gt<t.de||e.gt>t.ate)){for(let{a:r,dano:i,aparado:a}of s0(this.alvos,n,e.gn,e.x,e.avesso?e.y-88-t.y0-t.y1:e.y,e.dir,this.forca(n),this.m.alcance)){let o=Math.max(r.x0,Math.min(r.x1,e.x+e.dir*70)),s=Math.max(r.y0,Math.min(r.y1,e.y-50));if(this.eventos.push({t:`acerto`,golpe:n,alvo:r,dano:i,aparado:a,x:o,y:s}),this.pausaDeImpacto&&(this.pausa=Math.max(this.pausa,t.pausa)),r.tipo===`alavanca`&&this.acionar(this.sala.coisas.find(e=>e.id===r.id)),r.vida<=0){let e=this.sala.quebrar(r.id);if(this.g.quebrados.push(r.id),r.tipo!==`falsa`)for(let e=0;e<3;e++)this.soltos.push({x:(r.x0+r.x1)/2,y:r.y1-70,vx:(this.sorte()-.5)*300,vy:-260,v:1,t:0,id:``,chao:!1});this.eventos.push({t:`quebrou`,alvo:r,blocos:e},{t:`gravar`})}if(a&&(e.vx=-e.dir*260),n===`enganche`&&!e.chao){this.fincar((r.x0+r.x1)/2,r.y0-4);break}}this.alvos=this.alvos.filter(e=>e.vida>0)}}perigos(){let e=this.p,t=this.sala,n=e.x-e.w/2+8,r=e.x+e.w/2-8,i=e=>Math.floor(e/64),a=!1,o=t.em(i(e.x),i(e.y-30))===16||t.em(i(e.x),i(e.y-6))===16;for(let o=i(e.y-e.h+8);o<=i(e.y-1);o++)for(let s=i(n);s<=i(r);s++)t.em(s,o)===5&&e.y>o*64+22&&(a=!0);if(a||o)o&&(this.g.brasa=Math.max(0,this.g.brasa-20*this.m.agua)),e.inv=0,this.ferirNoCenario();else if(e.chao&&!e.avesso&&!(e.inv>0||e.esq>0&&17-e.esq>=2&&17-e.esq<=13)){let n=i(e.y+2),r=i(e.x-e.w/2-20),a=i(e.x+e.w/2+20);t.sobPrensa(i(e.x),n-1)||t.sobPrensa(r,n-1)||t.sobPrensa(a,n-1)||t.em(r,n)!==1||t.em(a,n)!==1||t.em(i(e.x),n)!==1||(this.firmeX=e.x,this.firmeY=e.y)}}podeQueimar(){let e=this.sala.ficha.regiao??`raso`,t=ry[e].dom;return!!t&&this.g.dons.includes(t)&&!this.g.fogueiras[e]}cimaAntes=!1;lugares(e){let t=this.p,n=this.sala,r=this.g;if(this.cena)return;let i=n.ficha.regiao??`raso`,a=!1;for(let o of n.coisas){if(yy(o.tipo)&&Math.abs(o.x-t.x)<50&&Math.abs(o.y-32-(t.y-44))<64&&!r.achados.includes(o.id)){let e=uy(r);if(r.achados.push(o.id),o.tipo===`especial`){let e=r.postos.indexOf(``);e>=0&&(r.postos[e]=o.nome)}this.atualizar(),uy(r)>e&&(r.vida=uy(r)),this.eventos.push({t:`achou`,tipo:o.tipo,...o.nome?{nome:o.nome}:{},x:o.x,y:o.y-32},{t:`gravar`})}if(o.tipo===`dom`&&Math.abs(o.x-t.x)<46&&Math.abs(o.y-t.y)<60&&!r.dons.includes(ry[i].dom)){let e=ry[i].dom;r.dons+=e,t.dons=r.dons,n.mergulha=r.dons.includes(`S`),t.vx=0,this.cena={tipo:`pega`,n:0},this.eventos.push({t:`dom`,dom:e},{t:`gravar`});return}if(o.tipo===`fogueira`&&Math.abs(o.x-t.x)<90&&Math.abs(o.y-t.y)<50&&t.chao&&e.y<-.5&&!t.golpe&&this.podeQueimar()&&(a=!0,++this.acende>=75)){this.acende=0,this.queimar(i);return}o.tipo===`veio`&&Math.abs(o.x-t.x)<46&&Math.abs(o.y-t.y)<50&&t.chao&&e.y<-.5&&!this.cimaAntes&&this.eventos.push({t:`veio`,aberto:dy(r,n.ficha)===2&&this.destinos().length>1});let s=Math.abs(o.x-t.x)<46&&Math.abs(o.y-t.y)<50;if(o.tipo===`pessoa`&&Math.abs(o.x-t.x)<80&&Math.abs(o.y-t.y)<50&&t.chao&&e.y<-.5&&!this.cimaAntes&&!t.golpe&&this.falar(o.nome),o.tipo===`podao`&&s&&!this.g.podao&&(this.g.podao=t.temPodao=!0,t.vx=0,this.cena={tipo:`pega`,n:0},this.eventos.push({t:`podao`},{t:`gravar`})),o.tipo===`braseiro`&&s&&t.chao&&e.y<-.5&&!t.golpe){for(let[e,t]of Object.entries(this.g.fogueiras))t===1&&(this.g.fogueiras[e]=2,this.eventos.push({t:`rebrota`,regiao:e}),e===i&&this.trocarEstado());this.g.braseiro=o.id,this.g.vida=uy(this.g),this.g.brasa=Math.max(this.g.brasa,70),this.g.sobra=+!!this.m.sobra,this.g.mortos=[],this.g.arvores.forEach(e=>{e.usada=!1}),this.povoar(),t.vx=0,this.cena={tipo:`descanso`,n:0},this.eventos.push({t:`descanso`,id:o.id},{t:`gravar`})}}this.abrirPassagem(e),a||(this.acende=0),this.cimaAntes=e.y<-.5;let o=Math.floor(t.x/64),s=Math.floor((t.y-1)/64),c=t.x<0?`E`:t.x>n.w?`D`:t.y-t.h<0&&t.y<0?`C`:t.y>n.h?`B`:``;if(!c)return;let l=n.ficha.saidas.find(e=>e.lado===c&&(c===`E`||c===`D`?s>=e.de&&s<=e.ate:o>=e.de&&o<=e.ate));l&&(this.cena={tipo:`troca`,n:0,sala:l.para,entrada:l.entrada})}passoCena(){let e=this.cena;if(e.n++,e.tipo===`troca`){if(e.n===gy&&e.entrada){let[t,n,r]=sy[e.sala].entradas[e.entrada],i=this.p.inv;this.entrar(e.sala,(t+.5)*64,(n+1)*64,r),this.p.inv=i,this.eventos.push({t:`gravar`})}else e.n>=18&&(this.cena=null)}else e.tipo===`queda`?e.n===20?(e.morte?(this.morrer(),this.eventos.push({t:`gravar`})):(this.sala=Object.assign(fy(this.g,this.sala.ficha.id),{mergulha:this.sala.mergulha,moveis:this.sala.moveis,fechadaE:this.sala.fechadaE,fechadaD:this.sala.fechadaD}),this.queimando=new Map,this.p={...t0(this.firmeX,this.firmeY,this.p.dir,this.g.podao,this.g.dons,this.m),inv:66},this.sala.ficha.mapa.some(e=>e.includes(`s`))&&this.eventos.push({t:`nivel`,id:this.sala.ficha.id})),this.eventos.push({t:`voltou`})):e.n>=34&&(this.cena=null):e.tipo===`queima`?e.n===110?(this.trocarEstado(),this.inimigos=[],this.tiros=[]):e.n>=200&&(this.cena=null):e.n>=(e.tipo===`pega`?90:50)&&(this.cena=null)}veu(){let e=this.cena;return e?e.tipo===`troca`?e.n<=gy?e.n/gy:2-e.n/gy:e.tipo===`queda`?e.n<8?0:e.n<=20?(e.n-8)/12:1-(e.n-20)/14:0:0}},vy=[`lasca`,`matriz`,`cantiga`,`mecha`,`resina`,`alforje`,`xale`,`tabua`,`chave`,`apito`,`enxerto`,`especial`,`rodopio`],yy=e=>vy.includes(e),by={lasca:{nome:`Lasca de cerne`,texto:`Quatro fazem uma Casca.`},mecha:{nome:`Pavio`,texto:`Dois pavios aumentam a Brasa em 20.`},resina:{nome:`Resina-mãe`,texto:`Mestre Lasca precisa dela para os melhores fios.`},alforje:{nome:`Alforje`,texto:`Leva um enxerto de reserva, que se troca em qualquer lugar.`},xale:{nome:`Xale dobrado`,texto:`Ainda guarda a forma de um colo.`},tabua:{nome:`Nome em entalhe`,texto:`Três entalhes, em três alturas.`},cantiga:{nome:`Parte da cantiga`,texto:`Falta quem a cante inteira.`},chave:{nome:`Chave de cortiça`,texto:`Boia. Alguém contou com isso.`},apito:{nome:`Apito de barro`,texto:`Na terra fofa, para cima: o tatu escuta.`},rodopio:{nome:`Rodopio`,texto:`Uma esquiva no ar a cada salto.`}},xy=[250,600,1100,1800],Sy=[0,1,1,2],Cy=[`Podão velho`,`Afiado`,`Curvo`,`Serrilhado`,`Cerne vivo`],wy=[10,14,18,22,26],Ty=[{em:500,da:`lasca:canteiro1`,texto:`uma lasca de cerne`},{em:1500,da:`petala-espessa`,texto:`o enxerto Pétala espessa`},{em:3e3,da:`lasca:canteiro2`,texto:`uma lasca de cerne`},{em:5e3,da:`desconto`,texto:`Dona Quirera passa a cobrar 20% menos`},{em:8e3,da:`lasca:canteiro3`,texto:`uma lasca de cerne`}],Ey=e=>Ty.filter(t=>e.plantados>=t.em).length,e2=(e,t)=>e.achados.filter(e=>my[e]===t).length+(t===`lasca`?e.compras.filter(e=>e.startsWith(`lasca:`)).length:0),t2=e=>e2(e,`resina`)-Sy.slice(0,e.fio).reduce((e,t)=>e+t,0),n2=(e,t)=>e.achados.filter(e=>my[e]===t).map(e=>hy[e]),r2=e=>[...new Set([...n2(e,`enxerto`),...e.compras.filter(e=>e in T1)])],i2=e=>[...new Set(n2(e,`especial`))];function a2(e){let t=b1();t.brasa=100+20*Math.floor(e2(e,`mecha`)/2),t.dano=wy[e.fio]/10,t.rodopio=e2(e,`rodopio`)>0;for(let n of Object.values(e.vestidos))n&&T1[n]?.faz(t);for(let[n,r]of Object.entries(E1(e.vestidos)))r>=2&&C1[n].faz2(t),r>=4&&C1[n].faz4(t);return t}function o2(e){let t=r2(e),n={};for(let[r,i]of Object.entries(e.vestidos))i&&t.includes(i)&&T1[i].encaixe===r&&(n[r]=i);e.vestidos=n,e.reserva=[...new Set(e.reserva)].filter(e=>t.includes(e)&&!Object.values(n).includes(e)).slice(0,e2(e,`alforje`));let r=i2(e);e.postos=[0,1].map(t=>r.includes(e.postos[t])&&e.postos.indexOf(e.postos[t])===t?e.postos[t]:``),a2(e).sobra||(e.sobra=0),e.brasa=Math.min(e.brasa,a2(e).brasa)}var s2=`Anis.Bento.Candeia.Damiana.Eloá.Firmino.Gameleira.Honório.Iaiá.Jovino.Lindaura.Malva.Nicanor.Odete.Paineira.Quitéria.Raimundo.Saturnina.Timbó.Umbelina.Vicente.Zulmira.Aroeira.Belarmino.Cidreira.Dorotéia.Epifânio.Faveira.Genciana.Hilário.Ingá.Juvenal.Losna.Mirindiba.Nazário.Olinda.Perpétua.Romão.Sucupira.Tarumã`.split(`.`),c2=e=>e.achados.filter(e=>my[e]===`tabua`).map(e=>+hy[e]);gn.enabled=!1;var G=`#14110F`,K=`#EFE3C8`,q=`#FF6B1A`,J=`#FFD08A`,l2=`#8FF5EA`,u2=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},Y=(e,t,n)=>e+(t-e)*n,d2=class{r;pos=[];cor=[];tipo=[];c=new V;constructor(e=u2(1)){this.r=e}get vazia(){return this.pos.length===0}entre(e,t){return e+(t-e)*this.r()}forma(e,t,n=0,r=0){let i=e.map(e=>new R(e[0],e[1])),a=pl.triangulateShape(i,[]);this.c.set(t);for(let t of a)for(let i of t)this.pos.push(e[i][0],-e[i][1],r),this.cor.push(this.c.r,this.c.g,this.c.b),this.tipo.push(n);return this}aspero(e,t=2.5,n=16){let r=[];return e.forEach((i,a)=>{let o=e[(a+1)%e.length],s=Math.max(1,Math.round(Math.hypot(o[0]-i[0],o[1]-i[1])/n));for(let e=0;e<s;e++)r.push([Y(i[0],o[0],e/s)+this.entre(-t,t),Y(i[1],o[1],e/s)+this.entre(-t,t)])}),r}talho(e,t,n,r,i,a,o=0){let s=Math.cos(r),c=Math.sin(r),l=i*this.entre(-.25,.25);return this.forma([[0,0],[n*.3,-i/2+l],[n*.65,-i/2],[n,0],[n*.6,i/2],[n*.25,i/2+l]].map(([n,r])=>[e+n*s-r*c,t+n*c+r*s]),a,0,o)}ramo(e,t,n,r={}){let i=[],a=[];if(e.forEach(([n,o],s)=>{let c=e[Math.max(0,s-1)],l=e[Math.min(e.length-1,s+1)],u=Math.atan2(l[1]-c[1],l[0]-c[0]),d=t[s]/2,f=r.amp??1.6;i.push([n-Math.sin(u)*(d+this.entre(-f,f)),o+Math.cos(u)*(d+this.entre(-f,f))]),a.push([n+Math.sin(u)*(d+this.entre(-f,f)),o-Math.cos(u)*(d+this.entre(-f,f))])}),this.forma([...i,...a.reverse()],n,r.riscos??0,r.z??0),r.talhos)for(let n=0;n<e.length-1;n++){let[i,a]=e[n],[o,s]=e[n+1],c=Math.hypot(o-i,s-a),l=Math.atan2(s-a,o-i);for(let e=0,u=c/16*(r.dens??1);e<u;e++){let e=this.r(),c=this.entre(-.32,.32)*t[n];this.talho(Y(i,o,e)-Math.sin(l)*c,Y(a,s,e)+Math.cos(l)*c,this.entre(9,26),l+this.entre(-.15,.15),this.entre(1.6,3.2),r.talhos,(r.z??0)+.2)}}return this}disco(e,t,n,r,i=0,a=0,o=1.5,s=30){return this.forma(Array.from({length:s},(r,i)=>[e+(n+this.entre(-o,o))*Math.cos(i/s*6.2832),t+(n+this.entre(-o,o))*Math.sin(i/s*6.2832)]),r,i,a)}geometria(){let e=new mo;return e.setAttribute(`position`,new Ca(new Float32Array(this.pos),3)),e.setAttribute(`cor`,new Ca(new Float32Array(this.cor),3)),e.setAttribute(`tipo`,new Ca(new Float32Array(this.tipo),1)),e}};function X(e,t,n,r,i=12){return Array.from({length:i+1},(a,o)=>{let s=o/i,c=1-s,l=i=>c**3*e[i]+3*c*c*s*t[i]+3*c*s*s*n[i]+s**3*r[i];return[l(0),l(1)]})}var Z=(e,t,n)=>Array.from({length:n},(r,i)=>Y(e,t,i/(n-1)));function f2(e,t){let n=0;e.forEach((t,r)=>{let i=e[(r+1)%e.length];n+=t[0]*i[1]-i[0]*t[1]});let r=n>0?1:-1;return e.map((n,i)=>{let a=e[(i+e.length-1)%e.length],o=e[(i+1)%e.length],s=Math.atan2(o[1]-a[1],o[0]-a[0]);return[n[0]+Math.sin(s)*t*r,n[1]-Math.cos(s)*t*r]})}var p2=Array.from({length:6},()=>new er(0,0,1,0));function m2(e={}){return new wl({side:2,transparent:e.alfa!==void 0,uniforms:{luz:{value:p2},risco:{value:new V(e.cor2??`#14110F`)},papel:{value:new V(K)},escura:{value:e.escura??.5},ilumina:{value:e.ilumina===!1?0:1},passoR:{value:e.passo??13},ang:{value:e.angulo??.5},alfa:{value:e.alfa??1},inverte:{value:+!!e.inverte}},vertexShader:`attribute vec3 cor; attribute float tipo; varying vec3 vCor; varying float vTipo; varying vec2 vP; varying vec2 vM;
      void main(){ vCor=cor; vTipo=tipo; vP=position.xy; vec4 m=modelMatrix*vec4(position,1.); vM=m.xy; gl_Position=projectionMatrix*viewMatrix*m; }`,fragmentShader:`precision highp float; varying vec3 vCor; varying float vTipo; varying vec2 vP; varying vec2 vM;
      uniform vec4 luz[6]; uniform vec3 risco, papel; uniform float escura, ilumina, passoR, ang, alfa, inverte;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float ruido(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float linhas(vec2 p, float a, float w){ vec2 d=vec2(cos(a),sin(a)); float u=dot(p,d), v=dot(p,vec2(-d.y,d.x))+ruido(p*.018)*9.; float q=abs(fract(v/passoR)-.5)*2.; float corte=smoothstep(.1,.45,ruido(vec2(u*.016,floor(v/passoR)*3.7))); float aa=max(fwidth(v/passoR)*2.,.02); return smoothstep(w*corte+aa, w*corte-aa, q); }
      void main(){
        vec3 c=vCor; float L=0.;
        if(ilumina>.5) for(int i=0;i<6;i++){ float d=distance(vM,luz[i].xy); L+=luz[i].w*pow(clamp(1.-d/luz[i].z,0.,1.),1.4); }
        L=min(L,1.);
        if(vTipo>1.5){ float w=clamp(L*.8-.26,0.,.26); if(w>.01) c=mix(c,papel,linhas(vP,ang+1.1,w)); }
        else if(vTipo>.5){ float w=clamp(escura*(1.-L*1.6),0.,.92); if(w>.01) c=mix(c,risco,linhas(vP,ang,w)); }
        if(inverte>.5) c=dot(c,vec3(.33))>.3?vec3(.078,.067,.059):papel;
        gl_FragColor=vec4(c,alfa); }`})}var h2=`#C69A62`,g2=`#E0A62C`,_2=`#C9A8E8`,v2=`#A9BE5A`,y2=`#B5613C`,b2=(e,t,n,r,i,a,o=0,s=6.283)=>{for(let c=0;c<r;c++){let l=o+s*c/r;e.talho(t,n,i+4,l,i*.56,G,.2+c*.01).talho(t+Math.cos(l)*2,n+Math.sin(l)*2,i-2,l,i*.38,c%2?a:K,.3+c*.01)}},x2=(e,t,n,r)=>e.disco(t,n,r,G,0,.2).disco(t,n,r*.84,h2,0,.3,r*.04).disco(t,n,r*.6,G,0,.4,.6).disco(t,n,r*.42,h2,0,.5,.6).disco(t,n,r*.2,G,0,.6,.4,10),S2=(e,t,n,r,i)=>{e.disco(t,n,r,G,0,.2).disco(t,n,r*.84,i,0,.3);for(let i=0;i<3;i++)e.talho(t-r*.5+i*r*.36,n-r*.55,r,1.5,r*.1,i?G:K,.4)},C2=(e,t,n,r=1)=>{e.forma(e.aspero([[-36,26],[-30,-6*r],[-4,-30*r],[38,-32],[22,-6],[30,4],[8,14],[10,24]],1.5,12),G,0,.1).forma([[-30,21],[-25,-4*r],[-2,-24*r],[30,-27],[14,-8],[21,3],[2,10],[3,19]],t,0,.2);for(let t=0;t<4;t++)e.ramo([[-26,18],[-4+t*7,-20*r+t*11]],[5,2],n,{z:.3})},w2=e=>e.ramo([[-34,30],[-4,4]],[19,15],G).ramo([[-4,4],[24,-22]],[16,11],G).disco(26,-24,11,G,0,.1),T2=e=>e.ramo([[-6,-38],[4,-4]],[22,16],G).ramo([[4,-4],[-4,30]],[16,11],G).forma([[-14,36],[-8,26],[6,26],[30,34],[28,39]],G,0,.1),E2=e=>e.forma(e.aspero([[-24,-36],[24,-36],[30,-8],[20,36],[-20,36],[-30,-8]],1.5,12),G),e4={"olho-de-no":e=>{x2(e,0,0,36),e.forma([[-20,0],[0,-12],[20,0],[0,12]],K,0,.7).disco(0,0,7,G,0,.8,.5,12)},"flor-vigia":e=>{e.ramo(X([0,40],[-8,26],[8,16],[0,4],7),Z(7,5,8),G),b2(e,0,-6,8,34,_2),e.disco(0,-6,11,G,0,.8).forma([[-9,-6],[0,-12],[9,-6],[0,0]],J,0,.9).disco(0,-6,3,G,0,1,.3,8)},"cabaca-de-mola":e=>{e.ramo(X([0,-18],[14,-34],[-8,-40],[8,-46],7),Z(6,3,8),G),S2(e,0,-12,17,v2),S2(e,0,18,25,v2),e.disco(8,20,5,G,0,.6,.5,10).disco(8,20,2.5,K,0,.7,.3,8)},"espiga-cega":e=>{e.forma(e.aspero([[0,-42],[15,-18],[15,18],[0,36],[-15,18],[-15,-18]],1,10),G);for(let t=0;t<6;t++)for(let n=-1;n<2;n++)e.disco(n*8,-24+t*9,4.4,g2,0,.3,.6,8);for(let t of[-1,1])e.forma(X([t*2,40],[t*42,26],[t*30,-14],[t*10,-2],9),G,0,.5).forma(X([t*4,36],[t*35,22],[t*27,-6],[t*12,4],9),K,0,.6)},"asa-de-paina":e=>{C2(e,`#e6dcc2`,`#9a8a66`,1.1);for(let[t,n]of[[36,-32],[27,5],[10,24],[-2,-32]])e.disco(t,n,9,G,0,.5,2,12).disco(t,n,7,K,0,.6,2,12)},"asa-chamuscada":e=>{C2(e,`#4a2a1c`,g2);for(let[t,n,r]of[[36,-32,-1],[26,4,-.4],[10,22,.4]])e.talho(t-4,n,22,r,12,q,.5).talho(t-2,n,13,r,6,J,.6)},"asa-de-cortica":e=>{C2(e,`#8a623c`,G,.85);for(let t=0;t<9;t++)e.disco(e.entre(-24,16),e.entre(-16,12),e.entre(2,4),G,0,.5,.6,8)},"vagem-dupla":e=>{for(let t of[0,1]){let n=t*20-10;e.ramo(X([-32,20+n],[-14,-12+n],[14,-20+n],[36,-18+n],10),[5,13,17,18,18,18,17,15,12,8,4],G,{z:t}).ramo(X([-28,17+n],[-13,-10+n],[14,-19+n],[32,-17+n],10),[3,7,11,12,12,12,11,9,7,4,2],v2,{z:t+.1});for(let r=0;r<4;r++)e.disco(-14+r*12,-4+n-r*3.4,4,G,0,t+.2,.4,9)}},"cipo-longo":e=>{w2(e);for(let t=0;t<6;t++)e.talho(-36+t*11,20-t*10,24,.5,8,t%2?h2:v2,.4);e.ramo(X([22,-24],[44,-44],[46,-10],[34,6],9),Z(7,2,10),h2,{z:.5})},"espinho-de-mandacaru":e=>{w2(e);for(let t=0;t<6;t++){let n=-28+t*10,r=24-t*9;for(let t of[-1,1])e.talho(n,r,21,-.78+t*1.57,7,_2,.4)}b2(e,24,-24,5,16,_2,-2.6,4)},"punho-de-sabugo":e=>{w2(e),e.forma(e.aspero([[0,-4],[18,-38],[40,-34],[40,-10],[20,10]],1.5,9),G,0,.3);for(let t=0;t<9;t++)e.disco(15+t%3*9,-27+Math.floor(t/3)*9+t%3*-2,4,g2,0,.5,.5,8);e.talho(-22,24,30,-.8,11,K,.4)},"gancho-de-jatoba":e=>{w2(e),e.ramo(X([18,-18],[48,-50],[50,8],[22,6],11),Z(13,3,12),G,{z:.3}).ramo(X([20,-20],[44,-44],[46,2],[25,4],11),Z(7,2,12),`#8c4a2a`,{z:.4}),S2(e,2,2,11,`#8c4a2a`)},"raiz-tabular":e=>{T2(e);for(let t of[-1,1])e.forma(X([0,-14],[t*6,16],[t*22,30],[t*40,40],8).concat([[0,40]]),G,0,.3).forma(X([t*2,-4],[t*7,20],[t*20,32],[t*32,37],8).concat([[t*2,37]]),h2,0,.4)},"haste-de-capim":e=>{T2(e);for(let t=0;t<9;t++)e.talho(-2+t%3*4,24-t*5,30,-2.3+t%2*1.5,6,t%3?g2:K,.4)},"pe-de-flor":e=>{T2(e),b2(e,2,34,7,26,_2,-3.14,3.66)},"talo-suculento":e=>{T2(e);for(let t=0;t<4;t++){let n=-28+t*17,r=t<2?-4+t*5:3-(t-2)*4;e.disco(r,n,15-t,G,0,.3).disco(r,n,11.5-t,v2,0,.4).talho(r-5,n-6,12,1.4,3,K,.5)}},"cerne-duro":e=>{E2(e);for(let t=0;t<3;t++)e.forma(e.aspero([[-24+t*2,-30+t*21],[24-t*2,-30+t*21],[18-t,-13+t*21],[-18+t,-13+t*21]],1,10),h2,0,.3).talho(-14,-22+t*21,28,0,3,G,.4)},"palha-trancada":e=>{E2(e);for(let t=0;t<6;t++)for(let n of[-1,1])e.talho(n*-18,-24+t*11,36,n>0?.35:2.8,8,n>0?g2:K,.3+t*.05)},"petala-espessa":e=>{E2(e);for(let t=0;t<3;t++)for(let n=0;n<3-t%2;n++){let r=(n-(2-t%2)/2)*20,i=-28+t*20;e.talho(r,i,32,1.57,22,G,.3+t*.1).talho(r,i+2,27,1.57,15,n%2?K:_2,.35+t*.1)}},polpa:e=>{E2(e),S2(e,0,2,25,`#d9776a`),e.disco(0,2,13,K,0,.6).disco(-3,2,3,G,0,.7,.3,8).disco(5,5,3,G,0,.7,.3,8),e.talho(0,-24,18,-.9,10,v2,.5)},labareda:e=>{for(let t=0;t<4;t++){let n=-26+t*17,r=26+t*13;e.talho(n,34,r+8,-1.4,24,G,.1).talho(n,32,r,-1.4,16,q,.3).talho(n,32,r*.55,-1.4,8,J,.4)}e.ramo([[-40,36],[40,36]],[7,7],G,{z:.5})},estalo:e=>{for(let t of[-2.7,-1.95,-1.2,-.45]){let n=Math.cos(t)*30,r=20+Math.sin(t)*40;e.talho(0,20,34,t,5,K,.1).disco(n,r,9,G,0,.3,1,12).disco(n,r,6,g2,0,.4,1,12)}e.forma([[-20,20],[20,20],[13,38],[-13,38]],G,0,.5).talho(-14,27,28,0,5,h2,.6)},cinzeiro:e=>{e.disco(4,-20,18,`#8C8478`,0,.2,2.5).forma(e.aspero([[-10,-6],[14,-6],[20,38],[-18,38]],3,9),`#8C8478`,0,.1).talho(-2,-4,44,2.4,18,`#8C8478`,.15).forma([[8,-28],[14,-20],[8,-10]],G,0,.5);for(let t=0;t<9;t++)e.talho(e.entre(-30,28),e.entre(-34,34),11,-1.2,4,t%2?G:K,.6)},toco:e=>{e.forma(e.aspero([[-24,-28],[24,-28],[28,38],[-28,38]],2,10),G).forma(e.aspero([[-18,-18],[18,-18],[21,32],[-21,32]],1.5,10),h2,0,.2);for(let t=0;t<5;t++)e.talho(-15+t*7,-12+t%2*8,34,1.57,3,G,.3);e.forma(Array.from({length:18},(e,t)=>[Math.cos(t*.349)*25,-28+Math.sin(t*.349)*9]),G,0,.5).forma(Array.from({length:18},(e,t)=>[Math.cos(t*.349)*19,-28+Math.sin(t*.349)*6]),K,0,.6).disco(0,-28,3,G,0,.7,.3,8)},enxame:e=>{for(let t=0;t<6;t++){let n=t*1.05,r=Math.cos(n)*25,i=Math.sin(n)*25;e.talho(r,i,22,n+2.2,8,G,.1).talho(r,i,18,n+2.2,5,K,.2).disco(r,i,8,G,0,.3,.8,11).disco(r,i,5.5,t%2?q:J,0,.4,.6,11)}},rodopio:e=>{for(let t=0;t<3;t++){let n=t*2.09;e.ramo(X([Math.cos(n)*8,Math.sin(n)*8],[Math.cos(n+.5)*34,Math.sin(n+.5)*34],[Math.cos(n+1.3)*40,Math.sin(n+1.3)*40],[Math.cos(n+2)*30,Math.sin(n+2)*30],11),Z(14,2,12),G,{z:.2})}e.disco(0,0,9,G,0,.4).disco(0,0,4,J,0,.5,.4,9)},lasca:e=>{e.forma([[-5,32],[-22,4],[-10,-32],[11,-38],[24,2],[9,32]],G).forma([[-4,24],[-14,3],[-6,-23],[8,-28],[16,2],[6,24]],`#E8C27A`,0,.4);for(let t=0;t<4;t++)e.talho(-8+t*5,-22+t*2,42,1.5,3,t%2?G:K,.6)},mecha:e=>{e.ramo(X([-20,34],[26,22],[-26,-2],[6,-18],13),Z(15,9,14),G).ramo(X([-18,33],[25,21],[-25,-2],[6,-16],13),Z(8,5,14),K,{z:.3});for(let t=0;t<6;t++)e.talho(-10+t%2*14,28-t*8,11,.7,3,G,.4);e.talho(6,-14,27,-1.5,17,G,.5).talho(6,-15,21,-1.5,11,q,.6)},resina:e=>{e.forma(e.aspero([[0,-40],[19,-6],[23,14],[12,34],[-12,34],[-23,14],[-19,-6]],1,10),G).forma([[0,-30],[13,-3],[16,13],[8,26],[-8,26],[-16,13],[-13,-3]],`#D8A23C`,0,.3).talho(-7,-6,24,1.7,6,J,.5).disco(5,14,5,G,0,.5,1,9)},alforje:e=>{e.ramo(X([-26,-12],[-20,-46],[20,-46],[26,-12],11),Z(8,8,12),G),e.forma(e.aspero([[-34,-14],[34,-14],[30,32],[-30,32]],2,10),G).forma(e.aspero([[-27,-6],[27,-6],[23,25],[-23,25]],1.5,10),h2,0,.2).forma([[-30,-14],[30,-14],[0,14]],G,0,.4).forma([[-20,-10],[20,-10],[0,7]],K,0,.5).disco(0,8,5,G,0,.6,.5,10)},xale:e=>{for(let t=0;t<3;t++)e.forma(e.aspero([[-34+t*2,8-t*15],[34-t*2,8-t*15],[36-t*2,24-t*15],[-36+t*2,24-t*15]],1.5,10),G,0,t*.3).forma([[-28+t*2,11-t*15],[28-t*2,11-t*15],[30-t*2,20-t*15],[-30+t*2,20-t*15]],t%2?K:`#A94F62`,0,t*.3+.1);for(let t=0;t<9;t++)e.talho(-32+t*8,22,14,1.57,4,t%2?K:G,1)},tabua:e=>{e.forma(e.aspero([[-20,-38],[20,-36],[22,36],[-22,38]],1.6,10),G).forma(e.aspero([[-14,-31],[14,-29],[16,29],[-16,31]],1.2,10),h2,0,.2),[[-18,-4],[2,6],[17,-1]].forEach(([t,n])=>e.forma([[-9+n,t],[8+n,t-4],[10+n,t+5],[-8+n,t+7]],G,0,.5))},chave:e=>{e.disco(-16,-12,19,G).disco(-16,-12,14,h2,0,.2).disco(-16,-12,7,G,0,.3,.8,12),e.ramo([[-4,-2],[32,26]],[13,13],G).ramo([[-4,-2],[30,24]],[6,6],h2,{z:.3}).ramo([[16,12],[6,26]],[10,9],G).ramo([[26,20],[16,34]],[10,9],G)},apito:e=>{e.forma(e.aspero([[-34,4],[-18,-18],[8,-22],[34,-34],[38,-22],[22,2],[10,24],[-16,26]],1.5,9),G).forma(e.aspero([[-26,4],[-14,-11],[9,-15],[30,-27],[18,-3],[6,17],[-13,19]],1,9),y2,0,.2).disco(-4,2,5,G,0,.4,.5,10).disco(9,-6,4,G,0,.4,.5,10).disco(-20,0,2.5,G,0,.4,.3,8)},cantiga:e=>{e.ramo(X([-34,6],[-14,-30],[10,42],[36,0],14),Z(12,12,15),G).ramo(X([-32,6],[-14,-28],[10,40],[34,1],14),Z(6,6,15),K,{z:.5});for(let[t,n]of[[-18,-22],[6,-8],[26,-30]])e.disco(t,n,9,G,0,.6,.6,12).disco(t,n,5,J,0,.8,.4,9).ramo([[t+6,n],[t+8,n-16]],[4,3],G)},caroco:e=>e.forma(e.aspero([[-28,8],[-16,-22],[14,-26],[32,-4],[20,24],[-10,28]],1.5,9),G).forma(e.aspero([[-21,7],[-12,-15],[12,-18],[24,-3],[15,17],[-8,20]],1.2,9),K,0,.2).talho(-13,2,30,.1,5,G,.4),podao:e=>e.ramo([[-24,38],[-4,-6]],[9,9],G).ramo([[-23,36],[-5,-4]],[4,4],h2,{z:.2}).forma([...X([-12,-4],[-10,-46],[34,-48],[38,-8],9),...X([38,-8],[26,-26],[10,-22],[0,2],9).slice(1)],G,0,.3).forma([...X([-7,-8],[-5,-40],[28,-41],[33,-16],9),...X([33,-16],[24,-30],[8,-28],[-1,-4],9).slice(1)],K,0,.4)},t4=class extends d2{f=[];forma(e,t,n=0,r=0){return this.f.push({p:e,cor:t,z:r}),this}},n4=new Map;function r4(e){let t=n4.get(e);if(t)return t;let n=new t4(u2(3));return e4[e]?.(n),t=`<svg viewBox="-52 -52 104 104" aria-hidden="true">${n.f.map((e,t)=>({...e,i:t})).sort((e,t)=>e.z-t.z||e.i-t.i).map(e=>`<path fill="${e.cor}" d="M${e.p.map(([e,t])=>`${e.toFixed(1)} ${t.toFixed(1)}`).join(`L`)}z"/>`).join(``)}</svg>`,n4.set(e,t),t}function i4(e,t){return{z:-2,d:n=>{let r=t?.8:.78,i=new t4(n.r);e4[e]?.(i),t&&(n.ramo(X([-34,6],[-44,-40],[-30,-92],[0,-96],12),Z(4,9,13),G).ramo(X([34,6],[44,-40],[30,-92],[0,-96],12),Z(4,9,13),G),n.disco(0,-46,41,G,0,.1).disco(0,-46,35,`#d9cca8`,0,.2));for(let e of i.f)n.forma(e.p.map(([e,t])=>[e*r,t*r+-46]),e.cor,0,.3+e.z)}}}var a4=(e,t)=>[[`${e}E`,t],[`${e}D`,t]],o4={"olho-de-no":[[`cab`,e=>x2(e,4,-12,31)]],"flor-vigia":[[`cab`,e=>{b2(e,-52,-26,8,46,_2),e.disco(-52,-26,14,G,0,1).disco(-52,-26,7,J,0,1.1)}]],"cabaca-de-mola":[[`cab`,e=>{S2(e,16,-92,34,v2),S2(e,20,-138,21,v2),e.ramo([[20,-156],[34,-182]],[8,5],G)}]],"espiga-cega":[[`cab`,e=>{for(let t=0;t<7;t++)e.talho(-58+t*9,20-t*8,150-t*8,-.5+t*.1,24,t%2?K:g2,1+t*.05);for(let t=0;t<5;t++)e.talho(-44,-20+t*8,90,2.6+t*.22,12,g2,1)}]],"cipo-longo":[[`bracoD`,e=>{for(let t=0;t<4;t++)e.talho(-15,2+t*11,32,.45,9,t%2?h2:v2,1)}],[`maoD`,e=>{for(let t=0;t<4;t++)e.talho(-14,2+t*11,30,.45,9,t%2?v2:h2,1);e.ramo(X([0,38],[30,60],[-20,70],[10,96],9),Z(7,2,10),v2,{z:1})}]],"espinho-de-mandacaru":[[`bracoD`,e=>{for(let t=0;t<4;t++)for(let n of[0,Math.PI])e.talho(0,4+t*11,26,n-.3,8,_2,1)}],[`maoD`,e=>{for(let t=0;t<4;t++)for(let n of[0,Math.PI])e.talho(0,4+t*11,24,n-.3,8,t%2?K:_2,1)}]],"punho-de-sabugo":[[`maoD`,e=>{e.disco(0,30,25,G,0,1).forma([[-22,22],[22,22],[12,-12],[-12,-12]],K,0,1.1);for(let t=0;t<8;t++)e.disco(-13+t%4*9,28+Math.floor(t/4)*11,5,g2,0,1.2,.5,8)}]],"gancho-de-jatoba":[[`maoD`,e=>{e.ramo(X([0,24],[52,30],[56,84],[14,74],12),Z(17,4,13),G,{z:1}).ramo(X([2,26],[46,32],[50,78],[18,72],12),Z(8,2,13),`#b0623a`,{z:1.1}),S2(e,0,14,15,`#8c4a2a`)}]],"raiz-tabular":a4(`canela`,e=>{for(let t of[-1,1])e.forma([[t*4,4],[t*30,62],[t*2,62]],G,0,1).forma([[t*5,20],[t*22,58],[t*4,58]],h2,0,1.1)}),"haste-de-capim":a4(`canela`,e=>{for(let t=0;t<8;t++)e.talho(0,56-t*6,40,-1.57+(t%2?.55:-.7),8,t%3?g2:K,1+t*.02)}),"pe-de-flor":a4(`pe`,e=>b2(e,4,-6,6,34,_2,-3.1,3.6)),"talo-suculento":[...a4(`coxa`,e=>{for(let t of[14,40])e.disco(0,t,20,G,0,1).disco(0,t,14,v2,0,1.1)}),...a4(`canela`,e=>{for(let t of[10,34])e.disco(0,t,15,G,0,1).disco(0,t,10,v2,0,1.1)})],"cerne-duro":[[`tronco`,e=>{for(let t=0;t<3;t++)e.forma(e.aspero([[-32,-72+t*33],[32,-72+t*33],[25,-46+t*33],[-25,-46+t*33]],1.5,10),G,0,1).forma([[-26,-67+t*33],[26,-67+t*33],[20,-51+t*33],[-20,-51+t*33]],h2,0,1.1)}]],"palha-trancada":[[`tronco`,e=>{for(let t=0;t<7;t++)for(let n of[-1,1])e.talho(n*-27,-62+t*14,54,n>0?.32:2.82,11,n>0?g2:K,1+t*.05)}]],"petala-espessa":[[`tronco`,e=>{for(let t=0;t<3;t++)for(let n=0;n<3;n++){let r=(n-1)*20+t%2*8,i=-74+t*28;e.talho(r,i,46,1.57,28,G,1+t*.1).talho(r,i+3,38,1.57,19,n%2?K:_2,1.05+t*.1)}}]],polpa:[[`tronco`,e=>{S2(e,2,-26,38,`#d9776a`),e.talho(4,-62,30,-.9,16,v2,1)}]]},s4={"":{cor:G,risco:[K,`#B98A4A`],larga:1},"asa-de-paina":{cor:`#d9cda9`,risco:[G,`#9a8a66`],larga:1.28},"asa-chamuscada":{cor:`#2a1712`,risco:[`#b0522a`,g2],larga:.92},"asa-de-cortica":{cor:`#7a5533`,risco:[G,K],larga:.84},"vagem-dupla":{cor:`#55632a`,risco:[v2,G],larga:.96}},c4={quirera:e=>{e.forma(e.aspero([[-20,-72],[20,-72],[46,2],[-46,2]],2,10),G);for(let t=0;t<11;t++)e.talho(-16+t*3.2,-72,74,1.98-t*.082,11,t%3?g2:K,.3+t*.01);e.forma(e.aspero([[-15,-44],[15,-44],[21,-10],[-21,-10]],1.5,9),G,0,.6).forma([[-10,-39],[10,-39],[15,-14],[-15,-14]],`#A94F62`,0,.7);for(let t=0;t<6;t++)e.disco(-8+t%3*8,-32+Math.floor(t/3)*11,2.6,K,0,.8,.4,7);e.disco(0,-90,23,G,0,1).disco(2,-89,17,`#e3c48c`,0,1.1);for(let t=0;t<9;t++)e.talho(0,-98,36,-2.9+t*.3,8,t%2?g2:G,1.2);e.talho(3,-88,7,0,4,G,1.4).talho(-10,-88,7,0,4,G,1.4).talho(-5,-79,12,.1,3,G,1.4),e.ramo(X([24,-66],[44,-50],[50,-40],[44,-22],7),Z(9,6,8),G,{z:1}).disco(44,-20,9,G,0,1.1).disco(44,-21,6,K,0,1.2)},lasca:e=>{e.forma(e.aspero([[-34,-84],[32,-86],[30,-34],[24,2],[-26,2],[-32,-34]],2.5,11),G);for(let t=0;t<10;t++)e.talho(-24+t*5.3,-78+t%2*8,62,1.57,4,t%3?h2:K,.3);e.forma(e.aspero([[-20,-58],[18,-58],[22,0],[-22,0]],1.5,10),G,0,.5).forma([[-15,-53],[13,-53],[16,-6],[-16,-6]],`#6b3b25`,0,.6),e.forma(e.aspero([[-20,-116],[18,-120],[26,-92],[10,-80],[-18,-82]],2,9),G,0,1).forma([[-13,-110],[13,-113],[19,-94],[7,-86],[-13,-88]],h2,0,1.1).talho(2,-101,9,0,4,G,1.3).talho(-10,-100,7,0,4,G,1.3);for(let t=0;t<5;t++)e.talho(-8+t*5,-90,21,1.5,6,K,1.3);e.forma([[-38,-80],[-24,-84],[-26,-64],[-37,-62]],G,0,.9).talho(-36,-66,12,.2,5,h2,1),e.ramo([[30,-74],[48,-52],[42,-32]],[14,11,9],G,{z:1}).ramo([[42,-28],[36,-104]],[7,7],h2,{z:1.1}).forma(e.aspero([[20,-124],[54,-120],[52,-100],[18,-104]],1.2,9),G,0,1.2).talho(24,-113,24,.1,5,K,1.3)},barro:e=>{e.disco(0,-36,37,G).disco(0,-36,31,y2,0,.2);for(let t=0;t<4;t++)e.talho(-27,-52+t*12,54,.02,4,t%2?G:K,.4);e.ramo([[-16,3],[16,3]],[12,12],G),e.forma(e.aspero([[-17,-76],[17,-76],[12,-64],[-12,-64]],1,8),G,0,.5),e.disco(0,-92,20,G,0,.6).disco(1,-91,15,`#cf8a5f`,0,.7).talho(-9,-92,7,.1,4,G,.9).talho(3,-92,7,-.1,4,G,.9).disco(0,-83,3,G,0,.9,.4,8),e.forma(e.aspero([[-19,-104],[19,-104],[11,-119],[-11,-119]],1.2,8),G,0,1).talho(-13,-109,26,0,4,K,1.1);for(let t of[-1,1])e.ramo(X([t*32,-50],[t*54,-42],[t*54,-26],[t*40,-18],7),Z(11,8,8),G,{z:.8});e.forma(e.aspero([[50,-26],[92,-26],[88,-18],[54,-18]],1,9),G).ramo([[71,-18],[71,4]],[8,12],G).forma(e.aspero([[60,-50],[82,-50],[80,-26],[62,-26]],1.5,8),G,0,.2).forma([[65,-46],[77,-46],[76,-29],[66,-29]],y2,0,.3)},goiva:e=>{e.forma(e.aspero([[-13,-92],[13,-92],[26,2],[-26,2]],1.8,11),G);for(let t=0;t<9;t++)e.talho(-9+t*2.3,-86,82,1.78-t*.05,4,t%2?`#C9B48A`:`#5B1F3A`,.3);e.forma([[-10,-60],[10,-60],[15,-12],[-15,-12]],K,0,.5);for(let t=0;t<5;t++)e.disco(e.entre(-8,9),e.entre(-52,-20),e.entre(2,5),G,0,.6,1,9);e.disco(0,-110,19,G,0,1).disco(2,-109,14,`#e6d3ad`,0,1.1).disco(6,-111,5.5,G,0,1.3,.5,11).disco(6,-111,3.4,K,0,1.4,.4,9).disco(-7,-111,5.5,G,0,1.3,.5,11).disco(-7,-111,3.4,K,0,1.4,.4,9).ramo(X([-16,-120],[-30,-130],[-34,-104],[-26,-92],8),Z(15,5,9),G,{z:.9}),e.ramo(X([10,-82],[34,-74],[38,-58],[34,-46],7),Z(8,6,8),G,{z:1});for(let t=0;t<4;t++)e.talho(34,-46,17,.9+t*.35,4,t%2?K:G,1.2);e.ramo(X([-11,-82],[-32,-66],[-30,-50],[-16,-46],7),Z(8,6,8),G,{z:1}).forma(e.aspero([[-34,-62],[-6,-58],[-9,-36],[-37,-40]],1,9),G,0,1.3).forma([[-30,-57],[-10,-54],[-12,-41],[-32,-44]],h2,0,1.4)}};function l4(e,t){e.forma(e.aspero([[-30,-16],[30,-16],[34,3],[-34,3]],2,10),G),e.forma(e.aspero([[-24,-66],[22,-68],[36,-12],[-36,-12]],2,11),G);for(let t=0;t<9;t++)e.talho(-18+t*4.4,-60,46,1.9-t*.08,4,`#8C8478`,.3);e.disco(4,-80,18,G,0,1).disco(6,-79,13,`#d8c19a`,0,1.1).talho(8,-79,8,.2,3,G,1.3).talho(-3,-79,7,.2,3,G,1.3).talho(3,-71,9,-.1,2.5,G,1.3);for(let t=0;t<7;t++)e.talho(4,-86,24,-3+t*.42,8,t%2?K:`#b9ad99`,1.2);for(let n=0;n<t;n++){let t=-62+n*6.2,r=24+n*1.6;e.ramo(X([-r,t+12],[-r*.4,t-4],[r*.5,t-4],[r,t+11],9),Z(10,9,10),G,{z:.5+n*.03}).ramo(X([-r,t+12],[-r*.4,t-4],[r*.5,t-4],[r,t+11],9),Z(6,5,10),[`#A94F62`,K,`#5a7d7c`,g2,`#6E4BA3`][n%5],{z:.51+n*.03})}t>=9&&e.forma(e.aspero([[-20,-94],[22,-98],[30,-60],[22,-72],[14,-90],[-10,-88],[-16,-64],[-28,-60]],1.5,9),`#A94F62`,0,1.5)}function u4(e,t){e.forma(e.aspero([[-120,5],[-112,-15],[112,-15],[120,5]],2.5,12),G,0,1);for(let t=0;t<9;t++)e.talho(-106+t*25,-7,21,0,5,t%2?h2:K,1.1);if(t)for(let n=0;n<6;n++){let r=-90+n*36,i=[0,20,42,52,64,76][t]*(.8+.2*(n*7%3));e.ramo(X([r,-10],[r-8,-10-i*.4],[r+8,-10-i*.7],[r,-10-i],8),Z(7,4,9),G);for(let t of[-1,1])e.talho(r,-10-i*.5,20,-1.57+t*.9,11,G,.2).talho(r,-10-i*.5,17,-1.57+t*.9,7,v2,.3);if(t>=2&&t<4-n%2&&b2(e,r,-14-i,6,17,n%2?_2:g2),t>=3&&n%2==0||t>=4){let n=-18-i,a=t>=3;e.disco(r,n,15,G,0,.6).disco(r,n,11,`#e3c48c`,0,.7);for(let t of[-4,5])a?e.disco(r+t,n,2.3,G,0,.8,.3,8):e.talho(r+t,n,5,0,2,G,.8);e.talho(r,n-12,16,-1.9,9,v2,.9).talho(r,n-12,14,-.9,8,v2,.9)}}else for(let t=0;t<6;t++)e.disco(-88+t*35,-17,5,G,0,1.2,1,9)}var d4=.25,f4=`#B98A4A`,p4=9,m4=64,h4=64,g4=42,_4=40,v4=[...X([-62,14],[-40,-76],[70,-78],[112,0],14),...X([112,0],[84,64],[-30,72],[-62,14],14).slice(1,-1)],y4=[...X([62,-46],[84,-18],[82,16],[60,46],8),...X([60,46],[50,16],[50,-18],[62,-46],8).slice(1,-1)],b4=[[-13,-72],[13,-74],[24,-44],[21,0],[17,34],[-17,34],[-21,0],[-23,-44]],x4=[...X([-6,-116],[44,-184],[116,-164],[122,-90],11),...X([122,-90],[94,-130],[54,-126],[12,-96],11).slice(1,-1)],S4=[[-5,26],[5,26],[7,-104],[-5,-108]],C4=(e,t,n)=>[[-t/2,0],[-t*.56,e*.4],[-n/2,e],[n/2,e],[t*.5,e*.45],[t/2,0]];function w4(e,t,n,r){let i=new ci,a=new d2(u2(n)),o=new d2(u2(n));a.forma(a.aspero(e,1,14),G),t(a),o.forma(f2(e,p4),K);let s=new _s(a.geometria(),T4),c=new _s(o.geometria(),T4);return s.position.z=r,c.position.z=-12,i.add(s,c),i}var T4=m2({ilumina:!1}),E4=7,e3=class{px=new Float32Array(E4);py=new Float32Array(E4);vx=new Float32Array(E4);vy=new Float32Array(E4);solta=!0;malhas=[];geos=[];constructor(){for(let e=0;e<8;e++){let t=new mo,n=new Float32Array(108),r=e===0?K:e===1?G:e%3?K:f4,i=[1,3,5].map(e=>parseInt(r.slice(e,e+2),16)/255);for(let e=0;e<36;e++)n.set(i,e*3);let a=new Ca(new Float32Array(108),3);a.setUsage(yt),t.setAttribute(`position`,a),t.setAttribute(`cor`,new Ca(n,3)),t.setAttribute(`tipo`,new Ca(new Float32Array(36),1));let o=new _s(t,T4);o.frustumCulled=!1,o.position.z=e===0?-12:e===1?-4:-3,this.malhas.push(o),this.geos.push(t)}}quente=!1;veste=s4[``];vestir(e){let t=s4[e]??s4[``];if(t===this.veste)return;this.veste=t,this.pintar(1,t.cor);let n=this.quente;this.quente=!n,this.acender(n)}pintar(e,t){let n=[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255),r=this.geos[e].attributes.cor;for(let e=0;e<r.count;e++)r.setXYZ(e,n[0],n[1],n[2]);r.needsUpdate=!0}acender(e){if(e!==this.quente){this.quente=e;for(let t=2;t<8;t++)this.pintar(t,e?t%2?q:J:this.veste.risco[t%3?0:1])}}passo(e,t,n,r,i,a,o,s=1/0){if(this.solta){for(let r=0;r<E4;r++)this.px[r]=e-n*r*19*.5,this.py[r]=t+r*19*.8,this.vx[r]=this.vy[r]=0;this.solta=!1}if(Math.hypot(e-this.px[0],t-this.py[0])>300)return this.solta=!0,this.passo(e,t,n,r,i,a,o,s);this.px[0]=e,this.py[0]=t;let c=Math.max(1,Math.min(4,Math.round(a*120))),l=a/c;for(let e=0;e<c;e++)for(let e=1;e<E4;e++){let t=r+.17*e*(1-i*.3),a=this.px[e-1]-n*Math.cos(t)*19,c=this.py[e-1]+Math.sin(t)*19,u=420-e*34;this.vx[e]+=((a-this.px[e])*u-this.vx[e]*17+o*2.2)*l,this.vy[e]+=((c-this.py[e])*u-this.vy[e]*17)*l,this.px[e]+=this.vx[e]*l,this.py[e]+=this.vy[e]*l;let d=this.px[e]-this.px[e-1],f=this.py[e]-this.py[e-1],p=Math.hypot(d,f)||1,m=Math.min(1.25,Math.max(.8,p/19))*19/p;this.px[e]=this.px[e-1]+d*m,this.py[e]=this.py[e-1]+f*m,this.py[e]>s&&(this.py[e]=s,this.vy[e]=0,this.vx[e]-=n*60*l*e)}let u=[5,15,21,23,21,15,4].map(e=>e*this.veste.larga),d=[],f=(e,t,r=0)=>{let a=Math.max(0,e-1),o=Math.min(6,e+1),s=Math.atan2(this.py[o]-this.py[a],this.px[o]-this.px[a]),c=(u[e]*Y(.42,1,i)+r)*t*-n;return[this.px[e]-Math.sin(s)*c,this.py[e]+Math.cos(s)*c]};for(let e=0;e<8;e++){d.length=0;for(let t=0;t<E4;t++)if(e<2){let n=e===0?2.55:0;d.push([f(t,.75,n),f(t,-1.1,n)])}else{let n=Y(-.9,.55,(e-2)/5),r=t/6,i=.75*Math.sin(Math.PI*Math.min(1,r*1.05))*.06+.005;d.push([f(t,n*Math.min(1,r*2.2)+i),f(t,n*Math.min(1,r*2.2)-i)])}let t=this.geos[e].attributes.position,n=t.array,r=0,i=e=>{n[r++]=e[0],n[r++]=-e[1],n[r++]=0};for(let e=0;e<6;e++){let[t,n]=d[e],[r,a]=d[e+1];i(t),i(n),i(r),i(n),i(a),i(r)}t.needsUpdate=!0}}},t3={inc:0,quadril:118,cab:0,peE:[-26,0],peD:[30,0],mao:[60,30],podao:.9,maoB:[-30,52],asa:.95,aberta:.75,gira:0},n3=e=>(e=Math.max(0,Math.min(1,e)))*e*(3-2*e),r3=class{grupo=new ci;asa=new e3;corpo=new ci;p={};fendaM;nucleo;ciclo=0;rel=0;xAntes=0;acum=0;pose={...t3};brasa=[0,0];pes=[0,0];pisou=!1;constructor(){let e=u2(5),t=(t,n)=>t+(n-t)*e();this.p.cab=w4(v4,n=>{let r=X([-46,8],[-26,-56],[50,-62],[78,-22],24);for(let i=0;i<30;i++){let i=e(),a=r[Math.floor(i*24)];n.talho(a[0],a[1]+t(0,15),t(14,26),-.8+1.5*i,t(3,5),K,.3)}for(let e=0;e<8;e++)n.talho(-30+e*9,48+t(-4,3),t(12,20),.1,3,f4,.3)},11,6);let n=new d2;n.forma(y4,q,0);let r=new d2;r.forma(y4.map(([e,t])=>[66+(e-66)*.42,t*.62]),J),this.fendaM=new _s(n.geometria(),T4),this.nucleo=new _s(r.geometria(),T4),this.fendaM.position.z=7,this.nucleo.position.z=8,this.p.cab.add(this.fendaM,this.nucleo),this.p.tronco=w4(b4,((e,t)=>n=>{for(let r=0;r<e;r++){let[e,r,i,a,o]=t();n.talho(e,r,i,a,o,K,.3)}})(16,()=>[t(-14,12),t(-60,20),t(10,24),1.5+t(-.2,.2),t(2.5,4)]),12,2);for(let e of[`E`,`D`]){let n=e===`D`?3:-2,r=e===`D`?K:f4,i=(e,n)=>i=>{for(let a=0;a<n;a++)i.talho(t(-4,3),t(4,e-24),t(12,20),1.57+t(-.1,.1),t(2.4,3.6),r,.3)};this.p[`coxa`+e]=w4(C4(m4,24,15),i(m4,5),20,n),this.p[`canela`+e]=w4([...C4(h4,15,10)],i(h4,4),21,n),this.p[`pe`+e]=w4([[-16,2],[-10,-7],[6,-9],[34,0],[32,4],[-12,5]],()=>{},22,n),this.p[`braco`+e]=w4(C4(g4,17,12),i(g4,3),23,e===`D`?9:-3),this.p[`mao`+e]=w4(C4(_4,12,9),i(_4,2),24,e===`D`?9.5:-3)}let i=w4(S4,()=>{},30,10),a=w4(x4,e=>{X([22,-124],[54,-156],[94,-144],[112,-106],9).forEach(([t,n],r)=>e.talho(t-8,n,20,-.5+r*.17,4,K,.3))},31,10.5);i.add(a),this.p.podao=i;for(let e of Object.values(this.p))this.corpo.add(e);this.grupo.add(...this.asa.malhas,this.corpo)}tira=null;vestidos=``;vestir(e){let t=Object.values(e).filter(e=>!!e),n=t.join();n!==this.vestidos&&(this.vestidos=n,this.tira?.(),this.tira=function(e,t,n){let r=[];for(let i of t)for(let[t,a]of o4[i]??[]){let i=new d2(u2(9));a(i);let o=new _s(i.geometria(),n);o.position.z=t===`cab`?6.4:t.endsWith(`D`)?4:3,(t===`bracoD`||t===`maoD`)&&(o.position.z=9.8),t.endsWith(`E`)&&(o.position.z=-1.9),e[t].add(o),r.push(o)}return()=>r.forEach(e=>{e.removeFromParent(),e.geometry.dispose()})}(this.p,t,T4),this.asa.vestir(e.asa??``))}poe(e,t,n,r){let i=this.p[e];i.position.set(t,-n,0),i.rotation.z=-r}membro(e,t,n,r,i,a,o,s,c){let l=i-n,u=a-r,d=Math.hypot(l,u),f=o+s-.5;d>f&&(l*=f/d,u*=f/d,d=f),d=Math.max(d,Math.abs(o-s)+2);let p=Math.atan2(u,l),m=Math.acos(Math.max(-1,Math.min(1,(o*o+d*d-s*s)/(2*o*d))))*c,h=n+Math.cos(p+m)*o,g=r+Math.sin(p+m)*o,_=Math.atan2(r+u-g,n+l-h);return this.poe(e,n,r,p+m-Math.PI/2),this.poe(t,h,g,_-Math.PI/2),_}atualizar(e,t,n,r,i){this.rel+=r,this.ciclo+=Math.abs(t-this.xAntes)/205,this.xAntes=t,this.acum+=r,(this.acum>=1/15||e.golpe||e.esq||e.preso||e.pouso>6)&&(this.acum=0,this.pose=this.escolher(e,i));let a=this.pose,o=-a.quadril,s=a.inc,c=(e,t)=>[e*Math.cos(s)-t*Math.sin(s),o+e*Math.sin(s)+t*Math.cos(s)];this.corpo.scale.set(d4*e.dir,d4,1),this.corpo.position.set(t,-n,0),this.corpo.rotation.z=-a.gira*e.dir,a.gira&&this.corpo.position.set(t-Math.sin(a.gira)*52*e.dir,-n+52-Math.cos(a.gira)*52,0);let[l,u]=c(2,-112),[d,f]=c(8,-100),[p,m]=c(0,-34);this.poe(`tronco`,p,m,s),this.poe(`cab`,l+6,u-52+Math.sin(this.rel*2.1)*1.6,s*.55+a.cab);let h=this.membro(`coxaE`,`canelaE`,p-8,o,a.peE[0],a.peE[1]-5,m4,h4,-1),g=this.membro(`coxaD`,`canelaD`,p+8,o,a.peD[0],a.peD[1]-5,m4,h4,-1);this.poe(`peE`,a.peE[0],a.peE[1]-4,e.chao?0:h-1.2),this.poe(`peD`,a.peD[0],a.peD[1]-4,e.chao?0:g-1.2),this.membro(`bracoD`,`maoD`,d,f,d+a.mao[0],f+a.mao[1],g4,_4,-1),this.membro(`bracoE`,`maoE`,d-14,f,d-14+a.maoB[0],f+a.maoB[1],g4,_4,1);let _=Math.hypot(a.mao[0],a.mao[1]),v=Math.min(1,81/_);this.p.podao.visible=e.temPodao,this.poe(`podao`,d+a.mao[0]*v,f+a.mao[1]*v,a.podao);let y=this.rel%4.3<.1?.12:1,b=Y(1,.35,i.medo)*y*(1+Math.sin(this.rel*9)*.06)*(e.carga>=e.m.carga?1.25:1);this.fendaM.scale.x=this.nucleo.scale.x=b,this.fendaM.position.x=this.nucleo.position.x=66*(1-b);let x=(r,i)=>{let o=Math.cos(a.gira),s=Math.sin(a.gira),c=i*d4+52,l=r*d4;return a.gira?[t+(l*o-c*s)*e.dir,n-52+l*s+c*o]:[t+r*d4*e.dir,n+i*d4]},[S,C]=x(l-42,u-52);this.brasa=x(l+72,u-52),this.asa.passo(S,C,e.dir,a.asa+a.gira*.4,a.aberta,Math.min(r,.05),i.vento,e.chao?n-9:1/0);let w=[+(Math.sin(this.ciclo*6.2832)<0),+(Math.sin(this.ciclo*6.2832+Math.PI)<0)];this.pisou=e.chao&&Math.abs(e.vx)>200&&!e.esq&&(w[0]>this.pes[0]||w[1]>this.pes[1]),this.pes=w}escolher(e,t){let n={...t3,peE:[...t3.peE],peD:[...t3.peD],mao:[...t3.mao],maoB:[...t3.maoB]},r=Math.abs(e.vx)/520,i=Math.sin(this.rel*2.1);if(n.quadril+=i*1.5,n.asa+=i*.03,e.temPodao||(n.mao=[30,58]),t.cena===`descanso`){let e=n3(Math.min(t.cenaT*5,(1-t.cenaT)*5));return n.quadril=Y(118,66,e),n.peE=[Y(-26,-62,e),0],n.cab=.35*e,n.inc=.25*e,n.mao=[50,60],n}if(t.cena===`pega`){let e=n3(t.cenaT*4)-n3((t.cenaT-.8)*5);return n.mao=[Y(50,26,e),Y(40,-78,e)],n.podao=Y(1.4,.1,e),n.cab=-.25*e,n.aberta=1,n.asa=Y(.95,.35,e),n}if(e.preso>0){let e=this.rel*9%6.28;return n.quadril=130,n.inc=.15,n.peE=[-44+Math.sin(e)*6,-46],n.peD=[12,-62],n.mao=[34,72],n.podao=2.9,n.asa=-.5,n.aberta=1,n.cab=.3,n}if(e.puxa>0){let t=Math.atan2(e.puxaY-74-(e.y-60),(e.puxaX-e.x)*e.dir);return n.mao=[Math.cos(t)*92,Math.sin(t)*92],n.podao=2.6,n.inc=.5,n.peE=[-64,-20],n.peD=[-20,-34],n.asa=.2,n.aberta=.3,n.cab=-.3,n}if(e.parede&&!e.golpe){let t=Math.sin(e.y*.055),r=e.vy===0?0:t;return n.quadril=104,n.inc=.12,n.mao=[46,-44-r*26],n.maoB=[56,-34+r*26],n.peD=[34,-38+r*18],n.peE=[26,-8-r*18],n.podao=3,n.asa=-.5,n.aberta=.35,n.cab=e.vy<0?-.35:e.vy>0?.35:0,n}if(e.nada&&!e.chao){let e=Math.sin(this.rel*7);return n.inc=Math.min(1.2,.35+r*1.1),n.quadril=92,n.peE=[-70,-34+e*16],n.peD=[-46,-34-e*16],n.mao=[56+e*20,20],n.maoB=[20-e*20,50],n.podao=-1.4,n.asa=.1,n.aberta=.25,n.cab=-.5,n}if(e.plana&&!e.golpe)return n.inc=.3+.2*r,n.peE=[-62,-26+i*3],n.peD=[-26,-34-i*3],n.mao=[30,52],n.maoB=[-44,20],n.podao=-1.2,n.asa=1+i*.06,n.aberta=1.25,n.cab=-.25,n;if(e.esq>0){let t=1-e.esq/17;return n.quadril=62,n.inc=1.05,n.peE=[-78,0],n.peD=[26+t*20,0],n.cab=-.55,n.mao=[-20,50],n.podao=-1.5,n.maoB=[-50,30],n.asa=.05,n.aberta=.05,n}if(!e.chao){if(e.vy<-150)n.peE=[-30,-16],n.peD=[26,-52],n.inc=.12*r,n.asa=1.25,n.aberta=.5,n.maoB=[-40,46];else{let t=Math.min(1,Math.max(0,(e.vy+150)/900));n.peE=[-44,-26+t*14],n.peD=[34,-38+t*24],n.inc=-.08,n.asa=Y(.7,-.45,t),n.aberta=1,n.maoB=[-56,8-t*30],n.cab=.16*t}}else if(r>.12){let t=this.ciclo*6.2832,i=e=>[Math.cos(e)*62*Math.min(1,r+.15),-Math.max(0,Math.sin(e))*40*r];n.peE=i(t),n.peD=i(t+Math.PI),n.quadril=110+Math.abs(Math.sin(t))*9,n.inc=.3*r,n.asa=.3,n.aberta=.6,n.maoB=[-20+Math.cos(t+3.1)*40,46],n.mao=e.temPodao?[30+Math.cos(t)*16,46]:[20+Math.cos(t)*40,46],n.podao=-1.25+Math.cos(t)*.12,n.cab=-.1}else if(e.pouso>0){let t=e.pouso/8;n.quadril=Y(118,84,t),n.peE=[-40,0],n.peD=[42,0],n.inc=.2*t}if(e.carga>14&&!e.golpe){let t=Math.min(1,e.carga/e.m.carga),r=t>=1?Math.sin(this.rel*60)*3:0;n.mao=[Y(50,-46,t)+r,Y(40,-12,t)],n.podao=Y(.6,-1.9,t),n.inc-=.12*t,n.quadril-=12*t}if(e.golpe){let t=v1[e.golpe],r=e.gt<t.de?0:n3((e.gt-t.de+1)/(t.ate-t.de+1)),i=n3((e.gt-t.ate)/(t.fim-t.ate)),a=(e,t)=>{let i=Y(e,t,r);n.mao=[Math.sin(i)*74,-Math.cos(i)*74+6],n.podao=i+Y(-.5,.35,r)};switch(e.golpe){case`poda1`:a(-.9,2.3),n.inc+=Y(-.1,.24,r);break;case`poda2`:a(2.5,-.4),n.inc+=Y(.2,.02,r);break;case`poda3`:a(-1.5,2.6),n.inc+=Y(-.25,.42,r)*(1-i*.6),e.chao&&(n.quadril-=20*r,n.peD=[64,0],n.peE=[-52,0]);break;case`alto`:a(-1.3,1.1),n.cab=-.35;break;case`enganche`:n.mao=[26,76],n.podao=2.95,n.cab=.35,n.peE=[-40,-56],n.peD=[30,-64],n.asa=-.6,n.aberta=1;break;case`aerea1`:a(-.9,2.4);break;case`aerea2`:a(2.6,-1),n.inc=-.2*r;break;case`passagem`:n.mao=[78,8],n.podao=1.7,n.inc=.7*(1-i),n.quadril=Y(74,112,i),n.peE=[-70,0],n.peD=[40,0],n.asa=.1,n.aberta=.3;break;case`colheita`:{let e=-2+r*7.4;n.mao=[Math.sin(e)*76,-Math.cos(e)*30+10],n.podao=e,n.quadril=92,n.peE=[-54,0],n.peD=[56,0],n.asa=.1-Math.sin(e)*.5,n.aberta=1}}}return n}},i3=(e,t,n,r,i,a,o=1,s=3)=>e.forma(e.aspero([[t-r/2,n],[t-r/2,n-i],[t+r/2,n-i],[t+r/2,n]],s,34),a,o),a3=(e,t,n,r,i,a,o=14)=>Array.from({length:o+1},(s,c)=>{let l=i+(a-i)*c/o;return[e+Math.cos(l)*n,t+Math.sin(l)*r]}),o3=(e,t,n,r)=>e.ramo(t,t.map(()=>n),r,{riscos:1,amp:2}),s3={veredas:{passo:.9,pende:!0,desenha(e,t,n,r,i,a){let o=r*.62;i3(e,t,n,r*.13,r,a),i3(e,t+i*o,n,r*.11,r,a),i3(e,t+i*o/2,n-r*.9,o+r*.34,r*.13,a),o3(e,a3(t+i*o/2,n-r*.9+r*.34,o/2,r*.34,Math.PI,Math.PI*2),r*.06,a);for(let s=0;s<4;s++){let s=t+i*e.entre(-.1,.8)*o,c=e.entre(.2,.55)*r;e.ramo(X([s,n-r*.9],[s+10,n-r*.9+c*.3],[s-14,n-r*.9+c*.7],[s+6,n-r*.9+c],7),Z(9,3,8),a)}}},palhal:{passo:.72,pende:!1,desenha(e,t,n,r,i,a){e.ramo([[t,n],[t+i*6,n-r]],[r*.045,r*.03],a,{riscos:1});let o=n-r*.84,s=r*.2;e.forma(e.aspero(a3(t+i*5,o,s,r*.045,0,6.28,16).slice(0,16),1.5,14),a,1),e.forma(e.aspero([[t-r*.05,n-r*.94],[t+i*6,n-r*1.07],[t+r*.07,n-r*.94]],2,12),a,1);for(let n=0;n<7;n++){let i=(n-3)/3,c=r*e.entre(.26,.5);e.ramo(X([t+i*s,o],[t+i*s*1.25,o+c*.35],[t+i*s*1.05+9,o+c*.7],[t+i*s*1.5,o+c],8),Z(r*.022,r*.03,9),a,{riscos:1})}let c=t+i*r*.62;e.forma(e.aspero([[c-r*.27,n],[c-r*.25,n-r*.17],[c-r*.1,n-r*.34],[c,n-r*.4],[c+r*.1,n-r*.34],[c+r*.25,n-r*.17],[c+r*.27,n]],5,16),a,1);for(let t=0;t<7;t++)e.talho(c+(t-3)*r*.075,n-r*.15,r*.06,1.57,8,a)}},matrizes:{passo:.66,pende:!1,desenha(e,t,n,r,i,a){let o=r*.5;if(e.r()<.5){for(let i of[-1,1])i3(e,t+i*o*.5,n,o*.14,r,a);i3(e,t,n-r*.88,o*1.3,r*.13,a),i3(e,t,n-r*.36,o*.9,r*.1,a),i3(e,t,n-r*.44,o*.13,r*.48,a),e.ramo([[t-o*.5,n-r*.68],[t+o*.5,n-r*.72]],[r*.035,r*.035],a),i3(e,t,n,o*1.25,r*.16,a)}else{i3(e,t,n,o,r,a);for(let i=1;i<7;i++)for(let a=0;a<2;a++){let s=t-o*.42+a*o*.44;e.forma([[s,n-i/7.2*r],[s+o*.38,n-i/7.2*r],[s+o*.38,n-i/7.2*r+7],[s,n-i/7.2*r+7]],G,0,.2),e.disco(s+o*.19,n-i/7.2*r+r*.06,5,G,0,.3,1,8)}}}},fole:{passo:.62,pende:!1,desenha(e,t,n,r,i,a){if(e.r()<.55){let i=r*.34,o=[[t-i*.7,n]];for(let e=0;e<=7;e++)o.push([t-i*(e%2?.52:.9),n-r*.16-r*.6*e/7]);for(let e=7;e>=0;e--)o.push([t+i*(e%2?.52:.9),n-r*.16-r*.6*e/7]);o.push([t+i*.7,n]),e.forma(e.aspero(o,2,40),a,1),i3(e,t,n-r*.74,i*.5,r*.26,a)}else e.forma(e.aspero([[t-r*.12,n],[t-r*.075,n-r],[t+r*.075,n-r],[t+r*.12,n]],2,40),a,1),i3(e,t,n-r*.96,r*.22,r*.06,a),e.ramo(X([t,n-r*.3],[t+i*r*.3,n-r*.3],[t+i*r*.3,n-r*.5],[t+i*r*.34,n-r*.7],9),Z(r*.07,r*.06,10),a)}},cortica:{passo:.5,pende:!1,desenha(e,t,n,r,i,a){let o=n,s=r*.46,c=t;for(let t=0;t<4;t++){let t=r*e.entre(.2,.3);i3(e,c,o,s,t+4,a),e.forma(e.aspero([[c-s*.6,o-t+6],[c+e.entre(-9,9),o-t-r*.07],[c+s*.6,o-t+6]],2,24),a,1);for(let n=0;n<2;n++){let r=c-s*.24+n*s*.44;e.forma([[r-8,o-t*.3],[r-8,o-t*.64],...a3(r,o-t*.64,8,9,Math.PI,Math.PI*2,5),[r+8,o-t*.3]],G,0,.3)}o-=t,c+=i*e.entre(-.1,.16)*s,s*=.86}}},sereno:{passo:.8,pende:!1,desenha(e,t,n,r,i,a){let o=e.r();if(o<.4){let i=r*.3;e.forma(e.aspero([[t-i,n],[t-i*.9,n-r*.4],[t-i*.5,n-r*.5],[t-i*.42,n-r*.9],[t,n-r],[t+i*.4,n-r*.9],[t+i*.5,n-r*.46],[t+i*.95,n-r*.38],[t+i*1.05,n]],3,26),a,1);for(let a=0;a<7;a++)e.talho(t+e.entre(-.8,.8)*i,n-r*.42,r*.38,1.57+e.entre(-.06,.06),5,G,.2)}else if(o<.75){let i=r*.3;for(let o of[-1,1])i3(e,t+o*i*.6,n-r*.2,i*.12,r*.62,a);o3(e,a3(t,n-r*.8,i*.6,r*.22,Math.PI,Math.PI*2),i*.12,a),i3(e,t,n-r*.2,i*.06,r*.78,a),i3(e,t,n-r*.5,i*1.2,r*.02,a)}else{i3(e,t,n-r*.3,r*.6,r*.06,a);for(let i of[-1,1])i3(e,t+i*r*.25,n,r*.04,r*.34,a);e.ramo([[t+i*r*.1,n-r*.36],[t+i*r*.1,n-r*.62]],[10,8],a),e.forma([[t+i*r*.1-42,n-r*.6],[t+i*r*.1-20,n-r*.78],[t+i*r*.1+20,n-r*.78],[t+i*r*.1+42,n-r*.6]],a,1)}}},copa:{passo:.66,pende:!0,desenha(e,t,n,r,i,a){e.ramo(X([t,n],[t+i*14,n-r*.3],[t-i*20,n-r*.5],[t,n-r*.66],9),Z(r*.09,r*.05,10),a,{riscos:1});for(let[o,s,c]of[[0,.78,.24],[-.2,.66,.17],[.21,.69,.18],[.06,.58,.15]])e.forma(e.aspero(a3(t+o*r*i,n-s*r,c*r,c*r*.8,0,6.28,16).slice(0,16),6,20),a,1);for(let i=0;i<5;i++){let o=t+e.entre(-.3,.3)*r,s=n-r*e.entre(.35,.5);e.talho(o,s,34,.6+i*.4,13,a).talho(o,s,30,2.4-i*.3,11,a)}}},berco:{passo:1.3,pende:!0,desenha(e,t,n,r,i,a){for(let i=0;i<4;i++)o3(e,a3(t,n,r*(.3+i*.3),r*(.26+i*.27),Math.PI,Math.PI*2,18),r*.05,a)}}},c3=64,l3=`#D8A23C`,u3=`#A9BE5A`,d3=(e,t,n,r)=>[[e,t],[n,t],[n,r],[e,r]];function f3(e,t,n,r=0){for(let i=0;i<e.lins;i++)for(let a=0;a<e.cols;a++){let o=e.em(a,i),s=a*c3,c=i*c3;if(o!==0&&o!==1){if(r){if(r===16?o!==16:o!==14&&o!==15)continue;let n=e.em(a,i-1)===0;if(e.em(a-1,i)!==o){let r=1;for(;e.em(a+r,i)===o;)r++;t.forma(d3(s,c+(n&&o!==15?7:0),s+r*c3,c+c3+1),o===14?`#a5701f`:o===16?`#173c40`:`#9fb9b4`)}if(o===15){for(let e=0;e<5;e++){let e=s+t.entre(4,60),n=c+t.entre(4,60),r=t.entre(4,11);t.disco(e,n,r+3,G,0,.3,.8,9).disco(e,n,r,`#dcefe9`,0,.4,.6,9)}continue}if(n)t.talho(s-6,c+8,c3+12,t.entre(-.03,.03),8,o===14?J:l2,.5),t.talho(s+t.entre(0,30),c+22,36,0,4,o===14?l3:l2,.5);else for(let e=0;e<2;e++)t.talho(s+t.entre(0,40),c+t.entre(6,58),t.entre(18,46),t.entre(-.1,.1),3.5,o===14?l3:`#3a7d80`,.4)}else{if(o===11){let r=e.em(a-1,i)===0,o=e.em(a+1,i)===0;for(let e=0;e<3;e++)t.talho(s+6+e*20+t.entre(-3,3),c-4,c3+10,1.57+t.entre(-.02,.02),14,e%2?n.osso:`#b98d5a`,.6).talho(s+9+e*20,c+t.entre(0,30),30,1.57,4,G,.8);for(let[e,n]of[[r,s+3],[o,s+c3-3]])if(e){t.ramo([[n,c-2],[n,c+c3+2]],[13,13],K,{z:.9,amp:2});for(let e=0;e<3;e++)t.talho(n-7,c+9+e*21,17,.2,5,G,1)}}if(o===17&&e.em(a-1,i)!==17&&e.em(a,i-1)!==17){let r=1,o=1;for(;e.em(a+r,i)===17;)r++;for(;e.em(a,i+o)===17;)o++;t.forma(t.aspero(d3(s-3,c-3,s+r*c3+3,c+o*c3+3),5,20),G,2);for(let e=0;e<r*o;e++){let e=s+t.entre(24,r*c3-24),i=c+t.entre(20,o*c3-20);t.disco(e,i,21,n.osso,0,.3).disco(e,i,15,G,0,.4).disco(e+2,i,7,n.noite,0,.5,1,9)}t.forma(t.aspero(d3(s,c-3,s+r*c3,c+6),2,14),n.osso,0,.5)}if(o===18&&e.em(a-1,i)!==18&&e.em(a,i-1)!==18){let r=1,o=1;for(;e.em(a+r,i)===18;)r++;for(;e.em(a,i+o)===18;)o++;let l=r*c3,u=o*c3,d=r>o;if(t.forma(d3(s-2,c-2,s+l+2,c+u+2),G),d)for(let e=0;e<l/30;e++)t.forma(t.aspero(d3(s+4+e*30,c+6,s+29+e*30,c+u-6),1.5,16),e%3?n.osso:K,0,.3);else for(let e=0;e<u/30;e++)t.forma(t.aspero(d3(s+7,c+4+e*30,s+l-7,c+28+e*30),2,16),e%4?n.osso:K,0,.3),t.talho(s+12,c+16+e*30,l-30,t.entre(-.04,.04),3,G,.5);if(!d)for(let e of[.2,.8])t.ramo([[s+l*e,c-4],[s+l*e,c+u+4]],[9,9],G,{z:.7,talhos:K})}o===2&&e.ficha.mapa[i][a]===`b`&&(t.talho(s+t.entre(4,30),c+4,30,-1+t.entre(-.4,.4),13,G,.8).talho(s+t.entre(6,32),c+3,25,-1+t.entre(-.4,.4),9,u3,1),t.talho(s+44,c+4,22,-2,8,u3,1))}}}if(!r&&e.estado===2){for(let n=1;n<e.lins;n++)for(let r=1;r<e.cols-1;r++)if(e.em(r,n)===1&&e.em(r,n-1)===0&&t.r()<.42){let e=r*c3+t.entre(6,50),i=t.entre(20,52);t.talho(e,n*c3+3,i,-1.57+t.entre(-.3,.3),5,G,.7);for(let r=0;r<3;r++){let a=n*c3-i*(.35+r*.27),o=(r%2?-.5:-2.6)+t.entre(-.2,.2);t.talho(e,a,27,o,13,G,.8).talho(e,a,23,o,9,r%2?u3:K,.9)}}}if(!r&&e.estado===1)for(let n=1;n<e.lins;n++)for(let r=0;r<e.cols;r++)e.em(r,n)===1&&e.em(r,n-1)===0&&t.r()<.5&&t.talho(r*c3+t.entre(0,40),n*c3+t.entre(4,12),t.entre(10,26),t.entre(-.3,.3),5,t.r()<.6?q:J,.9)}function p3(e,t,n,r,i){let a=t.em(n,r-1)!==13,o=t.em(n,r+1)!==13;e.forma(e.aspero(d3(-4,a?3:-3,c3+4,c3+(o?2:3)),4,13),G);for(let t=0;t<16;t++)e.talho(e.entre(-6,46),e.entre(6,60),e.entre(20,44),e.entre(-.35,.35),e.entre(4,8),t%4?`#E0A62C`:K,.3+t*.01);if(a)for(let t=0;t<7;t++)e.talho(4+t*9+e.entre(-3,3),12,e.entre(14,34),-1.57+e.entre(-.7,.7),5,t%3?`#E0A62C`:i.osso,.6);if(o)for(let t=0;t<3;t++)e.talho(10+t*20,c3-6,e.entre(18,44),1.57+e.entre(-.3,.3),5,i.osso,.2)}var m3={A:(e,t)=>{e.talho(0,16,62,-2.3,26,t,1).talho(0,16,62,-.84,26,t,1).disco(0,18,9,t,0,1)},G:(e,t)=>{e.ramo(X([-2,-34],[-4,4],[-30,34],[0,34],10),Z(9,11,11),t,{z:1}).ramo(X([0,34],[30,34],[30,2],[14,-2],8),Z(11,4,9),t,{z:1})},B:(e,t)=>{e.talho(0,30,70,-1.57,32,t,1).talho(-12,26,40,-2,16,t,1).talho(12,26,40,-1.1,16,t,1)},U:(e,t)=>{for(let n of[-20,0,20])e.talho(n-8,-32,70,1.4,15,t,1)},F:(e,t)=>{for(let n=0;n<3;n++)e.ramo(X([-30,24-n*22],[-6,6-n*22],[8,36-n*22],[32,12-n*22],9),Z(4,11,10),t,{z:1})},S:(e,t)=>{e.forma([[0,-36],[18,-4],[22,14],[12,30],[-12,30],[-22,14],[-18,-4]],t,0,1)},V:(e,t)=>{e.forma([[-24,6],[0,36],[24,6]],t,0,1).forma([[-24,-6],[0,-36],[24,-6]],t,0,1)}};function h3(e,t,n,r=0){let i=(e,n,r)=>{e.forma(e.aspero([[-n,4],[-n*.8,-r],[n*.8,-r],[n,4]],1.6,14),G,2),e.forma(d3(-n*.9,-r-7,n*.9,-r+2),t.osso,0,.4);for(let i=0;i<6;i++)e.talho(-n*.6+i*n*.22,-r+8,r*.6,1.57,3,t.osso,.5)};switch(e.tipo){case`no`:return{z:-4,d:e=>{e.ramo(X([0,-640],[14,-420],[-12,-200],[0,-58],14),Z(7,10,15),G,{talhos:t.osso,dens:.6}),e.disco(0,-32,30,G,0,.3,2).disco(0,-32,22,`#c69a62`,0,.5,1.5).disco(0,-32,14,G,0,.7,1,14).disco(0,-32,8,K,0,.9,.8,10);for(let t=0;t<7;t++)e.talho(Math.cos(t*.9)*16,-32+Math.sin(t*.9)*16,8,t*.9+1.5,3,G,.6)}};case`flor`:return{z:-4,d:e=>{e.ramo(X([0,6],[-8,-8],[8,-20],[0,-34],7),Z(9,6,8),G);for(let t=0;t<7;t++){let n=-3.14+t*.523;e.talho(0,-34,52,n,21,G,.3).talho(0,-34,45,n,14,t%2?`#C9A8E8`:K,.5)}for(let t=0;t<4;t++)e.talho(0,-34,34,.5+t*.7,10,G,.3).talho(0,-34,28,.5+t*.7,6,`#8E6BC4`,.5);e.disco(0,-36,10,G,0,.8,1,12).disco(0,-36,5,J,0,.9,.6,9)}};case`alavanca`:return{z:-3,fixo:e=>{e.forma(e.aspero([[-40,4],[-32,-24],[32,-24],[40,4]],1.5,12),G),e.forma([[-30,-19],[30,-19],[32,-15],[-32,-15]],t.osso,0,.4);for(let t=0;t<r;t++)e.talho((t-(r-1)/2)*13,-12,14,1.57,7,K,.6)},d:e=>{e.ramo([[0,-12],[3,-50],[0,-84]],[13,11,14],G).ramo([[0,-14],[3,-50],[0,-80]],[6,5,7],t.osso,{z:.5}),e.disco(0,-86,15,G,0,.6).disco(0,-86,9,K,0,.8)}};case`pavio`:return{z:-3,fogo:72,d:e=>{e.forma(e.aspero([[-22,4],[-17,-54],[17,-54],[22,4]],2,12),G).forma(e.aspero([[-15,0],[-11,-49],[11,-49],[15,0]],2,12),K,0,.4).ramo([[0,-50],[3,-70]],[5,4],G,{z:.6})}};case`fogueira`:return{z:-8,fogo:104,d:e=>{for(let n=0;n<9;n++){let r=-104+n*26,i=(n%2?1:-1)*40;e.ramo([[r,6],[r*.25+i*.4,-150+Math.abs(r)*.5]],[25,15],G,{z:n*.1,riscos:2,talhos:t.osso,dens:1.3})}for(let t=0;t<6;t++){let n=-3+t*.57,r=Math.cos(n)*118;e.forma(e.aspero([[r-24,6],[r-17,-16],[r+14,-20],[r+24,6]],2,12),G,0,1.2).talho(r-12,-9,24,0,5,K,1.4)}}};case`matriz`:return{d:e=>{e.ramo([[-18,4],[-8,-40]],[7,7],G).ramo([[18,4],[8,-40]],[7,7],G),e.forma(e.aspero(d3(-38,-88,38,-34),2,12),G,0,.3).forma(e.aspero(d3(-31,-81,31,-41),1.5,12),`#c69a62`,0,.5);for(let[t,n,r,i]of[[-22,-72,2,-72],[2,-72,2,-54],[2,-54,20,-54],[-22,-72,-22,-50],[-22,-50,-8,-50]])e.ramo([[t,n],[r,i]],[5,5],G,{z:.8,amp:.5})}};case`lasca`:return{z:-2,d:e=>{e.forma([[-4,-8],[-19,-34],[-8,-64],[9,-70],[20,-36],[8,-8]],G).forma([[-3,-15],[-12,-35],[-4,-57],[6,-61],[13,-36],[6,-15]],`#E8C27A`,0,.4);for(let t=0;t<4;t++)e.talho(-6+t*4,-56+t*2,36,1.5,2.6,t%2?G:K,.6)}};case`cantiga`:return{z:-2,d:e=>{e.ramo(X([-34,-40],[-14,-76],[10,-4],[36,-46],14),Z(12,12,15),G).ramo(X([-32,-40],[-14,-74],[10,-6],[34,-45],14),Z(6,6,15),K,{z:.5});for(let[t,n]of[[-18,-72],[6,-58],[26,-80]])e.disco(t,n,9,G,0,.6,.6,12).disco(t,n,5,J,0,.8,.4,9).ramo([[t+6,n],[t+8,n-26]],[4,3],G)}};case`veio`:return{z:-9,d:e=>{e.forma(e.aspero([[-52,6],[-36,-96],[-44,-230],[-20,-236],[0,-170],[20,-240],[46,-226],[34,-94],[54,6]],3,18),G,2);for(let t=0;t<4;t++)e.ramo(X([-18+t*12,2],[-30+t*18,-70],[-8+t*8,-130],[-28+t*19,-222],14),Z(8,5,15),l3,{z:.5});for(let t=0;t<10;t++)e.talho(e.entre(-28,24),e.entre(-210,-20),22,1.5,3.4,J,.9)}};case`dom`:return{z:-5,fixo:e=>i(e,46,34),d:e=>{e.disco(0,-84,44,G,0,.3,1.5).disco(0,-84,36,K,0,.5,1.5);let t={forma:(n,r,i,a)=>(e.forma(n.map(([e,t])=>[e*.68,t*.68-84]),r,i,a),t),talho:(n,r,i,a,o,s,c)=>(e.talho(n*.68,r*.68-84,i*.68,a,o*.68,s,c),t),disco:(n,r,i,a,o,s)=>(e.disco(n*.68,r*.68-84,i*.68,a,o,s),t),ramo:(n,r,i,a)=>(e.ramo(n.map(([e,t])=>[e*.68,t*.68-84]),r.map(e=>e*.68),i,a),t)};n&&m3[n](t,G)}};case`enxerto`:case`especial`:return i4(e.nome,!0);case`rodopio`:return i4(`rodopio`,!0);case`mecha`:case`resina`:case`alforje`:case`xale`:case`tabua`:case`chave`:case`apito`:return i4(e.tipo,!1);case`pessoa`:return{z:-5,d:e.nome===`macela`?e=>l4(e,r):c4[e.nome]};case`canteiro`:return{z:-7,d:e=>u4(e,r)};default:return null}}var g3=`#2B2733`,Q={osso:`#8C8478`,noite:g3},_3=2400,v3=e=>[...e].reduce((e,t)=>Math.imul(e,31)+t.charCodeAt(0)|0,7);function y3(e,t,n,r,i,a,o){let s=X([t,n+20],[t+r*.08*i,n-r*.35],[t-r*.14*i,n-r*.7],[t+r*.16*i,n-r],14),c=r*.17;e.ramo(s,Z(c,c*.16,15),a,{...o,amp:2});for(let[t,n,l]of[[.4,.3,-.27],[.55,-.3,-.3],[.72,.26,-.2],[.85,-.18,-.16]]){let u=s[Math.floor(t*14)],d=e.entre(.8,1.2)*r,f=[u[0]+n*d*i,u[1]+l*d],p=X(u,[u[0]+n*d*.6*i,u[1]+4],[f[0],u[1]+l*d*.35],f,9);if(e.ramo(p,Z(c*.42,c*.1,10),a,{...o,amp:1.4}),r>260){let t=p[6];e.ramo(X(t,[t[0]-n*50*i,t[1]-10],[t[0]-n*70*i,t[1]-40],[t[0]-n*60*i,t[1]-r*.13],6),Z(c*.2,c*.06,7),a,{...o,talhos:void 0})}}}function b3(e,t,n,r){let i=new d2(u2(v3(t))),a=Math.min(...n.map(e=>e[0]))*64,o=(Math.max(...n.map(e=>e[0]))+1)*64,s=Math.min(...n.map(e=>e[1]))*64,c=(Math.max(...n.map(e=>e[1]))+1)*64;if(r===6)for(let e=0;e<15;e++){let t=[i.entre(a-6,o+6),e%2?s-6:c+6],n=[i.entre(a-10,o+10),e%2?c:s],r=X(t,[i.entre(a-30,o+30),(t[1]*2+n[1])/3],[i.entre(a-30,o+30),(t[1]+n[1]*2)/3],n,10),l=i.entre(10,17);i.ramo(r,Z(l+6,l*.5+5,11),G,{z:e*.1}),i.ramo(r,Z(l,l*.4,11),Q.osso,{z:e*.1+.05,talhos:G,dens:.5})}else if(r===12){i.forma(i.aspero([[a-3,s-6],[o+3,s-6],[o+7,c+4],[a-7,c+4]],4,20),G),i.forma(i.aspero([[a+7,s],[o-7,s],[o-3,c-3],[a+3,c-3]],4,18),K,0,.3);for(let e=0;e<(o-a)/9;e++)i.talho(a+8+e*9,s+i.entre(0,30),i.entre(.3,.9)*(c-s),1.57+i.entre(-.03,.03),i.entre(3,8),i.r()<.5?Q.osso:`#cdbf9c`,.5);i.ramo([[(a+o)/2,s+40],[(a+o)/2-5,c-46]],[6,5],G,{z:1}),i.disco((a+o)/2,(s+c)/2,20,G,0,1.1).disco((a+o)/2,(s+c)/2,13,q,0,1.2).disco((a+o)/2,(s+c)/2,6,G,0,1.3)}else if(r===21){i.forma([[a+4,s-2],[o-4,s-2],[o-4,c+2],[a+4,c+2]],G);for(let e=a+12;e<o-16;e+=26)i.forma(i.aspero([[e,s+6],[e+20,s+6],[e+20,c-4],[e,c-4]],1.5,16),`#8a623c`,0,.3).talho(e+8,s+20,70,1.57,3,G,.4);for(let e of[.2,.8])i.ramo([[a,s+(c-s)*e],[o,s+(c-s)*e]],[11,11],K,{z:.6,talhos:G});let e=(a+o)/2,t=(s+c)/2;i.disco(e,t,23,G,0,1).disco(e,t,17,K,0,1.1).disco(e,t-4,6,G,0,1.2,.5,12).forma([[e-3,t-2],[e+3,t-2],[e+6,t+11],[e-6,t+11]],G,0,1.2)}else if(r===22){i.forma(i.aspero([[a-3,s-4],[o+3,s-4],[o+3,c+3],[a-3,c+3]],5,14),G);for(let e=0;e<26;e++){let t=i.entre(a+10,o-10),n=i.entre(s+8,c-8),r=i.entre(6,15);i.disco(t,n,r,e%3?`#8b5b39`:`#a9764a`,0,.3+e*.01,2.4,9).talho(t-r*.5,n,r,i.entre(-.3,.3),2.4,G,.6)}let e=(a+o)/2,t=(s+c)/2;i.disco(e,t+6,12,G,0,1);for(let n=0;n<4;n++)i.talho(e-12+n*8,t-4,18,-1.9+n*.22,7,G,1)}else if(r===8){i.forma([[a-2,s],[o+2,s],[o+2,c],[a-2,c]],G);for(let e=s+4;e<c-20;e+=34){let t=i.entre(-7,7),n=i.aspero([[a+5,e+t],[o-5,e-t],[o-5,e+24-t],[a+5,e+24+t]],2,14);i.forma(n,Q.osso,0,.3);for(let t=0;t<3;t++)i.talho(a+i.entre(6,26),e+i.entre(5,20),i.entre(16,32),i.entre(-.1,.1),2.4,G,.5)}i.talho((a+o)/2-8,s+20,c-s-50,1.5,8,G,.8)}else{let e=(a+o)/2;for(let[t,n]of[[-26,52],[24,62]])i.ramo(X([e+t,s-10],[e-t*1.4,s+(c-s)*.35],[e+t*2,s+(c-s)*.65],[e-t*.4,c+10],14),Z(n,n*.9,15),G,{riscos:2,talhos:Q.osso,dens:2.6,z:t>0?.4:0});for(let t=0;t<4;t++){let n=s+34+t*(c-s-60)/3;i.disco(e+(t%2?12:-12),n,20,G,0,1),i.disco(e+(t%2?12:-12),n,14,Q.osso,0,1.1),i.disco(e+(t%2?12:-12),n,9,G,0,1.2),i.disco(e+(t%2?12:-12),n,4,K,0,1.3)}}return i}function x3(e,t,n={canteiro:0,xales:0}){let r=!!e.ficha.regiao,i=e.ficha.regiao??`raso`,a=s3[i];Object.assign(Q,function(e){let t=ry[e.ficha.regiao??`raso`],n=(e,t,n)=>`#`+new V(e).lerp(new V(t),n).getHexString();return e.estado===1?{osso:n(t.osso,`#8C8478`,.75),noite:n(t.noite,`#211d1b`,.72)}:e.estado===2?{osso:n(t.osso,K,.16),noite:t.noite}:{osso:t.osso,noite:t.noite}}(e));let o=(e,t,n,r,i,o)=>a?a.desenha(e,t,n,r,i,o):y3(e,t,n,r,i,o,{riscos:1}),s=new ci,c=[],l=[],u=v3(e.ficha.id),d=()=>new d2(u2(u+c.length*97)),f=(e,t,n,r=s)=>{let i=e.geometria();c.push(i);let a=new _s(i,t);return a.position.z=n,r.add(a),a},p=e=>{let t=m2(e);return l.push(t),t},m=t=>{let n=new ci,r=1/t;return n.scale.set(r,r,1),n.position.set(e.w/2*(1-r),-(e.h/2)*(1-r),-2400*(r-1)),s.add(n),n},h=t=>e.w*t/2+1500,g=e.w/2,_=e.h/2,v=e.ficha.id===`sinos`?e.h:r?Math.max(960,e.h-128):960,y=a?1+Math.max(0,e.h/1080-1)*.45:1,b=t=>_+(Math.min(v,e.h)-420-_)*t+300,x=d(),S=h(.1),C=e.h*.1/2+800;for(let e=0;e<130;e++)x.talho(g+x.entre(-S,S),_+x.entre(-C,C*.5),x.entre(50,210),x.entre(-.1,.1),x.entre(2.5,6),Q.osso);if(!r){let e=[g+430,b(.1)-560];x.disco(e[0],e[1],92,Q.osso,0,1,3,40);for(let t=0;t<12;t++)x.talho(e[0]+x.entre(-60,20),e[1]+x.entre(-50,60),x.entre(20,60),.15,x.entre(3,6),Q.noite,1.5)}if(f(x,p({ilumina:!1}),0,m(.1)),[[.22,.86,250,520,9],[.42,.66,330,560,11],[.68,.34,300,620,15]].forEach(([t,n,i,s,c],l)=>{let u=d(),v=h(t),x=b(t)+20-l*6,S=l===2?G:Q.osso,C=[[g-v,x+1600]];for(let e=g-v;e<=g+v;e+=90)C.push([e,x+u.entre(-34,34)+Math.sin(e*.004+l)*40]);if(C.push([g+v,x+1600]),u.forma(u.aspero(C,3,40),S,1),!r||a||l===2)for(let e=g-v+u.entre(0,200);e<g+v;e+=u.entre(210,520)*(l<2?1:r&&!a?2.6:a?1.9:1.5)*(a?a.passo*1.35*y:1))o(u,e,x+20,u.entre(i,s)*y,u.r()<.5?1:-1,S);if(l<2)for(let e=0;e<60;e++)u.talho(g+u.entre(-v,v),x+u.entre(40,300),u.entre(30,110),0,u.entre(3,6),Q.noite,.5);else for(let e=0;e<130;e++)u.talho(g+u.entre(-v,v),x+u.entre(20,260),u.entre(24,90),u.entre(-.1,.1),u.entre(2,4),Q.osso,.5);let w=p({escura:r&&l<2?n+.05+l*.1:n,cor2:Q.noite,ilumina:!1,passo:c,angulo:l%2?.25:-.2}),T=m(t);if(f(u,w,0,T),r){let n=d(),r=_-250*(1-l*.1)-e.h*t*.22,c=[[g-v,1600]];for(let e=g-v;e<=g+v;e+=90)c.push([e,n.entre(-34,34)+Math.cos(e*.005+l)*46]);c.push([g+v,1600]),n.forma(n.aspero(c,3,40),S,1);for(let e=g-v+n.entre(0,200);e<g+v;e+=n.entre(190,430)*(a?2:1))(!a||a.pende)&&o(n,e,20,n.entre(i*.8,s*.9),n.r()<.5?1:-1,S);if(l===2)for(let e=0;e<90;e++)n.talho(g+n.entre(-v,v),n.entre(20,240),n.entre(24,90),n.entre(-.1,.1),n.entre(2,4),Q.osso,.5);let u=f(n,w,0,T);u.scale.y=-1,u.position.y=-r}}),e.ficha.id===`sinos`){let e=d();for(let t=0;t<9;t++){let n=g+(t-4)*250+e.entre(-60,60);e.ramo(X([n,_-1900],[n+130,_-700],[n-170,_+600],[n+50,_+1900],26),Z(e.entre(60,110),e.entre(70,130),27),G,{riscos:1,talhos:Q.osso,dens:.9})}f(e,p({escura:.3,cor2:Q.noite,ilumina:!1}),0,m(.8))}if(e.ficha.id===`beira`){let t=d(),n=e.h+500;for(let e=0;e<90;e++){let e=t.entre(2432,3584);t.talho(e,n,t.entre(500,1500)*(1-Math.abs(e-3008)/900),-1.57+(e-3008)*3e-4,t.entre(5,16),t.r()<.6?K:t.r()<.5?Q.osso:`#E5B52E`)}f(t,p({ilumina:!1}),-40)}let w=p({}),T=d();(function(e,t){let n=(t,n)=>{let r=t<0||t>=e.cols?e.em(Math.max(0,Math.min(e.cols-1,t)),n):e.em(t,Math.min(n,e.lins));return r===1||r===11||r===20},r=!!e.ficha.regiao,i=(e,t)=>t<0?r&&n(e,0):n(e,t);for(let n=r?-7:0;n<e.lins+6;n++)for(let r=-14;r<e.cols+14;r++){if(!i(r,n))continue;let a=r;for(;a+1<e.cols+14&&i(a+1,n);)a++;t.forma([[r*64-1,n*64-1],[(a+1)*64+1,n*64-1],[(a+1)*64+1,(n+1)*64+1],[r*64-1,(n+1)*64+1]],G,2),r=a}let a=(t,n)=>n<0&&!r||!i(t,n)&&!(t>=0&&t<e.cols&&n<e.lins&&e.rampa(t,n));for(let n=0;n<e.lins;n++)for(let r=-14;r<e.cols+14;r++){let o=r*64,s=n*64,c=r>=0&&r<e.cols?e.em(r,n):0;if(c===3||c===4){let e=c===3?[o-2,s+64+2]:[o-2,s-2],n=c===3?[o+64+2,s-2]:[o+64+2,s+64+2];t.forma([e,n,c===3?[o+64+2,s+64+2]:[o-2,s+64+2]],G,2);for(let r=0;r<4;r++){let r=t.r(),i=c===3?-.785:.785;t.talho(e[0]+(n[0]-e[0])*r,e[1]+(n[1]-e[1])*r+t.entre(10,30),t.entre(14,36),i,t.entre(2,4),t.r()<.5?Q.osso:K,.5)}t.ramo([e,[(e[0]+n[0])/2,(e[1]+n[1])/2],n],[5,9,5],Q.osso,{z:.4,amp:1.5})}if(i(r,n)){if(a(r,n-1)&&!(r>=0&&r<e.cols&&n>0&&e.em(r,n-1)===5)){t.forma(t.aspero([[o-2,s-3],[o+64+2,s-3],[o+64+2,s+8],[o-2,s+8]],1.8,13),Q.osso,0,.3),t.forma(t.aspero([[o-2,s+1],[o+64+2,s+1],[o+64+2,s+7],[o-2,s+7]],1.5,13),G,0,.4);for(let e=0;e<4;e++)t.talho(o+t.entre(0,64),s+t.entre(14,40),t.entre(16,46),t.entre(-.08,.08),t.entre(2,4.4),t.r()<.35?K:Q.osso,.5);if(t.r()<.3)for(let e=0,n=2+Math.floor(t.r()*4);e<n;e++)t.talho(o+t.entre(4,60),s+2,t.entre(12,30),-1.57+t.entre(-.5,.5),3.4,t.r()<.5?G:Q.osso,.6)}else for(let i=0;i<(n<e.lins?2:1);i++){let e=1;for(;e<6&&!a(r,n-e);)e++;t.r()<.75-e*.1&&t.talho(o+t.entre(0,50),s+t.entre(4,60),t.entre(12,34),t.entre(-.3,.3),t.entre(1.6,3),Q.osso,.5)}for(let e of[-1,1])if(a(r+e,n)){let n=e<0?o:o+64;t.forma(t.aspero([[n-3,s-1],[n+3,s-1],[n+3,s+64+1],[n-3,s+64+1]],2,14),G,0,.2);for(let r=0;r<2;r++)t.talho(n-e*t.entre(7,20),s+t.entre(0,34),t.entre(16,40),1.57+t.entre(-.1,.1),t.entre(2,3.6),Q.osso,.5)}if(a(r,n+1)&&n+1<e.lins&&(t.forma(t.aspero([[o,s+64-3],[o+64,s+64-3],[o+64,s+64+4],[o,s+64+4]],3,12),G,0,.2),t.r()<.35)){let e=o+t.entre(8,56),n=t.entre(26,90);t.ramo(X([e,s+64-4],[e+8,s+64+n*.3],[e-10,s+64+n*.6],[e+4,s+64+n],6),Z(9,2,7),G,{z:-.5})}}}})(e,T),function(e,t){for(let n=0;n<e.lins;n++)for(let r=0;r<e.cols;r++){let i=r*64,a=n*64,o=e.em(r,n);if(o===2&&e.em(r-1,n)!==2){let o=1;for(;e.em(r+o,n)===2;)o++;let s=o*64,c=[[i-26,a+26],[i-8,a+10]];for(let e=0;e<=o*2;e++)c.push([i+s*e/(o*2),a+11+t.entre(-1.5,1.5)]);c.push([i+s+10,a+10],[i+s+30,a-2]),t.ramo(c,c.map((e,t)=>t<1||t>c.length-2?6:22),G,{riscos:2,talhos:Q.osso,dens:1.5,z:0}),t.ramo([[i,a+1],[i+s,a+1]],[4,4],Q.osso,{z:.4});for(let e=0;e<o;e++){let e=i+t.entre(10,s-10);t.ramo(X([e,a+18],[e+6,a+34],[e-8,a+50],[e,a+t.entre(56,110)],5),Z(7,1.6,6),G,{z:-.5})}}if(o===20){let o=e.solido(r+1,n)?0:64;t.ramo([[i+t.entre(8,52),a],[i+o*.4+t.entre(10,34),a+34],[i+t.entre(10,52),a+64]],[2,4,2],Q.noite,{z:.7})}if(o===5)for(let e=0;e<4;e++){let n=i+8+e*16+t.entre(-4,4),r=t.entre(36,62),o=t.entre(-9,9);t.forma([[n-11,a+64+2],[n+o-3,a+64-r+6],[n+o,a+64-r-6],[n+o+3,a+64-r+6],[n+11,a+64+2]],G,0,.1),t.forma([[n+o*.72-4.4,a+64-r*.66],[n+o,a+64-r],[n+o*.72+4.4,a+64-r*.66],[n+o*.72,a+64-r*.56]],l2,0,.3)}}}(e,T),f3(e,T,Q),f(T,w,0);let E=d();f3(e,E,Q,16),E.vazia||f(E,p({ilumina:!1,alfa:.82}),14);let D=d();f3(e,D,Q,14),D.vazia||f(D,p({ilumina:!1,alfa:e.mergulha?.5:.82}),14);let O=`#`+new V(Q.osso).lerp(new V(G),.62).getHexString(),ee=d();for(let t=2;t<e.cols-2;t++)for(let n=2;n<e.lins;n++)if(e.em(t,n)===1&&e.em(t,n-1)===0&&e.em(t-1,n)===1&&e.em(t+1,n)===1&&e.em(t,n-2)===0){let e=ee.r();if(e<(i===`raso`||i===`raizame`?.085:.035))[`matrizes`,`fole`,`cortica`,`sereno`,`palhal`].includes(i)?o(ee,t*64+32,n*64+4,ee.entre(210,360),ee.r()<.5?1:-1,O):y3(ee,t*64+32,n*64,ee.entre(190,430),ee.r()<.5?1:-1,G,{riscos:2,talhos:Q.osso,dens:1.1});else if(e<.15)for(let e=0;e<6;e++)ee.talho(t*64+e*9,n*64+4,ee.entre(24,58),-1.57+ee.entre(-.45,.45),4,Q.osso)}ee.vazia||f(ee,w,-30);let k=d();for(let t=g-e.w*1.3/2;t<g+e.w*1.3/2;t+=k.entre(900,1700)){let e=_+(v-420-_)*1.3+560;k.ramo(X([t-260,e+60],[t-90,e-60],[t+120,e-50],[t+330,e+80],14),Z(70,46,15),G,{talhos:Q.noite,dens:.6})}f(k,p({ilumina:!1}),0,m(1.3));let te=new Map,ne=new Map,A=new Map,j=[],re=null;for(let t=0;t<e.lins;t++)for(let n=0;n<e.cols;n++){let r=e.em(n,t);if(r!==6&&r!==7&&r!==8&&r!==12&&r!==21&&r!==22)continue;let i=e.grupo(n,t);if(te.has(i.id))continue;let a=new ci;f(b3(e,i.id,i.blocos,i.tipo),w,4,a),te.set(i.id,a),s.add(a)}let ie=e.moveis.map((e,t)=>{let n=new d2(u2(u+500+t)),r=new ci;return function(e,t,n,r){let i=t.w*c3;if(t.tipo===`afunda`){for(let t of[.16,.84])e.ramo(X([i*t,6],[i*t+12,-160],[i*t-14,-420],[i*t+4,-900],12),Z(8,5,13),G,{z:-1,talhos:n.osso,dens:.5});let t=[[-20,20],[4,8]];for(let e=1;e<8;e++)t.push([i*e/8,15+Math.sin(e)*2]);t.push([i-4,8],[i+20,22]),e.ramo(t,t.map((e,n)=>n<1||n>t.length-2?9:30),G,{riscos:2,talhos:n.osso,dens:1.8}),e.ramo([[0,2],[i,2]],[5,5],K,{z:.5})}else if(r===`veredas`){e.forma(e.aspero([[-8,0],[i+8,0],[i+2,16],[i*.7,25],[i*.3,25],[-2,16]],1.5,18),G),e.forma(e.aspero([[-3,3],[i+3,3],[i-4,13],[i*.68,19],[i*.32,19],[4,13]],1.2,18),n.osso,0,.3);for(let t=0;t<i/22;t++)e.talho(10+t*22,6,16,.5,3,G,.5);e.ramo([[-9,-9],[-5,4]],[6,7],n.osso,{z:.4}).ramo([[i+9,-9],[i+5,4]],[6,7],n.osso,{z:.4});for(let t=0;t<3;t++){let n=i*(.25+t*.25);e.ramo(X([n,22],[n+12,60],[n-12,90],[n+5,130],7),Z(7,2,8),G,{z:-1})}}else{e.forma(e.aspero(d3(-2,0,i+2,74),3,18),G),e.forma(e.aspero(d3(5,7,i-5,66),3,18),n.osso,0,.3);for(let t=0;t<i/12;t++){let t=e.entre(14,i-14),n=e.entre(18,58);e.disco(t,n,e.entre(3,8),G,0,.5,1.5,8)}for(let t=0;t<i/24;t++)e.talho(8+t*24,e.entre(20,52),20,e.entre(-.2,.2),3,G,.5);e.ramo([[0,3],[i,3]],[6,6],K,{z:.6});for(let t=0;t<i/40;t++)e.talho(20+t*40,70,e.entre(20,46),1.57,7,l3,-.2)}}(n,e.f,Q,i),f(n,w,2,r),r.position.set(e.x0,-e.y,0),s.add(r),r}),ae=(e.ficha.prensas??[]).map((e,t)=>{let n=new d2(u2(u+700+t)),r=new ci;return function(e,t,n){let r=t.w*c3,i=Math.min(190,(t.y1-t.y0)*c3*.5),a=(t.y1-t.y0)*c3+200;e.ramo([[r/2,-a],[r/2,-i+6]],[54,54],G);for(let t=-a;t<-i;t+=22)e.talho(r/2-27,t,56,.24,9,n.osso,.3);e.forma(e.aspero(d3(-3,-i,r+3,0),2,24),G),e.forma(e.aspero(d3(10,-i+12,r-10,-34),2,24),n.osso,0,.2),e.forma(d3(24,-i+26,r-24,-48),G,0,.3);let o=r/2,s=-i/2-12;for(let t=0;t<9;t++)e.talho(o,s,46,-2.9+t*.33,8,t%2?n.osso:K,.4);e.ramo([[o,s+30],[o,s-20]],[9,5],n.osso,{z:.5});for(let t=0;t<r/32;t++)e.forma([[t*32+3,-22],[t*32+29,-22],[t*32+16,1]],l2,0,.5);e.forma(d3(0,-30,r,-21),K,0,.6)}(n,e,Q),f(n,w,3,r),r.position.x=e.x*64,s.add(r),r}),M=new Map,oe=new Map;for(let t=0;t<e.lins;t++)for(let n=0;n<e.cols;n++)if(e.em(n,t)===13){let r=new d2(u2(n*31+t)),i=new ci;p3(r,e,n,t,Q),f(r,w,1,i),i.position.set(n*64,-t*64,0),s.add(i),M.set(`${n},${t}`,i)}let se=null;if(i===`sereno`&&e.estado===0){let t=d();(function(e,t,n){for(let r=0;r<t.w*t.h/21e3;r++)e.talho(e.entre(-500,t.w),e.entre(0,t.h),e.entre(360,980),e.entre(-.03,.03),e.entre(26,76),r%3?n.osso:K,e.entre(0,6))})(t,e,Q),se=p({ilumina:!1,alfa:.3}),f(t,se,46)}let ce={E:null,D:null};for(let[t,n]of[[`E`,9],[`D`,10]]){let r=[];for(let t=0;t<e.lins;t++)for(let i=0;i<e.cols;i++)e.t[t*e.cols+i]===n&&r.push([i,t]);if(!r.length)continue;let i=d(),a=Math.min(...r.map(e=>e[0]))*64,o=(Math.max(...r.map(e=>e[0]))+1)*64,c=Math.min(...r.map(e=>e[1]))*64,l=(Math.max(...r.map(e=>e[1]))+1)*64,u=Math.max(2,Math.round((o-a)/30));for(let e=0;e<u;e++){let t=a+(e+.5)*(o-a)/u,n=[[t+i.entre(-5,5),c-4],[t+i.entre(-6,6),(c+l)/2],[t,l+2]];i.ramo(n,[25,29,9],Q.osso,{z:e*.1}),i.ramo(n,[19,23,5],G,{z:e*.1+.05,riscos:2,talhos:Q.osso,dens:1.4})}for(let e of[.28,.66])i.ramo([[a-4,c+(l-c)*e],[o+4,c+(l-c)*e+7]],[13,11],K,{z:1,talhos:G});let p=new ci;f(i,w,5,p),p.visible=!1,s.add(p),ce[t]=p}let le=(e,t,n=-6)=>{let r=new ci,i=new d2(u2(v3(e.id)));return t(i),f(i,w,0,r),r.position.set(e.x,-e.y,n),s.add(r),r};for(let n of e.coisas)if(n.tipo===`sino`&&ne.set(n.id,le(n,e=>{e.ramo([[0,-248],[3,-153],[0,-58]],[3,4,5],G),e.forma(e.aspero([[-9,-62],[9,-62],[21,-44],[25,-18],[34,-6],[-34,-6],[-25,-18],[-21,-44]],1,12),G,0,1),e.forma([[-4,-57],[6,-57],[16,-42],[20,-17],[26,-10],[-26,-10],[-20,-17],[-15,-42]],Q.osso,0,1.2);for(let t=0;t<5;t++)e.talho(-16+t*7,-46+t,30,1.57,3.4,t%2?K:G,1.4);e.disco(0,-3,7,G,0,1.1,.6,12),e.ramo([[-40,-250],[0,-244],[44,-256]],[10,15,7],G,{talhos:Q.osso})})),n.tipo===`marco`&&A.set(n.id,le(n,e=>{e.forma(e.aspero([[-22,4],[-25,-96],[-10,-122],[13,-118],[25,-92],[21,4]],1.6,14),G,2),e.forma([[-15,-2],[-17,-92],[-7,-112],[9,-109],[17,-90],[14,-2]],Q.osso,0,.3);for(let t=0;t<9;t++)e.talho(e.entre(-13,9),e.entre(-90,-30),e.entre(18,40),1.57,2.6,G,.5);[[-88,10],[-66,-6],[-44,4]].forEach(([t,n])=>e.forma([[-12+n,t],[8+n,t-4],[10+n,t+6],[-11+n,t+8]],G,0,.6))})),n.tipo===`podao`&&!t&&(re=le(n,e=>{e.forma([[-8,8],[8,8],[11,-42],[-6,-48]],K,0,.5),e.forma([...X([-8,-42],[6,-94],[52,-94],[56,-40],9),...X([50,-42],[34,-60],[16,-56],[8,-32],9).slice(1)],K,0,.5),e.forma(e.aspero([[-4,6],[4,6],[7,-44],[-2,-46]],.5,10),G,0,1),e.forma([...X([-3,-42],[10,-84],[46,-84],[50,-48],9),...X([50,-48],[34,-66],[14,-62],[4,-38],9).slice(1)],G,0,1);for(let t=0;t<5;t++)e.talho(8+t*7,-66+Math.abs(t-2)*2,9,-.4+t*.25,3,K,1.4);for(let t=0;t<7;t++)e.talho(0,-40,26,-2.9+t*.45,2.4,q,.2)})),n.tipo===`braseiro`){let e=le(n,e=>{e.ramo([[-30,4],[-12,-34]],[8,9],G),e.ramo([[30,4],[12,-34]],[8,9],G),e.ramo([[0,4],[0,-34]],[7,9],G);for(let[t,n]of[[-30,-12],[30,12],[0,0]])e.ramo([[t,4],[n,-30]],[13,14],Q.osso,{z:-.5});e.forma(e.aspero([[-49,-56],[49,-56],[33,-27],[13,-18],[-13,-18],[-33,-27]],1.2,12),K,0,.45),e.forma(e.aspero([[-44,-52],[44,-52],[30,-30],[12,-22],[-12,-22],[-30,-30]],1.2,12),G,0,.5);for(let t=0;t<8;t++)e.talho(-30+t*7,-46+Math.abs(t-4),13,.3,3,t%2?K:Q.osso,.8)});j.push({x:n.x,y:n.y-56,malha:e,id:n.id,tipo:`braseiro`})}let ue=ry[i].dom;for(let t of e.coisas){let r=t.tipo===`alavanca`&&e.ficha.ordem?e.ficha.ordem.indexOf(e.coisas.filter(e=>e.tipo===`alavanca`||e.tipo===`pavio`).indexOf(t))+1:0,i=h3(t,Q,ue,t.tipo===`canteiro`?n.canteiro:t.tipo===`pessoa`?n.xales:r);i&&(i.fixo&&le(t,i.fixo,(i.z??-6)+1.5),oe.set(t.id,le(t,i.d,i.z)),i.fogo&&j.push({x:t.x,y:t.y-i.fogo,malha:oe.get(t.id),id:t.id,tipo:t.tipo===`pavio`?`pavio`:`fogueira`}))}if(e.ficha.porta){let t=e.t.findIndex(e=>e===18),n=(t<0?44:t%e.cols)*64;for(let e=0;e<7;e++){let t=n-90-e*104,r=(7.4+e%2*1.1)*64,i=new ci,a=d();a.ramo([[0,-r],[0,-44]],[5,5],G).forma(a.aspero([[-24,2],[-30,-34],[0,-50],[30,-34],[24,2]],1,12),G).forma([[-15,-5],[-19,-28],[0,-38],[19,-28],[15,-5]],Q.noite,0,.3),f(a,w,0,i),i.position.set(t,-r,-10),s.add(i),j.push({x:t,y:r-12,malha:i,id:`lampada:${e}`,tipo:`lampada`})}}return{raiz:s,quebraveis:te,sinos:ne,marcos:A,podao:re,portas:ce,fogos:j,moveis:ie,prensas:ae,coisas:oe,palhas:M,nevoa:se,soltar(){s.removeFromParent(),c.forEach(e=>e.dispose()),l.forEach(e=>e.dispose())}}}function S3(e){let t=new d2(u2(e?71:37));if(!e){let e=X([0,4],[-7,-14],[9,-26],[1,-46],9);t.ramo(e,Z(11,6,10),K,{z:-.4,amp:.6}),t.ramo(e,Z(6,2.4,10),G,{amp:.5});for(let[e,n,r]of[[1,-44,-2.3],[1,-44,-.8],[-1,-25,-2.8],[3,-28,-.2]])t.talho(e,n,27,r,15,G,.1).talho(e,n,24,r,10,q,.3);for(let e=0;e<5;e++)t.disco(-20+e*10,0,5,G,0,.5,.5,9).disco(-20+e*10,0,3,K,0,.6,.4,8);return t}y3(t,0,0,205,1,G,{riscos:2,talhos:K,dens:1.2});for(let e=0;e<22;e++){let n=t.entre(0,6.28),r=t.entre(-62,70),i=t.entre(-214,-96);t.talho(r,i,24,n,13,G,1).talho(r,i,20,n,8,e%3?K:q,1.2)}return t}var C3=`#8C8478`,w3=`#B98A4A`,T3=m2({ilumina:!1}),E3=m2({ilumina:!1,inverte:!0}),e6=e=>(e=Math.max(0,Math.min(1,e)))*e*(3-2*e),t6=new Map,n6=(e,t,n)=>{let r=t6.get(e);if(!r){let t=new d2(u2(e.length*131+e.charCodeAt(0)));n(t),r=t.geometria(),t6.set(e,r)}let i=new _s(r,T3);return i.position.z=t,i};function r6(e,t,n,r=()=>{},i=2.2,a=C3){return n6(e,n,e=>{e.forma(f2(t,i),a,0,-.5).forma(e.aspero(t,.5,9),G),r(e)})}var i6=(e,t,n,r,i,a,o,s,c=1.5,l=K)=>{for(let u=0;u<t;u++)e.talho(e.entre(n,r),e.entre(i,a),e.entre(o*.6,o*1.3),s+e.entre(-.2,.2),e.entre(c*.7,c*1.3),e.r()<.5?l:C3,.3)},a6=(e,t,n,r=0)=>Array.from({length:e},(i,a)=>[Math.cos(a/e*6.2832)*t,r+Math.sin(a/e*6.2832)*n]),o6=class{tipo;grupo=new ci;p={};acesos=[];inv=!1;passoT=0;xA=0;giro=0;constructor(e){this.tipo=e,this.montar();for(let e of Object.values(this.p))e.parent||this.grupo.add(e)}por(e,t,n,r=0,i=1,a=1){let o=this.p[e];o.position.x=t,o.position.y=-n,o.rotation.z=-r,o.scale.set(i,a,1)}aceso(e,t,n,r){let i=n6(e,n,r);this.p[t].add(i),this.acesos.push(i),i.visible=!1}montar(){let e=this.p;switch(this.tipo){case`galhada`:e.tronco=n6(`gal:tronco`,0,e=>{let t=X([0,12],[14,-50],[-16,-100],[2,-158],12);e.ramo(t,Z(58,30,13),C3,{amp:1,z:-.5}),e.ramo(t,Z(52,25,13),G,{riscos:2,talhos:C3,dens:1.8,amp:1}),e.ramo(X([-8,-150],[-12,-180],[10,-196],[-2,-222],7),Z(18,4,8),G,{talhos:C3})});for(let[t,n]of[[`gE`,-1],[`gD`,1]])e[t]=new ci,e[t].add(n6(`gal:`+t,1,e=>{let t=(t,n)=>{e.ramo(t,Z(n+4,n*.25+3,t.length),C3,{amp:.6,z:-.5}),e.ramo(t,Z(n,n*.2,t.length),G,{amp:.6,talhos:C3})};t(X([0,0],[46*n,6],[84*n,-18],[128*n,-74],10),21),t(X([52*n,2],[74*n,6],[100*n,6],[134*n,-16],7),12),t(X([78*n,-20],[80*n,-44],[72*n,-62],[84*n,-96],7),11)})),this.aceso(`gal:a`+t,t,2,e=>{for(let[t,r,i]of[[128,-74,-.95],[134,-16,-.6],[84,-96,-1.45]])e.talho(t*n,r,24,n>0?i:3.1416-i,9,l2,.3).talho(t*n-6*n,r+4,34,n>0?i:3.1416-i,15,G,0)});e.olho=new ci,this.aceso(`gal:olho`,`olho`,3,e=>{e.talho(-15,0,14,.3,6,l2),e.talho(3,4,14,-.3,6,l2)});break;case`catador`:{let t=[[-4,0],[4,0],[3,20],[11,24],[-4,25]];e.pE=r6(`cat:p`,t,-2),e.pD=r6(`cat:p`,t,2),e.saco=r6(`cat:saco`,X([-4,6],[-44,10],[-46,-38],[-8,-34],12),-1,e=>{i6(e,9,-32,-12,-24,0,12,.4),e.talho(-12,-32,12,.6,3,w3,.4)}),e.corpo=r6(`cat:corpo`,[[-15,4],[-17,-16],[-8,-32],[8,-33],[17,-14],[13,4]],0,e=>i6(e,9,-11,5,-26,-2,11,1.4)),e.cab=r6(`cat:cab`,[[-26,-2],[-10,-8],[-4,-19],[8,-19],[13,-8],[30,0],[16,3],[26,13],[7,11],[-7,9],[-12,3]],3,e=>{i6(e,6,-6,8,-15,-6,9,.2),e.disco(10,4,2.4,K,0,.5,.2,8)}),e.peneira=r6(`cat:pen`,a6(14,15,5),4,e=>{for(let t=0;t<4;t++)e.talho(-10+t*4,-2+t%2*3,10,.1,1.2,K,.3)});break}case`fuligem`:for(let t=0;t<9;t++)e[`n`+t]=r6(`ful:`+t%3,new d2(u2(t%3+3)).aspero(a6(11,20-t%3*4,17-t%3*3),2.6,99),t*.3,e=>i6(e,7,-10,4,-10,10,11,.5+t));e.nucleo=r6(`ful:nuc`,Array.from({length:22},(e,t)=>{let n=t/22*6.2832,r=t%2?24:36;return[Math.cos(n)*r,Math.sin(n)*r]}),5,e=>i6(e,12,-16,8,-16,14,13,.3)),this.aceso(`ful:olho`,`nucleo`,1,e=>{e.talho(-12,-9,13,.45,6,l2),e.talho(7,-4,13,-.45,6,l2);for(let t=0;t<11;t++){let n=t/11*6.2832;e.talho(Math.cos(n)*25,Math.sin(n)*25,13,n,4,l2)}});break;case`copeiro`:{e.saia=r6(`cop:saia`,[[-13,-66],[13,-66],[17,-40],[26,0],[12,4],[-12,4],[-25,0],[-17,-40]],0,e=>{i6(e,14,-14,12,-56,-14,20,1.5),e.forma([[2,-60],[13,-58],[18,-12],[4,-10]],K,0,.4),i6(e,4,5,12,-50,-24,12,1.5,1.4,G)}),e.cab=r6(`cop:cab`,[[-11,2],[-14,-14],[-5,-26],[9,-25],[14,-12],[22,-7],[13,-3],[10,5]],2,e=>{i6(e,5,-8,4,-21,-8,8,.5),e.talho(4,-2,17,-.25,4,K,.4),e.talho(2,-12,8,0,2.4,K,.4)});let t=[[-4,0],[4,0],[3,22],[4,44],[-3,44],[-4,22]];e.bE=r6(`cop:b`,t,-2),e.bD=r6(`cop:b`,t,3);for(let t=0;t<4;t++)e[`pr`+t]=r6(`cop:prato`,a6(14,17,4.4),4+t*.2,e=>e.talho(-11,-1,20,0,2,K,.3),1.8,K);e.mao=new ci,this.aceso(`cop:mao`,`mao`,5,e=>{for(let t=0;t<6;t++){let n=t/6*6.28;e.talho(Math.cos(n)*20,Math.sin(n)*9,12,n,4.5,l2)}});break}case`rolha`:e.corpo=r6(`rol:corpo`,[[-25,2],[-27,-18],[-24,-48],[-14,-56],[12,-54],[25,-46],[29,-20],[24,2]],0,e=>{for(let t=0;t<16;t++)e.disco(e.entre(-20,20),e.entre(-46,-4),e.entre(1.2,3.4),t%3?w3:K,0,.3,.3,7);i6(e,6,-20,4,-50,-2,15,.1)},2.4,w3),e.cara=n6(`rol:cara`,2,e=>{e.talho(6,-36,15,.4,5,K),e.talho(8,-25,13,-.4,5,K),e.talho(9,-12,14,0,4,K)}),e.faixa=new ci,this.aceso(`rol:aceso`,`faixa`,3,e=>{for(let t=0;t<6;t++)e.talho(29,-50+t*9,20,(t-2.5)*.1,6,l2).talho(25,-50+t*9,30,(t-2.5)*.1,10,G,-.2)});break;case`raizcega`:e.monte=n6(`rai:monte`,1,e=>{e.forma(e.aspero([[-44,3],[-26,-9],[-4,-15],[20,-10],[44,3]],1.5,8),w3,0,-.3),e.forma(e.aspero([[-40,4],[-24,-6],[-4,-11],[18,-7],[40,4]],1.5,8),G),i6(e,6,-24,8,-5,0,14,0)}),e.raiz=new ci,e.raiz.add(n6(`rai:raiz`,0,e=>{for(let[t,n,r,i]of[[0,142,30,14],[-19,84,17,-12],[19,98,18,16]]){let a=X([t,18],[t+i,-n*.35],[t-i,-n*.7],[t+i*.4,-n],11);e.ramo(a,Z(r+5,5,12),w3,{amp:.5,z:-.4}),e.ramo(a,Z(r,2,12),G,{amp:.5,talhos:K,dens:1})}})),this.aceso(`rai:pontas`,`raiz`,1,e=>{for(let[t,n,r]of[[0,142,14],[-19,84,-12],[19,98,16]])e.talho(t+r*.2,-n+32,42,-1.5708,10,l2)}),e.fenda=new ci,this.aceso(`rai:fenda`,`fenda`,3,e=>{for(let t=0;t<7;t++)e.talho(-38+t*11,2,20+(3-Math.abs(3-t))*7,-1.5708+(t-3)*.13,6,l2).talho(-38+t*11,6,30+(3-Math.abs(3-t))*7,-1.5708+(t-3)*.13,11,G,-.2)});break;case`aceiro`:{let t=[[-6,0],[6,0],[5,26],[4,44],[17,49],[-5,50],[-4,26]];e.pE=r6(`ace:p`,t,-3),e.pD=r6(`ace:p`,t,-1),e.manto=r6(`ace:manto`,[[-9,-4],[8,-4],[18,12],[21,34],[14,62],[5,54],[-4,66],[-14,56],[-25,64],[-27,34],[-20,10]],1,e=>{for(let t=0;t<5;t++)for(let n=0;n<5;n++){let r=-19+n*8+t%2*4,i=8+t*11;e.forma([[r-4,i-5],[r+3,i-4],[r+5,i+3],[r,i+10],[r-5,i+3]],t%2?C3:`#5F594F`,0,.3+t*.02),e.talho(r,i-3,10,1.5,1.3,G,.6)}},2.4,K),e.cab=r6(`ace:cab`,[[-16,4],[-19,-14],[-10,-31],[6,-35],[17,-24],[26,-9],[15,0],[10,6]],3,e=>{i6(e,9,-12,6,-28,-6,12,.9),e.talho(8,-14,14,.25,4.4,K,.4)},2.4,K);let n=[[-4,0],[5,0],[4,20],[3,38],[-3,38],[-4,20]];e.bE=r6(`ace:b`,n,-2),e.bD=r6(`ace:b`,n,6),e.lanca=new ci,e.lanca.add(r6(`ace:cabo`,[[-70,-2.4],[66,-2.4],[66,2.4],[-70,2.4]],4,()=>{},1.8,K),r6(`ace:cone`,[[60,-4],[72,-6],[90,-15],[100,-11],[108,0],[100,11],[90,15],[72,6],[60,4]],5,e=>i6(e,8,68,88,-9,9,13,0),2,K)),this.aceso(`ace:ponta`,`lanca`,6,e=>{e.talho(88,0,42,0,9,l2,.2),e.talho(84,-13,30,.1,5,l2),e.talho(84,13,30,-.1,5,l2)}),e.pano=r6(`ace:pano`,[[-20,-12],[18,-14],[26,4],[12,22],[-4,14],[-18,20],[-26,4]],7,e=>i6(e,9,-14,8,-8,10,15,.4))}}}atualizar(e,t,n,r,i){let a=this.p,o=e.seq!==3,s=o&&e.estado===`avisar`,c=o&&e.estado===`atacar`,l=e.estado===`recuperar`,u=Math.floor(r*12)/12,d=s?Math.sin(r*70)*2:0;this.passoT+=Math.abs(t-this.xA)/34,this.xA=t,this.grupo.position.set(t,-n,4),this.grupo.scale.x=e.dir;for(let t of this.acesos)t.visible=s&&(e.t>4||Math.floor(r*20)%2==0)||c;this.inv!==e.brilho>2&&(this.inv=e.brilho>2,this.grupo.traverse(e=>{e instanceof _s&&(e.material=this.inv?E3:T3)}));let f=(e,t,n,r,i)=>this.por(e,t,n,Math.sin(this.passoT+r)*i);switch(this.tipo){case`galhada`:{let t=c?e6(e.t/5):l?1-e6((e.t-74)/22):0,n=s?e6(e.t/14)*.3:0,r=Math.sin(u*1.2)*.02;this.grupo.scale.x=1,this.por(`tronco`,d,0),this.por(`gE`,d,-138,n-t*1.5+r+d*.02),this.por(`gD`,d,-138,-n+t*1.5+r-d*.02),this.por(`olho`,0,-118);break}case`catador`:{this.grupo.visible=e.b===0;let t=Math.min(1,Math.abs(e.vx)/300),n=Math.abs(Math.sin(this.passoT))*4*t,i=s?.5:0,a=e.a&&l?Math.sin(r*50)*1.5:0,o=.75+Math.min(1,e.carga/20)*.6;f(`pE`,-6+a,-24,0,.9*t),f(`pD`,6+a,-24,3.14,.9*t),this.por(`saco`,-6+a,-28-n,-.1-t*.15,o,o),this.por(`corpo`,a,-22-n,.18*t+i),this.por(`cab`,9+a+i*16,-50-n+i*18,.1*t+i+Math.sin(u*3)*.05),this.por(`peneira`,20+Math.sin(u*8)*(t?0:3),-18-n+i*10,.1);break}case`fuligem`:{let t=s?e6(e.t/20):c?1:l?1-e6((e.t-28)/18):0;for(let e=0;e<9;e++){let n=e*.698+r*(e%2?.7:-.5),i=Y(30+Math.sin(r*1.7+e*2)*15,10,t)+e%3*5;this.por(`n`+e,Math.cos(n)*i+d,-26+Math.sin(n)*i*.72,n,Y(1,.7,t),Y(1,.7,t))}let n=Math.max(.01,t);this.giro+=i*(c?18:2),this.por(`nucleo`,d,-26,c?0:Math.sin(r*3)*.1,n*(c?1.25:1),n*(c?.82:1)),a.nucleo.visible=t>.05;break}case`copeiro`:{let t=Math.sin(u*4)*.04,n=+!!c,i=l?Math.sin(this.passoT*1.5)*.12:0,o=e.carga;this.por(`saia`,d,0,i+t*.5),this.por(`cab`,2+d,-66,t+i-(s?.15:0)),this.por(`bE`,-8,-62,l?2.6+Math.sin(r*24)*.7:2.7+t),this.por(`bD`,9,-62,l?-2.6-Math.sin(r*27)*.7:s?2.2:n?-1.35:-2.7-t);for(let e=0;e<4;e++){let t=a[`pr`+e];t.visible=!l&&e<o-+!!s,this.por(`mao`,50,-56,0,.5,.5),this.por(`pr`+e,2+Math.sin(u*3+e)*(1+e)*.8+d,-98-e*8,Math.sin(u*4+e)*.07)}if(s){let e=o===1;a.pr3.visible=!0,this.por(`pr3`,-32,-92,-.6,e?1.5:1,e?1.7:1),this.por(`mao`,-32,-92,0,e?1.5:1,e?1.5:1)}break}case`rolha`:{let t=s?e.t/52:0,n=1-t*.24+(c?.3:0),a=l?Math.sin(r*9)*.16*Math.max(0,1-e.t/110):0,o=e.estado===`aproximar`?Math.sin(this.passoT*1.4)*.16:0;c?this.giro+=i*22:this.giro=0;for(let e of[`corpo`,`cara`,`faixa`])this.por(e,d*t*2-t*8,c?-28:0,a+o,n,2-n);if(c)for(let e of[`corpo`,`cara`,`faixa`])this.por(e,0,0,0,1.18,.86);break}case`raizcega`:{let t=c?e6(e.t/4):l?1-e6((e.t-58)/14):0,n=e.estado===`aproximar`||s;this.grupo.scale.x=1,a.monte.visible=n||t>0||e.estado===`perceber`,this.por(`monte`,d,0,0,1,n?1+Math.sin(r*30)*.16:1),a.raiz.visible=t>.02,this.por(`raiz`,0,0,l?Math.sin(r*2.2)*.07+e6(e.t/20)*.12:0,Y(.7,1,t),t),this.por(`fenda`,0,0,0,1,s?.5+e.t/26*.7:1),a.fenda.visible=s;break}case`aceiro`:this.aceiro(e,r,u,d,f)}}aceiro(e,t,n,r,i){let a=e.ataque,o=e.estado===`avisar`,s=e.estado===`atacar`,c=e.estado===`recuperar`,l=Math.min(1,Math.abs(e.vx)/250),u=-50+Math.sin(n*2)*1,d=.08,f=-1.15,p=16,m=-60,h=0,g=0,_=e.t;if(this.p.pano.visible=!1,e.seq===0)f=-1.5708,p=22,m=-52,h=.2;else if(e.seq===1){let e=e6((_-40)/50);f=Y(-1.5708,-.5,e),h=Y(.2,-.05,e)}else if(e.seq===3)g=20,d=.45,f=-1.5708,p=28,m=-44,h=.55;else if(o&&a===`estocada`){let e=e6(_/14);g=12*e,d=Y(.08,.3,e),f=Y(-1.15,-.02,e),p=Y(16,-26,e)+r,m=-54}else if(s&&a===`estocada`)g=15,d=.55,f=0,p=Y(-10,40,e6(_/4)),m=-54;else if(o&&a===`varrida`){let e=e6(_/20);g=20*e,d=-.12*e,f=Y(-1.15,2.75,e)+r*.01,p=Y(16,-10,e),m=Y(-60,-46,e)}else if(s&&a===`varrida`){let e=e6(_/8);g=24,d=.35,f=Y(2.75,.12,e),p=Y(-10,34,e),m=-30}else if(o&&a===`abafador`){let e=e6(_/16);d=-.2*e,f=Y(-1.15,-2.2,e),p=Y(16,-6,e),m=Y(-60,-84,e),this.p.pano.visible=!0,this.por(`pano`,-52*e+r,-140*e-20,t*2)}else if(s&&a===`abafador`)f=-.3,p=30,m=-70,d=.3;else if(c&&a===`caido`){let e=e6(_/10)-e6((_-70)/14);g=24*e,d=.5*e,h=.5*e,f=Y(-1.15,-.35,e),m=-40,p=24}else if(c&&a!==`recuo`){let e=1-e6(_/34);g=10*e,d=.08+.3*e,f=Y(-1.15,.35,e),h=.2*e}u+=g*.7;let v=Math.sin(d)*44,y=u-44+Math.abs(Math.sin(d))*6,b=(50-g*.7)/50;if(l>.15&&!s)i(`pE`,-6,u,0,.55*l),i(`pD`,7,u,3.14,.55*l);else{let e=s||g>8?.55:.1;this.por(`pE`,-6,u,e,1,b),this.por(`pD`,7,u,-e,1,b)}this.por(`manto`,v,y,d+.04*Math.sin(n*3)+l*.08,1,1),this.por(`cab`,v+2,y-2,d*.5+h),this.por(`lanca`,p,m+g*.5,f);let x=(e,t,n)=>{let r=p+Math.cos(f)*(e===`bD`?6:-22)-t,i=m+g*.5+Math.sin(f)*(e===`bD`?6:-22)-n,a=Math.hypot(r,i);this.por(e,t,n,Math.atan2(i,r)-1.5708,1,Math.max(.5,Math.min(1.35,a/38)))};x(`bD`,v+5,y+8),x(`bE`,v-8,y+8)}},s6=600,c6=class{malha;n=0;teto=s6;m=new ar;c=new V;d=new Float32Array(s6*14);constructor(){let e=new mo;e.setAttribute(`position`,new Ca(new Float32Array([-.5,0,0,.05,.5,0,.5,0,0,-.5,0,0,.5,0,0,-.05,-.5,0]),3)),this.malha=new tc(e,new Eo({side:2}),s6),this.malha.frustumCulled=!1,this.malha.instanceMatrix.setUsage(yt),this.malha.setColorAt(0,this.c),this.malha.count=0}nova(e){if(this.n>=this.teto)return;let t=this.n++,n=t*14,r=e.vida??.5;this.d.set([e.x,e.y,e.vx??0,e.vy??0,r,r,e.tam??14,e.fino??.25,e.g??0,e.freio??0,e.ang??0,e.gira??0,+!!e.segue,e.z??20],n),this.malha.setColorAt(t,this.c.set(e.cor))}leque(e,t){for(let n=0;n<e;n++)this.nova(t(n))}limpar(){this.n=0}passo(e){let t=this.d,n=this.malha.instanceColor.array;for(let r=0;r<this.n;r++){let i=r*14;if(t[i+4]-=e,t[i+4]<=0){let e=--this.n;e!==r&&(t.copyWithin(i,e*14,e*14+14),n.copyWithin(r*3,e*3,e*3+3)),r--;continue}let a=Math.exp(-t[i+9]*e);t[i+2]*=a,t[i+3]=t[i+3]*a+t[i+8]*e,t[i]+=t[i+2]*e,t[i+1]+=t[i+3]*e,t[i+10]+=t[i+11]*e;let o=t[i+12]?Math.atan2(-t[i+3],t[i+2]):t[i+10],s=t[i+4]/t[i+5],c=Math.min(1,s*2.4)*Math.min(1,(1-s)*12+.3),l=t[i+6]*c,u=t[i+6]*t[i+7]*c,d=Math.cos(o),f=Math.sin(o);this.m.set(d*l,-f*u,0,t[i],f*l,d*u,0,-t[i+1],0,0,1,t[i+13],0,0,0,1),this.malha.setMatrixAt(r,this.m)}this.malha.count=this.n,this.malha.instanceMatrix.needsUpdate=!0,this.malha.instanceColor.needsUpdate=!0}},$=(e,t)=>e+(t-e)*Math.random(),l6=22,u6=class{max;malha;pos;cor;c=new V;n=0;constructor(e,t){this.max=e;let n=new mo;this.pos=new Ca(new Float32Array(e*3),3),this.cor=new Ca(new Float32Array(e*3),3),this.pos.setUsage(yt),this.cor.setUsage(yt),n.setAttribute(`position`,this.pos),n.setAttribute(`cor`,this.cor),n.setAttribute(`tipo`,new Ca(new Float32Array(e),1)),this.malha=new _s(n,m2({ilumina:!1})),this.malha.frustumCulled=!1,this.malha.position.z=t}zerar(){this.n=0}tri(e,t,n,r,i,a,o,s=0){if(!(this.n+3>this.max)){this.c.set(o);for(let[o,c]of[[e,t],[n,r],[i,a]])this.pos.setXYZ(this.n,o,-c,s),this.cor.setXYZ(this.n++,this.c.r,this.c.g,this.c.b)}}pronta(){this.malha.geometry.setDrawRange(0,this.n),this.pos.needsUpdate=this.cor.needsUpdate=!0}},d6=class{r;cena=new gi;cam=new td(30,1,200,4e4);part=new c6;boneco=new r3;sala=null;cx=0;cy=0;olha=0;chaoY=0;tremor=0;balanco=new Map;rel=0;bichos=new Map;saindo=[];antes=new Map;plantas=[];formas=[];tinta=m2({});forro=0;giro=new Map;clarao=0;arco=new u6(264,30);fogo=new u6(1800,2);voa=new u6(6e3,24);veu;vh=1080;vw=1920;fecho=0;forcaTremor=1;teto=2;menu=!1;constructor(e){this.r=new h_({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.r.outputColorSpace=`srgb-linear`,this.r.setClearColor(g3),this.cena.background=new V(g3),this.veu=new _s(new gl(1,1),new Eo({color:G,transparent:!0,opacity:0,depthTest:!1})),this.veu.renderOrder=9,this.veu.frustumCulled=!1,this.cena.add(this.part.malha,this.boneco.grupo,this.arco.malha,this.fogo.malha,this.voa.malha,this.veu),this.boneco.grupo.position.z=8,this.medir(),addEventListener(`resize`,()=>this.medir())}reduzir(){this.teto=Math.max(.75,this.r.getPixelRatio()*.75),this.medir()}medir(){let e=innerWidth,t=innerHeight,n=e/t;this.r.setPixelRatio(Math.min(devicePixelRatio,this.teto)),this.r.setSize(e,t,!1),this.vh=t<520?860:1080,this.vh*n<940&&(this.vh=940/n),this.vh*n>2500&&(this.vh=2500/n),this.vw=this.vh*n,this.cam.aspect=n,this.cam.fov=2*Math.atan(this.vh/2/_3)*180/Math.PI,this.cam.updateProjectionMatrix()}remontar(e){this.sala?.soltar(),this.sala=x3(e.sala,e.g.podao,{canteiro:this.canteiro=Ey(e.g),xales:e2(e.g,`xale`)}),this.cena.add(this.sala.raiz),this.cena.background.set(Q.noite),this.giro.clear()}canteiro=0;trocarSala(e){this.part.limpar(),this.balanco.clear(),this.remontar(e);{let t=e.sala,n=0;if(t.ficha.regiao)for(;n<t.lins&&Array.from({length:t.cols},(e,r)=>t.em(r,n)).every(e=>e===1);)n++;this.forro=Math.max(0,n*64-120)}for(let e of this.bichos.values())e.grupo.removeFromParent();this.bichos.clear();for(let e of this.saindo)e.b.grupo.removeFromParent();this.saindo=[],this.antes.clear(),this.plantar(e),this.boneco.asa.solta=!0,this.chaoY=e.p.y,this.olha=e.p.dir*120,this.centrar(e,e.p.x,e.p.y,1)}plantar(e){this.plantas.forEach(e=>e.g.removeFromParent()),this.plantas=[],this.formas.length||(this.formas=[S3(!1).geometria(),S3(!0).geometria()]);for(let t of[...e.g.muda?[e.g.muda]:[],...e.g.arvores])if(t.sala===e.sala.ficha.id){let n=new ci;n.add(new _s(this.formas[t===e.g.muda?0:1],this.tinta)),n.position.set(t.x,-t.y,-3),this.cena.add(n),this.plantas.push({chave:t,g:n})}}guardar(e){let t=this.antes;for(let n of[e.inimigos,e.tiros,e.soltos])for(let e of n){let n=t.get(e);n?(n[0]=e.x,n[1]=e.y):t.set(e,[e.x,e.y])}t.size>160&&t.clear()}centrar(e,t,n,r){let i=e.sala,a=Math.max(0,i.h),o=this.vw/2,s=this.vh/2,c=i.w>this.vw?Math.max(o,Math.min(i.w-o,t+this.olha)):i.w/2,l=this.chaoY-this.vh*.16,u=Math.max(Math.min(s+this.forro,a-s)-(i.ficha.id===`sinos`||i.ficha.regiao?0:260),Math.min(a-s+20,l));this.cx+=(c-this.cx)*r,this.cy+=(u-this.cy)*(r===1?1:Math.min(1,r*(n>this.chaoY+200?2.2:1)))}eventos(e,t){let n=t.p,r=this.part;for(let i of e){if(i.t===`sala`&&this.trocarSala(t),this.eventoDoCorpo(i,t),this.eventoDoMundo(i,t),i.t===`mov`){if(i.a===`pulo`&&r.leque(7,e=>({x:n.x+$(-14,14),y:n.y-2,vx:$(-150,150),vy:$(-110,-20),g:300,freio:3,vida:$(.2,.42),tam:$(10,24),cor:e%3?Q.osso:K,segue:!0})),i.a===`folego`&&r.leque(20,e=>{let t=e/20*6.283;return{x:n.x+Math.cos(t)*26,y:(n.avesso?n.y-88:n.y)+Math.sin(t)*8,vx:Math.cos(t)*300,vy:Math.sin(t)*90+(n.avesso?-60:60),freio:4,vida:$(.25,.5),tam:$(18,40),fino:.14,cor:e%3?K:J,segue:!0}}),i.a===`asa`&&r.leque(10,e=>({x:n.x-n.dir*$(0,70),y:n.y-$(70,120),vx:-n.dir*$(40,160),vy:$(-50,30),freio:2,vida:$(.3,.6),tam:$(20,50),fino:.08,cor:e%2?K:Q.osso,segue:!0})),i.a===`agarra`&&r.leque(8,e=>({x:n.x+n.dir*24,y:n.y-$(20,70),vx:-n.dir*$(40,200),vy:$(-140,60),g:700,freio:1,vida:$(.25,.5),tam:$(8,20),cor:e%2?`#c69a62`:G,gira:7})),i.a===`mergulho`&&r.leque(22,()=>({x:n.x+$(-30,30),y:n.y-$(20,60),vx:$(-170,170),vy:$(-420,-60),g:1100,freio:.8,vida:$(.35,.8),tam:$(10,26),fino:.4,cor:Math.random()<.5?`#D8A23C`:J,segue:!0})),i.a===`gancho`&&r.leque(8,()=>({x:n.x,y:n.y-60,vx:$(-200,200),vy:$(-200,200),freio:4,vida:.25,tam:22,fino:.14,cor:K,segue:!0})),i.a===`pouso`&&i.v>500){let e=Math.min(1,i.v/1500);r.leque(6+Math.round(e*12),t=>{let r=t%2?1:-1;return{x:n.x+r*12,y:n.y-3,vx:r*$(80,380)*(.5+e),vy:$(-90,-10),g:240,freio:4.5,vida:$(.25,.5),tam:$(12,30),cor:t%3?Q.osso:K,segue:!0}}),e>.85&&(this.tremor=Math.max(this.tremor,4))}i.a===`esquiva`&&r.leque(12,e=>({x:n.x-n.dir*$(0,20),y:n.y-$(2,50),vx:-n.dir*$(60,320),vy:$(-40,10),freio:4,vida:$(.2,.45),tam:$(18,46),fino:.14,cor:e%2?K:Q.osso,segue:!0})),i.a===`carga`&&r.leque(14,()=>{let e=$(0,6.28);return{x:n.x+Math.cos(e)*20,y:n.y-56+Math.sin(e)*20,vx:Math.cos(e)*260,vy:Math.sin(e)*260,freio:5,vida:.35,tam:24,fino:.18,cor:q,segue:!0}}),i.a===`lanca`&&r.leque(12,()=>({x:n.x+$(-14,14),y:n.y+$(-6,20),vx:-n.vx*.3+$(-90,90),vy:-n.vy*.3+$(-60,60),freio:3,vida:$(.2,.45),tam:$(14,30),fino:.16,cor:Math.random()<.4?q:K,segue:!0}))}if(i.t===`acerto`){let e=i.dano>=14,t=i.golpe===`enganche`?0:n.dir;this.tremor=Math.max(this.tremor,e?6:2.5),r.nova({x:i.x,y:i.y,vida:.14,tam:e?190:130,fino:.1,cor:i.aparado?`#FFFFFF`:K,ang:$(.5,1.1)*-n.dir,z:32}),r.nova({x:i.x,y:i.y,vida:.11,tam:e?120:80,fino:.12,cor:K,ang:$(2,2.6),z:32}),r.leque(e?18:10,e=>({x:i.x,y:i.y,vx:t*$(80,560)+$(-130,130),vy:$(-380,120),g:1300,freio:1.2,vida:$(.25,.6),tam:$(10,26),cor:i.aparado?`#FFFFFF`:e%4==0?q:e%2?K:Q.osso,gira:$(-12,12),ang:$(0,6),z:28})),i.golpe===`enganche`&&r.leque(9,()=>({x:n.x,y:i.alvo.y0,vx:$(-300,300),vy:$(-60,160),freio:4,vida:.3,tam:20,fino:.18,cor:q,segue:!0})),this.balanco.set(i.alvo.id,i.golpe===`enganche`?1.4:n.dir*(e?1.6:1))}if(i.t===`quebrou`){this.tremor=Math.max(this.tremor,7);let e=this.sala?.quebraveis.get(i.alvo.id);e&&(e.visible=!1,this.sala.quebraveis.delete(i.alvo.id));for(let[e,t]of i.blocos)r.leque(13,r=>({x:(e+Math.random())*64,y:(t+Math.random())*64,vx:n.dir*$(40,480)+$(-120,120),vy:$(-520,40),g:1500,freio:.8,vida:$(.5,1.1),tam:$(20,64),fino:$(.14,.3),cor:r%3==0?G:r%3==1?Q.osso:K,gira:$(-9,9),ang:$(0,6)}))}if(i.t===`podao`){let e=this.sala?.podao;e&&(e.visible=!1),r.leque(40,()=>{let e=$(-3.1,0);return{x:n.x,y:n.y-30,vx:Math.cos(e)*$(80,420),vy:Math.sin(e)*$(80,520),g:500,freio:1.6,vida:$(.5,1.3),tam:$(12,34),fino:.18,cor:Math.random()<.6?q:J,segue:!0}})}if(i.t===`dano`&&(this.tremor=9,this.fecho=.3,r.leque(22,e=>({x:n.x,y:n.y-40,vx:$(-460,460),vy:$(-520,60),g:1100,freio:1,vida:$(.3,.7),tam:$(14,34),cor:e%2?G:l2,gira:8,ang:$(0,6)}))),i.t===`rompeu`){this.tremor=Math.max(this.tremor,10);let e=this.sala?.quebraveis.get(i.id);e&&(e.visible=!1,this.sala.quebraveis.delete(i.id));for(let[e,t]of i.blocos)r.leque(14,n=>({x:(e+Math.random())*64,y:(t+Math.random())*64,vx:$(-520,200),vy:$(-480,60),g:1500,freio:.8,vida:$(.5,1.1),tam:$(20,60),fino:$(.2,.4),cor:n%3==0?G:n%3==1?Q.osso:K,gira:$(-9,9),ang:$(0,6)}))}if(i.t===`aviso`){let e=i.e,t=e.y-e.h*.7;r.leque(5,()=>{let n=$(0,6.28);return{x:e.x+Math.cos(n)*70,y:t+Math.sin(n)*60,vx:-Math.cos(n)*260,vy:-Math.sin(n)*220,vida:.24,tam:26,fino:.16,cor:l2,segue:!0}})}if(i.t===`ataque`&&(i.e.tipo===`raizcega`||i.e.ataque===`varrida`)){let e=i.e;this.tremor=Math.max(this.tremor,4),r.leque(16,t=>({x:e.x+$(-50,50)+(e.tipo===`aceiro`?e.dir*70:0),y:e.y-4,vx:$(-260,260),vy:$(-520,-80),g:1300,freio:1,vida:$(.3,.7),tam:$(12,34),cor:t%3?Q.osso:G,gira:7,ang:$(0,6)}))}if(i.t===`golpeou`){let e=i.dano>=14,t=i.golpe===`enganche`||i.golpe===`fagulhas`?0:n.dir;this.tremor=Math.max(this.tremor,i.aparado?3:e?7:3),r.nova({x:i.x,y:i.y,vida:.14,tam:e?210:140,fino:.1,cor:i.aparado?`#FFFFFF`:K,ang:$(.5,1.1)*-n.dir,z:32}),r.nova({x:i.x,y:i.y,vida:.11,tam:e?140:90,fino:.12,cor:K,ang:$(2,2.6),z:32}),r.leque(e?20:11,e=>({x:i.x,y:i.y,vx:t*$(60,620)*(i.aparado?-.5:1)+$(-150,150),vy:$(-420,140),g:i.aparado?700:1300,freio:1.2,vida:$(.22,.6),tam:$(10,30),cor:i.aparado?`#FFFFFF`:e%3==0?G:e%3==1?K:Q.osso,gira:$(-12,12),ang:$(0,6),z:28}))}if(i.t===`derrotado`){let e=i.e,t=this.bichos.get(e),n=e.y-e.h*.5;this.tremor=Math.max(this.tremor,6),t&&(this.bichos.delete(e),this.saindo.push({b:t,e,t:0,x:e.x,y:e.y})),e.tipo!==`aceiro`&&(r.leque(26,t=>{let r=t/26*6.283;return{x:e.x+Math.cos(r)*22,y:n+Math.sin(r)*22,vx:Math.cos(r)*430,vy:Math.sin(r)*430,freio:4.2,vida:.55,tam:30,fino:.16,cor:t%2?l2:K,segue:!0}}),r.leque(16,()=>({x:e.x+$(-24,24),y:n+$(-30,30),vx:$(-60,60),vy:$(-190,-50),freio:.8,vida:$(.6,1.4),tam:$(8,22),fino:.3,cor:K,gira:2,ang:$(0,6)})))}if(i.t===`ferida`&&(this.tremor=7+i.dano*4,this.fecho=.3,r.leque(26,e=>({x:n.x,y:n.y-46,vx:i.dir*$(40,620)+$(-120,120),vy:$(-480,120),g:1100,freio:1,vida:$(.3,.7),tam:$(14,36),cor:e%3==0?q:e%3==1?G:K,gira:8,ang:$(0,6)}))),i.t===`apagada`&&(this.tremor=6,this.fecho=.2,r.leque(26,()=>({x:n.x+$(-26,26),y:n.y-$(10,80),vx:$(-60,60),vy:$(-170,-40),freio:.7,vida:$(.7,1.5),tam:$(14,40),fino:.3,cor:Math.random()<.5?Q.osso:G,gira:$(-2,2),ang:$(0,6)}))),i.t===`perfeita`&&r.leque(22,e=>{let t=e/22*6.283;return{x:n.x,y:n.y-44,vx:Math.cos(t)*520,vy:Math.sin(t)*520,freio:5.5,vida:.36,tam:36,fino:.1,cor:e%2?J:K,segue:!0}}),i.t===`cura`&&r.leque(26,e=>{let t=e/26*6.283;return{x:n.x+Math.cos(t)*12,y:n.y-46+Math.sin(t)*12,vx:Math.cos(t)*250,vy:Math.sin(t)*250-90,freio:3,vida:$(.4,.8),tam:22,fino:.2,cor:e%3?q:J,segue:!0}}),i.t===`emBrasa`&&r.leque(18,()=>{let e=1+Math.floor(Math.random()*6);return{x:this.boneco.asa.px[e],y:this.boneco.asa.py[e],vx:$(-120,120),vy:$(-280,-60),freio:1.4,vida:$(.4,.9),tam:$(12,28),fino:.2,cor:Math.random()<.6?q:J,segue:!0}}),i.t===`fagulhas`&&r.leque(44,e=>{let t=e/44*6.283;return{x:i.x,y:i.y,vx:Math.cos(t)*$(420,760),vy:Math.sin(t)*$(420,760),g:500,freio:2.6,vida:$(.3,.7),tam:$(18,40),fino:.14,cor:e%3?q:J,segue:!0}}),i.t===`tiroQuebra`){let e=i.tipo===`abafador`;r.leque(e?12:15,t=>({x:i.x,y:i.y,vx:$(-300,300),vy:$(-360,90),g:1300,freio:1,vida:$(.25,.6),tam:$(8,e?30:22),cor:e?t%2?G:Q.osso:t%3?K:G,gira:10,ang:$(0,6)}))}i.t===`rebateu`&&(this.tremor=Math.max(this.tremor,4),r.nova({x:i.x,y:i.y,vida:.14,tam:180,fino:.1,cor:`#FFFFFF`,ang:1,z:32}),r.leque(10,()=>({x:i.x,y:i.y,vx:n.dir*$(100,500),vy:$(-200,200),freio:2,vida:.3,tam:22,fino:.14,cor:q,segue:!0}))),i.t===`caroco`&&r.leque(4,()=>({x:i.x,y:i.y-8,vx:$(-60,60),vy:$(-200,-70),freio:2,vida:.3,tam:14,fino:.2,cor:K,segue:!0})),(i.t===`roubo`||i.t===`toca`||i.t===`baque`)&&(i.t===`baque`&&(this.tremor=Math.max(this.tremor,8)),r.leque(i.t===`baque`?18:9,e=>({x:i.x,y:i.y-$(2,i.t===`baque`?60:10),vx:$(-240,240),vy:$(-260,-30),g:700,freio:2.5,vida:$(.25,.6),tam:$(12,30),cor:e%3?Q.osso:K,gira:5,ang:$(0,6)}))),i.t===`muda`&&(this.plantas=this.plantas.filter(e=>{let n=e.chave===t.g.muda||t.g.arvores.includes(e.chave);return n||e.g.removeFromParent(),n}),r.leque(34,()=>({x:i.x+$(-20,20),y:i.y-$(0,40),vx:$(-150,150),vy:$(-420,-80),freio:1.4,vida:$(.5,1.2),tam:$(12,28),fino:.2,cor:Math.random()<.6?q:K,segue:!0}))),i.t===`arvore`&&r.leque(20,()=>({x:i.x+$(-60,60),y:i.y-$(100,210),vx:$(-40,40),vy:$(20,130),freio:.6,vida:$(.7,1.5),tam:$(12,24),fino:.4,cor:Math.random()<.5?q:K,gira:2,ang:$(0,6)})),i.t===`chefe`&&i.fase===`entra`&&(this.tremor=Math.max(this.tremor,6)),i.t===`voltou`&&(this.boneco.asa.solta=!0,this.chaoY=t.p.y,this.centrar(t,t.p.x,t.p.y,1)),i.t===`descanso`&&r.leque(30,()=>({x:n.x+$(-60,60),y:n.y-$(0,60),vx:$(-30,30),vy:$(-260,-60),freio:1,vida:$(.6,1.4),tam:$(10,24),fino:.2,cor:Math.random()<.7?q:J,segue:!0}))}}eventoDoMundo(e,t){let n=this.part,r=t.p,i=(e,t,r,i,a=1)=>n.leque(r,n=>{let o=n/r*6.283+$(-.1,.1);return{x:e+Math.cos(o)*14,y:t+Math.sin(o)*14,vx:Math.cos(o)*$(140,420)*a,vy:Math.sin(o)*$(140,420)*a,freio:2.6,vida:$(.5,1.2),tam:$(12,34),fino:.18,cor:i[n%i.length],segue:!0}}),a=(e,t,r,i)=>{for(let[a,o]of e.length>40?e.filter((e,t)=>t%3==0):e)n.leque(t,e=>({x:(a+Math.random())*64,y:(o+Math.random())*64,vx:$(-90,90),vy:$(-i,20),g:i>200?-120:700,freio:1,vida:$(.4,1.1),tam:$(12,40),fino:.22,cor:r[e%r.length],segue:!0}))};if(e.t===`nivel`&&this.remontar(t),e.t===`dom`&&(this.clarao=1,i(r.x,r.y-84,56,[K,J,Q.osso],1.6)),e.t===`achou`&&i(e.x,e.y,e.tipo===`lasca`?30:22,e.tipo===`lasca`?[`#E8C27A`,K]:e.tipo===`cantiga`?[J,K]:[`#c69a62`,K]),e.t===`alavanca`){let n=t.sala.coisas.find(t=>t.id===e.id);this.tremor=Math.max(this.tremor,e.certa?5:2),n&&i(n.x,n.y-60,12,e.certa?[K,J]:[G,Q.osso],.7)}if(e.t===`pavio`){let n=t.sala.coisas.find(t=>t.id===e.id);n&&i(n.x,n.y-74,26,[q,J])}if(e.t===`semBrasa`&&n.leque(7,()=>({x:r.x+r.dir*24,y:r.y-50,vx:r.dir*$(20,90),vy:$(-90,-20),freio:2,vida:.4,tam:18,fino:.4,cor:Q.osso,segue:!0})),e.t===`brasa`&&n.leque(10,()=>({x:r.x+r.dir*24,y:r.y-48,vx:-r.dir*$(20,190),vy:$(-120,90),freio:3,vida:$(.2,.45),tam:$(12,26),fino:.2,cor:Math.random()<.6?q:J,segue:!0})),e.t===`derreteu`){let t=this.sala?.quebraveis.get(e.id);t&&(t.visible=!1,this.sala.quebraveis.delete(e.id)),a(e.blocos,12,[K,`#cdbf9c`,q],60)}if(e.t===`palha`){for(let[t,n]of e.blocos){let e=this.sala?.palhas.get(`${t},${n}`);e&&(e.visible=!1)}a(e.blocos,9,[q,J,`#E0A62C`,G],420),this.tremor=Math.max(this.tremor,3)}if(e.t===`esquentaPalha`&&n.leque(8,()=>({x:e.x+$(-40,40),y:e.y+$(0,20),vy:$(-120,-40),vida:$(.4,.8),tam:16,fino:.3,cor:q,segue:!0})),e.t===`prensa`){let r=t.sala.ficha.prensas[e.i],i=(r.x+r.w/2)*64,a=r.y1*64;Math.abs(i-this.cx)<this.vw*.7&&(this.tremor=Math.max(this.tremor,5),n.leque(14,e=>{let t=e%2?1:-1;return{x:i+t*r.w*64/2,y:a-6,vx:t*$(80,460),vy:$(-120,-10),g:300,freio:3.4,vida:$(.25,.6),tam:$(14,36),cor:e%3?Q.osso:K,segue:!0}}))}e.t===`avesso`&&n.leque(30,t=>({x:r.x+$(-36,36),y:r.y-$(0,88),vx:$(-50,50),vy:(e.sim?-1:1)*$(120,460),freio:1.6,vida:$(.4,.9),tam:$(14,44),fino:.12,cor:t%2?`#C9A8E8`:K,segue:!0})),e.t===`queima`&&(this.tremor=9,this.clarao=1,i(r.x,r.y-80,70,[q,J,K],2.2)),e.t===`rebrota`&&n.leque(60,e=>({x:this.cx+$(-.5,.5)*this.vw,y:this.cy+$(-.1,.5)*this.vh,vx:$(-30,30),vy:$(-190,-40),freio:.5,vida:$(1.2,3),tam:$(12,30),fino:.4,cor:e%3?`#A9BE5A`:K,gira:$(-2,2),ang:$(0,6)})),e.t===`veio`&&!e.aberto&&i(r.x,r.y-60,12,[`#D8A23C`,G],.5)}mundo(e,t,n){let r=this.sala,i=e.sala,a=this.part,o=e.tocadas(),s=e.noPerto(),c=e=>Math.abs(e-this.cx)>this.vw*.75;r.nevoa&&(r.nevoa.uniforms.alfa.value=.14+e.nevoa*.62),i.moveis.forEach((e,t)=>{let n=r.moveis[t];n&&e.f.tipo!==`toco`&&(n.position.set(e.x0,-e.y,0),n.visible=!c((e.x0+e.x1)/2)||e.x1-e.x0>this.vw)}),i.ficha.prensas?.forEach((n,i)=>{let a=e.prensa(i),o=r.prensas[i];o.position.y=-(n.y0+(n.y1-n.y0)*a)*64+(e.prensaTreme(i)?Math.sin(t*90)*5-8:0),o.visible=!c((n.x+n.w/2)*64)});for(let l of i.coisas){let u=r.coisas.get(l.id);if(!u)continue;let d=t*1.6+l.x*.01;if(l.tipo===`pessoa`)u.visible=!c(l.x),u.scale.set(l.nome===`barro`?1:e.p.x<l.x-20?-1:1,1+Math.sin(t*2.2+l.x)*.012,1),u.rotation.z=Math.sin(t*1.3+l.x)*.014;else if(yy(l.tipo))u.visible=!e.g.achados.includes(l.id)&&!c(l.x),l.tipo!==`matriz`&&(u.position.y=-l.y+Math.sin(d)*5,u.rotation.z=Math.sin(d*.7)*.07),u.visible&&Math.random()<n*1.5&&a.nova({x:l.x+$(-26,26),y:l.y-$(10,70),vy:-24,vida:.7,tam:14,fino:.18,cor:K});else{if(u.visible=!c(l.x),l.tipo===`dom`&&(u.visible&&=!e.p.dons.includes(ry[i.ficha.regiao].dom),u.position.y=-l.y+Math.sin(d)*6,u.visible&&Math.random()<n*6&&a.nova({x:l.x+$(-50,50),y:l.y-$(20,50),vy:$(-90,-30),vida:1,tam:16,fino:.16,cor:J,segue:!0})),l.tipo===`alavanca`){let e=o.includes(l.id)?-.62:.62,t=this.giro.get(l.id)??e,r=t+(e-t)*Math.min(1,n*12);this.giro.set(l.id,r),u.rotation.z=r}if(l.tipo===`no`){let e=s?.id===l.id;if(u.scale.setScalar(e?1.16+Math.sin(t*7)*.05:1),u.rotation.z=Math.sin(d)*.025,e&&Math.random()<n*10){let e=$(0,6.28);a.nova({x:l.x+Math.cos(e)*56,y:l.y-32+Math.sin(e)*56,vx:-Math.cos(e)*110,vy:-Math.sin(e)*110,vida:.35,tam:20,fino:.16,cor:K})}}if(l.tipo===`flor`){let t=e.p.avesso>0;u.scale.setScalar(t?.82:1+Math.sin(d*1.4)*.04),!t&&Math.random()<n*4&&a.nova({x:l.x+$(-30,30),y:l.y-40,vy:$(-120,-40),vida:.9,tam:14,fino:.3,cor:`#C9A8E8`})}l.tipo===`fogueira`&&e.acende>0&&Math.random()<.9&&a.leque(3,()=>{let t=$(0,6.28),n=$(90,190)*(1-e.acende/90);return{x:l.x+Math.cos(t)*n,y:l.y-80+Math.sin(t)*n,vx:-Math.cos(t)*n*2,vy:-Math.sin(t)*n*2,vida:.4,tam:$(14,30),fino:.2,cor:Math.random()<.7?q:J,segue:!0}})}}for(let e of i.ficha.avessos??[])Math.random()<n*12&&a.nova({x:(e.x+Math.random()*e.w)*64,y:(e.y+Math.random()*e.h)*64,vy:$(-150,-50),vida:$(.8,2),tam:$(12,30),fino:.12,cor:Math.random()<.5?`#C9A8E8`:K,segue:!0});let l=e.calma();if(l>0&&l<1&&Math.random()<n*(4+l*30)){let t=$(0,6.28),n=130-l*60;a.nova({x:e.p.x+Math.cos(t)*n,y:e.p.y-50+Math.sin(t)*n,vx:-Math.sin(t)*60,vy:Math.cos(t)*60,vida:.9,tam:20,fino:.14,cor:l>.6?J:K,segue:!0})}if(e.cena?.tipo===`queima`){let t=e.cena.n;a.leque(t<110?7:2,e=>({x:this.cx+$(-.55,.55)*this.vw,y:this.cy+(t<110?this.vh*$(.2,.6):-this.vh*$(.3,.6)),vx:$(-60,60),vy:t<110?$(-760,-240):$(50,160),freio:.2,vida:$(.8,2),tam:$(14,52),fino:.24,cor:t<110?e%3?q:J:`#8C8478`,segue:t<110,gira:1})),this.tremor=Math.max(this.tremor,t<110?2.5:0)}this.clarao=Math.max(0,this.clarao-n*1.4)}aceso(e,t){return t.tipo===`braseiro`||(t.tipo===`fogueira`?!!e.g.fogueiras[e.sala.ficha.regiao]:t.tipo===`pavio`?e.tocadas().includes(t.id):Object.keys(e.g.fogueiras).length>+t.id.split(`:`)[1])}quadro(e,t,n,r,i=1){let a=e.p,o=e.sala,s=this.part,c=this.sala;if(!c)return;this.rel+=r;let l=this.rel,u=Math.floor(l*12),d=1-Math.exp(-r*5.5);this.olha+=(a.dir*(110+Math.abs(a.vx)*.16)-this.olha)*(1-Math.exp(-r*2.4)),a.chao||a.preso||n>this.chaoY?this.chaoY=n:n<this.chaoY-300&&(this.chaoY=n+300),this.centrar(e,t,n,d),this.menu&&(this.cx+=Math.sin(l*.11)*.5),this.tremor*=Math.exp(-r*11);let f=this.tremor*this.forcaTremor,p=this.cx+$(-f,f),m=-this.cy+$(-f,f);this.cam.position.set(p,m,_3),this.veu.position.set(p,m,300),this.veu.scale.set(this.vw*1.1,this.vh*1.1,1),this.veu.material.opacity=e.veu();let h=e.cena,g=h?.tipo===`pega`?90:h?.tipo===`descanso`?50:1,_=o.ficha.ventos??[],v=0;_.forEach((r,i)=>{t>r.x*64&&t<(r.x+r.w)*64&&n>r.y*64&&n-88<(r.y+r.h)*64&&e.sopra(i)&&(v+=r.sobe?0:r.forca*e.ladoDoVento(i)*e.ventoLigado(i))});let y=a.avesso>0,b=y?{...a,vy:-a.vy}:a,x=e=>y?2*(n-44)-e:e;if(this.boneco.grupo.scale.y=y?-1:1,this.boneco.grupo.position.y=y?-2*(n-44):0,this.boneco.grupo.visible=!(a.inv>0&&a.esq===0&&Math.floor(a.inv/4)%2==1)&&!(h?.tipo===`queda`&&h.n>3&&h.n<20),this.boneco.atualizar(b,t,n,r,{cena:h?.tipo??``,cenaT:h&&`n`in h?h.n/g:0,vento:v+Math.sin(l*1.3)*60,medo:h?.tipo===`queda`?1:v?.5:0}),this.boneco.pisou&&s.leque(3,e=>({x:t-a.dir*8,y:x(n-2),vx:-a.dir*$(20,130),vy:$(-100,-20),g:300,freio:3,vida:$(.2,.4),tam:$(8,20),cor:e?Q.osso:K,segue:!0})),a.esq>0&&a.esq%2==0&&s.nova({x:t-a.dir*30,y:n-$(10,60),vx:-a.dir*60,vida:.22,tam:$(40,90),fino:.06,cor:K,segue:!0}),a.carga>14&&Math.random()<.6){let e=$(0,6.28),r=$(50,90);s.nova({x:t-a.dir*16+Math.cos(e)*r,y:n-60+Math.sin(e)*r,vx:-Math.cos(e)*r*3.4,vy:-Math.sin(e)*r*3.4,vida:.28,tam:16,fino:.2,cor:a.carga>=a.m.carga?q:Q.osso,segue:!0})}this.boneco.vestir(e.g.vestidos);let S=e.emBrasa();if(this.boneco.asa.acender(S),S&&Math.random()<r*22){let e=1+Math.floor(Math.random()*6);s.nova({x:this.boneco.asa.px[e],y:x(this.boneco.asa.py[e]),vx:$(-20,20),vy:$(-130,-50),freio:.6,vida:$(.35,.8),tam:$(6,15),fino:.3,cor:Math.random()<.7?q:J,segue:!0})}a.cura>2&&s.leque(2,()=>{let e=$(0,6.28),r=$(60,120);return{x:t+Math.cos(e)*r,y:n-50+Math.sin(e)*r,vx:-Math.cos(e)*r*3,vy:-Math.sin(e)*r*3,vida:.3,tam:$(12,24),fino:.2,cor:Math.random()<.7?q:J,segue:!0}}),this.inimigos(e,l,r,i),c.portas.E&&(c.portas.E.visible=e.sala.fechadaE),c.portas.D&&(c.portas.D.visible=e.sala.fechadaD),this.mundo(e,l,r);let[C,w]=this.boneco.brasa,T=1+Math.sin(u*2.4)*.04;p2.forEach(e=>e.set(0,0,1,0)),p2[0].set(C,-x(w),(250+e.g.brasa*1.5)*T+(a.carga>=a.m.carga?90:0)+a.cura/a.m.curaPassos*200+this.clarao*700,.7+e.g.brasa*.003),c.fogos.filter(t=>this.aceso(e,t)).sort((e,t)=>Math.abs(e.x-this.cx)+Math.abs(e.y-this.cy)-Math.abs(t.x-this.cx)-Math.abs(t.y-this.cy)).slice(0,4).forEach((t,n)=>p2[n+1].set(t.x,-t.y,(t.tipo===`fogueira`?980:e.g.braseiro===t.id?560:t.tipo===`braseiro`?360:230)*T,1));let E=e.tiros.find(e=>e.tipo===`brasa`);E&&p2[5].set(E.x,-E.y,260,1);let D=this.plantas.find(t=>t.chave===e.g.muda);D&&p2[5].set(D.g.position.x,D.g.position.y+34,190*T,.8),c.podao?.visible&&p2[5].set(c.podao.position.x,c.podao.position.y+50,300*T,.9),this.desenharArco(e,t,n),this.desenharFogo(e,u);for(let[e,t]of this.balanco){let n=t*Math.exp(-r*2.6);Math.abs(n)<.01?this.balanco.delete(e):this.balanco.set(e,n)}for(let[t,n]of c.sinos){let r=this.balanco.get(t)??0,i=Math.sin(l*9)*r*.22+Math.sin(l*1.1+n.position.x)*.02,a=e.sala.coisas.find(e=>e.id===t);n.rotation.z=i,n.position.x=a.x+Math.sin(i)*248,n.position.y=-a.y+248-Math.cos(i)*248}for(let e of[c.marcos,c.quebraveis])for(let[t,n]of e){let r=this.balanco.get(t)??0;e===c.marcos?n.rotation.z=-Math.sin(l*34)*r*.05:n.position.x=Math.sin(l*60)*r*4}this.ambiente(e,v,r),s.passo(r),this.fecho=Math.max(0,this.fecho-r),this.r.domElement.style.filter=this.fecho>0?`grayscale(1) contrast(1.25)`:``,this.r.render(this.cena,this.cam)}onde(e,t){let n=this.antes.get(e);return n&&Math.abs(n[0]-e.x)<120?[n[0]+(e.x-n[0])*t,n[1]+(e.y-n[1])*t]:[e.x,e.y]}inimigos(e,t,n,r){let i=new Set(e.inimigos);for(let[e,t]of this.bichos)i.has(e)||(t.grupo.removeFromParent(),this.bichos.delete(e));for(let i of e.inimigos){let e=this.bichos.get(i);e||(e=new o6(i.tipo),this.bichos.set(i,e),this.cena.add(e.grupo));let[a,o]=this.onde(i,r);e.atualizar(i,a,o,t,n),e.grupo.visible&&=Math.abs(a-this.cx)<this.vw/2+260&&Math.abs(o-this.cy)<this.vh/2+300}this.saindo=this.saindo.filter(e=>{if(e.t+=n,e.e.tipo!==`aceiro`)return e.e.brilho=5,e.b.atualizar(e.e,e.x,e.y,t,n),e.b.grupo.scale.y=Math.max(.01,1-e.t*1.2),e.t<.1||(e.b.grupo.removeFromParent(),!1);let r=e.t-1.9;return e.e.brilho=0,e.b.atualizar(e.e,e.x+(r>0?r*620:0),e.y-(r>0?r*1500:0),t,n),r>0&&Math.random()<.7&&this.part.leque(3,t=>({x:e.x+r*620+$(-24,24),y:e.y-r*1500-$(0,80),vx:$(-90,90),vy:$(-40,120),g:160,freio:1,vida:$(.6,1.4),tam:$(16,30),fino:.4,cor:t?Q.osso:K,gira:4,ang:$(0,6)})),r<.8||(e.b.grupo.removeFromParent(),!1)});let a=this.voa;a.zerar();let o=(e,t,n,r,i,o,s,c=10)=>{let l=Math.cos(i),u=Math.sin(i),d=i=>{let a=i/c*6.2832,o=Math.cos(a)*n,s=Math.sin(a)*r;return[e+o*l-s*u,t+o*u+s*l]};for(let n=0;n<c;n++)a.tri(e,t,...d(n),...d(n+1),o,s)};for(let t of e.tiros){let[e,n]=this.onde(t,r),i=t.meu?q:l2;if(t.tipo===`brasa`){let r=Math.hypot(t.vx,t.vy)||1,i=t.vx/r,s=t.vy/r;[[G,23,78],[q,17,62],[J,9,32]].forEach(([r,c,l],u)=>{let d=l*(.85+.15*Math.sin(t.t*1.9+u));o(e,n,c,c,0,r,u*.4,9),a.tri(e-s*c,n+i*c,e+s*c,n-i*c,e-i*d,n-s*d,r,u*.4)}),this.part.nova({x:e+$(-8,8),y:n+$(-8,8),vx:-t.vx*.1,vy:$(-60,10),vida:$(.2,.5),tam:$(10,22),fino:.25,cor:Math.random()<.6?q:J,segue:!0})}else if(t.tipo===`abafador`){let r=t.t*.2;for(let a=0;a<3;a++)o(e,n,t.r+9-a*5,(t.r+9-a*5)*(.62+.12*Math.sin(t.t*.3)),r,[G,i,G][a],a*.3,7);for(let i=0;i<5;i++){let o=r+i*1.257;a.tri(e+Math.cos(o-.3)*t.r,n+Math.sin(o-.3)*t.r,e+Math.cos(o+.3)*t.r,n+Math.sin(o+.3)*t.r,e+Math.cos(o)*(t.r+20),n+Math.sin(o)*(t.r+20),G,.1)}}else if(t.tipo===`labareda`)for(let r=0;r<3;r++){let i=Math.sign(t.vx),o=74+Math.sin(t.t*1.7+r*2)*16-r*20,s=26-r*7;a.tri(e-s,n+24,e+s,n+24,e-i*(30-r*8),n+24-o,[G,q,J][r],r*.3)}else if(t.tipo===`semente`)o(e,n,12,9,t.t*.4,G,0,8),o(e,n,9,6,t.t*.4,`#E0A62C`,.3,8);else if(t.tipo===`faisca`){let r=Math.hypot(t.vx,t.vy)||1,i=t.vx/r,s=t.vy/r;o(e,n,11,11,0,G,0,8),o(e,n,8,8,0,q,.3,8),o(e,n,4,4,0,J,.6,7),a.tri(e-s*7,n+i*7,e+s*7,n-i*7,e-i*34,n-s*34,q,.1)}else{let r=t.t*(t.tipo===`pratao`?.5:.35),a=t.r*1.15;o(e,n,a+7,a*.5+7,r,G,0),o(e,n,a+3,a*.5+3,r,i,.3),o(e,n,a-3,a*.5-2,r,K,.6),o(e,n,a*.45,a*.2,r,G,.9,7),(t.meu||t.tipo===`pratao`)&&this.part.nova({x:e,y:n,vx:0,vida:.18,tam:60,fino:.06,cor:i,ang:0,z:18})}let s=this.vw/2-50,c=this.vh/2-50,l=e-this.cx,u=n-this.cy;if(!t.meu&&(Math.abs(l)>s+50||Math.abs(u)>c+50)){let t=this.cx+Math.max(-s,Math.min(s,l)),r=this.cy+Math.max(-c,Math.min(c,u)),i=Math.atan2(n-r,e-t),o=(e,n)=>[t+Math.cos(i+n)*e,r+Math.sin(i+n)*e];a.tri(...o(40,0),...o(34,2.4),...o(34,-2.4),G,60),a.tri(...o(28,0),...o(22,2.4),...o(22,-2.4),l2,61)}}this.deixados(e,t,a,o);for(let t of e.soltos){let[e,i]=this.onde(t,r),a=t.cura?14:7+Math.min(4,t.v),s=i-a,c=t.chao?.5:t.t*.25;o(e,s,a+3,a*.72+3,c,G,-14,8),o(e,s,a,a*.72,c,t.cura?q:K,-13.7,8),o(e,s,a*.55,a*.14,c+.3,G,-13.4,5),t.chao&&Math.random()<n*.5&&this.part.nova({x:e+$(-8,8),y:s-6,vy:-30,vida:.4,tam:12,fino:.2,cor:K})}let s=e.p;if(s.puxa>0){let e=s.x+s.dir*18,t=s.y-60,n=s.puxaX-e,r=s.puxaY-74-t,i=Math.hypot(n,r)||1,o=-r/i,c=n/i;for(let[i,l,u]of[[7,G,0],[3.4,`#c69a62`,.4]]){let d=[e,t];for(let f=1;f<=8;f++){let p=f/8,m=Math.sin(p*9+s.puxa)*9*(1-p),h=[e+n*p+o*m,t+r*p+c*m];a.tri(d[0]+o*i,d[1]+c*i,d[0]-o*i,d[1]-c*i,h[0]+o*i,h[1]+c*i,l,u),a.tri(h[0]+o*i,h[1]+c*i,d[0]-o*i,d[1]-c*i,h[0]-o*i,h[1]-c*i,l,u),d=h}}}a.pronta()}deixados(e,t,n,r){let i=this.part,a=e.p;if(e.vulto){let a=e.vulto.p,o=Math.min(1,e.vulto.t/20),s=Math.sin(t*7)*3;for(let[e,t,i]of[[G,4,0],[`#8C8478`,0,.3]])r(a.x+s,a.y-72*o,22+t,17+t,.1,e,i,12),n.tri(a.x-9-t,a.y-60*o,a.x+9+t,a.y-60*o,a.x+17+t,a.y+t,e,i),n.tri(a.x-9-t,a.y-60*o,a.x+17+t,a.y+t,a.x-17-t,a.y+t,e,i),n.tri(a.x-a.dir*6,a.y-58*o,a.x-a.dir*16,a.y-20,a.x-a.dir*(62+t*2),a.y-12+s,e,i);Math.random()<.5&&i.nova({x:a.x+$(-22,22),y:a.y-$(0,90),vx:$(-30,30),vy:$(-90,-20),vida:.6,tam:14,fino:.4,cor:`#8C8478`,segue:!0})}let o=e.toco;if(o){let e=(e,t,r,i,a,o)=>{n.tri(e,t,r,t,r,i,a,o),n.tri(e,t,r,i,e,i,a,o)},i=o.y,a=o.t>400?Math.sin(t*60)*2:0;e(o.x-42+a,i+6,o.x+42+a,i+98,G,0),e(o.x-35+a,i+14,o.x+35+a,i+92,`#a87a48`,.2);for(let t=0;t<6;t++)e(o.x-28+t*11+a,i+20+t%2*12,o.x-25+t*11+a,i+74+t%3*7,G,.4);r(o.x+a,i+7,42,10,0,G,.6,16),r(o.x+a,i+6,36,6.5,0,K,.8,16),r(o.x+a,i+6,17,3,0,G,.9,12),r(o.x+a,i+6,12,2,0,K,1,12)}for(let t of e.fogos){let e=Math.min(1,t.t/20)*(38+Math.sin(t.t*1.3+t.x)*12);[G,q,J].forEach((r,i)=>n.tri(t.x-15+i*4,t.y+2,t.x+15-i*4,t.y+2,t.x+Math.sin(t.t+t.x)*6,t.y-e*(1-i*.28),r,i*.2-.5))}for(let t of e.bombas){let e=15+Math.sin(t.t*(t.t<24?1.1:.4))*3;for(let n=0;n<6;n++){let i=n*1.047+t.t*.05;r(t.x+Math.cos(i)*e,t.y+Math.sin(i)*e,11,6,i,G,0,8),r(t.x+Math.cos(i)*e,t.y+Math.sin(i)*e,8.5,4,i,`#C9A8E8`,.2,8)}r(t.x,t.y,8,8,0,G,.4,9),r(t.x,t.y,5,5,0,J,.5,9)}for(let i of e.flores){if(Math.abs(i.x-this.cx)>this.vw*.55)continue;let e=i.usada?.45:1,a=i.y-26*e+Math.sin(t*1.5+i.x)*1.5;n.tri(i.x-2,i.y,i.x+2,i.y,i.x,a,G,-20);for(let t=0;t<5;t++){let n=t*1.257-1.57;r(i.x+Math.cos(n)*9*e,a+Math.sin(n)*9*e,8*e,5*e,n,i.usada?`#8C8478`:`#C9A8E8`,-19.8,7)}r(i.x,a,4*e,4*e,0,G,-19.5,7)}if(e.escudo>0)for(let n=0;n<7;n++){let i=n*.898+t*1.6,o=a.x+Math.cos(i)*52,s=a.y-46+Math.sin(i)*56;r(o,s,19,9,i+1.57,G,1,9),r(o,s,16,6,i+1.57,e.escudo>30||n%2?`#C9A8E8`:K,1.2,9)}if(e.m.revela)for(let t of e.alvos)t.tipo===`falsa`&&Math.hypot((t.x0+t.x1)/2-a.x,(t.y0+t.y1)/2-a.y)<(e.m.revela+1)*64&&Math.random()<.5&&i.nova({x:$(t.x0,t.x1),y:$(t.y0,t.y1),vy:$(-50,-10),vida:.6,tam:$(16,34),fino:.14,cor:J,segue:!0,z:20})}eventoDoCorpo(e,t){let n=this.part,r=t.p,i=(e,t,r,i,a,o=26)=>n.leque(r,n=>{let s=n/r*6.283;return{x:e,y:t,vx:Math.cos(s)*i*$(.7,1.2),vy:Math.sin(s)*i*$(.7,1.2),freio:3.2,vida:$(.3,.7),tam:o,fino:.18,cor:a[n%a.length],segue:!0}}),a=(e,t,r,i)=>n.leque(r,n=>({x:e+$(-i,i),y:t-$(0,12),vx:$(-340,340),vy:$(-420,-60),g:1100,freio:1,vida:$(.3,.8),tam:$(12,34),cor:n%3?Q.osso:G,gira:7,ang:$(0,6)}));if(e.t===`quebrou`&&e.alvo.tipo===`falsa`&&(this.remontar(t),this.clarao=.5),e.t===`abriu`){let t=this.sala?.quebraveis.get(e.id);t&&(t.visible=!1,this.sala.quebraveis.delete(e.id)),this.tremor=6;for(let[t,n]of e.blocos)a((t+.5)*64,(n+1)*64,12,30)}if((e.t===`achou`&&e.tipo===`xale`||e.t===`comprou`&&this.canteiro!==Ey(t.g))&&t.sala.ficha.id===`torrao`){this.remontar(t);let e=t.coisas(`canteiro`)[0];e&&i(e.x,e.y-50,50,420,[`#A9BE5A`,K,`#C9A8E8`]),this.clarao=.7}if(e.t===`especial`&&(this.tremor=Math.max(this.tremor,4),i(e.x,e.y-50,16,320,e.nome===`cinzeiro`?[`#8C8478`,G]:[q,J])),e.t===`toco`&&(e.cai&&(this.tremor=Math.max(this.tremor,9)),a(e.x,e.y,e.cai?22:12,44)),e.t===`impacto`&&(this.tremor=Math.max(this.tremor,10),a(e.x,e.y,30,70)),e.t===`estouro`&&(this.tremor=Math.max(this.tremor,6),i(e.x,e.y,30,560,[`#C9A8E8`,K,J],34)),e.t===`flor`&&i(e.x,e.y-26,10,150,[`#C9A8E8`,q],16),e.t===`escudo`&&i(r.x,r.y-46,20,e.quebrou?520:200,[`#C9A8E8`,K]),e.t===`vestiu`&&i(r.x,r.y-50,18,240,[K,`#A9BE5A`],20),e.t===`acordou`&&i(r.x,r.y-80,30,300,[J,K]),e.t===`semLugar`&&i(r.x,r.y-50,6,90,[Q.osso],14),e.t===`vigia`)for(let t=0;t<5;t++)n.nova({x:r.x+e.lado*(44+t*9),y:r.y-92+Math.abs(t-2)*12,vx:e.lado*90,vy:0,vida:.4,tam:34,fino:.22,cor:t%2?K:`#C9A8E8`,ang:e.lado>0?0:3.14,z:34})}ambiente(e,t,n){let r=this.part,i=e.sala;Math.random()<n*16&&r.nova({x:this.cx+$(-.6,.6)*this.vw,y:this.cy-$(-.3,.6)*this.vh,vx:$(-50,-10)+t*.3,vy:$(14,46),vida:$(2,5),tam:$(5,13),fino:.5,cor:Math.random()<.3?K:Q.osso,gira:$(-1,1),ang:$(0,6),z:$(-20,60)}),i.ficha.ventos?.forEach((t,i)=>{let a=e.sopra(i)?e.ventoLigado(i):0,o=t.forca*e.ladoDoVento(i);if(t.sobe)a>0&&Math.random()<n*34*t.w**.5&&r.nova({x:(t.x+Math.random()*t.w)*64,y:(t.y+Math.random()*t.h+1)*64,vx:$(-20,20),vy:-$(260,620),vida:$(.5,1.1),tam:$(40,120),fino:.045,cor:Math.random()<.4?K:Q.osso,segue:!0});else if(a>0&&Math.random()<n*110*a){let e=Math.sign(o);r.nova({x:(e>0?t.x-2:t.x+2)*64+Math.random()*t.w*64,y:(t.y+Math.random()*t.h)*64,vx:o*$(1.2,2.2)*(.3+.7*a),vy:$(-50,50),vida:$(.4,.9),tam:$(40,130),fino:.045,cor:Math.random()<.4?K:Q.osso,segue:!0})}}),i.ficha.id===`beira`&&Math.random()<n*14&&r.nova({x:$(38,50)*64,y:i.h+60,vx:$(-14,14),vy:$(-190,-60),vida:$(2,5),tam:$(8,20),fino:.3,cor:Math.random()<.6?K:`#E5B52E`,gira:1})}desenharArco(e,t,n){let r=this.arco,i=e.p,a=function(e){if(!e.golpe||e.golpe===`enganche`)return null;let t=v1[e.golpe],n=t.ate-t.de+1,r=n3((e.gt-t.de+1)/n),i=n3((e.gt-t.de-2.5)/n);if(r<=i)return null;let a=(e,t,n,a,o=14,s=-56,c=!1)=>({a0:e,a1:t,rx:n,ry:a,cx:o,cy:s,t:r,c:i,forte:c});switch(e.golpe){case`poda1`:case`aerea1`:return a(-.35,2.75,90,58);case`poda2`:return a(2.9,-.2,90,56);case`poda3`:return a(-.9,2.9,106,76,12,-58,!0);case`aerea2`:return a(3.1,-.7,98,78,10,-58,!0);case`alto`:return a(-1.5,1.5,62,104,2,-78);case`passagem`:return a(1.1,2.1,110,60,-8,-44);default:return a(-1.8,5.4,136,62,0,-56,!0)}}(i);if(r.zerar(),a){let e=a.t,o=a.c,s=i.carga>=i.m.carga||a.forte;a.rx*=i.m.alcance,(i.golpe===`alto`||i.golpe===`colheita`)&&(a.ry*=i.m.alcance);let c=(e,r)=>{let o=a.a0+(a.a1-a.a0)*e,s=n+a.cy-Math.cos(o)*a.ry*r;return[t+(a.cx+Math.sin(o)*a.rx*r)*i.dir,i.avesso?2*(n-44)-s:s]};if(e>o)for(let t=0;t<l6;t++){let n=o+(e-o)*t/l6,i=o+(e-o)*(t+1)/l6,a=t/l6,l=(t+1)/l6,u=Math.sin(Math.PI*Math.min(1,a*.9+.02))**.8,d=Math.sin(Math.PI*Math.min(1,l*.9+.02))**.8,f=s?.46:.36,p=(e,t,a,o,s,l)=>{let u=c(n,e),d=c(i,t),f=c(n,a),p=c(i,o);r.tri(...u,...f,...d,s,l),r.tri(...d,...f,...p,s,l)};p(1.05,1.05,1.02-f*u-.05,1.02-f*d-.05,G,0),p(1,1,1-f*u,1-f*d,K,.5),s&&p(1,1,1-f*u*.3,1-f*d*.3,q,1)}}if(i.golpe===`enganche`&&i.gt>=2){let e=i.dir*14;r.tri(t+e-11-4,n-8,t+e+11+4,n-8,t+e,n+62+8,G),r.tri(t+e-11,n-8,t+e+11,n-8,t+e,n+62,K,1)}r.pronta()}desenharFogo(e,t){let n=this.fogo;n.zerar();let r=e=>{let n=Math.sin(e*127.1+t*311.7)*43758.5;return n-Math.floor(n)};this.sala.fogos.forEach((t,i)=>{if(!this.aceso(e,t)||Math.abs(t.x-this.cx)>this.vw*.7)return;let a=t.tipo===`fogueira`?2.9:t.tipo===`pavio`||t.tipo===`lampada`?.5:e.g.braseiro===t.id?1.35:.8,o=Math.max(.5,Math.min(2.6,a/.9));for(let e=0;e<3;e++)for(let s=0;s<6-e;s++){let c=t.x+(s-(5-e)/2)*12*o,l=(34+r(s+e*9+i*31)*44)*a*(1-e*.27)*(1-Math.abs(s-(5-e)/2)*.16),u=(11-e*2)*o,d=(r(s*3+e)-.5)*18;n.tri(c-u,t.y+6,c+u,t.y+6,c+d,t.y-l,[G,q,J][e],e),n.tri(c-u,t.y+6,c+u,t.y+6,c,t.y+15,[G,q,J][e],e)}Math.random()<.12*a&&this.part.nova({x:t.x+$(-24,24),y:t.y-20,vx:$(-20,20),vy:$(-170,-60),freio:.6,vida:$(.5,1.3),tam:$(6,13),fino:.35,cor:q,segue:!0})}),n.pronta()}medidas(){return{ordens:this.r.info.render.calls,tri:this.r.info.render.triangles,geos:this.r.info.memory.geometries,particulas:this.part.n,cx:this.cx,cy:this.cy,vw:this.vw,vh:this.vh}}naTela(e,t){return[((e-this.cx)/this.vw+.5)*innerWidth,((t-this.cy)/this.vh+.5)*innerHeight]}},f6={ArrowLeft:`esq`,KeyA:`esq`,ArrowRight:`dir`,KeyD:`dir`,ArrowUp:`cima`,KeyW:`cima`,ArrowDown:`baixo`,KeyS:`baixo`,KeyZ:`pulo`,Space:`pulo`,KeyX:`ataque`,KeyJ:`ataque`,KeyC:`esquiva`,KeyV:`cura`,KeyL:`cura`,KeyF:`especial`,KeyI:`corpo`,KeyQ:`arte1`,KeyE:`arte2`,KeyM:`mapa`,Tab:`mapa`,KeyK:`esquiva`,ShiftLeft:`esquiva`,ShiftRight:`esquiva`},p6=[[0,`pulo`],[2,`ataque`],[3,`cura`],[4,`arte1`],[1,`esquiva`],[5,`esquiva`],[7,`especial`],[6,`arte2`],[8,`mapa`],[11,`corpo`],[12,`cima`],[13,`baixo`],[14,`esq`],[15,`dir`]],m6=class{camada;modo=`teclado`;ativa=!1;aoPausar=()=>{};aoMenu=e=>{};aoMapa=()=>{};aoCorpo=()=>{};presas=new Set;aoModo=e=>{};seguras=new Set;borda=new Set;toque={x:0,y:0,id:-1,cx:0,cy:0};dedos=new Map;antes=[];eixo={x:0,y:0};ctrl=new Set;menuAntes=``;constructor(e){this.camada=e,matchMedia(`(pointer: coarse)`).matches&&(this.modo=`toque`),addEventListener(`keydown`,e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(this.mudar(`teclado`),e.code===`Escape`||e.code===`KeyP`&&this.ativa){e.preventDefault(),e.repeat||(this.ativa?this.aoPausar():this.aoMenu(`volta`));return}let t=f6[e.code];this.ativa?t===`mapa`?(e.preventDefault(),e.repeat||this.aoMapa()):t===`corpo`?(e.preventDefault(),e.repeat||this.aoCorpo()):t&&(e.preventDefault(),e.repeat||(this.seguras.add(e.code),this.borda.add(t))):t===`cima`||t===`baixo`||t===`esq`||t===`dir`?(e.preventDefault(),this.presas.add(t),this.aoMenu(t)):t===`mapa`&&e.code===`KeyM`&&!e.repeat?(e.preventDefault(),this.aoMenu(`mapa`)):t===`corpo`&&!e.repeat?(e.preventDefault(),this.aoMenu(`corpo`)):t===`ataque`&&!e.repeat?this.aoMenu(`forma`):e.code===`KeyC`||e.key===`+`||e.key===`=`?this.aoMenu(`perto`):e.code===`KeyV`||e.key===`-`?this.aoMenu(`longe`):e.code===`KeyZ`&&!e.repeat&&(e.preventDefault(),this.aoMenu(`ok`))}),addEventListener(`keyup`,e=>{this.seguras.delete(e.code),this.presas.delete(f6[e.code])}),addEventListener(`blur`,()=>this.soltar()),e.addEventListener(`pointerdown`,e=>{e.pointerType===`mouse`&&e.button||this.desceu(e)}),e.addEventListener(`pointermove`,e=>this.moveu(e));for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,e=>this.subiu(e));e.addEventListener(`contextmenu`,e=>e.preventDefault())}mudar(e){e!==this.modo&&(this.modo=e,this.aoModo(e))}direcao(){let e=this.presas;return[+!!e.has(`dir`)-!!e.has(`esq`)||this.eixo.x,+!!e.has(`baixo`)-!!e.has(`cima`)||this.eixo.y]}soltar(){this.seguras.clear(),this.presas.clear(),this.borda.clear(),this.ctrl.clear(),this.eixo.x=this.eixo.y=0,this.toque.id=-1,this.toque.x=this.toque.y=0,this.dedos.clear(),this.camada.querySelectorAll(`.preme`).forEach(e=>e.classList.remove(`preme`)),this.alavanca()}desceu(e){if(e.pointerType!==`mouse`&&this.mudar(`toque`),!this.ativa)return;e.preventDefault();let t=e.target.closest(`[data-acao]`);try{this.camada.setPointerCapture(e.pointerId)}catch{}if(t){let n=t.dataset.acao;this.dedos.set(e.pointerId,n),this.borda.add(n),t.classList.add(`preme`)}else e.clientX<innerWidth*.5&&this.toque.id<0&&(Object.assign(this.toque,{id:e.pointerId,cx:e.clientX,cy:e.clientY,x:0,y:0}),this.alavanca())}moveu(e){let t=this.toque;if(e.pointerId!==t.id)return;let n=e.clientX-t.cx,r=e.clientY-t.cy,i=Math.hypot(n,r);i>69&&(t.cx+=n*(1-69/i),t.cy+=r*(1-69/i));let a=Math.max(i,46);t.x=Math.abs(n)<10?0:n/a,t.y=Math.abs(r)<22||Math.abs(r)<Math.abs(n)*.6?0:r/a,this.alavanca()}subiu(e){let t=this.dedos.get(e.pointerId);t&&(this.dedos.delete(e.pointerId),[...this.dedos.values()].includes(t)||this.camada.querySelector(`[data-acao=${t}]`)?.classList.remove(`preme`)),e.pointerId===this.toque.id&&(this.toque.id=-1,this.toque.x=this.toque.y=0,this.alavanca())}alavanca(){let e=this.camada.querySelector(`.alavanca`);if(!e)return;let t=this.toque,n=t.id>=0;e.classList.toggle(`viva`,n),e.style.left=n?`${t.cx}px`:``,e.style.top=n?`${t.cy}px`:``,e.firstElementChild.style.transform=`translate(${t.x*30}px,${t.y*30}px)`}lerControle(){let e=[...navigator.getGamepads?.()??[]].find(e=>e?.connected);if(!e){this.ctrl.size&&this.ctrl.clear(),this.eixo.x=this.eixo.y=0;return}let t=e.buttons.map(e=>e.pressed),n=e=>t[e]&&!this.antes[e],r=Math.abs(e.axes[0]??0)>.28?e.axes[0]:0,i=Math.abs(e.axes[1]??0)>.4?e.axes[1]:0;if((t.some(Boolean)||r||i)&&this.mudar(`controle`),this.ativa){n(9)&&this.aoPausar(),n(8)&&this.aoMapa(),n(11)&&this.aoCorpo(),this.eixo.x=r,this.eixo.y=i,this.ctrl.clear();for(let[e,r]of p6)t[e]&&(this.ctrl.add(r),n(e)&&this.borda.add(r))}else{this.eixo.x=r||+!!t[15]-!!t[14],this.eixo.y=i||+!!t[13]-!!t[12],n(8)&&this.aoMenu(`mapa`),n(11)&&this.aoMenu(`corpo`),n(2)&&this.aoMenu(`forma`),n(5)&&this.aoMenu(`perto`),n(4)&&this.aoMenu(`longe`);let e=t[12]||i<-.5?`cima`:t[13]||i>.5?`baixo`:t[14]||r<-.5?`esq`:t[15]||r>.5?`dir`:``;e&&e!==this.menuAntes&&this.aoMenu(e),this.menuAntes=e,n(0)&&this.aoMenu(`ok`),(n(1)||n(9))&&this.aoMenu(`volta`)}this.antes=t}comando(){let e=new Set([...this.borda,...this.ctrl,...this.dedos.values(),...[...this.seguras].map(e=>f6[e])]);this.borda.clear();let t=this.toque;return{x:+!!e.has(`dir`)-!!e.has(`esq`)||this.eixo.x||t.x,y:+!!e.has(`baixo`)-!!e.has(`cima`)||this.eixo.y||t.y,pulo:e.has(`pulo`),ataque:e.has(`ataque`),esquiva:e.has(`esquiva`),cura:e.has(`cura`),especial:e.has(`especial`),arte1:e.has(`arte1`),arte2:e.has(`arte2`)}}},h6=[`ponto`,`cruz`,`olho`,`chave`,`gota`,`folha`],g6={borralho:[6,-8],galeria:[6,-8],cachoeira:[-6,-16]},_6=new Set([`galhadas/sinos`]),v6=e=>e.regiao??`raso`,y6=null,b6=()=>y6??=function(){let e=new Map,t=(t,n,r)=>e.set(t.id,{f:t,x:n,y:r,w:t.mapa[0].length,h:t.mapa.length,regiao:v6(t),matriz:``});for(let[n,r]of Object.entries(ry)){t(sy[r.raiz],r.x,r.y);let i=[r.raiz];for(;i.length;){let r=e.get(i.shift());for(let a of r.f.saidas){let o=sy[a.para];if(v6(o)!==n||e.has(o.id)||r.f.atalho===o.id||o.atalho===r.f.id||_6.has(`${r.f.id}/${o.id}`))continue;let s=o.saidas.find(e=>e.para===r.f.id),c=o.mapa[0].length,l=o.mapa.length;a.lado===`D`||a.lado===`E`?t(o,a.lado===`D`?r.x+r.w:r.x-c,r.y+a.ate-s.ate):t(o,r.x+a.de-s.de,a.lado===`B`?r.y+r.h:r.y-l);let u=g6[o.id];if(u){let t=e.get(o.id);t.x+=u[0],t.y+=u[1]}i.push(o.id)}}}let n=Object.entries(my).filter(([,e])=>e===`matriz`).map(([t])=>{let[n,r]=t.split(`:`),i=e.get(n),[a,o]=r.split(`,`).map(Number);return{id:t,regiao:i.regiao,x:i.x+a,y:i.y+o}});for(let t of e.values()){let e=1/0;for(let r of n)if(r.regiao===t.regiao){let n=Math.hypot(r.x-t.x-t.w/2,r.y-t.y-t.h/2);n<e&&(e=n,t.matriz=r.id)}}return e}(),x6=(e,t)=>e.achados.includes(b6().get(t).matriz)?`tinta`:e.visitadas.includes(t)?`carvao`:``,S6=[`braseiro`,`veio`,`fogueira`,`matriz`,`lasca`,`cantiga`,`dom`];function C6(e,t){let n=sy[t];if(!e.visitadas.includes(t))return[];let r=ry[v6(n)].dom;return new a1(n).coisas.filter(t=>S6.includes(t.tipo)&&!e.achados.includes(t.id)&&!(t.tipo===`dom`&&r&&e.dons.includes(r))&&t.tipo!==`lasca`&&t.tipo!==`cantiga`).map(t=>({k:t,feito:t.tipo===`fogueira`?dy(e,n)>0:t.tipo===`braseiro`&&e.braseiro===t.id}))}function w6(e,t,n,r,i=6){let a=e.marcas.findIndex(e=>Math.hypot(e.x-t,e.y-n)<i);return a>=0?(e.marcas.splice(a,1),!0):e.marcas.length>=30?!1:(e.marcas.push({x:Math.round(t),y:Math.round(n),f:r}),!0)}var T6=e=>{let t=Object.keys(sy).length+Object.values(my).filter(yy).length+14;return Math.floor(100*(e.visitadas.length+e.achados.length+e.dons.length+Object.keys(e.fogueiras).length)/t)},E6=`rebrota:jogo`,eb=`rebrota:jogo:anterior`,tb=`rebrota:opcoes`,nb=[`lasca:canteiro1`,`lasca:quirera1`,`lasca:canteiro2`,`lasca:quirera2`,`lasca:canteiro3`],rb={1:e=>({...e}),3:e=>{let t=Array.isArray(e.achados)?e.achados:[],n=t.filter(e=>E0.includes(e));return{...e,achados:t.filter(e=>!n.includes(e)),compras:n.map((e,t)=>nb[t])}},2:({fim:e,...t})=>t},ib={geral:.8,musica:.7,efeitos:.9,tremor:1,impacto:!0};function ab(e){if(!e)return null;try{let t=JSON.parse(e),n=t.dados,r=t.versao;if(!Number.isInteger(r)||r<1||r>4||typeof n!=`object`||!n)return null;for(;r<4;r++)n=rb[r](n);let i=cy(),a=(e,t=1e9)=>Number.isFinite(e)?Math.max(0,Math.min(t,e)):0,o=e=>e&&typeof e==`object`&&typeof e.sala==`string`&&e.sala in sy&&Number.isFinite(e.x)&&Number.isFinite(e.y)?{sala:e.sala,x:e.x,y:e.y,carocos:Math.floor(a(e.carocos))}:null,s=e=>Array.isArray(e)?[...new Set(e.filter(e=>typeof e==`string`))]:[],c=s(n.achados).filter(e=>e in my&&yy(my[e])),l=n.fogueiras&&typeof n.fogueiras==`object`?n.fogueiras:{},u=s(n.compras).filter(e=>e in T1||e===`barro-acordou`||nb.includes(e)),d=e=>Array.isArray(n.postos)&&typeof n.postos[e]==`string`?n.postos[e]:``,f=n.vestidos&&typeof n.vestidos==`object`?n.vestidos:{},p={podao:n.podao===!0,quebrados:s(n.quebrados),visitadas:s(n.visitadas).filter(e=>e in sy),braseiro:typeof n.braseiro==`string`&&n.braseiro.split(`:`)[0]in sy?n.braseiro:null,vida:Number.isInteger(n.vida)?Math.max(1,Math.min(uy({...i,achados:c,compras:u}),n.vida)):i.vida,passos:Number.isFinite(n.passos)?Math.max(0,n.passos):0,dons:[...new Set(typeof n.dons==`string`?n.dons:``)].filter(e=>`AGBUFSV`.includes(e)).join(``),achados:c,niveis:s(n.niveis).filter(e=>e in sy),fogueiras:Object.fromEntries(Object.entries(l).filter(([e,t])=>ry[e]?.dom&&(t===1||t===2))),marcas:(Array.isArray(n.marcas)?n.marcas:[]).filter(e=>e&&Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isInteger(e.f)&&e.f>=0&&e.f<h6.length).slice(0,30).map(e=>({x:e.x,y:e.y,f:e.f})),brasa:a(n.brasa,160),carocos:Math.floor(a(n.carocos)),mortos:s(n.mortos),chefes:s(n.chefes),muda:o(n.muda),arvores:(Array.isArray(n.arvores)?n.arvores:[]).slice(-12).flatMap(e=>{let t=o(e);return t?[{...t,usada:e.usada===!0}]:[]}),usados:Object.fromEntries(Object.entries(n.usados&&typeof n.usados==`object`?n.usados:{}).filter(([,e])=>Number.isFinite(e))),compras:u,vestidos:Object.fromEntries(Object.entries(f).filter(([e,t])=>typeof t==`string`&&T1[t]?.encaixe===e)),reserva:s(n.reserva),postos:[d(0),d(1)],fio:Math.floor(a(n.fio,4)),plantados:Math.floor(a(n.plantados)),sobra:+(a(n.sobra,1)>=1)};return o2(p),p.brasa=Math.min(p.brasa,a2(p).brasa),p}catch{return null}}var ob=e=>JSON.stringify({versao:4,dados:e}),sb=class{cofre;falhou=!1;constructor(e){this.cofre=e}carregar(){try{return ab(this.cofre?.getItem(`rebrota:jogo`)??null)??ab(this.cofre?.getItem(`rebrota:jogo:anterior`)??null)}catch{return null}}gravar(e){try{if(!this.cofre)throw 0;let t=this.cofre.getItem(E6);ab(t)&&this.cofre.setItem(eb,t),this.cofre.setItem(E6,ob(e)),this.falhou=!1}catch{this.falhou=!0}return!this.falhou}opcoes(){let e={...ib};try{let t=JSON.parse(this.cofre?.getItem(`rebrota:opcoes`)??`{}`);for(let n of[`geral`,`musica`,`efeitos`,`tremor`])Number.isFinite(t[n])&&(e[n]=Math.max(0,Math.min(1,t[n])));typeof t.impacto==`boolean`&&(e.impacto=t.impacto)}catch{}return e}gravarOpcoes(e){try{this.cofre?.setItem(tb,JSON.stringify(e))}catch{}}},cb=()=>{try{let e=localStorage;return e.getItem(E6),e}catch{return null}},lb=`rebrota`,ub=()=>globalThis.Arcade,db=class{ligada;arcade;constructor(e=!0,t=ub){this.ligada=e,this.arcade=t}get ativa(){try{return this.ligada&&!!this.arcade()?.jogador()}catch{return!1}}enviar(e){if(this.ativa)try{this.arcade().salvar(lb,JSON.parse(ob(e)))}catch{}}async buscar(e){if(!this.ativa)return e;try{let t=ab(JSON.stringify(await this.arcade().progresso(lb)));return t&&(!e||t.passos>e.passos)?t:e}catch{return e}}},fb=146.83,pb=(e,...t)=>t.map(t=>e*2**(t/12)),mb={raso:{escala:[146.83,164.81,174.61,220,233.08,293.66,329.63,349.23,440],frase:`rabeca`,passo:.9,pausa:[4,7],volume:1,vento:1},raizame:{escala:pb(fb,0,2,3,7,9,12,14,15,19),frase:`viola`,baixo:`rabeca`,passo:.42,pausa:[3,5],volume:.9,vento:.5,detalhe:`estalo`},veredas:{escala:pb(fb,0,2,4,7,9,12,14,16,19),frase:`marimba`,passo:.3,pausa:[2.5,4],volume:.9,vento:.6,detalhe:`gota`},palhal:{escala:pb(fb,0,1,4,5,7,12,13,16,17),frase:`viola`,passo:.27,compasso:12,bate:{grave:[0,5,8],seco:[3,10]},pausa:[3,4],volume:.8,vento:.9,detalhe:`chocalho`},matrizes:{escala:pb(fb*.75,0,2,3,5,7,8,11,12,15),frase:`cravo`,passo:.28,compasso:10,bate:{grave:[0,6],seco:[3,4,8]},pausa:[2.5,4],volume:.75,vento:.2},fole:{escala:pb(fb*.67,0,1,3,6,7,12,13,15,18),frase:`sanfona`,baixo:`sanfona`,passo:.5,compasso:8,bate:{grave:[0],seco:[]},pausa:[4,5],volume:.7,vento:1.5,detalhe:`bigorna`},cortica:{escala:pb(fb*1.12,0,2,3,7,8,12,14,15,19),frase:`sanfona`,passo:.44,compasso:3,bate:{grave:[0],seco:[1,2]},pausa:[2.5,3],volume:.7,vento:.5,detalhe:`relogio`},sereno:{escala:pb(fb*2,0,2,4,7,11,12,14,16,19),frase:`caixinha`,passo:.62,pausa:[9,9],volume:.7,vento:.35},copa:{escala:pb(fb,0,4,7,11,12,14,16,19,23),frase:`flauta`,baixo:`coro`,passo:.55,pausa:[2,4],volume:.9,vento:1.2,detalhe:`folha`},berco:{escala:pb(fb/2,0,7,12,14,19,24,26,31,36),frase:`coro`,baixo:`coro`,passo:1.5,pausa:[2,2],volume:.9,vento:.2}},hb=[146.83,164.81,174.61,220,233.08,293.66,329.63,349.23,440],gb=[[3,1.1],[4,.7],[1,2.6]],_b=class{ctx=null;geral;musica;efeitos;sala;ruido;ventoG;ventoF;prox=0;o;ultimo=new Map;semente=1;abafa;combo=0;comboT=0;duelo=!1;batida=0;tempo=0;curando=!1;bate=0;passoR=0;cinza=!1;constructor(e){this.o=e}acordar(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}try{this.ctx=new AudioContext}catch{return}let e=this.ctx,t=t=>{let n=e.createGain();return n.connect(t),n},n=e.createDynamicsCompressor();n.threshold.value=-10,n.ratio.value=8,n.connect(e.destination),this.abafa=e.createBiquadFilter(),this.abafa.type=`lowpass`,this.abafa.frequency.value=2e4,this.abafa.connect(n),this.geral=t(this.abafa),this.musica=t(this.geral),this.efeitos=t(this.geral),this.ruido=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let r=this.ruido.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;let i=e.createBuffer(2,e.sampleRate*2.2,e.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3.4}this.sala=e.createConvolver(),this.sala.buffer=i;let a=t(this.geral);a.gain.value=.34,this.sala.connect(a);let o=e.createBufferSource();o.buffer=this.ruido,o.loop=!0,this.ventoF=e.createBiquadFilter(),this.ventoF.type=`bandpass`,this.ventoF.frequency.value=260,this.ventoF.Q.value=.8,this.ventoG=t(this.efeitos),this.ventoG.gain.value=.02,o.connect(this.ventoF).connect(this.ventoG),o.start(),this.prox=e.currentTime+2,this.volumes(this.o)}volumes(e){if(this.o=e,!this.ctx)return;let t=this.ctx.currentTime;this.geral.gain.setTargetAtTime(e.geral,t,.03),this.musica.gain.setTargetAtTime(e.musica,t,.03),this.efeitos.gain.setTargetAtTime(e.efeitos,t,.03)}calar(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}env(e,t,n,r=0,i=0,a=this.efeitos){let o=this.ctx,s=o.createGain(),c=o.currentTime+r;if(s.gain.setValueAtTime(0,c),s.gain.linearRampToValueAtTime(e,c+t),s.gain.exponentialRampToValueAtTime(4e-4,c+t+n),s.connect(a),i){let e=o.createGain();e.gain.value=i,s.connect(e).connect(this.sala)}return s}chiado(e,t,n,r,i=1,a=`bandpass`,o=0,s=0){let c=this.ctx,l=c.createBufferSource(),u=c.createBiquadFilter(),d=c.currentTime+o;l.buffer=this.ruido,u.type=a,u.Q.value=i,u.frequency.setValueAtTime(e,d),u.frequency.exponentialRampToValueAtTime(Math.max(30,t),d+n),l.connect(u).connect(this.env(r,.004,n,o,s)),l.start(d,Math.random()*1.5),l.stop(d+n+.05)}tom(e,t,n,r,i=`sine`,a=0,o=0){let s=this.ctx,c=s.createOscillator(),l=s.currentTime+a;c.type=i,c.frequency.setValueAtTime(e,l),c.frequency.exponentialRampToValueAtTime(t,l+n),c.connect(this.env(r,.003,n,a,o)),c.start(l),c.stop(l+n+.05)}sino(e,t){[[1,1,2.6],[2.01,.55,1.9],[2.74,.4,1.2],[4.1,.24,.7],[5.43,.16,.4]].forEach(([n,r,i])=>this.tom(e*n,e*n*.998,i,t*r,`sine`,0,.6)),this.chiado(3200,1400,.05,t*.9)}pode(e,t){let n=performance.now();return n-(this.ultimo.get(e)??-1e9)<t?!1:(this.ultimo.set(e,n),!0)}abafar(e,t=420){let n=this.abafa.frequency,r=this.ctx.currentTime;n.cancelScheduledValues(r),n.setValueAtTime(t,r),n.setValueAtTime(t,r+e),n.exponentialRampToValueAtTime(2e4,r+e+.35)}avisoDe(e,t){if(e===`galhada`){for(let e=0;e<4;e++)this.tom(420+e*90,180+e*60,.06,.16,`square`,e*.1,.2);this.chiado(700,1500,.5,.12,3)}else e===`catador`?[0,.07,.14].forEach(e=>this.tom(900,1300,.05,.08,`triangle`,e)):e===`fuligem`?this.chiado(400,3600,.5,.26,2.4):e===`copeiro`?(this.tom(1900,1880,.3,.07,`sine`,0,.4),this.tom(2660,2640,.22,.05,`sine`,.05,.4)):e===`rolha`?(this.tom(90,260,.85,.3,`sawtooth`),this.chiado(300,1400,.85,.16,4)):e===`raizcega`?(this.tom(48,92,.45,.5,`triangle`),this.chiado(160,500,.45,.4,1,`lowpass`)):t===`estocada`?(this.chiado(5200,6800,.4,.13,9),this.tom(700,1050,.36,.08,`sawtooth`)):t===`varrida`?(this.tom(70,150,.62,.4,`sawtooth`,0,.2),this.chiado(250,900,.6,.2,2)):this.chiado(900,2600,.46,.3,1.2)}ataqueDe(e,t){e===`galhada`?(this.tom(160,50,.2,.42,`square`,0,.2),this.chiado(1800,300,.16,.36)):e===`catador`?this.chiado(1500,800,.1,.16):e===`fuligem`?this.chiado(2600,500,.3,.34,.8):e===`rolha`?(this.chiado(900,300,.5,.3,.8,`lowpass`),this.tom(110,80,.5,.26,`sawtooth`)):e===`raizcega`?(this.tom(70,190,.16,.5,`triangle`,0,.3),this.chiado(600,2400,.2,.36)):e===`aceiro`&&(t===`varrida`?(this.chiado(1500,260,.3,.44,.9),this.tom(120,40,.3,.4)):t===`estocada`&&this.chiado(4200,1100,.16,.36,1.2))}passo(){if(!this.ctx||!this.pode(`passo`,90))return;let e=.85+Math.random()*.3;this.chiado(900*e,300,.05,.1,.8,`lowpass`),this.tom(120*e,70,.05,.07)}toque(){this.ctx&&(this.tom(420,260,.06,.1,`triangle`),this.chiado(1800,700,.03,.05))}nome(e){this.ctx&&e.forEach((e,t)=>this.rabeca(hb[e]*2,.04+t*.3,t===2?1.6:.5,.14))}eventos(e,t){if(!this.ctx)return;let n=t.p;for(let r of e){if(r.t===`mov`){if(r.a===`pulo`&&(this.chiado(500,1500,.11,.1),this.tom(170,260,.08,.07,`triangle`)),r.a===`pouso`&&r.v>250){let e=Math.min(1,r.v/1500);this.tom(130,48,.12,.14+e*.26),this.chiado(700,180,.1,.08+e*.16,.7,`lowpass`)}if(r.a===`esquiva`&&this.chiado(2400,500,.24,.24,.9),r.a===`carga`&&(this.tom(220,441,.34,.12,`triangle`,0,.3),this.tom(880,884,.5,.05,`sine`,.05,.4)),r.a===`lanca`&&this.chiado(600,3e3,.2,.2),r.a===`folego`&&(this.chiado(500,2600,.3,.26,.8),this.tom(196,392,.2,.14,`triangle`,0,.3)),r.a===`asa`){this.chiado(900,500,.5,.16,.7);for(let e=0;e<3;e++)this.chiado(2400,1600,.05,.08,1,`bandpass`,e*.05)}if(r.a===`agarra`&&(this.tom(320,170,.07,.16,`square`),this.chiado(2600,900,.09,.2)),r.a===`mergulho`&&(this.chiado(1400,200,.4,.3,.7,`lowpass`),this.tom(180,70,.3,.26,`sine`,0,.3)),r.a===`gancho`&&(this.chiado(3600,1200,.14,.2,2),this.tom(240,620,.16,.16,`triangle`,0,.2)),r.a===`golpe`){let e=n.golpe,t=e===`colheita`?1:e===`poda3`?.7:.35;this.chiado(3400-t*1900,800,.12+t*.14,.2+t*.16,1.3),e===`colheita`&&this.tom(300,60,.3,.24,`triangle`)}}if(r.t===`acerto`){let e=r.alvo.tipo,t=Math.min(1,r.dano/24);e===`sino`?this.sino(392+(r.alvo.x0*7+r.alvo.y0*3)%5*58,.16):r.aparado?(this.tom(1250,1180,.22,.14,`square`,0,.3),this.chiado(4200,2600,.06,.24),this.tom(150,90,.1,.22)):(this.tom(230-t*90,62,.13+t*.1,.36+t*.2,`triangle`,0,.12),this.chiado(e===`marco`?2600:1500,400,.08,.3+t*.1),r.golpe===`enganche`&&this.tom(520,760,.12,.14,`triangle`))}if(r.t===`aviso`&&this.avisoDe(r.e.tipo,r.e.ataque),r.t===`ataque`&&this.ataqueDe(r.e.tipo,r.e.ataque),r.t===`golpeou`){let e=Math.min(1,r.dano/24),t=this.ctx.currentTime;if(r.aparado){this.tom(1420,1330,.3,.15,`square`,0,.4),this.tom(2130,2060,.18,.08,`sine`,0,.4),this.chiado(5200,3e3,.06,.26);continue}this.combo=t-this.comboT<1.4?Math.min(7,this.combo+1):0,this.comboT=t,this.tom(210-e*60,58,.14+e*.12,.4+e*.2,`triangle`,0,.12),this.chiado(1900,420,.09,.32+e*.1),this.tom(hb[Math.min(8,this.combo)]*1.5,hb[Math.min(8,this.combo)]*1.48,.14,.11,`triangle`,.01,.2)}if(r.t===`derrotado`&&(hv[r.e.tipo].notas.forEach((e,t)=>this.rabeca(hb[e]*2,.08+t*.24,t===2?1.6:.42,.13)),this.chiado(1200,5200,.6,.14,1.6,`bandpass`,.05,.5),this.tom(140,40,.3,.4,`sine`,0,.3)),r.t===`ferida`&&(this.tom(210,40,.42,.6,`sawtooth`,0,.3),this.chiado(3e3,200,.3,.44,.6),this.abafar(.4)),r.t===`apagada`&&(this.chiado(5e3,300,.9,.42,.6,`bandpass`,0,.3),this.abafar(.25,700)),r.t===`perfeita`&&(this.tom(660,1320,.16,.16,`sine`,0,.5),this.tom(990,1980,.3,.1,`sine`,.06,.6)),r.t===`cura`&&([0,3,5].forEach((e,t)=>this.tom(hb[e]*2,hb[e]*2,.5,.11,`triangle`,t*.05,.5)),this.chiado(400,2200,.35,.18,.8)),r.t===`emBrasa`&&(this.chiado(300,2600,.45,.26,.7),this.tom(147,294,.4,.18,`triangle`,0,.3)),r.t===`fagulhas`&&(this.chiado(900,4200,.35,.36,.7),this.tom(520,130,.3,.28,`triangle`,0,.3)),r.t===`tiro`&&(r.tipo===`abafador`?this.chiado(700,1500,.3,.26,.8):(this.tom(1500,2100,.1,.07,`sine`,0,.3),this.chiado(2400,1400,.16,.14))),r.t===`tiroQuebra`){if(r.tipo===`abafador`)this.chiado(900,200,.18,.28,.6,`lowpass`);else for(let e=0;e<5;e++)this.tom(1700+Math.random()*2200,1500+Math.random()*900,.1,.07,`sine`,e*.022,.3)}if(r.t===`rebateu`&&(this.tom(1046,1040,.5,.18,`sine`,0,.5),this.chiado(4200,1800,.08,.26)),r.t===`caroco`&&this.pode(`caroco`,35)){let e=1+Math.random()*.12;this.tom(740*e,1110*e,.07,.09,`triangle`),this.chiado(3600,2400,.02,.07)}if(r.t===`roubo`&&(this.tom(700,1200,.07,.1,`square`),this.tom(900,1500,.07,.08,`square`,.08)),r.t===`toca`&&this.chiado(600,200,.3,.3,.8,`lowpass`),r.t===`baque`&&(this.tom(120,34,.35,.6,`sine`,0,.3),this.chiado(900,200,.2,.36,.7,`lowpass`)),r.t===`especial`&&(this.chiado(500,3200,.3,.3,.7),this.tom(196,98,.3,.26,`triangle`,0,.3),r.nome===`estalo`))for(let e=0;e<4;e++)this.tom(900+e*160,300,.05,.16,`square`,e*.03);if(r.t===`comprou`){for(let e=0;e<5;e++)this.tom(700+e*90,1e3+e*90,.06,.09,`triangle`,e*.045);r.id===`fio`&&(this.tom(1900,2600,.7,.14,`sine`,.2,.6),this.chiado(3600,6400,.5,.2,2,`bandpass`,.15,.4))}if(r.t===`vestiu`&&(this.chiado(900,2e3,.16,.2,1.2),this.tom(260,390,.12,.16,`triangle`)),r.t===`fala`&&this.tom(330,300,.14,.1,`triangle`,0,.3),r.t===`acordou`&&[0,2,4,5].forEach((e,t)=>this.rabeca(hb[e]*2,t*.2,.7,.11)),r.t===`abriu`&&(this.tom(140,60,.25,.4,`triangle`,0,.3),this.chiado(900,250,.5,.34,.7,`lowpass`)),r.t===`toco`&&r.cai&&(this.tom(150,46,.28,.5,`triangle`,0,.2),this.chiado(1200,300,.14,.3)),r.t===`impacto`&&(this.tom(110,36,.34,.55,`sine`,0,.3),this.chiado(1500,300,.2,.3)),r.t===`estouro`&&(this.chiado(700,3800,.24,.34,.7),this.tom(440,110,.24,.24,`triangle`,0,.3)),r.t===`flor`&&this.tom(880,1320,.14,.09,`sine`,0,.5),r.t===`vigia`&&(this.tom(1174,1170,.1,.12,`triangle`),this.tom(1568,1560,.14,.1,`triangle`,.08,.3)),r.t===`escudo`&&this.tom(r.quebrou?900:440,r.quebrou?300:660,.3,.18,`sine`,0,.5),r.t===`muda`&&[0,4,5,7].forEach((e,t)=>this.rabeca(hb[e]*2,t*.14,t===3?1.8:.5,.1)),r.t===`arvore`&&this.chiado(1800,3600,.8,.12,.8),r.t===`chefe`){if(r.fase===`entra`){for(let e=0;e<4;e++)this.tom(260,70,.1,.4,`square`,e*.07,.3),this.chiado(1400,300,.1,.3,1,`bandpass`,e*.07);this.rabeca(hb[0]/2,.5,2.6,.16),this.rabeca(hb[1]/2,.9,2.2,.1)}r.fase===`cai`&&[3,4,1,0].forEach((e,t)=>this.rabeca(hb[e],1+t*.6,t===3?4:1,.13))}if((r.t===`sala`||r.t===`voltou`)&&(this.duelo=!1),r.t===`quebrou`||r.t===`rompeu`){for(let e=0;e<7;e++){let t=e*.03+Math.random()*.05;this.tom(300+Math.random()*340,90,.07,.2,`square`,t),this.chiado(2200,500,.08,.22,1,`bandpass`,t)}this.tom(90,34,.5,.5,`sine`,0,.3)}if(r.t===`dano`&&(this.tom(190,44,.4,.5,`sawtooth`,0,.3),this.chiado(3e3,200,.3,.4,.6),this.tom(740,700,.5,.06,`square`,.02,.4)),r.t===`dom`&&([0,2,3,5].forEach((e,t)=>this.rabeca(hb[e]*(t===3?2:1),.1+t*.34,t===3?3.2:.9,.14)),this.nota(`coro`,hb[0]/2,.1,4,.1),this.tambor(.1,.5),this.tambor(1.12,.4)),r.t===`achou`&&(r.tipo===`cantiga`?[0,2,4,7]:r.tipo===`lasca`?[3,5,8]:[5,3]).forEach((e,t)=>this.nota(r.tipo===`cantiga`?`caixinha`:`marimba`,hb[e]*2,t*.12,.9,.2)),r.t===`alavanca`&&(this.tom(140,60,.16,.4,`square`,0,.2),this.chiado(1500,400,.12,.3),r.certa?this.tom(392,390,.5,.14,`triangle`,.08,.4):this.tom(116,104,.4,.18,`sawtooth`,.1,.2)),(r.t===`pavio`||r.t===`esquentaPalha`)&&this.chiado(1600,3600,.3,.2,1.4),r.t===`brasa`&&(this.chiado(500,2400,.26,.34,.8),this.tom(160,90,.2,.24,`triangle`)),r.t===`semBrasa`&&this.pode(`sem`,250)&&(this.chiado(800,300,.12,.16),this.tom(130,90,.1,.1)),r.t===`derreteu`){this.chiado(600,200,.9,.34,.8,`lowpass`,0,.3);for(let e=0;e<5;e++)this.tom(300-e*30,120,.14,.12,`sine`,e*.1,.3)}if(r.t===`palha`&&this.pode(`palha`,60))for(let e=0;e<6;e++)this.chiado(2600+Math.random()*2400,1200,.07,.2,1.4,`bandpass`,Math.random()*.3);if(r.t===`prensa`&&Math.abs((t.sala.ficha.prensas[r.i].x+1)*64-n.x)<1300){let e=1-Math.abs((t.sala.ficha.prensas[r.i].x+1)*64-n.x)/1500;this.tom(96,30,.3,.6*e,`sine`,0,.3),this.chiado(900,160,.14,.4*e,.8,`lowpass`,0,.2),this.tom(620,600,.12,.08*e,`square`,0,.3)}if(r.t===`avesso`&&(this.tom(r.sim?220:660,r.sim?660:220,.5,.16,`sine`,0,.6),this.tom(r.sim?330:990,r.sim?990:330,.5,.08,`sine`,.04,.6)),r.t===`queima`){this.chiado(140,1800,2.6,.6,.6,`bandpass`,0,.3),this.tom(44,70,2.4,.5,`triangle`),[0,1,3,4,5].forEach((e,t)=>this.nota(`coro`,hb[e],.5+t*.4,3.4,.07));for(let e=0;e<9;e++)this.tambor(e*.24,.2+e*.04)}r.t===`rebrota`&&[0,3,5,6,8].forEach((e,t)=>this.nota(`flauta`,hb[e]*2,.5+t*.16,1.4,.1)),r.t===`veio`&&(this.nota(`coro`,hb[0],0,1.4,.1),this.tom(70,r.aberto?140:50,.5,.3,`sine`,0,.4)),r.t===`podao`&&gb.forEach(([e],t)=>this.rabeca(hb[e]*2,.35+t*.42,t===2?2.4:.6,.15)),r.t===`descanso`&&([0,3,5].forEach((e,t)=>this.rabeca(hb[e],t*.12,2.6,.09)),this.chiado(300,1200,.7,.16,.6))}}rabeca(e,t,n,r){let i=this.ctx,a=i.currentTime+t,o=i.createGain(),s=i.createBiquadFilter(),c=i.createBiquadFilter(),l=i.createOscillator(),u=i.createGain();s.type=`peaking`,s.frequency.value=480,s.gain.value=7,s.Q.value=1.2,c.type=`lowpass`,c.frequency.setValueAtTime(700,a),c.frequency.linearRampToValueAtTime(2100,a+n*.35),c.frequency.linearRampToValueAtTime(600,a+n),l.frequency.value=5.1,u.gain.setValueAtTime(0,a),u.gain.linearRampToValueAtTime(e*.006,a+n*.6),l.connect(u),o.gain.setValueAtTime(0,a),o.gain.linearRampToValueAtTime(r,a+Math.min(.28,n*.3)),o.gain.setValueAtTime(r*.85,a+n*.6),o.gain.exponentialRampToValueAtTime(4e-4,a+n);for(let t of[1,1.004]){let r=i.createOscillator();r.type=`sawtooth`,r.frequency.value=e*t,u.connect(r.frequency),r.connect(s),r.start(a),r.stop(a+n+.1)}l.start(a),l.stop(a+n+.1),s.connect(c).connect(o),o.connect(this.musica);let d=i.createGain();d.gain.value=.8*this.o.musica,o.connect(d).connect(this.sala)}nota(e,t,n,r,i){if(e===`rabeca`){this.rabeca(t,n,r,i);return}let a=this.ctx,o=a.currentTime+n,s=(e,n,r,i,s=0)=>{let c=a.createOscillator();return c.type=n,c.frequency.value=t*e,c.detune.value=s,c.connect(r),c.start(o),c.stop(o+i+.1),c},c=(e,t,n,r)=>{let i=a.createBiquadFilter();return i.type=`lowpass`,i.frequency.setValueAtTime(e,o),i.frequency.exponentialRampToValueAtTime(t,o+n),i.connect(r),i},l=this.musica;if(e===`viola`||e===`cravo`){let t=e===`cravo`,r=this.env(i*(t?.5:.8),.003,t?.7:1.3,n,.4,l),a=c(t?5200:2600,t?1400:500,.5,r);s(1,`sawtooth`,a,1.4),s(t?2:1,t?`square`:`triangle`,a,1.4,5)}else if(e===`marimba`)s(1,`sine`,this.env(i*1.5,.003,.7,n,.5,l),.8),s(3.93,`sine`,this.env(i*.4,.002,.16,n,.3,l),.3);else if(e===`caixinha`)s(2,`sine`,this.env(i*.9,.002,1.7,n,.9,l),1.8),s(5.42,`sine`,this.env(i*.24,.002,.5,n,.7,l),.6);else{let u=a.createGain(),d=e===`flauta`?.09:e===`coro`?.6:.14,f=Math.max(r,d*2);u.gain.setValueAtTime(0,o),u.gain.linearRampToValueAtTime(i,o+d),u.gain.setValueAtTime(i,o+f*.6),u.gain.exponentialRampToValueAtTime(4e-4,o+f+.2),u.connect(l);let p=a.createGain();if(p.gain.value=.7,u.connect(p).connect(this.sala),e===`flauta`){s(1,`sine`,u,f+.2);let e=a.createGain();e.gain.value=.18,e.connect(u),s(2,`triangle`,e,f+.2),this.chiado(t*2,t*2,Math.min(.3,f),i*.25,6,`bandpass`,n)}else{let t=c(e===`coro`?900:1900,e===`coro`?700:1300,f,u);t.Q.value=e===`coro`?2:.6;for(let n of[-9,0,8])s(1,e===`coro`?`sawtooth`:`square`,t,f+.2,n)}}}tambor(e,t){let n=this.ctx,r=n.createOscillator(),i=n.currentTime+e;r.frequency.setValueAtTime(128,i),r.frequency.exponentialRampToValueAtTime(46,i+.16),r.connect(this.env(t,.003,.24,e,.15,this.musica)),r.start(i),r.stop(i+.3)}r(){return this.semente=this.semente*16807%0x7fffffff,this.semente/0x7fffffff}quadro(e){let t=this.ctx;if(!t||t.state!==`running`)return;let n=t.currentTime,r=mb[e.sala.ficha.regiao??`raso`],i=e.sala.estado===1,a=e.p,o=0;e.sala.ficha.ventos?.forEach((t,n)=>{if(!e.sopra(n))return;let r=Math.max(0,t.x*64-a.x,a.x-(t.x+t.w)*64),i=Math.max(0,t.y*64-a.y,a.y-(t.y+t.h)*64);o=Math.max(o,e.ventoLigado(n)*(t.sobe?.5:1)*Math.max(.15,1-Math.hypot(r,i)/1400))});let s=e.sala.ficha.regiao===`fole`?.05*Math.max(0,Math.sin(n*1.57)):0;this.ventoG.gain.setTargetAtTime((.03+.012*Math.sin(n*.7))*r.vento+s+o*.19,n,.16),this.ventoF.frequency.setTargetAtTime(240+60*Math.sin(n*.43)+s*2400+o*420,n,.2),e.p.cura>0&&!this.curando&&this.chiado(200,1400,.9,.16,1.4),this.curando=e.p.cura>0;let c=e.inimigos.find(e=>e.tipo===`aceiro`&&e.seq===2);if(!c&&this.duelo&&(this.prox=n+5),c&&!this.duelo&&(this.batida=n+.05,this.tempo=0,this.prox=1/0),this.duelo=!!c,c){let e=c.vida<=c.vidaMax/2;for(;this.batida<n+.15;){let t=this.tempo++%16,r=Math.max(0,this.batida-n);[0,3,6,8,11,14].includes(t)&&this.tambor(r,t%8==0?.42:.24),t%2==0&&this.rabeca(hb[[0,0,1,0,3,0,4,1][(t/2+(this.tempo>64&&this.tempo%64>32?3:0))%8]]*(e?1:.5),r,.3,e?.07:.06),this.batida+=.2}return}if(r.detalhe&&!i&&Math.random()<.005&&this.pode(`detalhe`,900)){if(r.detalhe===`gota`){let e=700+Math.random()*900;this.tom(e,e*1.5,.06,.05,`sine`,0,.9)}if(r.detalhe===`estalo`&&(this.tom(90+Math.random()*60,60,.3,.09,`sawtooth`,0,.6),this.chiado(900,400,.05,.08,2)),r.detalhe===`chocalho`)for(let e=0;e<5;e++)this.chiado(5200,4200,.03,.05,2,`bandpass`,e*.07,.3);if(r.detalhe===`bigorna`&&(this.tom(1180,1170,.7,.035,`square`,0,.9),this.tom(1770,1760,.5,.03,`sine`,0,.9)),r.detalhe===`relogio`)for(let e=0;e<4;e++)this.tom(e%2?1500:1900,900,.02,.05,`square`,e*.5,.4);r.detalhe===`folha`&&this.chiado(3e3,5e3,.5,.05,.9,`bandpass`,0,.4)}i!==this.cinza&&(this.cinza=i,this.prox=n+3);let l=r.escala,u=r.volume,d=i?`rabeca`:r.frase;if(r.bate&&!i)for(this.bate<n-1&&(this.bate=n+.1,this.passoR=0);this.bate<n+.15;){let e=this.passoR++%r.compasso,t=Math.max(0,this.bate-n);r.bate.grave.includes(e)&&this.tambor(t,.11*u),r.bate.seco.includes(e)&&this.chiado(1500,700,.04,.035*u,1.5,`bandpass`,t,.3),this.bate+=r.passo}if(n>this.prox){let e=r.bate&&!i?Math.max(.02,this.bate-n):.1,t=i?1.1:r.passo,a=(t,n,r)=>{this.nota(d,l[t],e,n*1.25,r*u),e+=n};if(this.r()<.4)for(let[e,n]of gb)a(e,Math.max(1,Math.round(n*1.2/t))*t,.055);else{let e=t<.5?5+Math.floor(this.r()*7):2+Math.floor(this.r()*4);for(let n=0,r=Math.floor(this.r()*5);n<e;n++)a(r,t*[1,1,2,1,3][Math.floor(this.r()*5)],.05),r=Math.max(0,Math.min(8,r+Math.floor(this.r()*5)-2))}let o=r.baixo&&!i?r.baixo:d===`rabeca`?`rabeca`:null;o&&this.nota(o,l[0]/(l[0]>120?2:1),0,e+2,.032*u);let[s,c]=i?[8,8]:r.pausa;this.prox=n+e+s+this.r()*c}}},vb=`#14110F`,yb=`#EFE3C8`,bb=`#5d554c`,xb=`#FF6B1A`,Sb=e=>{let t=Math.sin(e*127.1+3.7)*43758.5;return t-Math.floor(t)},Cb=new Map;function wb(e){let t=Cb.get(e.f.id);if(t)return t;let n=new a1(e.f),r={cheio:new Path2D,borda:new Path2D,fino:new Path2D,esboco:new Path2D,rabisco:new Path2D},i=(e,t)=>{let r=n.em(e,t);return r===0||r===2||r===3||r===4||r===5||r===16||r===14||r===18};for(let e=0;e<n.lins;e++)for(let t=0;t<n.cols;t++){if(!i(t,e))continue;let a=t;for(;a<n.cols&&i(a,e);)a++;r.cheio.rect(t,e,a-t+.05,1.05),t=a}let a=(e,t,n,r,i,a,o=.18)=>{e.moveTo(t+(Sb(a)-.5)*o,n+(Sb(a+1)-.5)*o),e.lineTo(r+(Sb(a+2)-.5)*o,i+(Sb(a+3)-.5)*o)};for(let e=0;e<=n.lins;e++){let t=-1;for(let o=0;o<=n.cols;o++){let s=o<n.cols&&(e<n.lins&&i(o,e))!==(e>0&&i(o,e-1));s&&t<0&&(t=o),!s&&t>=0&&(e!==0&&e!==n.lins&&a(r.borda,t-.1,e,o+.1,e,e*31+o),t=-1)}}for(let e=1;e<n.cols;e++){let t=-1;for(let o=0;o<=n.lins;o++){let s=o<n.lins&&i(e,o)!==i(e-1,o);s&&t<0&&(t=o),!s&&t>=0&&(a(r.borda,e,t-.1,e,o+.1,e*17+o),t=-1)}}for(let e=0;e<n.lins;e++)for(let t=0;t<n.cols;t++)if(n.em(t,e)===2&&n.em(t-1,e)!==2){let i=t;for(;n.em(i,e)===2;)i++;a(r.fino,t,e+.3,i,e+.3,t+e)}let o=n.cols,s=n.lins,c=o*7+s;for(let e=0;e<2;e++){let t=t=>(Sb(c+t+e*9)-.5)*2.2;for(let[e,n,i,a]of[[2.2,2.2,o-2.2,2.2],[o-2.2,2.2,o-2.2,s-2.2],[o-2.2,s-2.2,2.2,s-2.2],[2.2,s-2.2,2.2,2.2]])r.esboco.moveTo(e+t(1),n+t(2)),r.esboco.quadraticCurveTo((e+i)/2+t(3),(n+a)/2+t(4),i+t(5),a+t(6))}for(let e=0;e<(o+s)/5;e++){let t=Sb(c+e*3)*(o-8)+3,n=Sb(c+e*3+1)*(s-8)+5;r.rabisco.moveTo(t,n),r.rabisco.lineTo(t+3+Sb(e)*4,n-2-Sb(e+5)*3)}return Cb.set(e.f.id,r),r}function Tb(e,t){e.beginPath(),t===0?e.arc(0,0,.62,0,7):t===1?(e.moveTo(-.7,-.45),e.lineTo(-.45,-.7),e.lineTo(0,-.25),e.lineTo(.45,-.7),e.lineTo(.7,-.45),e.lineTo(.25,0),e.lineTo(.7,.45),e.lineTo(.45,.7),e.lineTo(0,.25),e.lineTo(-.45,.7),e.lineTo(-.7,.45),e.lineTo(-.25,0)):t===2?(e.moveTo(-.95,0),e.quadraticCurveTo(0,-.95,.95,0),e.quadraticCurveTo(0,.95,-.95,0),e.moveTo(.3,0),e.arc(0,0,.3,0,7,!0)):t===3?(e.arc(-.4,0,.42,.4,5.9),e.lineTo(.9,-.16),e.lineTo(.9,.5),e.lineTo(.62,.5),e.lineTo(.62,.16),e.lineTo(0,.16)):t===4?(e.moveTo(0,-.95),e.quadraticCurveTo(.95,.35,0,.8),e.quadraticCurveTo(-.95,.35,0,-.95)):(e.moveTo(-.8,.8),e.quadraticCurveTo(-.8,-.7,.85,-.85),e.quadraticCurveTo(.7,.7,-.8,.8)),e.closePath(),e.fill()}var Eb=class{tela=document.createElement(`canvas`);forma=1;viagem=null;escolha=0;aoMudar=()=>{};cx=0;cy=0;z=4;vx=0;vy=0;dedos=new Map;andou=0;sujo=!0;t=0;j;constructor(){this.tela.className=`papel`,this.tela.setAttribute(`role`,`img`);let e=this.tela;e.style.touchAction=`none`,e.addEventListener(`pointerdown`,t=>{e.setPointerCapture(t.pointerId),this.dedos.set(t.pointerId,[t.clientX,t.clientY]),this.andou=this.dedos.size>1?99:0}),e.addEventListener(`pointermove`,e=>{let t=this.dedos.get(e.pointerId);if(!t)return;let n=e.clientX-t[0],r=e.clientY-t[1];if(this.andou+=Math.hypot(n,r),this.dedos.size===2){let n=[...this.dedos.entries()].find(([t])=>t!==e.pointerId)[1],r=Math.hypot(t[0]-n[0],t[1]-n[1]),i=Math.hypot(e.clientX-n[0],e.clientY-n[1]);r>20&&this.aproximar(i/r,(e.clientX+n[0])/2,(e.clientY+n[1])/2)}else this.cx-=n/this.z,this.cy-=r/this.z;this.dedos.set(e.pointerId,[e.clientX,e.clientY]),this.sujo=!0});let t=t=>{if(this.dedos.delete(t.pointerId)&&t.type===`pointerup`&&this.andou<10&&!this.viagem){let n=e.getBoundingClientRect();this.por(this.cx+(t.clientX-n.left-n.width/2)/this.z,this.cy+(t.clientY-n.top-n.height/2)/this.z)}};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.aproximar(Math.exp(-e.deltaY*.0012),e.clientX,e.clientY)},{passive:!1})}abrir(e,t=null){this.j=e,this.viagem=t;let n=b6().get(e.sala.ficha.id);this.cx=n.x+e.p.x/64,this.cy=n.y+e.p.y/64,this.z=innerHeight<520?3:4.4,this.escolha=0,this.sujo=!0,t&&this.focar()}focar(){let e=this.viagem[this.escolha].k,t=b6().get(e.id.split(`:`)[0]);this.cx=t.x+e.c,this.cy=t.y+e.l,this.sujo=!0,this.aoMudar()}trocarDestino(e){this.viagem&&(this.escolha=(this.escolha+e+this.viagem.length)%this.viagem.length,this.focar())}aproximar(e,t,n){let r=this.tela.getBoundingClientRect(),i=t===void 0?0:t-r.left-r.width/2,a=n===void 0?0:n-r.top-r.height/2,o=Math.max(1.3,Math.min(11,this.z*e));this.cx+=i/this.z-i/o,this.cy+=a/this.z-a/o,this.z=o,this.sujo=!0}trocarForma(){this.forma=(this.forma+1)%h6.length,this.sujo=!0,this.aoMudar()}por(e=this.cx,t=this.cy){let n=w6(this.j.g,e,t,this.forma,14/this.z+1);return this.sujo=!0,this.aoMudar(),n}resumo(){let e=this.j.g,t=ly(e);return`${T6(e)}% percorrido. ${t} ${t===1?`lasca`:`lascas`} de cerne. ${e.marcas.length} de 30 marcas.`}quadro(e,t,n){let r=1-Math.exp(-e*12),i=620/this.z;this.vx+=((this.viagem?0:t*i)-this.vx)*r,this.vy+=((this.viagem?0:n*i)-this.vy)*r,Math.abs(this.vx)+Math.abs(this.vy)>.5&&(this.cx+=this.vx*e,this.cy+=this.vy*e,this.sujo=!0),this.t+=e,this.t>.4&&(this.t=0,this.sujo=!0),this.sujo&&(this.sujo=!1,this.desenhar())}desenhar(){let e=this.tela,t=e.getBoundingClientRect(),n=Math.min(2,devicePixelRatio);if(!t.width)return;let r=Math.round(t.width*n),i=Math.round(t.height*n);(e.width!==r||e.height!==i)&&(e.width=r,e.height=i);let a=e.getContext(`2d`),o=this.j.g,s=this.z*n;a.setTransform(1,0,0,1,0,0),a.fillStyle=yb,a.fillRect(0,0,r,i),a.setTransform(s,0,0,s,r/2-this.cx*s,i/2-this.cy*s);let c=this.cx-r/2/s,l=this.cx+r/2/s,u=this.cy-i/2/s,d=this.cy+i/2/s;a.strokeStyle=`#d9caa8`,a.lineWidth=1/this.z,a.beginPath();for(let e=Math.floor(u/9)*9;e<d;e+=9)for(let t=Math.floor(c/30)*30;t<l;t+=30){let n=Sb(t*.7+e*3.1);n>.5&&(a.moveTo(t+n*20,e+n*7),a.lineTo(t+n*20+6,e+n*7+n-.5))}a.stroke(),a.lineCap=a.lineJoin=`round`;let f=[...b6().values()],p=e=>e.x<l&&e.x+e.w>c&&e.y<d&&e.y+e.h>u;a.strokeStyle=bb,a.lineWidth=.55,a.setLineDash([1.6,1.6]),a.beginPath();for(let e of f)for(let t of e.f.saidas){let n=b6().get(t.para);if(e.f.id>t.para||!(x6(o,e.f.id)&&x6(o,t.para))||!o.visitadas.includes(e.f.id)&&!o.visitadas.includes(t.para))continue;let r=n.f.saidas.find(t=>t.para===e.f.id),i=(e,t)=>t.lado===`E`?[e.x,e.y+t.ate-1]:t.lado===`D`?[e.x+e.w,e.y+t.ate-1]:[e.x+(t.de+t.ate)/2,t.lado===`C`?e.y:e.y+e.h],s=i(e,t),c=i(n,r);Math.hypot(s[0]-c[0],s[1]-c[1])<4||(a.moveTo(...s),a.bezierCurveTo(s[0]+(t.lado===`D`?14:t.lado===`E`?-14:0),s[1],c[0]+(r.lado===`D`?14:r.lado===`E`?-14:0),c[1],...c))}a.stroke(),a.setLineDash([]);for(let e of f){let t=x6(o,e.f.id);if(!t||!p(e))continue;let n=wb(e),r=ry[e.regiao];if(a.save(),a.translate(e.x,e.y),t===`tinta`){if(a.fillStyle=dy(o,e.f)===1?`#5b5049`:r.osso,a.fill(n.cheio),dy(o,e.f)===2){a.fillStyle=xb;for(let t=0;t<9;t++)a.fillRect(2+Sb(t+e.w)*(e.w-5),2+Sb(t*2+e.h)*(e.h-4),1.1,.5)}a.strokeStyle=vb,a.lineWidth=Math.max(.5,1.5/this.z),a.stroke(n.borda),a.lineWidth=Math.max(.35,1/this.z),a.stroke(n.fino),o.visitadas.includes(e.f.id)||(a.fillStyle=yb+`99`,a.fill(n.cheio))}else a.strokeStyle=bb,a.lineWidth=1.1,a.stroke(n.esboco),a.lineWidth=.7,a.globalAlpha=.35,a.stroke(n.rabisco),a.globalAlpha=1;a.restore()}let m=(e,t,n,r)=>{a.save(),a.translate(e,t),a.scale(n/this.z,n/this.z),r(),a.restore()};for(let e of f)if(p(e))for(let t of C6(o,e.f.id))m(e.x+t.k.c+.5,e.y+t.k.l,9,()=>this.nota(a,t.k.tipo,t.feito));a.textAlign=`center`;for(let e of new Set(f.filter(e=>x6(o,e.f.id)).map(e=>e.regiao))){let t=f.filter(t=>t.regiao===e&&x6(o,t.f.id));m((Math.min(...t.map(e=>e.x))+Math.max(...t.map(e=>e.x+e.w)))/2,Math.min(...t.map(e=>e.y))-4,1,()=>{a.font=`400 ${Math.max(15,Math.min(30,this.z*5))}px "Alfa Slab One", serif`,a.lineWidth=6,a.strokeStyle=yb,a.strokeText(ry[e].nome,0,0),a.fillStyle=vb,a.fillText(ry[e].nome,0,0)})}for(let e of o.marcas)m(e.x,e.y,9,()=>{a.fillStyle=yb,a.save(),a.scale(1.5,1.5),Tb(a,e.f),a.restore(),a.fillStyle=vb,Tb(a,e.f)});if(this.viagem)this.viagem.forEach((e,t)=>{let n=b6().get(e.k.id.split(`:`)[0]);m(n.x+e.k.c,n.y+e.k.l-1,t===this.escolha?19:11,()=>{a.strokeStyle=vb,a.lineWidth=.5,a.beginPath(),a.arc(0,0,1,0,7),a.stroke(),a.strokeStyle=xb,a.lineWidth=.22,a.stroke()})});else{let e=b6().get(this.j.sala.ficha.id);m(e.x+this.j.p.x/64,e.y+this.j.p.y/64-.7,12,()=>{let e=1+.12*(Math.floor(performance.now()/400)%2);a.scale(e,e),a.fillStyle=vb,Tb(a,4),a.scale(.68,.68),a.fillStyle=xb,Tb(a,4)}),m(this.cx,this.cy,11,()=>{a.strokeStyle=yb;for(let[e,t]of[[.5,yb],[.2,vb]]){a.lineWidth=e,a.strokeStyle=t,a.beginPath();for(let[e,t]of[[1,0],[-1,0],[0,1],[0,-1]])a.moveTo(e*.8,t*.8),a.lineTo(e*1.7,t*1.7);a.stroke()}})}}nota(e,t,n){if(e.lineWidth=.28,e.strokeStyle=vb,e.fillStyle=yb,t===`braseiro`)e.beginPath(),e.moveTo(-.9,-.1),e.lineTo(.9,-.1),e.lineTo(.35,.7),e.lineTo(-.35,.7),e.closePath(),e.fillStyle=vb,e.fill(),e.fillStyle=n?xb:yb,e.strokeStyle=vb,e.beginPath(),e.moveTo(0,-1.3),e.quadraticCurveTo(.8,-.5,.35,-.15),e.lineTo(-.35,-.15),e.quadraticCurveTo(-.8,-.5,0,-1.3),e.fill(),e.lineWidth=.16,e.stroke();else if(t===`veio`){e.beginPath();for(let t=0;t<3;t++)e.moveTo(-.7+t*.7,.9),e.bezierCurveTo(-1.2+t*.7,.2,-.2+t*.7,-.2,-.7+t*.7,-.9);e.stroke()}else t===`fogueira`?(e.fillStyle=n?xb:yb,e.beginPath(),e.moveTo(0,-1.4),e.quadraticCurveTo(1.5,.1,.8,.9),e.lineTo(-.8,.9),e.quadraticCurveTo(-1.5,.1,0,-1.4),e.fill(),e.stroke()):t===`matriz`?(e.fillStyle=yb,e.fillRect(-.9,-.7,1.8,1.4),e.strokeRect(-.9,-.7,1.8,1.4),e.beginPath(),e.moveTo(-.5,.3),e.lineTo(0,-.3),e.lineTo(.5,.3),e.stroke()):(e.fillStyle=vb,e.beginPath(),e.arc(0,0,.9,0,7),e.fill(),e.fillStyle=yb,e.beginPath(),e.arc(0,0,.4,0,7),e.fill())}static icone(e){let t=document.createElement(`canvas`);t.width=t.height=56;let n=t.getContext(`2d`);return n.translate(28,28),n.scale(22,22),n.fillStyle=yb,Tb(n,e),t.toDataURL()}},e8={corpo:`Corpo`,habilidades:`Habilidades`,coisas:`Coisas`},t8=()=>`<i class="ic-c">${r4(`caroco`)}</i>`,n8=`<svg viewBox="-52 -52 104 104" aria-hidden="true"><circle r="40" fill="#EFE3C8"/><circle r="33" fill="#14110F"/></svg>`,r8={A:`M0 24C-10 2-30-8-36-22-16-24-4-12 0 2 4-12 16-24 36-22 30-8 10 2 0 24z`,G:`M-6-34H5C4-8-20 6-14 20-8 32 14 28 14 8L4 14 16-10 32 10 23 9C26 42-22 46-25 20-27 2-4-10-6-34z`,B:`M0-38C12-20 20-10 18 8 16 26-16 28-19 8-21-4-12-8-9-22-2-14-2-6 0-2 6-14 4-26 0-38z`,U:`M-26-30C-16-10-14 10-18 34-26 14-28-8-26-30zM-4-34C6-12 8 12 4 38-4 16-8-8-4-34zM18-30C28-10 30 10 26 34 18 14 14-8 18-30z`,F:`M-34-10C-16-26 0 4 32-16 14 8-6-14-34 4zM-34 12C-16-4 0 26 32 6 14 30-6 8-34 26z`,S:`M0-36C16-10 24 0 22 14 20 32-20 32-22 14-24 0-16-10 0-36z`,V:`M-26-5 0-36 26-5zM-26 7 0 38 26 7z`},i8={A:`Raizame`,G:`Veredas Suspensas`,B:`Palhal`,U:`Salão das Matrizes`,F:`O Fole`,S:`Cidade de Cortiça`,V:`Sereno Velho`},a8=class{jogo;aviso;tecla;aba=`corpo`;quem=`quirera`;foco=``;constructor(e,t,n){this.jogo=e,this.aviso=t,this.tecla=n}trocar(e){let t=Object.keys(e8);this.aba=t[(t.indexOf(this.aba)+e+t.length)%t.length],this.foco=``}bot(e,t,n,r=``,i=``){return`<button class="item ${r}" data-item="${e}" aria-label="${t}">${n}${i}</button>`}html(e){return e?this.conversa():this.corpo()}corpo(){let e=this.jogo().g,t=Object.keys(e8).map(e=>`<button class="aba" data-vai="aba:${e}" aria-pressed="${e===this.aba}" tabindex="-1">${e8[e]}</button>`).join(``),n=``;if(this.aba===`corpo`){let t=r2(e),r=E1(e.vestidos);n=Object.entries(S1).map(([n,r])=>{let i=Object.keys(T1).filter(e=>T1[e].encaixe===n&&t.includes(e));return`<div class="fila"><b>${r}</b>${i.length?i.map(t=>this.bot(t,T1[t].nome,r4(t),`f-${T1[t].familia}${e.vestidos[n]===t?` posto`:``}${e.reserva.includes(t)?` guardado`:``}`)).join(``):`<span class="vago">nenhum ainda</span>`}</div>`}).join(``)+`<ul class="parentes">${Object.entries(C1).map(([e,t])=>`<li class="f-${e}${r[e]>=2?` vale`:``}"><b>${t.nome} ${r[e]}</b> <span class="${r[e]>=2?`sim`:``}">2: ${t.dois}</span> <span class="${r[e]>=4?`sim`:``}">4: ${t.quatro}</span></li>`).join(``)}</ul>`}else if(this.aba===`habilidades`){let t=i2(e),r=e2(e,`rodopio`)>0;n=`<div class="fila"><b>Corpo</b>${Object.keys(ny).map(t=>this.bot(`dom:${t}`,e.dons.includes(t)?ny[t].nome:`Ainda não encontrada`,e.dons.includes(t)?(e=>`<svg viewBox="-52 -52 104 104" aria-hidden="true"><path fill="#EFE3C8" d="${r8[e]}"/></svg>`)(t):n8,e.dons.includes(t)?`tem`:`falta`)).join(``)}${r?this.bot(`rodopio`,`Rodopio`,r4(`rodopio`),`tem`):``}</div><div class="fila"><b>Brasa</b>${Object.keys(u0).map(n=>this.bot(`esp:${n}`,t.includes(n)?u0[n].nome:`Ainda não encontrado`,t.includes(n)?r4(n):n8,`${t.includes(n)?`tem`:`falta`}${e.postos.includes(n)?` posto`:``}`,e.postos.includes(n)?`<em>${e.postos.indexOf(n)+1}</em>`:``)).join(``)}</div>`}else{let t=(e,t,n)=>this.bot(`coisa:${e}`,by[e].nome,r4(e),t?`tem`:`falta`,`<em>${t}<small>/${n}</small></em>`);n=`<div class="fila"><b>Melhorias</b>${this.bot(`coisa:podao`,Cy[e.fio],r4(`podao`),`tem`,`<em>${wy[e.fio]}</em>`)}${t(`lasca`,e2(e,`lasca`),16)}${t(`mecha`,e2(e,`mecha`),6)}${t(`resina`,t2(e),5)}${t(`alforje`,e2(e,`alforje`),2)}</div><div class="fila"><b>Lembranças</b>${t(`xale`,e2(e,`xale`),9)}${t(`cantiga`,e2(e,`cantiga`),3)}${t(`tabua`,c2(e).length,40)}${e2(e,`chave`)?this.bot(`coisa:chave`,by.chave.nome,r4(`chave`),`tem`):``}${e2(e,`apito`)?this.bot(`coisa:apito`,by.apito.nome,r4(`apito`),`tem`):``}</div>`}return`<div class="topo"><h2>Inventário</h2><nav>${this.tecla(`longe`)}${t}${this.tecla(`perto`)}</nav><p class="saldo">${t8()}${e.carocos}</p><button class="fecha" data-vai="retomar" tabindex="-1">Fechar</button></div><div class="corpo-meio"><div class="lista">${n}</div><aside class="ficha" aria-live="polite"></aside></div>`}conversa(){let e=this.jogo().g,t=this.quem,n=d0[t],r=(e,t,n,r,i,a)=>`<button class="oferta${a?` nao`:``}" data-item="${e}">${t}<span><b>${n}</b><small>${r}</small></span><i>${i}</i></button>`,i=``,a=()=>g0.filter(n=>n.de===t&&!e.compras.includes(n.id)).map(t=>{let n=v0(e,t);return r(`compra:${t.id}`,r4(t.id.startsWith(`lasca:`)?`lasca`:t.id),t.nome,n&&n!==`Faltam caroços`?n:t.texto,`${_0(e,t)}${t8()}`,n)}).join(``)||`<p class="vago">Não há mais nada à venda.</p>`;if(t===`quirera`){let t=Ey(e),n=Ty[t],o=t?Ty[t-1].em:0;i=a()+(n?`<div class="canteiro"><b>Canteiro: ${e.plantados} plantados</b><div class="barra"><i style="width:${100*(e.plantados-o)/(n.em-o)}%"></i></div><small>Em ${n.em}: ${n.texto}. O que se gasta aqui também vai para a terra.</small></div>${[50,250].map(t=>r(`planta:${t}`,r4(`caroco`),`Plantar ${t}`,`Direto no canteiro`,`${t}${t8()}`,e.carocos<t?`Faltam caroços`:``)).join(``)}`:`<p class="vago">O canteiro está cheio de gente.</p>`)}if(t===`lasca`&&(i=e.fio<4?r(`fio`,r4(`podao`),`Fio ${Cy[e.fio+1]}`,`Dano ${wy[e.fio]} para ${wy[e.fio+1]}${Sy[e.fio]?`, com ${Sy[e.fio]} Resina-mãe (você tem ${t2(e)})`:``}`,`${xy[e.fio]}${t8()}`,b0(e)):`<p class="vago">O podão não pode ficar melhor do que isto.</p>`),t===`barro`&&(i=a()),t===`goiva`){let t=c2(e);i=t.length?`<ol class="nomes">${t.map(e=>`<li><button data-item="nome:${e}">${s2[e]}</button></li>`).join(``)}</ol>`:`<p class="vago">Nenhuma tábua ainda.</p>`}return t===`macela`&&(i=`<p class="vago">${e2(e,`xale`)} de 9 xales.</p>`),`<div class="topo"><h2>${n.nome}</h2><p class="sub">${n.oficio}</p><p class="saldo">${t8()}${e.carocos}</p><button class="fecha" data-vai="retomar" tabindex="-1">Fechar</button></div><blockquote>${function(e,t){let n=Ey(t),r=Object.keys(t.fogueiras).length,i=c2(t).length,a=e2(t,`xale`);return e===`quirera`?[`Shh. Este aqui ainda está escolhendo a cara.`,`Brotou. Não pise, que ele sente cócega.`,`Flor em agosto! Eu não sei mais que mês é. Ela sabe.`,`Um deles abriu os olhos hoje. Perguntou o meu nome.`,`Leve, leve. Você já pagou com gente.`,`Não cabe mais ninguém no canteiro. Nunca fiquei tão feliz de faltar lugar.`][n]:e===`lasca`?t.fio>=4?`Este fio corta até o que eu queria ter esquecido.`:[`Esse podão é meu. Não o quero de volta. Só dê aqui um instante.`,`Com um braço só se bate mais devagar. Sai mais certo.`,`A última coisa que fiz com os dois braços foi pequena. De balançar.`,`Se um dia achar um berço, não me conte se ainda está firme.`][t.fio]:e===`barro`?m0(t)?`Bom dia! Chegou hoje, fresquinho, do barro de hoje. Bom dia! Chegou hoje...`:[`Que dia é hoje? Não. Não responda.`,`Eu vendi o mesmo vaso quantas vezes?`,`Dois da mesma família se ajudam. Quatro se entendem sem falar.`][Math.min(2,t.compras.filter(e=>g0.some(t=>t.id===e&&t.de===`barro`)).length)]:e===`goiva`?i===0?`Se achar tábuas com três entalhes, traga. Eu leio. Fui eu que... eu leio.`:i<15?`Mais um nome. Estava bem guardado, esse.`:i<40?`Falta um que não está em tábua nenhuma. Não procure.`:`Quarenta. Eu contava quarenta e um.`:a===0?`Tenho frio, mas não é de tempo.`:a<5?`Esse xale eu conheço. A dobra é dela.`:a<9?`Ela dobrava tudo duas vezes. Uma para guardar, outra para não ver.`:r?`Agora estou coberta. Eu vi a última. Me escondi dentro de um pote e vi.`:`Agora estou coberta. Sente. Não precisa dizer nada, você nunca disse.`}(t,e)}</blockquote><div class="lista">${i}</div>${t===`macela`||t===`goiva`&&!c2(e).length?`<div class="menu"><button data-vai="retomar">Até logo</button></div>`:``}`}ficha(e){this.foco=e;let t=this.jogo(),n=t.g,r=t.noBraseiro(),[i,a]=e.includes(`:`)?e.split(`:`):[``,e],o={titulo:``};if(a in T1&&!i){let e=T1[a],t=n.vestidos[e.encaixe]===a,i=n.reserva.includes(a),s=e2(n,`alforje`);o={titulo:e.nome,sub:`${C1[e.familia].nome}, ${S1[e.encaixe].toLowerCase()}`,linhas:[[`+`,e.ganho],[`−`,e.custo]],acoes:[...r||i?[[`ok`,t?`Tirar`:`Vestir`]]:[],...r&&!t&&(i||n.reserva.length<s)?[[`forma`,i?`Tirar do alforje`:`Pôr no alforje`]]:[]],...r?{}:{nota:i?`No alforje: troca em qualquer lugar.`:`Enxertos se trocam perto de um braseiro.`}}}else if(i===`dom`){let e=ny[a];o=n.dons.includes(a)?{titulo:e.nome,sub:e.acao===`mover`?``:`Botão: ${this.tecla(e.acao)}`,linhas:[[``,e.texto]]}:{titulo:`Ainda não encontrada`,linhas:[[``,`Algo espera em: ${i8[a]}.`]]}}else if(a===`rodopio`)o={titulo:`Rodopio`,sub:`Botão: ${this.tecla(`esquiva`)}`,linhas:[[``,by.rodopio.texto]]};else if(i===`esp`){let e=u0[a];o=i2(n).includes(a)?{titulo:e.nome,sub:`30 de Brasa`,linhas:[[``,e.texto]],acoes:[[`ok`,n.postos[0]===a?`Tirar do 1`:`Deixar pronto no 1`],[`forma`,n.postos[1]===a?`Tirar do 2`:`Deixar pronto no 2`]],nota:`No jogo: 1 é ${this.tecla(`arte1`)}, 2 é ${this.tecla(`arte2`)}`}:{titulo:`Ainda não encontrado`,linhas:[[``,`Um golpe que gasta Brasa.`]]}}else if(a===`podao`)o={titulo:n.fio?`Podão, fio ${Cy[n.fio]}`:Cy[0],linhas:[[``,`Dano ${wy[n.fio]}.${n.fio<4?` Mestre Lasca, no Torrão, sabe afiar.`:``}`]]};else if(i===`coisa`){let e=by[a],t=a2(n);o={titulo:e.nome,linhas:[[``,e.texto],...a===`lasca`?[[``,`Cascas: ${uy(n)}.`]]:a===`mecha`?[[``,`Brasa máxima: ${t.brasa}.`]]:a===`tabua`?[[``,c2(n).length?c2(n).map(e=>s2[e]).join(`, `):`Goiva, no Torrão, sabe ler.`]]:[]]}}return o.titulo?`<h3>${o.titulo}</h3>${o.sub?`<p class="familia">${o.sub}</p>`:``}<dl>${(o.linhas??[]).map(([e,t])=>`<dt class="${e===`+`?`mais`:e?`menos`:``}">${e}</dt><dd>${t}</dd>`).join(``)}</dl>${o.acoes?.length?`<div class="acoes">${o.acoes.map(([e,t])=>`<button data-acao-item="${e}" tabindex="-1">${this.tecla(e)}<span>${t}</span></button>`).join(``)}</div>`:``}${o.nota?`<p class="nota">${o.nota}</p>`:``}`:``}agir(e,t){let n=this.jogo(),r=n.g,i=e.indexOf(`:`),a=i<0?``:e.slice(0,i),o=e.slice(i+1);if(!a&&o in T1)return(t===`ok`?n.vestir(o):n.guardar(o))?!0:(this.aviso(n.noBraseiro()?t===`ok`?``:e2(r,`alforje`)?`Não cabe no alforje`:`Falta um alforje`:`Só perto de um braseiro`),!1);if(a===`esp`&&i2(r).includes(o))return n.preparar(o,t===`ok`?0:1);if(t!==`ok`)return!1;let s=e=>e?(e.length&&this.aviso(`O canteiro cresceu: ${e.join(`, `)}`),!0):!1;if(a===`compra`){if(s(n.comprar(o)))return!0;this.aviso(v0(r,g0.find(e=>e.id===o)))}if(a===`planta`){if(r.carocos>=+o)return s(n.plantar(+o));this.aviso(`Faltam caroços`)}if(!a&&o===`fio`){if(n.afiar())return this.aviso(`Fio ${Cy[r.fio]}: dano ${wy[r.fio]}`),!0;this.aviso(b0(r))}return a===`nome`&&this.cantar((e=>[(e*5+1)%7,(e*3+2)%7,(e*2+Math.floor(e/7))%7])(+o)),!1}cantar=e=>{};get dorme(){return this.quem===`barro`&&m0(this.jogo().g)}lembrado(){return this.foco}esquecer(){this.foco=``}},o8={teclado:{mover:`← →`,pulo:`Z`,ataque:`X`,esquiva:`C`,cima:`↑`,enganche:`↓ X`,carga:`X`,cura:`V`,especial:`F`,arte1:`Q`,arte2:`E`,corpo:`I`,mapa:`M`,forma:`X`,perto:`C`,longe:`V`,ok:`Z`},controle:{mover:`Direcional`,pulo:`A`,ataque:`X`,esquiva:`B`,cima:`↑`,enganche:`↓ X`,carga:`X`,cura:`Y`,especial:`RT`,arte1:`LB`,arte2:`LT`,corpo:`R3`,mapa:`Select`,forma:`X`,perto:`RB`,longe:`LB`,ok:`A`},toque:{mover:`Alavanca`,pulo:`Seta`,ataque:`Podão`,esquiva:`Asa`,cima:`Alavanca ↑`,enganche:`↓ Podão`,carga:`Podão`,cura:`Brasa`,especial:`Estrela`,arte1:`1`,arte2:`2`,corpo:`Bolsa`,mapa:`Mapa`,forma:`Forma`,perto:`+`,longe:`−`,ok:`Ir`}},s8=(e,t)=>(e===`teclado`?o8[e][t].split(` `):[o8[e][t]]).map(e=>`<kbd>${e}</kbd>`).join(``),c8=class{raiz;ent;o;q;corpo;bCorpo;artes;artesVistas=``;bArtes=[1,2].map(e=>document.querySelector(`.b-arte${e}`));marcas=``;folha=``;bEspecial=document.querySelector(`.b-especial`);vida;dicas=[];painel;lugar;aviso;bPausa;de=`capa`;vidaVista=``;mapa=new Eb;bMapa;feitas=new Set;tAviso=0;regiao=``;brasa;bolsa;chefe;inimigo=null;brasaVista=-1;bolsaVista=-1;chefeVisto=-1;constructor(e,t,n,r){this.raiz=e,this.ent=t,this.o=n,this.q=r;let i=(t,n=`div`)=>{let r=document.createElement(n);return r.className=t,e.append(r),r};this.vida=i(`vida`),this.vida.setAttribute(`role`,`img`),this.vida.innerHTML=Array.from({length:10},(e,t)=>`<svg viewBox="0 0 32 32"><path class="fundo" d="M16-1C27-2 34 6 33 16S26 34 15 33-2 26-1 16 6 0 16-1z"/><path class="aro" d="M16 4C${23+t%2} 3 29 9 28 16S23 29 15 28 3 23 4 15 9 5 16 4z"/><path class="miolo" d="M16 9c5 0 8 3 7 8s-4 7-8 6-7-4-6-8 3-6 7-6z"/></svg>`).join(``),this.brasa=i(`brasa`),this.brasa.setAttribute(`role`,`img`),this.brasa.innerHTML=`<i></i><u></u><u></u>`,this.artes=i(`artes`),this.bolsa=i(`bolsa`),this.bolsa.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13C3 7 9 4 14 5s8 6 6 11-8 5-12 3-5-3-5-6z"/><path class="risco" d="M6 13c4-3 8-3 11 0"/></svg><b></b>`,this.chefe=i(`chefe`),this.chefe.hidden=!0,this.chefe.innerHTML=`<b></b><div><i></i></div>`,this.lugar=i(`lugar`),this.aviso=i(`aviso`),this.aviso.setAttribute(`role`,`status`),this.bPausa=i(`b-pausa`,`button`),this.bPausa.setAttribute(`aria-label`,`Pausar`),this.bPausa.onclick=()=>t.aoPausar(),this.bMapa=i(`b-mapa`,`button`),this.bMapa.setAttribute(`aria-label`,`Mapa`),this.bMapa.innerHTML=`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 8l8-3 8 3 8-3v19l-8 3-8-3-8 3zM12 5v19M20 8v19"/></svg>`,this.bMapa.onclick=()=>t.aoMapa(),this.bCorpo=i(`b-corpo`,`button`),this.bCorpo.setAttribute(`aria-label`,`Inventário`),this.bCorpo.innerHTML=`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 12h20l-2 15H8zM11 12c0-9 10-9 10 0"/></svg>`,this.bCorpo.onclick=()=>t.aoCorpo(),this.painel=i(`folha`),this.corpo=new a8(()=>r.jogo(),e=>e&&this.avisar(e),e=>this.ent.modo===`toque`?``:s8(this.ent.modo,e)),this.corpo.cantar=e=>r.cantar(e),this.mapa.aoMudar=()=>this.pe(),this.painel.hidden=!0,t.aoModo=e=>{document.body.dataset.modo=e,this.textos(),(this.folha===`controles`||this.folha===`corpo`||this.folha===`loja`)&&this.abrir(this.folha)},document.body.dataset.modo=t.modo,t.aoMenu=e=>this.navegar(e),this.painel.addEventListener(`focusin`,e=>{let t=e.target.closest(`[data-item]`);t&&this.detalhar(t.dataset.item)}),this.painel.addEventListener(`pointerover`,e=>{if(e.pointerType!==`mouse`)return;let t=e.target.closest(`[data-item]`);t&&t!==document.activeElement&&t.focus({preventScroll:!0})}),this.painel.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`[data-item]`),r=t.closest(`[data-acao-item]`);if(r){this.agir(this.corpo.lembrado(),r.dataset.acaoItem);return}if(n){let e=n.dataset.item;this.folha===`corpo`&&this.ent.modo===`toque`?(n.focus(),this.detalhar(e),this.q.toque()):this.agir(e,`ok`);return}let i=e.target.closest(`[data-vai]`);i&&this.ir(i.dataset.vai)}),this.painel.addEventListener(`input`,()=>{let e=e=>this.painel.querySelector(`[name=${e}]`);for(let t of[`geral`,`musica`,`efeitos`,`tremor`])this.o[t]=e(t).value/100;this.o.impacto=e(`impacto`).checked,r.opcoes(this.o)})}focos=()=>[...this.painel.querySelectorAll(`button:not([tabindex="-1"]), input`)];detalhar(e){let t=this.painel.querySelector(`.ficha`);t?t.innerHTML=this.corpo.ficha(e):this.corpo.ficha(e)}agir(e,t){this.q.toque();let n=this.corpo.agir(e,t);this.q.mudou(),n&&this.abrir(this.folha)}vizinho(e,t,n){let r=e=>{let t=e.getBoundingClientRect();return[t.x+t.width/2,t.y+t.height/2]},[i,a]=r(t),o=n===`esq`||n===`dir`,s=n===`dir`||n===`baixo`?1:-1,c=null,l=1/0;for(let n of e){if(n===t)continue;let[e,u]=r(n),d=(o?e-i:u-a)*s,f=Math.abs(o?u-a:e-i);if(d<6||o&&f>30)continue;let p=d+f*(o?3:.45);p<l&&(l=p,c=n)}c?.focus(),c?.scrollIntoView({block:`nearest`})}navegar(e){let t=this.mapa;if(this.folha===`mapa`){e===`volta`||e===`mapa`?this.q.retomar():e===`perto`||e===`longe`?t.aproximar(e===`perto`?1.25:.8):t.viagem?e===`ok`?this.q.viajar(t.viagem[t.escolha]):e!==`forma`&&t.trocarDestino(e===`dir`||e===`baixo`?1:-1):e===`forma`?t.trocarForma():e===`ok`&&!t.por()&&this.avisar(`O papel está cheio: 30 marcas`);return}if(this.folha===`corpo`||this.folha===`loja`){let t=this.focos(),n=document.activeElement,r=n?.dataset?.item;e===`volta`||e===`corpo`?this.q.retomar():(e===`perto`||e===`longe`)&&this.folha===`corpo`?(this.corpo.trocar(e===`perto`?1:-1),this.q.toque(),this.abrir(`corpo`)):e===`ok`||e===`forma`?r?this.agir(r,e):e===`ok`&&n?.click():e===`mapa`||(t.includes(n)?this.vizinho(t,n,e):t[0]?.focus());return}let n=this.focos(),r=n.indexOf(document.activeElement),i=n[r];e===`cima`||e===`baixo`?n[r<0?0:(r+(e===`baixo`?1:n.length-1))%n.length]?.focus():e===`volta`?this.ir(this.folha===`pausa`?`retomar`:this.folha===`opcoes`||this.folha===`controles`||this.folha===`apagar`?`volta`:``):e===`ok`?i?.click():i instanceof HTMLInputElement&&i.type===`range`&&(i.value=String(+i.value+(e===`dir`?10:-10)),i.dispatchEvent(new Event(`input`,{bubbles:!0})))}ir(e){if(!e)return;this.q.toque();let t=this.q;e===`opcoes`||e===`controles`?((this.folha===`capa`||this.folha===`pausa`)&&(this.de=this.folha),this.abrir(e)):e===`volta`?this.abrir(this.de):e===`pedeNovo`?t.temJogo()?(this.de=`capa`,this.abrir(`apagar`)):t.novo():e===`novo`?t.novo():e===`continuar`?t.continuar():e===`retomar`?t.retomar():e===`menu`?t.menu():e===`mapa`?t.mapa():e===`corpo`?t.corpo():e.startsWith(`aba:`)?(this.corpo.aba=e.slice(4),this.corpo.esquecer(),this.abrir(`corpo`)):e===`forma`?this.mapa.trocarForma():e===`perto`||e===`longe`?this.mapa.aproximar(e===`perto`?1.3:.77):e===`antes`||e===`depois`?this.mapa.trocarDestino(e===`depois`?1:-1):e===`ir`?t.viajar(this.mapa.viagem[this.mapa.escolha]):e===`cheia`&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>{})}abrir(e){this.folha=e;let t=this.painel,n=(e,t)=>`<button data-vai="${e}">${t}</button>`,r=(e,t)=>`<label for="o-${e}">${t}</label><input id="o-${e}" name="${e}" type="range" min="0" max="100" step="5" value="${Math.round(this.o[e]*100)}">`;if(t.hidden=!e,t.className=`folha ${e===`capa`?`capa`:e===`mapa`?`mapa`:e===`corpo`||e===`loja`?`escura ${e}`:`escura`}`,!e){t.innerHTML=``,document.activeElement?.blur();return}let i=this.q.temJogo(),a=document.fullscreenEnabled?n(`cheia`,`Tela cheia`):``,o=(e,t)=>`<span>${s8(this.ent.modo,e)}</span><span>${t}</span>`;if(t.innerHTML={capa:`<h1>Rebrota</h1><div class="menu">${i?n(`continuar`,`Continuar`):``}${n(`pedeNovo`,`Novo jogo`)}${n(`controles`,`Controles`)}${n(`opcoes`,`Configurações`)}</div><p class="nota">Etapa 5: enxertos, especiais, melhorias e a vila do Torrão. Os chefes vêm na próxima.</p>`,pausa:`<h2>Pausa</h2><div class="menu">${n(`retomar`,`Voltar ao jogo`)}${n(`corpo`,`Inventário`)}${n(`mapa`,`Mapa`)}${n(`controles`,`Controles`)}${n(`opcoes`,`Configurações`)}${n(`menu`,`Menu inicial`)}</div><p class="nota">O jogo grava sozinho ao trocar de sala e ao descansar num braseiro.</p>`,opcoes:`<h2>Configurações</h2><div class="opcoes">${r(`geral`,`Volume geral`)}${r(`musica`,`Música`)}${r(`efeitos`,`Efeitos`)}${r(`tremor`,`Tremor da tela`)}<label for="o-impacto">Pausa de impacto</label><input id="o-impacto" name="impacto" type="checkbox" ${this.o.impacto?`checked`:``}></div><div class="menu">${a}${n(`volta`,`Voltar`)}</div>`,controles:`<h2>Controles</h2><div class="controles">${o(`mover`,`andar`)}${o(`pulo`,`pular, mais alto se segurar`)}${o(`esquiva`,`esquivar`)}${o(`ataque`,`golpear com o podão`)}${o(`carga`,`segurar e soltar: Colheita`)}${o(`enganche`,`no ar: fincar e saltar do alvo`)}${o(`cura`,`parado, segurar: cicatrizar`)}${o(`cima`,`descansar no braseiro`)}${o(`especial`,`Raiz-Gancho e Brasa Lançada`)}${o(`arte1`,`primeiro especial`)}${o(`arte2`,`segundo especial`)}${o(`corpo`,`abrir o inventário`)}${o(`mapa`,`abrir o mapa`)}</div>${this.ent.modo===`teclado`?`<p class="nota">Também servem A D W S, Espaço para pular, J para golpear, K ou Shift para esquivar, L para cicatrizar. Esc pausa.</p>`:``}<div class="menu">${n(`volta`,`Voltar`)}</div>`,apagar:`<h2>Começar de novo?</h2><p class="sub">O jogo gravado neste aparelho será substituído.</p><div class="menu">${n(`volta`,`Manter o que tenho`)}${n(`novo`,`Começar de novo`)}</div>`,mapa:`<div class="pe"></div>`,corpo:e===`corpo`?this.corpo.html(!1):``,loja:e===`loja`?this.corpo.html(!0):``}[e],e===`mapa`)t.prepend(this.mapa.tela),this.pe();else if(e===`corpo`||e===`loja`){let e=this.corpo.lembrado(),n=[...t.querySelectorAll(`[data-item]`)],r=n.find(t=>t.dataset.item===e)??n.find(e=>e.classList.contains(`posto`))??n[0]??this.focos()[0];r?.dataset.item&&this.detalhar(r.dataset.item),this.ent.modo!==`toque`&&r?.focus()}else this.ent.modo!==`toque`&&this.focos()[0]?.focus({focusVisible:!0})}pe(){let e=this.painel.querySelector(`.pe`),t=this.mapa;if(!e)return;let n=(e,t)=>`<span>${s8(this.ent.modo,e)} ${t}</span>`,r=(e,t)=>`<button data-vai="${e}">${t}</button>`,i=this.ent.modo===`toque`,a=`<img alt="${h6[t.forma]}" src="${Eb.icone(t.forma)}">`;e.innerHTML=t.viagem?`<b>${t.viagem[t.escolha].nome}</b>${i?r(`antes`,`◀`)+r(`depois`,`▶`)+r(`ir`,`Ir pela seiva`):n(`mover`,`escolher`)+n(`ok`,`ir pela seiva`)}${r(`retomar`,`Fechar`)}`:`<b>${t.resumo()}</b>${i?`<span>Toque para marcar</span>${r(`forma`,a)}${r(`longe`,`−`)}${r(`perto`,`+`)}`:n(`ok`,`marcar`)+n(`forma`,`forma ${a}`)+n(`perto`,`perto`)+n(`longe`,`longe`)}${r(`retomar`,`Fechar`)}`}conversar(e){this.corpo.quem=e,this.corpo.esquecer()}jogando(e){this.bCorpo.hidden=this.artes.hidden=!e,this.bMapa.hidden=!e,this.vida.hidden=this.brasa.hidden=this.bolsa.hidden=this.bPausa.hidden=!e,this.chefe.hidden=!e||!this.inimigo,document.getElementById(`toque`).classList.toggle(`viva`,e),this.dicas.forEach(t=>t.el.hidden=!e),e||(this.lugar.className=`lugar`)}avisar(e){this.aviso.textContent=e,this.aviso.classList.add(`mostra`),this.tAviso=2.6}novaPartida(){this.regiao=``,this.vidaVista=``,this.feitas.clear()}textos(){for(let e of this.dicas)e.el.innerHTML=`<span>${s8(this.ent.modo,e.acao)}</span><span>${e.texto}</span>`}eventos(e,t){for(let n of e){if(n.t===`sala`&&(this.dicas.forEach(e=>e.el.remove()),this.dicas=(t.sala.ficha.dicas??[]).map(e=>{let t=document.createElement(`div`);return t.className=`dica`,t.style.opacity=`0`,this.raiz.prepend(t),{...e,el:t,x:(e.x+.5)*64,y:e.y*64}}),this.textos()),n.t===`descanso`&&this.avisar(`Gravado`),(n.t===`sala`||n.t===`voltou`)&&(this.inimigo=null,this.chefe.hidden=!0),n.t===`chefe`&&n.fase===`entra`&&this.anunciar(hv[n.e.tipo].nome,`Capitão dos Apagadores`),n.t===`chefe`&&n.fase===`luta`&&(this.inimigo=n.e,this.chefeVisto=-1,this.chefe.hidden=!1,this.chefe.firstElementChild.textContent=hv[n.e.tipo].nome),n.t===`chefe`&&n.fase===`cai`&&(this.inimigo=null,this.chefe.hidden=!0),n.t===`muda`&&this.avisar(`Os caroços voltaram`),n.t===`dom`){let e=ny[n.dom];this.anunciar(e.nome),this.ensinar(t,e.acao,e.texto)}if(n.t===`achou`&&n.tipo===`enxerto`)this.anunciar(T1[n.nome].nome,T1[n.nome].ganho),this.ensinar(t,`corpo`,`vestir, perto de um braseiro`);else if(n.t===`achou`&&n.tipo===`especial`){this.anunciar(u0[n.nome].nome,`gasta 30 de Brasa`);let e=t.g.postos.indexOf(n.nome);this.ensinar(t,e<0?`corpo`:e?`arte2`:`arte1`,e<0?`escolher quais ficam prontos`:u0[n.nome].texto)}else n.t===`achou`&&n.tipo===`rodopio`?(this.anunciar(`Rodopio`,by.rodopio.texto),this.ensinar(t,`esquiva`,`no ar: uma esquiva por salto`)):n.t===`achou`&&n.tipo!==`matriz`&&n.tipo!==`cantiga`&&n.tipo!==`lasca`?this.avisar(n.tipo===`tabua`?`Uma tábua com um nome: ${s2[+n.nome]}`:n.tipo===`mecha`?e2(t.g,`mecha`)%2?`Pavio: mais um aumenta a Brasa`:`Pavio: a Brasa máxima cresceu 20`:n.tipo===`xale`?`Xale dobrado: ${e2(t.g,`xale`)} de 9`:`${by[n.tipo].nome}. ${by[n.tipo].texto}`):n.t===`achou`&&this.avisar(n.tipo===`matriz`?`Matriz decalcada: um pedaço do mapa apareceu`:n.tipo===`cantiga`?`Um pedaço de cantiga`:`Lasca de cerne: ${ly(t.g)%4?`faltam ${4-ly(t.g)%4} para mais uma Casca`:`mais uma Casca`}`);if(n.t===`acordou`&&this.avisar(`Seu Barro ouviu a cantiga e acordou`),n.t===`semLugar`&&this.avisar(`Não há lugar aqui`),n.t===`abriu`&&this.avisar(n.tipo===`tranca`?`A chave serve`:`O tatu-canastra abriu caminho`),n.t===`queima`&&this.anunciar(ry[n.regiao].nome,`queimou`),n.t===`rebrota`&&this.anunciar(ry[n.regiao].nome,`rebrotou`),n.t===`veio`&&!n.aberto&&this.avisar(t.sala.estado===2?`O veio corre, mas ainda não leva a outro lugar`:`O veio está seco: a seiva só corre onde a mata rebrotou`),n.t===`semBrasa`&&this.avisar(`Brasa de menos: são precisos 30`),n.t===`dano`||n.t===`ferida`)for(let e=0;e<(n.t===`dano`?1:n.dano);e++)this.vida.children[Math.max(0,n.vida)+e]?.classList.add(`perdeu`)}}ensinar(e,t,n){let r=document.createElement(`div`);r.className=`dica`,r.style.opacity=`0`,this.raiz.prepend(r),this.dicas.push({el:r,acao:t,texto:n,x:e.p.x,y:e.p.y-190}),this.textos()}anunciar(e,t=``){this.lugar.innerHTML=`<b>${e}</b>${t?`<br><em>${t}</em>`:``}`,this.lugar.className=`lugar`,this.lugar.offsetWidth,this.lugar.className=`lugar mostra`}quadro(e,t,n,r){let i=uy(e.g),a=e.g.sobra>0&&i<10,o=`${e.g.vida}/${i}/${a}`;this.vida.classList.toggle(`cega`,e.m.cega),o!==this.vidaVista&&(this.vidaVista=o,[...this.vida.children].forEach((t,n)=>{t.style.display=n<i+ +!!a?``:`none`,t.classList.toggle(`sobra`,a&&n===i),t.classList.toggle(`vazia`,n>=e.g.vida&&!(a&&n===i)),n<e.g.vida&&t.classList.remove(`perdeu`)}),this.vida.setAttribute(`aria-label`,`${e.g.vida} de ${i} Cascas`));let s=`${e.m.brasa}/${e.m.curaCusto}/${e.m.emBrasa}`;if(s!==this.marcas){this.marcas=s,this.brasaVista=-1,this.brasa.style.setProperty(`--cheia`,String(e.m.brasa/100));let[t,n]=this.brasa.querySelectorAll(`u`);t.style.left=`${100*e.m.curaCusto/e.m.brasa}%`,n.style.left=`${100*e.m.emBrasa/e.m.brasa}%`}let c=Math.round(e.g.brasa);if(c!==this.brasaVista&&(this.brasaVista=c,this.brasa.firstElementChild.style.transform=`scaleX(${c/e.m.brasa})`,this.brasa.classList.toggle(`pode`,c>=e.m.curaCusto),this.brasa.classList.toggle(`acesa`,c>=e.m.emBrasa),this.brasa.setAttribute(`aria-label`,`Brasa ${c} de ${e.m.brasa}`)),e.g.carocos!==this.bolsaVista&&(this.bolsaVista=e.g.carocos,this.bolsa.lastElementChild.textContent=String(e.g.carocos)),this.inimigo&&this.inimigo.vida!==this.chefeVisto&&(this.chefeVisto=this.inimigo.vida,this.chefe.querySelector(`i`).style.transform=`scaleX(${this.inimigo.vida/this.inimigo.vidaMax})`),this.tAviso>0&&(this.tAviso-=t)<=0&&this.aviso.classList.remove(`mostra`),this.folha===`mapa`&&this.mapa.quadro(t,...this.ent.direcao()),!r)return;let l=this.ent.modo===`toque`&&/[GB]/.test(e.g.dons);this.bEspecial.hidden===l&&(this.bEspecial.hidden=!l);let u=`${e.g.postos.join()}/${this.ent.modo}`;if(u!==this.artesVistas){this.artesVistas=u;let t=this.ent.modo===`toque`;this.artes.innerHTML=t?``:e.g.postos.map((e,t)=>e?`<span>${r4(e)}${s8(this.ent.modo,t?`arte2`:`arte1`)}</span>`:``).join(``),this.bArtes.forEach((t,n)=>{let r=e.g.postos[n];t.hidden=!r,t.innerHTML=r?r4(r):``})}this.artes.classList.toggle(`pode`,e.g.brasa>=30);let d=ry[e.sala.ficha.regiao??`raso`].nome;this.regiao!==d&&!e.cena&&(this.regiao=d,this.anunciar(d));for(let t of this.dicas){let r=Math.abs(e.p.x-t.x)<400&&Math.abs(e.p.y-t.y)<420&&(!t.precisa||(t.precisa===`podao`?e.g.podao:e.podeQueimar()))&&!e.cena;if(t.el.style.opacity=r?`1`:`0`,r){let[e,r]=n(t.x,t.y),i=t.el.offsetWidth/2+10;t.el.style.transform=`translate(${Math.round(Math.max(i,Math.min(innerWidth-i,e)))}px,${Math.round(Math.max(70,r))}px) translate(-50%,-50%)`}}}},l8=1/60,u8=new sb(cb()),d8=u8.opcoes(),f8=e=>document.getElementById(e),p8=new m6(f8(`toque`)),m8=new _b(d8),h8;try{h8=new d6(f8(`tela`))}catch(e){throw document.body.insertAdjacentHTML(`beforeend`,`<p style="position:fixed;inset:auto 24px 24px">Este navegador não conseguiu iniciar os gráficos 3D (WebGL 2). Ative a aceleração de hardware ou tente outro navegador.</p>`),e}var g8=new _y(u8.carregar()??cy()),_8=`capa`,v8=0,y8=0,b8=g8.p.x,x8=g8.p.y,S8=new db,C8={passo:0,quadro:0,n:0,total:0},w8=()=>{h8.forcaTremor=d8.tremor,g8.pausaDeImpacto=d8.impacto,m8.volumes(d8)},T8=e=>{_8=e,p8.soltar(),p8.ativa=e===`jogo`,h8.menu=e===`capa`,tx.jogando(e===`jogo`),tx.abrir(e===`jogo`?``:e)},E8=e=>{g8=e,w8(),tx.novaPartida(),ix(),T8(`jogo`)},ex=()=>{u8.gravar(g8.g)||tx.avisar(`Não foi possível gravar neste navegador`),S8.enviar(g8.g)},tx=new c8(f8(`ui`),p8,d8,{novo:()=>{E8(new _y),ex()},continuar:()=>E8(new _y(u8.carregar()??cy())),retomar:()=>T8(`jogo`),menu:()=>{ex(),g8=new _y(u8.carregar()??cy()),w8(),ix(),T8(`capa`)},corpo:()=>rx(),jogo:()=>g8,mudou:()=>ix(),cantar:e=>m8.nome(e),mapa:()=>nx(),viajar:e=>{g8.viajar(e.k),ix(),T8(`jogo`)},opcoes:e=>{w8(),u8.gravarOpcoes(e)},toque:()=>{m8.acordar(),m8.toque()},temJogo:()=>u8.carregar()!==null});p8.aoPausar=()=>{_8===`jogo`&&T8(`pausa`)};var nx=(e=null)=>{g8.cena&&_8===`jogo`||(tx.mapa.abrir(g8,e),T8(`mapa`))},rx=()=>{g8.cena&&_8===`jogo`||(tx.corpo.esquecer(),T8(`corpo`))};p8.aoCorpo=()=>{_8===`jogo`&&rx()},p8.aoMapa=()=>{_8===`jogo`&&nx()};function ix(){let e=g8.eventos;if(e.length){g8.eventos=[],h8.eventos(e,g8),m8.eventos(e,g8),tx.eventos(e,g8);for(let t of e)(t.t===`sala`||t.t===`voltou`)&&(b8=g8.p.x,x8=g8.p.y),t.t===`gravar`&&ex(),t.t===`fala`&&(tx.conversar(t.quem),T8(`loja`)),t.t===`veio`&&t.aberto&&nx(g8.destinos().filter(e=>!e.id.startsWith(`${g8.sala.ficha.id}:`)).map(e=>({k:e,nome:ry[sy[e.id.split(`:`)[0]].regiao].nome})))}}function ax(){b8=g8.p.x,x8=g8.p.y,h8.guardar(g8),g8.passo(_8===`jogo`?p8.comando():e0),C8.total++,ix()}var ox=0;function sx(e){requestAnimationFrame(sx);let t=Math.min(.1,(e-v8)/1e3||0);v8=e,p8.lerControle();let n=performance.now(),r=_8!==`capa`&&_8!==`jogo`;if(!r)for(y8+=t;y8>=l8;)ax(),y8-=l8;let i=performance.now(),a=r?1:y8/l8;cx.pisou&&_8===`jogo`&&m8.passo(),h8.quadro(g8,b8+(g8.p.x-b8)*a,x8+(g8.p.y-x8)*a,r?0:t,a),tx.quadro(g8,t,(e,t)=>h8.naTela(e,t),_8===`jogo`),m8.quadro(g8),C8.n++,C8.passo+=i-n,C8.quadro+=performance.now()-i,(ox=t>.024&&t<.09?ox+1:Math.max(0,ox-2))>90&&h8.r.getPixelRatio()>.75&&(h8.reduzir(),ox=0)}var cx=h8.boneco;w8(),ix(),T8(`capa`);for(let e of[`pointerdown`,`keydown`])addEventListener(e,()=>m8.acordar());document.addEventListener(`visibilitychange`,()=>{m8.calar(document.hidden),document.hidden&&p8.aoPausar(),v8=performance.now()});{let e=u8.carregar();S8.buscar(e).then(t=>{t&&t!==e&&_8===`capa`&&(u8.gravar(t),g8=new _y(t),w8(),ix(),T8(`capa`))})}requestAnimationFrame(e=>{v8=e,sx(e)}),Object.assign(window,{rebrota:{get jogo(){return g8},get estado(){return _8},cena:h8,entrada:p8,som:m8,ui:tx,gravacao:u8,tempos:C8,salas:Object.keys(sy),comecar:(e={})=>E8(new _y({...cy(),...e})),ir:(e,t,n)=>{g8.entrar(e,(t+.5)*64,(n+1)*64,1),ix()}}});