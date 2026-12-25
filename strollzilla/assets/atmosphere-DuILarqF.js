(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Di="180",Hu=0,Cl=1,Gu=2,jo=1,bh=2,Pn=3,Nn=0,Pt=1,Ht=2,bt=0,$i=1,Rl=2,Dl=3,Pl=4,ts=5,gi=100,Vu=101,Wu=102,Xu=103,qu=104,Zo=200,$n=201,Yu=202,Qu=203,Gr=204,Ei=205,Ku=206,ju=207,Zu=208,Ju=209,$u=210,ef=211,tf=212,nf=213,sf=214,ja=0,Vr=1,Za=2,ns=3,Ja=4,$a=5,eo=6,to=7,_h=0,rf=1,af=2,Jn=0,of=1,lf=2,cf=3,Eh=4,hf=5,uf=6,ff=7,Il="attached",df="detached",Th=300,is=301,ss=302,no=303,io=304,Ws=306,Mi=1e3,jn=1001,so=1002,dt=1003,pf=1004,js=1005,Mt=1006,ia=1007,Ln=1008,wt=1009,Ch=1010,Rh=1011,Us=1012,Jo=1013,Ti=1014,Gt=1015,Pi=1016,$o=1017,el=1018,rs=1020,Dh=35902,Ph=35899,Ih=1021,Lh=1022,It=1023,Fs=1026,as=1027,cs=1028,tl=1029,Kr=1030,nl=1031,il=1033,Br=33776,Ur=33777,Fr=33778,Nr=33779,ro=35840,ao=35841,oo=35842,lo=35843,co=36196,ho=37492,uo=37496,fo=37808,po=37809,mo=37810,go=37811,vo=37812,xo=37813,wo=37814,yo=37815,Ao=37816,Mo=37817,So=37818,bo=37819,_o=37820,Eo=37821,To=36492,Co=36494,Ro=36495,Do=36283,Po=36284,Io=36285,Lo=36286,ln=3200,mf=3201,sl=0,gf=1,yn="",et="srgb",On="srgb-linear",Wr="linear",lt="srgb",Li=7680,Ll=519,vf=512,xf=513,wf=514,Bh=515,yf=516,Af=517,Mf=518,Sf=519,Bo=35044,a1=35048,Bl="300 es",Mn=2e3,Xr=2001;class kn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ul=1234567;const Rs=Math.PI/180,Ns=180/Math.PI;function mn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function rl(n,e){return(n%e+e)%e}function bf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function _f(n,e,t){return n!==e?(t-n)/(e-n):0}function Ds(n,e,t){return(1-t)*n+t*e}function Ef(n,e,t,i){return Ds(n,e,1-Math.exp(-t*i))}function Tf(n,e=1){return e-Math.abs(rl(n,e*2)-e)}function Cf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Rf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Df(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Pf(n,e){return n+Math.random()*(e-n)}function If(n){return n*(.5-Math.random())}function Lf(n){n!==void 0&&(Ul=n);let e=Ul+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bf(n){return n*Rs}function Uf(n){return n*Ns}function Ff(n){return(n&n-1)===0&&n!==0}function Nf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Of(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function kf(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function rt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Uh={DEG2RAD:Rs,RAD2DEG:Ns,generateUUID:mn,clamp:Ke,euclideanModulo:rl,mapLinear:bf,inverseLerp:_f,lerp:Ds,damp:Ef,pingpong:Tf,smoothstep:Cf,smootherstep:Rf,randInt:Df,randFloat:Pf,randFloatSpread:If,seededRandom:Lf,degToRad:Bf,radToDeg:Uf,isPowerOfTwo:Ff,ceilPowerOfTwo:Nf,floorPowerOfTwo:Of,setQuaternionFromProperEuler:kf,normalize:rt,denormalize:dn};class K{constructor(e=0,t=0){K.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*v,A=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const T=Math.sqrt(y),b=Math.atan2(T,p*A);m=Math.sin(m*b)/T,o=Math.sin(o*b)/T}const x=o*A;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,i=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sa.copy(this).projectOnVector(e),this.sub(sa)}reflect(e){return this.sub(sa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sa=new D,Fl=new Xs;class Qe{constructor(e,t,i,s,r,a,o,l,c){Qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],A=s[1],y=s[4],x=s[7],T=s[2],b=s[5],R=s[8];return r[0]=a*v+o*A+l*T,r[3]=a*m+o*y+l*b,r[6]=a*p+o*x+l*R,r[1]=c*v+h*A+u*T,r[4]=c*m+h*y+u*b,r[7]=c*p+h*x+u*R,r[2]=d*v+f*A+g*T,r[5]=d*m+f*y+g*b,r[8]=d*p+f*x+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ra.makeScale(e,t)),this}rotate(e){return this.premultiply(ra.makeRotation(-e)),this}translate(e,t){return this.premultiply(ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ra=new Qe;function Fh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Os(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zf(){const n=Os("canvas");return n.style.display="block",n}const Nl={};function ks(n){n in Nl||(Nl[n]=!0,console.warn(n))}function Hf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Ol=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kl=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gf(){const n={enabled:!0,workingColorSpace:On,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yn?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[On]:{primaries:e,whitePoint:i,transfer:Wr,toXYZ:Ol,fromXYZ:kl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:et},outputColorSpaceConfig:{drawingBufferColorSpace:et}},[et]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:Ol,fromXYZ:kl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:et}}}),n}const nt=Gf();function Un(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Bi;class Vf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bi===void 0&&(Bi=Os("canvas")),Bi.width=e.width,Bi.height=e.height;const s=Bi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Bi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Os("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Un(t[i]/255)*255):t[i]=Un(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wf=0;class al{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(aa(s[a].image)):r.push(aa(s[a]))}else r=aa(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function aa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xf=0;const oa=new D;class _t extends kn{constructor(e=_t.DEFAULT_IMAGE,t=_t.DEFAULT_MAPPING,i=jn,s=jn,r=Mt,a=Ln,o=It,l=wt,c=_t.DEFAULT_ANISOTROPY,h=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=mn(),this.name="",this.source=new al(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oa).x}get height(){return this.source.getSize(oa).y}get depth(){return this.source.getSize(oa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mi:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case so:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mi:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case so:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_t.DEFAULT_IMAGE=null;_t.DEFAULT_MAPPING=Th;_t.DEFAULT_ANISOTROPY=1;class Ie{constructor(e=0,t=0,i=0,s=1){Ie.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,x=(f+1)/2,T=(p+1)/2,b=(h+d)/4,R=(u+v)/4,P=(g+m)/4;return y>x&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=b/i,r=R/i):x>T?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=b/s,r=P/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=R/r,s=P/r),this.set(i,s,r,t),this}let A=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(u-v)/A,this.z=(d-h)/A,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qf extends kn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ie(0,0,e,t),this.scissorTest=!1,this.viewport=new Ie(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new _t(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new al(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ct extends qf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Nh extends _t{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dt,this.minFilter=dt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Oh extends _t{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dt,this.minFilter=dt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ti{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zs.copy(i.boundingBox)),Zs.applyMatrix4(e.matrixWorld),this.union(Zs)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ps),Js.subVectors(this.max,ps),Ui.subVectors(e.a,ps),Fi.subVectors(e.b,ps),Ni.subVectors(e.c,ps),Hn.subVectors(Fi,Ui),Gn.subVectors(Ni,Fi),ri.subVectors(Ui,Ni);let t=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-ri.z,ri.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,ri.z,0,-ri.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-ri.y,ri.x,0];return!la(t,Ui,Fi,Ni,Js)||(t=[1,0,0,0,1,0,0,0,1],!la(t,Ui,Fi,Ni,Js))?!1:($s.crossVectors(Hn,Gn),t=[$s.x,$s.y,$s.z],la(t,Ui,Fi,Ni,Js))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const En=[new D,new D,new D,new D,new D,new D,new D,new D],cn=new D,Zs=new ti,Ui=new D,Fi=new D,Ni=new D,Hn=new D,Gn=new D,ri=new D,ps=new D,Js=new D,$s=new D,ai=new D;function la(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ai.fromArray(n,r);const o=s.x*Math.abs(ai.x)+s.y*Math.abs(ai.y)+s.z*Math.abs(ai.z),l=e.dot(ai),c=t.dot(ai),h=i.dot(ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Yf=new ti,ms=new D,ca=new D;class zn{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Yf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ms.subVectors(e,this.center);const t=ms.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ms,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ca.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ms.copy(e.center).add(ca)),this.expandByPoint(ms.copy(e.center).sub(ca))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Tn=new D,ha=new D,er=new D,Vn=new D,ua=new D,tr=new D,fa=new D;class jr{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ha.copy(e).add(t).multiplyScalar(.5),er.copy(t).sub(e).normalize(),Vn.copy(this.origin).sub(ha);const r=e.distanceTo(t)*.5,a=-this.direction.dot(er),o=Vn.dot(this.direction),l=-Vn.dot(er),c=Vn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ha).addScaledVector(er,d),f}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);const i=Tn.dot(this.direction),s=Tn.dot(Tn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,i,s,r){ua.subVectors(t,e),tr.subVectors(i,e),fa.crossVectors(ua,tr);let a=this.direction.dot(fa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vn.subVectors(this.origin,e);const l=o*this.direction.dot(tr.crossVectors(Vn,tr));if(l<0)return null;const c=o*this.direction.dot(ua.cross(Vn));if(c<0||l+c>a)return null;const h=-o*Vn.dot(fa);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ve{constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,g,v,m){Ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,g,v,m)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ve().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Oi.setFromMatrixColumn(e,0).length(),r=1/Oi.setFromMatrixColumn(e,1).length(),a=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qf,e,Kf)}lookAt(e,t,i){const s=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),Wn.crossVectors(i,Zt),Wn.lengthSq()===0&&(Math.abs(i.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),Wn.crossVectors(i,Zt)),Wn.normalize(),nr.crossVectors(Zt,Wn),s[0]=Wn.x,s[4]=nr.x,s[8]=Zt.x,s[1]=Wn.y,s[5]=nr.y,s[9]=Zt.y,s[2]=Wn.z,s[6]=nr.z,s[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],A=i[3],y=i[7],x=i[11],T=i[15],b=s[0],R=s[4],P=s[8],S=s[12],w=s[1],C=s[5],L=s[9],U=s[13],G=s[2],z=s[6],H=s[10],$=s[14],k=s[3],Q=s[7],re=s[11],fe=s[15];return r[0]=a*b+o*w+l*G+c*k,r[4]=a*R+o*C+l*z+c*Q,r[8]=a*P+o*L+l*H+c*re,r[12]=a*S+o*U+l*$+c*fe,r[1]=h*b+u*w+d*G+f*k,r[5]=h*R+u*C+d*z+f*Q,r[9]=h*P+u*L+d*H+f*re,r[13]=h*S+u*U+d*$+f*fe,r[2]=g*b+v*w+m*G+p*k,r[6]=g*R+v*C+m*z+p*Q,r[10]=g*P+v*L+m*H+p*re,r[14]=g*S+v*U+m*$+p*fe,r[3]=A*b+y*w+x*G+T*k,r[7]=A*R+y*C+x*z+T*Q,r[11]=A*P+y*L+x*H+T*re,r[15]=A*S+y*U+x*$+T*fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+v*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-t*l*u+t*o*d+s*a*u-i*a*d+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],A=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,y=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,x=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,T=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,b=t*A+i*y+s*x+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/b;return e[0]=A*R,e[1]=(v*d*r-u*m*r-v*s*f+i*m*f+u*s*p-i*d*p)*R,e[2]=(o*m*r-v*l*r+v*s*c-i*m*c-o*s*p+i*l*p)*R,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*R,e[4]=y*R,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*R,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*R,e[8]=x*R,e[9]=(g*u*r-h*v*r-g*i*f+t*v*f+h*i*p-t*u*p)*R,e[10]=(a*v*r-g*o*r+g*i*c-t*v*c-a*i*p+t*o*p)*R,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*f-t*o*f)*R,e[12]=T*R,e[13]=(h*v*s-g*u*s+g*i*d-t*v*d-h*i*m+t*u*m)*R,e[14]=(g*o*s-a*v*s-g*i*l+t*v*l+a*i*m-t*o*m)*R,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*d+t*o*d)*R,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,A=l*c,y=l*h,x=l*u,T=i.x,b=i.y,R=i.z;return s[0]=(1-(v+p))*T,s[1]=(f+x)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(f-x)*b,s[5]=(1-(d+p))*b,s[6]=(m+A)*b,s[7]=0,s[8]=(g+y)*R,s[9]=(m-A)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Oi.set(s[0],s[1],s[2]).length();const a=Oi.set(s[4],s[5],s[6]).length(),o=Oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],hn.copy(this);const c=1/r,h=1/a,u=1/o;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,t.setFromRotationMatrix(hn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Mn,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Mn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Xr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Mn,l=!1){const c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s);let g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Mn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Xr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Oi=new D,hn=new Ve,Qf=new D(0,0,0),Kf=new D(1,1,1),Wn=new D,nr=new D,Zt=new D,zl=new Ve,Hl=new Xs;class Sn{constructor(e=0,t=0,i=0,s=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class kh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jf=0;const Gl=new D,ki=new Xs,Cn=new Ve,ir=new D,gs=new D,Zf=new D,Jf=new Xs,Vl=new D(1,0,0),Wl=new D(0,1,0),Xl=new D(0,0,1),ql={type:"added"},$f={type:"removed"},zi={type:"childadded",child:null},da={type:"childremoved",child:null};class Rt extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new D,t=new Sn,i=new Xs,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Qe}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(Vl,e)}rotateY(e){return this.rotateOnAxis(Wl,e)}rotateZ(e){return this.rotateOnAxis(Xl,e)}translateOnAxis(e,t){return Gl.copy(e).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vl,e)}translateY(e){return this.translateOnAxis(Wl,e)}translateZ(e){return this.translateOnAxis(Xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ir.copy(e):ir.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(gs,ir,this.up):Cn.lookAt(ir,gs,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(Cn),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ql),zi.child=e,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($f),da.child=e,this.dispatchEvent(da),da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ql),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,Zf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,Jf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Rt.DEFAULT_UP=new D(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new D,Rn=new D,pa=new D,Dn=new D,Hi=new D,Gi=new D,Yl=new D,ma=new D,ga=new D,va=new D,xa=new Ie,wa=new Ie,ya=new Ie;class pn{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),un.subVectors(e,t),s.cross(un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){un.subVectors(s,t),Rn.subVectors(i,t),pa.subVectors(e,t);const a=un.dot(un),o=un.dot(Rn),l=un.dot(pa),c=Rn.dot(Rn),h=Rn.dot(pa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return xa.setScalar(0),wa.setScalar(0),ya.setScalar(0),xa.fromBufferAttribute(e,t),wa.fromBufferAttribute(e,i),ya.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xa,r.x),a.addScaledVector(wa,r.y),a.addScaledVector(ya,r.z),a}static isFrontFacing(e,t,i,s){return un.subVectors(i,t),Rn.subVectors(e,t),un.cross(Rn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),un.cross(Rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return pn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Hi.subVectors(s,i),Gi.subVectors(r,i),ma.subVectors(e,i);const l=Hi.dot(ma),c=Gi.dot(ma);if(l<=0&&c<=0)return t.copy(i);ga.subVectors(e,s);const h=Hi.dot(ga),u=Gi.dot(ga);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Hi,a);va.subVectors(e,r);const f=Hi.dot(va),g=Gi.dot(va);if(g>=0&&f<=g)return t.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Gi,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Yl.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Yl,o);const p=1/(m+v+d);return a=v*p,o=d*p,t.copy(i).addScaledVector(Hi,a).addScaledVector(Gi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},sr={h:0,s:0,l:0};function Aa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class De{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=rl(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Aa(a,r,e+1/3),this.g=Aa(a,r,e),this.b=Aa(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=et){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=et){const i=zh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=et){return nt.workingToColorSpace(kt.copy(this),e),Math.round(Ke(kt.r*255,0,255))*65536+Math.round(Ke(kt.g*255,0,255))*256+Math.round(Ke(kt.b*255,0,255))}getHexString(e=et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(kt.copy(this),t);const i=kt.r,s=kt.g,r=kt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=et){nt.workingToColorSpace(kt.copy(this),e);const t=kt.r,i=kt.g,s=kt.b;return e!==et?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(sr);const i=Ds(Xn.h,sr.h,t),s=Ds(Xn.s,sr.s,t),r=Ds(Xn.l,sr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kt=new De;De.NAMES=zh;let ed=0;class gn extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=$i,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gr,this.blendDst=Ei,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(i.blending=this.blending),this.side!==Nn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Gr&&(i.blendSrc=this.blendSrc),this.blendDst!==Ei&&(i.blendDst=this.blendDst),this.blendEquation!==gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ll&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ol extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new D,rr=new K;let td=0;class Ft{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:td++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Bo,this.updateRanges=[],this.gpuType=Gt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix3(e),this.setXY(t,rr.x,rr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=dn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bo&&(e.usage=this.usage),e}}class Hh extends Ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Gh extends Ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Xe extends Ft{constructor(e,t,i){super(new Float32Array(e),t,i)}}let nd=0;const rn=new Ve,Ma=new Rt,Vi=new D,Jt=new ti,vs=new ti,Ut=new D;class yt extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fh(e)?Gh:Hh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,i){return rn.makeTranslation(e,t,i),this.applyMatrix4(rn),this}scale(e,t,i){return rn.makeScale(e,t,i),this.applyMatrix4(rn),this}lookAt(e){return Ma.lookAt(e),Ma.updateMatrix(),this.applyMatrix4(Ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(Jt.min,vs.min),Jt.expandByPoint(Ut),Ut.addVectors(Jt.max,vs.max),Jt.expandByPoint(Ut)):(Jt.expandByPoint(vs.min),Jt.expandByPoint(vs.max))}Jt.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ut.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ut));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ut.fromBufferAttribute(o,c),l&&(Vi.fromBufferAttribute(e,c),Ut.add(Vi)),s=Math.max(s,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new D,l[P]=new D;const c=new D,h=new D,u=new D,d=new K,f=new K,g=new K,v=new D,m=new D;function p(P,S,w){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,w),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,w),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),o[P].add(v),o[S].add(v),o[w].add(v),l[P].add(m),l[S].add(m),l[w].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let P=0,S=A.length;P<S;++P){const w=A[P],C=w.start,L=w.count;for(let U=C,G=C+L;U<G;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const y=new D,x=new D,T=new D,b=new D;function R(P){T.fromBufferAttribute(s,P),b.copy(T);const S=o[P];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(b,S);const C=x.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,C)}for(let P=0,S=A.length;P<S;++P){const w=A[P],C=w.start,L=w.count;for(let U=C,G=C+L;U<G;U+=3)R(e.getX(U+0)),R(e.getX(U+1)),R(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ft(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new yt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ql=new Ve,oi=new jr,ar=new zn,Kl=new D,or=new D,lr=new D,cr=new D,Sa=new D,hr=new D,jl=new D,ur=new D;class Ct extends Rt{constructor(e=new yt,t=new ol){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){hr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Sa.fromBufferAttribute(u,e),a?hr.addScaledVector(Sa,h):hr.addScaledVector(Sa.sub(t),h))}t.add(hr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ar.copy(i.boundingSphere),ar.applyMatrix4(r),oi.copy(e.ray).recast(e.near),!(ar.containsPoint(oi.origin)===!1&&(oi.intersectSphere(ar,Kl)===null||oi.origin.distanceToSquared(Kl)>(e.far-e.near)**2))&&(Ql.copy(r).invert(),oi.copy(e.ray).applyMatrix4(Ql),!(i.boundingBox!==null&&oi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,oi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],A=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=A,T=y;x<T;x+=3){const b=o.getX(x),R=o.getX(x+1),P=o.getX(x+2);s=fr(this,p,e,i,c,h,u,b,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const A=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=fr(this,a,e,i,c,h,u,A,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],A=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=A,T=y;x<T;x+=3){const b=x,R=x+1,P=x+2;s=fr(this,p,e,i,c,h,u,b,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const A=m,y=m+1,x=m+2;s=fr(this,a,e,i,c,h,u,A,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function id(n,e,t,i,s,r,a,o){let l;if(e.side===Pt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Nn,o),l===null)return null;ur.copy(o),ur.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ur);return c<t.near||c>t.far?null:{distance:c,point:ur.clone(),object:n}}function fr(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,or),n.getVertexPosition(l,lr),n.getVertexPosition(c,cr);const h=id(n,e,t,i,or,lr,cr,jl);if(h){const u=new D;pn.getBarycoord(jl,or,lr,cr,u),s&&(h.uv=pn.getInterpolatedAttribute(s,o,l,c,u,new K)),r&&(h.uv1=pn.getInterpolatedAttribute(r,o,l,c,u,new K)),a&&(h.normal=pn.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new D,materialIndex:0};pn.getNormal(or,lr,cr,d.normal),h.face=d,h.barycoord=u}return h}class hs extends yt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function g(v,m,p,A,y,x,T,b,R,P,S){const w=x/R,C=T/P,L=x/2,U=T/2,G=b/2,z=R+1,H=P+1;let $=0,k=0;const Q=new D;for(let re=0;re<H;re++){const fe=re*C-U;for(let Le=0;Le<z;Le++){const ze=Le*w-L;Q[v]=ze*A,Q[m]=fe*y,Q[p]=G,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[p]=b>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Le/R),u.push(1-re/P),$+=1}}for(let re=0;re<P;re++)for(let fe=0;fe<R;fe++){const Le=d+fe+z*re,ze=d+fe+z*(re+1),$e=d+(fe+1)+z*(re+1),je=d+(fe+1)+z*re;l.push(Le,ze,je),l.push(ze,$e,je),k+=6}o.addGroup(f,k,S),f+=k,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function os(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Xt(n){const e={};for(let t=0;t<n.length;t++){const i=os(n[t]);for(const s in i)e[s]=i[s]}return e}function sd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const rd={clone:os,merge:Xt};var ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class at extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ad,this.fragmentShader=od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=sd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Wh extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new D,Zl=new K,Jl=new K;class Qt extends Wh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,t){return this.getViewBounds(e,Zl,Jl),t.subVectors(Jl,Zl)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Rs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Wi=-90,Xi=1;class ld extends Rt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qt(Wi,Xi,e,t);s.layers=this.layers,this.add(s);const r=new Qt(Wi,Xi,e,t);r.layers=this.layers,this.add(r);const a=new Qt(Wi,Xi,e,t);a.layers=this.layers,this.add(a);const o=new Qt(Wi,Xi,e,t);o.layers=this.layers,this.add(o);const l=new Qt(Wi,Xi,e,t);l.layers=this.layers,this.add(l);const c=new Qt(Wi,Xi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Mn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Xh extends _t{constructor(e=[],t=is,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cd extends ct{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Xh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hs(5,5,5),r=new at({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pt,blending:bt});r.uniforms.tEquirect.value=t;const a=new Ct(s,r),o=t.minFilter;return t.minFilter===Ln&&(t.minFilter=Mt),new ld(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class dr extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hd={type:"move"};class ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new dr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Ci extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class o1{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bo,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Wt=new D;class qh{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=dn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=dn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new qh(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const $l=new D,ec=new Ie,tc=new Ie,ud=new D,nc=new Ve,pr=new D,_a=new zn,ic=new Ve,Ea=new jr;class l1 extends Ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Il,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,pr),this.boundingBox.expandByPoint(pr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,pr),this.boundingSphere.expandByPoint(pr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(s),e.ray.intersectsSphere(_a)!==!1&&(ic.copy(s).invert(),Ea.copy(e.ray).applyMatrix4(ic),!(this.boundingBox!==null&&Ea.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ea)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ie,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Il?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===df?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;ec.fromBufferAttribute(s.attributes.skinIndex,e),tc.fromBufferAttribute(s.attributes.skinWeight,e),$l.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=tc.getComponent(r);if(a!==0){const o=ec.getComponent(r);nc.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(ud.copy($l).applyMatrix4(nc),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class fd extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ei extends _t{constructor(e=null,t=1,i=1,s,r,a,o,l,c=dt,h=dt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const sc=new Ve,dd=new Ve;class Yh{constructor(e=[],t=[]){this.uuid=mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new Ve;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:dd;sc.multiplyMatrices(o,t[r]),sc.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Yh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new ei(t,e,e,It,Gt);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const r=e.bones[i];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new fd),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=i[s];e.boneInverses.push(o.toArray())}return e}}class Si extends Ft{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qi=new Ve,rc=new Ve,mr=[],ac=new ti,pd=new Ve,xs=new Ct,ws=new zn;class c1 extends Ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,pd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qi),ac.copy(e.boundingBox).applyMatrix4(qi),this.boundingBox.union(ac)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qi),ws.copy(e.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(i),e.ray.intersectsSphere(ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qi),rc.multiplyMatrices(i,qi),xs.matrixWorld=rc,xs.raycast(e,mr);for(let a=0,o=mr.length;a<o;a++){const l=mr[a];l.instanceId=r,l.object=this,t.push(l)}mr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ei(new Float32Array(s*this.count),s,this.count,cs,Gt));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ta=new D,md=new D,gd=new Qe;class fi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ta.subVectors(i,t).cross(md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ta),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||gd.getNormalMatrix(e),s=this.coplanarPoint(Ta).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const li=new zn,vd=new K(.5,.5),gr=new D;class ll{constructor(e=new fi,t=new fi,i=new fi,s=new fi,r=new fi,a=new fi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],A=r[12],y=r[13],x=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,p-g,T-A).normalize(),s[1].setComponents(c+a,f+h,p+g,T+A).normalize(),s[2].setComponents(c+o,f+u,p+v,T+y).normalize(),s[3].setComponents(c-o,f-u,p-v,T-y).normalize(),i)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,f-d,p-m,T-x).normalize();else if(s[4].setComponents(c-l,f-d,p-m,T-x).normalize(),t===Mn)s[5].setComponents(c+l,f+d,p+m,T+x).normalize();else if(t===Xr)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(e){li.center.set(0,0,0);const t=vd.distanceTo(e.center);return li.radius=.7071067811865476+t,li.applyMatrix4(e.matrixWorld),this.intersectsSphere(li)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(gr.x=s.normal.x>0?e.max.x:e.min.x,gr.y=s.normal.y>0?e.max.y:e.min.y,gr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(gr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cl extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const qr=new D,Yr=new D,oc=new Ve,ys=new jr,vr=new zn,Ca=new D,lc=new D;class xd extends Rt{constructor(e=new yt,t=new cl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)qr.fromBufferAttribute(t,s-1),Yr.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=qr.distanceTo(Yr);e.setAttribute("lineDistance",new Xe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vr.copy(i.boundingSphere),vr.applyMatrix4(s),vr.radius+=r,e.ray.intersectsSphere(vr)===!1)return;oc.copy(s).invert(),ys.copy(e.ray).applyMatrix4(oc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){const p=h.getX(v),A=h.getX(v+1),y=xr(this,e,ys,l,p,A,v);y&&t.push(y)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=xr(this,e,ys,l,v,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){const p=xr(this,e,ys,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=xr(this,e,ys,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function xr(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(qr.fromBufferAttribute(o,s),Yr.fromBufferAttribute(o,r),t.distanceSqToSegment(qr,Yr,Ca,lc)>i)return;Ca.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ca);if(!(c<e.near||c>e.far))return{distance:c,point:lc.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const cc=new D,hc=new D;class Qh extends xd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)cc.fromBufferAttribute(t,s),hc.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+cc.distanceTo(hc);e.setAttribute("lineDistance",new Xe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class wd extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const uc=new Ve,Uo=new jr,wr=new zn,yr=new D;class h1 extends Rt{constructor(e=new yt,t=new wd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wr.copy(i.boundingSphere),wr.applyMatrix4(s),wr.radius+=r,e.ray.intersectsSphere(wr)===!1)return;uc.copy(s).invert(),Uo.copy(e.ray).applyMatrix4(uc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);yr.fromBufferAttribute(u,m),fc(yr,m,l,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)yr.fromBufferAttribute(u,g),fc(yr,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function fc(n,e,t,i,s,r,a){const o=Uo.distanceSqToPoint(n);if(o<t){const l=new D;Uo.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class u1 extends _t{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zr extends _t{constructor(e,t,i=Ti,s,r,a,o=dt,l=dt,c,h=Fs,u=1){if(h!==Fs&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new al(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Kh extends _t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class jh extends yt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=i*2+r,v=s+1,m=new D,p=new D;for(let A=0;A<=g;A++){let y=0,x=0,T=0,b=0;if(A<=i){const S=A/i,w=S*Math.PI/2;x=-h-e*Math.cos(w),T=e*Math.sin(w),b=-e*Math.cos(w),y=S*u}else if(A<=i+r){const S=(A-i)/r;x=-h+S*t,T=e,b=0,y=u+S*d}else{const S=(A-i-r)/i,w=S*Math.PI/2;x=h+e*Math.sin(w),T=e*Math.cos(w),b=e*Math.sin(w),y=u+d+S*u}const R=Math.max(0,Math.min(1,y/f));let P=0;A===0?P=.5/s:A===g&&(P=-.5/s);for(let S=0;S<=s;S++){const w=S/s,C=w*Math.PI*2,L=Math.sin(C),U=Math.cos(C);p.x=-T*U,p.y=x,p.z=T*L,o.push(p.x,p.y,p.z),m.set(-T*U,b,T*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(w+P,R)}if(A>0){const S=(A-1)*v;for(let w=0;w<s;w++){const C=S+w,L=S+w+1,U=A*v+w,G=A*v+w+1;a.push(C,L,U),a.push(L,G,U)}}}this.setIndex(a),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jh(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Zh extends yt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new D,h=new K;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(o,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class hl extends yt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=i/2;let p=0;A(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(f,2));function A(){const x=new D,T=new D;let b=0;const R=(t-e)/i;for(let P=0;P<=r;P++){const S=[],w=P/r,C=w*(t-e)+e;for(let L=0;L<=s;L++){const U=L/s,G=U*l+o,z=Math.sin(G),H=Math.cos(G);T.x=C*z,T.y=-w*i+m,T.z=C*H,u.push(T.x,T.y,T.z),x.set(z,R,H).normalize(),d.push(x.x,x.y,x.z),f.push(U,1-w),S.push(g++)}v.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){const w=v[S][P],C=v[S+1][P],L=v[S+1][P+1],U=v[S][P+1];(e>0||S!==0)&&(h.push(w,C,U),b+=3),(t>0||S!==r-1)&&(h.push(C,L,U),b+=3)}c.addGroup(p,b,0),p+=b}function y(x){const T=g,b=new K,R=new D;let P=0;const S=x===!0?e:t,w=x===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;const C=g;for(let L=0;L<=s;L++){const G=L/s*l+o,z=Math.cos(G),H=Math.sin(G);R.x=S*H,R.y=m*w,R.z=S*z,u.push(R.x,R.y,R.z),d.push(0,w,0),b.x=z*.5+.5,b.y=H*.5*w+.5,f.push(b.x,b.y),g++}for(let L=0;L<s;L++){const U=T+L,G=C+L;x===!0?h.push(G,G+1,U):h.push(G+1,G,U),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jh extends hl{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Jh(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jr extends yt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(A){const y=new D,x=new D,T=new D;for(let b=0;b<t.length;b+=3)f(t[b+0],y),f(t[b+1],x),f(t[b+2],T),l(y,x,T,A)}function l(A,y,x,T){const b=T+1,R=[];for(let P=0;P<=b;P++){R[P]=[];const S=A.clone().lerp(x,P/b),w=y.clone().lerp(x,P/b),C=b-P;for(let L=0;L<=C;L++)L===0&&P===b?R[P][L]=S:R[P][L]=S.clone().lerp(w,L/C)}for(let P=0;P<b;P++)for(let S=0;S<2*(b-P)-1;S++){const w=Math.floor(S/2);S%2===0?(d(R[P][w+1]),d(R[P+1][w]),d(R[P][w])):(d(R[P][w+1]),d(R[P+1][w+1]),d(R[P+1][w]))}}function c(A){const y=new D;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(A),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const A=new D;for(let y=0;y<r.length;y+=3){A.x=r[y+0],A.y=r[y+1],A.z=r[y+2];const x=m(A)/2/Math.PI+.5,T=p(A)/Math.PI+.5;a.push(x,1-T)}g(),u()}function u(){for(let A=0;A<a.length;A+=6){const y=a[A+0],x=a[A+2],T=a[A+4],b=Math.max(y,x,T),R=Math.min(y,x,T);b>.9&&R<.1&&(y<.2&&(a[A+0]+=1),x<.2&&(a[A+2]+=1),T<.2&&(a[A+4]+=1))}}function d(A){r.push(A.x,A.y,A.z)}function f(A,y){const x=A*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){const A=new D,y=new D,x=new D,T=new D,b=new K,R=new K,P=new K;for(let S=0,w=0;S<r.length;S+=9,w+=6){A.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),b.set(a[w+0],a[w+1]),R.set(a[w+2],a[w+3]),P.set(a[w+4],a[w+5]),T.copy(A).add(y).add(x).divideScalar(3);const C=m(T);v(b,w+0,A,C),v(R,w+2,y,C),v(P,w+4,x,C)}}function v(A,y,x,T){T<0&&A.x===1&&(a[y]=A.x-1),x.x===0&&x.z===0&&(a[y]=T/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function p(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jr(e.vertices,e.indices,e.radius,e.details)}}class bn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new K:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new D,s=[],r=[],a=[],o=new D,l=new Ve;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ke(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ke(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ul extends bn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new K){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class yd extends ul{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function fl(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Ar=new D,Ra=new fl,Da=new fl,Pa=new fl;class Ad extends bn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ar.subVectors(s[0],s[1]).add(s[0]),c=Ar);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ar.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ar),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ra.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Da.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),Pa.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Ra.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Da.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Pa.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Ra.calc(l),Da.calc(l),Pa.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function dc(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Md(n,e){const t=1-n;return t*t*e}function Sd(n,e){return 2*(1-n)*n*e}function bd(n,e){return n*n*e}function Ps(n,e,t,i){return Md(n,e)+Sd(n,t)+bd(n,i)}function _d(n,e){const t=1-n;return t*t*t*e}function Ed(n,e){const t=1-n;return 3*t*t*n*e}function Td(n,e){return 3*(1-n)*n*n*e}function Cd(n,e){return n*n*n*e}function Is(n,e,t,i,s){return _d(n,e)+Ed(n,t)+Td(n,i)+Cd(n,s)}class $h extends bn{constructor(e=new K,t=new K,i=new K,s=new K){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new K){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Is(e,s.x,r.x,a.x,o.x),Is(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Rd extends bn{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Is(e,s.x,r.x,a.x,o.x),Is(e,s.y,r.y,a.y,o.y),Is(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class eu extends bn{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new K){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dd extends bn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tu extends bn{constructor(e=new K,t=new K,i=new K){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new K){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ps(e,s.x,r.x,a.x),Ps(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pd extends bn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ps(e,s.x,r.x,a.x),Ps(e,s.y,r.y,a.y),Ps(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nu extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new K){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(dc(o,l.x,c.x,h.x,u.x),dc(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new K().fromArray(s))}return this}}var Fo=Object.freeze({__proto__:null,ArcCurve:yd,CatmullRomCurve3:Ad,CubicBezierCurve:$h,CubicBezierCurve3:Rd,EllipseCurve:ul,LineCurve:eu,LineCurve3:Dd,QuadraticBezierCurve:tu,QuadraticBezierCurve3:Pd,SplineCurve:nu});class Id extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fo[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Fo[s.type]().fromJSON(s))}return this}}class pc extends Id{constructor(e){super(),this.type="Path",this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new eu(this.currentPoint.clone(),new K(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new tu(this.currentPoint.clone(),new K(e,t),new K(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new $h(this.currentPoint.clone(),new K(e,t),new K(i,s),new K(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new nu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){const c=new ul(e,t,i,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ld extends pc{constructor(e){super(e),this.uuid=mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new pc().fromJSON(s))}return this}}function Bd(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=iu(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=kd(n,e,r,t)),n.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){const f=n[d],g=n[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return zs(r,a,t,o,l,c,0),a}function iu(n,e,t,i,s){let r;if(s===jd(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=mc(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=mc(a/i|0,n[a],n[a+1],r);return r&&ls(r,r.next)&&(Gs(r),r=r.next),r}function Ri(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ls(t,t.next)||xt(t.prev,t,t.next)===0)){if(Gs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function zs(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Wd(n,i,s,r);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?Fd(n,i,s,r):Ud(n)){e.push(l.i,n.i,c.i),Gs(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Nd(Ri(n),e),zs(n,e,t,i,s,r,2)):a===2&&Od(n,e,t,i,s,r):zs(Ri(n),e,t,i,s,r,1);break}}}function Ud(n){const e=n.prev,t=n,i=n.next;if(xt(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c);let g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Es(s,o,r,l,a,c,g.x,g.y)&&xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fd(n,e,t,i){const s=n.prev,r=n,a=n.next;if(xt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),v=Math.max(o,l,c),m=Math.max(h,u,d),p=No(f,g,e,t,i),A=No(v,m,e,t,i);let y=n.prevZ,x=n.nextZ;for(;y&&y.z>=p&&x&&x.z<=A;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Es(o,h,l,u,c,d,y.x,y.y)&&xt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Es(o,h,l,u,c,d,x.x,x.y)&&xt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Es(o,h,l,u,c,d,y.x,y.y)&&xt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=A;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Es(o,h,l,u,c,d,x.x,x.y)&&xt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Nd(n,e){let t=n;do{const i=t.prev,s=t.next.next;!ls(i,s)&&ru(i,t,t.next,s)&&Hs(i,s)&&Hs(s,i)&&(e.push(i.i,t.i,s.i),Gs(t),Gs(t.next),t=n=s),t=t.next}while(t!==n);return Ri(t)}function Od(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Yd(a,o)){let l=au(a,o);a=Ri(a,a.next),l=Ri(l,l.next),zs(a,e,t,i,s,r,0),zs(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function kd(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=iu(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(qd(c))}s.sort(zd);for(let r=0;r<s.length;r++)t=Hd(s[r],t);return t}function zd(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Hd(n,e){const t=Gd(n,e);if(!t)return e;const i=au(t,n);return Ri(i,i.next),Ri(t,t.next)}function Gd(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(ls(n,t))return t;do{if(ls(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&su(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){const u=Math.abs(s-t.y)/(i-t.x);Hs(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Vd(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Vd(n,e){return xt(n.prev,n,e.prev)<0&&xt(e.next,n,n.next)<0}function Wd(n,e,t,i){let s=n;do s.z===0&&(s.z=No(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Xd(s)}function Xd(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function No(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function qd(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function su(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Es(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&su(n,e,t,i,s,r,a,o)}function Yd(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Qd(n,e)&&(Hs(n,e)&&Hs(e,n)&&Kd(n,e)&&(xt(n.prev,n,e.prev)||xt(n,e.prev,e))||ls(n,e)&&xt(n.prev,n,n.next)>0&&xt(e.prev,e,e.next)>0)}function xt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ls(n,e){return n.x===e.x&&n.y===e.y}function ru(n,e,t,i){const s=Sr(xt(n,e,t)),r=Sr(xt(n,e,i)),a=Sr(xt(t,i,n)),o=Sr(xt(t,i,e));return!!(s!==r&&a!==o||s===0&&Mr(n,t,e)||r===0&&Mr(n,i,e)||a===0&&Mr(t,n,i)||o===0&&Mr(t,e,i))}function Mr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Sr(n){return n>0?1:n<0?-1:0}function Qd(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ru(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Hs(n,e){return xt(n.prev,n,n.next)<0?xt(n,e,n.next)>=0&&xt(n,n.prev,e)>=0:xt(n,e,n.prev)<0||xt(n,n.next,e)<0}function Kd(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function au(n,e){const t=Oo(n.i,n.x,n.y),i=Oo(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function mc(n,e,t,i){const s=Oo(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Gs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Oo(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jd(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Zd{static triangulate(e,t,i=2){return Bd(e,t,i)}}class Zi{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return Zi.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];gc(e),vc(i,e);let a=e.length;t.forEach(gc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,vc(i,t[l]);const o=Zd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function gc(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function vc(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class ou extends yt{constructor(e=new Ld([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:Jd;let y,x=!1,T,b,R,P;p&&(y=p.getSpacedPoints(h),x=!0,d=!1,T=p.computeFrenetFrames(h,!1),b=new D,R=new D,P=new D),d||(m=0,f=0,g=0,v=0);const S=o.extractPoints(c);let w=S.shape;const C=S.holes;if(!Zi.isClockWise(w)){w=w.reverse();for(let ie=0,ee=C.length;ie<ee;ie++){const J=C[ie];Zi.isClockWise(J)&&(C[ie]=J.reverse())}}function U(ie){const J=10000000000000001e-36;let Z=ie[0];for(let de=1;de<=ie.length;de++){const ae=de%ie.length,pe=ie[ae],He=pe.x-Z.x,ke=pe.y-Z.y,E=He*He+ke*ke,M=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(Z.x),Math.abs(Z.y)),O=J*M*M;if(E<=O){ie.splice(ae,1),de--;continue}Z=pe}}U(w),C.forEach(U);const G=C.length,z=w;for(let ie=0;ie<G;ie++){const ee=C[ie];w=w.concat(ee)}function H(ie,ee,J){return ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(ee,J)}const $=w.length;function k(ie,ee,J){let Z,de,ae;const pe=ie.x-ee.x,He=ie.y-ee.y,ke=J.x-ie.x,E=J.y-ie.y,M=pe*pe+He*He,O=pe*E-He*ke;if(Math.abs(O)>Number.EPSILON){const X=Math.sqrt(M),ne=Math.sqrt(ke*ke+E*E),Y=ee.x-He/X,Ce=ee.y+pe/X,ue=J.x-E/ne,_e=J.y+ke/ne,Ee=((ue-Y)*E-(_e-Ce)*ke)/(pe*E-He*ke);Z=Y+pe*Ee-ie.x,de=Ce+He*Ee-ie.y;const oe=Z*Z+de*de;if(oe<=2)return new K(Z,de);ae=Math.sqrt(oe/2)}else{let X=!1;pe>Number.EPSILON?ke>Number.EPSILON&&(X=!0):pe<-Number.EPSILON?ke<-Number.EPSILON&&(X=!0):Math.sign(He)===Math.sign(E)&&(X=!0),X?(Z=-He,de=pe,ae=Math.sqrt(M)):(Z=pe,de=He,ae=Math.sqrt(M/2))}return new K(Z/ae,de/ae)}const Q=[];for(let ie=0,ee=z.length,J=ee-1,Z=ie+1;ie<ee;ie++,J++,Z++)J===ee&&(J=0),Z===ee&&(Z=0),Q[ie]=k(z[ie],z[J],z[Z]);const re=[];let fe,Le=Q.concat();for(let ie=0,ee=G;ie<ee;ie++){const J=C[ie];fe=[];for(let Z=0,de=J.length,ae=de-1,pe=Z+1;Z<de;Z++,ae++,pe++)ae===de&&(ae=0),pe===de&&(pe=0),fe[Z]=k(J[Z],J[ae],J[pe]);re.push(fe),Le=Le.concat(fe)}let ze;if(m===0)ze=Zi.triangulateShape(z,C);else{const ie=[],ee=[];for(let J=0;J<m;J++){const Z=J/m,de=f*Math.cos(Z*Math.PI/2),ae=g*Math.sin(Z*Math.PI/2)+v;for(let pe=0,He=z.length;pe<He;pe++){const ke=H(z[pe],Q[pe],ae);Pe(ke.x,ke.y,-de),Z===0&&ie.push(ke)}for(let pe=0,He=G;pe<He;pe++){const ke=C[pe];fe=re[pe];const E=[];for(let M=0,O=ke.length;M<O;M++){const X=H(ke[M],fe[M],ae);Pe(X.x,X.y,-de),Z===0&&E.push(X)}Z===0&&ee.push(E)}}ze=Zi.triangulateShape(ie,ee)}const $e=ze.length,je=g+v;for(let ie=0;ie<$;ie++){const ee=d?H(w[ie],Le[ie],je):w[ie];x?(R.copy(T.normals[0]).multiplyScalar(ee.x),b.copy(T.binormals[0]).multiplyScalar(ee.y),P.copy(y[0]).add(R).add(b),Pe(P.x,P.y,P.z)):Pe(ee.x,ee.y,0)}for(let ie=1;ie<=h;ie++)for(let ee=0;ee<$;ee++){const J=d?H(w[ee],Le[ee],je):w[ee];x?(R.copy(T.normals[ie]).multiplyScalar(J.x),b.copy(T.binormals[ie]).multiplyScalar(J.y),P.copy(y[ie]).add(R).add(b),Pe(P.x,P.y,P.z)):Pe(J.x,J.y,u/h*ie)}for(let ie=m-1;ie>=0;ie--){const ee=ie/m,J=f*Math.cos(ee*Math.PI/2),Z=g*Math.sin(ee*Math.PI/2)+v;for(let de=0,ae=z.length;de<ae;de++){const pe=H(z[de],Q[de],Z);Pe(pe.x,pe.y,u+J)}for(let de=0,ae=C.length;de<ae;de++){const pe=C[de];fe=re[de];for(let He=0,ke=pe.length;He<ke;He++){const E=H(pe[He],fe[He],Z);x?Pe(E.x,E.y+y[h-1].y,y[h-1].x+J):Pe(E.x,E.y,u+J)}}}j(),se();function j(){const ie=s.length/3;if(d){let ee=0,J=$*ee;for(let Z=0;Z<$e;Z++){const de=ze[Z];be(de[2]+J,de[1]+J,de[0]+J)}ee=h+m*2,J=$*ee;for(let Z=0;Z<$e;Z++){const de=ze[Z];be(de[0]+J,de[1]+J,de[2]+J)}}else{for(let ee=0;ee<$e;ee++){const J=ze[ee];be(J[2],J[1],J[0])}for(let ee=0;ee<$e;ee++){const J=ze[ee];be(J[0]+$*h,J[1]+$*h,J[2]+$*h)}}i.addGroup(ie,s.length/3-ie,0)}function se(){const ie=s.length/3;let ee=0;Ae(z,ee),ee+=z.length;for(let J=0,Z=C.length;J<Z;J++){const de=C[J];Ae(de,ee),ee+=de.length}i.addGroup(ie,s.length/3-ie,1)}function Ae(ie,ee){let J=ie.length;for(;--J>=0;){const Z=J;let de=J-1;de<0&&(de=ie.length-1);for(let ae=0,pe=h+m*2;ae<pe;ae++){const He=$*ae,ke=$*(ae+1),E=ee+Z+He,M=ee+de+He,O=ee+de+ke,X=ee+Z+ke;Ze(E,M,O,X)}}}function Pe(ie,ee,J){l.push(ie),l.push(ee),l.push(J)}function be(ie,ee,J){ut(ie),ut(ee),ut(J);const Z=s.length/3,de=A.generateTopUV(i,s,Z-3,Z-2,Z-1);I(de[0]),I(de[1]),I(de[2])}function Ze(ie,ee,J,Z){ut(ie),ut(ee),ut(Z),ut(ee),ut(J),ut(Z);const de=s.length/3,ae=A.generateSideWallUV(i,s,de-6,de-3,de-2,de-1);I(ae[0]),I(ae[1]),I(ae[3]),I(ae[1]),I(ae[2]),I(ae[3])}function ut(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function I(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return $d(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Fo[s.type]().fromJSON(s)),new ou(i,e.options)}}const Jd={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new K(r,a),new K(o,l),new K(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new K(a,1-l),new K(c,1-u),new K(d,1-g),new K(v,1-p)]:[new K(o,1-l),new K(h,1-u),new K(f,1-g),new K(m,1-p)]}};function $d(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class lu extends Jr{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new lu(e.radius,e.detail)}}class cu extends yt{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ke(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new D,d=new K,f=new D,g=new D,v=new D;let m=0,p=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:m=e[A+1].x-e[A].x,p=e[A+1].y-e[A].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[A+1].x-e[A].x,p=e[A+1].y-e[A].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let A=0;A<=t;A++){const y=i+A*h*s,x=Math.sin(y),T=Math.cos(y);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*x,u.y=e[b].y,u.z=e[b].x*T,a.push(u.x,u.y,u.z),d.x=A/t,d.y=b/(e.length-1),o.push(d.x,d.y);const R=l[3*b+0]*x,P=l[3*b+1],S=l[3*b+0]*T;c.push(R,P,S)}}for(let A=0;A<t;A++)for(let y=0;y<e.length-1;y++){const x=y+A*e.length,T=x,b=x+e.length,R=x+e.length+1,P=x+1;r.push(T,b,P),r.push(R,P,b)}this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("uv",new Xe(o,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cu(e.points,e.segments,e.phiStart,e.phiLength)}}class us extends yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const A=p*d-a;for(let y=0;y<c;y++){const x=y*u-r;g.push(x,-A,0),v.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<o;A++){const y=A+c*p,x=A+c*(p+1),T=A+1+c*(p+1),b=A+1+c*p;f.push(y,x,b),f.push(x,T,b)}this.setIndex(f),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new us(e.width,e.height,e.widthSegments,e.heightSegments)}}class hu extends yt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/s,f=new D,g=new K;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){const m=v*(i+1);for(let p=0;p<i;p++){const A=p+m,y=A,x=A+i+1,T=A+i+2,b=A+1;o.push(y,x,b),o.push(x,T,b)}}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class dl extends yt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new D,d=new D,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const A=[],y=p/i;let x=0;p===0&&a===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){const b=T/t;u.x=-e*Math.cos(s+b*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+b*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(b+x,1-y),A.push(c++)}h.push(A)}for(let p=0;p<i;p++)for(let A=0;A<t;A++){const y=h[p][A+1],x=h[p][A],T=h[p+1][A],b=h[p+1][A+1];(p!==0||a>0)&&f.push(y,x,b),(p!==i-1||l<Math.PI)&&f.push(x,T,b)}this.setIndex(f),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class uu extends Jr{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new uu(e.radius,e.detail)}}class fu extends yt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,A=(s+1)*f+g;a.push(v,m,A),a.push(m,p,A)}this.setIndex(a),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ep extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tp extends gn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class np extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ln,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ip extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ia={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class du{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const sp=new du;class pl{constructor(e){this.manager=e!==void 0?e:sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}pl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Yi=new WeakMap;class rp extends pl{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ia.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Yi.get(a);u===void 0&&(u=[],Yi.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=Os("img");function l(){h(),t&&t(this);const u=Yi.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Yi.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ia.remove(`image:${e}`);const d=Yi.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}Yi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ia.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class ap extends pl{constructor(e){super(e)}load(e,t,i,s){const r=new _t,a=new rp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class ml extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class op extends ml{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const La=new Ve,xc=new D,wc=new D;class pu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=wt,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ll,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;xc.setFromMatrixPosition(e.matrixWorld),t.position.copy(xc),wc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wc),t.updateMatrixWorld(),La.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(La,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(La)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const yc=new Ve,As=new D,Ba=new D;class lp extends pu{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new K(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),As.setFromMatrixPosition(e.matrixWorld),i.position.copy(As),Ba.copy(i.position),Ba.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ba),i.updateMatrixWorld(),s.makeTranslation(-As.x,-As.y,-As.z),yc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yc,i.coordinateSystem,i.reversedDepth)}}class f1 extends ml{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new lp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class qs extends Wh{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class cp extends pu{constructor(){super(new qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hp extends ml{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new cp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ko extends yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class up extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class q{constructor(e){this.value=e}clone(){return new q(this.value.clone===void 0?this.value:this.value.clone())}}const Yn=new D,br=new Ve,Ua=new Ve;class d1 extends Qh{constructor(e){const t=mu(e),i=new yt,s=[],r=[];for(let c=0;c<t.length;c++){const h=t[c];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}i.setAttribute("position",new Xe(s,3)),i.setAttribute("color",new Xe(r,3));const a=new cl({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(i,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;const o=new De(255),l=new De(65280);this.setColors(o,l)}updateMatrixWorld(e){const t=this.bones,i=this.geometry,s=i.getAttribute("position");Ua.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){const o=t[r];o.parent&&o.parent.isBone&&(br.multiplyMatrices(Ua,o.matrixWorld),Yn.setFromMatrixPosition(br),s.setXYZ(a,Yn.x,Yn.y,Yn.z),br.multiplyMatrices(Ua,o.parent.matrixWorld),Yn.setFromMatrixPosition(br),s.setXYZ(a+1,Yn.x,Yn.y,Yn.z),a+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){const s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,e.r,e.g,e.b),s.setXYZ(r+1,t.r,t.g,t.b);return s.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}function mu(n){const e=[];n.isBone===!0&&e.push(n);for(let t=0;t<n.children.length;t++)e.push(...mu(n.children[t]));return e}class p1 extends Qh{constructor(e=10,t=10,i=4473924,s=8947848){i=new De(i),s=new De(s);const r=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,f=0,g=-o;d<=t;d++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const v=d===r?i:s;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}const h=new yt;h.setAttribute("position",new Xe(l,3)),h.setAttribute("color",new Xe(c,3));const u=new cl({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function Ac(n,e,t,i){const s=fp(i);switch(t){case Ih:return n*e;case cs:return n*e/s.components*s.byteLength;case tl:return n*e/s.components*s.byteLength;case Kr:return n*e*2/s.components*s.byteLength;case nl:return n*e*2/s.components*s.byteLength;case Lh:return n*e*3/s.components*s.byteLength;case It:return n*e*4/s.components*s.byteLength;case il:return n*e*4/s.components*s.byteLength;case Br:case Ur:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fr:case Nr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ao:case lo:return Math.max(n,16)*Math.max(e,8)/4;case ro:case oo:return Math.max(n,8)*Math.max(e,8)/2;case co:case ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case po:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case go:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case So:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _o:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Eo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case To:case Co:case Ro:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Do:case Po:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Io:case Lo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fp(n){switch(n){case wt:case Ch:return{byteLength:1,components:1};case Us:case Rh:case Pi:return{byteLength:2,components:1};case $o:case el:return{byteLength:2,components:4};case Ti:case Jo:case Gt:return{byteLength:4,components:1};case Dh:case Ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Di}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Di);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gu(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function dp(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mp=`#ifdef USE_ALPHAHASH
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
#endif`,gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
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
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tp=`#ifdef USE_IRIDESCENCE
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
#endif`,Cp=`#ifdef USE_BUMPMAP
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Np=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Op=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,kp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,a0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,f0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,d0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S0=`#if defined( USE_POINTS_UV )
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
#endif`,b0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`#ifdef USE_MORPHTARGETS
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
#endif`,D0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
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
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,J0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pm=`uniform sampler2D t2D;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,ym=`#if DEPTH_PACKING == 3200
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
}`,Am=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Rm=`#define LAMBERT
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
}`,Dm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Pm=`#define MATCAP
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
}`,Im=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Bm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Um=`#define PHONG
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
}`,Fm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Nm=`#define STANDARD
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
}`,Om=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,km=`#define TOON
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
}`,zm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Hm=`uniform float size;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Wm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xm=`uniform float rotation;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:pp,alphahash_pars_fragment:mp,alphamap_fragment:gp,alphamap_pars_fragment:vp,alphatest_fragment:xp,alphatest_pars_fragment:wp,aomap_fragment:yp,aomap_pars_fragment:Ap,batching_pars_vertex:Mp,batching_vertex:Sp,begin_vertex:bp,beginnormal_vertex:_p,bsdfs:Ep,iridescence_fragment:Tp,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Pp,clipping_planes_vertex:Ip,color_fragment:Lp,color_pars_fragment:Bp,color_pars_vertex:Up,color_vertex:Fp,common:Np,cube_uv_reflection_fragment:Op,defaultnormal_vertex:kp,displacementmap_pars_vertex:zp,displacementmap_vertex:Hp,emissivemap_fragment:Gp,emissivemap_pars_fragment:Vp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:qp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:Qp,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:a0,envmap_vertex:jp,fog_vertex:Zp,fog_pars_vertex:Jp,fog_fragment:$p,fog_pars_fragment:e0,gradientmap_pars_fragment:t0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:s0,lights_pars_begin:r0,lights_toon_fragment:o0,lights_toon_pars_fragment:l0,lights_phong_fragment:c0,lights_phong_pars_fragment:h0,lights_physical_fragment:u0,lights_physical_pars_fragment:f0,lights_fragment_begin:d0,lights_fragment_maps:p0,lights_fragment_end:m0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:w0,map_fragment:y0,map_pars_fragment:A0,map_particle_fragment:M0,map_particle_pars_fragment:S0,metalnessmap_fragment:b0,metalnessmap_pars_fragment:_0,morphinstance_vertex:E0,morphcolor_vertex:T0,morphnormal_vertex:C0,morphtarget_pars_vertex:R0,morphtarget_vertex:D0,normal_fragment_begin:P0,normal_fragment_maps:I0,normal_pars_fragment:L0,normal_pars_vertex:B0,normal_vertex:U0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:z0,opaque_fragment:H0,packing:G0,premultiplied_alpha_fragment:V0,project_vertex:W0,dithering_fragment:X0,dithering_pars_fragment:q0,roughnessmap_fragment:Y0,roughnessmap_pars_fragment:Q0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:j0,shadowmap_vertex:Z0,shadowmask_pars_fragment:J0,skinbase_vertex:$0,skinning_pars_vertex:em,skinning_vertex:tm,skinnormal_vertex:nm,specularmap_fragment:im,specularmap_pars_fragment:sm,tonemapping_fragment:rm,tonemapping_pars_fragment:am,transmission_fragment:om,transmission_pars_fragment:lm,uv_pars_fragment:cm,uv_pars_vertex:hm,uv_vertex:um,worldpos_vertex:fm,background_vert:dm,background_frag:pm,backgroundCube_vert:mm,backgroundCube_frag:gm,cube_vert:vm,cube_frag:xm,depth_vert:wm,depth_frag:ym,distanceRGBA_vert:Am,distanceRGBA_frag:Mm,equirect_vert:Sm,equirect_frag:bm,linedashed_vert:_m,linedashed_frag:Em,meshbasic_vert:Tm,meshbasic_frag:Cm,meshlambert_vert:Rm,meshlambert_frag:Dm,meshmatcap_vert:Pm,meshmatcap_frag:Im,meshnormal_vert:Lm,meshnormal_frag:Bm,meshphong_vert:Um,meshphong_frag:Fm,meshphysical_vert:Nm,meshphysical_frag:Om,meshtoon_vert:km,meshtoon_frag:zm,points_vert:Hm,points_frag:Gm,shadow_vert:Vm,shadow_frag:Wm,sprite_vert:Xm,sprite_frag:qm},ge={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},wn={basic:{uniforms:Xt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Xt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new De(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Xt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Xt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Xt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new De(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Xt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Xt([ge.points,ge.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Xt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Xt([ge.common,ge.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Xt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Xt([ge.sprite,ge.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Xt([ge.common,ge.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Xt([ge.lights,ge.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};wn.physical={uniforms:Xt([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const _r={r:0,b:0,g:0},ci=new Sn,Ym=new Ve;function Qm(n,e,t,i,s,r,a){const o=new De(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1;const T=g(y);T===null?p(o,l):T&&T.isColor&&(p(T,1),x=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===Ws)?(h===void 0&&(h=new Ct(new hs(1,1,1),new at({name:"BackgroundCubeMaterial",uniforms:os(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Pt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ci.copy(x.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ym.makeRotationFromEuler(ci)),h.material.toneMapped=nt.getTransfer(T.colorSpace)!==lt,(u!==T||d!==T.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Ct(new us(2,2),new at({name:"BackgroundMaterial",uniforms:os(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=nt.getTransfer(T.colorSpace)!==lt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(_r,Vh(n)),i.buffers.color.setClear(_r.r,_r.g,_r.b,x,a)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:m,dispose:A}}function Km(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(w,C,L,U,G){let z=!1;const H=u(U,L,C);r!==H&&(r=H,c(r.object)),z=f(w,U,L,G),z&&g(w,U,L,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,x(w,C,L,U),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function u(w,C,L){const U=L.wireframe===!0;let G=i[w.id];G===void 0&&(G={},i[w.id]=G);let z=G[C.id];z===void 0&&(z={},G[C.id]=z);let H=z[U];return H===void 0&&(H=d(l()),z[U]=H),H}function d(w){const C=[],L=[],U=[];for(let G=0;G<t;G++)C[G]=0,L[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:U,object:w,attributes:{},index:null}}function f(w,C,L,U){const G=r.attributes,z=C.attributes;let H=0;const $=L.getAttributes();for(const k in $)if($[k].location>=0){const re=G[k];let fe=z[k];if(fe===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(fe=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(fe=w.instanceColor)),re===void 0||re.attribute!==fe||fe&&re.data!==fe.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function g(w,C,L,U){const G={},z=C.attributes;let H=0;const $=L.getAttributes();for(const k in $)if($[k].location>=0){let re=z[k];re===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(re=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(re=w.instanceColor));const fe={};fe.attribute=re,re&&re.data&&(fe.data=re.data),G[k]=fe,H++}r.attributes=G,r.attributesNum=H,r.index=U}function v(){const w=r.newAttributes;for(let C=0,L=w.length;C<L;C++)w[C]=0}function m(w){p(w,0)}function p(w,C){const L=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;L[w]=1,U[w]===0&&(n.enableVertexAttribArray(w),U[w]=1),G[w]!==C&&(n.vertexAttribDivisor(w,C),G[w]=C)}function A(){const w=r.newAttributes,C=r.enabledAttributes;for(let L=0,U=C.length;L<U;L++)C[L]!==w[L]&&(n.disableVertexAttribArray(L),C[L]=0)}function y(w,C,L,U,G,z,H){H===!0?n.vertexAttribIPointer(w,C,L,G,z):n.vertexAttribPointer(w,C,L,U,G,z)}function x(w,C,L,U){v();const G=U.attributes,z=L.getAttributes(),H=C.defaultAttributeValues;for(const $ in z){const k=z[$];if(k.location>=0){let Q=G[$];if(Q===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor)),Q!==void 0){const re=Q.normalized,fe=Q.itemSize,Le=e.get(Q);if(Le===void 0)continue;const ze=Le.buffer,$e=Le.type,je=Le.bytesPerElement,j=$e===n.INT||$e===n.UNSIGNED_INT||Q.gpuType===Jo;if(Q.isInterleavedBufferAttribute){const se=Q.data,Ae=se.stride,Pe=Q.offset;if(se.isInstancedInterleavedBuffer){for(let be=0;be<k.locationSize;be++)p(k.location+be,se.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let be=0;be<k.locationSize;be++)m(k.location+be);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let be=0;be<k.locationSize;be++)y(k.location+be,fe/k.locationSize,$e,re,Ae*je,(Pe+fe/k.locationSize*be)*je,j)}else{if(Q.isInstancedBufferAttribute){for(let se=0;se<k.locationSize;se++)p(k.location+se,Q.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let se=0;se<k.locationSize;se++)m(k.location+se);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let se=0;se<k.locationSize;se++)y(k.location+se,fe/k.locationSize,$e,re,fe*je,fe/k.locationSize*se*je,j)}}else if(H!==void 0){const re=H[$];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(k.location,re);break;case 3:n.vertexAttrib3fv(k.location,re);break;case 4:n.vertexAttrib4fv(k.location,re);break;default:n.vertexAttrib1fv(k.location,re)}}}}A()}function T(){P();for(const w in i){const C=i[w];for(const L in C){const U=C[L];for(const G in U)h(U[G].object),delete U[G];delete C[L]}delete i[w]}}function b(w){if(i[w.id]===void 0)return;const C=i[w.id];for(const L in C){const U=C[L];for(const G in U)h(U[G].object),delete U[G];delete C[L]}delete i[w.id]}function R(w){for(const C in i){const L=i[C];if(L[w.id]===void 0)continue;const U=L[w.id];for(const G in U)h(U[G].object),delete U[G];delete L[w.id]}}function P(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:A}}function jm(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Zm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==It&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const P=R===Pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==wt&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Gt&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:b}}function Jm(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new fi,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const A=r?0:i,y=A*4;let x=p.clippingState||null;l.value=x,x=h(g,d,y,f);for(let T=0;T!==y;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,A=d.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==v;++y,x+=4)a.copy(u[y]).applyMatrix4(A,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function $m(n){let e=new WeakMap;function t(a,o){return o===no?a.mapping=is:o===io&&(a.mapping=ss),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===no||o===io)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new cd(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Ji=4,Mc=[.125,.215,.35,.446,.526,.582],vi=20,Fa=new qs,Sc=new De;let Na=null,Oa=0,ka=0,za=!1;const di=(1+Math.sqrt(5))/2,Qi=1/di,bc=[new D(-di,Qi,0),new D(di,Qi,0),new D(-Qi,0,di),new D(Qi,0,di),new D(0,di,-Qi),new D(0,di,Qi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],eg=new D;class zo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=eg}=r;Na=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Na,Oa,ka),this._renderer.xr.enabled=za,e.scissorTest=!1,Er(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Na=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:Pi,format:It,colorSpace:On,depthBuffer:!1},s=_c(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_c(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tg(r)),this._blurMaterial=ng(r,e,t)}return s}_compileMaterial(e){const t=new Ct(this._lodPlanes[0],e);this._renderer.compile(t,Fa)}_sceneToCubeUV(e,t,i,s,r){const l=new Qt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Sc),u.toneMapping=Jn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new ol({name:"PMREM.Background",side:Pt,depthWrite:!1,depthTest:!1}),m=new Ct(new hs,v);let p=!1;const A=e.background;A?A.isColor&&(v.color.copy(A),e.background=null,p=!0):(v.color.copy(Sc),p=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const T=this._cubeSize;Er(s,x*T,y>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=A}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===is||e.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ec());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ct(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Er(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Fa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bc[(s-r-1)%bc.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ct(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):vi;m>vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);const p=[];let A=0;for(let R=0;R<vi;++R){const P=R/v,S=Math.exp(-P*P/2);p.push(S),R===0?A+=S:R<m&&(A+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/A;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;const x=this._sizeLods[s],T=3*x*(s>y-Ji?s-y+Ji:0),b=4*(this._cubeSize-x);Er(t,T,b,3*x,2*x),l.setRenderTarget(t),l.render(u,Fa)}}function tg(n){const e=[],t=[],i=[];let s=n;const r=n-Ji+1+Mc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Ji?l=Mc[a-n+Ji-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,A=new Float32Array(v*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let b=0;b<f;b++){const R=b%3*2/3-1,P=b>2?0:-1,S=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];A.set(S,v*g*b),y.set(d,m*g*b);const w=[b,b,b,b,b,b];x.set(w,p*g*b)}const T=new yt;T.setAttribute("position",new Ft(A,v)),T.setAttribute("uv",new Ft(y,m)),T.setAttribute("faceIndex",new Ft(x,p)),e.push(T),s>Ji&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function _c(n,e,t){const i=new ct(n,e,t);return i.texture.mapping=Ws,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Er(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function ng(n,e,t){const i=new Float32Array(vi),s=new D(0,1,0);return new at({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:bt,depthTest:!1,depthWrite:!1})}function Ec(){return new at({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:bt,depthTest:!1,depthWrite:!1})}function Tc(){return new at({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bt,depthTest:!1,depthWrite:!1})}function gl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ig(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===no||l===io,h=l===is||l===ss;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new zo(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new zo(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function sg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ks("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function rg(n,e,t,i){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],n.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const A=f.array;v=f.version;for(let y=0,x=A.length;y<x;y+=3){const T=A[y+0],b=A[y+1],R=A[y+2];d.push(T,b,b,R,R,T)}}else if(g!==void 0){const A=g.array;v=g.version;for(let y=0,x=A.length/3-1;y<x;y+=3){const T=y+0,b=y+1,R=y+2;d.push(T,b,b,R,R,T)}}else return;const m=new(Fh(d)?Gh:Hh)(d,1);m.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function ag(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,g);let p=0;for(let A=0;A<g;A++)p+=f[A]*v[A];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function og(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function lg(n,e,t){const i=new WeakMap,s=new Ie;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let S=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let x=o.attributes.position.count*y,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const b=new Float32Array(x*T*4*u),R=new Nh(b,x,T,u);R.type=Gt,R.needsUpdate=!0;const P=y*4;for(let w=0;w<u;w++){const C=m[w],L=p[w],U=A[w],G=x*T*4*w;for(let z=0;z<C.count;z++){const H=z*P;f===!0&&(s.fromBufferAttribute(C,z),b[G+H+0]=s.x,b[G+H+1]=s.y,b[G+H+2]=s.z,b[G+H+3]=0),g===!0&&(s.fromBufferAttribute(L,z),b[G+H+4]=s.x,b[G+H+5]=s.y,b[G+H+6]=s.z,b[G+H+7]=0),v===!0&&(s.fromBufferAttribute(U,z),b[G+H+8]=s.x,b[G+H+9]=s.y,b[G+H+10]=s.z,b[G+H+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new K(x,T)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function cg(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const vu=new _t,Cc=new Zr(1,1),xu=new Nh,wu=new Oh,yu=new Xh,Rc=[],Dc=[],Pc=new Float32Array(16),Ic=new Float32Array(9),Lc=new Float32Array(4);function fs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Rc[s];if(r===void 0&&(r=new Float32Array(s),Rc[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $r(n,e){let t=Dc[e];t===void 0&&(t=new Int32Array(e),Dc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function hg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ug(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function fg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function dg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function pg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Lt(t,i))return;Lc.set(i),n.uniformMatrix2fv(this.addr,!1,Lc),Bt(t,i)}}function mg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Lt(t,i))return;Ic.set(i),n.uniformMatrix3fv(this.addr,!1,Ic),Bt(t,i)}}function gg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Lt(t,i))return;Pc.set(i),n.uniformMatrix4fv(this.addr,!1,Pc),Bt(t,i)}}function vg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function xg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function wg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function yg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function Ag(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Mg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function Sg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function bg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function _g(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Cc.compareFunction=Bh,r=Cc):r=vu,t.setTexture2D(e||r,s)}function Eg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||wu,s)}function Tg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||yu,s)}function Cg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||xu,s)}function Rg(n){switch(n){case 5126:return hg;case 35664:return ug;case 35665:return fg;case 35666:return dg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return vg;case 35667:case 35671:return xg;case 35668:case 35672:return wg;case 35669:case 35673:return yg;case 5125:return Ag;case 36294:return Mg;case 36295:return Sg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Cg}}function Dg(n,e){n.uniform1fv(this.addr,e)}function Pg(n,e){const t=fs(e,this.size,2);n.uniform2fv(this.addr,t)}function Ig(n,e){const t=fs(e,this.size,3);n.uniform3fv(this.addr,t)}function Lg(n,e){const t=fs(e,this.size,4);n.uniform4fv(this.addr,t)}function Bg(n,e){const t=fs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ug(n,e){const t=fs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Fg(n,e){const t=fs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ng(n,e){n.uniform1iv(this.addr,e)}function Og(n,e){n.uniform2iv(this.addr,e)}function kg(n,e){n.uniform3iv(this.addr,e)}function zg(n,e){n.uniform4iv(this.addr,e)}function Hg(n,e){n.uniform1uiv(this.addr,e)}function Gg(n,e){n.uniform2uiv(this.addr,e)}function Vg(n,e){n.uniform3uiv(this.addr,e)}function Wg(n,e){n.uniform4uiv(this.addr,e)}function Xg(n,e,t){const i=this.cache,s=e.length,r=$r(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||vu,r[a])}function qg(n,e,t){const i=this.cache,s=e.length,r=$r(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wu,r[a])}function Yg(n,e,t){const i=this.cache,s=e.length,r=$r(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||yu,r[a])}function Qg(n,e,t){const i=this.cache,s=e.length,r=$r(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||xu,r[a])}function Kg(n){switch(n){case 5126:return Dg;case 35664:return Pg;case 35665:return Ig;case 35666:return Lg;case 35674:return Bg;case 35675:return Ug;case 35676:return Fg;case 5124:case 35670:return Ng;case 35667:case 35671:return Og;case 35668:case 35672:return kg;case 35669:case 35673:return zg;case 5125:return Hg;case 36294:return Gg;case 36295:return Vg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Qg}}class jg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Rg(t.type)}}class Zg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kg(t.type)}}class Jg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Ha=/(\w+)(\])?(\[|\.)?/g;function Bc(n,e){n.seq.push(e),n.map[e.id]=e}function $g(n,e,t){const i=n.name,s=i.length;for(Ha.lastIndex=0;;){const r=Ha.exec(i),a=Ha.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bc(t,c===void 0?new jg(o,n,e):new Zg(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Jg(o),Bc(t,u)),t=u}}}class Or{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);$g(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Uc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ev=37297;let tv=0;function nv(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Fc=new Qe;function iv(n){nt._getMatrix(Fc,nt.workingColorSpace,n);const e=`mat3( ${Fc.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case Wr:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Nc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+nv(n.getShaderSource(e),o)}else return r}function sv(n,e){const t=iv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rv(n,e){let t;switch(e){case of:t="Linear";break;case lf:t="Reinhard";break;case cf:t="Cineon";break;case Eh:t="ACESFilmic";break;case uf:t="AgX";break;case ff:t="Neutral";break;case hf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Tr=new D;function av(){nt.getLuminanceCoefficients(Tr);const n=Tr.x.toFixed(4),e=Tr.y.toFixed(4),t=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ov(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function lv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ts(n){return n!==""}function Oc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ho(n){return n.replace(hv,fv)}const uv=new Map;function fv(n,e){let t=Ye[e];if(t===void 0){const i=uv.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ho(t)}const dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zc(n){return n.replace(dv,pv)}function pv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function mv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===jo?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===bh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Pn&&(e="SHADOWMAP_TYPE_VSM"),e}function gv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case is:case ss:e="ENVMAP_TYPE_CUBE";break;case Ws:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vv(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ss:e="ENVMAP_MODE_REFRACTION";break}return e}function xv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _h:e="ENVMAP_BLENDING_MULTIPLY";break;case rf:e="ENVMAP_BLENDING_MIX";break;case af:e="ENVMAP_BLENDING_ADD";break}return e}function wv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function yv(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=mv(t),c=gv(t),h=vv(t),u=xv(t),d=wv(t),f=ov(t),g=lv(r),v=s.createProgram();let m,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ts).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ts).join(`
`),p.length>0&&(p+=`
`)):(m=[Hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),p=[Hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Jn?rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,sv("linearToOutputTexel",t.outputColorSpace),av(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ts).join(`
`)),a=Ho(a),a=Oc(a,t),a=kc(a,t),o=Ho(o),o=Oc(o,t),o=kc(o,t),a=zc(a),o=zc(o),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=A+m+a,x=A+p+o,T=Uc(s,s.VERTEX_SHADER,y),b=Uc(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,b),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(C){if(n.debug.checkShaderErrors){const L=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(T)||"",G=s.getShaderInfoLog(b)||"",z=L.trim(),H=U.trim(),$=G.trim();let k=!0,Q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,T,b);else{const re=Nc(s,T,"vertex"),fe=Nc(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+re+`
`+fe)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(H===""||$==="")&&(Q=!1);Q&&(C.diagnostics={runnable:k,programLog:z,vertexShader:{log:H,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(T),s.deleteShader(b),P=new Or(s,v),S=cv(s,v)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,ev)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=b,this}let Av=0;class Mv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Sv(e),t.set(e,i)),i}}class Sv{constructor(e){this.id=Av++,this.code=e,this.usedTimes=0}}function bv(n,e,t,i,s,r,a){const o=new kh,l=new Mv,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,w,C,L,U){const G=L.fog,z=U.geometry,H=S.isMeshStandardMaterial?L.environment:null,$=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),k=$&&$.mapping===Ws?$.image.height:null,Q=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const re=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,fe=re!==void 0?re.length:0;let Le=0;z.morphAttributes.position!==void 0&&(Le=1),z.morphAttributes.normal!==void 0&&(Le=2),z.morphAttributes.color!==void 0&&(Le=3);let ze,$e,je,j;if(Q){const st=wn[Q];ze=st.vertexShader,$e=st.fragmentShader}else ze=S.vertexShader,$e=S.fragmentShader,l.update(S),je=l.getVertexShaderID(S),j=l.getFragmentShaderID(S);const se=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),Pe=U.isInstancedMesh===!0,be=U.isBatchedMesh===!0,Ze=!!S.map,ut=!!S.matcap,I=!!$,ie=!!S.aoMap,ee=!!S.lightMap,J=!!S.bumpMap,Z=!!S.normalMap,de=!!S.displacementMap,ae=!!S.emissiveMap,pe=!!S.metalnessMap,He=!!S.roughnessMap,ke=S.anisotropy>0,E=S.clearcoat>0,M=S.dispersion>0,O=S.iridescence>0,X=S.sheen>0,ne=S.transmission>0,Y=ke&&!!S.anisotropyMap,Ce=E&&!!S.clearcoatMap,ue=E&&!!S.clearcoatNormalMap,_e=E&&!!S.clearcoatRoughnessMap,Ee=O&&!!S.iridescenceMap,oe=O&&!!S.iridescenceThicknessMap,we=X&&!!S.sheenColorMap,Ne=X&&!!S.sheenRoughnessMap,Re=!!S.specularMap,ve=!!S.specularColorMap,qe=!!S.specularIntensityMap,B=ne&&!!S.transmissionMap,he=ne&&!!S.thicknessMap,me=!!S.gradientMap,Me=!!S.alphaMap,le=S.alphaTest>0,te=!!S.alphaHash,Te=!!S.extensions;let Ge=Jn;S.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ge=n.toneMapping);const ft={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:ze,fragmentShader:$e,defines:S.defines,customVertexShaderID:je,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:be,batchingColor:be&&U._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&U.instanceColor!==null,instancingMorph:Pe&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:On,alphaToCoverage:!!S.alphaToCoverage,map:Ze,matcap:ut,envMap:I,envMapMode:I&&$.mapping,envMapCubeUVHeight:k,aoMap:ie,lightMap:ee,bumpMap:J,normalMap:Z,displacementMap:d&&de,emissiveMap:ae,normalMapObjectSpace:Z&&S.normalMapType===gf,normalMapTangentSpace:Z&&S.normalMapType===sl,metalnessMap:pe,roughnessMap:He,anisotropy:ke,anisotropyMap:Y,clearcoat:E,clearcoatMap:Ce,clearcoatNormalMap:ue,clearcoatRoughnessMap:_e,dispersion:M,iridescence:O,iridescenceMap:Ee,iridescenceThicknessMap:oe,sheen:X,sheenColorMap:we,sheenRoughnessMap:Ne,specularMap:Re,specularColorMap:ve,specularIntensityMap:qe,transmission:ne,transmissionMap:B,thicknessMap:he,gradientMap:me,opaque:S.transparent===!1&&S.blending===$i&&S.alphaToCoverage===!1,alphaMap:Me,alphaTest:le,alphaHash:te,combine:S.combine,mapUv:Ze&&v(S.map.channel),aoMapUv:ie&&v(S.aoMap.channel),lightMapUv:ee&&v(S.lightMap.channel),bumpMapUv:J&&v(S.bumpMap.channel),normalMapUv:Z&&v(S.normalMap.channel),displacementMapUv:de&&v(S.displacementMap.channel),emissiveMapUv:ae&&v(S.emissiveMap.channel),metalnessMapUv:pe&&v(S.metalnessMap.channel),roughnessMapUv:He&&v(S.roughnessMap.channel),anisotropyMapUv:Y&&v(S.anisotropyMap.channel),clearcoatMapUv:Ce&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ue&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:we&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&v(S.sheenRoughnessMap.channel),specularMapUv:Re&&v(S.specularMap.channel),specularColorMapUv:ve&&v(S.specularColorMap.channel),specularIntensityMapUv:qe&&v(S.specularIntensityMap.channel),transmissionMapUv:B&&v(S.transmissionMap.channel),thicknessMapUv:he&&v(S.thicknessMap.channel),alphaMapUv:Me&&v(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Z||ke),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(Ze||Me),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ae,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Le,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Ze&&S.map.isVideoTexture===!0&&nt.getTransfer(S.map.colorSpace)===lt,decodeVideoTextureEmissive:ae&&S.emissiveMap.isVideoTexture===!0&&nt.getTransfer(S.emissiveMap.colorSpace)===lt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ht,flipSided:S.side===Pt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Te&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&S.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function p(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)w.push(C),w.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(A(w,S),y(w,S),w.push(n.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function A(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function y(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const w=g[S.type];let C;if(w){const L=wn[w];C=rd.clone(L.uniforms)}else C=S.uniforms;return C}function T(S,w){let C;for(let L=0,U=h.length;L<U;L++){const G=h[L];if(G.cacheKey===w){C=G,++C.usedTimes;break}}return C===void 0&&(C=new yv(n,w,S,r),h.push(C)),C}function b(S){if(--S.usedTimes===0){const w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:b,releaseShaderCache:R,programs:h,dispose:P}}function _v(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ev(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Gc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Vc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,f,g,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Ev),i.length>1&&i.sort(d||Gc),s.length>1&&s.sort(d||Gc)}function h(){for(let u=e,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Tv(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Vc,n.set(i,[a])):s>=r.length?(a=new Vc,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Cv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new De};break;case"SpotLight":t={position:new D,direction:new D,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function Rv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Dv=0;function Pv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Iv(n){const e=new Cv,t=Rv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const s=new D,r=new Ve,a=new Ve;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,A=0,y=0,x=0,T=0,b=0,R=0;c.sort(Pv);for(let S=0,w=c.length;S<w;S++){const C=c[S],L=C.color,U=C.intensity,G=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*U,u+=L.g*U,d+=L.b*U;else if(C.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(C.sh.coefficients[H],U);R++}else if(C.isDirectionalLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,k=t.get(C);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=z,i.directionalShadowMatrix[f]=C.shadow.matrix,A++}i.directional[f]=H,f++}else if(C.isSpotLight){const H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(L).multiplyScalar(U),H.distance=G,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,i.spot[v]=H;const $=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,$.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[v]=$.matrix,C.castShadow){const k=t.get(C);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,i.spotShadow[v]=k,i.spotShadowMap[v]=z,x++}v++}else if(C.isRectAreaLight){const H=e.get(C);H.color.copy(L).multiplyScalar(U),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=H,m++}else if(C.isPointLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){const $=C.shadow,k=t.get(C);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,k.shadowCameraNear=$.camera.near,k.shadowCameraFar=$.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=C.shadow.matrix,y++}i.point[g]=H,g++}else if(C.isHemisphereLight){const H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(U),H.groundColor.copy(C.groundColor).multiplyScalar(U),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==A||P.numPointShadows!==y||P.numSpotShadows!==x||P.numSpotMaps!==T||P.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+T-b,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=R,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=A,P.numPointShadows=y,P.numSpotShadows=x,P.numSpotMaps=T,P.numLightProbes=R,i.version=Dv++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){const y=c[p];if(y.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Wc(n){const e=new Iv(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Lv(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Wc(n),e.set(s,[o])):r>=a.length?(o=new Wc(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Fv(n,e,t){let i=new ll;const s=new K,r=new K,a=new Ie,o=new np({depthPacking:mf}),l=new ip,c={},h=t.maxTextureSize,u={[Nn]:Pt,[Pt]:Nn,[Ht]:Ht},d=new at({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:Bv,fragmentShader:Uv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new yt;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ct(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jo;let p=this.type;this.render=function(b,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const S=n.getRenderTarget(),w=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(bt),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const U=p!==Pn&&this.type===Pn,G=p===Pn&&this.type!==Pn;for(let z=0,H=b.length;z<H;z++){const $=b[z],k=$.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const Q=k.getFrameExtents();if(s.multiply(Q),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,k.mapSize.y=r.y)),k.map===null||U===!0||G===!0){const fe=this.type!==Pn?{minFilter:dt,magFilter:dt}:{};k.map!==null&&k.map.dispose(),k.map=new ct(s.x,s.y,fe),k.map.texture.name=$.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const re=k.getViewportCount();for(let fe=0;fe<re;fe++){const Le=k.getViewport(fe);a.set(r.x*Le.x,r.y*Le.y,r.x*Le.z,r.y*Le.w),L.viewport(a),k.updateMatrices($,fe),i=k.getFrustum(),x(R,P,k.camera,$,this.type)}k.isPointLightShadow!==!0&&this.type===Pn&&A(k,P),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,w,C)};function A(b,R){const P=e.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ct(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(R,null,P,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(R,null,P,f,v,null)}function y(b,R,P,S){let w=null;const C=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)w=C;else if(w=P.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const L=w.uuid,U=R.uuid;let G=c[L];G===void 0&&(G={},c[L]=G);let z=G[U];z===void 0&&(z=w.clone(),G[U]=z,R.addEventListener("dispose",T)),w=z}if(w.visible=R.visible,w.wireframe=R.wireframe,S===Pn?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:u[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,P.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const L=n.properties.get(w);L.light=P}return w}function x(b,R,P,S,w){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===Pn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);const U=e.update(b),G=b.material;if(Array.isArray(G)){const z=U.groups;for(let H=0,$=z.length;H<$;H++){const k=z[H],Q=G[k.materialIndex];if(Q&&Q.visible){const re=y(b,Q,S,w);b.onBeforeShadow(n,b,R,P,U,re,k),n.renderBufferDirect(P,null,U,re,b,k),b.onAfterShadow(n,b,R,P,U,re,k)}}}else if(G.visible){const z=y(b,G,S,w);b.onBeforeShadow(n,b,R,P,U,z,null),n.renderBufferDirect(P,null,U,z,b,null),b.onAfterShadow(n,b,R,P,U,z,null)}}const L=b.children;for(let U=0,G=L.length;U<G;U++)x(L[U],R,P,S,w)}function T(b){b.target.removeEventListener("dispose",T);for(const P in c){const S=c[P],w=b.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const Nv={[ja]:Vr,[Za]:eo,[Ja]:to,[ns]:$a,[Vr]:ja,[eo]:Za,[to]:Ja,[$a]:ns};function Ov(n,e){function t(){let B=!1;const he=new Ie;let me=null;const Me=new Ie(0,0,0,0);return{setMask:function(le){me!==le&&!B&&(n.colorMask(le,le,le,le),me=le)},setLocked:function(le){B=le},setClear:function(le,te,Te,Ge,ft){ft===!0&&(le*=Ge,te*=Ge,Te*=Ge),he.set(le,te,Te,Ge),Me.equals(he)===!1&&(n.clearColor(le,te,Te,Ge),Me.copy(he))},reset:function(){B=!1,me=null,Me.set(-1,0,0,0)}}}function i(){let B=!1,he=!1,me=null,Me=null,le=null;return{setReversed:function(te){if(he!==te){const Te=e.get("EXT_clip_control");te?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),he=te;const Ge=le;le=null,this.setClear(Ge)}},getReversed:function(){return he},setTest:function(te){te?se(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(te){me!==te&&!B&&(n.depthMask(te),me=te)},setFunc:function(te){if(he&&(te=Nv[te]),Me!==te){switch(te){case ja:n.depthFunc(n.NEVER);break;case Vr:n.depthFunc(n.ALWAYS);break;case Za:n.depthFunc(n.LESS);break;case ns:n.depthFunc(n.LEQUAL);break;case Ja:n.depthFunc(n.EQUAL);break;case $a:n.depthFunc(n.GEQUAL);break;case eo:n.depthFunc(n.GREATER);break;case to:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=te}},setLocked:function(te){B=te},setClear:function(te){le!==te&&(he&&(te=1-te),n.clearDepth(te),le=te)},reset:function(){B=!1,me=null,Me=null,le=null,he=!1}}}function s(){let B=!1,he=null,me=null,Me=null,le=null,te=null,Te=null,Ge=null,ft=null;return{setTest:function(st){B||(st?se(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(st){he!==st&&!B&&(n.stencilMask(st),he=st)},setFunc:function(st,_n,vn){(me!==st||Me!==_n||le!==vn)&&(n.stencilFunc(st,_n,vn),me=st,Me=_n,le=vn)},setOp:function(st,_n,vn){(te!==st||Te!==_n||Ge!==vn)&&(n.stencilOp(st,_n,vn),te=st,Te=_n,Ge=vn)},setLocked:function(st){B=st},setClear:function(st){ft!==st&&(n.clearStencil(st),ft=st)},reset:function(){B=!1,he=null,me=null,Me=null,le=null,te=null,Te=null,Ge=null,ft=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,A=null,y=null,x=null,T=null,b=null,R=new De(0,0,0),P=0,S=!1,w=null,C=null,L=null,U=null,G=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,$=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),H=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),H=$>=2);let Q=null,re={};const fe=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),ze=new Ie().fromArray(fe),$e=new Ie().fromArray(Le);function je(B,he,me,Me){const le=new Uint8Array(4),te=n.createTexture();n.bindTexture(B,te),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<me;Te++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(he+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return te}const j={};j[n.TEXTURE_2D]=je(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=je(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=je(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=je(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(ns),J(!1),Z(Cl),se(n.CULL_FACE),ie(bt);function se(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function Ae(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function Pe(B,he){return u[B]!==he?(n.bindFramebuffer(B,he),u[B]=he,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=he),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=he),!0):!1}function be(B,he){let me=f,Me=!1;if(B){me=d.get(he),me===void 0&&(me=[],d.set(he,me));const le=B.textures;if(me.length!==le.length||me[0]!==n.COLOR_ATTACHMENT0){for(let te=0,Te=le.length;te<Te;te++)me[te]=n.COLOR_ATTACHMENT0+te;me.length=le.length,Me=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,Me=!0);Me&&n.drawBuffers(me)}function Ze(B){return g!==B?(n.useProgram(B),g=B,!0):!1}const ut={[gi]:n.FUNC_ADD,[Vu]:n.FUNC_SUBTRACT,[Wu]:n.FUNC_REVERSE_SUBTRACT};ut[Xu]=n.MIN,ut[qu]=n.MAX;const I={[Zo]:n.ZERO,[$n]:n.ONE,[Yu]:n.SRC_COLOR,[Gr]:n.SRC_ALPHA,[$u]:n.SRC_ALPHA_SATURATE,[Zu]:n.DST_COLOR,[Ku]:n.DST_ALPHA,[Qu]:n.ONE_MINUS_SRC_COLOR,[Ei]:n.ONE_MINUS_SRC_ALPHA,[Ju]:n.ONE_MINUS_DST_COLOR,[ju]:n.ONE_MINUS_DST_ALPHA,[ef]:n.CONSTANT_COLOR,[tf]:n.ONE_MINUS_CONSTANT_COLOR,[nf]:n.CONSTANT_ALPHA,[sf]:n.ONE_MINUS_CONSTANT_ALPHA};function ie(B,he,me,Me,le,te,Te,Ge,ft,st){if(B===bt){v===!0&&(Ae(n.BLEND),v=!1);return}if(v===!1&&(se(n.BLEND),v=!0),B!==ts){if(B!==m||st!==S){if((p!==gi||x!==gi)&&(n.blendEquation(n.FUNC_ADD),p=gi,x=gi),st)switch(B){case $i:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rl:n.blendFunc(n.ONE,n.ONE);break;case Dl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case $i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}A=null,y=null,T=null,b=null,R.set(0,0,0),P=0,m=B,S=st}return}le=le||he,te=te||me,Te=Te||Me,(he!==p||le!==x)&&(n.blendEquationSeparate(ut[he],ut[le]),p=he,x=le),(me!==A||Me!==y||te!==T||Te!==b)&&(n.blendFuncSeparate(I[me],I[Me],I[te],I[Te]),A=me,y=Me,T=te,b=Te),(Ge.equals(R)===!1||ft!==P)&&(n.blendColor(Ge.r,Ge.g,Ge.b,ft),R.copy(Ge),P=ft),m=B,S=!1}function ee(B,he){B.side===Ht?Ae(n.CULL_FACE):se(n.CULL_FACE);let me=B.side===Pt;he&&(me=!me),J(me),B.blending===$i&&B.transparent===!1?ie(bt):ie(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);const Me=B.stencilWrite;o.setTest(Me),Me&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ae(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(B){w!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),w=B)}function Z(B){B!==Hu?(se(n.CULL_FACE),B!==C&&(B===Cl?n.cullFace(n.BACK):B===Gu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),C=B}function de(B){B!==L&&(H&&n.lineWidth(B),L=B)}function ae(B,he,me){B?(se(n.POLYGON_OFFSET_FILL),(U!==he||G!==me)&&(n.polygonOffset(he,me),U=he,G=me)):Ae(n.POLYGON_OFFSET_FILL)}function pe(B){B?se(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function He(B){B===void 0&&(B=n.TEXTURE0+z-1),Q!==B&&(n.activeTexture(B),Q=B)}function ke(B,he,me){me===void 0&&(Q===null?me=n.TEXTURE0+z-1:me=Q);let Me=re[me];Me===void 0&&(Me={type:void 0,texture:void 0},re[me]=Me),(Me.type!==B||Me.texture!==he)&&(Q!==me&&(n.activeTexture(me),Q=me),n.bindTexture(B,he||j[B]),Me.type=B,Me.texture=he)}function E(){const B=re[Q];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _e(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ee(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function we(B){ze.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),ze.copy(B))}function Ne(B){$e.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),$e.copy(B))}function Re(B,he){let me=c.get(he);me===void 0&&(me=new WeakMap,c.set(he,me));let Me=me.get(B);Me===void 0&&(Me=n.getUniformBlockIndex(he,B.name),me.set(B,Me))}function ve(B,he){const Me=c.get(he).get(B);l.get(he)!==Me&&(n.uniformBlockBinding(he,Me,B.__bindingPointIndex),l.set(he,Me))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Q=null,re={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,A=null,y=null,x=null,T=null,b=null,R=new De(0,0,0),P=0,S=!1,w=null,C=null,L=null,U=null,G=null,ze.set(0,0,n.canvas.width,n.canvas.height),$e.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:Ae,bindFramebuffer:Pe,drawBuffers:be,useProgram:Ze,setBlending:ie,setMaterial:ee,setFlipSided:J,setCullFace:Z,setLineWidth:de,setPolygonOffset:ae,setScissorTest:pe,activeTexture:He,bindTexture:ke,unbindTexture:E,compressedTexImage2D:M,compressedTexImage3D:O,texImage2D:Ee,texImage3D:oe,updateUBOMapping:Re,uniformBlockBinding:ve,texStorage2D:ue,texStorage3D:_e,texSubImage2D:X,texSubImage3D:ne,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ce,scissor:we,viewport:Ne,reset:qe}}function kv(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new K,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,M){return f?new OffscreenCanvas(E,M):Os("canvas")}function v(E,M,O){let X=1;const ne=ke(E);if((ne.width>O||ne.height>O)&&(X=O/Math.max(ne.width,ne.height)),X<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const Y=Math.floor(X*ne.width),Ce=Math.floor(X*ne.height);u===void 0&&(u=g(Y,Ce));const ue=M?g(Y,Ce):u;return ue.width=Y,ue.height=Ce,ue.getContext("2d").drawImage(E,0,0,Y,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Y+"x"+Ce+")."),ue}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(E,M,O,X,ne=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=M;if(M===n.RED&&(O===n.FLOAT&&(Y=n.R32F),O===n.HALF_FLOAT&&(Y=n.R16F),O===n.UNSIGNED_BYTE&&(Y=n.R8)),M===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.R8UI),O===n.UNSIGNED_SHORT&&(Y=n.R16UI),O===n.UNSIGNED_INT&&(Y=n.R32UI),O===n.BYTE&&(Y=n.R8I),O===n.SHORT&&(Y=n.R16I),O===n.INT&&(Y=n.R32I)),M===n.RG&&(O===n.FLOAT&&(Y=n.RG32F),O===n.HALF_FLOAT&&(Y=n.RG16F),O===n.UNSIGNED_BYTE&&(Y=n.RG8)),M===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RG8UI),O===n.UNSIGNED_SHORT&&(Y=n.RG16UI),O===n.UNSIGNED_INT&&(Y=n.RG32UI),O===n.BYTE&&(Y=n.RG8I),O===n.SHORT&&(Y=n.RG16I),O===n.INT&&(Y=n.RG32I)),M===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),O===n.UNSIGNED_INT&&(Y=n.RGB32UI),O===n.BYTE&&(Y=n.RGB8I),O===n.SHORT&&(Y=n.RGB16I),O===n.INT&&(Y=n.RGB32I)),M===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),O===n.UNSIGNED_INT&&(Y=n.RGBA32UI),O===n.BYTE&&(Y=n.RGBA8I),O===n.SHORT&&(Y=n.RGBA16I),O===n.INT&&(Y=n.RGBA32I)),M===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),M===n.RGBA){const Ce=ne?Wr:nt.getTransfer(X);O===n.FLOAT&&(Y=n.RGBA32F),O===n.HALF_FLOAT&&(Y=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Y=Ce===lt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(E,M){let O;return E?M===null||M===Ti||M===rs?O=n.DEPTH24_STENCIL8:M===Gt?O=n.DEPTH32F_STENCIL8:M===Us&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ti||M===rs?O=n.DEPTH_COMPONENT24:M===Gt?O=n.DEPTH_COMPONENT32F:M===Us&&(O=n.DEPTH_COMPONENT16),O}function T(E,M){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==dt&&E.minFilter!==Mt?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function b(E){const M=E.target;M.removeEventListener("dispose",b),P(M),M.isVideoTexture&&h.delete(M)}function R(E){const M=E.target;M.removeEventListener("dispose",R),w(M)}function P(E){const M=i.get(E);if(M.__webglInit===void 0)return;const O=E.source,X=d.get(O);if(X){const ne=X[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(E),Object.keys(X).length===0&&d.delete(O)}i.remove(E)}function S(E){const M=i.get(E);n.deleteTexture(M.__webglTexture);const O=E.source,X=d.get(O);delete X[M.__cacheKey],a.memory.textures--}function w(E){const M=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let ne=0;ne<M.__webglFramebuffer[X].length;ne++)n.deleteFramebuffer(M.__webglFramebuffer[X][ne]);else n.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)n.deleteFramebuffer(M.__webglFramebuffer[X]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=E.textures;for(let X=0,ne=O.length;X<ne;X++){const Y=i.get(O[X]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove(O[X])}i.remove(E)}let C=0;function L(){C=0}function U(){const E=C;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),C+=1,E}function G(E){const M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function z(E,M){const O=i.get(E);if(E.isVideoTexture&&pe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){const X=E.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(O,E,M);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+M)}function H(E,M){const O=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){j(O,E,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+M)}function $(E,M){const O=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){j(O,E,M);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+M)}function k(E,M){const O=i.get(E);if(E.version>0&&O.__version!==E.version){se(O,E,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+M)}const Q={[Mi]:n.REPEAT,[jn]:n.CLAMP_TO_EDGE,[so]:n.MIRRORED_REPEAT},re={[dt]:n.NEAREST,[pf]:n.NEAREST_MIPMAP_NEAREST,[js]:n.NEAREST_MIPMAP_LINEAR,[Mt]:n.LINEAR,[ia]:n.LINEAR_MIPMAP_NEAREST,[Ln]:n.LINEAR_MIPMAP_LINEAR},fe={[vf]:n.NEVER,[Sf]:n.ALWAYS,[xf]:n.LESS,[Bh]:n.LEQUAL,[wf]:n.EQUAL,[Mf]:n.GEQUAL,[yf]:n.GREATER,[Af]:n.NOTEQUAL};function Le(E,M){if(M.type===Gt&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Mt||M.magFilter===ia||M.magFilter===js||M.magFilter===Ln||M.minFilter===Mt||M.minFilter===ia||M.minFilter===js||M.minFilter===Ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,Q[M.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Q[M.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Q[M.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,re[M.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,re[M.minFilter]),M.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,fe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===dt||M.minFilter!==js&&M.minFilter!==Ln||M.type===Gt&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ze(E,M){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",b));const X=M.source;let ne=d.get(X);ne===void 0&&(ne={},d.set(X,ne));const Y=G(M);if(Y!==E.__cacheKey){ne[Y]===void 0&&(ne[Y]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ne[Y].usedTimes++;const Ce=ne[E.__cacheKey];Ce!==void 0&&(ne[E.__cacheKey].usedTimes--,Ce.usedTimes===0&&S(M)),E.__cacheKey=Y,E.__webglTexture=ne[Y].texture}return O}function $e(E,M,O){return Math.floor(Math.floor(E/O)/M)}function je(E,M,O,X){const Y=E.updateRanges;if(Y.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,O,X,M.data);else{Y.sort((oe,we)=>oe.start-we.start);let Ce=0;for(let oe=1;oe<Y.length;oe++){const we=Y[Ce],Ne=Y[oe],Re=we.start+we.count,ve=$e(Ne.start,M.width,4),qe=$e(we.start,M.width,4);Ne.start<=Re+1&&ve===qe&&$e(Ne.start+Ne.count-1,M.width,4)===ve?we.count=Math.max(we.count,Ne.start+Ne.count-we.start):(++Ce,Y[Ce]=Ne)}Y.length=Ce+1;const ue=n.getParameter(n.UNPACK_ROW_LENGTH),_e=n.getParameter(n.UNPACK_SKIP_PIXELS),Ee=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let oe=0,we=Y.length;oe<we;oe++){const Ne=Y[oe],Re=Math.floor(Ne.start/4),ve=Math.ceil(Ne.count/4),qe=Re%M.width,B=Math.floor(Re/M.width),he=ve,me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,qe,B,he,me,O,X,M.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function j(E,M,O){let X=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(X=n.TEXTURE_3D);const ne=ze(E,M),Y=M.source;t.bindTexture(X,E.__webglTexture,n.TEXTURE0+O);const Ce=i.get(Y);if(Y.version!==Ce.__version||ne===!0){t.activeTexture(n.TEXTURE0+O);const ue=nt.getPrimaries(nt.workingColorSpace),_e=M.colorSpace===yn?null:nt.getPrimaries(M.colorSpace),Ee=M.colorSpace===yn||ue===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let oe=v(M.image,!1,s.maxTextureSize);oe=He(M,oe);const we=r.convert(M.format,M.colorSpace),Ne=r.convert(M.type);let Re=y(M.internalFormat,we,Ne,M.colorSpace,M.isVideoTexture);Le(X,M);let ve;const qe=M.mipmaps,B=M.isVideoTexture!==!0,he=Ce.__version===void 0||ne===!0,me=Y.dataReady,Me=T(M,oe);if(M.isDepthTexture)Re=x(M.format===as,M.type),he&&(B?t.texStorage2D(n.TEXTURE_2D,1,Re,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Re,oe.width,oe.height,0,we,Ne,null));else if(M.isDataTexture)if(qe.length>0){B&&he&&t.texStorage2D(n.TEXTURE_2D,Me,Re,qe[0].width,qe[0].height);for(let le=0,te=qe.length;le<te;le++)ve=qe[le],B?me&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ve.width,ve.height,we,Ne,ve.data):t.texImage2D(n.TEXTURE_2D,le,Re,ve.width,ve.height,0,we,Ne,ve.data);M.generateMipmaps=!1}else B?(he&&t.texStorage2D(n.TEXTURE_2D,Me,Re,oe.width,oe.height),me&&je(M,oe,we,Ne)):t.texImage2D(n.TEXTURE_2D,0,Re,oe.width,oe.height,0,we,Ne,oe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){B&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Re,qe[0].width,qe[0].height,oe.depth);for(let le=0,te=qe.length;le<te;le++)if(ve=qe[le],M.format!==It)if(we!==null)if(B){if(me)if(M.layerUpdates.size>0){const Te=Ac(ve.width,ve.height,M.format,M.type);for(const Ge of M.layerUpdates){const ft=ve.data.subarray(Ge*Te/ve.data.BYTES_PER_ELEMENT,(Ge+1)*Te/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Ge,ve.width,ve.height,1,we,ft)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ve.width,ve.height,oe.depth,we,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Re,ve.width,ve.height,oe.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ve.width,ve.height,oe.depth,we,Ne,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Re,ve.width,ve.height,oe.depth,0,we,Ne,ve.data)}else{B&&he&&t.texStorage2D(n.TEXTURE_2D,Me,Re,qe[0].width,qe[0].height);for(let le=0,te=qe.length;le<te;le++)ve=qe[le],M.format!==It?we!==null?B?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,ve.width,ve.height,we,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Re,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?me&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ve.width,ve.height,we,Ne,ve.data):t.texImage2D(n.TEXTURE_2D,le,Re,ve.width,ve.height,0,we,Ne,ve.data)}else if(M.isDataArrayTexture)if(B){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Re,oe.width,oe.height,oe.depth),me)if(M.layerUpdates.size>0){const le=Ac(oe.width,oe.height,M.format,M.type);for(const te of M.layerUpdates){const Te=oe.data.subarray(te*le/oe.data.BYTES_PER_ELEMENT,(te+1)*le/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,oe.width,oe.height,1,we,Ne,Te)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,we,Ne,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,oe.width,oe.height,oe.depth,0,we,Ne,oe.data);else if(M.isData3DTexture)B?(he&&t.texStorage3D(n.TEXTURE_3D,Me,Re,oe.width,oe.height,oe.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,we,Ne,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Re,oe.width,oe.height,oe.depth,0,we,Ne,oe.data);else if(M.isFramebufferTexture){if(he)if(B)t.texStorage2D(n.TEXTURE_2D,Me,Re,oe.width,oe.height);else{let le=oe.width,te=oe.height;for(let Te=0;Te<Me;Te++)t.texImage2D(n.TEXTURE_2D,Te,Re,le,te,0,we,Ne,null),le>>=1,te>>=1}}else if(qe.length>0){if(B&&he){const le=ke(qe[0]);t.texStorage2D(n.TEXTURE_2D,Me,Re,le.width,le.height)}for(let le=0,te=qe.length;le<te;le++)ve=qe[le],B?me&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,we,Ne,ve):t.texImage2D(n.TEXTURE_2D,le,Re,we,Ne,ve);M.generateMipmaps=!1}else if(B){if(he){const le=ke(oe);t.texStorage2D(n.TEXTURE_2D,Me,Re,le.width,le.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,Ne,oe)}else t.texImage2D(n.TEXTURE_2D,0,Re,we,Ne,oe);m(M)&&p(X),Ce.__version=Y.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function se(E,M,O){if(M.image.length!==6)return;const X=ze(E,M),ne=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+O);const Y=i.get(ne);if(ne.version!==Y.__version||X===!0){t.activeTexture(n.TEXTURE0+O);const Ce=nt.getPrimaries(nt.workingColorSpace),ue=M.colorSpace===yn?null:nt.getPrimaries(M.colorSpace),_e=M.colorSpace===yn||Ce===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Ee=M.isCompressedTexture||M.image[0].isCompressedTexture,oe=M.image[0]&&M.image[0].isDataTexture,we=[];for(let te=0;te<6;te++)!Ee&&!oe?we[te]=v(M.image[te],!0,s.maxCubemapSize):we[te]=oe?M.image[te].image:M.image[te],we[te]=He(M,we[te]);const Ne=we[0],Re=r.convert(M.format,M.colorSpace),ve=r.convert(M.type),qe=y(M.internalFormat,Re,ve,M.colorSpace),B=M.isVideoTexture!==!0,he=Y.__version===void 0||X===!0,me=ne.dataReady;let Me=T(M,Ne);Le(n.TEXTURE_CUBE_MAP,M);let le;if(Ee){B&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,qe,Ne.width,Ne.height);for(let te=0;te<6;te++){le=we[te].mipmaps;for(let Te=0;Te<le.length;Te++){const Ge=le[Te];M.format!==It?Re!==null?B?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te,0,0,Ge.width,Ge.height,Re,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te,qe,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te,0,0,Ge.width,Ge.height,Re,ve,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te,qe,Ge.width,Ge.height,0,Re,ve,Ge.data)}}}else{if(le=M.mipmaps,B&&he){le.length>0&&Me++;const te=ke(we[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,qe,te.width,te.height)}for(let te=0;te<6;te++)if(oe){B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,we[te].width,we[te].height,Re,ve,we[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,qe,we[te].width,we[te].height,0,Re,ve,we[te].data);for(let Te=0;Te<le.length;Te++){const ft=le[Te].image[te].image;B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te+1,0,0,ft.width,ft.height,Re,ve,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te+1,qe,ft.width,ft.height,0,Re,ve,ft.data)}}else{B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Re,ve,we[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,qe,Re,ve,we[te]);for(let Te=0;Te<le.length;Te++){const Ge=le[Te];B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te+1,0,0,Re,ve,Ge.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te+1,qe,Re,ve,Ge.image[te])}}}m(M)&&p(n.TEXTURE_CUBE_MAP),Y.__version=ne.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Ae(E,M,O,X,ne,Y){const Ce=r.convert(O.format,O.colorSpace),ue=r.convert(O.type),_e=y(O.internalFormat,Ce,ue,O.colorSpace),Ee=i.get(M),oe=i.get(O);if(oe.__renderTarget=M,!Ee.__hasExternalTextures){const we=Math.max(1,M.width>>Y),Ne=Math.max(1,M.height>>Y);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,Y,_e,we,Ne,M.depth,0,Ce,ue,null):t.texImage2D(ne,Y,_e,we,Ne,0,Ce,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ae(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,ne,oe.__webglTexture,0,de(M)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,ne,oe.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(E,M,O){if(n.bindRenderbuffer(n.RENDERBUFFER,E),M.depthBuffer){const X=M.depthTexture,ne=X&&X.isDepthTexture?X.type:null,Y=x(M.stencilBuffer,ne),Ce=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=de(M);ae(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,Y,M.width,M.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,Y,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Y,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,E)}else{const X=M.textures;for(let ne=0;ne<X.length;ne++){const Y=X[ne],Ce=r.convert(Y.format,Y.colorSpace),ue=r.convert(Y.type),_e=y(Y.internalFormat,Ce,ue,Y.colorSpace),Ee=de(M);O&&ae(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,_e,M.width,M.height):ae(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,_e,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,_e,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=i.get(M.depthTexture);X.__renderTarget=M,(!X.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),z(M.depthTexture,0);const ne=X.__webglTexture,Y=de(M);if(M.depthTexture.format===Fs)ae(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(M.depthTexture.format===as)ae(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ze(E){const M=i.get(E),O=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){const X=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),X){const ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,X.removeEventListener("dispose",ne)};X.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=X}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const X=E.texture.mipmaps;X&&X.length>0?be(M.__webglFramebuffer[0],E):be(M.__webglFramebuffer,E)}else if(O){M.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[X]),M.__webglDepthbuffer[X]===void 0)M.__webglDepthbuffer[X]=n.createRenderbuffer(),Pe(M.__webglDepthbuffer[X],E,!1);else{const ne=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,Y)}}else{const X=E.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Pe(M.__webglDepthbuffer,E,!1);else{const ne=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,Y)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(E,M,O){const X=i.get(E);M!==void 0&&Ae(X.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ze(E)}function I(E){const M=E.texture,O=i.get(E),X=i.get(M);E.addEventListener("dispose",R);const ne=E.textures,Y=E.isWebGLCubeRenderTarget===!0,Ce=ne.length>1;if(Ce||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=M.version,a.memory.textures++),Y){O.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[ue]=[];for(let _e=0;_e<M.mipmaps.length;_e++)O.__webglFramebuffer[ue][_e]=n.createFramebuffer()}else O.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)O.__webglFramebuffer[ue]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let ue=0,_e=ne.length;ue<_e;ue++){const Ee=i.get(ne[ue]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&ae(E)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ue=0;ue<ne.length;ue++){const _e=ne[ue];O.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ue]);const Ee=r.convert(_e.format,_e.colorSpace),oe=r.convert(_e.type),we=y(_e.internalFormat,Ee,oe,_e.colorSpace,E.isXRRenderTarget===!0),Ne=de(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,we,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,O.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Pe(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),Le(n.TEXTURE_CUBE_MAP,M);for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0)for(let _e=0;_e<M.mipmaps.length;_e++)Ae(O.__webglFramebuffer[ue][_e],E,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,_e);else Ae(O.__webglFramebuffer[ue],E,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(M)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ue=0,_e=ne.length;ue<_e;ue++){const Ee=ne[ue],oe=i.get(Ee);let we=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(we=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,oe.__webglTexture),Le(we,Ee),Ae(O.__webglFramebuffer,E,Ee,n.COLOR_ATTACHMENT0+ue,we,0),m(Ee)&&p(we)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ue=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,X.__webglTexture),Le(ue,M),M.mipmaps&&M.mipmaps.length>0)for(let _e=0;_e<M.mipmaps.length;_e++)Ae(O.__webglFramebuffer[_e],E,M,n.COLOR_ATTACHMENT0,ue,_e);else Ae(O.__webglFramebuffer,E,M,n.COLOR_ATTACHMENT0,ue,0);m(M)&&p(ue),t.unbindTexture()}E.depthBuffer&&Ze(E)}function ie(E){const M=E.textures;for(let O=0,X=M.length;O<X;O++){const ne=M[O];if(m(ne)){const Y=A(E),Ce=i.get(ne).__webglTexture;t.bindTexture(Y,Ce),p(Y),t.unbindTexture()}}}const ee=[],J=[];function Z(E){if(E.samples>0){if(ae(E)===!1){const M=E.textures,O=E.width,X=E.height;let ne=n.COLOR_BUFFER_BIT;const Y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(E),ue=M.length>1;if(ue)for(let Ee=0;Ee<M.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const _e=E.texture.mipmaps;_e&&_e.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ee=0;Ee<M.length;Ee++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);const oe=i.get(M[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,O,X,0,0,O,X,ne,n.NEAREST),l===!0&&(ee.length=0,J.length=0,ee.push(n.COLOR_ATTACHMENT0+Ee),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ee.push(Y),J.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,J)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Ee=0;Ee<M.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);const oe=i.get(M[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const M=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function de(E){return Math.min(s.maxSamples,E.samples)}function ae(E){const M=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function pe(E){const M=a.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function He(E,M){const O=E.colorSpace,X=E.format,ne=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==On&&O!==yn&&(nt.getTransfer(O)===lt?(X!==It||ne!==wt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function ke(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=z,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=k,this.rebindTextures=ut,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=ae}function zv(n,e){function t(i,s=yn){let r;const a=nt.getTransfer(s);if(i===wt)return n.UNSIGNED_BYTE;if(i===$o)return n.UNSIGNED_SHORT_4_4_4_4;if(i===el)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Dh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ph)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ch)return n.BYTE;if(i===Rh)return n.SHORT;if(i===Us)return n.UNSIGNED_SHORT;if(i===Jo)return n.INT;if(i===Ti)return n.UNSIGNED_INT;if(i===Gt)return n.FLOAT;if(i===Pi)return n.HALF_FLOAT;if(i===Ih)return n.ALPHA;if(i===Lh)return n.RGB;if(i===It)return n.RGBA;if(i===Fs)return n.DEPTH_COMPONENT;if(i===as)return n.DEPTH_STENCIL;if(i===cs)return n.RED;if(i===tl)return n.RED_INTEGER;if(i===Kr)return n.RG;if(i===nl)return n.RG_INTEGER;if(i===il)return n.RGBA_INTEGER;if(i===Br||i===Ur||i===Fr||i===Nr)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ro||i===ao||i===oo||i===lo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===co||i===ho||i===uo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===co||i===ho)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fo||i===po||i===mo||i===go||i===vo||i===xo||i===wo||i===yo||i===Ao||i===Mo||i===So||i===bo||i===_o||i===Eo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===po)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===go)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ao)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===So)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_o)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===To||i===Co||i===Ro)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===To)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Do||i===Po||i===Io||i===Lo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gv=`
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

}`;class Vv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Kh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new at({vertexShader:Hv,fragmentShader:Gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new us(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wv extends kn{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Vv,p={},A=t.getContextAttributes();let y=null,x=null;const T=[],b=[],R=new K;let P=null;const S=new Qt;S.viewport=new Ie;const w=new Qt;w.viewport=new Ie;const C=[S,w],L=new up;let U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let se=T[j];return se===void 0&&(se=new ba,T[j]=se),se.getTargetRaySpace()},this.getControllerGrip=function(j){let se=T[j];return se===void 0&&(se=new ba,T[j]=se),se.getGripSpace()},this.getHand=function(j){let se=T[j];return se===void 0&&(se=new ba,T[j]=se),se.getHandSpace()};function z(j){const se=b.indexOf(j.inputSource);if(se===-1)return;const Ae=T[se];Ae!==void 0&&(Ae.update(j.inputSource,j.frame,c||a),Ae.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let j=0;j<T.length;j++){const se=b[j];se!==null&&(b[j]=null,T[j].disconnect(se))}U=null,G=null,m.reset();for(const j in p)delete p[j];e.setRenderTarget(y),f=null,d=null,u=null,s=null,x=null,je.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),A.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Pe=null,be=null;A.depth&&(be=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=A.stencil?as:Fs,Pe=A.stencil?rs:Ti);const Ze={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ze),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new ct(d.textureWidth,d.textureHeight,{format:It,type:wt,depthTexture:new Zr(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Ae={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ct(f.framebufferWidth,f.framebufferHeight,{format:It,type:wt,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),je.setContext(s),je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(j){for(let se=0;se<j.removed.length;se++){const Ae=j.removed[se],Pe=b.indexOf(Ae);Pe>=0&&(b[Pe]=null,T[Pe].disconnect(Ae))}for(let se=0;se<j.added.length;se++){const Ae=j.added[se];let Pe=b.indexOf(Ae);if(Pe===-1){for(let Ze=0;Ze<T.length;Ze++)if(Ze>=b.length){b.push(Ae),Pe=Ze;break}else if(b[Ze]===null){b[Ze]=Ae,Pe=Ze;break}if(Pe===-1)break}const be=T[Pe];be&&be.connect(Ae)}}const k=new D,Q=new D;function re(j,se,Ae){k.setFromMatrixPosition(se.matrixWorld),Q.setFromMatrixPosition(Ae.matrixWorld);const Pe=k.distanceTo(Q),be=se.projectionMatrix.elements,Ze=Ae.projectionMatrix.elements,ut=be[14]/(be[10]-1),I=be[14]/(be[10]+1),ie=(be[9]+1)/be[5],ee=(be[9]-1)/be[5],J=(be[8]-1)/be[0],Z=(Ze[8]+1)/Ze[0],de=ut*J,ae=ut*Z,pe=Pe/(-J+Z),He=pe*-J;if(se.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(He),j.translateZ(pe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),be[10]===-1)j.projectionMatrix.copy(se.projectionMatrix),j.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const ke=ut+pe,E=I+pe,M=de-He,O=ae+(Pe-He),X=ie*I/E*ke,ne=ee*I/E*ke;j.projectionMatrix.makePerspective(M,O,X,ne,ke,E),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function fe(j,se){se===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(se.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let se=j.near,Ae=j.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),L.near=w.near=S.near=se,L.far=w.far=S.far=Ae,(U!==L.near||G!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,G=L.far),L.layers.mask=j.layers.mask|6,S.layers.mask=L.layers.mask&3,w.layers.mask=L.layers.mask&5;const Pe=j.parent,be=L.cameras;fe(L,Pe);for(let Ze=0;Ze<be.length;Ze++)fe(be[Ze],Pe);be.length===2?re(L,S,w):L.projectionMatrix.copy(S.projectionMatrix),Le(j,L,Pe)};function Le(j,se,Ae){Ae===null?j.matrix.copy(se.matrixWorld):(j.matrix.copy(Ae.matrixWorld),j.matrix.invert(),j.matrix.multiply(se.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(se.projectionMatrix),j.projectionMatrixInverse.copy(se.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ns*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(j){return p[j]};let ze=null;function $e(j,se){if(h=se.getViewerPose(c||a),g=se,h!==null){const Ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Pe=!1;Ae.length!==L.cameras.length&&(L.cameras.length=0,Pe=!0);for(let I=0;I<Ae.length;I++){const ie=Ae[I];let ee=null;if(f!==null)ee=f.getViewport(ie);else{const Z=u.getViewSubImage(d,ie);ee=Z.viewport,I===0&&(e.setRenderTargetTextures(x,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(x))}let J=C[I];J===void 0&&(J=new Qt,J.layers.enable(I),J.viewport=new Ie,C[I]=J),J.matrix.fromArray(ie.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ie.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(ee.x,ee.y,ee.width,ee.height),I===0&&(L.matrix.copy(J.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pe===!0&&L.cameras.push(J)}const be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const I=u.getDepthInformation(Ae[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(be&&be.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let I=0;I<Ae.length;I++){const ie=Ae[I].camera;if(ie){let ee=p[ie];ee||(ee=new Kh,p[ie]=ee);const J=u.getCameraImage(ie);ee.sourceTexture=J}}}}for(let Ae=0;Ae<T.length;Ae++){const Pe=b[Ae],be=T[Ae];Pe!==null&&be!==void 0&&be.update(Pe,se,c||a)}ze&&ze(j,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}const je=new gu;je.setAnimationLoop($e),this.setAnimationLoop=function(j){ze=j},this.dispose=function(){}}}const hi=new Sn,Xv=new Ve;function qv(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Vh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,A,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,A,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Pt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Pt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const A=e.get(p),y=A.envMap,x=A.envMapRotation;y&&(m.envMap.value=y,hi.copy(x),hi.x*=-1,hi.y*=-1,hi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),m.envMapRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(hi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,A,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const A=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Yv(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,y){const x=y.program;i.uniformBlockBinding(A,x)}function c(A,y){let x=s[A.id];x===void 0&&(g(A),x=h(A),s[A.id]=x,A.addEventListener("dispose",m));const T=y.program;i.updateUBOMapping(A,T);const b=e.render.frame;r[A.id]!==b&&(d(A),r[A.id]=b)}function h(A){const y=u();A.__bindingPointIndex=y;const x=n.createBuffer(),T=A.__size,b=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function u(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){const y=s[A.id],x=A.uniforms,T=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,R=x.length;b<R;b++){const P=Array.isArray(x[b])?x[b]:[x[b]];for(let S=0,w=P.length;S<w;S++){const C=P[S];if(f(C,b,S,T)===!0){const L=C.__offset,U=Array.isArray(C.value)?C.value:[C.value];let G=0;for(let z=0;z<U.length;z++){const H=U[z],$=v(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,L+G,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,G),G+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(A,y,x,T){const b=A.value,R=y+"_"+x;if(T[R]===void 0)return typeof b=="number"||typeof b=="boolean"?T[R]=b:T[R]=b.clone(),!0;{const P=T[R];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return T[R]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function g(A){const y=A.uniforms;let x=0;const T=16;for(let R=0,P=y.length;R<P;R++){const S=Array.isArray(y[R])?y[R]:[y[R]];for(let w=0,C=S.length;w<C;w++){const L=S[w],U=Array.isArray(L.value)?L.value:[L.value];for(let G=0,z=U.length;G<z;G++){const H=U[G],$=v(H),k=x%T,Q=k%$.boundary,re=k+Q;x+=Q,re!==0&&T-re<$.storage&&(x+=T-re),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=$.storage}}}const b=x%T;return b>0&&(x+=T-b),A.__size=x,A.__cache={},this}function v(A){const y={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(y.boundary=4,y.storage=4):A.isVector2?(y.boundary=8,y.storage=8):A.isVector3||A.isColor?(y.boundary=16,y.storage=12):A.isVector4?(y.boundary=16,y.storage=16):A.isMatrix3?(y.boundary=48,y.storage=48):A.isMatrix4?(y.boundary=64,y.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),y}function m(A){const y=A.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const A in s)n.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class m1{constructor(e={}){const{canvas:t=zf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const A=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=et;let b=0,R=0,P=null,S=-1,w=null;const C=new Ie,L=new Ie;let U=null;const G=new De(0);let z=0,H=t.width,$=t.height,k=1,Q=null,re=null;const fe=new Ie(0,0,H,$),Le=new Ie(0,0,H,$);let ze=!1;const $e=new ll;let je=!1,j=!1;const se=new Ve,Ae=new D,Pe=new Ie,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function ut(){return P===null?k:1}let I=i;function ie(_,F){return t.getContext(_,F)}try{const _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Di}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",le,!1),I===null){const F="webgl2";if(I=ie(F,_),I===null)throw ie(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let ee,J,Z,de,ae,pe,He,ke,E,M,O,X,ne,Y,Ce,ue,_e,Ee,oe,we,Ne,Re,ve,qe;function B(){ee=new sg(I),ee.init(),Re=new zv(I,ee),J=new Zm(I,ee,e,Re),Z=new Ov(I,ee),J.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),de=new og(I),ae=new _v,pe=new kv(I,ee,Z,ae,J,Re,de),He=new $m(x),ke=new ig(x),E=new dp(I),ve=new Km(I,E),M=new rg(I,E,de,ve),O=new cg(I,M,E,de),oe=new lg(I,J,pe),ue=new Jm(ae),X=new bv(x,He,ke,ee,J,ve,ue),ne=new qv(x,ae),Y=new Tv,Ce=new Lv(ee),Ee=new Qm(x,He,ke,Z,O,f,l),_e=new Fv(x,O,J),qe=new Yv(I,de,J,Z),we=new jm(I,ee,de),Ne=new ag(I,ee,de),de.programs=X.programs,x.capabilities=J,x.extensions=ee,x.properties=ae,x.renderLists=Y,x.shadowMap=_e,x.state=Z,x.info=de}B();const he=new Wv(x,I);this.xr=he,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const _=ee.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=ee.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(_){_!==void 0&&(k=_,this.setSize(H,$,!1))},this.getSize=function(_){return _.set(H,$)},this.setSize=function(_,F,V=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=_,$=F,t.width=Math.floor(_*k),t.height=Math.floor(F*k),V===!0&&(t.style.width=_+"px",t.style.height=F+"px"),this.setViewport(0,0,_,F)},this.getDrawingBufferSize=function(_){return _.set(H*k,$*k).floor()},this.setDrawingBufferSize=function(_,F,V){H=_,$=F,k=V,t.width=Math.floor(_*V),t.height=Math.floor(F*V),this.setViewport(0,0,_,F)},this.getCurrentViewport=function(_){return _.copy(C)},this.getViewport=function(_){return _.copy(fe)},this.setViewport=function(_,F,V,W){_.isVector4?fe.set(_.x,_.y,_.z,_.w):fe.set(_,F,V,W),Z.viewport(C.copy(fe).multiplyScalar(k).round())},this.getScissor=function(_){return _.copy(Le)},this.setScissor=function(_,F,V,W){_.isVector4?Le.set(_.x,_.y,_.z,_.w):Le.set(_,F,V,W),Z.scissor(L.copy(Le).multiplyScalar(k).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(_){Z.setScissorTest(ze=_)},this.setOpaqueSort=function(_){Q=_},this.setTransparentSort=function(_){re=_},this.getClearColor=function(_){return _.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(_=!0,F=!0,V=!0){let W=0;if(_){let N=!1;if(P!==null){const ce=P.texture.format;N=ce===il||ce===nl||ce===tl}if(N){const ce=P.texture.type,xe=ce===wt||ce===Ti||ce===Us||ce===rs||ce===$o||ce===el,Se=Ee.getClearColor(),ye=Ee.getClearAlpha(),Fe=Se.r,Oe=Se.g,Be=Se.b;xe?(g[0]=Fe,g[1]=Oe,g[2]=Be,g[3]=ye,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Fe,v[1]=Oe,v[2]=Be,v[3]=ye,I.clearBufferiv(I.COLOR,0,v))}else W|=I.COLOR_BUFFER_BIT}F&&(W|=I.DEPTH_BUFFER_BIT),V&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ee.dispose(),Y.dispose(),Ce.dispose(),ae.dispose(),He.dispose(),ke.dispose(),O.dispose(),ve.dispose(),qe.dispose(),X.dispose(),he.dispose(),he.removeEventListener("sessionstart",vn),he.removeEventListener("sessionend",Ml),ii.stop()};function me(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const _=de.autoReset,F=_e.enabled,V=_e.autoUpdate,W=_e.needsUpdate,N=_e.type;B(),de.autoReset=_,_e.enabled=F,_e.autoUpdate=V,_e.needsUpdate=W,_e.type=N}function le(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function te(_){const F=_.target;F.removeEventListener("dispose",te),Te(F)}function Te(_){Ge(_),ae.remove(_)}function Ge(_){const F=ae.get(_).programs;F!==void 0&&(F.forEach(function(V){X.releaseProgram(V)}),_.isShaderMaterial&&X.releaseShaderCache(_))}this.renderBufferDirect=function(_,F,V,W,N,ce){F===null&&(F=be);const xe=N.isMesh&&N.matrixWorld.determinant()<0,Se=Uu(_,F,V,W,N);Z.setMaterial(W,xe);let ye=V.index,Fe=1;if(W.wireframe===!0){if(ye=M.getWireframeAttribute(V),ye===void 0)return;Fe=2}const Oe=V.drawRange,Be=V.attributes.position;let Je=Oe.start*Fe,ot=(Oe.start+Oe.count)*Fe;ce!==null&&(Je=Math.max(Je,ce.start*Fe),ot=Math.min(ot,(ce.start+ce.count)*Fe)),ye!==null?(Je=Math.max(Je,0),ot=Math.min(ot,ye.count)):Be!=null&&(Je=Math.max(Je,0),ot=Math.min(ot,Be.count));const At=ot-Je;if(At<0||At===1/0)return;ve.setup(N,W,Se,V,ye);let pt,ht=we;if(ye!==null&&(pt=E.get(ye),ht=Ne,ht.setIndex(pt)),N.isMesh)W.wireframe===!0?(Z.setLineWidth(W.wireframeLinewidth*ut()),ht.setMode(I.LINES)):ht.setMode(I.TRIANGLES);else if(N.isLine){let Ue=W.linewidth;Ue===void 0&&(Ue=1),Z.setLineWidth(Ue*ut()),N.isLineSegments?ht.setMode(I.LINES):N.isLineLoop?ht.setMode(I.LINE_LOOP):ht.setMode(I.LINE_STRIP)}else N.isPoints?ht.setMode(I.POINTS):N.isSprite&&ht.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))ht.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ue=N._multiDrawStarts,mt=N._multiDrawCounts,tt=N._multiDrawCount,Kt=ye?E.get(ye).bytesPerElement:1,Ii=ae.get(W).currentProgram.getUniforms();for(let jt=0;jt<tt;jt++)Ii.setValue(I,"_gl_DrawID",jt),ht.render(Ue[jt]/Kt,mt[jt])}else if(N.isInstancedMesh)ht.renderInstances(Je,At,N.count);else if(V.isInstancedBufferGeometry){const Ue=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,mt=Math.min(V.instanceCount,Ue);ht.renderInstances(Je,At,mt)}else ht.render(Je,At)};function ft(_,F,V){_.transparent===!0&&_.side===Ht&&_.forceSinglePass===!1?(_.side=Pt,_.needsUpdate=!0,Ks(_,F,V),_.side=Nn,_.needsUpdate=!0,Ks(_,F,V),_.side=Ht):Ks(_,F,V)}this.compile=function(_,F,V=null){V===null&&(V=_),p=Ce.get(V),p.init(F),y.push(p),V.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),_!==V&&_.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const W=new Set;return _.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ce=N.material;if(ce)if(Array.isArray(ce))for(let xe=0;xe<ce.length;xe++){const Se=ce[xe];ft(Se,V,N),W.add(Se)}else ft(ce,V,N),W.add(ce)}),p=y.pop(),W},this.compileAsync=function(_,F,V=null){const W=this.compile(_,F,V);return new Promise(N=>{function ce(){if(W.forEach(function(xe){ae.get(xe).currentProgram.isReady()&&W.delete(xe)}),W.size===0){N(_);return}setTimeout(ce,10)}ee.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let st=null;function _n(_){st&&st(_)}function vn(){ii.stop()}function Ml(){ii.start()}const ii=new gu;ii.setAnimationLoop(_n),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(_){st=_,he.setAnimationLoop(_),_===null?ii.stop():ii.start()},he.addEventListener("sessionstart",vn),he.addEventListener("sessionend",Ml),this.render=function(_,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(F),F=he.getCamera()),_.isScene===!0&&_.onBeforeRender(x,_,F,P),p=Ce.get(_,y.length),p.init(F),y.push(p),se.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),$e.setFromProjectionMatrix(se,Mn,F.reversedDepth),j=this.localClippingEnabled,je=ue.init(this.clippingPlanes,j),m=Y.get(_,A.length),m.init(),A.push(m),he.enabled===!0&&he.isPresenting===!0){const ce=x.xr.getDepthSensingMesh();ce!==null&&ta(ce,F,-1/0,x.sortObjects)}ta(_,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Q,re),Ze=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Ze&&Ee.addToRenderList(m,_),this.info.render.frame++,je===!0&&ue.beginShadows();const V=p.state.shadowsArray;_e.render(V,_,F),je===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,N=m.transmissive;if(p.setupLights(),F.isArrayCamera){const ce=F.cameras;if(N.length>0)for(let xe=0,Se=ce.length;xe<Se;xe++){const ye=ce[xe];bl(W,N,_,ye)}Ze&&Ee.render(_);for(let xe=0,Se=ce.length;xe<Se;xe++){const ye=ce[xe];Sl(m,_,ye,ye.viewport)}}else N.length>0&&bl(W,N,_,F),Ze&&Ee.render(_),Sl(m,_,F);P!==null&&R===0&&(pe.updateMultisampleRenderTarget(P),pe.updateRenderTargetMipmap(P)),_.isScene===!0&&_.onAfterRender(x,_,F),ve.resetDefaultState(),S=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],je===!0&&ue.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function ta(_,F,V,W){if(_.visible===!1)return;if(_.layers.test(F.layers)){if(_.isGroup)V=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(F);else if(_.isLight)p.pushLight(_),_.castShadow&&p.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||$e.intersectsSprite(_)){W&&Pe.setFromMatrixPosition(_.matrixWorld).applyMatrix4(se);const xe=O.update(_),Se=_.material;Se.visible&&m.push(_,xe,Se,V,Pe.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||$e.intersectsObject(_))){const xe=O.update(_),Se=_.material;if(W&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Pe.copy(_.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Pe.copy(xe.boundingSphere.center)),Pe.applyMatrix4(_.matrixWorld).applyMatrix4(se)),Array.isArray(Se)){const ye=xe.groups;for(let Fe=0,Oe=ye.length;Fe<Oe;Fe++){const Be=ye[Fe],Je=Se[Be.materialIndex];Je&&Je.visible&&m.push(_,xe,Je,V,Pe.z,Be)}}else Se.visible&&m.push(_,xe,Se,V,Pe.z,null)}}const ce=_.children;for(let xe=0,Se=ce.length;xe<Se;xe++)ta(ce[xe],F,V,W)}function Sl(_,F,V,W){const N=_.opaque,ce=_.transmissive,xe=_.transparent;p.setupLightsView(V),je===!0&&ue.setGlobalState(x.clippingPlanes,V),W&&Z.viewport(C.copy(W)),N.length>0&&Qs(N,F,V),ce.length>0&&Qs(ce,F,V),xe.length>0&&Qs(xe,F,V),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function bl(_,F,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ct(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?Pi:wt,minFilter:Ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const ce=p.state.transmissionRenderTarget[W.id],xe=W.viewport||C;ce.setSize(xe.z*x.transmissionResolutionScale,xe.w*x.transmissionResolutionScale);const Se=x.getRenderTarget(),ye=x.getActiveCubeFace(),Fe=x.getActiveMipmapLevel();x.setRenderTarget(ce),x.getClearColor(G),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),Ze&&Ee.render(V);const Oe=x.toneMapping;x.toneMapping=Jn;const Be=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),je===!0&&ue.setGlobalState(x.clippingPlanes,W),Qs(_,V,W),pe.updateMultisampleRenderTarget(ce),pe.updateRenderTargetMipmap(ce),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ot=0,At=F.length;ot<At;ot++){const pt=F[ot],ht=pt.object,Ue=pt.geometry,mt=pt.material,tt=pt.group;if(mt.side===Ht&&ht.layers.test(W.layers)){const Kt=mt.side;mt.side=Pt,mt.needsUpdate=!0,_l(ht,V,W,Ue,mt,tt),mt.side=Kt,mt.needsUpdate=!0,Je=!0}}Je===!0&&(pe.updateMultisampleRenderTarget(ce),pe.updateRenderTargetMipmap(ce))}x.setRenderTarget(Se,ye,Fe),x.setClearColor(G,z),Be!==void 0&&(W.viewport=Be),x.toneMapping=Oe}function Qs(_,F,V){const W=F.isScene===!0?F.overrideMaterial:null;for(let N=0,ce=_.length;N<ce;N++){const xe=_[N],Se=xe.object,ye=xe.geometry,Fe=xe.group;let Oe=xe.material;Oe.allowOverride===!0&&W!==null&&(Oe=W),Se.layers.test(V.layers)&&_l(Se,F,V,ye,Oe,Fe)}}function _l(_,F,V,W,N,ce){_.onBeforeRender(x,F,V,W,N,ce),_.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),N.onBeforeRender(x,F,V,W,_,ce),N.transparent===!0&&N.side===Ht&&N.forceSinglePass===!1?(N.side=Pt,N.needsUpdate=!0,x.renderBufferDirect(V,F,W,N,_,ce),N.side=Nn,N.needsUpdate=!0,x.renderBufferDirect(V,F,W,N,_,ce),N.side=Ht):x.renderBufferDirect(V,F,W,N,_,ce),_.onAfterRender(x,F,V,W,N,ce)}function Ks(_,F,V){F.isScene!==!0&&(F=be);const W=ae.get(_),N=p.state.lights,ce=p.state.shadowsArray,xe=N.state.version,Se=X.getParameters(_,N.state,ce,F,V),ye=X.getProgramCacheKey(Se);let Fe=W.programs;W.environment=_.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(_.isMeshStandardMaterial?ke:He).get(_.envMap||W.environment),W.envMapRotation=W.environment!==null&&_.envMap===null?F.environmentRotation:_.envMapRotation,Fe===void 0&&(_.addEventListener("dispose",te),Fe=new Map,W.programs=Fe);let Oe=Fe.get(ye);if(Oe!==void 0){if(W.currentProgram===Oe&&W.lightsStateVersion===xe)return Tl(_,Se),Oe}else Se.uniforms=X.getUniforms(_),_.onBeforeCompile(Se,x),Oe=X.acquireProgram(Se,ye),Fe.set(ye,Oe),W.uniforms=Se.uniforms;const Be=W.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Be.clippingPlanes=ue.uniform),Tl(_,Se),W.needsLights=Nu(_),W.lightsStateVersion=xe,W.needsLights&&(Be.ambientLightColor.value=N.state.ambient,Be.lightProbe.value=N.state.probe,Be.directionalLights.value=N.state.directional,Be.directionalLightShadows.value=N.state.directionalShadow,Be.spotLights.value=N.state.spot,Be.spotLightShadows.value=N.state.spotShadow,Be.rectAreaLights.value=N.state.rectArea,Be.ltc_1.value=N.state.rectAreaLTC1,Be.ltc_2.value=N.state.rectAreaLTC2,Be.pointLights.value=N.state.point,Be.pointLightShadows.value=N.state.pointShadow,Be.hemisphereLights.value=N.state.hemi,Be.directionalShadowMap.value=N.state.directionalShadowMap,Be.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Be.spotShadowMap.value=N.state.spotShadowMap,Be.spotLightMatrix.value=N.state.spotLightMatrix,Be.spotLightMap.value=N.state.spotLightMap,Be.pointShadowMap.value=N.state.pointShadowMap,Be.pointShadowMatrix.value=N.state.pointShadowMatrix),W.currentProgram=Oe,W.uniformsList=null,Oe}function El(_){if(_.uniformsList===null){const F=_.currentProgram.getUniforms();_.uniformsList=Or.seqWithValue(F.seq,_.uniforms)}return _.uniformsList}function Tl(_,F){const V=ae.get(_);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Uu(_,F,V,W,N){F.isScene!==!0&&(F=be),pe.resetTextureUnits();const ce=F.fog,xe=W.isMeshStandardMaterial?F.environment:null,Se=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:On,ye=(W.isMeshStandardMaterial?ke:He).get(W.envMap||xe),Fe=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Oe=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Be=!!V.morphAttributes.position,Je=!!V.morphAttributes.normal,ot=!!V.morphAttributes.color;let At=Jn;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(At=x.toneMapping);const pt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ht=pt!==void 0?pt.length:0,Ue=ae.get(W),mt=p.state.lights;if(je===!0&&(j===!0||_!==w)){const Vt=_===w&&W.id===S;ue.setState(W,_,Vt)}let tt=!1;W.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==mt.state.version||Ue.outputColorSpace!==Se||N.isBatchedMesh&&Ue.batching===!1||!N.isBatchedMesh&&Ue.batching===!0||N.isBatchedMesh&&Ue.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ue.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ue.instancing===!1||!N.isInstancedMesh&&Ue.instancing===!0||N.isSkinnedMesh&&Ue.skinning===!1||!N.isSkinnedMesh&&Ue.skinning===!0||N.isInstancedMesh&&Ue.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ue.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ue.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ue.instancingMorph===!1&&N.morphTexture!==null||Ue.envMap!==ye||W.fog===!0&&Ue.fog!==ce||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ue.numPlanes||Ue.numIntersection!==ue.numIntersection)||Ue.vertexAlphas!==Fe||Ue.vertexTangents!==Oe||Ue.morphTargets!==Be||Ue.morphNormals!==Je||Ue.morphColors!==ot||Ue.toneMapping!==At||Ue.morphTargetsCount!==ht)&&(tt=!0):(tt=!0,Ue.__version=W.version);let Kt=Ue.currentProgram;tt===!0&&(Kt=Ks(W,F,N));let Ii=!1,jt=!1,ds=!1;const gt=Kt.getUniforms(),nn=Ue.uniforms;if(Z.useProgram(Kt.program)&&(Ii=!0,jt=!0,ds=!0),W.id!==S&&(S=W.id,jt=!0),Ii||w!==_){Z.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),gt.setValue(I,"projectionMatrix",_.projectionMatrix),gt.setValue(I,"viewMatrix",_.matrixWorldInverse);const qt=gt.map.cameraPosition;qt!==void 0&&qt.setValue(I,Ae.setFromMatrixPosition(_.matrixWorld)),J.logarithmicDepthBuffer&&gt.setValue(I,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&gt.setValue(I,"isOrthographic",_.isOrthographicCamera===!0),w!==_&&(w=_,jt=!0,ds=!0)}if(N.isSkinnedMesh){gt.setOptional(I,N,"bindMatrix"),gt.setOptional(I,N,"bindMatrixInverse");const Vt=N.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),gt.setValue(I,"boneTexture",Vt.boneTexture,pe))}N.isBatchedMesh&&(gt.setOptional(I,N,"batchingTexture"),gt.setValue(I,"batchingTexture",N._matricesTexture,pe),gt.setOptional(I,N,"batchingIdTexture"),gt.setValue(I,"batchingIdTexture",N._indirectTexture,pe),gt.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&gt.setValue(I,"batchingColorTexture",N._colorsTexture,pe));const sn=V.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&oe.update(N,V,Kt),(jt||Ue.receiveShadow!==N.receiveShadow)&&(Ue.receiveShadow=N.receiveShadow,gt.setValue(I,"receiveShadow",N.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(nn.envMap.value=ye,nn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(nn.envMapIntensity.value=F.environmentIntensity),jt&&(gt.setValue(I,"toneMappingExposure",x.toneMappingExposure),Ue.needsLights&&Fu(nn,ds),ce&&W.fog===!0&&ne.refreshFogUniforms(nn,ce),ne.refreshMaterialUniforms(nn,W,k,$,p.state.transmissionRenderTarget[_.id]),Or.upload(I,El(Ue),nn,pe)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Or.upload(I,El(Ue),nn,pe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&gt.setValue(I,"center",N.center),gt.setValue(I,"modelViewMatrix",N.modelViewMatrix),gt.setValue(I,"normalMatrix",N.normalMatrix),gt.setValue(I,"modelMatrix",N.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Vt=W.uniformsGroups;for(let qt=0,na=Vt.length;qt<na;qt++){const si=Vt[qt];qe.update(si,Kt),qe.bind(si,Kt)}}return Kt}function Fu(_,F){_.ambientLightColor.needsUpdate=F,_.lightProbe.needsUpdate=F,_.directionalLights.needsUpdate=F,_.directionalLightShadows.needsUpdate=F,_.pointLights.needsUpdate=F,_.pointLightShadows.needsUpdate=F,_.spotLights.needsUpdate=F,_.spotLightShadows.needsUpdate=F,_.rectAreaLights.needsUpdate=F,_.hemisphereLights.needsUpdate=F}function Nu(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(_,F,V){const W=ae.get(_);W.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ae.get(_.texture).__webglTexture=F,ae.get(_.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,F){const V=ae.get(_);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};const Ou=I.createFramebuffer();this.setRenderTarget=function(_,F=0,V=0){P=_,b=F,R=V;let W=!0,N=null,ce=!1,xe=!1;if(_){const ye=ae.get(_);if(ye.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(ye.__webglFramebuffer===void 0)pe.setupRenderTarget(_);else if(ye.__hasExternalTextures)pe.rebindTextures(_,ae.get(_.texture).__webglTexture,ae.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const Be=_.depthTexture;if(ye.__boundDepthTexture!==Be){if(Be!==null&&ae.has(Be)&&(_.width!==Be.image.width||_.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(_)}}const Fe=_.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(xe=!0);const Oe=ae.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Oe[F])?N=Oe[F][V]:N=Oe[F],ce=!0):_.samples>0&&pe.useMultisampledRTT(_)===!1?N=ae.get(_).__webglMultisampledFramebuffer:Array.isArray(Oe)?N=Oe[V]:N=Oe,C.copy(_.viewport),L.copy(_.scissor),U=_.scissorTest}else C.copy(fe).multiplyScalar(k).floor(),L.copy(Le).multiplyScalar(k).floor(),U=ze;if(V!==0&&(N=Ou),Z.bindFramebuffer(I.FRAMEBUFFER,N)&&W&&Z.drawBuffers(_,N),Z.viewport(C),Z.scissor(L),Z.setScissorTest(U),ce){const ye=ae.get(_.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,ye.__webglTexture,V)}else if(xe){const ye=F;for(let Fe=0;Fe<_.textures.length;Fe++){const Oe=ae.get(_.textures[Fe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Fe,Oe.__webglTexture,V,ye)}}else if(_!==null&&V!==0){const ye=ae.get(_.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ye.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(_,F,V,W,N,ce,xe,Se=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=ae.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&xe!==void 0&&(ye=ye[xe]),ye){Z.bindFramebuffer(I.FRAMEBUFFER,ye);try{const Fe=_.textures[Se],Oe=Fe.format,Be=Fe.type;if(!J.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=_.width-W&&V>=0&&V<=_.height-N&&(_.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Se),I.readPixels(F,V,W,N,Re.convert(Oe),Re.convert(Be),ce))}finally{const Fe=P!==null?ae.get(P).__webglFramebuffer:null;Z.bindFramebuffer(I.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(_,F,V,W,N,ce,xe,Se=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=ae.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&xe!==void 0&&(ye=ye[xe]),ye)if(F>=0&&F<=_.width-W&&V>=0&&V<=_.height-N){Z.bindFramebuffer(I.FRAMEBUFFER,ye);const Fe=_.textures[Se],Oe=Fe.format,Be=Fe.type;if(!J.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Je),I.bufferData(I.PIXEL_PACK_BUFFER,ce.byteLength,I.STREAM_READ),_.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Se),I.readPixels(F,V,W,N,Re.convert(Oe),Re.convert(Be),0);const ot=P!==null?ae.get(P).__webglFramebuffer:null;Z.bindFramebuffer(I.FRAMEBUFFER,ot);const At=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Hf(I,At,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Je),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ce),I.deleteBuffer(Je),I.deleteSync(At),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,F=null,V=0){const W=Math.pow(2,-V),N=Math.floor(_.image.width*W),ce=Math.floor(_.image.height*W),xe=F!==null?F.x:0,Se=F!==null?F.y:0;pe.setTexture2D(_,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,xe,Se,N,ce),Z.unbindTexture()};const ku=I.createFramebuffer(),zu=I.createFramebuffer();this.copyTextureToTexture=function(_,F,V=null,W=null,N=0,ce=null){ce===null&&(N!==0?(ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=N,N=0):ce=0);let xe,Se,ye,Fe,Oe,Be,Je,ot,At;const pt=_.isCompressedTexture?_.mipmaps[ce]:_.image;if(V!==null)xe=V.max.x-V.min.x,Se=V.max.y-V.min.y,ye=V.isBox3?V.max.z-V.min.z:1,Fe=V.min.x,Oe=V.min.y,Be=V.isBox3?V.min.z:0;else{const sn=Math.pow(2,-N);xe=Math.floor(pt.width*sn),Se=Math.floor(pt.height*sn),_.isDataArrayTexture?ye=pt.depth:_.isData3DTexture?ye=Math.floor(pt.depth*sn):ye=1,Fe=0,Oe=0,Be=0}W!==null?(Je=W.x,ot=W.y,At=W.z):(Je=0,ot=0,At=0);const ht=Re.convert(F.format),Ue=Re.convert(F.type);let mt;F.isData3DTexture?(pe.setTexture3D(F,0),mt=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(pe.setTexture2DArray(F,0),mt=I.TEXTURE_2D_ARRAY):(pe.setTexture2D(F,0),mt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const tt=I.getParameter(I.UNPACK_ROW_LENGTH),Kt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ii=I.getParameter(I.UNPACK_SKIP_PIXELS),jt=I.getParameter(I.UNPACK_SKIP_ROWS),ds=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,pt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Fe),I.pixelStorei(I.UNPACK_SKIP_ROWS,Oe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Be);const gt=_.isDataArrayTexture||_.isData3DTexture,nn=F.isDataArrayTexture||F.isData3DTexture;if(_.isDepthTexture){const sn=ae.get(_),Vt=ae.get(F),qt=ae.get(sn.__renderTarget),na=ae.get(Vt.__renderTarget);Z.bindFramebuffer(I.READ_FRAMEBUFFER,qt.__webglFramebuffer),Z.bindFramebuffer(I.DRAW_FRAMEBUFFER,na.__webglFramebuffer);for(let si=0;si<ye;si++)gt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ae.get(_).__webglTexture,N,Be+si),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ae.get(F).__webglTexture,ce,At+si)),I.blitFramebuffer(Fe,Oe,xe,Se,Je,ot,xe,Se,I.DEPTH_BUFFER_BIT,I.NEAREST);Z.bindFramebuffer(I.READ_FRAMEBUFFER,null),Z.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(N!==0||_.isRenderTargetTexture||ae.has(_)){const sn=ae.get(_),Vt=ae.get(F);Z.bindFramebuffer(I.READ_FRAMEBUFFER,ku),Z.bindFramebuffer(I.DRAW_FRAMEBUFFER,zu);for(let qt=0;qt<ye;qt++)gt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,sn.__webglTexture,N,Be+qt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,sn.__webglTexture,N),nn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Vt.__webglTexture,ce,At+qt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Vt.__webglTexture,ce),N!==0?I.blitFramebuffer(Fe,Oe,xe,Se,Je,ot,xe,Se,I.COLOR_BUFFER_BIT,I.NEAREST):nn?I.copyTexSubImage3D(mt,ce,Je,ot,At+qt,Fe,Oe,xe,Se):I.copyTexSubImage2D(mt,ce,Je,ot,Fe,Oe,xe,Se);Z.bindFramebuffer(I.READ_FRAMEBUFFER,null),Z.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else nn?_.isDataTexture||_.isData3DTexture?I.texSubImage3D(mt,ce,Je,ot,At,xe,Se,ye,ht,Ue,pt.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(mt,ce,Je,ot,At,xe,Se,ye,ht,pt.data):I.texSubImage3D(mt,ce,Je,ot,At,xe,Se,ye,ht,Ue,pt):_.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ce,Je,ot,xe,Se,ht,Ue,pt.data):_.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ce,Je,ot,pt.width,pt.height,ht,pt.data):I.texSubImage2D(I.TEXTURE_2D,ce,Je,ot,xe,Se,ht,Ue,pt);I.pixelStorei(I.UNPACK_ROW_LENGTH,tt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Kt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ii),I.pixelStorei(I.UNPACK_SKIP_ROWS,jt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ds),ce===0&&F.generateMipmaps&&I.generateMipmap(mt),Z.unbindTexture()},this.initRenderTarget=function(_){ae.get(_).__webglFramebuffer===void 0&&pe.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?pe.setTextureCube(_,0):_.isData3DTexture?pe.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?pe.setTexture2DArray(_,0):pe.setTexture2D(_,0),Z.unbindTexture()},this.resetState=function(){b=0,R=0,P=null,Z.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const Tt=12,An=8,Vs=512;function g1(n){const e=[],t=[],i=new Float32Array(Tt);for(const a of n){const o=a.position.length/3,l=a.position,c=[1/0,1/0,1/0],h=[-1/0,-1/0,-1/0];for(let x=0;x<o;x++)for(let T=0;T<3;T++){const b=l[x*3+T];b<c[T]&&(c[T]=b),b>h[T]&&(h[T]=b)}o||(c.fill(0),h.fill(0));const u=[(c[0]+h[0])/2,(c[1]+h[1])/2,(c[2]+h[2])/2],d=Math.max(h[0]-c[0],h[1]-c[1],h[2]-c[2],1)/2/32760,f=new Int16Array(o*An),g=new Uint32Array(o);let v=4;for(;1<<v<o*2;)v++;const m=1<<v,p=m-1,A=new Int32Array(m).fill(-1);let y=0;for(const[,x,T]of a.ranges){const b=e.length/Tt;let R=-1;for(let P=x;P<x+T;P++){for(let Q=0;Q<4;Q++)i[Q]=a.look[P*4+Q];for(let Q=0;Q<3;Q++)i[4+Q]=a.paint[P*3+Q],i[8+Q]=a.frame[P*3+Q];i[7]=a.cellv[P*4+1],i[11]=0;const S=Q=>{for(let re=0;re<Tt;re++)if(e[Q*Tt+re]!==i[re])return!1;return!0};if(R<0||!S(R)){R=-1;for(let Q=b;Q<e.length/Tt;Q++)if(S(Q)){R=Q;break}if(R<0){R=e.length/Tt;for(let Q=0;Q<Tt;Q++)e.push(i[Q])}}const w=Math.round((l[P*3]-u[0])/d),C=Math.round((l[P*3+1]-u[1])/d),L=Math.round((l[P*3+2]-u[2])/d),U=Math.round(a.normal[P*3]*32767),G=Math.round(a.normal[P*3+1]*32767),z=Math.round(a.normal[P*3+2]*32767),H=(R&65535)-32768,$=a.cellv[P*4]+16*(R>>>16);let k=Math.imul(w,73856093)^Math.imul(C,19349663)^Math.imul(L,83492791)^Math.imul(U,2654435761)^Math.imul(G,40503)^Math.imul(z,1597334677)^Math.imul(R,374761393);for(k=(k^k>>>15)&p;;){const Q=A[k];if(Q<0){A[k]=y;const fe=y*An;f[fe]=w,f[fe+1]=C,f[fe+2]=L,f[fe+3]=H,f[fe+4]=U,f[fe+5]=G,f[fe+6]=z,f[fe+7]=$,g[P]=y++;break}const re=Q*An;if(f[re]===w&&f[re+1]===C&&f[re+2]===L&&f[re+3]===H&&f[re+4]===U&&f[re+5]===G&&f[re+6]===z&&f[re+7]===$){g[P]=Q;break}k=k+1&p}}}t.push({vertex:f.slice(0,y*An),index:y>65535?g:new Uint16Array(g),at:u,step:d,box:a.box,lo:c,hi:h,ranges:a.ranges})}const s=Math.max(1,Math.ceil(e.length/Tt/Vs)),r=new Float32Array(s*Vs*Tt);return r.set(e),{blocks:t,looks:r}}function v1(n,e,t,i){const s={position:new Float32Array(i*3),normal:new Float32Array(i*3),cellv:new Float32Array(i*4),look:new Float32Array(i*4),paint:new Float32Array(i*3),frame:new Float32Array(i*3),start:0,count:i};for(let r=0;r<i;r++){const a=n.vertex,o=n.index[t+r]*An,l=a[o+7],c=(a[o+3]+32768+65536*(l>>>4))*Tt;for(let h=0;h<3;h++)s.position[r*3+h]=n.at[h]+a[o+h]*n.step,s.normal[r*3+h]=a[o+4+h]/32767,s.paint[r*3+h]=e[c+4+h],s.frame[r*3+h]=e[c+8+h];for(let h=0;h<4;h++)s.look[r*4+h]=e[c+h];s.cellv[r*4]=l&15,s.cellv[r*4+1]=e[c+7],s.cellv[r*4+2]=63}return s}function x1(n,e,t,i){const s=new Uint32Array(i),r=n.vertex;let a=1/0,o=-1,l=1/0,c=-1;for(let u=0;u<i;u++){const d=n.index[t+u],f=r[d*An+3]+32768+65536*(r[d*An+7]>>>4);s[u]=d,d<a&&(a=d),d>o&&(o=d),f<l&&(l=f),f>c&&(c=f)}const h=r.slice(a*An,(o+1)*An);for(let u=0;u<i;u++)s[u]=s[u]-a;for(let u=0;u<h.length;u+=An){const d=h[u+3]+32768+65536*(h[u+7]>>>4)-l;h[u+3]=(d&65535)-32768,h[u+7]=(h[u+7]&15)+16*(d>>>16)}return{vertex:h,index:s,at:n.at,step:n.step,looks:e.slice(l*Tt,(c+1)*Tt)}}const Au=Vs*Tt,Xc=65536;let Ls=8,kr=new Float32Array(Ls*Au),Ga=0,Go=!1;const Va=new Map,qc=[];function Mu(){const n=new ei(kr,Vs*(Tt/4),Ls,It,Gt);return Go=!1,n.onUpdate=()=>{Go=!0},n.needsUpdate=!0,n}const Cs={value:Mu()};function Qv(n,e){const t=n.subarray(e*Tt,(e+1)*Tt),i=t.join(),s=Va.get(i);if(s!==void 0)return s;const r=Ga%Xc;if(Ga>=Xc&&Va.delete(qc[r]),Ga++,r>=Ls*Vs){Ls*=2;const a=new Float32Array(Ls*Au);a.set(kr),kr=a,Cs.value.dispose(),Cs.value=Mu()}return kr.set(t,r*Tt),Go&&Cs.value.addUpdateRange(r*Tt,Tt),Cs.value.needsUpdate=!0,Va.set(i,r),qc[r]=i,r}function w1(n){if(!n.rows)return n;const e=new Int32Array(n.rows.length/Tt);for(let t=0;t<e.length;t++)e[t]=Qv(n.rows,t)-32768;for(const{q:t}of n.cells.values())for(let i=3;i<t.length;i+=4)t[i]=e[t[i]+32768];return delete n.rows,n}const Su=9e3,Vo=256,zr=32,Kv=(n,e,t,i)=>{let s=Math.imul(n+1,374761393)^Math.imul(e+7,668265263)^Math.imul(t+13,2147483629)^Math.imul(i+3,1274126177);return s=Math.imul(s^s>>>13,1274126177),s=Math.imul(s^s>>>16,2246822519),s^=s>>>13,(s>>>0)/4294967296},Yc=n=>n*n*n*(n*(n*6-15)+10),Bn=(n,e)=>n>=0&&n<e?n:(n%e+e)%e,Qc=new Map,vl=(n,e,t)=>{const i=n*4096+e*4+t;let s=Qc.get(i);if(!s){const r=t===3?n*n*n:n*n;s=new Float32Array(r*t);for(let a=0;a<r;a++)for(let o=0;o<t;o++)s[a*t+o]=Kv(a%n,Math.floor(a/n)%n,Math.floor(a/(n*n))+17*o,e);Qc.set(i,s)}return s};function ji(n,e,t,i){const s=vl(t,i,1),r=n*t,a=e*t,o=Math.floor(r),l=Math.floor(a),c=Yc(r-o),h=Yc(a-l),u=Bn(o,t),d=Bn(o+1,t),f=Bn(l,t)*t,g=Bn(l+1,t)*t,v=s[u+f],m=s[u+g];return(v+(s[d+f]-v)*c)*(1-h)+(m+(s[d+g]-m)*c)*h}function Cr(n,e,t,i){const s=vl(t,i,2),r=n*t,a=e*t,o=Math.floor(r),l=Math.floor(a);let c=1;for(let h=l-1;h<=l+1;h++)for(let u=o-1;u<=o+1;u++){const d=(Bn(u,t)+Bn(h,t)*t)*2,f=u+s[d]-r,g=h+s[d+1]-a,v=f*f+g*g;v<c&&(c=v)}return 1-Math.sqrt(c)}const Ms=(n,e,t,i,s)=>{let r=0,a=.5,o=0;for(let l=0;l<i;l++)r+=a*ji(n,e,t,s+l),o+=a,a*=.5,t*=2;return r/o};function jv(n){let e=1/0,t=-1/0;for(const a of n)a<e&&(e=a),a>t&&(t=a);const i=1024,s=new Uint32Array(i+1),r=(i-1)/Math.max(1e-9,t-e);for(const a of n)s[Math.floor((a-e)*r)+1]++;for(let a=1;a<=i;a++)s[a]+=s[a-1];return n.map(a=>{const o=(a-e)*r,l=Math.floor(o);return(s[l]+(s[l+1]-s[l])*(o-l))/n.length})}function Zv(n=Vo){const e=[0,1,2,3].map(()=>new Float32Array(n*n));for(let s=0;s<n;s++)for(let r=0;r<n;r++){const a=r/n,o=s/n,l=s*n+r,c=a+.02*(ji(a,o,9,50)-.5),h=o+.02*(ji(a,o,9,51)-.5),u=.55*Cr(c,h,7,3)+.3*Cr(c,h,15,4)+.15*Cr(c,h,31,5);e[0][l]=u*.62+.6*Ms(a,o,3,3,10),e[1][l]=.7*Ms(c,h,5,5,20)+.3*Cr(c,h,11,24);const d=o+.06*(ji(a,o,4,31)-.5);e[2][l]=(.5*ji(a/4,d,24,32)+.3*ji(a/2,d,48,33)+.2*Ms(a,o,4,3,34))*(.4+.6*Ms(a,o,3,2,35)),e[3][l]=Ms(a,o,16,4,40)}const t=e.map(jv),i=new Uint8Array(n*n*4);for(let s=0;s<n*n;s++)for(let r=0;r<4;r++)i[s*4+r]=Math.round(255*Math.min(1,t[r][s]));return i}function Jv(n=zr){const e=new Uint8Array(n*n*n*2),t=(i,s,r,a,o)=>{const l=vl(a,o,3),c=i*a,h=s*a,u=r*a,d=Math.floor(c),f=Math.floor(h),g=Math.floor(u);let v=1;for(let m=g-1;m<=g+1;m++)for(let p=f-1;p<=f+1;p++)for(let A=d-1;A<=d+1;A++){const y=(Bn(A,a)+(Bn(p,a)+Bn(m,a)*a)*a)*3,x=A+l[y]-c,T=p+l[y+1]-h,b=m+l[y+2]-u,R=x*x+T*T+b*b;R<v&&(v=R)}return Math.sqrt(v)};for(let i=0;i<n;i++)for(let s=0;s<n;s++)for(let r=0;r<n;r++){const a=(i*n*n+s*n+r)*2,o=r/n,l=s/n,c=i/n;e[a]=Math.round(255*(.7*t(o,l,c,4,60)+.3*t(o,l,c,8,64))),e[a+1]=Math.round(255*t(o,l,c,9,70))}return e}const Fn={uCloudMap:{value:null},uCloudAt:{value:new Ie(0,0,1/Su,0)},uCloudSun:{value:new Ie(0,0,1200,0)}},$v=`
  uniform sampler2D uCloudMap;
  uniform vec4 uCloudAt;
  uniform vec4 uCloudSun;
  float cloudShade(vec3 wp) {
    if (uCloudAt.w < 0.004) return 1.0;
    vec2 q = wp.xz + uCloudSun.xy * max(uCloudSun.z - wp.y, 0.0);
    float m = textureLod(uCloudMap, q * uCloudAt.z + uCloudAt.xy, 0.0).r;
    return 1.0 - uCloudAt.w * smoothstep(-0.06, 0.22, m - 1.0 + uCloudSun.w);
  }
`,ex="varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",tx=`
  vec2 domeUv(vec3 d) { return vec2(atan(d.z, d.x) * 0.15915494, pow(clamp(asin(clamp(d.y, 0.0, 1.0)) * 0.63661977, 0.0, 1.0), 0.625)); }
`,nx=`
  precision highp sampler3D;
  varying vec2 vUv;
  uniform sampler2D uCloudMap;
  uniform sampler3D uVol;
  uniform vec4 uCloudAt;
  uniform vec3 uEye;      // the camera: x, z metres, y its height
  uniform vec3 uSunDir;
  uniform vec4 uShape;    // cover, deck, base (m), thickness (m)
  uniform float uGloom;
  uniform float uTurn;    // seconds: the lumps turn over
  uniform int uSteps;
  // how thick the cloud over a place is, 0..1: heaps where the map is above 1 − cover, a deck everywhere. The map is read
  // twice, at sizes that share no period, or the heaps stand in rows to the horizon
  float thick(vec2 p) {
    vec2 q = p * uCloudAt.z + uCloudAt.xy;
    vec4 m = mix(textureLod(uCloudMap, q, 0.0), textureLod(uCloudMap, q.yx * 0.37 + 0.31, 0.0), vec4(0.22, 0.4, 0.5, 0.5));
    float heap = clamp((m.r - 1.0 + uShape.x) / max(0.3, 0.75 * uShape.x), 0.0, 1.0);
    return mix(heap, 0.35 + 0.65 * m.g, uShape.y);
  }
  // density at height h (0 the base, 1 the top of the tallest) under a field t
  float dens(vec3 p, float h, float t) {
    vec3 q = p + vec3(0.0, -uTurn * 1.5, 0.0);
    vec2 n = textureLod(uVol, q / 1500.0, 0.0).rg;
    float n2 = textureLod(uVol, q / 430.0, 0.0).r, n3 = textureLod(uVol, q / 170.0, 0.0).g;
    float lump = n.r * 0.45 + n.g * 0.2 + n2 * 0.3 + n3 * 0.16;
    // a heap: flat below, domed above; a deck: a ragged underside, the lower the darker the weather
    // a small one is low as well as narrow: all of one height, the small ones stood as fir trees
    float own = h / (0.15 + 0.85 * min(1.0, 0.9 * t));
    float heap = pow(t, 0.4) * 1.2 - own * own * 0.95 - lump * mix(0.9, 0.42, t);
    float hang = (1.0 - t) * mix(0.3, 0.75, uGloom);
    float lid = smoothstep(hang, hang + 0.3, h + (0.45 - lump) * mix(0.35, 0.8, uGloom)) * 0.55 - 0.02;
    return clamp(mix(heap * smoothstep(0.0, 0.06, h), lid, uShape.y), 0.0, 1.0);
  }
  void main() {
    float el = pow(vUv.y, 1.6) * 1.5707963, az = vUv.x * 6.2831853;
    float sinE = max(sin(el), 0.004);
    vec3 dir = vec3(cos(az) * cos(el), sinE, sin(az) * cos(el));
    // to the base and to the top over a round earth; a camera near the clouds' height keeps them over it
    float lift = max(uShape.z - uEye.y, uShape.z * 0.4), R = 6.371e6;
    float rs = R * sinE, s0 = 2.0 * R * lift / (rs + sqrt(rs * rs + 2.0 * R * lift)), s1 = 2.0 * R * (lift + uShape.w) / (rs + sqrt(rs * rs + 2.0 * R * (lift + uShape.w)));
    s1 = min(s1, s0 + 9000.0);
    float ds = (s1 - s0) / float(uSteps);
    // light in the cloud: thick heaps, a deck thinner a metre
    float sigma = mix(0.02, 0.008, uShape.y);
    vec2 acc = vec2(0.0); float tr = 1.0, far = 0.0;
    vec3 sd = normalize(vec3(uSunDir.x, max(uSunDir.y, 0.03), uSunDir.z));
    for (int i = 0; i < 64; i++) {
      if (i >= uSteps || tr < 0.02) break;
      float s = s0 + (float(i) + 0.5) * ds;
      float y = dir.y * s + s * s * 0.5 / R;
      float h = clamp((y - lift) / uShape.w, 0.0, 1.0);
      vec3 p = vec3(uEye.x + dir.x * s, y, uEye.z + dir.z * s);
      float t = thick(p.xz);
      if (t <= 0.0) continue;
      float d = dens(p, h, t);
      if (d <= 0.0) continue;
      // toward the sun: what of the field stands above this height, farther each time
      float tau = 0.0, l = 70.0;
      for (int j = 0; j < 3; j++) {
        vec3 q = p + sd * l;
        float hq = (q.y - lift) / uShape.w;
        if (hq < 1.0) tau += max(thick(q.xz) * 1.1 - pow(max(hq, 0.0), 0.75), 0.0) * l * 0.9;
        l *= 2.6;
      }
      tau *= sigma;
      float sun = 0.72 * exp(-tau) + 0.28 * exp(-tau * 0.2);
      // the sky's light comes down through what is above, and a little up from below
      float over = max(t - h, 0.0);
      float amb = mix(0.42 + 0.58 * h, exp(-over * mix(1.7, 3.0, uGloom)) * (1.0 - 0.45 * uGloom * (1.0 - h)), uShape.y);
      float a = 1.0 - exp(-d * sigma * ds);
      acc += vec2(sun, amb) * a * tr;
      far += s * a * tr;
      tr *= 1.0 - a;
    }
    // premultiplied by the cover; how far, in 60 km
    gl_FragColor = vec4(acc, clamp(far / 60000.0, 0.0, 1.0), 1.0 - tr);
  }
`;class xi{constructor(e,t,i){this.w=e,this.h=t,this.steps=i;const s=new ei(Zv(),Vo,Vo,It,wt);s.wrapS=s.wrapT=Mi,s.magFilter=Mt,s.minFilter=Ln,s.generateMipmaps=!0,s.needsUpdate=!0,Fn.uCloudMap.value=s;const r=new Oh(Jv(),zr,zr,zr);r.format=Kr,r.type=wt,r.wrapS=r.wrapT=r.wrapR=Mi,r.magFilter=r.minFilter=Mt,r.unpackAlignment=1,r.needsUpdate=!0,this.rts=[0,1,2].map(()=>{const o=new ct(e,t,{depthBuffer:!1,magFilter:Mt,minFilter:Mt,generateMipmaps:!1});return o.texture.wrapS=Mi,o.texture.wrapT=jn,o}),this.mat=new at({vertexShader:ex,fragmentShader:nx,depthTest:!1,depthWrite:!1,blending:bt,uniforms:{uCloudMap:Fn.uCloudMap,uVol:{value:r},uCloudAt:{value:new Ie},uEye:{value:new D},uSunDir:{value:new D(0,1,0)},uShape:{value:new Ie(0,0,1200,900)},uGloom:{value:0},uTurn:{value:0},uSteps:{value:i}}});const a=new Ct(new us(2,2),this.mat);a.frustumCulled=!1,this.scene.add(a),this.show()}rts;mat;scene=new Ci;cam=new qs(-1,1,1,-1,0,1);older=0;strip=0;k=1;hold=0;uniforms={uDomeA:{value:null},uDomeB:{value:null},uDomeK:{value:1}};static STRIPS=48;static SECONDS=1.2;show(){this.uniforms.uDomeA.value=this.rts[this.older].texture,this.uniforms.uDomeB.value=this.rts[(this.older+1)%3].texture,this.uniforms.uDomeK.value=this.k}take(e,t,i,s){const r=this.mat.uniforms;r.uShape.value.set(e.cover,e.deck,e.base,e.thickness),r.uGloom.value=e.gloom,r.uEye.value.copy(t),r.uSunDir.value.copy(i),r.uCloudAt.value.copy(Fn.uCloudAt.value),r.uTurn.value=s}draw(e,t,i,s){const r=e.getRenderTarget(),a=e.autoClear,o=Math.round(i/xi.STRIPS*this.h),l=Math.round(s/xi.STRIPS*this.h);e.autoClear=!1,t.scissorTest=!0,t.scissor.set(0,o,this.w,l-o),t.viewport.set(0,0,this.w,this.h),e.setRenderTarget(t),e.render(this.scene,this.cam),e.setRenderTarget(r),e.autoClear=a}whole(e,t,i,s,r){this.take(t,i,s,r),this.draw(e,this.rts[(this.older+1)%3],0,xi.STRIPS),this.k=1,this.strip=0,this.show()}update(e,t,i,s,r,a,o){if(this.hold=i?1.5:this.hold-t,this.hold<=0)return;const l=xi.STRIPS,c=Math.min(t,.1)/xi.SECONDS;if(this.k=Math.min(1,this.k+c),this.strip===0&&this.take(s,r,a,o),this.strip<l){const h=Math.min(l,this.strip+Math.max(1,Math.round(c*l)));this.draw(e,this.rts[(this.older+2)%3],this.strip,h),this.strip=h}this.strip>=l&&this.k>=1&&(this.older=(this.older+1)%3,this.k=0,this.strip=0),this.show()}dispose(){for(const e of this.rts)e.dispose();this.mat.dispose()}}const $t=n=>({cover:0,gloom:0,fog:.05,rain:0,snow:0,sand:0,wet:0,lying:0,wind:3,gust:.2,thunder:0,...n}),bu={clear:$t({fog:.02}),fair:$t({cover:.42,fog:.05,wind:4}),haze:$t({cover:.15,fog:.4}),fog:$t({cover:.7,gloom:.15,fog:.78,wet:.12,wind:2}),overcast:$t({cover:1,gloom:.35,fog:.3,wind:5,gust:.3}),drizzle:$t({cover:1,gloom:.4,fog:.42,rain:.25,wet:.6,wind:4}),rain:$t({cover:1,gloom:.55,fog:.22,rain:.7,wet:1,wind:8,gust:.4}),thunderstorm:$t({cover:1,gloom:.95,fog:.12,rain:1,wet:1,wind:15,gust:.8,thunder:7}),flurries:$t({cover:.8,gloom:.2,fog:.15,snow:.2,lying:.25,wind:3,gust:.4}),snow:$t({cover:1,gloom:.3,fog:.2,snow:.65,lying:.85,wind:4,gust:.3}),blizzard:$t({cover:1,gloom:.4,fog:.62,snow:1,lying:1,wind:18,gust:.7}),sandstorm:$t({cover:.5,gloom:.3,fog:.5,sand:1,wind:17,gust:.7})},xl={cover:5,gloom:5,fog:5,rain:3,snow:4,sand:4,wet:9,lying:22,wind:4,gust:4,thunder:3},ix={...xl,wet:40,lying:45},sx=new Set(["rain","snow","thunder","wet","lying"]),rx=Object.keys(xl);function ax(n,e,t){let i=!1;for(const s of rx){const r=e[s]-n[s];if(Math.abs(r)<.001){n[s]=e[s];continue}const a=r>0&&sx.has(s)?Math.max(.02,Math.min(1,(n.cover-.35)/.4)):1;n[s]+=r*(1-Math.exp(-t*a/(r>0?xl[s]:ix[s]))),i=!0}return i}function Kc(n){return n<.15?"clear":n<.4?"haze":n<.65?"fog":n<.85?"overcast":"rain"}function jc(n){const e=Math.max(0,Math.min(1,n)),t=Math.max(0,(e-.45)/.55),i=Math.max(0,(e-.6)/.4);return $t({cover:t>0?.55+.45*Math.min(1,t*1.6):0,gloom:t*.55,fog:e<=.6?e*1.3:.78-.63*Math.min(1,(e-.6)/.4),rain:Math.max(0,(e-.72)/.28)*.8,wet:i,wind:3+5*i,gust:.2+.2*i})}const Zc=n=>typeof n=="string"&&Object.hasOwn(bu,n),pi={uWet:{value:0},uSnow:{value:0},uRain:{value:0},uFlash:{value:0},uSkyTime:{value:0},uSand:{value:0},uWindDir:{value:[.94,.34]}},ox=20,y1=[1,.22,.34,1],A1=[.75,.25,.3,2],M1=[.62,.38,.5,3],S1=[.55,.06,.1,0],b1=[0,.2,.5,0],lx=n=>n.userData.wx??(n.metalness>=.25?[1,.06,.1,0]:[1,.34,.42,0]),wi=ox,cx=`
  uniform float uWet, uSnow, uRain, uSkyTime, uSand;
  uniform vec2 uWindDir;
  uniform vec4 uWx;
  uniform vec4 uWxStep[${wi}];
  uniform vec4 uWxStepAt;
  // the ground's place in the street, from its own shader: code, metres along, metres across, how much of it shows
  vec4 gWxStreet = vec4(0.0);
  // for the lights: how much of the pixel is a water mirror, how much is snow, and the wet film's gloss (strength, width)
  float gWxMirror = 0.0, gWxSnow = 0.0;
  vec2 gWxGloss = vec2(0.0);
  // a window's ledges with snow on them, and the stains that run from its sill's ends (wxWindow)
  float gWxLie = 0.0, gWxDrip = 0.0;
  // what is left of a thing's own light under the snow
  float gWxShine = 1.0;

  float wxh(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  vec2 wxh2(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
  // a noise and its slope (per unit of p), for a bump with no second sample
  vec3 wxnd(vec2 p) {
    vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0), du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
    float a = wxh(i), b = wxh(i + vec2(1, 0)), c = wxh(i + vec2(0, 1)), d = wxh(i + vec2(1, 1)), k = a - b - c + d;
    return vec3(a + (b - a) * u.x + (c - a) * u.y + k * u.x * u.y, du * (vec2(b - a, c - a) + k * u.yx));
  }
  float wxn(vec2 p) { return wxnd(p).x; }
  // 1 while a thing sz metres big is bigger than a pixel fw metres wide, 0 where it is not
  float wxa(float fw, float sz) { return 1.0 - smoothstep(0.2, 0.6, fw / sz); }
  // 1 between a and b, soft over e at each end
  float wxb(float x, float a, float b, float e) { return smoothstep(a - e, a + e, x) * (1.0 - smoothstep(b - e, b + e, x)); }
  float wxCover(float f, float a, float w) { float x = clamp((a * (1.0 + w) - f) / w, 0.0, 1.0); return x * x * (3.0 - 2.0 * x); }
  // which places take it first: patches of three metres broken at one, a third and a tenth of one, each turned from the
  // last (the lattice of a value noise shows else) and gone to its average before it is a pixel; spread to fill 0..1
  float wxPatch(vec2 p, float fw) {
    const mat2 T = mat2(0.8, 0.6, -0.6, 0.8);
    p = mat2(0.91, 0.41, -0.41, 0.91) * p; // off the walls' own directions: a roof's patches in rows read as tiles
    float f = mix(0.5, wxn(p * 0.31), wxa(fw, 2.2)) * 0.44;
    p = T * p; f += mix(0.5, wxn(p * 0.83 + 13.0), wxa(fw, 1.2)) * 0.27;
    p = T * p; f += mix(0.5, wxn(p * 2.7 + 5.0), wxa(fw, 0.37)) * 0.17;
    p = T * p; f += mix(0.5, wxn(p * 8.3 + 9.0), wxa(fw, 0.12)) * 0.12;
    return clamp((f - 0.24) / 0.52, 0.0, 1.0);
  }
  // a cover's softness: a dusting is thin everywhere rather than whole in spots, and where the patches are smaller than a
  // pixel the share of the ground covered is what shows
  float wxFine(float f, float a) { return f * mix(0.55, 1.0, smoothstep(0.0, 0.6, a)); }
  float wxSoft(float a, float fw, float sz) { return mix(1.1, 0.4, smoothstep(0.1, 0.7, a) * wxa(fw, sz)); }
  // raindrops' rings on standing water: the slope they give it. Two sets of cells, a drop at a time in each at a place that
  // changes, as many at work as it rains
  vec2 wxRings(vec2 p) {
    vec2 g = vec2(0.0);
    for (int i = 0; i < 2; i++) {
      vec2 q = p * (i == 0 ? 2.3 : 3.7) + float(i) * 17.3, c = floor(q);
      vec2 h = wxh2(c + 3.0);
      float t = uSkyTime * (i == 0 ? 1.4 : 1.9) + h.x * 7.0, k = floor(t), a = t - k;
      vec2 d = fract(q) - 0.32 - 0.36 * wxh2(c + mod(k, 61.0) * 1.7);
      float r = length(d) + 1e-4, x = (r - 0.34 * a) * 26.0;
      g += d / r * sin(x) * exp(-x * x * 0.16) * (1.0 - a) * (1.0 - a) * smoothstep(h.y - 0.1, h.y + 0.1, uRain * 1.15 - 0.05);
    }
    return g;
  }
  // snow's colour: a blue white, greyed by what has been through it
  vec3 wxSnowCol(float dirt) { return mix(vec3(0.80, 0.835, 0.885), vec3(0.34, 0.325, 0.31), dirt); }
  vec3 wxView(vec3 n) { return (viewMatrix * vec4(n, 0.0)).xyz; }

  // ---- the kaiju's prints: how deep at p, and the slope of the snow there. A sole and three toes, pressed in with a rim
  float wxPrints(vec2 p, inout vec2 g) {
    if (uWxStepAt.w <= 0.0) return 0.0;
    vec2 o = p - uWxStepAt.xy;
    if (dot(o, o) > uWxStepAt.z * uWxStepAt.z) return 0.0;
    float deep = 0.0;
    for (int i = 0; i < ${wi}; i++) {
      vec4 s = uWxStep[i];
      vec2 d = p - s.xy;
      float R = s.z;
      if (R <= 0.0 || dot(d, d) > 4.0 * R * R) continue;
      float h = floor(s.w) * 0.0245436926, fade = fract(s.w) * 1.01;
      vec2 f = vec2(cos(h), sin(h)), q = vec2(dot(d, f), dot(d, vec2(-f.y, f.x))) / R;
      float e = length(q * vec2(0.86, 1.18));
      vec2 t = vec2(q.x - 0.95, abs(q.y) - 0.52);
      e = min(e, min(length(t * vec2(1.7, 2.6)) + 0.12, length((q - vec2(1.16, 0.0)) * vec2(1.7, 2.7)) + 0.12));
      float in1 = (1.0 - smoothstep(0.84, 1.0, e)) * fade;
      g += normalize(d + 1e-4) * wxb(e, 0.82, 1.0, 0.1) * fade * 0.6 - normalize(d + 1e-4) * wxb(e, 1.06, 1.26, 0.12) * fade * 0.22;
      deep = max(deep, in1);
    }
    return deep;
  }

  // ---- the ground ----
  // p the sim's plan (x, −z), paved 0..1, up the terrain's own normal's height, fw metres a pixel. N: the world normal
  void wxGround(vec2 p, float paved, float up, float fw, inout vec3 col, inout float rough, inout vec3 N) {
    float code = floor(gWxStreet.x + 0.5), along = gWxStreet.y, acr = gWxStreet.z, vis = gWxStreet.w;
    float f = wxPatch(p, fw);
    // where in the street: the kerb's gutter, the wheels' two paths a lane, the walked part of a sidewalk, how it is used
    float kerb = 0.0, wheel = 0.0, travel = 0.0, walk = 0.0, bank = 0.0, used = 0.0, nl = wxn(vec2(along * 0.11, 3.7));
    if (code > 15.5 && code < 149.5) {
      float v = code - 16.0, grp = floor(v / 32.0); v -= grp * 32.0;
      float lanes = floor(v / 4.0) + 1.0; v -= (lanes - 1.0) * 4.0;
      float one = floor(v / 2.0), parked = v - one * 2.0;
      float hw = max(1.5, (lanes * 3.3 + parked * 4.8) * 0.5), tw = hw - parked * 2.4, a = abs(acr), e = 0.06 + fw * 0.5;
      float lane = (one > 0.5 ? acr + tw : a) / 3.3 + 0.1 * (nl - 0.5), lf = fract(lane), le = 0.045 + fw * 0.15;
      travel = 1.0 - smoothstep(tw - 0.35 - e, tw + 0.05 + e, a);
      wheel = mix(max(wxb(lf, 0.13, 0.33, le), wxb(lf, 0.67, 0.87, le)), 0.42, smoothstep(0.45, 1.3, fw)) * travel;
      used = 0.72 + 0.1 * grp;
      float lip = 0.7 + 0.7 * wxn(vec2(along * 0.45, 9.0 + step(0.0, acr)));
      kerb = smoothstep(hw - 1.3, hw - 0.2, a) * (1.0 - smoothstep(hw, hw + 0.12 + fw, a));
      bank = smoothstep(hw - lip - e, hw - 0.25, a) * (1.0 - smoothstep(hw + 0.35, hw + 0.55 + e, a));
      float sa = a - hw - 0.2;
      walk = wxb(sa, 0.95 + 0.5 * (nl - 0.5), 2.1 + 0.7 * (nl - 0.5), 0.28 + 0.5 * fw);
    } else if (code > 11.5 && code < 12.5 || code > 6.5 && code < 7.5) { travel = 1.0; used = 0.8; wheel = 0.42 + 0.35 * (wxn(p * 0.5) - 0.5); }
    else if (code > 7.5 && code < 9.5) walk = 1.0 - smoothstep(0.3, 0.75 + fw, abs(acr) + 0.3 * (nl - 0.5));
    else if (code > 149.5 && code < 169.5) { travel = 1.0; bool apron = code > 157.5 && code < 161.5; used = apron ? 0.45 : 0.95; wheel = apron ? 0.4 * wxn(p * 0.07) : 0.85; }
    kerb *= vis; wheel *= vis; travel *= vis; walk *= vis; bank *= vis;
    float level = smoothstep(0.982, 0.997, up);

    if (uWet > 0.0) {
      float in1 = min(1.0, uWet * 6.0);
      // wetting and drying are uneven: the hollows and the gutters first and last
      float damp = smoothstep(0.0, 1.0, uWet * 1.75 - 0.75 * f + 0.2 * kerb * in1) * in1;
      // water stands in the low noise, along the kerbs, in the wheels' ruts; none of it on a hill
      float e = 0.1 + 0.3 * smoothstep(0.3, 2.5, fw);
      float d = uWet * 0.33 + (0.36 * kerb + 0.12 * wheel) * uWet * uWet - 0.16 * (1.0 - paved);
      float pool = smoothstep(0.0, e, d - f) * level * mix(0.55, 1.0, paved) * in1;
      col *= 1.0 - damp * mix(0.24, 0.46, paved);
      col *= 1.0 - 0.22 * pool;
      rough = mix(rough, mix(0.72, 0.36, paved), damp);
      rough = mix(rough, 0.035 + 0.09 * uRain * smoothstep(0.02, 0.2, fw), pool);
      N = normalize(mix(N, vec3(0.0, 1.0, 0.0), pool));
      float near = wxa(fw, 0.17) * uRain;
      if (near > 0.0) { vec2 r = wxRings(p) * near * (0.05 * damp * paved + 0.3 * pool); N = normalize(N + vec3(r.x, 0.0, -r.y)); }
      gWxMirror = max(pool, 0.4 * damp * paved);
      gWxGloss = vec2(damp * paved * mix(0.55, 1.0, pool), mix(0.2, 0.06 + 0.05 * uRain, pool));
    }
    if (uSnow > 0.0) {
      float s = uSnow, sl = smoothstep(0.55, 0.8, up);
      // where people and wheels have been: worn through to wet paving, and the wheels' marks drawn out along the road
      float worn = min(1.0, s * 1.8) * (used * (0.16 * travel + 0.7 * wheel) + 0.5 * walk);
      float a = mix(pow(s, 0.72), s * 0.97, paved) - worn;
      float heap = bank * smoothstep(0.3, 0.75, s);
      a = mix(a, 1.1, heap);
      float fs = mix(f, 0.5 * f + 0.5 * mix(0.5, wxn(vec2(along * 0.35, acr * 2.7) + 21.0), wxa(fw, 0.4)), travel * step(15.5, code));
      float cov = wxCover(wxFine(fs, a), a, mix(wxSoft(a, fw, 1.6), 0.3, heap)) * sl;
      // the wet between: melt on what is bare
      float melt = min(1.0, s * 3.0) * paved * (1.0 - cov);
      col *= 1.0 - 0.38 * melt * (1.0 - 0.6 * min(1.0, uWet));
      rough = mix(rough, 0.5, melt);
      float dirt = clamp(0.75 * travel * used + heap * (0.18 + 0.5 * wxn(p * 1.3)) + 0.3 * walk + 0.25 * (1.0 - cov) * paved, 0.0, 0.85) * paved;
      // it lies in low drifts, in lumps where it was ploughed
      vec3 b1 = wxnd(p * 0.42 + 31.0), b2 = wxnd(p * 2.1) * wxa(fw, 0.47);
      vec2 g = b1.yz * 0.1 * s + b2.yz * (0.05 + 0.32 * heap);
      float print = wxPrints(p, g) * min(1.0, s * 2.5);
      cov *= 1.0 - 0.45 * print * (1.0 - 0.6 * s);
      vec3 sn = wxSnowCol(dirt) * (0.94 + 0.12 * b1.x) * (1.0 - 0.16 * print);
      col = mix(col, sn, cov);
      rough = mix(rough, 0.78, cov);
      N = normalize(mix(N, normalize(vec3(-g.x, 1.0, g.y) + vec3(N.x, 0.0, N.z)), cov));
      gWxMirror *= 1.0 - cov; gWxGloss.x *= 1.0 - cov;
      gWxGloss = mix(gWxGloss, vec2(0.3, 0.16), melt * step(gWxGloss.x, 0.3));
      gWxSnow = cov * (1.0 - 0.6 * dirt);
    }
    if (uSand > 0.0) {
      // sand drifts to the kerbs and lies in what is low; the wheels keep their paths swept
      float a = uSand * (0.55 - 0.4 * wheel - 0.15 * walk) + 0.5 * uSand * kerb;
      float c = wxCover(f, max(0.0, a), 0.55) * (0.25 + 0.55 * paved) * smoothstep(0.5, 0.8, up);
      col = mix(col, vec3(0.50, 0.37, 0.23) * (0.9 + 0.2 * f), c);
      rough = mix(rough, 0.95, c);
      gWxMirror *= 1.0 - c; gWxGloss.x *= 1.0 - c;
    }
  }

  // ---- a window's ledges (facade.ts windowAt): snow on its sill and its head, stains down from the sill's two ends
  void wxWindow(vec2 c, vec2 lo, vec2 hi, vec2 id, vec3 trim, float mid, float fw) {
    if (uSnow > 0.0) {
      float x = c.x * 2.3 + id.x * 7.31, t = (0.04 + 0.3 * uSnow) * (0.55 + 0.9 * wxn(vec2(x, id.y * 3.1)));
      float sill = wxb(c.x, lo.x - 0.08, hi.x + 0.08, fw) * wxb(c.y, lo.y - 0.05, lo.y + t, fw);
      float y = hi.y + trim.y, head = wxb(c.x, lo.x - 0.12, hi.x + 0.12, fw) * wxb(c.y, y - 0.02, y + 0.6 * t, fw) * step(0.01, trim.y);
      gWxLie = max(sill, head) * mid * smoothstep(0.02, 0.2, uSnow);
    }
    if (uWet > 0.0) {
      // each end its own length, thinning as it goes down, broken by the wall
      vec2 n = 0.5 + 1.1 * vec2(wxh(id + 2.7), wxh(id + 5.1));
      float dy = lo.y - 0.13 - c.y, wob = 0.05 * (wxn(vec2(c.y * 2.1, id.x)) - 0.5), w = 0.055 + fw * 0.5;
      vec2 e = (c.x + wob - vec2(lo.x - 0.04, hi.x + 0.04)) / w;
      vec2 g = exp(-e * e) * (1.0 - smoothstep(vec2(0.0), 1.5 * n, vec2(dy)));
      float mid1 = 0.3 * wxb(c.x, lo.x, hi.x, 0.12 + fw) * wxn(vec2(c.x * 7.0, c.y * 0.6 + id.y)) * (1.0 - smoothstep(0.0, 0.9, dy));
      gWxDrip = (max(g.x, g.y) + mid1) * step(0.0, dy) * mid * 0.8;
    }
  }

  // ---- a building's outside, in its birth frame ----
  // wp, n: where the fragment stood and the way its face looked then; bend: the painted relief's normal in the wall's frame
  // (along, up, out); uv: metres along the wall and up from the building's base; lip: metres of wall left over this point;
  // lit: 1 while the matter is whole, falling to 0 as it breaks off; now: how far up the surface looks at this moment
  // glass, metal and emit are the façade's own. returns the snow's share of the pixel
  float wxFacade(vec3 wp, vec3 n, vec3 bend, float slope, vec2 uv, float lip, float seed, float lit, float now, float fw, float fr, vec3 T, inout vec3 col, inout float rough, inout float metal, inout float glass, inout vec3 N) {
    bool flatTop = n.y > 0.985;
    float birth = (n.y * bend.z + (flatTop ? 0.0 : slope * bend.y)) / max(length(bend), 1e-3);
    float wall = 1.0 - smoothstep(0.25, 0.6, abs(n.y)), roof = smoothstep(0.35, 0.8, n.y);
    vec2 wind = uWindDir;
    float weather = max(0.0, -dot(n.xz, wind));
    float pf = roof > 0.0 ? wxPatch(wp.xz, fr) : 0.0;
    float snow = 0.0;
    if (uWet > 0.0) {
      float in1 = min(1.0, uWet * 6.0), por = smoothstep(0.45, 0.8, rough) * (1.0 - metal) * (1.0 - glass);
      // runs: broad ones a storey long and fine ones between, each fading out under its own width
      float r1 = mix(0.5, wxn(vec2(uv.x * 0.55 + seed * 31.0, uv.y * 0.05)), wxa(fw, 1.8)), r2 = mix(0.5, wxn(vec2(uv.x * 2.6, uv.y * 0.13 + seed * 17.0)), wxa(fw, 0.4));
      // rain splashes back off the street: the foot of a wall is the darkest part of it
      float foot = 1.0 - smoothstep(0.4, 6.5, uv.y);
      float soak = clamp(uWet * (0.62 + 0.3 * weather + 0.4 * foot) + 0.75 * (0.55 * r1 + 0.45 * r2) - 0.45, 0.0, 1.0) * in1;
      soak = mix(soak, clamp(uWet * 1.7 - 0.6 * pf, 0.0, 1.0) * in1, roof);
      soak = max(soak, gWxDrip * uWet);
      col *= 1.0 - soak * mix(0.1, 0.42, por);
      rough = mix(rough, min(rough, mix(0.2, 0.4, por)), soak * 0.85);
      gWxGloss = vec2(0.0);
      if (flatTop) {
        // a flat roof drains badly: ponds a few metres across
        float pool = smoothstep(0.0, 0.12 + 0.3 * smoothstep(0.3, 2.5, fr), uWet * 0.32 - pf) * step(0.9, bend.z) * in1 * lit;
        col *= 1.0 - 0.2 * pool; rough = mix(rough, 0.05 + 0.08 * uRain, pool); metal *= 1.0 - pool;
        N = normalize(mix(N, wxView(vec3(0.0, 1.0, 0.0)), pool));
        gWxMirror = max(pool, 0.3 * soak);
      } else gWxMirror = 0.18 * soak * (1.0 - glass);
      // rivulets on glass, close up: columns a hand wide, a drop running down each with its trail behind it
      float k = glass * wall * wxa(fw, 0.13) * uWet;
      if (k > 0.0) {
        float cx = uv.x / 0.11, ci = floor(cx), h = wxh(vec2(ci, seed * 91.0));
        float wob = 0.22 * sin(uv.y * 5.0 + h * 40.0), x = fract(cx) - 0.5 - wob * 0.6;
        float y = uv.y * 0.34 + uSkyTime * (0.12 + 0.3 * h) + h * 9.0, run = fract(y), on = step(h, 0.25 + 0.6 * max(uRain, 0.3));
        float trail = (1.0 - smoothstep(0.05, 0.16, abs(x))) * on * run * run;
        N = normalize(N + T * sign(x) * trail * 0.35 * k * smoothstep(0.02, 0.09, abs(x)));
        rough = mix(rough, 0.32, k * (0.16 + 0.4 * trail));
        col *= 1.0 - 0.2 * trail * k;
      } else rough = mix(rough, max(rough, 0.2), glass * uWet * 0.5);
    }
    if (uSnow > 0.0) {
      // what broke off is shaken half bare, and keeps the rest only while what was up is still up
      float s = uSnow * mix(0.5, 1.0, lit), keep = smoothstep(-0.38, -0.12, now - birth);
      float lie = smoothstep(0.32, 0.74, birth);
      float f = roof > 0.0 ? pf : 0.5 * wxn(vec2(uv.x * 1.7, uv.y * 2.3)) + 0.25;
      float am = pow(s, mix(0.8, 0.55, smoothstep(0.75, 0.95, n.y)));
      float cov = wxCover(wxFine(f, am), am, wxSoft(am, max(fr, fw), 1.6)) * lie;
      cov = max(cov, gWxLie * lit);
      if (wall > 0.0) {
        // the coping's cap hangs over the wall's head; a drift lies along its foot; the side to the wind is plastered
        // thinly, in patches, more of it in what is rough
        float ne = wxn(vec2(uv.x * 0.8, seed * 13.0)), cap = 0.3 * s * (0.4 + 0.9 * ne), dr = 0.62 * s * s * (0.25 + 1.3 * wxn(vec2(uv.x * 0.35, 5.0 + seed * 7.0)));
        float cl = 1.0 - smoothstep(cap - fw, cap + fw, lip), dl = (1.0 - smoothstep(dr - 0.08 - fw, dr + 0.08 + fw, uv.y)) * step(-0.8, uv.y);
        float bl = mix(0.5, wxn(uv * vec2(0.45, 0.33) + seed * 9.0), wxa(fw, 1.5)) * 0.5 + mix(0.5, wxn(uv * vec2(2.7, 1.9)), wxa(fw, 0.4)) * 0.28 + mix(0.5, wxn(uv * vec2(11.0, 8.0)), wxa(fw, 0.1)) * 0.22;
        float fr1 = wxCover(clamp((bl - 0.2) / 0.6, 0.0, 1.0), s * s * 0.75 * smoothstep(0.1, 0.9, weather), mix(1.1, 0.45, wxa(fw, 1.5))) * 0.7 * (1.0 - glass);
        cov = max(cov, max(max(cl * smoothstep(0.1, 0.3, s), dl), fr1) * wall * lit);
      }
      cov *= keep;
      col = mix(col, wxSnowCol(0.0) * (0.95 + 0.1 * f), cov);
      rough = mix(rough, 0.8, cov); metal *= 1.0 - cov; glass *= 1.0 - cov;
      if (roof > 0.0) { vec3 b = wxnd(wp.xz * 0.5 + 7.0); N = normalize(N + wxView(vec3(-b.y, 0.0, -b.z)) * 0.12 * s * cov * roof); }
      gWxMirror *= 1.0 - cov;
      gWxSnow = snow = cov;
    }
    if (uSand > 0.0) {
      float lie = smoothstep(0.4, 0.8, birth), c = uSand * (lie * (0.25 + 0.45 * wxCover(pf, 0.5, 0.8)) + wall * (0.1 + 0.2 * weather));
      col = mix(col, vec3(0.52, 0.40, 0.26), c); rough = mix(rough, 0.92, c); metal *= 1.0 - c; glass *= 1.0 - 0.7 * c;
    }
    return snow;
  }

  // ---- anything else ---- P its own coordinates (w: its bind pose's normal's height), wp the world's, up now
  void wxProp(vec4 P, vec3 wp, float fw, inout vec3 col, inout float rough, inout float metal, inout vec3 N, inout float shine) {
    vec3 U = wxView(vec3(0.0, 1.0, 0.0));
    float up = dot(N, U), kind = uWx.w;
    vec3 q = kind > 2.5 ? wp : P.xyz;
    float big = kind > 1.5 && kind < 2.5 ? 0.22 : 1.0;
    vec2 p2 = (q.xz + q.y * vec2(0.37, 0.61)) * big;
    float f = clamp((wxn(p2 * 1.3) * 0.55 + mix(0.5, wxn(p2 * 5.1 + 3.0), wxa(fw * big, 0.2)) * 0.45 - 0.2) / 0.6, 0.0, 1.0);
    if (uWet > 0.0) {
      float s = clamp(uWet * 1.6 - 0.6 * f, 0.0, 1.0) * min(1.0, uWet * 6.0);
      col *= 1.0 - uWx.y * s;
      rough = mix(rough, min(rough, uWx.z), s * 0.9);
      gWxMirror = 0.3 * s * smoothstep(0.2, 0.9, up);
      // beads on paint and metal, close up
      float k = (1.0 - uWx.y * 2.0) * s * wxa(fw, 0.05);
      if (k > 0.0 && kind < 0.5) { vec3 b = wxnd(p2 * 19.0); N = normalize(N + wxView(vec3(b.y, 0.0, b.z)) * 0.05 * k * step(0.55, b.x)); }
    }
    if (uSnow > 0.0 && uWx.x > 0.0) {
      float u = kind > 1.5 && kind < 2.5 ? min(up, P.w) : up, s = min(1.0, uSnow * uWx.x * (kind < 0.5 ? 1.35 : 1.0));
      // leaves catch it on their shoulders too, in clumps; a thing with edges only on its tops
      float lie = kind > 0.5 && kind < 1.5 ? smoothstep(-0.15, 0.65, u + 0.5 * (f - 0.5)) : kind > 1.5 && kind < 2.5 ? smoothstep(0.2, 0.62, u) : smoothstep(0.42, 0.78, u);
      float cov = wxCover(f, s, 0.35) * lie;
      col = mix(col, wxSnowCol(kind > 2.5 ? 0.3 : 0.0), cov);
      rough = mix(rough, 0.8, cov); metal *= 1.0 - cov; shine *= 1.0 - cov;
      N = normalize(mix(N, U, 0.3 * cov));
      gWxMirror *= 1.0 - cov;
      gWxSnow = cov;
    }
    if (uSand > 0.0) { float c = uSand * (0.08 + 0.4 * smoothstep(0.4, 0.8, up) * (0.4 + 0.6 * f)) * (kind > 1.5 && kind < 2.5 ? 0.4 : 1.0); col = mix(col, vec3(0.52, 0.40, 0.26), c); rough = mix(rough, 0.92, c); metal *= 1.0 - c; }
  }

  // ---- open water: pocked by the rain close up, dull under it further off, with the squall's paler patches
  void wxWater(vec3 wp, float fw, inout vec3 col, inout float rough, inout vec3 N) {
    if (uRain <= 0.0) return;
    vec2 p = vec2(wp.x, -wp.z);
    float near = wxa(fw, 0.17), gustF = wxn(p * 0.013 - uWindDir * uSkyTime * 0.09) * 0.65 + wxn(p * 0.045 - uWindDir * uSkyTime * 0.21) * 0.35;
    if (near > 0.0) { vec2 r = wxRings(p * 0.8) * 0.34 * near * uRain; N = normalize(N + wxView(vec3(r.x, 0.0, -r.y))); }
    float rg = uRain * (0.55 + 0.7 * smoothstep(0.35, 0.7, gustF));
    // a short chop on the swell, each size gone before it is a pixel; what is gone roughens the water instead
    float c1 = wxa(fw, 5.0), c2 = wxa(fw, 1.4);
    vec3 w1 = wxnd(p * vec2(0.21, 0.29) - uWindDir * uSkyTime * 0.5), w2 = wxnd(p * vec2(0.83, 1.07) + 7.0 - uWindDir * uSkyTime * 0.9);
    vec2 ch = (w1.yz * 0.10 * c1 + w2.yz * 0.07 * c2) * rg;
    N = normalize(N + wxView(vec3(-ch.x, 0.0, ch.y)));
    rough = mix(rough, 0.5, clamp(rg * (1.0 - 0.35 * c1 - 0.25 * c2), 0.0, 1.0));
    col = mix(col, vec3(0.10, 0.15, 0.17), 0.5 * rg);
  }
`,hx={ground:`
      vec3 wxN = (vec4(normal, 0.0) * viewMatrix).xyz;
      wxGround(sp, pavedF, normalize(vWn).y, gfw, diffuseColor.rgb, roughnessFactor, wxN);
      normal = normalize(wxView(wxN));`,facade:`
      if (mod(floor(floor(vExt + 0.5) / vFaceBit + 0.01), 2.0) > 0.5) {
        float wxTop = vTop.y > 0.0 ? 1e3 : vTop.x - (vWp.y - vBase);
        float wxS = wxFacade(vWp, fnn, fs.bend, vSlope, vec2(fuu, vWp.y - vBase), wxTop, fract(vLook.z), uLit, dot(normal, viewMatrix[1].xyz), fwW, fwR, gWallT, diffuseColor.rgb, roughnessFactor, metalnessFactor, fs.glass, normal);
        fs.emit *= 1.0 - wxS;
      }`,water:`
      wxWater(vCityWp, max(fwidth(vCityWp.x), fwidth(vCityWp.z)), diffuseColor.rgb, roughnessFactor, normal);`,decal:`
      diffuseColor.a *= 1.0 - 0.94 * wxCover(0.3 * wxn(vWp.xz * 0.9), min(1.0, uSnow * 1.7), 0.4);
      diffuseColor.a *= 1.0 - 0.5 * uSand;
      roughnessFactor = mix(roughnessFactor, 0.3, uWet);`,prop:`
      wxProp(vWxP, vCityWp, max(fwidth(vCityWp.x), max(fwidth(vCityWp.y), fwidth(vCityWp.z))), diffuseColor.rgb, roughnessFactor, metalnessFactor, normal, gWxShine);
      totalEmissiveRadiance *= gWxShine;`},ux=`
      #if NUM_DIR_LIGHTS > 0
      float wxF = max(fwidth(vCityWp.x), max(fwidth(vCityWp.y), fwidth(vCityWp.z))); // taken where every fragment comes by
      if (gWxSnow > 0.3) {
        float wxK = wxa(wxF, 0.06);
        if (wxK > 0.0) {
          vec2 wxQ = (vCityWp.xz + vCityWp.y * 0.7) * 34.0, wxC = floor(wxQ);
          vec3 wxG = normalize(vec3(wxh2(wxC) - 0.5, wxh(wxC + 7.0) * 0.5 + 0.1));
          float wxS = max(0.0, dot(wxG, normalize(directionalLights[0].direction + normalize(vViewPosition))));
          totalEmissiveRadiance += directionalLights[0].color * smoothstep(0.985, 1.0, wxS) * (1.0 - smoothstep(0.12, 0.4, length(wxQ - wxC - 0.5))) * wxK * gWxSnow * step(0.0, dot(normal, directionalLights[0].direction));
        }
      }
      #endif`,fx=`
      if (gWxMirror > 0.0) {
        float wxR = dot(reflect(-geometryViewDir, geometryNormal), viewMatrix[1].xyz);
        reflectedLight.indirectSpecular *= mix(1.0, mix(1.1, 3.4, smoothstep(0.02, 0.42, wxR)), min(1.0, gWxMirror * 1.4));
      }
      if (gWxSnow > 0.0) reflectedLight.indirectDiffuse *= mix(vec3(1.0), vec3(0.98, 1.12, 1.36), gWxSnow);`,dx=`
        if (gWxGloss.x > 0.0) {
          // slopes of the film round its own: a narrow lobe, drawn out toward the eye by the angle alone
          vec2 wm = h.xz / max(h.y, 0.02) - n.xz / max(n.y, 0.2);
          float ws2 = gWxGloss.y * gWxGloss.y, wnv = max(dot(n, toEye), 0.12), wf = 1.0 - max(dot(h, toEye), 0.0);
          float wfr = 0.03 + 0.97 * wf * wf * wf * wf * wf;
          sum += b.rgb * sqrt(win) * gWxGloss.x * min(5.0, wfr / (ws2 * 16.0 * wnv)) * exp(-dot(wm, wm) / (2.0 * ws2)) / (1.0 + d2 * 0.02);
        }`,Wo={uWet:pi.uWet,uSnow:pi.uSnow,uRain:pi.uRain,uSkyTime:pi.uSkyTime,uSand:pi.uSand,uWindDir:pi.uWindDir,uWxStep:{value:new Float32Array(wi*4)},uWxStepAt:{value:[0,0,0,0]}};class _1{at=[];last=-1;get count(){return this.at.length}walk(e,t,i,s,r,a){const o=Math.max(4,.45*s)/2,l=Math.floor(r/o),c=this.last;if(this.last=l,a||c<0||l<=c)return;const h=Math.cos(i),u=Math.sin(i);for(let d=Math.max(c+1,l-7);d<=l;d++){const f=d%2?1:-1,g=(l-d)*o;this.step(e+h*(.1*s-g)-u*f*.115*s,t+u*(.1*s-g)+h*f*.115*s,.085*s,i)}}step(e,t,i,s){this.at.unshift({x:e,y:t,r:i,h:(Math.round(s/(2*Math.PI)*256)%256+256)%256,k:1}),this.at.length>wi&&(this.at.length=wi)}update(e,t){const i=Wo.uWxStep.value,s=Wo.uWxStepAt.value;if(t<=.02&&(this.at.length=0),!this.at.length&&!s[3])return;let r=1e9,a=1e9,o=-1e9,l=-1e9,c=0;for(let h=0;h<wi;h++){const u=this.at[h],d=h*4;if(!u){i[d+2]=0;continue}u.k*=Math.exp(-e/180),i[d]=u.x,i[d+1]=u.y,i[d+2]=u.r,i[d+3]=u.h+Math.min(.99,u.k*Math.min(1,(wi-1-h)/6)),r=Math.min(r,u.x),a=Math.min(a,u.y),o=Math.max(o,u.x),l=Math.max(l,u.y),c=Math.max(c,u.r)}if(!this.at.length){s[0]=s[1]=s[2]=s[3]=0;return}s[0]=(r+o)/2,s[1]=(a+l)/2,s[2]=Math.hypot(o-r,l-a)/2+2*c,s[3]=1}}const yi=1024,an=24,Jc=8,tn=24,$c=4,eh=6e3,px=14,Rr=n=>n.kind==="glow"?n.power??20:n.kind==="lamp"?7:1,mi={uLightData:{value:null},uLightGrid:{value:null},uLightRect:{value:new Ie(0,0,an,1)},uLightGridSize:{value:new K(0,0)},uLightsOn:{value:0},uLightK:{value:0}},mx=`
  uniform highp sampler2D uLightData;
  uniform highp sampler2D uLightGrid;
  uniform vec4 uLightRect;
  uniform vec2 uLightGridSize;
  uniform float uLightsOn;
  uniform int uLightK;
  varying vec3 vCityWp;
  // the city's lights at a surface: wp world (three) position, n world normal, toEye unit vector to the camera
  vec3 cityLights(vec3 wp, vec3 n, vec3 albedo, float rough, vec3 toEye) {
    vec3 sum = vec3(0.0);
    if (uLightsOn < 0.01 || uLightK == 0) return sum;
    vec2 cf = (vec2(wp.x, -wp.z) - uLightRect.xy) / uLightRect.z;
    if (cf.x < 0.0 || cf.y < 0.0 || cf.x >= uLightGridSize.x || cf.y >= uLightGridSize.y) return sum;
    ivec2 c = ivec2(cf);
    float shin = mix(6.0, 600.0, (1.0 - rough) * (1.0 - rough));
    for (int t = 0; t < 2; t++) {
      vec4 ids = texelFetch(uLightGrid, ivec2(c.x * 2 + t, c.y), 0);
      for (int j = 0; j < 4; j++) {
        if (t * 4 + j >= uLightK) break;
        float id = ids[j];
        if (id < 0.0) break;
        int i2 = int(id) * 2;
        vec4 a = texelFetch(uLightData, ivec2(i2 % ${yi}, i2 / ${yi}), 0);
        vec4 b = texelFetch(uLightData, ivec2((i2 + 1) % ${yi}, (i2 + 1) / ${yi}), 0);
        vec3 L = a.xyz - wp;
        float d2 = dot(L, L), r2 = a.w * a.w;
        if (d2 > r2) continue;
        vec3 l = L * inversesqrt(max(d2, 1e-4));
        float win = 1.0 - d2 / r2; win *= win;
        // a landmark's light (b.w 2) comes off a surface, not out of a point: close to it it is no brighter than about
        // 1.5, and from further off as bright as its power says (a floodlight of 120 two metres off the ground was 97 there)
        float att = win / (1.0 + (d2 + (b.w > 1.5 ? max(b.r, max(b.g, b.b)) * 11.0 : 0.0)) * 0.06);
        // a street lamp aims down: most of its light in a wide cone under the head, a little sideways onto the façades
        float cone = b.w < 0.5 ? mix(0.3, 1.0, smoothstep(0.15, 0.85, l.y)) : 1.0;
        float ndl = max(dot(n, l), 0.0);
        vec3 h = normalize(l + toEye);
        float spec = pow(max(dot(n, h), 0.0), shin) * (1.0 - rough) * (shin + 8.0) * 0.004;
        sum += b.rgb * att * cone * ndl * (albedo + spec);${dx}
      }
    }
    return sum * uLightsOn;
  }
`,th="getDirectionalLightInfo( directionalLight, directLight );",gx=Ye.lights_fragment_begin.replace(th,`${th}
		directLight.color *= cloudShade( vCityWp );`),nh=new WeakSet;function vx(n,e="prop",t=!0){const i=n;if(nh.has(n)||!i.isMeshStandardMaterial)return n;nh.add(n);const s=n.onBeforeCompile.bind(n),r=n.onBeforeCompile.toString(),o=n.customProgramCacheKey===gn.prototype.customProgramCacheKey?()=>r:n.customProgramCacheKey.bind(n);return n.onBeforeCompile=(l,c)=>{s(l,c),Object.assign(l.uniforms,mi,Fn,Wo,{uWx:{value:[...lx(i)]}});const h=e==="prop";l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
 varying vec3 vCityWp;${h?" varying vec4 vWxP;":""}`).replace("#include <skinning_vertex>",h?`
 vWxP = vec4(transformed, normal.y);
#include <skinning_vertex>`:"#include <skinning_vertex>").replace("#include <project_vertex>",`#include <project_vertex>
        #ifdef USE_INSTANCING
          vCityWp = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          vCityWp = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
${cx}${h?" varying vec4 vWxP;":""}
${mx}
${$v}`).replace("#include <lights_fragment_begin>",gx).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>${fx}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        if (uWet + uSnow + uSand${e==="water"?" + uRain":""} > 0.0) {${hx[e]}${e==="water"||e==="decal"?"":ux}
        }${t?`
        totalEmissiveRadiance += cityLights(vCityWp, normalize((vec4(normal, 0.0) * viewMatrix).xyz), diffuseColor.rgb, roughnessFactor, normalize(cameraPosition - vCityWp));`:""}`)},n.customProgramCacheKey=()=>`${o()}-${t?"cl3":"wx2"}`,n.needsUpdate=!0,n}class E1{constructor(e,t,i){this.lights=e;const s=Math.max(1,e.length),r=Math.ceil(s*2/yi);this.data=new Float32Array(yi*r*4),this.tex=new ei(this.data,yi,r,It,Gt),this.tex.minFilter=this.tex.magFilter=dt,this.write();const a=60,o=t[0]-a,l=t[1]-a,c=Math.ceil((t[2]-t[0]+2*a)/an),h=Math.ceil((t[3]-t[1]+2*a)/an),u=Array.from({length:c*h},()=>[]),d=e.map(v=>v.kind==="glow"?Math.max(1,Math.sqrt(Rr(v)/7)):1);e.forEach((v,m)=>{const p=v.radius;for(let A=Math.floor((v.x-p-o)/an);A<=Math.floor((v.x+p-o)/an);A++)for(let y=Math.floor((v.y-p-l)/an);y<=Math.floor((v.y+p-l)/an);y++){if(A<0||y<0||A>=c||y>=h)continue;const x=Math.max(o+A*an,Math.min(v.x,o+(A+1)*an)),T=Math.max(l+y*an,Math.min(v.y,l+(y+1)*an)),b=Math.hypot(x-v.x,T-v.y);b<p&&u[A+c*y].push({id:m,d:b/d[m]})}});const f=new Float32Array(c*2*h*4).fill(-1);let g=0;u.forEach((v,m)=>{v.sort((y,x)=>y.d-x.d),v.length>Jc&&g++;const p=m%c,A=Math.floor(m/c);for(let y=0;y<Math.min(Jc,v.length);y++)f[(A*c*2+p*2+(y>>2))*4+(y&3)]=v[y].id}),this.overfull=g,this.gridTex=new ei(f,c*2,h,It,Gt),this.gridTex.minFilter=this.gridTex.magFilter=dt,this.gridTex.needsUpdate=!0,mi.uLightData.value=this.tex,mi.uLightGrid.value=this.gridTex,mi.uLightRect.value.set(o,l,an,c),mi.uLightGridSize.value.set(c,h),mi.uLightK.value=i;for(let v=0;v<e.length;v++)this.order.push(v)}data;tex;gridTex;overfull;order=[];pickT=0;nSky=0;sky=[];fog={pos:Array.from({length:tn},()=>new Ie),col:Array.from({length:tn},()=>new Ie),dir:Array.from({length:tn},()=>new Ie),n:0};get count(){return this.lights.length}dispose(){this.tex.dispose(),this.gridTex.dispose()}write(){this.lights.forEach((e,t)=>{const i=t*8,s=Rr(e);this.data[i]=e.x,this.data[i+1]=e.z,this.data[i+2]=-e.y,this.data[i+3]=e.radius,this.data[i+4]=e.r*s,this.data[i+5]=e.g*s,this.data[i+6]=e.b*s,this.data[i+7]=e.kind==="lamp"?0:e.kind==="glow"?2:1}),this.tex.needsUpdate=!0}update(e,t,i,s,r,a,o,l=0){mi.uLightsOn.value=Uh.smoothstep(t,.15,.6),i&&this.write();const c=this.fog;let h=0;if(o>0&&this.sky.length){this.sky.length>$c&&this.sky.sort((v,m)=>(v.x-s)**2+(v.y-r)**2-(m.x-s)**2-(m.y-r)**2);for(const v of this.sky){if(h>=Math.min($c,o)||(v.x-s)**2+(v.y-r)**2>eh*eh)break;if(v.power<=0)continue;const m=(v.turn??0)*l,p=Math.cos(m),A=Math.sin(m),y=v.dx*p-v.dy*A,x=v.dx*A+v.dy*p;c.pos[h].set(v.x,v.z,-v.y,v.radius),c.col[h].set(v.r*v.power,v.g*v.power,v.b*v.power,3),c.dir[h].set(y,v.dz,-x,v.len),h++}}if(this.pickT-=e,this.pickT>0&&!i&&h===this.nSky)return;this.pickT=.25,this.nSky=h;const u=this.lights,d=v=>((u[v].x-s)**2+(u[v].y-r)**2)/(u[v].kind==="glow"?Math.max(1,Rr(u[v])/7):1);this.order.sort((v,m)=>d(v)-d(m));let f=h;const g=Math.min(a.length,Math.floor(o/4));for(let v=0;v<g&&f<o;v++,f++){const m=a[v];c.pos[f].set(m.x,m.z,-m.y,30),c.col[f].set(1.6,1.45,1.2,2),c.dir[f].set(m.dx,-.08,-m.dy,0).normalize()}for(let v=0;v<this.order.length&&f<o;v++){const m=u[this.order[v]];if(d(this.order[v])>400*400)break;if(m.r+m.g+m.b<=0)continue;const p=m.kind==="lamp"?7:m.kind==="glow"?Math.min(px,Rr(m)):1.2;c.pos[f].set(m.x,m.z,-m.y,m.radius),c.col[f].set(m.r*p,m.g*p,m.b*p,m.kind==="lamp"?0:1),c.dir[f].set(0,-1,0,0),f++}c.n=f}}const Zn={uPhoto:{value:null},uPhotoRect:{value:new Ie(0,0,1,1)},uPhotoOn:{value:0},uPhotoTexel:{value:1.6}},xx=`
  uniform sampler2D uPhoto; uniform vec4 uPhotoRect; uniform float uPhotoOn; uniform float uPhotoTexel;
  float photoFar(float fw) { return smoothstep(0.2 * uPhotoTexel, 0.9 * uPhotoTexel, fw); }
  vec4 photoAt(vec2 s, float fw) {
    vec2 uv = (s - uPhotoRect.xy) / uPhotoRect.zw;
    if (uPhotoOn < 0.5 || uv.x <= 0.0 || uv.y <= 0.0 || uv.x >= 1.0 || uv.y >= 1.0) return vec4(0.0);
    vec3 sharp = texture2D(uPhoto, uv).rgb, coarse = texture2D(uPhoto, uv, 2.0).rgb;
    return vec4(mix(coarse, sharp, photoFar(fw)), 1.0);
  }
`;function wx(n){n.uPhoto=Zn.uPhoto,n.uPhotoRect=Zn.uPhotoRect,n.uPhotoOn=Zn.uPhotoOn,n.uPhotoTexel=Zn.uPhotoTexel}function T1(n,e){const t=n.imagery;if(!t)return;const i=e?t.photoHi:t.photo;new ap().load(`./world/${i.file}`,s=>{s.colorSpace=et,s.anisotropy=4,s.needsUpdate=!0,Zn.uPhoto.value=s,Zn.uPhotoRect.value.set(t.rect[0],t.rect[1],t.rect[2],t.rect[3]),Zn.uPhotoTexel.value=i.cell,Zn.uPhotoOn.value=1},void 0,()=>console.warn(`photo ${i.file} did not load; the procedural ground and roofs stand in`))}const Bs={uNight:{value:0},uTime:{value:0},uRelief:{value:1}},yx={value:new K(1,0)},Ax=`
  void facePlace(vec3 q, float b, out vec3 p, out vec3 n) {
    if (b < 1.5) { p = vec3(q.z, q.y, -q.x); n = vec3(1.0, 0.0, 0.0); }
    else if (b < 3.0) { p = vec3(-q.z, q.y, q.x); n = vec3(-1.0, 0.0, 0.0); }
    else if (b < 6.0) { p = vec3(-q.x, q.y, -q.z); n = vec3(0.0, 0.0, -1.0); }
    else if (b < 12.0) { p = q; n = vec3(0.0, 0.0, 1.0); }
    else if (b < 24.0) { p = vec3(q.x, q.z, -q.y); n = vec3(0.0, 1.0, 0.0); }
    else { p = vec3(q.x, -q.z, q.y); n = vec3(0.0, -1.0, 0.0); }
  }
  vec3 faceWorld(vec3 p, vec3 o, vec3 size, float yaw) {
    vec3 t = p * size;
    float c = cos(yaw), s = sin(yaw);
    return o + vec3(c * t.x + s * t.z, t.y, -s * t.x + c * t.z);
  }`;function C1(n="shell",e,t,i){const s=n==="rubble",r=s||n==="skin",a=new ep({vertexColors:!1,roughness:.8,metalness:0,envMapIntensity:1});a.onBeforeCompile=l=>{l.uniforms.uNight=Bs.uNight,l.uniforms.uTime=Bs.uTime,l.uniforms.uRelief=Bs.uRelief,l.uniforms.uLit=e??{value:r?0:1},l.uniforms.uFade=t??yx,i?l.uniforms.uLooks=i:(n==="cut"||n==="skin")&&(l.uniforms.uLooks=Cs),wx(l.uniforms),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
        // WebGL guarantees 16 vertex attributes and an instanced cell is near it: the per-cell scalars ride one vec4
        // (material id, the building's base height, exterior-face bits, the grid's yaw)
        attribute vec3 origin;
        attribute vec3 csize;
        #if defined(FACADE_PACKED) || defined(FACADE_LOOKS)
          // a square's shells (render/packed.ts): which look, and the material; the rest is the look's row. A cut skin's
          // (render/skinlooks.ts) row holds the material too
          uniform highp sampler2D uLooks;
          attribute vec4 vrow;
          #ifdef FACADE_PACKED
            attribute vec4 vmat;
          #endif
          vec4 cellv;
          vec4 look;
          vec3 paint;
          vec3 frame;
        #else
          attribute vec4 cellv;
          attribute vec4 look;
          attribute vec3 paint;
          attribute vec3 frame;
        #endif
        #ifdef FACADE_SKIN
          // where the vertex stood, and its normal there: the façade's frame while the piece tips (render/skin.ts)
          attribute vec3 bpos;
          attribute vec3 bnrm;
        #endif
        #ifdef FACADE_FACES
          // a cell's face at rest (ADR-0041 L1, render/voxels.ts rest): which face, named as the cube shader names them
          attribute float fbit;
          vec3 gFaceP;
          vec3 gFaceN;
        #endif
        flat varying float vFaceBit;
        flat varying vec3 vFrame;
        // the wall's own frame as the eye has it (ADR-0046): along the wall and up its surface, in view space, and how
        // much height a metre up the surface gains (1 on a wall, less on a slope)
        flat varying vec3 vWallT;
        flat varying vec3 vWallB;
        flat varying float vSlope;
        varying vec3 vWp;
        // flat: one exact normal per face. Interpolated, it jitters in its fifth decimal, and dotted with world positions a
        // kilometre from the origin that is centimetres of noise in every wall coordinate — a lattice over whole façades
        flat varying vec3 vWn;
        flat varying float vMat;
        varying float vBase;
        // flat, and rounded where read: interpolated, a constant 63 arrives as 62.99999 on some pixels and floor() calls a
        // wall the inside — the interior shader showed through every shell in a pixel lattice (found 2026-10-01)
        flat varying float vExt;
        flat varying vec4 vLook;
        flat varying vec3 vWall;
        flat varying vec3 vRoof;
        flat varying vec2 vTop;
        // where in its cube a fragment is (−0.5..0.5 per axis): broken matter is rounded at its edges (FACADE_RUBBLE)
        varying vec3 vCubeP;
        flat varying float vCellS;
        vec3 unpackRGB(float v) { float r = floor(v / 65536.0); float g = floor((v - r * 65536.0) / 256.0); float b = v - r * 65536.0 - g * 256.0; return pow(vec3(r, g, b) / 255.0, vec3(2.2)); }
        #ifdef FACADE_FACES
${Ax}
        #endif`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        #ifdef FACADE_FACES
          facePlace(position, fbit, gFaceP, gFaceN);
          {
            float fyc = cos(cellv.w), fys = sin(cellv.w);
            objectNormal = vec3(fyc * gFaceN.x + fys * gFaceN.z, gFaceN.y, -fys * gFaceN.x + fyc * gFaceN.z);
          }
        #endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef FACADE_FACES
          // the face in the world, as an instanced cube's would be: the cell turned by its grid's yaw at the place it stood
          transformed = faceWorld(gFaceP, origin, csize, cellv.w);
        #endif`).replace("#include <project_vertex>",`#include <project_vertex>
        #if defined(FACADE_PACKED) || defined(FACADE_LOOKS)
        {
          #ifdef FACADE_PACKED
            int mk = int(vmat.w), hi = mk / 16;
          #else
            int mk = 0, hi = 0;
          #endif
          int row = int(vrow.w) + 32768 + 65536 * hi, across = textureSize(uLooks, 0).x / 3;
          ivec2 at = ivec2((row % across) * 3, row / across);
          look = texelFetch(uLooks, at, 0);
          vec4 q1 = texelFetch(uLooks, at + ivec2(1, 0), 0), q2 = texelFetch(uLooks, at + ivec2(2, 0), 0);
          paint = q1.xyz;
          frame = q2.xyz;
          #ifdef FACADE_PACKED
            cellv = vec4(float(mk - 16 * hi), q1.w, 63.0, 0.0);
          #else
            cellv = vec4(q2.w, q1.w, 63.0, 0.0);
          #endif
        }
        #endif
        // façade frame = the building's own space. For a cell: the unrotated unit cube scaled to its
        // size at the place it stood (origin). Never instanceMatrix or modelMatrix — those move with a
        // falling piece and its windows would crawl. The normal likewise, in the same frame.
        // which of the cell's faces this is, in its own frame (the exterior bits are in the grid's frame)
        #ifdef FACADE_FACES
          vFaceBit = fbit;
        #else
          vFaceBit = objectNormal.x > 0.5 ? 1.0 : objectNormal.x < -0.5 ? 2.0 : objectNormal.z < -0.5 ? 4.0 : objectNormal.z > 0.5 ? 8.0 : objectNormal.y > 0.5 ? 16.0 : 32.0;
        #endif
        #if defined(FACADE_FACES)
          vWp = transformed;
          vWn = normalize(objectNormal);
          vExt = cellv.z;
          vCubeP = gFaceP;
          vCellS = max(csize.x, max(csize.y, csize.z));
        #elif defined(USE_INSTANCING)
          // the cell turned by its grid's yaw about up, at the place it stood: a rotated building's cells keep its walls' frame
          float cyc = cos(cellv.w), cys = sin(cellv.w);
          vec3 tl = transformed * csize;
          vWp = origin + vec3(cyc * tl.x + cys * tl.z, tl.y, -cys * tl.x + cyc * tl.z);
          vWn = normalize(vec3(cyc * objectNormal.x + cys * objectNormal.z, objectNormal.y, -cys * objectNormal.x + cyc * objectNormal.z));
          vExt = cellv.z;
          vCubeP = position;
          vCellS = max(csize.x, max(csize.y, csize.z));
        #else
          vCubeP = vec3(0.0);
          vCellS = 1.0;
          #ifdef FACADE_SKIN
            vWp = bpos;
            vWn = normalize(bnrm);
          #elif defined(FACADE_PACKED)
            // the block's matrix only undoes the packing (a place and an even scale): this is where the vertex stands
            vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;
            vWn = normalize(objectNormal);
          #else
            vWp = transformed;
            vWn = normalize(objectNormal);
          #endif
          vExt = 63.0;
        #endif
        vMat = cellv.x;
        vBase = cellv.y;
        vWall = unpackRGB(paint.x);
        vRoof = unpackRGB(paint.y);
        // the volume's top, and nothing; or the eaves and the rise of a pitched roof (rules.ts lookAttrs)
        vTop = vec2(paint.z, 0.0);
        if (paint.z < 0.0) { float fr = floor(-paint.z / 8192.0); vTop = vec2(-paint.z - fr * 8192.0, fr) * 0.125; }
        // the look, and packed over it the roof's rectangle (rules.ts lookAttrs): half its size along the grid's axes and
        // where its middle lies from the anchor, with the kind of roof. A wall reads the look and the frame as they were
        vLook = look; vFrame = frame;
        vec3 frect = vec3(0.0); // half along x, half along y, the kind
        if (look.x > 1023.5) {
          frect.z = floor(look.x / 1048576.0);
          float fhx = floor(look.x / 1024.0) - frect.z * 1024.0, fhy = floor(look.w / 16.0), fox = floor(look.y / 16.0), foy = floor((frame.z + 1.0) * 0.5);
          vLook = vec4(mod(look.x, 1024.0), look.y - fox * 16.0, look.z, look.w - fhy * 16.0);
          vFrame.z = frame.z - 2.0 * foy;
          frect.xy = vec2(fhx, fhy) * 0.125;
          vec2 fo = vec2(fox, foy) * 0.125 - 64.0;
          // a face that looks up has no floors: its slots carry the rectangle instead, its anchor moved to the middle
          if (vWn.y > 0.99) {
            float frc = cos(vFrame.z), frs = sin(vFrame.z);
            vLook.y = frect.x; vLook.w = frect.y + 256.0 * frect.z;
            vFrame.xy += vec2(frc, -frs) * fo.x + vec2(-frs, -frc) * fo.y;
          }
          // the end wall of a real gable (kinds 4 and 5: its ridge along the grid's x, its y): how far along the wall its
          // middle lies and its half width ride in the roof's colour, which a wall has no use for
          else if (vTop.y > 0.0 && abs(vWn.y) < 0.02) {
            vRoof = vec3(0.0);
            if (frect.z > 3.5) {
              float frc = cos(vFrame.z), frs = sin(vFrame.z);
              vec2 fwd = vec2(-vWn.z, vWn.x);
              float fdx = dot(fwd, vec2(frc, -frs)), fdy = dot(fwd, vec2(-frs, -frc));
              bool alongX = abs(fdx) >= abs(fdy);
              if (alongX != (frect.z < 4.5)) vRoof = alongX ? vec3(sign(fdx) * fo.x, frect.x, 1.0) : vec3(sign(fdy) * fo.y, frect.y, 1.0);
            }
          }
        } else if (vWn.y > 0.99 && mod(floor(look.x + 0.5), 16.0) < 11.5) { vLook.y = 0.0; }
        {
          // The wall's frame (ADR-0046). In the mesh's own space up is still the building's up (a cell's cube is turned
          // about up only, a piece's skin is in its piece's frame, which was the building's turned about up), so the
          // direction along a wall is the level one square to its normal and the direction up it is up less its share
          // of the normal: the same two the wall coordinate runs along (wallU takes the axis on this side of the
          // normal). Carried to view space by the matrices that carry the vertex, they are right for a shell, a cell,
          // a skin and a piece that has tipped, with no birth transform and no derivative (the first cut solved them
          // from screen derivatives: ill-conditioned on the slivers a skin is cut into, a pixel row of a window moved)
          vec3 fwn = normalize(objectNormal);
          vec3 fwt = vec3(-fwn.z, 0.0, fwn.x);
          float fwl = length(fwt);
          fwt = fwl > 1e-4 ? fwt / fwl : vec3(1.0, 0.0, 0.0);
          vec3 fwb = vec3(0.0, 1.0, 0.0) - fwn * fwn.y;
          vSlope = length(fwb);
          fwb = vSlope > 1e-4 ? fwb / vSlope : vec3(0.0, 0.0, -1.0);
          #if defined(USE_INSTANCING) && !defined(FACADE_FACES)
            fwt = mat3(instanceMatrix) * fwt; fwb = mat3(instanceMatrix) * fwb;
          #endif
          // a level face has no wall direction of its own: its frame is its grid's axes, the x a cell's cube and a piece's
          // skin already lie along, turned by the yaw where the mesh stands in the world's (a shell, a face at rest)
          if (fwl <= 1e-4) {
            vSlope = 1.0;
            #if defined(FACADE_FACES) || !(defined(USE_INSTANCING) || defined(FACADE_SKIN))
              fwt = vec3(cos(vFrame.z), 0.0, -sin(vFrame.z)); fwb = vec3(-sin(vFrame.z), 0.0, -cos(vFrame.z));
            #endif
          }
          vWallT = normalize(mat3(modelViewMatrix) * fwt);
          vWallB = normalize(mat3(modelViewMatrix) * fwb);
        }`),l.fragmentShader=l.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        if (uFade.x < 1.0 || uFade.y > 0.5) { if ((uFade.y > 0.5) == (bayer4(gl_FragCoord.xy) < uFade.x)) discard; }`).replace("#include <common>",`#include <common>
        uniform float uNight;
        uniform float uTime;
        uniform float uLit;
        uniform float uRelief;
        uniform vec2 uFade;
        float bayer4(vec2 p) {
          ivec2 q = ivec2(mod(floor(p), 4.0));
          const float m[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
          return (m[q.x + q.y * 4] + 0.5) / 16.0;
        }
${xx}
        varying vec3 vWp;
        // flat: one exact normal per face. Interpolated, it jitters in its fifth decimal, and dotted with world positions a
        // kilometre from the origin that is centimetres of noise in every wall coordinate — a lattice over whole façades
        flat varying vec3 vWn;
        flat varying float vMat;
        varying float vBase;
        // flat, and rounded where read: interpolated, a constant 63 arrives as 62.99999 on some pixels and floor() calls a
        // wall the inside — the interior shader showed through every shell in a pixel lattice (found 2026-10-01)
        flat varying float vExt;
        flat varying vec4 vLook;
        flat varying vec3 vWall;
        flat varying vec3 vRoof;
        flat varying vec2 vTop;
        flat varying float vFaceBit;
        flat varying vec3 vFrame;
        flat varying vec3 vWallT;
        flat varying vec3 vWallB;
        flat varying float vSlope;
        varying vec3 vCubeP;
        flat varying float vCellS;
        // the wall coordinate: from the building's anchor along the axis of its grid nearest the wall (a shell's wall and
        // the cells that replace it then agree to the millimetre), the wall's own tangent when no axis is within 12°
        float wallU(vec3 wp, vec3 n) {
          vec2 t = vec2(-n.z, n.x);
          float c = cos(vFrame.z), s = sin(vFrame.z);
          vec2 ax = vec2(c, -s), ay = vec2(-s, -c);
          float dx = dot(t, ax), dy = dot(t, ay);
          vec2 a = abs(dx) >= abs(dy) ? ax * sign(dx) : ay * sign(dy);
          if (max(abs(dx), abs(dy)) < 0.978) a = t;
          return dot(wp.xz - vFrame.xy, a);
        }
        // a hash that scales its input down before anything else (Hoskins' hash12): the first one multiplied world metres by
  // 851 and ran out of float precision across the city — white speckle on every wall a kilometre from the origin
  float h21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
        float vnoise(vec2 p) {
          vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
        }
        float h11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
        vec2 h22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
        // bend: the normal the lights see, in the wall's own frame (along it, up it, out of it): turned where a window's
        // side, a sill or a bay's face is. glass: how much of the pixel is glass that shows the sky (main)
        struct Surf { vec3 albedo; float rough; float metal; vec3 emit; vec3 bend; float glass; };
        // the wall's own frame in view space (along it, up it): the vertex shader's, whatever has moved the matter
        vec3 gWallT;
        vec3 gWallB;
        // how much of the pixel is an opening in the wall (a window's or a door's hole and its sides): what is drawn
        // over the wall afterwards (a rusticated base's joints) stays off it
        float gHole;
        // the sun in a roof's frame, as fLean is the eye (how far a shadow runs for each metre of height), and how much of
        // the pixel its own parapet or plant keeps the sun off (taken from the direct light in main)
        vec2 gSun;
        float gShade;
        // window test on a wall: returns 1 inside a pane
        float paneMask(vec2 uv, vec2 pitch, vec2 size, vec2 off) {
          vec2 c = mod(uv - off, pitch);
          return (c.x > (pitch.x - size.x) * 0.5 && c.x < (pitch.x + size.x) * 0.5 && c.y > (pitch.y - size.y) * 0.5 && c.y < (pitch.y + size.y) * 0.5) ? 1.0 : 0.0;
        }
        vec2 paneId(vec2 uv, vec2 pitch, vec2 off) { return floor((uv - off) / pitch); }
        // which exterior bit a face in the building's frame reads: 1 +x, 2 −x, 4 +y(sim, three −z), 8 −y, 16 up, 32 down
        float faceBit(vec3 n) {
          if (n.x > 0.5) return 1.0; if (n.x < -0.5) return 2.0;
          if (n.z < -0.5) return 4.0; if (n.z > 0.5) return 8.0;
          if (n.y > 0.5) return 16.0; return 32.0;
        }
        // the inside of a building, seen on any face that was never its outside
        // a quarter round at a cube's edge: how far the surface drops, in cells, at t (−0.5..0.5 along the axis across the
        // edge) for a rounding of radius r cells
        float roundOff(float t, float r) {
          float e = min(t - (0.5 - r), r * 0.98);
          return e <= 0.0 ? 0.0 : r - sqrt(r * r - e * e);
        }
        Surf interior(vec3 wp, vec3 n, float matId, float base, vec3 tint) {
          Surf s; s.emit = vec3(0.0); s.metal = 0.0; s.rough = 0.9; s.bend = vec3(0.0, 0.0, 1.0); s.glass = 0.0;
          float seed = h21(tint.rg * 41.7 + tint.b);
          if (n.y > 0.5) { // the top of a cell is the floor of the room above: carpet, boards, tile
            vec3 carpet = seed < 0.25 ? vec3(0.3, 0.27, 0.36) : seed < 0.5 ? vec3(0.42, 0.29, 0.23) : seed < 0.75 ? vec3(0.27, 0.36, 0.31) : vec3(0.52, 0.46, 0.36);
            float tile = (mod(wp.x, 0.5) < 0.02 || mod(wp.z, 0.5) < 0.02) ? 0.85 : 1.0;
            s.albedo = carpet * (0.9 + 0.2 * vnoise(wp.xz * 3.0)) * tile; s.rough = 0.95;
            return s;
          }
          if (n.y < -0.5) { // the underside is a ceiling: tiles, light panels; exposed ones flicker
            vec2 cell = floor(wp.xz / vec2(1.2, 0.6));
            float panel = step(0.7, h21(cell * 0.37 + seed));
            float flick = step(0.35, h21(cell + floor(uTime * 9.0) * 0.013)) * step(0.06, h21(cell * 1.7 + floor(uTime * 2.0)));
            float grid = (mod(wp.x, 1.2) < 0.03 || mod(wp.z, 0.6) < 0.03) ? 0.8 : 1.0;
            s.albedo = vec3(0.82, 0.8, 0.74) * (0.9 + 0.1 * vnoise(wp.xz * 4.0)) * grid;
            s.emit = vec3(1.0, 0.95, 0.8) * panel * (0.2 + 0.8 * flick) * 1.3;
            return s;
          }
          float v = wp.y - base;
          if ((matId > 1.5 && matId < 2.5) || (matId > 3.5 && matId < 4.5)) { // a slab's or core's cut edge: raw structure
            float g = vnoise(wp.xz * 2.0 + wp.y);
            s.albedo = mix(vec3(0.5, 0.49, 0.46), vec3(0.6, 0.58, 0.54), g);
            float rebar = (mod(v, 0.45) < 0.03) ? 1.0 : 0.0;
            s.albedo = mix(s.albedo, vec3(0.3, 0.22, 0.18), rebar * 0.6);
            s.rough = 0.85;
            return s;
          }
          // a wall's inside: paint, a skirting at each floor, a doorway here and there
          vec3 paint = seed < 0.5 ? vec3(0.86, 0.84, 0.78) : vec3(0.78, 0.82, 0.8);
          float band = (mod(v, 3.4) < 0.12) ? 0.6 : 1.0;
          s.albedo = paint * band * (0.92 + 0.08 * vnoise(wp.xz * 2.0 + wp.y));
          float u = abs(n.x) > abs(n.z) ? wp.z : wp.x;
          float door = paneMask(vec2(u, v), vec2(4.0, 3.4), vec2(0.9, 2.1), vec2(1.3, 0.0)) * step(0.6, h21(floor(vec2(u, v) / vec2(4.0, 3.4)) + seed));
          s.albedo = mix(s.albedo, vec3(0.35, 0.25, 0.18), door);
          return s;
        }
        // ---- the outside: an archetype per building (rules.ts lookOf), every pattern faded to its average where it is finer than a pixel ----
        // aa: 1 where a feature of size sz (metres) spans several pixels, 0 where it is sub-pixel (draw the average instead of aliasing)
        float aa(float fw, float sz) { return 1.0 - smoothstep(0.18, 0.55, fw / max(sz, 1e-3)); }
        // is an office zone lit? Floors are busy or quiet together (a tenant per floor), so a tower at night is banded, not checkered
        // mean ≈ 0.28: a downtown at half past nine, most floors dark, a few busy ones
        float officeLit(vec2 zone, float level, float seed) {
          float busy = h21(vec2(level * 0.37, seed * 7.3));
          return step(1.0 - mix(0.05, 0.75, busy * busy), h21(zone + seed * 3.0));
        }
        // what a dark zone has of its neighbours' light along the floor: most at the side a lit one is on (x: 0..1 across
        // the zone), so lit and dark floor space run into each other and a tower at night is no board of squares
        float officeSpill(vec2 zone, float level, float seed, float x) {
          float l = officeLit(zone - vec2(1.0, 0.0), level, seed), r = officeLit(zone + vec2(1.0, 0.0), level, seed);
          return 0.24 * (l * (1.0 - x) * (1.0 - x) + r * x * x) + 0.03 * (l + r);
        }
        // the night's own light in a dark room: the street's and the sky's glow coming in through the glass (given to
        // roomAt as daylight is, so it falls off from the window). Faint, and it is there with the building's power off
        vec3 nightIn() { return vec3(0.5, 0.6, 0.85) * 0.075 * uNight * uNight; }
        // a box in a repeating cell: 1 inside [lo, hi] of each axis, soft by a pixel
        float boxIn(vec2 c, vec2 lo, vec2 hi, float fw) {
          vec2 a = smoothstep(lo - fw, lo + fw, c) * (1.0 - smoothstep(hi - fw, hi + fw, c));
          return a.x * a.y;
        }
        // 1 between a and b along one axis, soft by a pixel
        float spanIn(float x, float a, float b, float fw) { return smoothstep(a - fw, a + fw, x) * (1.0 - smoothstep(b - fw, b + fw, x)); }
        // how much of a pixel fw wide a line of half-width hw, d away, covers: dimmer once it is thinner than the pixel
        float lineAt(float d, float hw, float fw) { fw = max(fw, 1e-4); return clamp((hw - abs(d)) / fw + 0.5, 0.0, 1.0) * min(1.0, 2.0 * hw / fw); }
        // How much of a pixel w tall, centred at x, lies in a band lo..hi that repeats every p: the band's exact share under
        // a box filter, so a floor's band of windows or a spandrel has no hard edge at any range and runs into its
        // average by itself as a floor nears a pixel (a band drawn with its edge softened by a pixel is still a square
        // wave: at two or three pixels a floor it beats against the pixel rows)
        float bandBox(float x, float lo, float hi, float p, float w) {
          w = max(w, 1e-3);
          float a = x - 0.5 * w, b = x + 0.5 * w, fa = floor(a / p), fb = floor(b / p);
          return ((fb - fa) * (hi - lo) + clamp(b - fb * p - lo, 0.0, hi - lo) - clamp(a - fa * p - lo, 0.0, hi - lo)) / w;
        }
        // An opening set back into the wall, its depth seen by parallax (point-to-point's wall, 2026-11-19; ADR-0046). c is
        // metres within its module, lo..hi the hole, lean how far a thing slides along and up the wall for each metre it is
        // set back, from where the eye is. back: how much of the pixel is the back of the hole; rev: how much its side,
        // and side which way that side faces (in the wall's frame); q: where on the back the eye's ray lands
        void openAt(vec2 c, vec2 lo, vec2 hi, float depth, vec2 lean, float fw, out float back, out float rev, out vec3 side, out vec2 q) {
          float open = boxIn(c, lo, hi, fw);
          q = c - depth * lean;
          float b = boxIn(q, lo, hi, fw);
          vec2 over = max(lo - q, q - hi);
          side = over.x > over.y ? vec3(q.x < lo.x ? 1.0 : -1.0, 0.0, 0.0) : vec3(0.0, q.y < lo.y ? 1.0 : -1.0, 0.0);
          back = open * b; rev = open * (1.0 - b);
        }
        // which of its building's fronts a wall is (rules.ts frontBit): the grid direction its normal lies nearest
        float frontOf(vec3 n) {
          float c = cos(vFrame.z), s = sin(vFrame.z);
          float gx = dot(n.xz, vec2(c, -s)), gy = dot(n.xz, vec2(-s, -c));
          return abs(gx) * 1.03 >= abs(gy) ? (gx > 0.0 ? 1.0 : 2.0) : (gy > 0.0 ? 4.0 : 8.0);
        }
        // Rooms seen through glass, with no geometry and no texture (interior mapping; founder, 2026-12-22: "see inside
        // of glass buildings at night ... the room moving behind glass", then "clear-glass rooms in buildings in the day,
        // too, and some variety"). The eye's ray enters the glass at c, metres within a room W wide and H high with its
        // floor at 0, and runs back by the wall frame's lean (openAt): x along the wall, y up, z back from the glass.
        // roomBox: where that ray meets a box lo..hi, in metres set back (1e6 a miss), and the face met (1 a side,
        // 2 its top or underside, 3 its front)
        float roomBox(vec2 c, vec2 lean, vec3 lo, vec3 hi, out float face) {
          vec3 o = vec3(c, 0.0);
          vec3 d = vec3(abs(lean.x) < 1e-4 ? -1e-4 : -lean.x, abs(lean.y) < 1e-4 ? -1e-4 : -lean.y, 1.0);
          vec3 a = (lo - o) / d, b = (hi - o) / d;
          vec3 mn = min(a, b), mx = max(a, b);
          float tn = max(max(mn.x, mn.y), mn.z), tf = min(min(mx.x, mx.y), mx.z);
          face = 0.0;
          if (tn > tf || tn < 0.0) return 1e6;
          face = tn == mn.z ? 3.0 : tn == mn.y ? 2.0 : 1.0;
          return tn;
        }
        // a piece of furniture: the nearest so far is kept. colour.a: 0 a thing, 1 a screen (its own light), 2 a lamp's
        // shade (lit only with the room's lamps)
        void roomPut(vec2 c, vec2 lean, vec3 lo, vec3 hi, vec4 colour, inout float t, inout vec4 alb, inout float face) {
          float f;
          float tb = roomBox(c, lean, lo, hi, f);
          if (tb < t) { t = tb; alb = colour; face = f; }
        }
        // The room: its walls, ceiling and floor, and what stands in it as boxes the ray is run against, so a desk has
        // a top when seen from above and slides against the wall behind it. use: 0 a workplace, 1 a home. Each room
        // (id, seed) is one of a few kinds: an open office, a meeting room, a lounge, a bare floor between tenants; a
        // living room, a bedroom, a kitchen. lamp: the room's own light, colour times strength (nothing when it is
        // dark); day: the daylight coming in through the glass, which falls off with the depth and lights what faces
        // the window most. What comes back is what the glass shows, as light. As the lean goes to nothing with distance
        // the ray runs straight back and the room is its back wall, flat
        vec3 roomAt(vec2 c, float W, float H, float D, vec2 lean, vec2 id, float seed, float fw, float use, vec3 lamp, vec3 day) {
          float tx = lean.x > 1e-4 ? c.x / lean.x : lean.x < -1e-4 ? (c.x - W) / lean.x : 1e6;
          float ty = lean.y > 1e-4 ? c.y / lean.y : lean.y < -1e-4 ? (c.y - H) / lean.y : 1e6;
          float tR = min(min(tx, ty), D);
          float h = h21(id * 1.31 + seed * 11.0), h2 = h21(id * 2.17 + seed * 3.7 + 5.1), h3 = h21(id * 3.3 + seed * 1.7 + 9.2);
          float kind = use > 1.5 ? 7.0 : use < 0.5 ? (h3 < 0.56 ? 0.0 : h3 < 0.74 ? 1.0 : h3 < 0.9 ? 2.0 : 3.0) : (h3 < 0.4 ? 4.0 : h3 < 0.75 ? 5.0 : 6.0);
          bool home = kind > 3.5 && kind < 6.5, bare = kind == 3.0;
          float t = tR, face = 0.0;
          vec4 alb = vec4(0.0);
          vec3 wood = mix(vec3(0.42, 0.3, 0.2), vec3(0.72, 0.62, 0.48), h2), pale = vec3(0.82, 0.8, 0.76), dark = vec3(0.1, 0.1, 0.11);
          vec3 cloth = mix(mix(vec3(0.55, 0.2, 0.16), vec3(0.2, 0.36, 0.5), h), mix(vec3(0.66, 0.6, 0.5), vec3(0.3, 0.42, 0.3), h2), step(0.5, h3 * 7.0 - floor(h3 * 7.0)));
          vec3 leaf = vec3(0.14, 0.34, 0.14);
          if (kind == 0.0) {
            // an open office: a row of desks with a screen on most and someone at some, a second row behind as shapes
            float z = D * (0.2 + 0.16 * h2);
            for (int i = 0; i < 3; i++) {
              float x = 0.35 + h * 0.5 + float(i) * 1.85;
              if (x + 1.5 > W) break;
              float hd = h21(vec2(float(i) + id.x * 3.0, id.y) + seed);
              roomPut(c, lean, vec3(x, 0.66, z), vec3(x + 1.5, 0.74, z + 0.75), vec4(mix(pale, wood, step(0.5, h)), 0.0), t, alb, face);
              if (hd > 0.25) roomPut(c, lean, vec3(x + 0.45, 0.8, z + 0.5), vec3(x + 1.05, 1.18, z + 0.55), vec4(0.5, 0.62, 0.85, 1.0), t, alb, face);
              if (hd > 0.5) roomPut(c, lean, vec3(x + 0.52, 0.0, z + 0.85), vec3(x + 0.96, 1.15 + 0.2 * hd, z + 1.15), vec4(mix(dark, cloth, 0.6 * hd), 0.0), t, alb, face);
            }
          } else if (kind == 1.0) {
            // a meeting room: one long table, people along its far side, a screen on the back wall
            float z = D * 0.32, x0 = W * 0.18, x1 = W * 0.82;
            roomPut(c, lean, vec3(x0, 0.66, z), vec3(x1, 0.74, z + 1.3), vec4(wood, 0.0), t, alb, face);
            for (int i = 0; i < 3; i++) {
              float x = x0 + 0.3 + float(i) * (x1 - x0 - 1.0) * 0.5;
              if (h21(vec2(float(i), id.x + id.y) + seed) > 0.45) roomPut(c, lean, vec3(x, 0.0, z + 1.45), vec3(x + 0.44, 1.28, z + 1.75), vec4(mix(dark, cloth, 0.5), 0.0), t, alb, face);
              roomPut(c, lean, vec3(x, 0.0, z - 0.6), vec3(x + 0.46, 0.9, z - 0.15), vec4(dark * 1.6, 0.0), t, alb, face);
            }
          } else if (kind == 2.0 || kind == 4.0) {
            // a lounge, or a home's living room: a sofa, a low table, a plant by the glass; at home the sofa is against
            // the back wall with a standing lamp beside it
            float z = home ? D - 1.05 : D * 0.4, x0 = W * 0.14, x1 = min(W * 0.14 + 2.2, W * 0.7);
            roomPut(c, lean, vec3(x0, 0.0, z), vec3(x1, 0.42, z + 0.9), vec4(cloth, 0.0), t, alb, face);
            roomPut(c, lean, vec3(x0, 0.42, z + 0.68), vec3(x1, 0.86, z + 0.9), vec4(cloth * 0.9, 0.0), t, alb, face);
            roomPut(c, lean, vec3(x0 + 0.4, 0.3, z - 1.1), vec3(x1 - 0.4, 0.38, z - 0.5), vec4(wood, 0.0), t, alb, face);
            float px = W * (0.8 + 0.1 * h2);
            roomPut(c, lean, vec3(px, 0.0, 0.45), vec3(px + 0.36, 0.42, 0.81), vec4(0.5, 0.36, 0.28, 0.0), t, alb, face);
            roomPut(c, lean, vec3(px - 0.2, 0.42, 0.3), vec3(px + 0.56, 1.35 + 0.4 * h, 0.96), vec4(leaf * (0.8 + 0.5 * h2), 0.0), t, alb, face);
            if (home) roomPut(c, lean, vec3(x1 + 0.2, 1.25, z + 0.35), vec3(x1 + 0.6, 1.62, z + 0.75), vec4(1.0, 0.86, 0.6, 2.0), t, alb, face);
          } else if (kind == 3.0) {
            // a bare floor between tenants: columns, a stack of boards
            roomPut(c, lean, vec3(W * 0.22, 0.0, D * 0.45), vec3(W * 0.22 + 0.5, H, D * 0.45 + 0.5), vec4(0.5, 0.5, 0.48, 0.0), t, alb, face);
            roomPut(c, lean, vec3(W * 0.74, 0.0, D * 0.45), vec3(W * 0.74 + 0.5, H, D * 0.45 + 0.5), vec4(0.5, 0.5, 0.48, 0.0), t, alb, face);
            roomPut(c, lean, vec3(W * 0.4, 0.0, D * 0.25), vec3(W * 0.4 + 1.2, 0.3 + 0.5 * h, D * 0.25 + 2.2), vec4(0.62, 0.52, 0.36, 0.0), t, alb, face);
          } else if (kind == 7.0) {
            // an airport's hall or gate lounge (ADR-0071): two rows of seats back to back along the glass, people at some of
            // them and one walking, a white column, a gate's lit board hung over the way through
            roomPut(c, lean, vec3(1.2, 0.0, 1.7), vec3(W * 0.42, 0.86, 2.9), vec4(mix(dark * 1.5, cloth, 0.45), 0.0), t, alb, face);
            roomPut(c, lean, vec3(W * 0.55, 0.0, 1.7), vec3(W - 1.4, 0.86, 2.9), vec4(mix(dark * 1.5, cloth, 0.45), 0.0), t, alb, face);
            for (int i = 0; i < 4; i++) {
              float x = W * (0.12 + 0.23 * float(i)) + h21(vec2(float(i) + id.x * 5.0, id.y) + seed) * 1.6, up = step(0.6, fract(h * 7.0 + float(i) * 0.37));
              roomPut(c, lean, vec3(x, 0.0, 1.9 + 2.2 * up), vec3(x + 0.46, 1.25 + 0.45 * up, 2.4 + 2.2 * up), vec4(mix(dark, cloth.zxy, 0.7), 0.0), t, alb, face);
            }
            roomPut(c, lean, vec3(W * 0.5 - 0.4, 0.0, 4.4), vec3(W * 0.5 + 0.4, H, 5.2), vec4(0.86, 0.86, 0.84, 0.0), t, alb, face);
            float by = min(H - 1.0, 3.3);
            roomPut(c, lean, vec3(W * 0.7, by, 5.6), vec3(W * 0.7 + 2.6, by + 0.62, 5.8), vec4(mix(vec3(1.0, 0.8, 0.25), vec3(0.4, 0.7, 1.0), step(0.5, h2)), 1.0), t, alb, face);
          } else if (kind == 5.0) {
            // a bedroom: a bed from the back wall with its pillows, a wardrobe in the corner, a lamp by the bed
            float x0 = W * 0.12, x1 = min(x0 + 1.6, W * 0.62);
            roomPut(c, lean, vec3(x0, 0.0, D - 2.1), vec3(x1, 0.5, D - 0.08), vec4(mix(pale, cloth, 0.55), 0.0), t, alb, face);
            roomPut(c, lean, vec3(x0 + 0.1, 0.5, D - 0.62), vec3(x1 - 0.1, 0.64, D - 0.16), vec4(pale, 0.0), t, alb, face);
            roomPut(c, lean, vec3(x0 - 0.05, 0.0, D - 0.08), vec3(x1 + 0.05, 1.05, D), vec4(wood, 0.0), t, alb, face);
            roomPut(c, lean, vec3(W * 0.72, 0.0, D - 0.62), vec3(W - 0.06, min(2.05, H - 0.15), D), vec4(wood * 0.85, 0.0), t, alb, face);
            roomPut(c, lean, vec3(x1 + 0.12, 0.62, D - 0.42), vec3(x1 + 0.4, 0.9, D - 0.14), vec4(1.0, 0.84, 0.58, 2.0), t, alb, face);
          } else {
            // a kitchen: the counter along the back wall with cupboards over it, a tall fridge, a table nearer the glass
            roomPut(c, lean, vec3(0.0, 0.0, D - 0.62), vec3(W * 0.76, 0.9, D), vec4(mix(pale, cloth, 0.3), 0.0), t, alb, face);
            roomPut(c, lean, vec3(0.0, 1.45, D - 0.36), vec3(W * 0.76, min(2.15, H - 0.1), D), vec4(mix(pale, wood, step(0.5, h)), 0.0), t, alb, face);
            roomPut(c, lean, vec3(W * 0.78, 0.0, D - 0.68), vec3(W - 0.05, min(1.85, H - 0.2), D), vec4(0.74, 0.76, 0.78, 0.0), t, alb, face);
            roomPut(c, lean, vec3(W * 0.2, 0.66, 1.1), vec3(W * 0.2 + 1.1, 0.74, 1.9), vec4(wood, 0.0), t, alb, face);
          }
          vec2 q = c - t * lean;
          float up = clamp(q.y / H, 0.0, 1.0);
          vec3 wallC = home ? mix(mix(vec3(0.82, 0.76, 0.64), vec3(0.66, 0.72, 0.74), h), mix(vec3(0.7, 0.44, 0.34), vec3(0.5, 0.58, 0.46), h2), step(0.78, h3 * 5.0 - floor(h3 * 5.0)))
            : bare ? vec3(0.5, 0.5, 0.48) : kind == 7.0 ? vec3(0.74, 0.68, 0.58) : mix(vec3(0.66, 0.63, 0.58), vec3(0.52, 0.58, 0.62), h);
          // the daylight: strongest at the glass, a quarter of it four metres in, a little bounced everywhere
          float fall = 1.0 / (1.0 + 0.2 * t * t);
          vec3 col; float lampL, dayL, glow = 0.0;
          if (face > 0.5) {
            // furniture: its top catches the ceiling's light, its front the window's
            col = alb.rgb; glow = alb.a;
            lampL = face > 2.5 ? 0.4 + 0.2 * up : face > 1.5 ? 0.8 : 0.3;
            dayL = (face > 2.5 ? 1.0 : face > 1.5 ? 0.8 : 0.4) * fall + 0.1;
          } else if (t > D - 1e-3) {
            // the back wall: a door in it, and by the kind a lit board, a wall screen, pictures or the tiles over a counter
            col = wallC; lampL = 0.34 + 0.3 * up; dayL = 0.7 * fall + 0.1;
            float door = boxIn(vec2(q.x - (0.1 + 0.5 * h2) * max(W - 1.0, 0.1), q.y), vec2(0.0, 0.0), vec2(0.95, 2.1), fw);
            if (kind < 0.5 || kind == 2.0) col = mix(col, wallC * 0.3, door * 0.85);
            if (kind == 7.0) {
              // the shops across the hall: a lit front in each half, the wall over them washed by a row of lamps at the
              // ceiling, each a pool that widens and fades on its way down (evenly lit, a hall was a slab of one grey)
              float dn = max(H - q.y, 0.0), px = mod(q.x, 3.6) - 1.8, pw = 0.3 + 0.3 * dn;
              lampL = mix(0.42, 0.14 + 1.15 * exp(-px * px / (pw * pw)) / (1.0 + 0.32 * dn), aa(fw, 3.6));
              float fx = mod(q.x, W * 0.5), shopY = min(3.4, H - 0.6);
              float shp = boxIn(vec2(fx, q.y), vec2(0.5, 0.1), vec2(W * 0.5 - 0.5, shopY), fw), sg = boxIn(vec2(fx, q.y), vec2(1.2, shopY - 0.75), vec2(W * 0.5 - 2.0, shopY - 0.2), fw);
              float hs = h21(vec2(floor(q.x / (W * 0.5)) + id.y * 7.0, id.x) + seed), h4 = fract(hs * 17.3);
              // two in five have none: a plain wall, darker, with a poster on some of it
              float open7 = step(0.4, h4), poster = boxIn(vec2(fx, q.y), vec2(2.0 + 2.0 * hs, 0.9), vec2(3.6 + 2.0 * hs, 2.9), fw) * step(0.2, h4) * (1.0 - open7);
              shp *= open7; sg *= open7; col = mix(col, mix(vec3(0.16, 0.4, 0.52), vec3(0.9, 0.62, 0.22), step(0.3, h4)), poster);
              col = mix(col, vec3(0.95, 0.86, 0.7) * (0.7 + 0.5 * vnoise(q * vec2(1.7, 1.1) + hs * 9.0)), shp);
              col = mix(col, 0.45 + 0.45 * cos(6.283 * (hs + vec3(0.0, 0.33, 0.67))), sg); glow = max(max(shp * 0.7, sg), poster * 0.5);
            } else if (kind < 1.5) {
              float board = boxIn(vec2(q.x - (kind < 0.5 ? 0.62 + 0.18 * h : 0.3) * W, q.y), vec2(0.0, 1.0), vec2(kind < 0.5 ? 1.5 : 0.4 * W, 1.9), fw) * step(kind < 0.5 ? 0.55 : 0.0, h2);
              col = mix(col, vec3(0.75, 0.85, 1.0), board); glow = board;
            } else if (kind == 4.0 || kind == 5.0) {
              float fx = mod(q.x + h * 2.0, 1.3);
              float pic = boxIn(vec2(fx, q.y), vec2(0.3, 1.25), vec2(0.3 + 0.35 + 0.4 * h2, 1.75 + 0.2 * h), fw) * step(0.35, h21(vec2(floor((q.x + h * 2.0) / 1.3), id.y) + id.x + seed));
              col = mix(col, mix(vec3(0.2, 0.26, 0.34), vec3(0.72, 0.5, 0.3), h21(vec2(floor((q.x + h * 2.0) / 1.3), 3.0) + id)), pic);
            } else if (kind == 6.0) {
              col = mix(col, vec3(0.86, 0.87, 0.85), spanIn(q.y, 0.9, 1.45, fw));
            }
          } else if (ty < tx) {
            if (lean.y < 0.0) {
              // the ceiling: at work tiles with light panels in them running back from the glass; at home plain
              float pan = home || bare ? 0.0 : boxIn(vec2(mod(q.x, 1.5), mod(t, 2.4)), vec2(0.25, 0.35), vec2(1.25, 1.55), fw);
              col = home ? vec3(0.8) : bare ? vec3(0.45) : mix(vec3(0.6), vec3(0.95), pan);
              lampL = mix(0.7, 1.4, pan); dayL = 0.4 * fall + 0.12;
              if (bare) lampL = 0.5;
            } else {
              // the floor: carpet at work, lighter in the pools under the panels; boards and sometimes a rug at home;
              // a slab on a bare floor
              float pool = 0.85 + 0.3 * boxIn(vec2(mod(q.x, 1.5), mod(t, 2.4)), vec2(0.1, 0.2), vec2(1.4, 1.7), fw);
              col = home ? wood * (0.9 + 0.15 * step(0.5, fract(q.x * 6.0))) : bare ? vec3(0.42, 0.42, 0.4) : mix(vec3(0.2, 0.2, 0.22), vec3(0.3, 0.26, 0.22), h2);
              if (kind == 4.0 || kind == 2.0) col = mix(col, cloth * 0.8 + 0.1, boxIn(vec2(q.x, t), vec2(W * 0.12, D * 0.35), vec2(W * 0.7, D * 0.8), fw) * step(0.3, h2));
              lampL = home ? 0.6 : 0.62 * pool; dayL = 1.0 * fall + 0.1;
            }
          } else {
            // a side wall
            col = wallC * 0.9; lampL = 0.24 + 0.24 * up; dayL = 0.5 * fall + 0.1;
          }
          lampL *= 1.0 - 0.3 * t / D;
          if (kind == 0.0) {
            // the open office's second row, as shapes against what is behind
            float df = D * (0.62 + 0.14 * h2);
            if (df < t) {
              vec2 qf = c - df * lean;
              float fx = mod(qf.x + h * 1.7, 1.7), hd = h21(vec2(floor((qf.x + h * 1.7) / 1.7), id.y) + id.x * 0.37 + seed);
              float desk = boxIn(vec2(fx, qf.y), vec2(0.15, 0.0), vec2(1.5, 0.74), fw);
              float screen = boxIn(vec2(fx, qf.y), vec2(0.3, 0.8), vec2(0.72, 1.16), fw) * step(0.3, hd);
              float body = boxIn(vec2(fx, qf.y), vec2(0.86, 0.74), vec2(1.26, 1.2 + 0.5 * hd), fw) * step(0.55, hd);
              float inRoom = step(0.0, qf.x) * step(qf.x, W) * step(0.0, qf.y);
              col = mix(col, vec3(0.16, 0.16, 0.18), max(desk, body) * inRoom);
              col = mix(col, vec3(0.5, 0.62, 0.85), screen * inRoom); glow = max(glow * (1.0 - max(desk, body) * inRoom), screen * inRoom);
            }
          }
          float lampK = max(lamp.r, max(lamp.g, lamp.b)), dayK = max(day.r, max(day.g, day.b));
          vec3 lit = col * (lamp * lampL + day * dayL);
          // a screen gives its own light whenever the room is in use; a lamp's shade only with the lamps on
          if (glow > 1.5) lit += col * lampK * 2.4; else lit += col * glow * (lampK * 1.3 + dayK * 0.5);
          return lit;
        }
        // a window: a hole in the wall with its sides, and at the back of it a frame, the rail where the sashes meet, and
        // glass with what is behind it (blinds, curtains, a lit room at night); on the wall round it a sill that catches
        // the light with a line of shade under it, a head, casings. trim: the casings' width (0 none), the head's height
        // (0 none), 1 for a sill. mid: 1 while mouldings are bigger than a pixel
        Surf windowAt(vec2 c, vec2 lo, vec2 hi, vec2 id, vec2 litId, bool office, float seed, float fw, vec3 glassTint, float night, float warm, Surf wall, float frameW, vec3 frameCol, float depth, vec2 lean, vec3 trim, vec3 trimCol, float sash, float mid) {
          Surf s = wall;
          // the mouldings only while they are bigger than a pixel (and the relief is on): past that a fragment skips them
          if (mid > 0.0) {
            float sill = boxIn(c, vec2(lo.x - 0.1, lo.y - 0.13), vec2(hi.x + 0.1, lo.y), fw) * trim.z * mid;
            float head = boxIn(c, vec2(lo.x - 0.12, hi.y), vec2(hi.x + 0.12, hi.y + trim.y), fw) * step(0.01, trim.y) * mid;
            float casing = boxIn(c, vec2(lo.x - trim.x, lo.y), vec2(hi.x + trim.x, hi.y), fw) * step(0.01, trim.x) * mid;
            s.albedo = mix(s.albedo, trimCol, max(max(sill, head), casing));
            s.albedo *= 1.0 - 0.3 * boxIn(c, vec2(lo.x - 0.08, lo.y - 0.26), vec2(hi.x + 0.08, lo.y - 0.13), fw) * trim.z * mid;
            s.bend = mix(s.bend, vec3(0.0, 0.67, 0.74), sill);
          }
          if (mid > 0.0 && uWet + uSnow > 0.0) wxWindow(c, lo, hi, id, trim, mid, fw); // its ledges in the weather (weatherglsl.ts)
          float back, rev; vec3 side; vec2 q;
          openAt(c, lo, hi, depth, lean, fw, back, rev, side, q);
          gHole = back + rev;
          if (back + rev < 0.001) return s;
          float h = h21(id * 1.37 + seed * 17.0);
          float h2 = h21(id * 2.91 + seed * 5.0 + 3.1);
          vec2 sz = hi - lo;
          float inner = boxIn(q, lo + frameW, hi - frameW, fw);
          float rail = lineAt(q.y - (lo.y + sz.y * 0.5), 0.03, fw) + lineAt(q.x - (lo.x + sz.x * 0.5), 0.025, fw) * step(1.5, sz.x);
          inner *= 1.0 - min(1.0, rail) * sash * mid;
          // behind the glass by day: dark room, or blinds half down, or a pale curtain
          vec3 room = mix(vec3(0.05, 0.055, 0.06), vec3(0.11, 0.1, 0.09), h2);
          float blind = step(0.72, h) * step(mix(hi.y, lo.y, 0.2 + 0.7 * h2), q.y);
          room = mix(room, vec3(0.62, 0.58, 0.5), blind * 0.8);
          room = mix(room, vec3(0.5, 0.47, 0.42), step(0.9, h2) * 0.7);
          // the head's own shade on the top of the glass
          float top = smoothstep(hi.y - frameW - 0.18, hi.y - frameW, q.y);
          vec3 glass = mix(glassTint, room, 0.55) * (1.0 - 0.3 * top);
          // lit at night: a share of rooms, warm or cool, some brighter, a few the blue of a television
          float lit = (office ? officeLit(litId, litId.y, seed) : step(1.0 - warm, h21(litId + seed * 9.1 + 0.37))) * night;
          float zone = h21(litId * 1.9 + seed);
          vec3 lamp = office ? mix(vec3(0.7, 0.76, 0.82), vec3(0.95, 0.88, 0.72), step(0.7, zone)) : mix(vec3(1.0, 0.7, 0.42), vec3(0.95, 0.82, 0.62), step(0.6, h2));
          lamp = mix(lamp, vec3(0.45, 0.6, 1.0) * (0.7 + 0.3 * sin(uTime * 7.0 + h * 40.0)), office ? 0.0 : step(0.95, h21(id * 0.7 + 1.9)));
          // the side of the hole is the wall's own stuff (the casing's, on a house), and faces across the opening
          vec3 revCol = mix(wall.albedo * 0.92, trimCol * 0.9, step(0.01, trim.x));
          s.albedo = mix(mix(s.albedo, revCol, rev), mix(frameCol, glass, inner), back);
          s.metal = mix(s.metal * (1.0 - rev), mix(0.1, 0.65, inner), back);
          s.rough = mix(mix(s.rough, 0.85, rev), mix(0.6, 0.12, inner), back);
          // the lit room itself behind the pane, while its furniture is more than a pixel: its walls, its ceiling's light,
          // what stands in it, sliding as the eye passes; a drawn blind is the flat glow it was
          // and by day the same room by the light the window lets in, dimmer than the street, under the glass's reflection
          float gain = office ? 0.25 + 0.2 * zone : 0.3 + 0.45 * h2;
          float dayIn = (1.0 - smoothstep(0.05, 0.5, uNight)) * 0.3;
          // a dark window at night shows its room faintly by the night's glow, never a black pane
          vec3 amb = nightIn() * 0.8;
          s.emit = (lamp * lit * gain * (1.0 - blind * 0.5) + amb * 0.3 * (1.0 - blind)) * inner * back;
          if (mid > 0.01 && lit + dayIn + amb.b > 0.001) {
            vec3 rm = roomAt(vec2(q.x - lo.x + 0.9, q.y - lo.y + 0.9), sz.x + 1.8, sz.y + 1.5, 4.2, lean, id, seed, fw, office ? 0.0 : 1.0, lamp * lit * gain * 2.2, vec3(0.95, 0.97, 1.0) * dayIn + amb);
            s.emit = mix(s.emit, rm * inner * back, mid * (1.0 - blind));
          }
          // no two panes are quite parallel: each shows its own piece of the sky
          vec2 tilt = (h22(id + seed * 3.0) - 0.5) * 0.06 * mid;
          s.bend = mix(mix(s.bend, side, rev), vec3(tilt, 1.0), back * inner);
          s.glass = back * inner * (1.0 - blind * 0.8) * 0.5;
          return s;
        }
        // ---- a building's top (ADR-0046, amendment of 2026-12-22: roofs): what a helicopter sees most of ----
        // The lid is the parapet's coping; the roof lies d below it and is seen through it by the same parallax as an
        // opening in a wall (openAt), so the far parapet shows its inner face and the near one hides its foot. One box a
        // cell stands on it, or on a tower one block in the middle, met by the eye's ray as a room's furniture is
        // (roomBox). The sun runs by the same rule (gSun), so what stands shades what lies. One edge at a time, never a
        // fine repeat, so it holds until a feature is about a pixel (roofK) where a wall's pattern must go sooner
        float roofK(float fw, float sz) { return 1.0 - smoothstep(0.5, 1.5, fw / sz); }
        // h: half the roof's rectangle; kind: rules.ts ROOF; own: how much of what stands on it is ours to invent (nothing
        // where the photograph shows the roof's own). s.albedo comes in as the roof's colour and is only shaded
        void roofTop(inout Surf s, vec3 wp, vec3 wall, float arch, float seed, float top, vec2 h, float kind, vec2 lean, float fw, float own) {
          float fc = cos(vFrame.z), fs = sin(vFrame.z), sm = min(h.x, h.y);
          vec2 r = wp.xz - vFrame.xy, p = vec2(dot(r, vec2(fc, -fs)), dot(r, vec2(-fs, -fc)));
          float day = 1.0 - uNight;
          if (kind > 0.5 && kind < 2.5) {
            // pitched: no height to it (the lid is flat), but each slope is lit as it leans, with courses, a ridge and
            // eaves. The ridge runs along the longer side; a hip turns its ends down too
            vec2 a = abs(p);
            bool alongX = h.x > h.y;
            float across = alongX ? a.y : a.x, end = alongX ? h.x - a.x : h.y - a.y, e = sm - across;
            bool onEnd = kind > 1.5 && end < e;
            vec2 dir = (alongX != onEnd) ? vec2(0.0, sign(p.y)) : vec2(sign(p.x), 0.0);
            float run = onEnd ? end : e, ridge = onEnd ? e - end : kind > 1.5 ? min(across, end - e) : across;
            s.bend = vec3(dir * 0.5 * smoothstep(0.0, 0.15 + fw, ridge) * uLit, 0.87);
            s.albedo *= 1.0 - 0.16 * (1.0 - smoothstep(0.0, 0.06, mod(run, 0.3))) * aa(fw, 0.3);
            s.albedo *= 1.0 + 0.22 * lineAt(ridge, 0.14, fw);
            s.albedo = mix(s.albedo, vec3(0.75, 0.74, 0.7), lineAt(run, 0.16, fw) * 0.6);
            return;
          }
          bool tower = top > 45.0 && arch != 7.0 && sm > 5.0 && kind < 0.5;
          float d = tower ? min(4.5, sm * 0.34) : top < 12.0 ? 0.6 : 0.95;
          float cop = min(tower ? 0.7 : top < 12.0 ? 0.28 : 0.42, sm * 0.15);
          vec2 hi = h - cop;
          float k = roofK(fw, d) * uRelief * uLit;
          if (k < 0.01) return;
          // at a grazing eye or a low sun the slide is held, so a box and its shadow stay in their own cell
          vec2 le = lean * k * min(1.0, 1.6 / max(length(lean), 1e-3)), ls = gSun * k * min(1.0, 2.6 / max(length(gSun), 1e-3));
          float back, rev; vec3 side; vec2 q;
          openAt(p, -hi, hi, d, le, fw, back, rev, side, q);
          vec3 deck = s.albedo, cap = mix(wall, vec3(0.72, 0.71, 0.68), 0.45);
          // ---- what the roof is laid with: sheets three metres wide, a lap between them, a repair here and there; a
          // parking deck's stalls ----
          if (arch == 7.0) {
            float row = mod(q.y + h.y, 17.0), stall = 1.0 - spanIn(row, 5.2, 11.8, fw);
            deck = mix(deck, vec3(0.85), lineAt(mod(q.x, 2.7) - 1.35, 0.07, fw) * stall * aa(fw, 1.2) * 0.7);
          } else {
            float sk = aa(fw, 2.2);
            vec2 sh = h.x > h.y ? q.yx : q;
            float hs = h21(vec2(floor(sh.x / 3.0), floor(sh.y / 11.0)) + seed * 17.0);
            deck *= 1.0 + sk * ((hs - 0.5) * 0.12 - 0.16 * step(0.93, hs) - 0.3 * lineAt(mod(sh.x, 3.0) - 1.5, 0.05, fw));
          }
          vec2 in2 = hi - abs(q);
          deck *= 1.0 - 0.14 * k * (1.0 - smoothstep(0.0, d * 1.4, min(in2.x, in2.y)));
          float sh = 1.0 - boxIn(q + d * ls, -hi, hi, fw + 0.06);
          // ---- what stands on it ----
          float bk = 0.0, bt = 1e6, face = 0.0;
          vec2 c0 = vec2(0.0), bh = vec2(0.0), hc = vec2(0.5);
          float hb = 0.0; // its height
          bool sky = false;
          if (tower) {
            // the crown: a walkway inside the parapet, the plant room in the middle of the well
            hc = h22(vec2(seed * 31.0, seed * 17.0));
            bh = hi * mix(vec2(0.36), vec2(0.6), hc); hb = d - 0.25;
            c0 = (hc.yx - 0.5) * 0.7 * (hi - bh);
            bk = roofK(fw, sm * 0.25);
          } else if (kind < 0.5 && arch != 7.0 && sm > 2.6) {
            // the roof is cut into whole cells, one thing at most in each: a skylight on a house or a shed, a machine on
            // anything bigger
            sky = arch < 2.5 || arch == 8.0 || arch == 11.0;
            vec2 cn = max(vec2(1.0), floor(2.0 * hi / (arch == 8.0 ? vec2(6.0, 8.0) : sky ? vec2(5.0, 6.0) : vec2(8.0, 7.0)))), cs = 2.0 * hi / cn;
            vec2 ci = clamp(floor((q + hi) / cs), vec2(0.0), cn - 1.0);
            hc = h22(ci + seed * 23.0);
            hb = sky ? 0.3 : min(0.9, d - 0.05);
            bh = arch == 8.0 ? vec2(0.7, 2.2) : sky ? vec2(0.45, 0.7) + 0.35 * hc : vec2(1.2, 0.8) + vec2(0.7, 0.4) * hc.yx;
            vec2 room = max(cs * 0.5 - bh - hb * 1.6, vec2(0.0));
            c0 = (ci + 0.5) * cs - hi + (arch == 8.0 ? vec2(0.0) : (hc - 0.5) * 2.0 * room);
            bk = own * (1.0 - smoothstep(0.3, 0.9, fw)) * step(h21(ci * 1.7 + seed * 41.0), arch == 8.0 ? 1.0 : sky ? 0.4 : 0.3);
          }
          vec3 col = deck; vec3 bend = vec3(0.0, 0.0, 1.0);
          if (bk > 0.01) {
            vec3 blo = vec3(-bh, d - hb), bhi = vec3(bh, d);
            bt = roomBox(p - c0, le, blo, bhi, face);
            float sf;
            vec2 lb = ls * min(1.0, 1.6 / max(length(ls), 1e-3));
            if (bt > 1e5) sh = max(sh, bk * step(roomBox(q + d * lb - c0, lb, blo, bhi, sf), d));
            else {
              vec2 bp = p - bt * le - c0;
              vec3 bc = tower ? mix(deck, hc.y < 0.35 ? wall : hc.y < 0.65 ? vec3(0.3, 0.31, 0.32) : vec3(0.62, 0.62, 0.6), 0.55) : vec3(0.62, 0.63, 0.63);
              float bs = 1.0 - boxIn(p - bt * le + bt * ls, -hi, hi, fw + 0.06);
              if (face > 2.5) {
                if (sky) {
                  // a pane in its curb, with somebody's light under it at night
                  float pane = boxIn(bp, -bh + 0.1, bh - 0.1, fw);
                  bc = mix(vec3(0.8, 0.8, 0.77), vec3(0.2, 0.25, 0.29), pane);
                  s.glass = pane * bk * back; s.rough = mix(s.rough, 0.15, pane * bk * back);
                  s.emit = vec3(1.0, 0.8, 0.52) * 0.5 * pane * bk * back * step(0.6, hc.x) * uNight * uNight * uLit;
                } else {
                  // fans, dark throats in one row: along a machine; on half the towers a cooling tower's four or five
                  // down one side of the plant room, whose own roof has a rim (a field of them read as a toy's studs)
                  vec2 bl = bh.x > bh.y ? bp : bp.yx, hl = bh.x > bh.y ? bh : bh.yx;
                  float fp = tower ? min(5.0, hl.y * 1.1) : 1.5, fr = fp * 0.36;
                  float run = tower ? min(hl.x - 0.8, fp * 2.5) : hl.x - 0.2, fcs = 2.0 * run / max(1.0, floor(2.0 * run / fp));
                  float fx = (fract((bl.x + run) / fcs) - 0.5) * fcs, fy = bl.y - (tower ? hl.y - fr - 0.9 : 0.0);
                  float fan = (1.0 - smoothstep(fr - fw * 0.7, fr + fw * 0.7, length(vec2(fx, fy)))) * step(abs(bl.x), run);
                  bc *= 1.0 - 0.5 * fan * aa(fw, fp * 0.8) * (tower ? step(0.5, fract(hc.x * 7.0)) : 1.0);
                  if (tower) bc *= 0.93 + 0.14 * (1.0 - boxIn(bp, 0.5 - bh, bh - 0.5, fw));
                }
              } else {
                // its side, louvred
                bend = face > 1.5 ? vec3(0.0, sign(le.y), 0.05) : vec3(sign(le.x), 0.0, 0.05);
                bc *= 0.62 - 0.12 * step(0.5, fract(bt * 3.0)) * aa(fw, 0.33);
              }
              col = mix(col, bc, bk); sh = mix(sh, bs, bk); bend = mix(vec3(0.0, 0.0, 1.0), bend, bk);
            }
          }
          // the well, the parapet's inner face, its coping
          s.albedo = mix(cap, mix(col, wall * 0.8, rev), back + rev);
          s.albedo = mix(deck, s.albedo, k);
          s.bend = mix(mix(vec3(0.0, 0.0, 1.0), bend, back), vec3(side.xy, 0.05), rev);
          // most of a grey day's light comes from the whole sky, and a corner sees less of that too
          s.albedo *= 1.0 - 0.16 * sh * back * k * day;
          gShade = sh * back * k * day;
        }
        // ---- a pitched roof (ADR-0053): the slope is geometry, this is what it is laid with ----
        // Rows up the slope and tiles along it, in the slope's own coordinates (its height and the direction level in it, so
        // the shell, a skin and a tumbling piece agree). What is laid follows the colour: warm is clay, with a roll to each
        // tile; green is sheet metal with standing seams; the rest slates or shingles, laid flat and half over. All of it
        // goes with the pixel's size; what stays is the weathering in broad patches, the ridge and the eaves
        void pitchedRoof(inout Surf s, vec3 wp, vec3 n, float v, vec3 col, float seed, float eaves, float rise, float fw, float own) {
          float sl = max(vSlope, 0.2);
          vec3 hn = n.y > 0.99 ? vec3(cos(vFrame.z), 0.0, -sin(vFrame.z)) : normalize(vec3(n.x, 0.0, n.z));
          float u = wallU(wp, hn), r = (v - eaves) / sl;
          float clay = smoothstep(1.7, 2.4, col.r / max(col.b, 1e-3)), sheet = step(1.12, col.g / max(col.r, 1e-3));
          float rowH = mix(0.24, 0.36, clay), colW = mix(0.3, 0.24, clay);
          float row = floor(r / rowH), uu = u / colW + mod(row, 2.0) * 0.5 * (1.0 - clay);
          float near = aa(fw, colW) * own, rows = aa(fw, rowH) * own * (1.0 - sheet);
          vec3 alb = col;
          float one = h21(vec2(floor(uu), row) + seed * 13.0);
          alb *= 1.0 + (one - 0.5) * mix(0.34, 0.3, clay) * near * (1.0 - sheet);
          alb *= 1.0 - 0.34 * (1.0 - smoothstep(0.0, 0.3, fract(r / rowH))) * rows;
          float roll = fract(uu) - 0.5;
          alb *= 1.0 - 0.3 * smoothstep(0.3, 0.5, abs(roll)) * near * clay;
          s.bend = vec3(roll * 1.1 * clay * near * (1.0 - sheet), 0.0, 1.0);
          alb *= 1.0 - 0.3 * sheet * own * lineAt(mod(u, 0.6) - 0.3, 0.03, fw);
          // weather: patches a few metres wide, streaks down the slope
          float patchy = mix(0.5, vnoise(vec2(u, r) * 0.33 + seed * 40.0), aa(fw, 3.0));
          float streak = mix(0.5, vnoise(vec2(u * 1.3, r * 0.16) + seed * 21.0), aa(fw, 0.77));
          alb *= 1.0 + ((patchy - 0.5) * 0.26 + (streak - 0.5) * 0.2) * own;
          alb = mix(alb, vec3(dot(alb, vec3(0.33))) * vec3(0.95, 1.0, 0.9), smoothstep(0.62, 0.95, patchy) * 0.16 * own);
          // the ridge's cap, and the gutter's line along the eaves
          float d = (eaves + rise - v) / sl;
          alb = mix(alb, col * 0.72, (1.0 - smoothstep(0.2 - fw, 0.2 + fw, d)) * min(1.0, 0.4 / fw) * own);
          alb = mix(alb, vec3(0.16, 0.155, 0.15), spanIn(r, -0.2, 0.11, min(fw, 0.4)) * min(1.0, 0.22 / fw) * 0.8 * own);
          s.albedo = alb;
          s.rough = mix(mix(0.7, 0.88, clay), 0.55, sheet);
        }
        // fwW: metres per pixel along a wall, fwR: on a roof — taken in main, never under a branch (derivatives in non-uniform
        // control flow are undefined: the first cut took them inside and drew a lattice over whole walls)
        // ---- an authored landmark (ADR-0029): its own materials, outside and in ----
        Surf landmark(vec3 wp, vec3 n, float base, vec3 col, float arch, bool outside, float fw, float rough) {
          Surf s; s.emit = vec3(0.0); s.bend = vec3(0.0, 0.0, 1.0); s.glass = 0.0;
          float v = wp.y - base;
          // cut open: the steel it is built of, a little rust on the cut
          if (!outside) { s.albedo = col * 0.42 + vec3(0.04, 0.02, 0.0) * vnoise(wp.xz * 1.3 + wp.y); s.metal = 0.6; s.rough = 0.62; return s; }
          if (arch < 12.5) { // polished mirror steel; the sky it shows is added in main
            s.albedo = col; s.metal = 1.0; s.rough = 0.05 + 0.04 * mix(0.5, vnoise(wp.xz * 0.7 + wp.y * 0.3), aa(fw, 1.4)); return s;
          }
          if (arch < 13.5) { // brushed stainless in courses (the arch's panels), a seam every course
            float u = wallU(wp, n);
            float seam = 1.0 - boxIn(vec2(0.5, mod(v, 3.66)), vec2(0.0, 0.04), vec2(1.0, 3.66), fw);
            s.albedo = col * (0.94 + 0.08 * mix(0.5, vnoise(vec2(u * 6.0, v * 0.15)), aa(fw, 0.17)));
            s.albedo *= 1.0 - 0.28 * seam * aa(fw, 0.08);
            s.metal = 0.92; s.rough = 0.3; return s;
          }
          if (arch < 14.5) { // wrought iron lattice: posts, X-bracing in 4 m bays, a girder every 12 m, open between
            s.albedo = col * (0.9 + 0.15 * mix(0.5, vnoise(wp.xz * 0.5 + wp.y * 0.2), aa(fw, 2.0))); s.metal = 0.35; s.rough = 0.62;
            if (abs(n.y) > 0.72) { s.albedo *= 0.85; return s; } // a deck
            float u = wallU(wp, n);
            const float S = 4.0;
            float d1 = abs(fract((u + v) / S + 0.5) - 0.5) * S * 0.7071, d2 = abs(fract((u - v) / S + 0.5) - 0.5) * S * 0.7071;
            float dp = abs(fract(u / S + 0.5) - 0.5) * S, dg = abs(fract(v / 12.0 + 0.5) - 0.5) * 12.0;
            float bar = min(min(d1, d2) / 0.22, min(dp / 0.32, dg / 0.55));
            // the big members: X-bracing in 12 m panels, their posts and girders, solid at any range
            const float B = 12.0;
            float c1 = abs(fract((u + v) / B + 0.5) - 0.5) * B * 0.7071, c2 = abs(fract((u - v) / B + 0.5) - 0.5) * B * 0.7071;
            float cp = abs(fract(u / B + 0.5) - 0.5) * B;
            bool big = min(c1, c2) < 0.75 || cp < 0.9 || dg < 0.9;
            if (!big) {
              // near, the fine lattice's holes are holes; past its pixel size, its average, dithered (the panels stay
              // see-through); past the big members' pixel size, the whole face, darkened
              float cover = mix(0.48, 1.0 - step(1.0, bar), aa(fw, 0.5));
              cover = mix(1.0, cover, aa(fw, 1.6));
              if (cover < bayer4(gl_FragCoord.xy)) discard;
            }
            s.albedo *= mix(0.62, 1.0, aa(fw, 1.6));
            return s;
          }
          // painted, or concrete, asphalt, stone by its roughness (look.y): a little grain so a deck is not a plastic slab
          float rg = rough > 0.0 ? rough : 0.4;
          // (two upright planes on a wall, the plan on a deck: one noise slid along with the height was constant on lines
          // that lean, and every round shaft was a barber's pole)
          float gn = abs(n.y) > 0.72 ? vnoise(wp.xz * 0.9) : 0.5 * (vnoise(wp.xy * 0.9) + vnoise(wp.zy * 0.9 + 17.0));
          s.albedo = col * (0.94 + 0.12 * mix(0.5, gn, aa(fw, 1.1)) * step(0.6, rg)); s.metal = 0.0; s.rough = rg; return s;
        }
        // what a landmark's painted finish is laid with (LandmarkLook.lay, rules.ts layWord): its own coordinates, a repeat of
        // S metres, near only; from afar it is its average, so nothing shimmers and nothing swaps
        void laid(inout Surf s, vec3 wp, vec3 n, float v, vec3 col2, float word, float fw) {
          float kind = floor(word / 64.0 + 1e-3), S = max(0.1, floor(word - kind * 64.0 + 1e-3) * 0.05);
          if (kind > 5.5) { // seam: ribs of sheet metal, up a wall, down a slope, across a level roof; sheets a shade apart, and the wash of rain
            float ru = 1.0 - abs(n.y) > 2e-4 ? wallU(wp, normalize(vec3(n.x, 0.0, n.z))) : dot(wp.xz - vFrame.xy, vec2(cos(vFrame.z), -sin(vFrame.z)));
            float near = aa(fw, S);
            s.albedo *= 1.0 + (h21(vec2(floor(ru / S), 1.7)) - 0.5) * 0.07 * near + (h21(vec2(floor(ru / (S * 9.0)), 5.3)) - 0.5) * 0.09 * aa(fw, S * 9.0);
            s.albedo *= 1.0 - 0.34 * lineAt(mod(ru, S) - S * 0.5, 0.05, fw) * near;
            s.albedo *= 0.95 + 0.1 * mix(0.5, vnoise(vec2(ru * 0.35, (abs(n.y) > 0.72 ? wp.x + wp.z : v) * 0.07)), aa(fw, 2.8));
            return;
          }
          if (abs(n.y) > 0.985) return;
          float sl = max(vSlope, 0.17);
          vec3 hn = normalize(vec3(n.x, 0.0, n.z));
          float u = wallU(wp, hn), r = v / sl;
          vec3 alb = s.albedo;
          if (kind < 1.5) { // tile: rolls running down the slope, a course every one and a quarter of them
            if (n.y < 0.02) return;
            float row = r / (S * 1.25), near = aa(fw, S), roll = fract(u / S) - 0.5;
            float one = h21(vec2(floor(u / S), floor(row)));
            alb *= 1.0 + (one - 0.5) * 0.22 * near;
            alb *= mix(0.9, 1.0 - 0.45 * smoothstep(0.2, 0.46, abs(roll)), near);
            alb *= 1.0 - 0.2 * (1.0 - smoothstep(0.0, 0.3, fract(row))) * near;
            s.bend = vec3(roll * 1.5 * near, 0.0, 1.0);
            float streak = mix(0.5, vnoise(vec2(u * 0.9, r * 0.13)), aa(fw, 1.1));
            alb *= 0.92 + 0.16 * streak;
          } else if (kind < 2.5) { // ashlar: blocks twice as long as high, each its own shade, the joints dark
            float row = floor(r / S), uu = u / (S * 2.1) + 0.5 * mod(row, 2.0) + 0.23 * h21(vec2(row, 3.7)), near = aa(fw, S);
            alb *= 1.0 + (h21(vec2(floor(uu), row)) - 0.5) * 0.24 * near;
            float jt = max(lineAt((0.5 - abs(fract(r / S) - 0.5)) * S, 0.03, fw), lineAt((0.5 - abs(fract(uu) - 0.5)) * S * 2.1, 0.025, fw));
            alb *= 1.0 - 0.38 * jt * near;
            alb *= 0.92 + 0.16 * mix(0.5, vnoise(vec2(u * 0.5, v * 0.11)), aa(fw, 2.0));
          } else if (kind < 3.5) { // carved: level mouldings with shadow under each, niches along them, rain's dark streaks
            float q = r / S, f = fract(q), near = aa(fw, S * 0.5), nu = abs(fract(u / (S * 1.7) + 0.5 * mod(floor(q), 2.0)) - 0.5);
            float mould = smoothstep(0.0, 0.3, f) * (1.0 - 0.6 * smoothstep(0.82, 1.0, f));
            alb *= mix(0.8, 0.52 + 0.55 * mould, near);
            alb *= 1.0 - 0.3 * smoothstep(0.33, 0.45, nu) * near * step(0.3, f);
            s.bend = vec3(0.0, (f - 0.45) * 0.9 * near, 1.0);
            float wet = mix(0.5, vnoise(vec2(u * 0.55, v * 0.06)), aa(fw, 1.8));
            alb *= 1.12 - 0.5 * smoothstep(0.45, 0.85, wet);
          } else if (kind < 4.5) { // bracket: corbels stepping out wider as they rise, in the colour, over the second colour
            float h = fract(r / S), cu = fract(u / S), fx = abs(cu - 0.5) * 2.0, e = fw / S * 2.0 + 0.02;
            float w = 0.22 + 0.28 * floor(h * 3.0);
            float on = 1.0 - smoothstep(w - e, w + e, fx);
            float edge = 1.0 - 0.45 * smoothstep(0.7, 0.98, fract(h * 3.0));
            alb = mix(mix(col2, alb, 0.52), mix(col2 * 0.55, alb * edge, on), aa(fw, S * 0.4));
          } else { // mosaic: a slanting lattice of glazed brick with a star at each crossing, on the plain ground
            vec2 q = vec2(u + r, u - r) / S;
            vec2 d = abs(fract(q) - 0.5);
            float e = fw / S * 1.5 + 0.02;
            float bar = 1.0 - smoothstep(0.1 - e, 0.1 + e, min(d.x, d.y));
            float star = 1.0 - smoothstep(0.2 - e, 0.2 + e, max(0.5 - d.x, 0.5 - d.y));
            // the stars are turquoise in a blue glaze, only lighter in any other colour
            vec3 ink = mix(col2, mix(col2 * 1.2, vec3(col2.r * 0.8, col2.g * 1.5 + 0.12, col2.b * 0.95 + 0.05), clamp((col2.b - col2.r) * 5.0, 0.0, 1.0)), star);
            float near = aa(fw, S * 0.3);
            alb = mix(alb, ink, mix(0.42, max(bar, star), near));
            s.rough = mix(s.rough, 0.3, 0.5 * near);
          }
          s.albedo = alb;
        }
        // ---- a landmark look's own light (ADR-0045): a sign, a screen, neon, a lit crown. The word is rules.ts glowWord
        // (the pattern, +16 lit only at night, and the power over 8 in its fraction), col its colour (the look's roof
        // slot), size the pattern's cell in metres (the bay's slot). Every pattern is a rule of the surface's own
        // coordinates and the wall's clock, and fades to its average once its cell is under a pixel
        vec3 glowHue(float h) { return clamp(abs(fract(h + vec3(0.0, 0.6667, 0.3333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); }
        vec3 glowAt(vec3 wp, vec3 n, float base, vec3 col, float word, float size, float fw) {
          float code = floor(word + 1e-3), power = fract(word) * 8.0;
          bool nightOnly = code > 15.5;
          float pat = mod(code, 16.0), S = max(size, 1.0), t = uTime;
          bool level = abs(n.y) > 0.72;
          float u = level ? wp.x : wallU(wp, n), v = level ? wp.z : wp.y - base;
          vec2 q = vec2(u, v) / S, cell = floor(q), fq = fract(q);
          float e = clamp(fw / S, 0.002, 0.25), a = 1.0;
          vec3 c = col;
          if (pat < 1.5) {
            a = 1.0;
          } else if (pat < 2.5) { // bars: upright tubes, a third of the face
            float on = smoothstep(0.0, e, fq.x) - smoothstep(0.34, 0.34 + e, fq.x);
            a = mix(0.34, on, aa(fw, S * 0.34));
          } else if (pat < 3.5) { // bands: level stripes
            float on = smoothstep(0.0, e, fq.y) - smoothstep(0.4, 0.4 + e, fq.y);
            a = mix(0.4, on, aa(fw, S * 0.4));
          } else if (pat < 4.5) { // chase: rows of bulbs, every fourth pair lit and running
            float bulb = 1.0 - smoothstep(0.26, 0.26 + e * 2.0, length(fq - 0.5));
            float run = step(0.5, fract((cell.x + cell.y) * 0.25 - t * 1.5));
            a = mix(0.13, bulb * (0.22 + 0.78 * run), aa(fw, S * 0.5));
          } else if (pat < 5.5) { // pixels: a screen, blocks of light and colour drifting over it
            vec2 drift = vec2(t * 0.11, -t * 0.07);
            float img = smoothstep(0.3, 0.7, vnoise(cell * 0.27 + drift));
            float tint = smoothstep(0.3, 0.7, vnoise(cell * 0.19 - drift * 1.3 + 7.7));
            float gap = (smoothstep(0.0, 0.08, fq.x) - smoothstep(0.92, 1.0, fq.x)) * (smoothstep(0.0, 0.08, fq.y) - smoothstep(0.92, 1.0, fq.y));
            a = (0.22 + 0.78 * img) * mix(0.85, gap, aa(fw, S * 0.5));
            c = mix(col, col.brg, tint);
          } else if (pat < 6.5) { // pulse: the whole face breathing
            a = 0.6 + 0.4 * sin(t * 1.3);
          } else if (pat < 7.5) { // sweep: a band of light climbing
            float x = fract(v / (S * 8.0) - t * 0.25);
            a = 0.22 + 0.78 * smoothstep(0.72, 1.0, x) * (1.0 - smoothstep(0.985, 1.0, x));
          } else if (pat < 8.5) { // sparkle: points flashing at random over a low glow
            float h = h21(cell + 3.1);
            float pt = 1.0 - smoothstep(0.2, 0.2 + e * 2.0, length(fq - 0.5 - (vec2(h, fract(h * 7.3)) - 0.5) * 0.5));
            float flash = step(0.9, fract(h * 13.0 + t * (0.6 + h)));
            a = 0.12 + mix(0.1, pt * flash * 6.0, aa(fw, S * 0.4));
          } else if (pat > 9.5) { // wash: floodlamps round its foot, three of them: the sides they stand at are bright, and it thins with height
            float r = max(length(n.xz), 0.02), side = max(n.x, max(-0.5 * n.x + 0.866 * n.z, -0.5 * n.x - 0.866 * n.z)) / r;
            a = (level ? 0.6 : 0.4 + 0.6 * smoothstep(0.45, 1.0, side)) * mix(1.0, 0.5, clamp(v / (S * 40.0), 0.0, 1.0));
          } else { // cycle: the colours of the wheel running along it
            c = mix(col, glowHue(u / (S * 6.0) + t * 0.08), 0.85);
          }
          float night = smoothstep(0.12, 0.6, uNight);
          vec3 em = c * a * power * (nightOnly ? night : mix(0.4, 1.0, night)) * uLit;
          // brighter than white keeps its colour: scaled down as one, with a fifth of the excess left for the bloom.
          // Channel by channel a red of power 2 clipped to salmon
          float top = max(em.r, max(em.g, em.b));
          return top > 1.0 ? em * ((1.0 + (top - 1.0) * 0.2) / top) : em;
        }
        Surf facade(vec3 wp, vec3 n, float matId, float base, vec3 wallCol, vec3 roofCol, float ext, vec4 look, vec2 topR, float fwW, float fwR, vec2 leanIn) {
          float top = topR.x, rise = topR.y; // the walls' top; how high a pitched roof stands over it
          float archL = mod(floor(look.x + 0.5), 16.0);
          if (archL > 11.5) {
            bool lmOut = mod(floor(floor(ext + 0.5) / vFaceBit + 0.01), 2.0) > 0.5;
            bool lay = archL > 14.5 && look.y > 63.5; // its roughness carries what it is laid with over it
            Surf ls = landmark(wp, n, base, wallCol, archL, lmOut, fwW, lay ? fract(look.y) : look.y);
            if (lay && lmOut) laid(ls, wp, n, wp.y - base, look.w > 0.5 ? wallCol * 0.4 : roofCol, look.y, abs(n.y) > 0.3 ? max(fwW, fwR) : fwW);
            // its own light, on its outside only: a cut face is the dark steel it is built of
            if (lmOut && look.w > 0.5) ls.emit = glowAt(wp, n, base, roofCol, look.w, floor(look.z) * 0.25, abs(n.y) > 0.72 ? fwR : fwW);
            return ls;
          }
          if (mod(floor(floor(ext + 0.5) / vFaceBit + 0.01), 2.0) < 0.5) return interior(wp, n, matId, base, wallCol);
          Surf s; s.emit = vec3(0.0); s.metal = 0.0; s.rough = 0.85; s.bend = vec3(0.0, 0.0, 1.0); s.glass = 0.0;
          gHole = 0.0;
          float arch = mod(floor(look.x + 0.5), 16.0), pitch = look.y, seed = fract(look.z), gf = look.w;
          float bayL = floor(look.z) * 0.25; // a measured window bay (Looks.wb), 0 when none
          bool shop = mod(floor(look.x / 16.0 + 0.001), 2.0) > 0.5;
          bool photo = mod(floor(look.x / 32.0 + 0.001), 2.0) > 0.5;
          // offices light by floor and zone (a tenant's lights), homes by window
          bool office = arch == 3.0 || arch == 4.0 || arch == 5.0 || arch == 6.0 || arch == 9.0;
          float v = wp.y - base;
          // under a pitched roof whatever leans up is roof, however steep (a mansard's side is no wall with windows)
          if (rise > 0.0 && n.y > 0.02) {
            float fs = max(fwR, fwW), seen = 0.0;
            vec3 rc = roofCol;
            if (photo) { vec4 ph = photoAt(vec2(wp.x, -wp.z), fs); if (ph.a > 0.5) { seen = photoFar(fs); rc = mix(rc, ph.rgb, seen); } }
            pitchedRoof(s, wp, n, v, rc, seed, top, rise, fs, 1.0 - seen);
            return s;
          }
          // the roof: gravel and tar by default, its colour from the look; its parapet, sheets and plant are roofTop's
          if (n.y > 0.5) {
            bool made = n.y > 0.99 && look.y > 0.1;
            // every noise faded by its cell size against the pixel: unfaded half-metre noise is a lattice at fifty metres
            float g = mix(0.5, vnoise(wp.xz * 0.6), aa(fwR, 1.6)) * 0.6 + vnoise(wp.xz * 3.1) * 0.4 * aa(fwR, 0.3);
            s.albedo = roofCol * (0.82 + 0.3 * g);
            // a low building's roof as photographed: vents, skylights, solar, the real colour; wp is the birth frame, so a piece that falls keeps its patch
            // from afar the roof is the photograph; close up a 0.8 m photo is a smear (and its blur bleeds the street into a
            // small roof), so there it is the roof's measured colour (roofCol, the photo's median) under the procedural grain
            if (photo) { vec4 ph = photoAt(vec2(wp.x, -wp.z), fwR); if (ph.a > 0.5) { s.albedo = mix(s.albedo, ph.rgb * (0.95 + 0.1 * g), photoFar(fwR)); s.rough = 0.9; if (made) roofTop(s, wp, wallCol, arch, seed, top, vec2(look.y, mod(look.w, 256.0)), floor(look.w / 256.0), leanIn, fwR, 1.0 - photoFar(fwR)); return s; } }
            if (made) { s.rough = 0.92; roofTop(s, wp, wallCol, arch, seed, top, vec2(look.y, mod(look.w, 256.0)), floor(look.w / 256.0), leanIn, fwR, 1.0); return s; }
            float tarPatch = step(0.78, vnoise(wp.xz * 0.12 + seed * 9.0));
            s.albedo = mix(s.albedo, s.albedo * 0.7, tarPatch * 0.5);
            s.rough = 0.92;
            return s;
          }
          if (n.y < -0.5) { s.albedo = wallCol * 0.6; return s; }
          // wall coordinates: u along the wall (the same for a shell and a cell facing the same way), v up from the building's base
          float u = wallU(wp, n);
          vec2 uv = vec2(u, v);
          float fw = fwW;
          float night = uNight * uNight * uLit;
          vec3 wall = wallCol;
          // a front looks onto a street (rules.ts Look.fronts); a side or a back has fewer windows and nothing at its foot
          bool front = mod(floor(floor(look.x / 64.0 + 0.001) / frontOf(n) + 0.01), 2.0) > 0.5;
          // what is still bigger than a pixel: mouldings (mid), a floor's band of windows (banded); and an opening's depth
          // goes to nothing with them, so nothing is left to shimmer where a reveal would be a part of a pixel
          float mid = aa(fw, 0.3) * uRelief;
          float banded = 1.0 - smoothstep(0.25 * pitch, 0.5 * pitch, fw);
          vec2 lean = leanIn * aa(fw, 0.4) * uRelief;
          // ---- the wall material, by archetype ----
          Surf w; w.emit = vec3(0.0); w.metal = 0.0; w.rough = 0.88; w.bend = vec3(0.0, 0.0, 1.0); w.glass = 0.0;
          if (arch == 2.0 || arch == 8.0 || arch == 11.0 && seed > 0.5) {
            // brick: 7.5 cm courses, half bond; at a distance, the brick's average
            float course = floor(v / 0.075);
            float bxx = floor((u + mod(course, 2.0) * 0.11) / 0.22);
            float hb = h21(vec2(bxx, course) + seed);
            vec2 mc = vec2(mod(u + mod(course, 2.0) * 0.11, 0.22), mod(v, 0.075));
            float mortar = (1.0 - boxIn(mc, vec2(0.012, 0.01), vec2(0.22, 0.075), fw * 0.5));
            vec3 brick = wall * (0.82 + 0.36 * hb);
            vec3 fine = mix(brick, vec3(0.66, 0.63, 0.58), mortar);
            w.albedo = mix(wall * 0.98 + vec3(0.03), fine, aa(fw, 0.075));
          } else if (arch == 3.0 || arch == 9.0) {
            // dressed stone or terracotta: blocks 0.6 × 1.2 m with fine joints, a little weathering down the face
            vec2 bc = vec2(mod(u + mod(floor(v / 0.6), 2.0) * 0.6, 1.2), mod(v, 0.6));
            float joint = 1.0 - boxIn(bc, vec2(0.015), vec2(1.2, 0.6), fw * 0.5);
            float stain = mix(0.5, vnoise(vec2(u * 0.35, v * 0.05) + seed), aa(fw, 2.8)) * 0.12;
            w.albedo = wall * (0.94 + 0.12 * mix(0.5, vnoise(uv * 2.0), aa(fw, 0.5))) * (1.0 - stain);
            w.albedo = mix(w.albedo, w.albedo * 0.8, joint * aa(fw, 0.05));
          } else if (arch == 1.0) {
            // painted clapboard: 15 cm boards with a shadow line
            float board = smoothstep(0.0, 0.02, mod(v, 0.15)) ;
            w.albedo = wall * mix(1.0, 0.86 + 0.14 * board, aa(fw, 0.15)) * (0.96 + 0.06 * mix(0.5, vnoise(uv * 3.0), aa(fw, 0.33)));
            w.rough = 0.7;
          } else if (arch == 4.0 || arch == 6.0 || arch == 7.0) {
            // concrete: board-formed or precast panels, panel joints
            float pj = 1.0 - boxIn(vec2(mod(u, 3.0), mod(v - gf, pitch)), vec2(0.02), vec2(3.0, pitch), fw * 0.5);
            w.albedo = wall * (0.9 + 0.12 * mix(0.5, vnoise(uv * 1.3), aa(fw, 0.77)) + 0.06 * vnoise(uv * 7.0) * aa(fw, 0.15));
            w.albedo = mix(w.albedo, w.albedo * 0.82, pj * aa(fw, 0.04));
          } else {
            // stucco: a soft trowelled noise
            w.albedo = wall * (0.93 + 0.1 * mix(0.5, vnoise(uv * 1.7), aa(fw, 0.6)) + 0.05 * vnoise(uv * 9.0) * aa(fw, 0.1));
            w.rough = 0.8;
          }
          s = w;
          // ---- where the floors are ----
          bool ground = v < gf;
          float fv = ground ? v : mod(v - gf, pitch);
          float level = ground ? -1.0 : floor((v - gf) / pitch);
          float nearTop = top - v;
          // the crown's height (a cornice, drawn below), which the top floor's windows must clear
          // a gable's end wall goes on up to the slope: where its middle is, and half its width (the vertex shader)
          bool gable = rise > 0.0 && roofCol.z > 0.5;
          float rake = gable ? top + rise * (1.0 - abs(u - roofCol.x) / roofCol.y) : top;
          bool crowned = arch != 5.0 && arch != 7.0 && top > 7.0 && !gable;
          float corH = !crowned ? 0.2 : arch == 3.0 || arch == 9.0 ? 1.4 : arch == 1.0 ? 1.0 : 0.6;
          // ---- what the ground floor is (point-to-point's rule, by the street the wall faces): a tower's lobby; shops on
          // a front on a commercial street; a house's garage and the way in beside it; else plain wall with windows ----
          bool tower = arch == 5.0 || arch == 6.0 || (arch == 4.0 && top > 40.0);
          bool lotted = (arch == 0.0 || arch == 1.0 || arch == 11.0) && front;
          float gk = !ground || arch == 7.0 ? 0.0 : tower ? 3.0 : (shop && front) ? 1.0 : lotted ? 2.0 : 0.0;
          // ---- windows, by archetype ----
          vec3 frameDark = vec3(0.12, 0.12, 0.13), frameLight = vec3(0.86, 0.85, 0.82);
          vec3 glassTint = mix(vec3(0.16, 0.2, 0.24), vec3(0.24, 0.28, 0.3), seed);
          float warm = 0.45; // share of rooms lit at night
          if (arch == 5.0) {
            // curtain wall: mullions every 1.5 m, a spandrel at each floor, panels that are not quite the same glass
            // a hall's glass (ADR-0071): a bay of 10 and over says so, its panes that less nine metres wide. A tall clear
            // storey, every zone of it lit, one deep room behind; no spandrel and no plant floor over it
            bool hall = bayL > 9.75;
            float pane = hall ? bayL - 9.0 : 1.5, zone = hall ? 18.0 : 6.0, spd = hall ? 0.4 : 0.95;
            vec2 c = vec2(mod(u, pane), ground ? fv : fv);
            vec2 id = vec2(floor(u / pane), level);
            vec2 litId = vec2(floor(u / zone), level);
            float pk = aa(fw, pane);
            float panel = mix(0.5, h21(id * 0.73 + seed), pk);
            vec3 g = wall * (0.8 + 0.4 * panel) * vec3(0.95, 1.0, 1.05);
            float span = ground ? 0.0 : bandBox(v - gf, pitch - spd, pitch, pitch, fw);
            float mull = 1.0 - boxIn(c, vec2(0.05, ground ? 0.0 : 0.05), vec2(pane - 0.05, ground ? gf : pitch), fw);
            if (hall) mull = max(mull * (0.55 + 0.45 * step(mod(u, pane * 3.0), pane)), 0.6 * lineAt(mod(fv, 2.6) - 1.3, 0.07, fw));
            mull *= aa(fw, 0.08);
            // far off the mullions go first, then a floor's glass and spandrel stay two bands while a floor is a few
            // pixels, and only past that is a floor its average by area (one roughness: switching per pixel sparkles)
            float spanK = mix(hall ? 0.06 : 0.24, span, banded);
            // near: this zone's lights; far (a zone under a few pixels): the share of the façade lit, never a per-pixel pick
            // a dark zone beside a lit one has a share of its light (officeSpill)
            float onZ = max(officeLit(litId, level, seed), officeSpill(litId, level, seed, mod(u, 6.0) / 6.0));
            // a hall is open while there are flights: all of it lit, a few stretches turned down
            if (hall) onZ = 1.7 - 0.7 * step(0.8, h21(litId * 1.7 + seed));
            // a hall's stretches are 18 m, so they are told apart from far off (from a runway it was one grey-white slab)
            float lit = mix(hall ? 1.45 : 0.31, onZ, aa(fw, hall ? 9.0 : 2.0)) * night * (1.0 - spanK);
            s.albedo = mix(g, wall * 0.55, spanK); s.metal = mix(0.9, 0.5, spanK); s.rough = mix(0.1, 0.35, spanK);
            // tenant zones 6 m wide, a floor tall; warm or cool by tenant
            // a lit floor seen through glass: the ceiling's light panels at the top of the opening, falling off toward the desks
            // a hall's light stands at its ceiling and is gone by the floor, which is mostly people and the backs of seats
            float ceil = hall ? mix(0.55, 0.22 + 0.78 * smoothstep(0.1, 0.85, fv / max(1.0, ground ? gf : pitch - spd)), aa(fw, pitch * 0.5)) : mix(0.55, 0.35 + 0.65 * smoothstep(0.2, pitch - 1.0, c.y) + 0.6 * boxIn(vec2(mod(u, 1.5), c.y), vec2(0.3, pitch - 1.25), vec2(1.2, pitch - 1.1), fw), aa(fw, 0.5));
            s.emit = mix(vec3(0.62, 0.68, 0.74), vec3(0.85, 0.78, 0.62), hall ? 0.7 + 0.3 * seed : step(0.7, h21(litId * 1.9 + seed))) * lit * ceil * (0.2 + 0.18 * mix(0.5, h21(litId + 2.2), aa(fw, 2.0))) * (1.0 - mull);
            // near, the floor behind the glass is a room (roomAt): a tenant's zone 6 m wide, its floor at the slab and its
            // ceiling under the spandrel, five to ten metres deep. Lit, it is what the glass shows at night. By day it
            // shows by the daylight in it, as far as the building's glass is clear: some towers are clear glass, most
            // of what they show the rooms; the rest are mirror, a little of the room under the sky they reflect. Far
            // off every tower is the sky it reflects, as glass is: the rooms come with the pixel's size on the wall (the
            // first cut made a clear tower dark glass at every distance, and the skyline lost its blues)
            float rk = ground ? 0.0 : aa(fw, 0.6) * uRelief;
            float clearG = hall ? 0.75 : mix(0.16, 1.0, smoothstep(0.42, 0.58, h21(vec2(seed * 3.1, 7.7))));
            float dayIn = (1.0 - smoothstep(0.05, 0.5, uNight)) * clearG;
            float through = (ground ? 0.0 : 1.0) * (1.0 - spanK) * (1.0 - mull);
            // a dark room is not a black one (founder, 2026-12-22: "The transition between lit and unlit space is too
            // stark"): the night's glow comes in through its glass, and it has its lit neighbours' spill
            vec3 dayC = vec3(0.95, 0.97, 1.0) * 0.42 * dayIn + nightIn();
            s.emit += nightIn() * 0.3 * through;
            if (rk > 0.01) {
              vec3 lampC = mix(vec3(0.62, 0.68, 0.74), vec3(0.85, 0.78, 0.62), hall ? 0.7 + 0.3 * seed : step(0.7, h21(litId * 1.9 + seed)));
              // offices keep some of their lights on by day
              float on = onZ * max(night, 0.35 * dayIn);
              vec3 rm = roomAt(vec2(mod(u, zone), fv), zone, pitch - spd, hall ? 16.0 : 5.0 + 5.0 * h21(litId * 0.61 + seed * 2.0), lean, litId, seed, fw, hall ? 2.0 : 0.0, lampC * on * 0.62, dayC);
              s.emit = mix(s.emit, rm * (1.0 - span) * (1.0 - mull), rk);
            }
            // clear glass is no mirror: dark of itself, and what it reflects it reflects at a glancing angle
            float ck = clearG * through * step(0.5, clearG) * rk;
            s.albedo = mix(s.albedo, s.albedo * 0.3, ck); s.metal = mix(s.metal, 0.3, ck);
            s.albedo = mix(s.albedo, vec3(0.22, 0.23, 0.25), mull); s.metal = mix(s.metal, 0.8, mull); s.rough = mix(s.rough, 0.4, mull);
            // the glass shows the sky, the spandrel's blind glass less of it; each panel a hair out of true
            s.glass = mix(0.9, 0.4, spanK) * (1.0 - mull);
            s.bend = vec3((h22(id + seed * 3.0) - 0.5) * 0.035 * pk, 1.0);
            // the crown: the last floor is often a mechanical screen
            if (nearTop < 3.0 && !hall) { s.albedo = wall * 0.5; s.emit = vec3(0.0); s.metal = 0.7; s.rough = 0.3; s.glass = 0.0; s.bend = vec3(0.0, 0.0, 1.0); }
          } else if (arch == 6.0) {
            // ribbon windows: a band of glass and a concrete spandrel per floor, a column's cover standing in front of the
            // glass every 6 m
            float band = ground ? 0.0 : bandBox(v - gf, 0.95, pitch - 0.5, pitch, fw);
            band *= 1.0 - spanIn(mod(u + seed * 6.0, 6.0), 0.3, 0.85, fw) * mid;
            vec2 id = vec2(floor(u / 1.5), level);
            float mull = 1.0 - boxIn(vec2(mod(u, 1.5), 0.5), vec2(0.04, 0.0), vec2(1.46, 1.0), fw);
            float onZ = max(officeLit(vec2(floor(u / 6.0), level), level, seed), officeSpill(vec2(floor(u / 6.0), level), level, seed, mod(u, 6.0) / 6.0));
            // an airport's band (ADR-0071; its bay says so, as the hall's glass does): lounges, all lit while there are flights
            bool lounge = bayL > 9.75;
            if (lounge) onZ = 1.5 - 0.6 * step(0.82, h21(vec2(floor(u / 18.0), level) * 1.7 + seed));
            float lit = mix(lounge ? 1.39 : 0.31, onZ, aa(fw, 2.0)) * night;
            Surf g = s; g.albedo = mix(glassTint, vec3(0.08), 0.3) * (0.9 + 0.2 * h21(id)); g.metal = 0.8; g.rough = 0.1;
            g.emit = vec3(0.7, 0.74, 0.78) * lit * 0.32 + nightIn() * 0.3;
            // near, the room behind the band (roomAt): its floor at the slab, the sill hiding the first metre of it
            // by day it shows by the daylight in it, as the curtain wall's does
            float rk = ground ? 0.0 : aa(fw, 0.6) * uRelief;
            float clearG = mix(0.3, 1.0, smoothstep(0.35, 0.55, h21(vec2(seed * 3.1, 7.7))));
            float dayIn = (1.0 - smoothstep(0.05, 0.5, uNight)) * clearG;
            vec3 dayC = vec3(0.95, 0.97, 1.0) * 0.42 * dayIn + nightIn();
            if (rk > 0.01) {
              float zone = lounge ? 18.0 : 6.0;
              vec2 zid = vec2(floor(u / zone), level);
              float on = onZ * max(night, 0.35 * dayIn);
              vec3 rm = roomAt(vec2(mod(u, zone), fv), zone, pitch - 0.5, lounge ? 14.0 : 5.0 + 5.0 * h21(zid * 0.61 + seed * 2.0), lean, zid, seed, fw, lounge ? 2.0 : 0.0, vec3(0.7, 0.74, 0.78) * on * 0.62, dayC);
              g.emit = mix(g.emit, rm, rk);
            }
            g.albedo = mix(g.albedo, g.albedo * 0.35, clearG * step(0.5, clearG) * rk); g.metal = mix(g.metal, 0.3, clearG * step(0.5, clearG) * rk);
            g.albedo = mix(g.albedo, vec3(0.2), mull * aa(fw, 0.06));
            // near: the band itself, while a floor is a few pixels; far: the floor's average of band and spandrel
            float k = mix(0.55 * (ground ? 0.0 : 1.0), band, banded);
            s.albedo = mix(s.albedo, g.albedo, k); s.metal = mix(s.metal, g.metal, k); s.rough = mix(s.rough, g.rough, k); s.emit = g.emit * k;
            s.glass = k * 0.72 * (1.0 - mull * aa(fw, 0.06));
            s.bend = vec3((h22(id + seed * 3.0) - 0.5) * 0.035 * aa(fw, 1.5), 1.0);
          } else if (arch == 7.0) {
            // a parking deck: a solid parapet and a dark open floor with cars in it; strip lights at night
            float open = ground ? 0.0 : boxIn(vec2(0.5, fv), vec2(0.0, 1.1), vec2(1.0, pitch - 0.25), fw);
            vec2 id = vec2(floor(u / 2.6), level);
            float car = step(0.35, h21(id + seed)) * boxIn(vec2(mod(u, 2.6), fv), vec2(0.3, 1.1), vec2(2.3, 1.75), fw);
            vec3 carCol = mix(vec3(0.6, 0.62, 0.65), vec3(0.15, 0.2, 0.35), h21(id * 3.1));
            vec3 inside = mix(vec3(0.04, 0.04, 0.045), carCol * 0.35, car);
            s.albedo = mix(s.albedo, inside, open * aa(fw, 0.5) + open * 0.6 * (1.0 - aa(fw, 0.5)));
            float strip = open * boxIn(vec2(0.5, fv), vec2(0.0, pitch - 0.45), vec2(1.0, pitch - 0.3), fw);
            s.emit = vec3(0.75, 0.95, 0.85) * (open * 0.08 + strip * 1.2) * smoothstep(0.1, 0.6, uNight);
          } else {
            // punched windows: a module per archetype (bay width, window width and height, sill height), how deep the
            // window sits in the wall, and what trims it (casings' width, the head's height, a sill; windowAt)
            vec2 bay = vec2(2.6, 1.3); float wh = 1.7, sill = 0.9; vec3 frame = frameDark; float frameW = 0.06; warm = 0.4;
            float depth = 0.14, sash = 1.0; vec3 trim = vec3(0.11, 0.18, 1.0); vec3 trimCol = mix(wall * 1.18 + 0.03, vec3(0.8, 0.78, 0.72), 0.4);
            if (arch == 1.0) { bay = vec2(2.4, 0.95); wh = 1.9; sill = 0.75; frame = frameLight; frameW = 0.09; warm = 0.42; depth = 0.12; trim = vec3(0.11, 0.3, 1.0); trimCol = mix(vec3(0.84, 0.83, 0.78), wall * 0.42, step(0.85, h11(seed * 91.0))); }
            else if (arch == 3.0) { bay = vec2(1.9, 1.05); wh = 1.95; sill = 0.8; frame = vec3(0.2, 0.19, 0.18); warm = 0.38; depth = 0.3; trim = vec3(0.0, 0.2, 1.0); trimCol = wall * 1.15 + 0.04; }
            else if (arch == 4.0) { bay = vec2(1.6, 1.15); wh = 1.55; sill = 0.95; frame = vec3(0.3); warm = 0.42; depth = 0.42; trim = vec3(0.0, 0.0, 1.0); trimCol = wall * 1.06; sash = 0.0; }
            else if (arch == 8.0) { bay = vec2(4.2, 3.0); wh = min(pitch - 1.2, 2.8); sill = 0.8; frame = vec3(0.18, 0.2, 0.18); frameW = 0.08; warm = 0.25; depth = 0.2; trim = vec3(0.0, 0.0, 1.0); trimCol = wall * 1.1 + 0.03; }
            else if (arch == 9.0) { bay = vec2(4.0, 1.5); wh = min(pitch - 1.6, 3.8); sill = 1.0; frame = vec3(0.18); warm = 0.3; depth = 0.45; trim = vec3(0.0, 0.25, 1.0); trimCol = wall * 1.12 + 0.03; }
            else if (arch == 10.0) { bay = vec2(2.2, 1.2); wh = 1.5; sill = 0.85; frame = frameLight; warm = 0.48; }
            else if (arch == 11.0) { bay = vec2(2.1, 1.0); wh = 1.85; sill = 0.8; frame = vec3(0.15, 0.12, 0.1); warm = 0.45; depth = 0.24; trim = vec3(0.0, 0.22, 1.0); trimCol = wall * 1.25 + 0.03; }
            else if (arch == 2.0) { bay = vec2(2.3, 1.1); wh = 1.8; sill = 0.85; frame = mix(frameDark, frameLight, step(0.5, seed)); warm = 0.38; depth = 0.26; trim = vec3(0.0, 0.18, 1.0); trimCol = mix(wall * 1.2 + 0.04, vec3(0.62, 0.58, 0.5), 0.55); }
            // a measured bay keeps the archetype's window-to-pier proportion at the building's own spacing
            if (bayL > 0.5) bay = vec2(bayL, bayL * bay.y / bay.x);
            wh = min(wh, pitch - sill - 0.3);
            float off = seed * bay.x;
            vec2 c = vec2(mod(u + off, bay.x), fv);
            vec2 id = vec2(floor((u + off) / bay.x), level);
            vec2 lo = vec2((bay.x - bay.y) * 0.5, sill), hi = vec2((bay.x + bay.y) * 0.5, sill + wh);
            // a ground floor that is plain wall keeps the windows, set a little higher off the street
            if (ground) { lo.y = 1.05; hi.y = min(1.05 + wh, gf - 0.45); }
            // a floor's windows are there when they clear the crown (a storey the roof cuts through has none), and on a
            // house's or a block's side and back walls about half of them are (those walls are mostly blank)
            bool homely = arch <= 3.0 || arch >= 10.0;
            float fits = ground ? step(0.9, hi.y - lo.y) : step(gf + level * pitch + sill + wh + 0.12, top - corH);
            // in a gable, the windows whose heads clear the slope
            if (gable && !ground) fits = step(gf + level * pitch + sill + wh + 0.3, top + rise * (1.0 - (abs(u - c.x + bay.x * 0.5 - roofCol.x) + bay.y * 0.5 + 0.1) / roofCol.y));
            float avg = !front && homely ? 0.5 : 1.0;
            float has = fits * (avg < 0.9 ? step(0.5, h21(id * 0.61 + seed * 61.0)) : 1.0);
            float doorK = 0.0;
            if (!ground) {
              // between storeys: a band of trim at each floor of a wooden house, a course of stone on a brick block
              if (arch == 1.0) { s.albedo = mix(s.albedo, trimCol, spanIn(fv, 0.0, 0.16, fw) * mid * 0.85); s.albedo *= 1.0 - 0.18 * spanIn(fv, pitch - 0.07, pitch, fw) * mid; }
              else if (arch == 2.0) s.albedo = mix(s.albedo, trimCol, spanIn(fv, 0.0, 0.18, fw) * mid * step(mod(level, 3.0), 0.5));
              // fire escapes on some walk-up apartments: an iron balcony at each floor down one column of windows
              // (none at a storey a pitched roof cuts through: half a balcony hung under the eaves)
              if (arch == 10.0 && seed > 0.45 && (rise <= 0.0 || gf + level * pitch + 2.0 < top)) {
                float col = step(abs(mod(u + off + bay.x * 2.0, bay.x * 5.0) - bay.x * 1.5), bay.x * 1.1);
                float rail = col * (boxIn(vec2(0.5, fv), vec2(0.0, 0.0), vec2(1.0, 0.07), fw) + boxIn(vec2(0.5, fv), vec2(0.0, 0.9), vec2(1.0, 0.95), fw) * 0.8);
                float bars = col * (1.0 - boxIn(vec2(mod(u, 0.25), 0.5), vec2(0.03, 0.0), vec2(0.25, 1.0), fw)) * step(fv, 0.95);
                s.albedo = mix(s.albedo, vec3(0.08), clamp(rail + bars * 0.6, 0.0, 1.0) * aa(fw, 0.08));
              }
              // (never in a gable: the room under a roof has a window, not a bay or a front door)
              if (lotted && !(gable && gf + level * pitch + 2.5 > top)) {
                // a house's lot, 7.6 m of street (point-to-point's): a bay of three faces, a window in each, and the
                // window over the way in. The bay is painted, not built: the lights see its side faces turned, and a
                // line of shade stands where it meets the wall
                float lx = u + seed * 7.6, x = mod(lx, 7.6);
                const float b0 = 0.7, b1 = 1.45, b2 = 3.55, b3 = 4.3;
                float inBay = spanIn(x, b0, b3, fw);
                s.bend = vec3((x < b1 ? -0.95 : x > b2 ? 0.95 : 0.0) * inBay * mid, 0.0, 1.0);
                s.albedo *= 1.0 - 0.22 * (spanIn(x, b3, b3 + 0.3, fw) + spanIn(x, b0 - 0.3, b0, fw)) * mid;
                s.albedo = mix(s.albedo, trimCol, (lineAt(x - b1, 0.06, fw) + lineAt(x - b2, 0.06, fw)) * inBay * mid);
                float yl = 0.78, yh = min(pitch - 0.5, 2.75);
                float slot = x < b1 ? 0.0 : x < b2 ? 1.0 : x < b3 ? 2.0 : 3.0;
                if (x < b1) { lo = vec2(b0 + 0.14, yl); hi = vec2(b1 - 0.12, yh); }
                else if (x < b2) { lo = vec2(b1 + 0.24, yl); hi = vec2(b2 - 0.24, yh); }
                else if (x < b3) { lo = vec2(b2 + 0.12, yl); hi = vec2(b3 - 0.14, yh); }
                else { lo = vec2(5.25, yl); hi = vec2(6.35, yh); }
                // the first floor's way in is a door at the head of the steps
                if (level < 0.5 && x >= b3 && !shop) { lo = vec2(5.2, 0.0); hi = vec2(6.3, 2.3); doorK = 1.0; }
                c = vec2(x, fv); id = vec2(floor(lx / 7.6) * 4.0 + slot, level);
                has = step(gf + level * pitch + hi.y + 0.12, top - corH);
                avg = 1.0;
              }
            }
            vec2 litId = office ? vec2(floor((u + off) / 6.0), level) : id;
            Surf win = s;
            if (gk > 0.5) {
              // a shop, a garage or a lobby stands here: drawn below
            } else if (doorK > 0.5) {
              // a front door: a painted leaf with panels, a strip of glass over it with the hall's light behind
              float back, rev; vec3 side; vec2 q;
              openAt(c, lo, hi, 0.35, lean, fw, back, rev, side, q);
              gHole = back + rev;
              vec3 leaf = 0.5 + 0.5 * cos(6.2832 * (seed * 3.0 + vec3(0.0, 0.3, 0.6)));
              leaf = mix(leaf * 0.35, vec3(0.22, 0.13, 0.08), step(0.5, h11(seed * 57.0)));
              vec2 pane = q - lo, ps = hi - lo;
              float panels = boxIn(mod(pane, vec2(ps.x * 0.5, 0.95)), vec2(0.12), vec2(ps.x * 0.5 - 0.12, 0.83), fw);
              float over = step(ps.y - 0.42, pane.y);
              vec3 dcol = mix(leaf * (0.8 + 0.2 * panels * mid), glassTint, over);
              dcol = mix(dcol, trimCol, (1.0 - boxIn(pane, vec2(0.07), ps - 0.07, fw)) * mid);
              win.albedo = mix(mix(s.albedo, trimCol * 0.85, rev), dcol, back);
              win.rough = mix(s.rough, 0.5, back);
              win.bend = mix(s.bend, side, rev);
              win.glass = back * over * 0.4;
              win.emit = vec3(1.0, 0.8, 0.5) * back * over * night * 0.8;
            } else if (has > 0.5) {
              win = windowAt(c, lo, hi, id, litId, office, seed, fw, glassTint, night, warm, s, frameW, frame, depth, lean, trim, trimCol, sash, mid);
            }
            if (gk < 0.5) {
              float k = aa(fw, bay.y * 0.5);
              // far off, first the windows of a floor run together into a band, then the bands into the wall's average
              float farGlass = (hi.x - lo.x) / bay.x * avg * fits * mix((hi.y - lo.y) / (ground ? gf : pitch), ground ? spanIn(fv, lo.y, hi.y, fw) : bandBox(v - gf, lo.y, hi.y, pitch, fw), banded);
              s.albedo = mix(mix(s.albedo, mix(glassTint, vec3(0.08), 0.5), farGlass * 0.8), win.albedo, k);
              s.metal = mix(s.metal, win.metal, k); s.rough = mix(s.rough, win.rough, k);
              s.bend = mix(vec3(0.0, 0.0, 1.0), win.bend, k);
              s.glass = mix(farGlass * 0.4, win.glass, k);
              gHole *= k;
              // far: the façade's lit share as one even glow (a per-window pick aliases into camouflage across a city)
              float pick = office ? officeLit(litId, level, seed) : step(1.0 - warm, h21(litId + seed * 9.1 + 0.37));
              float farLit = mix(office ? 0.28 : warm, pick * has, aa(fw, bay.x * 0.6)) * night * farGlass;
              s.emit = mix((office ? vec3(0.75, 0.8, 0.84) : vec3(1.0, 0.74, 0.48)) * farLit * 0.55, win.emit, k);
            }
          }
          // ---- the ground floor ----
          if (gk > 2.5) {
            // a tower's lobby: tall glass between piers, a canopy's line over it, and far inside a lit ceiling and its
            // lamps, placed by the same parallax as the glass, so they move as the eye passes
            float lx = u + seed * 6.2;
            vec2 c = vec2(mod(lx, 6.2), v), id = vec2(floor(lx / 6.2), 0.0);
            vec2 lo = vec2(0.75, 0.25), hi = vec2(7.5, gf - 1.25);
            float back, rev; vec3 side; vec2 q;
            openAt(c, lo, hi, 0.5, lean, fw, back, rev, side, q);
            vec2 pane = q - lo; float ph = hi.y - lo.y;
            float fr = max(lineAt(mod(pane.x, 1.8) - 0.9, 0.03, fw), lineAt(pane.y - (ph - 0.6), 0.03, fw)) * mid;
            vec2 lq = (pane - 6.0 * lean) * vec2(0.7, 1.0);
            float lamps = step(0.6, fract(lq.x)) * spanIn(lq.y, ph * 0.55, ph * 0.62, fw) * aa(fw, 0.25);
            float on = step(0.25, h21(id + seed * 71.0)) * uLit;
            vec3 glow = (vec3(0.3, 0.24, 0.16) * smoothstep(0.0, ph, pane.y) + vec3(1.0, 0.84, 0.6) * lamps) * on;
            s = w; s.albedo = w.albedo * 0.82;
            s.albedo = mix(mix(s.albedo, w.albedo * 0.6, rev), mix(glassTint * 0.3, vec3(0.1), fr), back);
            s.metal = mix(0.0, 0.4 * (1.0 - fr), back); s.rough = mix(s.rough, mix(0.12, 0.45, fr), back);
            s.bend = mix(vec3(0.0, 0.0, 1.0), side, rev);
            s.glass = back * (1.0 - fr) * 0.35;
            s.emit = glow * back * (1.0 - fr) * (0.55 + 0.7 * uNight);
            s.albedo = mix(s.albedo, vec3(0.1, 0.1, 0.11), spanIn(v, gf - 1.2, gf - 0.85, fw) * mid);
          } else if (gk > 1.5) {
            // a house: the garage under the bay, and beside it the way in, an alcove a metre deep with the steps climbing
            // inside it behind an iron gate
            float lx = u + seed * 7.6, x = mod(lx, 7.6), lotId = floor(lx / 7.6);
            vec2 c = vec2(x, v);
            float back, rev; vec3 side; vec2 q;
            if (x > 4.3) {
              vec2 lo = vec2(4.95, 0.0), hi = vec2(6.35, min(2.45, gf - 0.2));
              openAt(c, lo, hi, 1.1, lean, fw, back, rev, side, q);
              vec2 pane = q - lo, ps = hi - lo;
              float tread = mix(0.3, step(0.5, fract(pane.y / 0.19)), aa(fw, 0.1)) * step(pane.y, ps.y * 0.62);
              vec3 well = mix(vec3(0.05, 0.048, 0.045), vec3(0.2, 0.19, 0.175), tread * (1.0 - pane.y / ps.y));
              float bars = lineAt(mod(x, 0.13) - 0.065, 0.012, fw) * aa(fw, 0.06) * step(0.4, h11(seed * 19.0 + lotId));
              s.albedo = mix(mix(s.albedo, wall * 0.62, rev), mix(well, vec3(0.03), bars), back);
              // the porch light, at night
              s.emit = vec3(1.0, 0.8, 0.5) * back * (1.0 - bars) * smoothstep(ps.y * 0.3, ps.y, pane.y) * night * 0.35;
            } else {
              vec2 lo = vec2(1.0, 0.0), hi = vec2(3.9, min(2.25, gf - 0.3));
              openAt(c, lo, hi, 0.16, lean, fw, back, rev, side, q);
              vec2 pane = q - lo;
              // the door: boards or panels, in a colour of its own
              float gs = h11(seed * 41.0 + lotId * 3.0);
              vec3 leaf = gs < 0.4 ? vec3(0.78, 0.76, 0.7) : gs < 0.6 ? vec3(0.2, 0.13, 0.08) : gs < 0.8 ? wall * 0.55 : vec3(0.12, 0.2, 0.16);
              float rows = lineAt(mod(pane.y, 0.55) - 0.275, 0.02, fw), cols = lineAt(mod(pane.x, 0.7) - 0.35, 0.015, fw) * step(0.5, gs);
              vec3 dcol = leaf * (1.0 - max(rows, cols) * 0.35 * mid) * (0.9 + 0.1 * mix(0.5, vnoise(pane * 3.0), aa(fw, 0.33)));
              s.albedo = mix(mix(s.albedo, wall * 0.8, rev), dcol, back);
            }
            s.bend = mix(s.bend, side, rev);
            s.rough = mix(s.rough, 0.75, back); s.metal *= 1.0 - back;
            // a base course, scuffed
            s.albedo *= 1.0 - 0.12 * (1.0 - smoothstep(0.3, 0.4, v));
          } else if (gk > 0.5) {
            // a shop every 6–8 m between piers (point-to-point's shopfront): a bulkhead, glass set back with a door in it
            // and mullions, behind the glass shelves of nothing in particular a pace further in, a sign band over it
            // whose marks say nothing, an awning on some; lit at night
            float sw = 6.0 + floor(seed * 3.0);
            vec2 c = vec2(mod(u + seed * 4.0, sw), v);
            vec2 id = vec2(floor((u + seed * 4.0) / sw), 0.0);
            vec2 sh = h22(id + seed * 37.0 + 2.0);
            float hs = h21(id + seed * 13.0);
            vec3 accent = 0.5 + 0.5 * cos(6.2832 * (sh.x * 0.9 + vec3(0.0, 0.33, 0.67)));
            accent = mix(mix(accent, vec3(dot(accent, vec3(0.33))), 0.45) * 0.5, vec3(0.16, 0.15, 0.14), step(0.45, sh.y)) + 0.03;
            s = w;
            s.albedo = mix(s.albedo, accent * 0.8, boxIn(c, vec2(0.32, 0.0), vec2(sw - 0.32, 0.5), fw));
            vec2 lo = vec2(0.42, 0.5), hi = vec2(sw - 0.42, gf - 1.35);
            float back, rev; vec3 side; vec2 q;
            openAt(c, lo, hi, 0.3, lean, fw, back, rev, side, q);
            vec2 pane = q - lo, ps = hi - lo;
            float doorX = ps.x * (0.15 + 0.6 * h21(id + seed * 71.0));
            float door = spanIn(pane.x, doorX, doorX + 1.0, fw);
            float fr = 1.0 - boxIn(pane, vec2(0.05), ps - 0.05, fw);
            fr = max(fr, max(lineAt(pane.x - doorX, 0.035, fw), lineAt(pane.x - doorX - 1.0, 0.035, fw)));
            fr = max(fr, lineAt(pane.y - (ps.y - 0.55), 0.03, fw));
            fr = max(fr, lineAt(mod(pane.x, 1.9) - 0.95, 0.025, fw) * (1.0 - door)) * mid;
            float stockK = aa(fw, 0.4) * uRelief;
            vec2 inq = (pane - 1.3 * lean) * vec2(2.2, 2.6), ic = floor(inq) + id.x * 7.0;
            vec3 stock = 0.5 + 0.5 * cos(6.2832 * (h21(ic + seed * 13.0) + vec3(0.0, 0.33, 0.67)));
            stock = mix(vec3(dot(stock, vec3(0.33))), stock, 0.22) * step(0.5, h21(ic + 9.0)) * step(0.3, fract(inq.y)) * step(0.15, fract(inq.x)) * (0.4 + 0.6 * h21(ic + 21.0));
            stock = mix(vec3(0.12), stock, stockK) * (1.0 - door) * (1.0 - smoothstep(0.5, 0.9, pane.y / ps.y));
            vec3 display = mix(vec3(0.12, 0.11, 0.1), vec3(0.32, 0.28, 0.22), h21(id + 4.0));
            vec3 gcol = mix(display * 0.45 + stock * 0.5, vec3(0.13), fr);
            s.albedo = mix(mix(s.albedo, mix(accent, w.albedo, 0.5) * 0.7, rev), gcol, back);
            s.metal = mix(s.metal, 0.6 * (1.0 - fr), back); s.rough = mix(s.rough, mix(0.15, 0.5, fr), back);
            s.bend = mix(vec3(0.0, 0.0, 1.0), side, rev);
            s.glass = back * (1.0 - fr) * 0.35;
            // the sign band and its marks, the shade under it at the head of the shopfront
            float sign = boxIn(c, vec2(0.25, gf - 1.2), vec2(sw - 0.25, gf - 0.4), fw);
            vec3 signCol = hs < 0.3 ? vec3(0.08) : hs < 0.45 ? vec3(0.6, 0.12, 0.1) : hs < 0.6 ? vec3(0.1, 0.2, 0.42) : hs < 0.7 ? vec3(0.12, 0.32, 0.18) : hs < 0.8 ? vec3(0.8, 0.7, 0.4) : wall * 0.7;
            vec2 lc = vec2((c.x - sw * 0.5) / 0.26, (c.y - (gf - 0.97)) / 0.34);
            float marks = step(abs(lc.x), sw * 1.1) * step(0.0, lc.y) * step(lc.y, 1.0) * step(0.28, h21(vec2(floor(lc.x), id.x + seed * 99.0))) * boxIn(fract(lc), vec2(0.15, 0.1), vec2(0.85, 0.9), fw / 0.26);
            vec3 ink = dot(signCol, vec3(0.33)) > 0.4 ? vec3(0.08) : vec3(0.88, 0.85, 0.75);
            s.albedo = mix(s.albedo, mix(signCol, ink, marks * mid), sign);
            s.albedo *= 1.0 - 0.35 * spanIn(v, gf - 1.34, gf - 1.2, fw) * mid;
            float awning = step(0.55, h21(id + 7.7)) * boxIn(c, vec2(0.4, gf - 1.6), vec2(sw - 0.4, gf - 1.2), fw);
            vec3 awnCol = mix(vec3(0.15, 0.3, 0.2), vec3(0.55, 0.12, 0.12), step(0.5, h21(id + 8.8)));
            s.albedo = mix(s.albedo, awnCol * (0.85 + 0.15 * step(0.5, fract(c.x * 1.2))), awning);
            s.glass *= 1.0 - max(sign, awning); s.metal *= 1.0 - max(sign, awning);
            // most shops have their lights on by day, a glow on the stock; at night the glass is the street's light
            float glassK = back * (1.0 - fr) * (1.0 - awning);
            float open = step(0.25, h21(id + 2.5));
            s.emit = ((vec3(1.0, 0.82, 0.58) * (0.35 + stock * 1.6) * glassK * open * (0.6 + 0.6 * h21(id + 3.3)) + signCol * 2.0 * sign * (1.0 - marks * mid) * step(0.4, hs)) * smoothstep(0.15, 0.6, uNight)
              + (stock * 0.09 + vec3(0.07, 0.06, 0.045)) * glassK * open * (1.0 - uNight) * stockK) * uLit;
          }
          // the foot of the wall where there is no house's garage: a dark plinth
          if (ground && (gk < 1.5 || gk > 2.5) && arch != 7.0) s.albedo = mix(s.albedo, s.albedo * 0.55, 1.0 - smoothstep(0.1, 0.18, v));
          // ---- the classical parts: a rusticated base and a belt course, a cornice with its shadow under it ----
          if (arch == 3.0 || arch == 9.0) {
            float baseTop = gf + (arch == 3.0 ? pitch : 0.0);
            float rust = step(v, baseTop) * (1.0 - boxIn(vec2(0.5, mod(v, 0.45)), vec2(0.0, 0.03), vec2(1.0, 0.45), fw)) * aa(fw, 0.06);
            if (!ground || arch == 9.0) s.albedo = mix(s.albedo, s.albedo * 0.72, rust * (1.0 - gHole));
            float belt = boxIn(vec2(0.5, v), vec2(0.0, baseTop), vec2(1.0, baseTop + 0.35), fw);
            s.albedo = mix(s.albedo, wall * 1.15 + 0.04, belt); s.emit *= 1.0 - belt; s.glass *= 1.0 - belt;
          }
          if (crowned) {
            float cornice = smoothstep(top - corH - fw, top - corH + fw, v) * (rise > 0.0 ? step(v, top) : 1.0);
            float shadow = cornice < 0.5 ? 1.0 - smoothstep(top - corH - 0.45, top - corH, v) : 0.0;
            vec3 corCol = arch == 1.0 ? mix(vec3(0.93, 0.92, 0.88), wall * 0.7, step(0.7, seed)) : wall * 1.12 + 0.03;
            // dentils and brackets: a row of small blocks under the crown
            float dent = (arch == 3.0 || arch == 1.0) ? (1.0 - boxIn(vec2(mod(u, arch == 1.0 ? 0.9 : 0.3), v - (top - corH)), vec2(0.0, 0.0), vec2(arch == 1.0 ? 0.7 : 0.18, corH * 0.45), fw)) * aa(fw, 0.12) : 0.0;
            s.albedo = mix(s.albedo, corCol * (1.0 - 0.25 * dent), cornice);
            s.albedo *= 1.0 - 0.35 * (1.0 - shadow) * step(v, top - corH) * smoothstep(top - corH - 0.45, top - corH, v);
            s.emit *= 1.0 - cornice;
            s.metal *= 1.0 - cornice; s.rough = mix(s.rough, 0.85, cornice); s.glass *= 1.0 - cornice;
            // the cove of the cornice faces down: the lights see it turned under
            s.bend = mix(s.bend, vec3(0.0, -0.48, 0.88), cornice * spanIn(v - (top - corH), corH * 0.25, corH * 0.75, fw) * mid);
          }
          // the boards along a gable's slopes
          if (gable) { float bd = spanIn(rake - v, 0.0, 0.24, fw) * min(1.0, 0.3 / fw); s.albedo = mix(s.albedo, mix(wall * 0.45, vec3(0.8, 0.78, 0.73), step(0.5, h11(seed * 37.0))), bd * 0.85); s.emit *= 1.0 - bd; s.glass *= 1.0 - bd; }
          // grime: darker toward the street and under every ledge, a little rain streaking
          s.albedo *= 0.88 + 0.12 * smoothstep(0.0, 6.0, v);
          s.albedo *= 1.0 - 0.08 * mix(0.5, vnoise(vec2(u * 0.7, v * 0.08) + seed * 3.0), aa(fw, 1.4));
          return s;
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        #ifdef FACADE_CUBES
        {
          // a cell's cube draws only its broken faces: never one against a neighbour (it cannot be seen), never an outside
          // face of a cell whose skin draws it (render/skin.ts). The per-cell vector carries the exterior bits, the open
          // faces ×64 and the faces its skin covers ×4096 (render/skin.ts skinFaces): an outside face is drawn where no skin
          // lies over it, or a lifted slab showed a hole for an underside (render/chunks.ts openFaces)
          float ce = floor(vExt + 0.5);
          float cOpen = mod(floor(ce / 64.0), 64.0);
          bool faceOpen = mod(floor(cOpen / vFaceBit + 0.01), 2.0) > 0.5;
          bool faceOut = mod(floor(ce / vFaceBit + 0.01), 2.0) > 0.5;
          bool faceSkin = mod(floor(floor(ce / 4096.0) / vFaceBit + 0.01), 2.0) > 0.5;
          if (!faceOpen || (faceOut && faceSkin)) discard;
        }
        #endif
        vec3 fnn = normalize(vWn);
        float fuu = wallU(vWp, fnn);
        float fwW = max(fwidth(fuu), fwidth(vWp.y)) + 1e-4, fwR = max(fwidth(vWp.x), fwidth(vWp.z)) + 1e-4;
        // how far a thing slides along and up the wall for each metre it is set back into it, from where the eye is
        // (ADR-0046): the eye's direction in the wall's own frame. Its floor is a view 8° off the wall
        gWallT = vWallT; gWallB = vWallB;
        vec3 fEye = normalize(vViewPosition);
        vec2 fLean = vec2(dot(fEye, gWallT), dot(fEye, gWallB) * vSlope) / max(abs(dot(fEye, cross(gWallT, gWallB))), 0.14);
        gShade = 0.0; gSun = vec2(0.0);
        #if NUM_DIR_LIGHTS > 0
          { vec3 fsd = directionalLights[0].direction; gSun = vec2(dot(fsd, gWallT), dot(fsd, gWallB)) / max(dot(fsd, cross(gWallT, gWallB)), 0.2); }
        #endif
        Surf fs = facade(vWp, fnn, vMat, vBase, vWall, vRoof, vExt, vLook, vTop, fwW, fwR, fLean);
        diffuseColor.rgb = fs.albedo;
        float rockH = 0.0;
        #ifdef FACADE_RUBBLE
          // broken matter keeps the look it had standing — its rooms, its walls — and only its edges round off where the
          // piece's own surface turns a corner (founder, 2026-10-02: "The interiors of buildings shouldnt change texture
          // when becoming broken... I only intended to get to nicely marching-cube formed so they wouldn't be sharp
          // edges"). A quarter round of radius ROUND cells on each edge whose two faces are both open (bits above 64 in
          // the cell vector, render/chunks.ts openFaces), drawn as a bump: the outline stays the cube's
          {
            float open = mod(floor(floor(vExt + 0.5) / 64.0), 64.0);
            vec3 cp = vCubeP;
            const float ROUND = 0.22;
            float hgt = 0.0;
            // the two axes across this face, and for each its two edges: +x 1, -x 2, -z 4, +z 8, +y 16, -y 32
            if (vFaceBit < 2.5) {
              if (mod(floor(open / 16.0), 2.0) > 0.5) hgt += roundOff(cp.y, ROUND); if (mod(floor(open / 32.0), 2.0) > 0.5) hgt += roundOff(-cp.y, ROUND);
              if (mod(floor(open / 8.0), 2.0) > 0.5) hgt += roundOff(cp.z, ROUND); if (mod(floor(open / 4.0), 2.0) > 0.5) hgt += roundOff(-cp.z, ROUND);
            } else if (vFaceBit < 8.5) {
              if (mod(floor(open / 1.0), 2.0) > 0.5) hgt += roundOff(cp.x, ROUND); if (mod(floor(open / 2.0), 2.0) > 0.5) hgt += roundOff(-cp.x, ROUND);
              if (mod(floor(open / 16.0), 2.0) > 0.5) hgt += roundOff(cp.y, ROUND); if (mod(floor(open / 32.0), 2.0) > 0.5) hgt += roundOff(-cp.y, ROUND);
            } else {
              if (mod(floor(open / 1.0), 2.0) > 0.5) hgt += roundOff(cp.x, ROUND); if (mod(floor(open / 2.0), 2.0) > 0.5) hgt += roundOff(-cp.x, ROUND);
              if (mod(floor(open / 8.0), 2.0) > 0.5) hgt += roundOff(cp.z, ROUND); if (mod(floor(open / 4.0), 2.0) > 0.5) hgt += roundOff(-cp.z, ROUND);
            }
            // in metres, for the bump below (which works in view space)
            // a piece just broken off has its standing look: square, lit (uLit 1), rounding as its power goes
            rockH = -hgt * vCellS * (1.0 - uLit);
          }
        #endif`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        // the relief: where a window's side, a sill, a bay's face or a cornice's cove is, the lights see the wall turned
        if (abs(fs.bend.x) + abs(fs.bend.y) > 1e-3) normal = normalize(gWallT * fs.bend.x + gWallB * fs.bend.y + normal * fs.bend.z);
        #ifdef FACADE_RUBBLE
        {
          // the rounded edges as a bump, by screen derivatives: the piece's own rotation never enters
          vec3 dpdx = dFdx(-vViewPosition), dpdy = dFdy(-vViewPosition);
          float hx = dFdx(rockH), hy = dFdy(rockH);
          vec3 r1 = cross(dpdy, normal), r2 = cross(normal, dpdx);
          float det = dot(dpdx, r1);
          vec3 grad = sign(det) * (hx * r1 + hy * r2);
          normal = normalize(abs(det) * normal - grad);
        }
        #endif`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        // a roof's own shadows (roofTop): the sun's light only, so they go with it at dusk and under cloud
        reflectedLight.directDiffuse *= 1.0 - gShade; reflectedLight.directSpecular *= 1.0 - gShade;
        if (fs.glass > 0.003) {
          // Glass shows the sky (point-to-point's, by this scene's own sky): the environment is the sky itself but dim
          // (0.18 to 0.3, so that pavings are not washed out), and glass lit by it alone is grey paint. Where the mirrored
          // ray clears the roofs across the street, what the environment gave is raised to about the sky's own
          // brightness; where it does not, it is the street's shade. Low on a wall the roofs across stand high, near a
          // tower's top there is only sky, and a ray that runs along the wall runs down the street, where the sky comes
          // lower. The roofs are invented, by bearing: this is not the city across the street
          vec3 frv = reflect(-geometryViewDir, geometryNormal);
          vec3 frw = (vec4(frv, 0.0) * viewMatrix).xyz, fnw = (vec4(geometryNormal, 0.0) * viewMatrix).xyz;
          float fup = vWp.y - vBase;
          float froofs = mix(0.5, 0.02, clamp(fup / 60.0, 0.0, 1.0)) + (h11(floor(atan(frw.x, frw.z) * 4.5) + 11.0) - 0.5) * 0.3 * (1.0 - clamp(fup / 80.0, 0.0, 1.0));
          float falong = 1.0 - abs(dot(normalize(frw.xz + vec2(1e-5)), normalize(fnw.xz + vec2(1e-5))));
          froofs = mix(froofs, 0.05, smoothstep(0.55, 0.95, falong));
          float fsky = smoothstep(froofs - 0.05, froofs + 0.05, frw.y);
          reflectedLight.indirectSpecular *= mix(1.0, mix(0.6, 3.4, fsky), fs.glass);
        }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = fs.rough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = fs.metal;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += fs.emit * 0.9;
        {
          // a landmark's mirror shows the sky it faces: the scene's environment is dim (0.18–0.3), and a mirror lit by it
          // alone reads as grey paint. A gradient by the reflected ray's height, the ground dark, dimmed at night
          float la = mod(floor(vLook.x + 0.5), 16.0);
          if (la > 11.5 && la < 13.5 && mod(floor(floor(vExt + 0.5) / vFaceBit + 0.01), 2.0) > 0.5) {
            vec3 rv = reflect(normalize(-vViewPosition), normal);
            float ry = (vec4(rv, 0.0) * viewMatrix).y;
            vec3 sky = mix(vec3(0.78, 0.82, 0.86), vec3(0.36, 0.52, 0.74), smoothstep(0.0, 0.7, ry));
            sky = mix(vec3(0.11, 0.105, 0.1), sky, smoothstep(-0.06, 0.02, ry));
            totalEmissiveRadiance += sky * (la < 12.5 ? 0.62 : 0.22) * (1.0 - 0.85 * uNight) * fs.albedo;
          }
        }`)};const o={};return s&&(o.FACADE_RUBBLE=""),(s||n==="standing"||n==="faces")&&(o.FACADE_CUBES=""),n==="faces"&&(o.FACADE_FACES=""),n==="skin"&&(o.FACADE_SKIN=""),n==="packed"&&(o.FACADE_PACKED=""),(n==="cut"||n==="skin")&&(o.FACADE_LOOKS=""),a.defines=o,a.customProgramCacheKey=()=>`facade-${n}-v18`,vx(a,"facade")}const ih=1,Xo=14,R1=Xo*.85,Mx={uLodEye:{value:new D},uLodPxPerM:{value:1e3}};function D1(n,e,t=2){const i=n.index?n.toNonIndexed():n.clone(),s=i.getAttribute("position"),r=i.getAttribute("color");i.getAttribute("normal")||i.computeVertexNormals();const a=i.getAttribute("normal"),o=s.count-s.count%3,l=new Float32Array(s.count*4),c=new Float32Array(s.count*3),h=[],u=[],d=[],f=(v,m)=>!r||Math.abs(r.getX(v)-r.getX(m))<.004&&Math.abs(r.getY(v)-r.getY(m))<.004&&Math.abs(r.getZ(v)-r.getZ(m))<.004;for(let v=0;v<o;){let m=v+3;for(;m<o&&f(m,v);)m+=3;Sx(s,a,r,v,m,t,e,l,c,h,u,d),v=m}i.setAttribute("aMorph",new Ft(l,4)),i.setAttribute("aMorphN",new Ft(c,3));const g=new yt;return g.setAttribute("position",new Xe(h,3)),g.setAttribute("normal",new Xe(u,3)),r&&g.setAttribute("color",new Xe(d,3)),g.computeBoundingSphere(),i.computeBoundingSphere(),{near:i,far:g}}function Sx(n,e,t,i,s,r,a,o,l,c,h,u){let d=1/0,f=1/0,g=1/0,v=-1/0,m=-1/0,p=-1/0;for(let w=i;w<s;w++){const C=n.getX(w),L=n.getY(w),U=n.getZ(w);C<d&&(d=C),C>v&&(v=C),L<f&&(f=L),L>m&&(m=L),U<g&&(g=U),U>p&&(p=U)}const A=Math.max(1e-6,(v-d)/r),y=Math.max(1e-6,(m-f)/r),x=Math.max(1e-6,(p-g)/r),T=w=>Math.min(r-1,Math.max(0,Math.floor(w))),b=new Int32Array(s-i),R=new Map;for(let w=i;w<s;w++){const C=n.getX(w),L=n.getY(w),U=n.getZ(w),G=T((C-d)/A)+r*(T((L-f)/y)+r*T((U-g)/x));b[w-i]=G;let z=R.get(G);z||R.set(G,z=new Float64Array(10)),z[0]+=C,z[1]+=L,z[2]+=U,z[9]++,t&&(z[3]+=t.getX(w),z[4]+=t.getY(w),z[5]+=t.getZ(w)),z[6]+=e.getX(w),z[7]+=e.getY(w),z[8]+=e.getZ(w)}const P=new Map;for(const[w,C]of R){const L=Math.hypot(C[6],C[7],C[8])/C[9];P.set(w,L>.2?[C[6]/C[9]/L,C[7]/C[9]/L,C[8]/C[9]/L]:[NaN,NaN,NaN])}for(let w=i;w<s;w++){const C=R.get(b[w-i]),L=C[9],U=P.get(b[w-i]);o[w*4]=C[0]/L-n.getX(w),o[w*4+1]=C[1]/L-n.getY(w),o[w*4+2]=C[2]/L-n.getZ(w),o[w*4+3]=a,U[0]===U[0]&&(l[w*3]=U[0]-e.getX(w),l[w*3+1]=U[1]-e.getY(w),l[w*3+2]=U[2]-e.getZ(w))}const S=new Set;for(let w=0;w+2<b.length;w+=3){const C=b[w],L=b[w+1],U=b[w+2];if(C===L||L===U||C===U)continue;const G=C<L&&C<U?[C,L,U]:L<U?[L,U,C]:[U,C,L],z=(G[0]*512+G[1])*512+G[2];if(S.has(z))continue;S.add(z);const H=[C,L,U].map(fe=>{const Le=R.get(fe),ze=Le[9];return[Le[0]/ze,Le[1]/ze,Le[2]/ze]}),$=H[1].map((fe,Le)=>fe-H[0][Le]),k=H[2].map((fe,Le)=>fe-H[0][Le]),Q=[$[1]*k[2]-$[2]*k[1],$[2]*k[0]-$[0]*k[2],$[0]*k[1]-$[1]*k[0]],re=Math.hypot(Q[0],Q[1],Q[2])||1;[C,L,U].forEach((fe,Le)=>{const ze=R.get(fe),$e=ze[9],je=P.get(fe);c.push(...H[Le]),je[0]===je[0]?h.push(...je):h.push(Q[0]/re,Q[1]/re,Q[2]/re),t&&u.push(ze[3]/$e,ze[4]/$e,ze[5]/$e)})}}const sh=new WeakSet;function P1(n,e={}){if(sh.has(n))return n;sh.add(n);const t=n.onBeforeCompile.bind(n),i=n.customProgramCacheKey.bind(n);return n.onBeforeCompile=(s,r)=>{t(s,r),Object.assign(s.uniforms,Mx),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 aMorph; attribute vec3 aMorphN; uniform vec3 uLodEye; uniform float uLodPxPerM;
        float lodT() {
          if (aMorph.w <= 0.0) return 0.0;
          #ifdef USE_INSTANCING
            vec3 o = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          #else
            vec3 o = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          #endif
          float px = aMorph.w * uLodPxPerM / max(1.0, distance(o, uLodEye));
          return 1.0 - smoothstep(${Xo.toFixed(1)}, ${(Xo*1.6).toFixed(1)}, px);
        }`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float lodBlend = lodT();
        transformed += aMorph.xyz * lodBlend;${e.shrink?`
        // a shadow: shrinks to the prop's foot through the blend; the far level casts none (its shadows were 1M+
        // triangles of a frame, each a few texels)
        transformed *= 1.0 - lodBlend;`:""}`),s.vertexShader.includes("#include <beginnormal_vertex>")&&(s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        objectNormal = normalize(objectNormal + aMorphN * lodT());`))},n.customProgramCacheKey=()=>`${i()}|lodmorph${e.shrink?"-shrink":""}`,n}const ui=n=>n===null?null:n!=="0"&&n!=="false";function I1(n){return{dpr:n.has("dpr")?Number(n.get("dpr")):null,shadows:n.has("shadows")?Number(n.get("shadows")):null,ssao:ui(n.get("ssao")),post:ui(n.get("post"))??!0,bloom:ui(n.get("bloom")),smaa:ui(n.get("smaa")),godrays:ui(n.get("godrays")),people:n.has("people")?Number(n.get("people")):null,flights:n.has("flights")?Number(n.get("flights")):null,street:ui(n.get("street"))??!0,prof:n.has("prof"),ground:n.get("ground")==="mesh"?"mesh":n.get("ground")==="bake"?"bake":null,lights:n.has("lights")?Number(n.get("lights")):null,fogLights:n.has("foglights")?Number(n.get("foglights")):null,photo:n.get("photo")==="0"?"off":n.get("photo")==="hi"?"hi":n.get("photo")==="lo"?"lo":null,view:n.has("view")?Number(n.get("view")):null,relief:ui(n.get("relief")),shafts:n.has("shafts")?Number(n.get("shafts")):null,clouds:n.has("clouds")?Number(n.get("clouds")):null,drops:n.has("drops")?Number(n.get("drops")):null}}const bx=[{w:512,h:160,steps:16,env:128},{w:1536,h:384,steps:32,env:128},{w:2048,h:512,steps:44,env:256}];function L1(n,e,t){const i=e==="rave",s=e==="chill";return{dpr:Math.min(t,n.dpr??(i?2:s?1:1.5)),shadows:n.shadows??(s?0:i?2048:1024),ssao:n.ssao??i,post:n.post,bloom:n.bloom??!s,smaa:n.smaa??!s,godrays:n.godrays??i,people:n.people??(s?400:i?1400:700),street:n.street,propBudget:i?4e4:s?3e3:6e3,propRange:i?2500:s?500:900,propShadows:i,lowpoly:!i,ground:n.ground??"bake",bakeSize:i?4096:s?1024:2048,lights:Math.max(0,Math.min(8,n.lights??(i?8:s?2:4))),fogLights:Math.max(0,Math.min(24,n.fogLights??(i?24:s?0:10))),photo:n.photo??(i?"hi":"lo"),view:Math.max(0,n.view??(i?3e3:s?2e3:2200)),relief:n.relief??!s,shafts:Math.max(0,Math.min(32,n.shafts??(i?16:s?0:10))),sky:bx[Math.max(0,Math.min(2,Math.round(n.clouds??(i?2:s?0:1))))],drops:Math.max(0,Math.min(4e4,n.drops??(i?24e3:s?4e3:11e3))),motes:i?16e3:s?3e3:8e3,skinKeepMB:i?24:s?8:16,wreckSkinMB:i?96:s?12:24,pileCells:i?15e4:s?5e4:8e4,heapParts:i?9e3:s?1500:3500,flyers:i?2400:s?500:1200,fires:i?80:s?16:40,fireMotes:i?60:s?12:30,flights:Math.max(0,Math.min(16,n.flights??(i?12:s?5:8)))}}function _x(n,e,t,i,s){let r=i.z,a=0,o=-i.x;const l=Math.hypot(r,o);l<1e-6?(r=1,o=0):(r/=l,o/=l);const c=i.y*o-i.z*a,h=i.z*r-i.x*o,u=i.x*a-i.y*r,d=n*r+e*a+t*o,f=n*c+e*h+t*u,g=Math.round(d/s)*s-d,v=Math.round(f/s)*s-f;return[n+r*g+c*v,e+a*g+h*v,t+o*g+u*v]}/**
 * postprocessing v6.39.2 build Sun Jun 28 2026
 * https://github.com/pmndrs/postprocessing
 * Copyright 2015-2026 Raoul van Rüschen
 * @license Zlib
 */var Ex=(()=>{const n=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),e=new Float32Array([0,0,2,0,0,2]),t=new yt;return t.setAttribute("position",new Ft(n,3)),t.setAttribute("uv",new Ft(e,2)),t})(),Dt=class qo{static get fullscreenGeometry(){return Ex}constructor(e="Pass",t=new Ci,i=new qs){this.name=e,this.renderer=null,this.scene=t,this.camera=i,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthBlit=!1,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(e){if(this.rtt===e){const t=this.fullscreenMaterial;t!==null&&(t.needsUpdate=!0),this.rtt=!e}}set mainScene(e){}set mainCamera(e){}setRenderer(e){this.renderer=e}isEnabled(){return this.enabled}setEnabled(e){this.enabled=e}get fullscreenMaterial(){return this.screen!==null?this.screen.material:null}set fullscreenMaterial(e){let t=this.screen;t!==null?t.material=e:(t=new Ct(qo.fullscreenGeometry,e),t.frustumCulled=!1,this.scene===null&&(this.scene=new Ci),this.scene.add(t),this.screen=t)}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(e){this.fullscreenMaterial=e}getDepthTexture(){return null}setDepthTexture(e,t=ln){}render(e,t,i,s,r){throw new Error("Render method not implemented!")}setSize(e,t){}initialize(e,t,i){}dispose(){for(const e of Object.keys(this)){const t=this[e];(t instanceof ct||t instanceof gn||t instanceof _t||t instanceof qo)&&this[e].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},Tx=class extends Dt{constructor(){super("ClearMaskPass",null,null),this.needsSwap=!1}render(n,e,t,i,s){const r=n.state.buffers.stencil;r.setLocked(!1),r.setTest(!1)}},Cx=`#ifdef COLOR_WRITE
#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#endif
#ifdef DEPTH_WRITE
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}
#endif
#ifdef USE_WEIGHTS
uniform vec4 channelWeights;
#endif
uniform float opacity;varying vec2 vUv;void main(){
#ifdef COLOR_WRITE
vec4 texel=texture2D(inputBuffer,vUv);
#ifdef USE_WEIGHTS
texel*=channelWeights;
#endif
gl_FragColor=opacity*texel;
#ifdef COLOR_SPACE_CONVERSION
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
#else
gl_FragColor=vec4(0.0);
#endif
#ifdef DEPTH_WRITE
gl_FragDepth=readDepth(vUv);
#endif
}`,ea="varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}",_u=class extends at{constructor(){super({name:"CopyMaterial",defines:{COLOR_SPACE_CONVERSION:"1",DEPTH_PACKING:"0",COLOR_WRITE:"1"},uniforms:{inputBuffer:new q(null),depthBuffer:new q(null),channelWeights:new q(null),opacity:new q(1)},blending:bt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Cx,vertexShader:ea}),this.depthFunc=Vr}get inputBuffer(){return this.uniforms.inputBuffer.value}set inputBuffer(n){const e=n!==null;this.colorWrite!==e&&(e?this.defines.COLOR_WRITE=!0:delete this.defines.COLOR_WRITE,this.colorWrite=e,this.needsUpdate=!0),this.uniforms.inputBuffer.value=n}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(n){const e=n!==null;this.depthWrite!==e&&(e?this.defines.DEPTH_WRITE=!0:delete this.defines.DEPTH_WRITE,this.depthTest=e,this.depthWrite=e,this.needsUpdate=!0),this.uniforms.depthBuffer.value=n}set depthPacking(n){this.defines.DEPTH_PACKING=n.toFixed(0),this.needsUpdate=!0}get colorSpaceConversion(){return this.defines.COLOR_SPACE_CONVERSION!==void 0}set colorSpaceConversion(n){this.colorSpaceConversion!==n&&(n?this.defines.COLOR_SPACE_CONVERSION=!0:delete this.defines.COLOR_SPACE_CONVERSION,this.needsUpdate=!0)}get channelWeights(){return this.uniforms.channelWeights.value}set channelWeights(n){n!==null?(this.defines.USE_WEIGHTS="1",this.uniforms.channelWeights.value=n):delete this.defines.USE_WEIGHTS,this.needsUpdate=!0}setInputBuffer(n){this.uniforms.inputBuffer.value=n}getOpacity(n){return this.uniforms.opacity.value}setOpacity(n){this.uniforms.opacity.value=n}},wl=class extends Dt{constructor(n,e=!0){super("CopyPass"),this.fullscreenMaterial=new _u,this.needsSwap=!1,this.renderTarget=n,n===void 0&&(this.renderTarget=new ct(1,1,{minFilter:Mt,magFilter:Mt,stencilBuffer:!1,depthBuffer:!1}),this.renderTarget.texture.name="CopyPass.Target"),this.autoResize=e}get resize(){return this.autoResize}set resize(n){this.autoResize=n}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}setAutoResizeEnabled(n){this.autoResize=n}render(n,e,t,i,s){this.fullscreenMaterial.inputBuffer=e.texture,n.setRenderTarget(this.renderToScreen?null:this.renderTarget),n.render(this.scene,this.camera)}setSize(n,e){this.autoResize&&this.renderTarget.setSize(n,e)}initialize(n,e,t){t!==void 0&&(this.renderTarget.texture.type=t,t!==wt?this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1":n!==null&&n.outputColorSpace===et&&(this.renderTarget.texture.colorSpace=et))}},rh=new De,yl=class extends Dt{constructor(n=!0,e=!0,t=!1){super("ClearPass",null,null),this.needsSwap=!1,this.color=n,this.depth=e,this.stencil=t,this.overrideClearColor=null,this.overrideClearAlpha=-1}setClearFlags(n,e,t){this.color=n,this.depth=e,this.stencil=t}getOverrideClearColor(){return this.overrideClearColor}setOverrideClearColor(n){this.overrideClearColor=n}getOverrideClearAlpha(){return this.overrideClearAlpha}setOverrideClearAlpha(n){this.overrideClearAlpha=n}render(n,e,t,i,s){const r=this.overrideClearColor,a=this.overrideClearAlpha,o=n.getClearAlpha(),l=r!==null,c=a>=0;l?(n.getClearColor(rh),n.setClearColor(r,c?a:o)):c&&n.setClearAlpha(a),n.setRenderTarget(this.renderToScreen?null:e),n.clear(this.color,this.depth,this.stencil),l?n.setClearColor(rh,o):c&&n.setClearAlpha(o)}},Rx=class extends Dt{constructor(n,e){super("MaskPass",n,e),this.needsSwap=!1,this.clearPass=new yl(!1,!1,!0),this.inverse=!1}set mainScene(n){this.scene=n}set mainCamera(n){this.camera=n}get inverted(){return this.inverse}set inverted(n){this.inverse=n}get clear(){return this.clearPass.enabled}set clear(n){this.clearPass.enabled=n}getClearPass(){return this.clearPass}isInverted(){return this.inverted}setInverted(n){this.inverted=n}render(n,e,t,i,s){const r=n.getContext(),a=n.state.buffers,o=this.scene,l=this.camera,c=this.clearPass,h=this.inverted?0:1,u=1-h;a.color.setMask(!1),a.depth.setMask(!1),a.color.setLocked(!0),a.depth.setLocked(!0),a.stencil.setTest(!0),a.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.stencil.setFunc(r.ALWAYS,h,4294967295),a.stencil.setClear(u),a.stencil.setLocked(!0),this.clearPass.enabled&&(this.renderToScreen?c.render(n,null):(c.render(n,e),c.render(n,t))),this.renderToScreen?(n.setRenderTarget(null),n.render(o,l)):(n.setRenderTarget(e),n.render(o,l),n.setRenderTarget(t),n.render(o,l)),a.color.setLocked(!1),a.depth.setLocked(!1),a.stencil.setLocked(!1),a.stencil.setFunc(r.EQUAL,1,4294967295),a.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.stencil.setLocked(!0)}},Wa=1/1e3,Dx=1e3,Px=class{constructor(){this.startTime=performance.now(),this.previousTime=0,this.currentTime=0,this._delta=0,this._elapsed=0,this._fixedDelta=1e3/60,this.timescale=1,this.useFixedDelta=!1,this._autoReset=!1}get autoReset(){return this._autoReset}set autoReset(n){typeof document<"u"&&document.hidden!==void 0&&(n?document.addEventListener("visibilitychange",this):document.removeEventListener("visibilitychange",this),this._autoReset=n)}get delta(){return this._delta*Wa}get fixedDelta(){return this._fixedDelta*Wa}set fixedDelta(n){this._fixedDelta=n*Dx}get elapsed(){return this._elapsed*Wa}update(n){this.useFixedDelta?this._delta=this.fixedDelta:(this.previousTime=this.currentTime,this.currentTime=(n!==void 0?n:performance.now())-this.startTime,this._delta=this.currentTime-this.previousTime),this._delta*=this.timescale,this._elapsed+=this._delta}reset(){this._delta=0,this._elapsed=0,this.currentTime=performance.now()-this.startTime}getDelta(){return this.delta}getElapsed(){return this.elapsed}handleEvent(n){document.hidden||(this.currentTime=performance.now()-this.startTime)}dispose(){this.autoReset=!1}},Ix=class{constructor(n=null,{depthBuffer:e=!0,stencilBuffer:t=!1,multisampling:i=0,frameBufferType:s}={}){this.renderer=null,this.inputBuffer=this.createBuffer(e,t,s,i),this.outputBuffer=this.inputBuffer.clone(),this.copyPass=new wl,this.depthTexture=null,this.depthRenderTarget=null,this.passes=[],this.timer=new Px,this.autoRenderToScreen=!0,this.setRenderer(n)}get multisampling(){return this.inputBuffer.samples}set multisampling(n){const e=this.inputBuffer,t=this.multisampling;t>0&&n>0?(this.inputBuffer.samples=n,this.outputBuffer.samples=n,this.inputBuffer.dispose(),this.outputBuffer.dispose()):t!==n&&(this.inputBuffer.dispose(),this.outputBuffer.dispose(),this.inputBuffer=this.createBuffer(e.depthBuffer,e.stencilBuffer,e.texture.type,n),this.outputBuffer=this.inputBuffer.clone())}getTimer(){return this.timer}getRenderer(){return this.renderer}setRenderer(n){if(this.renderer=n,n!==null){const e=n.getSize(new K),t=n.getContext().getContextAttributes().alpha,i=this.inputBuffer.texture.type;i===wt&&n.outputColorSpace===et&&(this.inputBuffer.texture.colorSpace=et,this.outputBuffer.texture.colorSpace=et,this.inputBuffer.dispose(),this.outputBuffer.dispose()),n.autoClear=!1,this.setSize(e.width,e.height);for(const s of this.passes)s.initialize(n,t,i)}}replaceRenderer(n,e=!0){const t=this.renderer,i=t.domElement.parentNode;return this.setRenderer(n),e&&i!==null&&(i.removeChild(t.domElement),i.appendChild(n.domElement)),t}createDepthTexture(){const n=this.inputBuffer,e=new Zr;this.depthTexture=e,n.stencilBuffer?(e.format=as,e.type=rs):e.type=Gt;const t=e.clone();return t.name="EffectComposer.StableDepth",this.depthRenderTarget=new ct(n.width,n.height,{depthBuffer:!0,stencilBuffer:n.stencilBuffer,depthTexture:t}),t}blitDepthBuffer(n){const e=this.renderer,t=this.depthRenderTarget,i=e.properties,s=e.getContext();e.setRenderTarget(t);const r=i.get(n).__webglFramebuffer,a=i.get(t).__webglFramebuffer,o=n.stencilBuffer?s.DEPTH_BUFFER_BIT|s.STENCIL_BUFFER_BIT:s.DEPTH_BUFFER_BIT;s.bindFramebuffer(s.READ_FRAMEBUFFER,r),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,a),s.blitFramebuffer(0,0,n.width,n.height,0,0,t.width,t.height,o,s.NEAREST),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),e.setRenderTarget(null)}deleteDepthTexture(){if(this.depthTexture!==null){this.depthTexture.dispose(),this.depthTexture=null,this.depthRenderTarget.dispose(),this.depthRenderTarget=null,this.inputBuffer.depthTexture=null,this.outputBuffer.depthTexture=null;for(const n of this.passes)n.setDepthTexture(null)}}createBuffer(n,e,t,i){const s=this.renderer,r=s===null?new K:s.getDrawingBufferSize(new K),a={minFilter:Mt,magFilter:Mt,stencilBuffer:e,depthBuffer:n,type:t},o=new ct(r.width,r.height,a);return i>0&&(o.samples=i),t===wt&&s!==null&&s.outputColorSpace===et&&(o.texture.colorSpace=et),o.texture.name="EffectComposer.Buffer",o.texture.generateMipmaps=!1,o}setMainScene(n){for(const e of this.passes)e.mainScene=n}setMainCamera(n){for(const e of this.passes)e.mainCamera=n}addPass(n,e){const t=this.passes,i=this.renderer,s=i.getDrawingBufferSize(new K),r=i.getContext().getContextAttributes().alpha,a=this.inputBuffer.texture.type;if(n.renderer=i,n.setSize(s.width,s.height),n.initialize(i,r,a),this.autoRenderToScreen&&(t.length>0&&(t[t.length-1].renderToScreen=!1),n.renderToScreen&&(this.autoRenderToScreen=!1)),e!==void 0?t.splice(e,0,n):t.push(n),this.autoRenderToScreen&&(t[t.length-1].renderToScreen=!0),n.needsDepthTexture||this.depthTexture!==null)if(this.depthTexture===null){const o=this.createDepthTexture();for(n of t)n.setDepthTexture(o)}else{const o=this.depthRenderTarget.depthTexture;n.setDepthTexture(o)}}removePass(n){const e=this.passes,t=e.indexOf(n);if(t!==-1&&e.splice(t,1).length>0){if(this.depthTexture!==null){const r=(o,l)=>o||l.needsDepthTexture;if(!e.reduce(r,!1)){const o=this.depthRenderTarget.depthTexture;n.getDepthTexture()===o&&n.setDepthTexture(null),this.deleteDepthTexture()}}this.autoRenderToScreen&&t===e.length&&(n.renderToScreen=!1,e.length>0&&(e[e.length-1].renderToScreen=!0))}}removeAllPasses(){const n=this.passes;this.deleteDepthTexture(),n.length>0&&(this.autoRenderToScreen&&(n[n.length-1].renderToScreen=!1),this.passes=[])}render(n){const e=this.renderer,t=this.copyPass;let i=this.inputBuffer,s=this.outputBuffer,r,a=!1;n===void 0&&(this.timer.update(),n=this.timer.getDelta());for(const o of this.passes)if(o.enabled){if(i.depthTexture=this.depthTexture,s.depthTexture=null,o.render(e,i,s,n,a),o.needsDepthBlit&&this.depthRenderTarget!==null&&this.blitDepthBuffer(i),o.needsSwap){if(a){t.renderToScreen=o.renderToScreen;const l=e.getContext(),c=e.state.buffers.stencil;c.setFunc(l.NOTEQUAL,1,4294967295),t.render(e,i,s,n,a),c.setFunc(l.EQUAL,1,4294967295)}r=i,i=s,s=r}o instanceof Rx?a=!0:o instanceof Tx&&(a=!1)}}setSize(n,e,t){const i=this.renderer,s=i.getSize(new K);(n===void 0||e===void 0)&&(n=s.width,e=s.height),(s.width!==n||s.height!==e)&&i.setSize(n,e,t);const r=i.getDrawingBufferSize(new K);this.inputBuffer.setSize(r.width,r.height),this.outputBuffer.setSize(r.width,r.height),this.depthRenderTarget!==null&&this.depthRenderTarget.setSize(r.width,r.height);for(const a of this.passes)a.setSize(r.width,r.height)}reset(){this.dispose(),this.autoRenderToScreen=!0}dispose(){for(const n of this.passes)n.dispose();this.passes=[],this.inputBuffer!==null&&this.inputBuffer.dispose(),this.outputBuffer!==null&&this.outputBuffer.dispose(),this.deleteDepthTexture(),this.copyPass.dispose(),this.timer.dispose(),Dt.fullscreenGeometry.dispose()}},on={NONE:0,DEPTH:1,CONVOLUTION:2},it={FRAGMENT_HEAD:"FRAGMENT_HEAD",FRAGMENT_MAIN_UV:"FRAGMENT_MAIN_UV",FRAGMENT_MAIN_IMAGE:"FRAGMENT_MAIN_IMAGE",VERTEX_HEAD:"VERTEX_HEAD",VERTEX_MAIN_SUPPORT:"VERTEX_MAIN_SUPPORT"},Lx=class{constructor(){this.shaderParts=new Map([[it.FRAGMENT_HEAD,null],[it.FRAGMENT_MAIN_UV,null],[it.FRAGMENT_MAIN_IMAGE,null],[it.VERTEX_HEAD,null],[it.VERTEX_MAIN_SUPPORT,null]]),this.defines=new Map,this.uniforms=new Map,this.blendModes=new Map,this.extensions=new Set,this.attributes=on.NONE,this.varyings=new Set,this.uvTransformation=!1,this.readDepth=!1,this.colorSpace=On}},Xa=!1,ah=class{constructor(n=null){this.originalMaterials=new Map,this.material=null,this.materials=null,this.materialsBackSide=null,this.materialsDoubleSide=null,this.materialsFlatShaded=null,this.materialsFlatShadedBackSide=null,this.materialsFlatShadedDoubleSide=null,this.setMaterial(n),this.meshCount=0,this.replaceMaterial=e=>{if(e.isMesh){let t;if(e.material.flatShading)switch(e.material.side){case Ht:t=this.materialsFlatShadedDoubleSide;break;case Pt:t=this.materialsFlatShadedBackSide;break;default:t=this.materialsFlatShaded;break}else switch(e.material.side){case Ht:t=this.materialsDoubleSide;break;case Pt:t=this.materialsBackSide;break;default:t=this.materials;break}this.originalMaterials.set(e,e.material),e.isSkinnedMesh?e.material=t[2]:e.isInstancedMesh?e.material=t[1]:e.material=t[0],++this.meshCount}}}cloneMaterial(n){if(!(n instanceof at))return n.clone();const e=n.uniforms,t=new Map;for(const s in e){const r=e[s].value;r.isRenderTargetTexture&&(e[s].value=null,t.set(s,r))}const i=n.clone();for(const s of t)e[s[0]].value=s[1],i.uniforms[s[0]].value=s[1];return i}setMaterial(n){if(this.disposeMaterials(),this.material=n,n!==null){const e=this.materials=[this.cloneMaterial(n),this.cloneMaterial(n),this.cloneMaterial(n)];for(const t of e)t.uniforms=Object.assign({},n.uniforms),t.side=Nn;e[2].skinning=!0,this.materialsBackSide=e.map(t=>{const i=this.cloneMaterial(t);return i.uniforms=Object.assign({},n.uniforms),i.side=Pt,i}),this.materialsDoubleSide=e.map(t=>{const i=this.cloneMaterial(t);return i.uniforms=Object.assign({},n.uniforms),i.side=Ht,i}),this.materialsFlatShaded=e.map(t=>{const i=this.cloneMaterial(t);return i.uniforms=Object.assign({},n.uniforms),i.flatShading=!0,i}),this.materialsFlatShadedBackSide=e.map(t=>{const i=this.cloneMaterial(t);return i.uniforms=Object.assign({},n.uniforms),i.flatShading=!0,i.side=Pt,i}),this.materialsFlatShadedDoubleSide=e.map(t=>{const i=this.cloneMaterial(t);return i.uniforms=Object.assign({},n.uniforms),i.flatShading=!0,i.side=Ht,i})}}render(n,e,t){const i=n.shadowMap.enabled;if(n.shadowMap.enabled=!1,Xa){const s=this.originalMaterials;this.meshCount=0,e.traverse(this.replaceMaterial),n.render(e,t);for(const r of s)r[0].material=r[1];this.meshCount!==s.size&&s.clear()}else{const s=e.overrideMaterial;e.overrideMaterial=this.material,n.render(e,t),e.overrideMaterial=s}n.shadowMap.enabled=i}disposeMaterials(){if(this.material!==null){const n=this.materials.concat(this.materialsBackSide).concat(this.materialsDoubleSide).concat(this.materialsFlatShaded).concat(this.materialsFlatShadedBackSide).concat(this.materialsFlatShadedDoubleSide);for(const e of n)e.dispose()}}dispose(){this.originalMaterials.clear(),this.disposeMaterials()}static get workaroundEnabled(){return Xa}static set workaroundEnabled(n){Xa=n}},Qn=-1,St=class extends kn{constructor(n=null,e=Qn,t=Qn,i=1){super(),n!==null&&this.addEventListener("change",()=>n.setSize(this.baseSize.width,this.baseSize.height)),this.baseSize=new K(1,1),this.preferredSize=new K(e,t),this.target=this.preferredSize,this.s=i,this.effectiveSize=new K,this.addEventListener("change",()=>this.updateEffectiveSize()),this.updateEffectiveSize()}updateEffectiveSize(){const n=this.baseSize,e=this.preferredSize,t=this.effectiveSize,i=this.scale;e.width!==Qn?t.width=e.width:e.height!==Qn?t.width=Math.round(e.height*(n.width/Math.max(n.height,1))):t.width=Math.round(n.width*i),e.height!==Qn?t.height=e.height:e.width!==Qn?t.height=Math.round(e.width/Math.max(n.width/Math.max(n.height,1),1)):t.height=Math.round(n.height*i)}get width(){return this.effectiveSize.width}set width(n){this.preferredWidth=n}get height(){return this.effectiveSize.height}set height(n){this.preferredHeight=n}getWidth(){return this.width}getHeight(){return this.height}get scale(){return this.s}set scale(n){this.s!==n&&(this.s=n,this.preferredSize.setScalar(Qn),this.dispatchEvent({type:"change"}))}getScale(){return this.scale}setScale(n){this.scale=n}get baseWidth(){return this.baseSize.width}set baseWidth(n){this.baseSize.width!==n&&(this.baseSize.width=n,this.dispatchEvent({type:"change"}))}getBaseWidth(){return this.baseWidth}setBaseWidth(n){this.baseWidth=n}get baseHeight(){return this.baseSize.height}set baseHeight(n){this.baseSize.height!==n&&(this.baseSize.height=n,this.dispatchEvent({type:"change"}))}getBaseHeight(){return this.baseHeight}setBaseHeight(n){this.baseHeight=n}setBaseSize(n,e){(this.baseSize.width!==n||this.baseSize.height!==e)&&(this.baseSize.set(n,e),this.dispatchEvent({type:"change"}))}get preferredWidth(){return this.preferredSize.width}set preferredWidth(n){this.preferredSize.width!==n&&(this.preferredSize.width=n,this.dispatchEvent({type:"change"}))}getPreferredWidth(){return this.preferredWidth}setPreferredWidth(n){this.preferredWidth=n}get preferredHeight(){return this.preferredSize.height}set preferredHeight(n){this.preferredSize.height!==n&&(this.preferredSize.height=n,this.dispatchEvent({type:"change"}))}getPreferredHeight(){return this.preferredHeight}setPreferredHeight(n){this.preferredHeight=n}setPreferredSize(n,e){(this.preferredSize.width!==n||this.preferredSize.height!==e)&&(this.preferredSize.set(n,e),this.dispatchEvent({type:"change"}))}copy(n){this.s=n.scale,this.baseSize.set(n.baseWidth,n.baseHeight),this.preferredSize.set(n.preferredWidth,n.preferredHeight),this.dispatchEvent({type:"change"})}static get AUTO_SIZE(){return Qn}},We={ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},Bx="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ux="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}",Fx="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Nx="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ox="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",kx="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",zx="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Hx="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Gx="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Vx="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Wx="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Xx="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",qx="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Yx="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Qx="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Kx="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",jx="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Zx="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Jx="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",$x="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ew="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",tw="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",nw="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}",iw="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",sw="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",rw="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",aw="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ow="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",lw="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",cw="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}",hw="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",uw="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",fw=new Map([[We.ADD,Bx],[We.ALPHA,Ux],[We.AVERAGE,Fx],[We.COLOR,Nx],[We.COLOR_BURN,Ox],[We.COLOR_DODGE,kx],[We.DARKEN,zx],[We.DIFFERENCE,Hx],[We.DIVIDE,Gx],[We.DST,null],[We.EXCLUSION,Vx],[We.HARD_LIGHT,Wx],[We.HARD_MIX,Xx],[We.HUE,qx],[We.INVERT,Yx],[We.INVERT_RGB,Qx],[We.LIGHTEN,Kx],[We.LINEAR_BURN,jx],[We.LINEAR_DODGE,Zx],[We.LINEAR_LIGHT,Jx],[We.LUMINOSITY,$x],[We.MULTIPLY,ew],[We.NEGATION,tw],[We.NORMAL,nw],[We.OVERLAY,iw],[We.PIN_LIGHT,sw],[We.REFLECT,rw],[We.SATURATION,aw],[We.SCREEN,ow],[We.SOFT_LIGHT,lw],[We.SRC,cw],[We.SUBTRACT,hw],[We.VIVID_LIGHT,uw]]),dw=class extends kn{constructor(n,e=1){super(),this._blendFunction=n,this.opacity=new q(e)}getOpacity(){return this.opacity.value}setOpacity(n){this.opacity.value=n}get blendFunction(){return this._blendFunction}set blendFunction(n){this._blendFunction=n,this.dispatchEvent({type:"change"})}getBlendFunction(){return this.blendFunction}setBlendFunction(n){this.blendFunction=n}getShaderCode(){return fw.get(this.blendFunction)}},ni=class extends kn{constructor(n,e,{attributes:t=on.NONE,blendFunction:i=We.NORMAL,defines:s=new Map,uniforms:r=new Map,extensions:a=null,vertexShader:o=null}={}){super(),this.name=n,this.renderer=null,this.attributes=t,this.fragmentShader=e,this.vertexShader=o,this.defines=s,this.uniforms=r,this.extensions=a,this.blendMode=new dw(i),this.blendMode.addEventListener("change",l=>this.setChanged()),this._inputColorSpace=On,this._outputColorSpace=yn}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(n){this._inputColorSpace=n,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n,this.setChanged()}set mainScene(n){}set mainCamera(n){}getName(){return this.name}setRenderer(n){this.renderer=n}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(n){this.attributes=n,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(n){this.fragmentShader=n,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(n){this.vertexShader=n,this.setChanged()}setChanged(){this.dispatchEvent({type:"change"})}setDepthTexture(n,e=ln){}update(n,e,t){}setSize(n,e){}initialize(n,e,t){}dispose(){for(const n of Object.keys(this)){const e=this[n];(e instanceof ct||e instanceof gn||e instanceof _t||e instanceof Dt)&&this[n].dispose()}}},Ys={SMALL:1,MEDIUM:2,LARGE:3},pw=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec4 sum=texture2D(inputBuffer,vUv0);sum+=texture2D(inputBuffer,vUv1);sum+=texture2D(inputBuffer,vUv2);sum+=texture2D(inputBuffer,vUv3);gl_FragColor=sum*0.25;
#include <colorspace_fragment>
}`,mw="uniform vec4 texelSize;uniform float kernel;uniform float scale;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vec2 dUv=(texelSize.xy*vec2(kernel)+texelSize.zw)*scale;vUv0=vec2(uv.x-dUv.x,uv.y+dUv.y);vUv1=vec2(uv.x+dUv.x,uv.y+dUv.y);vUv2=vec2(uv.x+dUv.x,uv.y-dUv.y);vUv3=vec2(uv.x-dUv.x,uv.y-dUv.y);gl_Position=vec4(position.xy,1.0,1.0);}",gw=[new Float32Array([0,0]),new Float32Array([0,1,1]),new Float32Array([0,1,1,2]),new Float32Array([0,1,2,2,3]),new Float32Array([0,1,2,3,4,4,5]),new Float32Array([0,1,2,3,4,5,7,8,9,10])],vw=class extends at{constructor(n=new Ie){super({name:"KawaseBlurMaterial",uniforms:{inputBuffer:new q(null),texelSize:new q(new Ie),scale:new q(1),kernel:new q(0)},blending:bt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:pw,vertexShader:mw}),this.setTexelSize(n.x,n.y),this.kernelSize=Ys.MEDIUM}set inputBuffer(n){this.uniforms.inputBuffer.value=n}setInputBuffer(n){this.inputBuffer=n}get kernelSequence(){return gw[this.kernelSize]}get scale(){return this.uniforms.scale.value}set scale(n){this.uniforms.scale.value=n}getScale(){return this.uniforms.scale.value}setScale(n){this.uniforms.scale.value=n}getKernel(){return null}get kernel(){return this.uniforms.kernel.value}set kernel(n){this.uniforms.kernel.value=n}setKernel(n){this.kernel=n}setTexelSize(n,e){this.uniforms.texelSize.value.set(n,e,n*.5,e*.5)}setSize(n,e){const t=1/n,i=1/e;this.uniforms.texelSize.value.set(t,i,t*.5,i*.5)}},Eu=class extends Dt{constructor({kernelSize:n=Ys.MEDIUM,resolutionScale:e=.5,width:t=St.AUTO_SIZE,height:i=St.AUTO_SIZE,resolutionX:s=t,resolutionY:r=i}={}){super("KawaseBlurPass"),this.renderTargetA=new ct(1,1,{depthBuffer:!1}),this.renderTargetA.texture.name="Blur.Target.A",this.renderTargetB=this.renderTargetA.clone(),this.renderTargetB.texture.name="Blur.Target.B";const a=this.resolution=new St(this,s,r,e);a.addEventListener("change",o=>this.setSize(a.baseWidth,a.baseHeight)),this._blurMaterial=new vw,this._blurMaterial.kernelSize=n,this.copyMaterial=new _u}getResolution(){return this.resolution}get blurMaterial(){return this._blurMaterial}set blurMaterial(n){this._blurMaterial=n}get dithering(){return this.copyMaterial.dithering}set dithering(n){this.copyMaterial.dithering=n}get kernelSize(){return this.blurMaterial.kernelSize}set kernelSize(n){this.blurMaterial.kernelSize=n}get width(){return this.resolution.width}set width(n){this.resolution.preferredWidth=n}get height(){return this.resolution.height}set height(n){this.resolution.preferredHeight=n}get scale(){return this.blurMaterial.scale}set scale(n){this.blurMaterial.scale=n}getScale(){return this.blurMaterial.scale}setScale(n){this.blurMaterial.scale=n}getKernelSize(){return this.kernelSize}setKernelSize(n){this.kernelSize=n}getResolutionScale(){return this.resolution.scale}setResolutionScale(n){this.resolution.scale=n}render(n,e,t,i,s){const r=this.scene,a=this.camera,o=this.renderTargetA,l=this.renderTargetB,c=this.blurMaterial,h=c.kernelSequence;let u=e;this.fullscreenMaterial=c;for(let d=0,f=h.length;d<f;++d){const g=(d&1)===0?o:l;c.kernel=h[d],c.inputBuffer=u.texture,n.setRenderTarget(g),n.render(r,a),u=g}this.fullscreenMaterial=this.copyMaterial,this.copyMaterial.inputBuffer=u.texture,n.setRenderTarget(this.renderToScreen?null:t),n.render(r,a)}setSize(n,e){const t=this.resolution;t.setBaseSize(n,e);const i=t.width,s=t.height;this.renderTargetA.setSize(i,s),this.renderTargetB.setSize(i,s),this.blurMaterial.setSize(n,e)}initialize(n,e,t){t!==void 0&&(this.renderTargetA.texture.type=t,this.renderTargetB.texture.type=t,t!==wt?(this.blurMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1",this.copyMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1"):n!==null&&n.outputColorSpace===et&&(this.renderTargetA.texture.colorSpace=et,this.renderTargetB.texture.colorSpace=et))}static get AUTO_SIZE(){return St.AUTO_SIZE}},xw=`#include <common>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef RANGE
uniform vec2 range;
#elif defined(THRESHOLD)
uniform float threshold;uniform float smoothing;
#endif
varying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);float l=luminance(texel.rgb);float mask=1.0;
#ifdef RANGE
float low=step(range.x,l);float high=step(l,range.y);mask=low*high;
#elif defined(THRESHOLD)
mask=smoothstep(threshold,threshold+smoothing,l);
#endif
#ifdef COLOR
gl_FragColor=texel*mask;
#else
gl_FragColor=vec4(l*mask);
#endif
}`,ww=class extends at{constructor(n=!1,e=null){super({name:"LuminanceMaterial",defines:{THREE_REVISION:Di.replace(/\D+/g,"")},uniforms:{inputBuffer:new q(null),threshold:new q(0),smoothing:new q(1),range:new q(null)},blending:bt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:xw,vertexShader:ea}),this.colorOutput=n,this.luminanceRange=e}set inputBuffer(n){this.uniforms.inputBuffer.value=n}setInputBuffer(n){this.uniforms.inputBuffer.value=n}get threshold(){return this.uniforms.threshold.value}set threshold(n){this.smoothing>0||n>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.threshold.value=n}getThreshold(){return this.threshold}setThreshold(n){this.threshold=n}get smoothing(){return this.uniforms.smoothing.value}set smoothing(n){this.threshold>0||n>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.smoothing.value=n}getSmoothingFactor(){return this.smoothing}setSmoothingFactor(n){this.smoothing=n}get useThreshold(){return this.threshold>0||this.smoothing>0}set useThreshold(n){}get colorOutput(){return this.defines.COLOR!==void 0}set colorOutput(n){n?this.defines.COLOR="1":delete this.defines.COLOR,this.needsUpdate=!0}isColorOutputEnabled(n){return this.colorOutput}setColorOutputEnabled(n){this.colorOutput=n}get useRange(){return this.luminanceRange!==null}set useRange(n){this.luminanceRange=null}get luminanceRange(){return this.uniforms.range.value}set luminanceRange(n){n!==null?this.defines.RANGE="1":delete this.defines.RANGE,this.uniforms.range.value=n,this.needsUpdate=!0}getLuminanceRange(){return this.luminanceRange}setLuminanceRange(n){this.luminanceRange=n}},Tu=class extends Dt{constructor({renderTarget:n,luminanceRange:e,colorOutput:t,resolutionScale:i=1,width:s=St.AUTO_SIZE,height:r=St.AUTO_SIZE,resolutionX:a=s,resolutionY:o=r}={}){super("LuminancePass"),this.fullscreenMaterial=new ww(t,e),this.needsSwap=!1,this.renderTarget=n,this.renderTarget===void 0&&(this.renderTarget=new ct(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="LuminancePass.Target");const l=this.resolution=new St(this,a,o,i);l.addEventListener("change",c=>this.setSize(l.baseWidth,l.baseHeight))}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}render(n,e,t,i,s){const r=this.fullscreenMaterial;r.inputBuffer=e.texture,n.setRenderTarget(this.renderToScreen?null:this.renderTarget),n.render(this.scene,this.camera)}setSize(n,e){const t=this.resolution;t.setBaseSize(n,e),this.renderTarget.setSize(t.width,t.height)}initialize(n,e,t){t!==void 0&&t!==wt&&(this.renderTarget.texture.type=t,this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}},yw=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#define WEIGHT_INNER 0.125
#define WEIGHT_OUTER 0.05556
varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;float clampToBorder(const in vec2 uv){return float(uv.s>=0.0&&uv.s<=1.0&&uv.t>=0.0&&uv.t<=1.0);}void main(){vec4 c=vec4(0.0);vec4 w=WEIGHT_INNER*vec4(clampToBorder(vUv00),clampToBorder(vUv01),clampToBorder(vUv02),clampToBorder(vUv03));c+=w.x*texture2D(inputBuffer,vUv00);c+=w.y*texture2D(inputBuffer,vUv01);c+=w.z*texture2D(inputBuffer,vUv02);c+=w.w*texture2D(inputBuffer,vUv03);w=WEIGHT_OUTER*vec4(clampToBorder(vUv04),clampToBorder(vUv05),clampToBorder(vUv06),clampToBorder(vUv07));c+=w.x*texture2D(inputBuffer,vUv04);c+=w.y*texture2D(inputBuffer,vUv05);c+=w.z*texture2D(inputBuffer,vUv06);c+=w.w*texture2D(inputBuffer,vUv07);w=WEIGHT_OUTER*vec4(clampToBorder(vUv08),clampToBorder(vUv09),clampToBorder(vUv10),clampToBorder(vUv11));c+=w.x*texture2D(inputBuffer,vUv08);c+=w.y*texture2D(inputBuffer,vUv09);c+=w.z*texture2D(inputBuffer,vUv10);c+=w.w*texture2D(inputBuffer,vUv11);c+=WEIGHT_OUTER*texture2D(inputBuffer,vUv);gl_FragColor=c;
#include <colorspace_fragment>
}`,Aw="uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;void main(){vUv=position.xy*0.5+0.5;vUv00=vUv+texelSize*vec2(-1.0,1.0);vUv01=vUv+texelSize*vec2(1.0,1.0);vUv02=vUv+texelSize*vec2(-1.0,-1.0);vUv03=vUv+texelSize*vec2(1.0,-1.0);vUv04=vUv+texelSize*vec2(-2.0,2.0);vUv05=vUv+texelSize*vec2(0.0,2.0);vUv06=vUv+texelSize*vec2(2.0,2.0);vUv07=vUv+texelSize*vec2(-2.0,0.0);vUv08=vUv+texelSize*vec2(2.0,0.0);vUv09=vUv+texelSize*vec2(-2.0,-2.0);vUv10=vUv+texelSize*vec2(0.0,-2.0);vUv11=vUv+texelSize*vec2(2.0,-2.0);gl_Position=vec4(position.xy,1.0,1.0);}",Mw=class extends at{constructor(){super({name:"DownsamplingMaterial",uniforms:{inputBuffer:new q(null),texelSize:new q(new K)},blending:bt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:yw,vertexShader:Aw})}set inputBuffer(n){this.uniforms.inputBuffer.value=n}setSize(n,e){this.uniforms.texelSize.value.set(1/n,1/e)}},Sw=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;uniform mediump sampler2D supportBuffer;
#else
uniform lowp sampler2D inputBuffer;uniform lowp sampler2D supportBuffer;
#endif
uniform float radius;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vec4 c=vec4(0.0);c+=texture2D(inputBuffer,vUv0)*0.0625;c+=texture2D(inputBuffer,vUv1)*0.125;c+=texture2D(inputBuffer,vUv2)*0.0625;c+=texture2D(inputBuffer,vUv3)*0.125;c+=texture2D(inputBuffer,vUv)*0.25;c+=texture2D(inputBuffer,vUv4)*0.125;c+=texture2D(inputBuffer,vUv5)*0.0625;c+=texture2D(inputBuffer,vUv6)*0.125;c+=texture2D(inputBuffer,vUv7)*0.0625;vec4 baseColor=texture2D(supportBuffer,vUv);gl_FragColor=mix(baseColor,c,radius);
#include <colorspace_fragment>
}`,bw="uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,1.0);vUv1=vUv+texelSize*vec2(0.0,1.0);vUv2=vUv+texelSize*vec2(1.0,1.0);vUv3=vUv+texelSize*vec2(-1.0,0.0);vUv4=vUv+texelSize*vec2(1.0,0.0);vUv5=vUv+texelSize*vec2(-1.0,-1.0);vUv6=vUv+texelSize*vec2(0.0,-1.0);vUv7=vUv+texelSize*vec2(1.0,-1.0);gl_Position=vec4(position.xy,1.0,1.0);}",_w=class extends at{constructor(){super({name:"UpsamplingMaterial",uniforms:{inputBuffer:new q(null),supportBuffer:new q(null),texelSize:new q(new K),radius:new q(.85)},blending:bt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Sw,vertexShader:bw})}set inputBuffer(n){this.uniforms.inputBuffer.value=n}set supportBuffer(n){this.uniforms.supportBuffer.value=n}get radius(){return this.uniforms.radius.value}set radius(n){this.uniforms.radius.value=n}setSize(n,e){this.uniforms.texelSize.value.set(1/n,1/e)}},Ew=class extends Dt{constructor(){super("MipmapBlurPass"),this.needsSwap=!1,this.renderTarget=new ct(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="Upsampling.Mipmap0",this.downsamplingMipmaps=[],this.upsamplingMipmaps=[],this.downsamplingMaterial=new Mw,this.upsamplingMaterial=new _w,this.resolution=new K}get texture(){return this.renderTarget.texture}get levels(){return this.downsamplingMipmaps.length}set levels(n){if(this.levels!==n){const e=this.renderTarget;this.dispose(),this.downsamplingMipmaps=[],this.upsamplingMipmaps=[];for(let t=0;t<n;++t){const i=e.clone();i.texture.name="Downsampling.Mipmap"+t,this.downsamplingMipmaps.push(i)}this.upsamplingMipmaps.push(e);for(let t=1,i=n-1;t<i;++t){const s=e.clone();s.texture.name="Upsampling.Mipmap"+t,this.upsamplingMipmaps.push(s)}this.setSize(this.resolution.x,this.resolution.y)}}get radius(){return this.upsamplingMaterial.radius}set radius(n){this.upsamplingMaterial.radius=n}render(n,e,t,i,s){const{scene:r,camera:a}=this,{downsamplingMaterial:o,upsamplingMaterial:l}=this,{downsamplingMipmaps:c,upsamplingMipmaps:h}=this;let u=e;this.fullscreenMaterial=o;for(let d=0,f=c.length;d<f;++d){const g=c[d];o.setSize(u.width,u.height),o.inputBuffer=u.texture,n.setRenderTarget(g),n.render(r,a),u=g}this.fullscreenMaterial=l;for(let d=h.length-1;d>=0;--d){const f=h[d];l.setSize(u.width,u.height),l.inputBuffer=u.texture,l.supportBuffer=c[d].texture,n.setRenderTarget(f),n.render(r,a),u=f}}setSize(n,e){const t=this.resolution;t.set(n,e);let i=t.width,s=t.height;for(let r=0,a=this.downsamplingMipmaps.length;r<a;++r)i=Math.round(i*.5),s=Math.round(s*.5),this.downsamplingMipmaps[r].setSize(i,s),r<this.upsamplingMipmaps.length&&this.upsamplingMipmaps[r].setSize(i,s)}initialize(n,e,t){if(t!==void 0){const i=this.downsamplingMipmaps.concat(this.upsamplingMipmaps);for(const s of i)s.texture.type=t;if(t!==wt)this.downsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1",this.upsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1";else if(n!==null&&n.outputColorSpace===et)for(const s of i)s.texture.colorSpace=et}}dispose(){super.dispose();for(const n of this.downsamplingMipmaps.concat(this.upsamplingMipmaps))n.dispose()}},Tw=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D map;
#else
uniform lowp sampler2D map;
#endif
uniform float intensity;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=texture2D(map,uv)*intensity;}`,Cw=class extends ni{constructor({blendFunction:n=We.SCREEN,luminanceThreshold:e=1,luminanceSmoothing:t=.03,mipmapBlur:i=!0,intensity:s=1,radius:r=.85,levels:a=8,kernelSize:o=Ys.LARGE,resolutionScale:l=.5,width:c=St.AUTO_SIZE,height:h=St.AUTO_SIZE,resolutionX:u=c,resolutionY:d=h}={}){super("BloomEffect",Tw,{blendFunction:n,uniforms:new Map([["map",new q(null)],["intensity",new q(s)]])}),this.renderTarget=new ct(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="Bloom.Target",this.blurPass=new Eu({kernelSize:o}),this.luminancePass=new Tu({colorOutput:!0}),this.luminanceMaterial.threshold=e,this.luminanceMaterial.smoothing=t,this.mipmapBlurPass=new Ew,this.mipmapBlurPass.enabled=i,this.mipmapBlurPass.radius=r,this.mipmapBlurPass.levels=a,this.uniforms.get("map").value=i?this.mipmapBlurPass.texture:this.renderTarget.texture;const f=this.resolution=new St(this,u,d,l);f.addEventListener("change",g=>this.setSize(f.baseWidth,f.baseHeight))}get texture(){return this.mipmapBlurPass.enabled?this.mipmapBlurPass.texture:this.renderTarget.texture}getTexture(){return this.texture}getResolution(){return this.resolution}getBlurPass(){return this.blurPass}getLuminancePass(){return this.luminancePass}get luminanceMaterial(){return this.luminancePass.fullscreenMaterial}getLuminanceMaterial(){return this.luminancePass.fullscreenMaterial}get width(){return this.resolution.width}set width(n){this.resolution.preferredWidth=n}get height(){return this.resolution.height}set height(n){this.resolution.preferredHeight=n}get dithering(){return this.blurPass.dithering}set dithering(n){this.blurPass.dithering=n}get kernelSize(){return this.blurPass.kernelSize}set kernelSize(n){this.blurPass.kernelSize=n}get distinction(){return console.warn(this.name,"distinction was removed"),1}set distinction(n){console.warn(this.name,"distinction was removed")}get intensity(){return this.uniforms.get("intensity").value}set intensity(n){this.uniforms.get("intensity").value=n}getIntensity(){return this.intensity}setIntensity(n){this.intensity=n}getResolutionScale(){return this.resolution.scale}setResolutionScale(n){this.resolution.scale=n}update(n,e,t){const i=this.renderTarget,s=this.luminancePass;s.enabled?(s.render(n,e),this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(n,s.renderTarget):this.blurPass.render(n,s.renderTarget,i)):this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(n,e):this.blurPass.render(n,e,i)}setSize(n,e){const t=this.resolution;t.setBaseSize(n,e),this.renderTarget.setSize(t.width,t.height),this.blurPass.resolution.copy(t),this.luminancePass.setSize(n,e),this.mipmapBlurPass.setSize(n,e)}initialize(n,e,t){this.blurPass.initialize(n,e,t),this.luminancePass.initialize(n,e,t),this.mipmapBlurPass.initialize(n,e,t),t!==void 0&&(this.renderTarget.texture.type=t,n!==null&&n.outputColorSpace===et&&(this.renderTarget.texture.colorSpace=et))}},Qr=class extends Dt{constructor(n,e="inputBuffer"){super("ShaderPass"),this.fullscreenMaterial=n,this.input=e}setInput(n){this.input=n}render(n,e,t,i,s){const r=this.fullscreenMaterial.uniforms;e!==null&&r!==void 0&&r[this.input]!==void 0&&(r[this.input].value=e.texture),n.setRenderTarget(this.renderToScreen?null:t),n.render(this.scene,this.camera)}initialize(n,e,t){t!==void 0&&t!==wt&&(this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}};function Rw(n,e,t){const i=new Map([[cs,1],[Kr,2],[It,4]]);let s;if(i.has(e)||console.error("Invalid noise texture format"),t===wt){s=new Uint8Array(n*i.get(e));for(let r=0,a=s.length;r<a;++r)s[r]=Math.random()*255+.5}else{s=new Float32Array(n*i.get(e));for(let r=0,a=s.length;r<a;++r)s[r]=Math.random()}return s}var Dw=class extends ei{constructor(n,e,t=cs,i=wt){super(Rw(n*e,t,i),n,e,t,i),this.needsUpdate=!0}},Pw=`#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
uniform vec2 lightPosition;uniform float exposure;uniform float decay;uniform float density;uniform float weight;uniform float clampMax;varying vec2 vUv;void main(){vec2 coord=vUv;vec2 delta=lightPosition-coord;delta*=1.0/SAMPLES_FLOAT*density;float illuminationDecay=1.0;vec4 color=vec4(0.0);for(int i=0;i<SAMPLES_INT;++i){coord+=delta;vec4 texel=texture2D(inputBuffer,coord);texel*=illuminationDecay*weight;color+=texel;illuminationDecay*=decay;}gl_FragColor=clamp(color*exposure,0.0,clampMax);
#include <dithering_fragment>
}`,Iw=class extends at{constructor(n){super({name:"GodRaysMaterial",defines:{SAMPLES_INT:"60",SAMPLES_FLOAT:"60.0"},uniforms:{inputBuffer:new q(null),lightPosition:new q(n),density:new q(1),decay:new q(1),weight:new q(1),exposure:new q(1),clampMax:new q(1)},blending:bt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Pw,vertexShader:ea})}set inputBuffer(n){this.uniforms.inputBuffer.value=n}setInputBuffer(n){this.uniforms.inputBuffer.value=n}get lightPosition(){return this.uniforms.lightPosition.value}getLightPosition(){return this.uniforms.lightPosition.value}setLightPosition(n){this.uniforms.lightPosition.value=n}get density(){return this.uniforms.density.value}set density(n){this.uniforms.density.value=n}getDensity(){return this.uniforms.density.value}setDensity(n){this.uniforms.density.value=n}get decay(){return this.uniforms.decay.value}set decay(n){this.uniforms.decay.value=n}getDecay(){return this.uniforms.decay.value}setDecay(n){this.uniforms.decay.value=n}get weight(){return this.uniforms.weight.value}set weight(n){this.uniforms.weight.value=n}getWeight(){return this.uniforms.weight.value}setWeight(n){this.uniforms.weight.value=n}get exposure(){return this.uniforms.exposure.value}set exposure(n){this.uniforms.exposure.value=n}getExposure(){return this.uniforms.exposure.value}setExposure(n){this.uniforms.exposure.value=n}get maxIntensity(){return this.uniforms.clampMax.value}set maxIntensity(n){this.uniforms.clampMax.value=n}getMaxIntensity(){return this.uniforms.clampMax.value}setMaxIntensity(n){this.uniforms.clampMax.value=n}get samples(){return Number(this.defines.SAMPLES_INT)}set samples(n){const e=Math.floor(n);this.defines.SAMPLES_INT=e.toFixed(0),this.defines.SAMPLES_FLOAT=e.toFixed(1),this.needsUpdate=!0}getSamples(){return this.samples}setSamples(n){this.samples=n}},Al=class extends Dt{constructor(n,e,t=null){super("RenderPass",n,e),this.needsSwap=!1,this.needsDepthBlit=!0,this.clearPass=new yl,this.overrideMaterialManager=t===null?null:new ah(t),this.ignoreBackground=!1,this.skipShadowMapUpdate=!1,this.selection=null}set mainScene(n){this.scene=n}set mainCamera(n){this.camera=n}get renderToScreen(){return super.renderToScreen}set renderToScreen(n){super.renderToScreen=n,this.clearPass.renderToScreen=n}get overrideMaterial(){const n=this.overrideMaterialManager;return n!==null?n.material:null}set overrideMaterial(n){const e=this.overrideMaterialManager;n!==null?e!==null?e.setMaterial(n):this.overrideMaterialManager=new ah(n):e!==null&&(e.dispose(),this.overrideMaterialManager=null)}getOverrideMaterial(){return this.overrideMaterial}setOverrideMaterial(n){this.overrideMaterial=n}get clear(){return this.clearPass.enabled}set clear(n){this.clearPass.enabled=n}getSelection(){return this.selection}setSelection(n){this.selection=n}isBackgroundDisabled(){return this.ignoreBackground}setBackgroundDisabled(n){this.ignoreBackground=n}isShadowMapDisabled(){return this.skipShadowMapUpdate}setShadowMapDisabled(n){this.skipShadowMapUpdate=n}getClearPass(){return this.clearPass}render(n,e,t,i,s){const r=this.scene,a=this.camera,o=this.selection,l=a.layers.mask,c=r.background,h=n.shadowMap.autoUpdate,u=this.renderToScreen?null:e;o!==null&&a.layers.set(o.getLayer()),this.skipShadowMapUpdate&&(n.shadowMap.autoUpdate=!1),(this.ignoreBackground||this.clearPass.overrideClearColor!==null)&&(r.background=null),this.clearPass.enabled&&this.clearPass.render(n,e),n.setRenderTarget(u),this.overrideMaterialManager!==null?this.overrideMaterialManager.render(n,r,a):n.render(r,a),a.layers.mask=l,r.background=c,n.shadowMap.autoUpdate=h}},Lw=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D map;
#else
uniform lowp sampler2D map;
#endif
void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=texture2D(map,uv);}`,qa=new D,oh=new Ve,Bw=class extends ni{constructor(n,e,{blendFunction:t=We.SCREEN,samples:i=60,density:s=.96,decay:r=.9,weight:a=.4,exposure:o=.6,clampMax:l=1,blur:c=!0,kernelSize:h=Ys.SMALL,resolutionScale:u=.5,width:d=St.AUTO_SIZE,height:f=St.AUTO_SIZE,resolutionX:g=d,resolutionY:v=f}={}){super("GodRaysEffect",Lw,{blendFunction:t,attributes:on.DEPTH,uniforms:new Map([["map",new q(null)]])}),this.camera=n,this._lightSource=e,this.lightSource=e,this.lightScene=new Ci,this.screenPosition=new K,this.renderTargetA=new ct(1,1,{depthBuffer:!1}),this.renderTargetA.texture.name="GodRays.Target.A",this.renderTargetB=this.renderTargetA.clone(),this.renderTargetB.texture.name="GodRays.Target.B",this.uniforms.get("map").value=this.renderTargetB.texture,this.renderTargetLight=new ct(1,1),this.renderTargetLight.texture.name="GodRays.Light",this.renderTargetLight.depthTexture=new Zr,this.renderPassLight=new Al(this.lightScene,n),this.renderPassLight.clearPass.enabled=!1,this.blurPass=new Eu({kernelSize:h}),this.blurPass.enabled=c,this.copyPass=new wl(this.renderTargetLight),this.copyPass.fullscreenMaterial.channelWeights=new Ie(0,0,0,1),this.godRaysPass=new Qr(new Iw(this.screenPosition));const m=this.godRaysMaterial;m.density=s,m.decay=r,m.weight=a,m.exposure=o,m.maxIntensity=l,m.samples=i;const p=this.resolution=new St(this,g,v,u);p.addEventListener("change",A=>this.setSize(p.baseWidth,p.baseHeight))}set mainCamera(n){this.camera=n,this.renderPassLight.mainCamera=n}get lightSource(){return this._lightSource}set lightSource(n){this._lightSource=n,n!==null&&(n.material.depthWrite=!1,n.material.transparent=!0)}getBlurPass(){return this.blurPass}get texture(){return this.renderTargetB.texture}getTexture(){return this.texture}get godRaysMaterial(){return this.godRaysPass.fullscreenMaterial}getGodRaysMaterial(){return this.godRaysMaterial}getResolution(){return this.resolution}get width(){return this.resolution.width}set width(n){this.resolution.preferredWidth=n}get height(){return this.resolution.height}set height(n){this.resolution.preferredHeight=n}get dithering(){return this.godRaysMaterial.dithering}set dithering(n){const e=this.godRaysMaterial;e.dithering=n,e.needsUpdate=!0}get blur(){return this.blurPass.enabled}set blur(n){this.blurPass.enabled=n}get kernelSize(){return this.blurPass.kernelSize}set kernelSize(n){this.blurPass.kernelSize=n}getResolutionScale(){return this.resolution.scale}setResolutionScale(n){this.resolution.scale=n}get samples(){return this.godRaysMaterial.samples}set samples(n){this.godRaysMaterial.samples=n}setDepthTexture(n,e=ln){this.copyPass.fullscreenMaterial.depthBuffer=n,this.copyPass.fullscreenMaterial.depthPacking=e}update(n,e,t){const i=this.lightSource,s=i.parent,r=i.matrixAutoUpdate,a=this.renderTargetA,o=this.renderTargetLight;i.material.depthWrite=!0,i.matrixAutoUpdate=!1,i.updateWorldMatrix(!0,!1),s!==null&&(r||oh.copy(i.matrix),i.matrix.copy(i.matrixWorld)),this.lightScene.add(i),this.copyPass.render(n,e),this.renderPassLight.render(n,o),i.material.depthWrite=!1,i.matrixAutoUpdate=r,s!==null&&(r||i.matrix.copy(oh),s.add(i)),qa.setFromMatrixPosition(i.matrixWorld).project(this.camera),this.screenPosition.set(Math.min(Math.max((qa.x+1)*.5,-1),2),Math.min(Math.max((qa.y+1)*.5,-1),2));let l=o;this.blurPass.enabled&&(this.blurPass.render(n,l,a),l=a),this.godRaysPass.render(n,l,this.renderTargetB)}setSize(n,e){const t=this.resolution;t.setBaseSize(n,e);const i=t.width,s=t.height;this.renderTargetLight.setSize(n,e),this.renderTargetA.setSize(i,s),this.renderTargetB.setSize(i,s),this.blurPass.resolution.copy(t)}initialize(n,e,t){this.blurPass.initialize(n,e,t),this.renderPassLight.initialize(n,e,t),this.copyPass.initialize(n,e,t),this.godRaysPass.initialize(n,e,t),t!==void 0&&(this.renderTargetA.texture.type=t,this.renderTargetB.texture.type=t,this.renderTargetLight.texture.type=t,n!==null&&n.outputColorSpace===et&&(this.renderTargetA.texture.colorSpace=et,this.renderTargetB.texture.colorSpace=et,this.renderTargetLight.texture.colorSpace=et))}},Cu={COLOR:2},Uw={DISABLED:0},Ss={LOW:0,MEDIUM:1,HIGH:2,ULTRA:3},Yt={LINEAR:0,REINHARD:1,REINHARD2:2,REINHARD2_ADAPTIVE:3,OPTIMIZED_CINEON:5,CINEON:5,ACES_FILMIC:6,AGX:7,NEUTRAL:8},bs={DEFAULT:0,ESKIL:1},Fw=`varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;
#if EDGE_DETECTION_MODE != 0
varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;
#endif
#if EDGE_DETECTION_MODE == 1
#include <common>
#endif
#if EDGE_DETECTION_MODE == 0 || PREDICATION_MODE == 1
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}vec3 gatherNeighbors(){float p=readDepth(vUv);float pLeft=readDepth(vUv0);float pTop=readDepth(vUv1);return vec3(p,pLeft,pTop);}
#elif PREDICATION_MODE == 2
uniform sampler2D predicationBuffer;vec3 gatherNeighbors(){float p=texture2D(predicationBuffer,vUv).r;float pLeft=texture2D(predicationBuffer,vUv0).r;float pTop=texture2D(predicationBuffer,vUv1).r;return vec3(p,pLeft,pTop);}
#endif
#if PREDICATION_MODE != 0
vec2 calculatePredicatedThreshold(){vec3 neighbours=gatherNeighbors();vec2 delta=abs(neighbours.xx-neighbours.yz);vec2 edges=step(PREDICATION_THRESHOLD,delta);return PREDICATION_SCALE*EDGE_THRESHOLD*(1.0-PREDICATION_STRENGTH*edges);}
#endif
#if EDGE_DETECTION_MODE != 0
uniform sampler2D inputBuffer;
#endif
void main(){
#if EDGE_DETECTION_MODE == 0
const vec2 threshold=vec2(DEPTH_THRESHOLD);
#elif PREDICATION_MODE != 0
vec2 threshold=calculatePredicatedThreshold();
#else
const vec2 threshold=vec2(EDGE_THRESHOLD);
#endif
#if EDGE_DETECTION_MODE == 0
vec3 neighbors=gatherNeighbors();vec2 delta=abs(neighbors.xx-vec2(neighbors.y,neighbors.z));vec2 edges=step(threshold,delta);if(dot(edges,vec2(1.0))==0.0){discard;}gl_FragColor=vec4(edges,0.0,1.0);
#elif EDGE_DETECTION_MODE == 1
float l=luminance(texture2D(inputBuffer,vUv).rgb);float lLeft=luminance(texture2D(inputBuffer,vUv0).rgb);float lTop=luminance(texture2D(inputBuffer,vUv1).rgb);vec4 delta;delta.xy=abs(l-vec2(lLeft,lTop));vec2 edges=step(threshold,delta.xy);if(dot(edges,vec2(1.0))==0.0){discard;}float lRight=luminance(texture2D(inputBuffer,vUv2).rgb);float lBottom=luminance(texture2D(inputBuffer,vUv3).rgb);delta.zw=abs(l-vec2(lRight,lBottom));vec2 maxDelta=max(delta.xy,delta.zw);float lLeftLeft=luminance(texture2D(inputBuffer,vUv4).rgb);float lTopTop=luminance(texture2D(inputBuffer,vUv5).rgb);delta.zw=abs(vec2(lLeft,lTop)-vec2(lLeftLeft,lTopTop));maxDelta=max(maxDelta.xy,delta.zw);float finalDelta=max(maxDelta.x,maxDelta.y);edges.xy*=step(finalDelta,LOCAL_CONTRAST_ADAPTATION_FACTOR*delta.xy);gl_FragColor=vec4(edges,0.0,1.0);
#elif EDGE_DETECTION_MODE == 2
vec4 delta;vec3 c=texture2D(inputBuffer,vUv).rgb;vec3 cLeft=texture2D(inputBuffer,vUv0).rgb;vec3 t=abs(c-cLeft);delta.x=max(max(t.r,t.g),t.b);vec3 cTop=texture2D(inputBuffer,vUv1).rgb;t=abs(c-cTop);delta.y=max(max(t.r,t.g),t.b);vec2 edges=step(threshold,delta.xy);if(dot(edges,vec2(1.0))==0.0){discard;}vec3 cRight=texture2D(inputBuffer,vUv2).rgb;t=abs(c-cRight);delta.z=max(max(t.r,t.g),t.b);vec3 cBottom=texture2D(inputBuffer,vUv3).rgb;t=abs(c-cBottom);delta.w=max(max(t.r,t.g),t.b);vec2 maxDelta=max(delta.xy,delta.zw);vec3 cLeftLeft=texture2D(inputBuffer,vUv4).rgb;t=abs(c-cLeftLeft);delta.z=max(max(t.r,t.g),t.b);vec3 cTopTop=texture2D(inputBuffer,vUv5).rgb;t=abs(c-cTopTop);delta.w=max(max(t.r,t.g),t.b);maxDelta=max(maxDelta.xy,delta.zw);float finalDelta=max(maxDelta.x,maxDelta.y);edges*=step(finalDelta,LOCAL_CONTRAST_ADAPTATION_FACTOR*delta.xy);gl_FragColor=vec4(edges,0.0,1.0);
#endif
}`,Nw=`uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;
#if EDGE_DETECTION_MODE != 0
varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;
#endif
void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,0.0);vUv1=vUv+texelSize*vec2(0.0,-1.0);
#if EDGE_DETECTION_MODE != 0
vUv2=vUv+texelSize*vec2(1.0,0.0);vUv3=vUv+texelSize*vec2(0.0,1.0);vUv4=vUv+texelSize*vec2(-2.0,0.0);vUv5=vUv+texelSize*vec2(0.0,-2.0);
#endif
gl_Position=vec4(position.xy,1.0,1.0);}`,Ow=class extends at{constructor(n=new K,e=Cu.COLOR){super({name:"EdgeDetectionMaterial",defines:{THREE_REVISION:Di.replace(/\D+/g,""),LOCAL_CONTRAST_ADAPTATION_FACTOR:"2.0",EDGE_THRESHOLD:"0.1",DEPTH_THRESHOLD:"0.01",PREDICATION_MODE:"0",PREDICATION_THRESHOLD:"0.01",PREDICATION_SCALE:"2.0",PREDICATION_STRENGTH:"1.0",DEPTH_PACKING:"0"},uniforms:{inputBuffer:new q(null),depthBuffer:new q(null),predicationBuffer:new q(null),texelSize:new q(n)},blending:bt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Fw,vertexShader:Nw}),this.edgeDetectionMode=e}set depthBuffer(n){this.uniforms.depthBuffer.value=n}set depthPacking(n){this.defines.DEPTH_PACKING=n.toFixed(0),this.needsUpdate=!0}setDepthBuffer(n,e=ln){this.depthBuffer=n,this.depthPacking=e}get edgeDetectionMode(){return Number(this.defines.EDGE_DETECTION_MODE)}set edgeDetectionMode(n){this.defines.EDGE_DETECTION_MODE=n.toFixed(0),this.needsUpdate=!0}getEdgeDetectionMode(){return this.edgeDetectionMode}setEdgeDetectionMode(n){this.edgeDetectionMode=n}get localContrastAdaptationFactor(){return Number(this.defines.LOCAL_CONTRAST_ADAPTATION_FACTOR)}set localContrastAdaptationFactor(n){this.defines.LOCAL_CONTRAST_ADAPTATION_FACTOR=n.toFixed("6"),this.needsUpdate=!0}getLocalContrastAdaptationFactor(){return this.localContrastAdaptationFactor}setLocalContrastAdaptationFactor(n){this.localContrastAdaptationFactor=n}get edgeDetectionThreshold(){return Number(this.defines.EDGE_THRESHOLD)}set edgeDetectionThreshold(n){this.defines.EDGE_THRESHOLD=n.toFixed("6"),this.defines.DEPTH_THRESHOLD=(n*.1).toFixed("6"),this.needsUpdate=!0}getEdgeDetectionThreshold(){return this.edgeDetectionThreshold}setEdgeDetectionThreshold(n){this.edgeDetectionThreshold=n}get predicationMode(){return Number(this.defines.PREDICATION_MODE)}set predicationMode(n){this.defines.PREDICATION_MODE=n.toFixed(0),this.needsUpdate=!0}getPredicationMode(){return this.predicationMode}setPredicationMode(n){this.predicationMode=n}set predicationBuffer(n){this.uniforms.predicationBuffer.value=n}setPredicationBuffer(n){this.uniforms.predicationBuffer.value=n}get predicationThreshold(){return Number(this.defines.PREDICATION_THRESHOLD)}set predicationThreshold(n){this.defines.PREDICATION_THRESHOLD=n.toFixed("6"),this.needsUpdate=!0}getPredicationThreshold(){return this.predicationThreshold}setPredicationThreshold(n){this.predicationThreshold=n}get predicationScale(){return Number(this.defines.PREDICATION_SCALE)}set predicationScale(n){this.defines.PREDICATION_SCALE=n.toFixed("6"),this.needsUpdate=!0}getPredicationScale(){return this.predicationScale}setPredicationScale(n){this.predicationScale=n}get predicationStrength(){return Number(this.defines.PREDICATION_STRENGTH)}set predicationStrength(n){this.defines.PREDICATION_STRENGTH=n.toFixed("6"),this.needsUpdate=!0}getPredicationStrength(){return this.predicationStrength}setPredicationStrength(n){this.predicationStrength=n}setSize(n,e){this.uniforms.texelSize.value.set(1/n,1/e)}},kw=`#define sampleLevelZeroOffset(t, coord, offset) texture2D(t, coord + offset * texelSize)
#if __VERSION__ < 300
#define round(v) floor(v + 0.5)
#endif
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
uniform lowp sampler2D areaTexture;uniform lowp sampler2D searchTexture;uniform vec2 texelSize;uniform vec2 resolution;varying vec2 vUv;varying vec4 vOffset[3];varying vec2 vPixCoord;void movec(const in bvec2 c,inout vec2 variable,const in vec2 value){if(c.x){variable.x=value.x;}if(c.y){variable.y=value.y;}}void movec(const in bvec4 c,inout vec4 variable,const in vec4 value){movec(c.xy,variable.xy,value.xy);movec(c.zw,variable.zw,value.zw);}vec2 decodeDiagBilinearAccess(in vec2 e){e.r=e.r*abs(5.0*e.r-5.0*0.75);return round(e);}vec4 decodeDiagBilinearAccess(in vec4 e){e.rb=e.rb*abs(5.0*e.rb-5.0*0.75);return round(e);}vec2 searchDiag1(const in vec2 texCoord,const in vec2 dir,out vec2 e){vec4 coord=vec4(texCoord,-1.0,1.0);vec3 t=vec3(texelSize,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(coord.z<float(MAX_SEARCH_STEPS_DIAG_INT-1)&&coord.w>0.9)){break;}coord.xyz=t*vec3(dir,1.0)+coord.xyz;e=texture2D(inputBuffer,coord.xy).rg;coord.w=dot(e,vec2(0.5));}return coord.zw;}vec2 searchDiag2(const in vec2 texCoord,const in vec2 dir,out vec2 e){vec4 coord=vec4(texCoord,-1.0,1.0);coord.x+=0.25*texelSize.x;vec3 t=vec3(texelSize,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(coord.z<float(MAX_SEARCH_STEPS_DIAG_INT-1)&&coord.w>0.9)){break;}coord.xyz=t*vec3(dir,1.0)+coord.xyz;e=texture2D(inputBuffer,coord.xy).rg;e=decodeDiagBilinearAccess(e);coord.w=dot(e,vec2(0.5));}return coord.zw;}vec2 areaDiag(const in vec2 dist,const in vec2 e,const in float offset){vec2 texCoord=vec2(AREATEX_MAX_DISTANCE_DIAG,AREATEX_MAX_DISTANCE_DIAG)*e+dist;texCoord=AREATEX_PIXEL_SIZE*texCoord+0.5*AREATEX_PIXEL_SIZE;texCoord.x+=0.5;texCoord.y+=AREATEX_SUBTEX_SIZE*offset;return texture2D(areaTexture,texCoord).rg;}vec2 calculateDiagWeights(const in vec2 texCoord,const in vec2 e,const in vec4 subsampleIndices){vec2 weights=vec2(0.0);vec4 d;vec2 end;if(e.r>0.0){d.xz=searchDiag1(texCoord,vec2(-1.0,1.0),end);d.x+=float(end.y>0.9);}else{d.xz=vec2(0.0);}d.yw=searchDiag1(texCoord,vec2(1.0,-1.0),end);if(d.x+d.y>2.0){vec4 coords=vec4(-d.x+0.25,d.x,d.y,-d.y-0.25)*texelSize.xyxy+texCoord.xyxy;vec4 c;c.xy=sampleLevelZeroOffset(inputBuffer,coords.xy,vec2(-1,0)).rg;c.zw=sampleLevelZeroOffset(inputBuffer,coords.zw,vec2(1,0)).rg;c.yxwz=decodeDiagBilinearAccess(c.xyzw);vec2 cc=vec2(2.0)*c.xz+c.yw;movec(bvec2(step(0.9,d.zw)),cc,vec2(0.0));weights+=areaDiag(d.xy,cc,subsampleIndices.z);}d.xz=searchDiag2(texCoord,vec2(-1.0,-1.0),end);if(sampleLevelZeroOffset(inputBuffer,texCoord,vec2(1,0)).r>0.0){d.yw=searchDiag2(texCoord,vec2(1.0),end);d.y+=float(end.y>0.9);}else{d.yw=vec2(0.0);}if(d.x+d.y>2.0){vec4 coords=vec4(-d.x,-d.x,d.y,d.y)*texelSize.xyxy+texCoord.xyxy;vec4 c;c.x=sampleLevelZeroOffset(inputBuffer,coords.xy,vec2(-1,0)).g;c.y=sampleLevelZeroOffset(inputBuffer,coords.xy,vec2(0,-1)).r;c.zw=sampleLevelZeroOffset(inputBuffer,coords.zw,vec2(1,0)).gr;vec2 cc=vec2(2.0)*c.xz+c.yw;movec(bvec2(step(0.9,d.zw)),cc,vec2(0.0));weights+=areaDiag(d.xy,cc,subsampleIndices.w).gr;}return weights;}float searchLength(const in vec2 e,const in float offset){vec2 scale=SEARCHTEX_SIZE*vec2(0.5,-1.0);vec2 bias=SEARCHTEX_SIZE*vec2(offset,1.0);scale+=vec2(-1.0,1.0);bias+=vec2(0.5,-0.5);scale*=1.0/SEARCHTEX_PACKED_SIZE;bias*=1.0/SEARCHTEX_PACKED_SIZE;return texture2D(searchTexture,scale*e+bias).r;}float searchXLeft(in vec2 texCoord,const in float end){vec2 e=vec2(0.0,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(texCoord.x>end&&e.g>0.8281&&e.r==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=vec2(-2.0,0.0)*texelSize+texCoord;}float offset=-(255.0/127.0)*searchLength(e,0.0)+3.25;return texelSize.x*offset+texCoord.x;}float searchXRight(vec2 texCoord,const in float end){vec2 e=vec2(0.0,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(texCoord.x<end&&e.g>0.8281&&e.r==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=vec2(2.0,0.0)*texelSize.xy+texCoord;}float offset=-(255.0/127.0)*searchLength(e,0.5)+3.25;return-texelSize.x*offset+texCoord.x;}float searchYUp(vec2 texCoord,const in float end){vec2 e=vec2(1.0,0.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(texCoord.y>end&&e.r>0.8281&&e.g==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=-vec2(0.0,2.0)*texelSize.xy+texCoord;}float offset=-(255.0/127.0)*searchLength(e.gr,0.0)+3.25;return texelSize.y*offset+texCoord.y;}float searchYDown(vec2 texCoord,const in float end){vec2 e=vec2(1.0,0.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;i++){if(!(texCoord.y<end&&e.r>0.8281&&e.g==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=vec2(0.0,2.0)*texelSize.xy+texCoord;}float offset=-(255.0/127.0)*searchLength(e.gr,0.5)+3.25;return-texelSize.y*offset+texCoord.y;}vec2 area(const in vec2 dist,const in float e1,const in float e2,const in float offset){vec2 texCoord=vec2(AREATEX_MAX_DISTANCE)*round(4.0*vec2(e1,e2))+dist;texCoord=AREATEX_PIXEL_SIZE*texCoord+0.5*AREATEX_PIXEL_SIZE;texCoord.y=AREATEX_SUBTEX_SIZE*offset+texCoord.y;return texture2D(areaTexture,texCoord).rg;}void detectHorizontalCornerPattern(inout vec2 weights,const in vec4 texCoord,const in vec2 d){
#if !defined(DISABLE_CORNER_DETECTION)
vec2 leftRight=step(d.xy,d.yx);vec2 rounding=(1.0-CORNER_ROUNDING_NORM)*leftRight;rounding/=leftRight.x+leftRight.y;vec2 factor=vec2(1.0);factor.x-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(0,1)).r;factor.x-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(1,1)).r;factor.y-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(0,-2)).r;factor.y-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(1,-2)).r;weights*=clamp(factor,0.0,1.0);
#endif
}void detectVerticalCornerPattern(inout vec2 weights,const in vec4 texCoord,const in vec2 d){
#if !defined(DISABLE_CORNER_DETECTION)
vec2 leftRight=step(d.xy,d.yx);vec2 rounding=(1.0-CORNER_ROUNDING_NORM)*leftRight;rounding/=leftRight.x+leftRight.y;vec2 factor=vec2(1.0);factor.x-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(1,0)).g;factor.x-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(1,1)).g;factor.y-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(-2,0)).g;factor.y-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(-2,1)).g;weights*=clamp(factor,0.0,1.0);
#endif
}void main(){vec4 weights=vec4(0.0);vec4 subsampleIndices=vec4(0.0);vec2 e=texture2D(inputBuffer,vUv).rg;if(e.g>0.0){
#if !defined(DISABLE_DIAG_DETECTION)
weights.rg=calculateDiagWeights(vUv,e,subsampleIndices);if(weights.r==-weights.g){
#endif
vec2 d;vec3 coords;coords.x=searchXLeft(vOffset[0].xy,vOffset[2].x);coords.y=vOffset[1].y;d.x=coords.x;float e1=texture2D(inputBuffer,coords.xy).r;coords.z=searchXRight(vOffset[0].zw,vOffset[2].y);d.y=coords.z;d=round(resolution.xx*d+-vPixCoord.xx);vec2 sqrtD=sqrt(abs(d));float e2=sampleLevelZeroOffset(inputBuffer,coords.zy,vec2(1,0)).r;weights.rg=area(sqrtD,e1,e2,subsampleIndices.y);coords.y=vUv.y;detectHorizontalCornerPattern(weights.rg,coords.xyzy,d);
#if !defined(DISABLE_DIAG_DETECTION)
}else{e.r=0.0;}
#endif
}if(e.r>0.0){vec2 d;vec3 coords;coords.y=searchYUp(vOffset[1].xy,vOffset[2].z);coords.x=vOffset[0].x;d.x=coords.y;float e1=texture2D(inputBuffer,coords.xy).g;coords.z=searchYDown(vOffset[1].zw,vOffset[2].w);d.y=coords.z;d=round(resolution.yy*d-vPixCoord.yy);vec2 sqrtD=sqrt(abs(d));float e2=sampleLevelZeroOffset(inputBuffer,coords.xz,vec2(0,1)).g;weights.ba=area(sqrtD,e1,e2,subsampleIndices.x);coords.x=vUv.x;detectVerticalCornerPattern(weights.ba,coords.xyxz,d);}gl_FragColor=weights;}`,zw="uniform vec2 texelSize;uniform vec2 resolution;varying vec2 vUv;varying vec4 vOffset[3];varying vec2 vPixCoord;void main(){vUv=position.xy*0.5+0.5;vPixCoord=vUv*resolution;vOffset[0]=vUv.xyxy+texelSize.xyxy*vec4(-0.25,-0.125,1.25,-0.125);vOffset[1]=vUv.xyxy+texelSize.xyxy*vec4(-0.125,-0.25,-0.125,1.25);vOffset[2]=vec4(vOffset[0].xz,vOffset[1].yw)+vec4(-2.0,2.0,-2.0,2.0)*texelSize.xxyy*MAX_SEARCH_STEPS_FLOAT;gl_Position=vec4(position.xy,1.0,1.0);}",Hw=class extends at{constructor(n=new K,e=new K){super({name:"SMAAWeightsMaterial",defines:{MAX_SEARCH_STEPS_INT:"16",MAX_SEARCH_STEPS_FLOAT:"16.0",MAX_SEARCH_STEPS_DIAG_INT:"8",MAX_SEARCH_STEPS_DIAG_FLOAT:"8.0",CORNER_ROUNDING:"25",CORNER_ROUNDING_NORM:"0.25",AREATEX_MAX_DISTANCE:"16.0",AREATEX_MAX_DISTANCE_DIAG:"20.0",AREATEX_PIXEL_SIZE:"(1.0 / vec2(160.0, 560.0))",AREATEX_SUBTEX_SIZE:"(1.0 / 7.0)",SEARCHTEX_SIZE:"vec2(66.0, 33.0)",SEARCHTEX_PACKED_SIZE:"vec2(64.0, 16.0)"},uniforms:{inputBuffer:new q(null),searchTexture:new q(null),areaTexture:new q(null),resolution:new q(e),texelSize:new q(n)},blending:bt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:kw,vertexShader:zw})}set inputBuffer(n){this.uniforms.inputBuffer.value=n}setInputBuffer(n){this.uniforms.inputBuffer.value=n}get searchTexture(){return this.uniforms.searchTexture.value}set searchTexture(n){this.uniforms.searchTexture.value=n}get areaTexture(){return this.uniforms.areaTexture.value}set areaTexture(n){this.uniforms.areaTexture.value=n}setLookupTextures(n,e){this.searchTexture=n,this.areaTexture=e}get orthogonalSearchSteps(){return Number(this.defines.MAX_SEARCH_STEPS_INT)}set orthogonalSearchSteps(n){const e=Math.min(Math.max(n,0),112);this.defines.MAX_SEARCH_STEPS_INT=e.toFixed("0"),this.defines.MAX_SEARCH_STEPS_FLOAT=e.toFixed("1"),this.needsUpdate=!0}setOrthogonalSearchSteps(n){this.orthogonalSearchSteps=n}get diagonalSearchSteps(){return Number(this.defines.MAX_SEARCH_STEPS_DIAG_INT)}set diagonalSearchSteps(n){const e=Math.min(Math.max(n,0),20);this.defines.MAX_SEARCH_STEPS_DIAG_INT=e.toFixed("0"),this.defines.MAX_SEARCH_STEPS_DIAG_FLOAT=e.toFixed("1"),this.needsUpdate=!0}setDiagonalSearchSteps(n){this.diagonalSearchSteps=n}get diagonalDetection(){return this.defines.DISABLE_DIAG_DETECTION===void 0}set diagonalDetection(n){n?delete this.defines.DISABLE_DIAG_DETECTION:this.defines.DISABLE_DIAG_DETECTION="1",this.needsUpdate=!0}isDiagonalDetectionEnabled(){return this.diagonalDetection}setDiagonalDetectionEnabled(n){this.diagonalDetection=n}get cornerRounding(){return Number(this.defines.CORNER_ROUNDING)}set cornerRounding(n){const e=Math.min(Math.max(n,0),100);this.defines.CORNER_ROUNDING=e.toFixed("4"),this.defines.CORNER_ROUNDING_NORM=(e/100).toFixed("4"),this.needsUpdate=!0}setCornerRounding(n){this.cornerRounding=n}get cornerDetection(){return this.defines.DISABLE_CORNER_DETECTION===void 0}set cornerDetection(n){n?delete this.defines.DISABLE_CORNER_DETECTION:this.defines.DISABLE_CORNER_DETECTION="1",this.needsUpdate=!0}isCornerRoundingEnabled(){return this.cornerDetection}setCornerRoundingEnabled(n){this.cornerDetection=n}setSize(n,e){const t=this.uniforms;t.texelSize.value.set(1/n,1/e),t.resolution.value.set(n,e)}},lh="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAQCAYAAACm53kpAAAAeElEQVRYR+2XSwqAMAxEJ168ePEqwRSKhIIiuHjJqiU0gWE+1CQdApcVAMUAuARaMGCX1MIL/Ow13++9lW2s3mW9MWvsnWc/2fvGygwPAN4E8QzAA4CXAB6AHjG4JTHYI1ey3pcx6FHnEfhLDOIBKAmUBK6/ANUDTlROXAHd9EC1AAAAAElFTkSuQmCC",ch="data:image/png;base64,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",Gw="uniform sampler2D weightMap;varying vec2 vOffset0;varying vec2 vOffset1;void movec(const in bvec2 c,inout vec2 variable,const in vec2 value){if(c.x){variable.x=value.x;}if(c.y){variable.y=value.y;}}void movec(const in bvec4 c,inout vec4 variable,const in vec4 value){movec(c.xy,variable.xy,value.xy);movec(c.zw,variable.zw,value.zw);}void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){vec4 a;a.x=texture2D(weightMap,vOffset0).a;a.y=texture2D(weightMap,vOffset1).g;a.wz=texture2D(weightMap,uv).rb;vec4 color=inputColor;if(dot(a,vec4(1.0))>=1e-5){bool h=max(a.x,a.z)>max(a.y,a.w);vec4 blendingOffset=vec4(0.0,a.y,0.0,a.w);vec2 blendingWeight=a.yw;movec(bvec4(h),blendingOffset,vec4(a.x,0.0,a.z,0.0));movec(bvec2(h),blendingWeight,a.xz);blendingWeight/=dot(blendingWeight,vec2(1.0));vec4 blendingCoord=blendingOffset*vec4(texelSize,-texelSize)+uv.xyxy;color=blendingWeight.x*texture2D(inputBuffer,blendingCoord.xy);color+=blendingWeight.y*texture2D(inputBuffer,blendingCoord.zw);}outputColor=color;}",Vw="varying vec2 vOffset0;varying vec2 vOffset1;void mainSupport(const in vec2 uv){vOffset0=uv+texelSize*vec2(1.0,0.0);vOffset1=uv+texelSize*vec2(0.0,1.0);}",Ww=class extends ni{constructor({blendFunction:n=We.SRC,preset:e=Ss.MEDIUM,edgeDetectionMode:t=Cu.COLOR,predicationMode:i=Uw.DISABLED}={}){super("SMAAEffect",Gw,{vertexShader:Vw,blendFunction:n,attributes:on.CONVOLUTION|on.DEPTH,uniforms:new Map([["weightMap",new q(null)]])});let s,r;arguments.length>1&&(s=arguments[0],r=arguments[1],arguments.length>2&&(e=arguments[2]),arguments.length>3&&(t=arguments[3])),this.renderTargetEdges=new ct(1,1,{depthBuffer:!1}),this.renderTargetEdges.texture.name="SMAA.Edges",this.renderTargetWeights=this.renderTargetEdges.clone(),this.renderTargetWeights.texture.name="SMAA.Weights",this.uniforms.get("weightMap").value=this.renderTargetWeights.texture,this.clearPass=new yl(!0,!1,!1),this.clearPass.overrideClearColor=new De(0),this.clearPass.overrideClearAlpha=1,this.edgeDetectionPass=new Qr(new Ow),this.edgeDetectionMaterial.edgeDetectionMode=t,this.edgeDetectionMaterial.predicationMode=i,this.weightsPass=new Qr(new Hw);const a=new du;a.onLoad=()=>{const o=new _t(s);o.name="SMAA.Search",o.magFilter=dt,o.minFilter=dt,o.generateMipmaps=!1,o.needsUpdate=!0,o.flipY=!0,this.weightsMaterial.searchTexture=o;const l=new _t(r);l.name="SMAA.Area",l.magFilter=Mt,l.minFilter=Mt,l.generateMipmaps=!1,l.needsUpdate=!0,l.flipY=!1,this.weightsMaterial.areaTexture=l,this.dispatchEvent({type:"load"})},a.itemStart("search"),a.itemStart("area"),s!==void 0&&r!==void 0?(a.itemEnd("search"),a.itemEnd("area")):typeof Image<"u"&&(s=new Image,r=new Image,s.addEventListener("load",()=>a.itemEnd("search")),r.addEventListener("load",()=>a.itemEnd("area")),s.src=lh,r.src=ch),this.applyPreset(e)}get edgesTexture(){return this.renderTargetEdges.texture}getEdgesTexture(){return this.edgesTexture}get weightsTexture(){return this.renderTargetWeights.texture}getWeightsTexture(){return this.weightsTexture}get edgeDetectionMaterial(){return this.edgeDetectionPass.fullscreenMaterial}get colorEdgesMaterial(){return this.edgeDetectionMaterial}getEdgeDetectionMaterial(){return this.edgeDetectionMaterial}get weightsMaterial(){return this.weightsPass.fullscreenMaterial}getWeightsMaterial(){return this.weightsMaterial}setEdgeDetectionThreshold(n){this.edgeDetectionMaterial.edgeDetectionThreshold=n}setOrthogonalSearchSteps(n){this.weightsMaterial.orthogonalSearchSteps=n}applyPreset(n){const e=this.edgeDetectionMaterial,t=this.weightsMaterial;switch(n){case Ss.LOW:e.edgeDetectionThreshold=.15,t.orthogonalSearchSteps=4,t.diagonalDetection=!1,t.cornerDetection=!1;break;case Ss.MEDIUM:e.edgeDetectionThreshold=.1,t.orthogonalSearchSteps=8,t.diagonalDetection=!1,t.cornerDetection=!1;break;case Ss.HIGH:e.edgeDetectionThreshold=.1,t.orthogonalSearchSteps=16,t.diagonalSearchSteps=8,t.cornerRounding=25,t.diagonalDetection=!0,t.cornerDetection=!0;break;case Ss.ULTRA:e.edgeDetectionThreshold=.05,t.orthogonalSearchSteps=32,t.diagonalSearchSteps=16,t.cornerRounding=25,t.diagonalDetection=!0,t.cornerDetection=!0;break}}setDepthTexture(n,e=ln){this.edgeDetectionMaterial.depthBuffer=n,this.edgeDetectionMaterial.depthPacking=e}update(n,e,t){this.clearPass.render(n,this.renderTargetEdges),this.edgeDetectionPass.render(n,e,this.renderTargetEdges),this.weightsPass.render(n,this.renderTargetEdges,this.renderTargetWeights)}setSize(n,e){this.edgeDetectionMaterial.setSize(n,e),this.weightsMaterial.setSize(n,e),this.renderTargetEdges.setSize(n,e),this.renderTargetWeights.setSize(n,e)}dispose(){const{searchTexture:n,areaTexture:e}=this.weightsMaterial;n!==null&&e!==null&&(n.dispose(),e.dispose()),super.dispose()}static get searchImageDataURL(){return lh}static get areaImageDataURL(){return ch}};function Dr(n,e,t){return n*(e-t)-e}function Pr(n,e,t){return Math.min(Math.max((n+e)/(e-t),0),1)}var Xw=`#include <common>
#include <packing>
uniform vec2 cameraNearFar;
#define cameraNear cameraNearFar.x
#define cameraFar cameraNearFar.y
#ifdef NORMAL_DEPTH
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D normalDepthBuffer;
#else
uniform mediump sampler2D normalDepthBuffer;
#endif
float readDepth(const in vec2 uv){float depth=texture2D(normalDepthBuffer,uv).a;
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#endif
return depth;}
#else
uniform lowp sampler2D normalBuffer;
#if DEPTH_PACKING == 3201
uniform lowp sampler2D depthBuffer;
#elif defined(GL_FRAGMENT_PRECISION_HIGH)
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#endif
return depth;}
#endif
uniform lowp sampler2D noiseTexture;uniform mat4 inverseProjectionMatrix;uniform mat4 projectionMatrix;uniform vec2 texelSize;uniform float intensity;uniform float minRadiusScale;uniform float fade;uniform float bias;uniform vec2 distanceCutoff;uniform vec2 proximityCutoff;varying vec2 vUv;varying vec2 vUv2;float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNear,cameraFar);
#else
return orthographicDepthToViewZ(depth,cameraNear,cameraFar);
#endif
}vec3 getViewPosition(const in vec2 screenPosition,const in float depth,const in float viewZ){vec4 clipPosition=vec4(vec3(screenPosition,depth)*2.0-1.0,1.0);float clipW=projectionMatrix[2][3]*viewZ+projectionMatrix[3][3];clipPosition*=clipW;return(inverseProjectionMatrix*clipPosition).xyz;}float getAmbientOcclusion(const in vec3 p,const in vec3 n,const in float depth,const in vec2 uv){float radiusScale=1.0-smoothstep(0.0,distanceCutoff.y,depth);radiusScale=radiusScale*(1.0-minRadiusScale)+minRadiusScale;float radius=RADIUS*radiusScale;float noise=texture2D(noiseTexture,vUv2).r;float baseAngle=noise*PI2;float rings=SPIRAL_TURNS*PI2;float occlusion=0.0;int taps=0;for(int i=0;i<SAMPLES_INT;++i){float alpha=(float(i)+0.5)*INV_SAMPLES_FLOAT;float angle=alpha*rings+baseAngle;vec2 rotation=vec2(cos(angle),sin(angle));vec2 coords=alpha*radius*rotation*texelSize+uv;if(coords.s<0.0||coords.s>1.0||coords.t<0.0||coords.t>1.0){continue;}float sampleDepth=readDepth(coords);float viewZ=getViewZ(sampleDepth);
#ifdef PERSPECTIVE_CAMERA
float linearSampleDepth=viewZToOrthographicDepth(viewZ,cameraNear,cameraFar);
#else
float linearSampleDepth=sampleDepth;
#endif
float proximity=abs(depth-linearSampleDepth);if(proximity<proximityCutoff.y){float falloff=1.0-smoothstep(proximityCutoff.x,proximityCutoff.y,proximity);vec3 Q=getViewPosition(coords,sampleDepth,viewZ);vec3 v=Q-p;float vv=dot(v,v);float vn=dot(v,n)-bias;float f=max(RADIUS_SQ-vv,0.0)/RADIUS_SQ;occlusion+=(f*f*f*max(vn/(fade+vv),0.0))*falloff;}++taps;}return occlusion/(4.0*max(float(taps),1.0));}void main(){
#ifdef NORMAL_DEPTH
vec4 normalDepth=texture2D(normalDepthBuffer,vUv);
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,normalDepth.a*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);normalDepth.a=a+b/d;
#endif
#else
vec4 normalDepth=vec4(texture2D(normalBuffer,vUv).xyz,readDepth(vUv));
#endif
float ao=0.0;float depth=normalDepth.a;float viewZ=getViewZ(depth);
#ifdef PERSPECTIVE_CAMERA
float linearDepth=viewZToOrthographicDepth(viewZ,cameraNear,cameraFar);
#else
float linearDepth=depth;
#endif
if(linearDepth<distanceCutoff.y){vec3 viewPosition=getViewPosition(vUv,depth,viewZ);vec3 viewNormal=unpackRGBToNormal(normalDepth.rgb);ao+=getAmbientOcclusion(viewPosition,viewNormal,linearDepth,vUv);float d=smoothstep(distanceCutoff.x,distanceCutoff.y,linearDepth);ao=mix(ao,0.0,d);
#ifdef LEGACY_INTENSITY
ao=clamp(1.0-pow(1.0-ao,abs(intensity)),0.0,1.0);
#endif
}gl_FragColor.r=ao;}`,qw="uniform vec2 noiseScale;varying vec2 vUv;varying vec2 vUv2;void main(){vUv=position.xy*0.5+0.5;vUv2=vUv*noiseScale;gl_Position=vec4(position.xy,1.0,1.0);}",Yw=class extends at{constructor(n){super({name:"SSAOMaterial",defines:{SAMPLES_INT:"0",INV_SAMPLES_FLOAT:"0.0",SPIRAL_TURNS:"0.0",RADIUS:"1.0",RADIUS_SQ:"1.0",DISTANCE_SCALING:"1",DEPTH_PACKING:"0"},uniforms:{depthBuffer:new q(null),normalBuffer:new q(null),normalDepthBuffer:new q(null),noiseTexture:new q(null),inverseProjectionMatrix:new q(new Ve),projectionMatrix:new q(new Ve),texelSize:new q(new K),cameraNearFar:new q(new K),distanceCutoff:new q(new K),proximityCutoff:new q(new K),noiseScale:new q(new K),minRadiusScale:new q(.33),intensity:new q(1),fade:new q(.01),bias:new q(0)},blending:bt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Xw,vertexShader:qw}),this.copyCameraSettings(n),this.resolution=new K,this.r=1}get near(){return this.uniforms.cameraNearFar.value.x}get far(){return this.uniforms.cameraNearFar.value.y}set normalDepthBuffer(n){this.uniforms.normalDepthBuffer.value=n,n!==null?this.defines.NORMAL_DEPTH="1":delete this.defines.NORMAL_DEPTH,this.needsUpdate=!0}setNormalDepthBuffer(n){this.normalDepthBuffer=n}set normalBuffer(n){this.uniforms.normalBuffer.value=n}setNormalBuffer(n){this.uniforms.normalBuffer.value=n}set depthBuffer(n){this.uniforms.depthBuffer.value=n}set depthPacking(n){this.defines.DEPTH_PACKING=n.toFixed(0),this.needsUpdate=!0}setDepthBuffer(n,e=ln){this.depthBuffer=n,this.depthPacking=e}set noiseTexture(n){this.uniforms.noiseTexture.value=n}setNoiseTexture(n){this.uniforms.noiseTexture.value=n}get samples(){return Number(this.defines.SAMPLES_INT)}set samples(n){this.defines.SAMPLES_INT=n.toFixed(0),this.defines.INV_SAMPLES_FLOAT=(1/n).toFixed(9),this.needsUpdate=!0}getSamples(){return this.samples}setSamples(n){this.samples=n}get rings(){return Number(this.defines.SPIRAL_TURNS)}set rings(n){this.defines.SPIRAL_TURNS=n.toFixed(1),this.needsUpdate=!0}getRings(){return this.rings}setRings(n){this.rings=n}get intensity(){return this.uniforms.intensity.value}set intensity(n){this.uniforms.intensity.value=n,this.defines.LEGACY_INTENSITY===void 0&&(this.defines.LEGACY_INTENSITY="1",this.needsUpdate=!0)}getIntensity(){return this.uniforms.intensity.value}setIntensity(n){this.uniforms.intensity.value=n}get fade(){return this.uniforms.fade.value}set fade(n){this.uniforms.fade.value=n}getFade(){return this.uniforms.fade.value}setFade(n){this.uniforms.fade.value=n}get bias(){return this.uniforms.bias.value}set bias(n){this.uniforms.bias.value=n}getBias(){return this.uniforms.bias.value}setBias(n){this.uniforms.bias.value=n}get minRadiusScale(){return this.uniforms.minRadiusScale.value}set minRadiusScale(n){this.uniforms.minRadiusScale.value=n}getMinRadiusScale(){return this.uniforms.minRadiusScale.value}setMinRadiusScale(n){this.uniforms.minRadiusScale.value=n}updateRadius(){const n=this.r*this.resolution.height;this.defines.RADIUS=n.toFixed(11),this.defines.RADIUS_SQ=(n*n).toFixed(11),this.needsUpdate=!0}get radius(){return this.r}set radius(n){this.r=Math.min(Math.max(n,1e-6),1),this.updateRadius()}getRadius(){return this.radius}setRadius(n){this.radius=n}get distanceScaling(){return!0}set distanceScaling(n){}isDistanceScalingEnabled(){return this.distanceScaling}setDistanceScalingEnabled(n){this.distanceScaling=n}get distanceThreshold(){return this.uniforms.distanceCutoff.value.x}set distanceThreshold(n){this.uniforms.distanceCutoff.value.set(Math.min(Math.max(n,0),1),Math.min(Math.max(n+this.distanceFalloff,0),1))}get worldDistanceThreshold(){return-Dr(this.distanceThreshold,this.near,this.far)}set worldDistanceThreshold(n){this.distanceThreshold=Pr(-n,this.near,this.far)}get distanceFalloff(){return this.uniforms.distanceCutoff.value.y-this.distanceThreshold}set distanceFalloff(n){this.uniforms.distanceCutoff.value.y=Math.min(Math.max(this.distanceThreshold+n,0),1)}get worldDistanceFalloff(){return-Dr(this.distanceFalloff,this.near,this.far)}set worldDistanceFalloff(n){this.distanceFalloff=Pr(-n,this.near,this.far)}setDistanceCutoff(n,e){this.uniforms.distanceCutoff.value.set(Math.min(Math.max(n,0),1),Math.min(Math.max(n+e,0),1))}get proximityThreshold(){return this.uniforms.proximityCutoff.value.x}set proximityThreshold(n){this.uniforms.proximityCutoff.value.set(Math.min(Math.max(n,0),1),Math.min(Math.max(n+this.proximityFalloff,0),1))}get worldProximityThreshold(){return-Dr(this.proximityThreshold,this.near,this.far)}set worldProximityThreshold(n){this.proximityThreshold=Pr(-n,this.near,this.far)}get proximityFalloff(){return this.uniforms.proximityCutoff.value.y-this.proximityThreshold}set proximityFalloff(n){this.uniforms.proximityCutoff.value.y=Math.min(Math.max(this.proximityThreshold+n,0),1)}get worldProximityFalloff(){return-Dr(this.proximityFalloff,this.near,this.far)}set worldProximityFalloff(n){this.proximityFalloff=Pr(-n,this.near,this.far)}setProximityCutoff(n,e){this.uniforms.proximityCutoff.value.set(Math.min(Math.max(n,0),1),Math.min(Math.max(n+e,0),1))}setTexelSize(n,e){this.uniforms.texelSize.value.set(n,e)}adoptCameraSettings(n){this.copyCameraSettings(n)}copyCameraSettings(n){n&&(this.uniforms.cameraNearFar.value.set(n.near,n.far),this.uniforms.projectionMatrix.value.copy(n.projectionMatrix),this.uniforms.inverseProjectionMatrix.value.copy(n.projectionMatrix).invert(),n instanceof Qt?this.defines.PERSPECTIVE_CAMERA="1":delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}setSize(n,e){const t=this.uniforms,i=t.noiseTexture.value;i!==null&&t.noiseScale.value.set(n/i.image.width,e/i.image.height),t.texelSize.value.set(1/n,1/e),this.resolution.set(n,e),this.updateRadius()}},Qw=`#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
#ifdef DOWNSAMPLE_NORMALS
uniform lowp sampler2D normalBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}int findBestDepth(const in float samples[4]){float c=(samples[0]+samples[1]+samples[2]+samples[3])*0.25;float distances[4];distances[0]=abs(c-samples[0]);distances[1]=abs(c-samples[1]);distances[2]=abs(c-samples[2]);distances[3]=abs(c-samples[3]);float maxDistance=max(max(distances[0],distances[1]),max(distances[2],distances[3]));int remaining[3];int rejected[3];int i,j,k;for(i=0,j=0,k=0;i<4;++i){if(distances[i]<maxDistance){remaining[j++]=i;}else{rejected[k++]=i;}}for(;j<3;++j){remaining[j]=rejected[--k];}vec3 s=vec3(samples[remaining[0]],samples[remaining[1]],samples[remaining[2]]);c=(s.x+s.y+s.z)/3.0;distances[0]=abs(c-s.x);distances[1]=abs(c-s.y);distances[2]=abs(c-s.z);float minDistance=min(distances[0],min(distances[1],distances[2]));for(i=0;i<3;++i){if(distances[i]==minDistance){break;}}return remaining[i];}void main(){float d[4];d[0]=readDepth(vUv0);d[1]=readDepth(vUv1);d[2]=readDepth(vUv2);d[3]=readDepth(vUv3);int index=findBestDepth(d);
#ifdef DOWNSAMPLE_NORMALS
vec3 n[4];n[0]=texture2D(normalBuffer,vUv0).rgb;n[1]=texture2D(normalBuffer,vUv1).rgb;n[2]=texture2D(normalBuffer,vUv2).rgb;n[3]=texture2D(normalBuffer,vUv3).rgb;
#else
vec3 n[4];n[0]=vec3(0.0);n[1]=vec3(0.0);n[2]=vec3(0.0);n[3]=vec3(0.0);
#endif
gl_FragColor=vec4(n[index],d[index]);}`,Kw="uniform vec2 texelSize;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vUv0=uv;vUv1=vec2(uv.x,uv.y+texelSize.y);vUv2=vec2(uv.x+texelSize.x,uv.y);vUv3=uv+texelSize;gl_Position=vec4(position.xy,1.0,1.0);}",jw=class extends at{constructor(){super({name:"DepthDownsamplingMaterial",defines:{DEPTH_PACKING:"0"},uniforms:{depthBuffer:new q(null),normalBuffer:new q(null),texelSize:new q(new K)},blending:bt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Qw,vertexShader:Kw})}set depthBuffer(n){this.uniforms.depthBuffer.value=n}set depthPacking(n){this.defines.DEPTH_PACKING=n.toFixed(0),this.needsUpdate=!0}setDepthBuffer(n,e=ln){this.depthBuffer=n,this.depthPacking=e}set normalBuffer(n){this.uniforms.normalBuffer.value=n,n!==null?this.defines.DOWNSAMPLE_NORMALS="1":delete this.defines.DOWNSAMPLE_NORMALS,this.needsUpdate=!0}setNormalBuffer(n){this.normalBuffer=n}setTexelSize(n,e){this.uniforms.texelSize.value.set(n,e)}setSize(n,e){this.uniforms.texelSize.value.set(1/n,1/e)}},Zw=class extends Dt{constructor({normalBuffer:n=null,resolutionScale:e=.5,width:t=St.AUTO_SIZE,height:i=St.AUTO_SIZE,resolutionX:s=t,resolutionY:r=i}={}){super("DepthDownsamplingPass");const a=new jw;a.normalBuffer=n,this.fullscreenMaterial=a,this.needsDepthTexture=!0,this.needsSwap=!1,this.renderTarget=new ct(1,1,{minFilter:dt,magFilter:dt,depthBuffer:!1,type:Gt}),this.renderTarget.texture.name="DepthDownsamplingPass.Target",this.renderTarget.texture.generateMipmaps=!1;const o=this.resolution=new St(this,s,r,e);o.addEventListener("change",l=>this.setSize(o.baseWidth,o.baseHeight))}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}setDepthTexture(n,e=ln){this.fullscreenMaterial.depthBuffer=n,this.fullscreenMaterial.depthPacking=e}render(n,e,t,i,s){n.setRenderTarget(this.renderToScreen?null:this.renderTarget),n.render(this.scene,this.camera)}setSize(n,e){const t=this.resolution;t.setBaseSize(n,e),this.renderTarget.setSize(t.width,t.height),this.fullscreenMaterial.setSize(n,e)}initialize(n,e,t){const i=n.getContext();if(!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float")))throw new Error("Rendering to float texture is not supported.")}},Jw=`uniform lowp sampler2D aoBuffer;uniform float luminanceInfluence;uniform float intensity;
#if defined(DEPTH_AWARE_UPSAMPLING) && defined(NORMAL_DEPTH)
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D normalDepthBuffer;
#else
uniform mediump sampler2D normalDepthBuffer;
#endif
#endif
#ifdef COLORIZE
uniform vec3 color;
#endif
void mainImage(const in vec4 inputColor,const in vec2 uv,const in float depth,out vec4 outputColor){float aoLinear=texture2D(aoBuffer,uv).r;
#if defined(DEPTH_AWARE_UPSAMPLING) && defined(NORMAL_DEPTH) && __VERSION__ == 300
vec4 normalDepth[4];normalDepth[0]=textureOffset(normalDepthBuffer,uv,ivec2(0,0));normalDepth[1]=textureOffset(normalDepthBuffer,uv,ivec2(0,1));normalDepth[2]=textureOffset(normalDepthBuffer,uv,ivec2(1,0));normalDepth[3]=textureOffset(normalDepthBuffer,uv,ivec2(1,1));float dot01=dot(normalDepth[0].rgb,normalDepth[1].rgb);float dot02=dot(normalDepth[0].rgb,normalDepth[2].rgb);float dot03=dot(normalDepth[0].rgb,normalDepth[3].rgb);float minDot=min(dot01,min(dot02,dot03));float s=step(THRESHOLD,minDot);float smallestDistance=1.0;int index;for(int i=0;i<4;++i){float distance=abs(depth-normalDepth[i].a);if(distance<smallestDistance){smallestDistance=distance;index=i;}}ivec2 offsets[4];offsets[0]=ivec2(0,0);offsets[1]=ivec2(0,1);offsets[2]=ivec2(1,0);offsets[3]=ivec2(1,1);ivec2 coord=ivec2(uv*vec2(textureSize(aoBuffer,0)))+offsets[index];float aoNearest=texelFetch(aoBuffer,coord,0).r;float ao=mix(aoNearest,aoLinear,s);
#else
float ao=aoLinear;
#endif
float l=luminance(inputColor.rgb);ao=mix(ao,0.0,l*luminanceInfluence);ao=clamp(ao*intensity,0.0,1.0);
#ifdef COLORIZE
outputColor=vec4(1.0-ao*(1.0-color),inputColor.a);
#else
outputColor=vec4(vec3(1.0-ao),inputColor.a);
#endif
}`,hh=64,$w=class extends ni{constructor(n,e,{blendFunction:t=We.MULTIPLY,samples:i=9,rings:s=7,normalDepthBuffer:r=null,depthAwareUpsampling:a=!0,worldDistanceThreshold:o,worldDistanceFalloff:l,worldProximityThreshold:c,worldProximityFalloff:h,distanceThreshold:u=.97,distanceFalloff:d=.03,rangeThreshold:f=5e-4,rangeFalloff:g=.001,minRadiusScale:v=.1,luminanceInfluence:m=.7,radius:p=.1825,intensity:A=1,bias:y=.025,fade:x=.01,color:T=null,resolutionScale:b=1,width:R=St.AUTO_SIZE,height:P=St.AUTO_SIZE,resolutionX:S=R,resolutionY:w=P}={}){super("SSAOEffect",Jw,{blendFunction:t,attributes:on.DEPTH,defines:new Map([["THRESHOLD","0.997"]]),uniforms:new Map([["aoBuffer",new q(null)],["normalDepthBuffer",new q(r)],["luminanceInfluence",new q(m)],["color",new q(null)],["intensity",new q(A)],["scale",new q(0)]])}),this.renderTarget=new ct(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="AO.Target",this.uniforms.get("aoBuffer").value=this.renderTarget.texture;const C=this.resolution=new St(this,S,w,b);C.addEventListener("change",G=>this.setSize(C.baseWidth,C.baseHeight)),this.camera=n,this.depthDownsamplingPass=new Zw({normalBuffer:e,resolutionScale:b}),this.depthDownsamplingPass.enabled=r===null,this.ssaoPass=new Qr(new Yw(n));const L=new Dw(hh,hh,It);L.wrapS=L.wrapT=Mi;const U=this.ssaoMaterial;U.normalBuffer=e,U.noiseTexture=L,U.minRadiusScale=v,U.samples=i,U.radius=p,U.rings=s,U.fade=x,U.bias=y,U.distanceThreshold=u,U.distanceFalloff=d,U.proximityThreshold=f,U.proximityFalloff=g,o!==void 0&&(U.worldDistanceThreshold=o),l!==void 0&&(U.worldDistanceFalloff=l),c!==void 0&&(U.worldProximityThreshold=c),h!==void 0&&(U.worldProximityFalloff=h),r!==null&&(this.ssaoMaterial.normalDepthBuffer=r,this.defines.set("NORMAL_DEPTH","1")),this.depthAwareUpsampling=a,this.color=T}set mainCamera(n){this.camera=n,this.ssaoMaterial.copyCameraSettings(n)}get normalBuffer(){return this.ssaoMaterial.normalBuffer}set normalBuffer(n){this.ssaoMaterial.normalBuffer=n,this.depthDownsamplingPass.fullscreenMaterial.normalBuffer=n}getResolution(){return this.resolution}get ssaoMaterial(){return this.ssaoPass.fullscreenMaterial}getSSAOMaterial(){return this.ssaoMaterial}get samples(){return this.ssaoMaterial.samples}set samples(n){this.ssaoMaterial.samples=n}get rings(){return this.ssaoMaterial.rings}set rings(n){this.ssaoMaterial.rings=n}get radius(){return this.ssaoMaterial.radius}set radius(n){this.ssaoMaterial.radius=n}get depthAwareUpsampling(){return this.defines.has("DEPTH_AWARE_UPSAMPLING")}set depthAwareUpsampling(n){this.depthAwareUpsampling!==n&&(n?this.defines.set("DEPTH_AWARE_UPSAMPLING","1"):this.defines.delete("DEPTH_AWARE_UPSAMPLING"),this.setChanged())}isDepthAwareUpsamplingEnabled(){return this.depthAwareUpsampling}setDepthAwareUpsamplingEnabled(n){this.depthAwareUpsampling=n}get distanceScaling(){return!0}set distanceScaling(n){}get color(){return this.uniforms.get("color").value}set color(n){const e=this.uniforms,t=this.defines;n!==null?t.has("COLORIZE")?e.get("color").value.set(n):(t.set("COLORIZE","1"),e.get("color").value=new De(n),this.setChanged()):t.has("COLORIZE")&&(t.delete("COLORIZE"),e.get("color").value=null,this.setChanged())}get luminanceInfluence(){return this.uniforms.get("luminanceInfluence").value}set luminanceInfluence(n){this.uniforms.get("luminanceInfluence").value=n}get intensity(){return this.uniforms.get("intensity").value}set intensity(n){this.uniforms.get("intensity").value=n}getColor(){return this.color}setColor(n){this.color=n}setDistanceCutoff(n,e){this.ssaoMaterial.distanceThreshold=n,this.ssaoMaterial.distanceFalloff=e}setProximityCutoff(n,e){this.ssaoMaterial.proximityThreshold=n,this.ssaoMaterial.proximityFalloff=e}setDepthTexture(n,e=ln){this.depthDownsamplingPass.setDepthTexture(n,e),this.ssaoMaterial.depthBuffer=n,this.ssaoMaterial.depthPacking=e}update(n,e,t){const i=this.renderTarget;this.depthDownsamplingPass.enabled&&this.depthDownsamplingPass.render(n),this.ssaoPass.render(n,null,i)}setSize(n,e){const t=this.resolution;t.setBaseSize(n,e);const i=t.width,s=t.height;this.ssaoMaterial.copyCameraSettings(this.camera),this.ssaoMaterial.setSize(i,s),this.renderTarget.setSize(i,s),this.depthDownsamplingPass.resolution.scale=t.scale,this.depthDownsamplingPass.setSize(n,e)}initialize(n,e,t){try{let i=this.uniforms.get("normalDepthBuffer").value;i===null&&(this.depthDownsamplingPass.initialize(n,e,t),i=this.depthDownsamplingPass.texture,this.uniforms.get("normalDepthBuffer").value=i,this.ssaoMaterial.normalDepthBuffer=i,this.defines.set("NORMAL_DEPTH","1"))}catch{this.depthDownsamplingPass.enabled=!1}}},ey=`#include <packing>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
uniform lowp sampler2D luminanceBuffer0;uniform lowp sampler2D luminanceBuffer1;uniform float minLuminance;uniform float deltaTime;uniform float tau;varying vec2 vUv;void main(){float l0=unpackRGBAToFloat(texture2D(luminanceBuffer0,vUv));
#if __VERSION__ < 300
float l1=texture2DLodEXT(luminanceBuffer1,vUv,MIP_LEVEL_1X1).r;
#else
float l1=textureLod(luminanceBuffer1,vUv,MIP_LEVEL_1X1).r;
#endif
l0=max(minLuminance,l0);l1=max(minLuminance,l1);float adaptedLum=l0+(l1-l0)*(1.0-exp(-deltaTime*tau));gl_FragColor=(adaptedLum==1.0)?vec4(1.0):packFloatToRGBA(adaptedLum);}`,ty=class extends at{constructor(){super({name:"AdaptiveLuminanceMaterial",defines:{MIP_LEVEL_1X1:"0.0"},uniforms:{luminanceBuffer0:new q(null),luminanceBuffer1:new q(null),minLuminance:new q(.01),deltaTime:new q(0),tau:new q(1)},extensions:{shaderTextureLOD:!0},blending:bt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:ey,vertexShader:ea})}set luminanceBuffer0(n){this.uniforms.luminanceBuffer0.value=n}setLuminanceBuffer0(n){this.uniforms.luminanceBuffer0.value=n}set luminanceBuffer1(n){this.uniforms.luminanceBuffer1.value=n}setLuminanceBuffer1(n){this.uniforms.luminanceBuffer1.value=n}set mipLevel1x1(n){this.defines.MIP_LEVEL_1X1=n.toFixed(1),this.needsUpdate=!0}setMipLevel1x1(n){this.mipLevel1x1=n}set deltaTime(n){this.uniforms.deltaTime.value=n}setDeltaTime(n){this.uniforms.deltaTime.value=n}get minLuminance(){return this.uniforms.minLuminance.value}set minLuminance(n){this.uniforms.minLuminance.value=n}getMinLuminance(){return this.uniforms.minLuminance.value}setMinLuminance(n){this.uniforms.minLuminance.value=n}get adaptationRate(){return this.uniforms.tau.value}set adaptationRate(n){this.uniforms.tau.value=n}getAdaptationRate(){return this.uniforms.tau.value}setAdaptationRate(n){this.uniforms.tau.value=n}},ny=class extends Dt{constructor(n,{minLuminance:e=.01,adaptationRate:t=1}={}){super("AdaptiveLuminancePass"),this.fullscreenMaterial=new ty,this.needsSwap=!1,this.renderTargetPrevious=new ct(1,1,{minFilter:dt,magFilter:dt,depthBuffer:!1}),this.renderTargetPrevious.texture.name="Luminance.Previous";const i=this.fullscreenMaterial;i.luminanceBuffer0=this.renderTargetPrevious.texture,i.luminanceBuffer1=n,i.minLuminance=e,i.adaptationRate=t,this.renderTargetAdapted=this.renderTargetPrevious.clone(),this.renderTargetAdapted.texture.name="Luminance.Adapted",this.copyPass=new wl(this.renderTargetPrevious,!1)}get texture(){return this.renderTargetAdapted.texture}getTexture(){return this.renderTargetAdapted.texture}set mipLevel1x1(n){this.fullscreenMaterial.mipLevel1x1=n}get adaptationRate(){return this.fullscreenMaterial.adaptationRate}set adaptationRate(n){this.fullscreenMaterial.adaptationRate=n}render(n,e,t,i,s){this.fullscreenMaterial.deltaTime=i,n.setRenderTarget(this.renderToScreen?null:this.renderTargetAdapted),n.render(this.scene,this.camera),this.copyPass.render(n,this.renderTargetAdapted)}},iy=`#include <tonemapping_pars_fragment>
uniform float whitePoint;
#if TONE_MAPPING_MODE == 2 || TONE_MAPPING_MODE == 3
uniform float middleGrey;
#if TONE_MAPPING_MODE == 3
uniform lowp sampler2D luminanceBuffer;
#else
uniform float averageLuminance;
#endif
vec3 Reinhard2ToneMapping(vec3 color){color*=toneMappingExposure;float l=luminance(color);
#if TONE_MAPPING_MODE == 3
float lumAvg=unpackRGBAToFloat(texture2D(luminanceBuffer,vec2(0.5)));
#else
float lumAvg=averageLuminance;
#endif
float lumScaled=(l*middleGrey)/max(lumAvg,1e-6);float lumCompressed=lumScaled*(1.0+lumScaled/(whitePoint*whitePoint));lumCompressed/=(1.0+lumScaled);return clamp(lumCompressed*color,0.0,1.0);}
#elif TONE_MAPPING_MODE == 4
#define A 0.15
#define B 0.50
#define C 0.10
#define D 0.20
#define E 0.02
#define F 0.30
vec3 Uncharted2Helper(const in vec3 x){return((x*(A*x+C*B)+D*E)/(x*(A*x+B)+D*F))-E/F;}vec3 Uncharted2ToneMapping(vec3 color){color*=toneMappingExposure;return clamp(Uncharted2Helper(color)/Uncharted2Helper(vec3(whitePoint)),0.0,1.0);}
#endif
void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){
#if TONE_MAPPING_MODE == 2 || TONE_MAPPING_MODE == 3
outputColor=vec4(Reinhard2ToneMapping(inputColor.rgb),inputColor.a);
#elif TONE_MAPPING_MODE == 4
outputColor=vec4(Uncharted2ToneMapping(inputColor.rgb),inputColor.a);
#else
outputColor=vec4(toneMapping(inputColor.rgb),inputColor.a);
#endif
}`,sy=class extends ni{constructor({blendFunction:n=We.SRC,adaptive:e=!1,mode:t=e?Yt.REINHARD2_ADAPTIVE:Yt.AGX,resolution:i=256,maxLuminance:s=4,whitePoint:r=s,middleGrey:a=.6,minLuminance:o=.01,averageLuminance:l=1,adaptationRate:c=1}={}){super("ToneMappingEffect",iy,{blendFunction:n,uniforms:new Map([["luminanceBuffer",new q(null)],["maxLuminance",new q(s)],["whitePoint",new q(r)],["middleGrey",new q(a)],["averageLuminance",new q(l)]])}),this.renderTargetLuminance=new ct(1,1,{minFilter:Ln,depthBuffer:!1}),this.renderTargetLuminance.texture.generateMipmaps=!0,this.renderTargetLuminance.texture.name="Luminance",this.luminancePass=new Tu({renderTarget:this.renderTargetLuminance}),this.adaptiveLuminancePass=new ny(this.luminancePass.texture,{minLuminance:o,adaptationRate:c}),this.uniforms.get("luminanceBuffer").value=this.adaptiveLuminancePass.texture,this.resolution=i,this.mode=t}get mode(){return Number(this.defines.get("TONE_MAPPING_MODE"))}set mode(n){if(this.mode===n)return;const t=Di.replace(/\D+/g,"")>=168?"CineonToneMapping(texel)":"OptimizedCineonToneMapping(texel)";switch(this.defines.clear(),this.defines.set("TONE_MAPPING_MODE",n.toFixed(0)),n){case Yt.LINEAR:this.defines.set("toneMapping(texel)","LinearToneMapping(texel)");break;case Yt.REINHARD:this.defines.set("toneMapping(texel)","ReinhardToneMapping(texel)");break;case Yt.CINEON:case Yt.OPTIMIZED_CINEON:this.defines.set("toneMapping(texel)",t);break;case Yt.ACES_FILMIC:this.defines.set("toneMapping(texel)","ACESFilmicToneMapping(texel)");break;case Yt.AGX:this.defines.set("toneMapping(texel)","AgXToneMapping(texel)");break;case Yt.NEUTRAL:this.defines.set("toneMapping(texel)","NeutralToneMapping(texel)");break;default:this.defines.set("toneMapping(texel)","texel");break}this.adaptiveLuminancePass.enabled=n===Yt.REINHARD2_ADAPTIVE,this.setChanged()}getMode(){return this.mode}setMode(n){this.mode=n}get whitePoint(){return this.uniforms.get("whitePoint").value}set whitePoint(n){this.uniforms.get("whitePoint").value=n}get middleGrey(){return this.uniforms.get("middleGrey").value}set middleGrey(n){this.uniforms.get("middleGrey").value=n}get averageLuminance(){return this.uniforms.get("averageLuminance").value}set averageLuminance(n){this.uniforms.get("averageLuminance").value=n}get adaptiveLuminanceMaterial(){return this.adaptiveLuminancePass.fullscreenMaterial}getAdaptiveLuminanceMaterial(){return this.adaptiveLuminanceMaterial}get resolution(){return this.luminancePass.resolution.width}set resolution(n){const e=Math.max(0,Math.ceil(Math.log2(n))),t=Math.pow(2,e);this.luminancePass.resolution.setPreferredSize(t,t),this.adaptiveLuminanceMaterial.mipLevel1x1=e}getResolution(){return this.resolution}setResolution(n){this.resolution=n}get adaptive(){return this.mode===Yt.REINHARD2_ADAPTIVE}set adaptive(n){this.mode=n?Yt.REINHARD2_ADAPTIVE:Yt.REINHARD2}get adaptationRate(){return this.adaptiveLuminanceMaterial.adaptationRate}set adaptationRate(n){this.adaptiveLuminanceMaterial.adaptationRate=n}get distinction(){return console.warn(this.name,"distinction was removed."),1}set distinction(n){console.warn(this.name,"distinction was removed.")}update(n,e,t){this.adaptiveLuminancePass.enabled&&(this.luminancePass.render(n,e),this.adaptiveLuminancePass.render(n,null,null,t))}initialize(n,e,t){this.adaptiveLuminancePass.initialize(n,e,t)}},ry=`uniform float offset;uniform float darkness;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){const vec2 center=vec2(0.5);vec3 color=inputColor.rgb;
#if VIGNETTE_TECHNIQUE == 0
float d=distance(uv,center);color*=smoothstep(0.8,offset*0.799,d*(darkness+offset));
#else
vec2 coord=(uv-center)*vec2(offset);color=mix(color,vec3(1.0-darkness),dot(coord,coord));
#endif
outputColor=vec4(color,inputColor.a);}`,ay=class extends ni{constructor({blendFunction:n,eskil:e=!1,technique:t=e?bs.ESKIL:bs.DEFAULT,offset:i=.5,darkness:s=.5}={}){super("VignetteEffect",ry,{blendFunction:n,defines:new Map([["VIGNETTE_TECHNIQUE",t.toFixed(0)]]),uniforms:new Map([["offset",new q(i)],["darkness",new q(s)]])})}get technique(){return Number(this.defines.get("VIGNETTE_TECHNIQUE"))}set technique(n){this.technique!==n&&(this.defines.set("VIGNETTE_TECHNIQUE",n.toFixed(0)),this.setChanged())}get eskil(){return this.technique===bs.ESKIL}set eskil(n){this.technique=n?bs.ESKIL:bs.DEFAULT}getTechnique(){return this.technique}setTechnique(n){this.technique=n}get offset(){return this.uniforms.get("offset").value}set offset(n){this.uniforms.get("offset").value=n}getOffset(){return this.offset}setOffset(n){this.offset=n}get darkness(){return this.uniforms.get("darkness").value}set darkness(n){this.uniforms.get("darkness").value=n}getDarkness(){return this.darkness}setDarkness(n){this.darkness=n}},oy=`#include <common>
#include <packing>
#include <dithering_pars_fragment>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if DEPTH_PACKING == 3201
uniform lowp sampler2D depthBuffer;
#elif defined(GL_FRAGMENT_PRECISION_HIGH)
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;vec4 sRGBToLinear(const in vec4 value){return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);}float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#elif defined(USE_REVERSED_DEPTH_BUFFER)
depth=1.0-depth;
#endif
return depth;}float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNear,cameraFar);
#else
return orthographicDepthToViewZ(depth,cameraNear,cameraFar);
#endif
}vec3 RGBToHCV(const in vec3 RGB){vec4 P=mix(vec4(RGB.bg,-1.0,2.0/3.0),vec4(RGB.gb,0.0,-1.0/3.0),step(RGB.b,RGB.g));vec4 Q=mix(vec4(P.xyw,RGB.r),vec4(RGB.r,P.yzx),step(P.x,RGB.r));float C=Q.x-min(Q.w,Q.y);float H=abs((Q.w-Q.y)/(6.0*C+EPSILON)+Q.z);return vec3(H,C,Q.x);}vec3 RGBToHSL(const in vec3 RGB){vec3 HCV=RGBToHCV(RGB);float L=HCV.z-HCV.y*0.5;float S=HCV.y/(1.0-abs(L*2.0-1.0)+EPSILON);return vec3(HCV.x,S,L);}vec3 HueToRGB(const in float H){float R=abs(H*6.0-3.0)-1.0;float G=2.0-abs(H*6.0-2.0);float B=2.0-abs(H*6.0-4.0);return clamp(vec3(R,G,B),0.0,1.0);}vec3 HSLToRGB(const in vec3 HSL){vec3 RGB=HueToRGB(HSL.x);float C=(1.0-abs(2.0*HSL.z-1.0))*HSL.y;return(RGB-0.5)*C+HSL.z;}FRAGMENT_HEAD void main(){FRAGMENT_MAIN_UV vec4 color0=texture2D(inputBuffer,UV);vec4 color1=vec4(0.0);FRAGMENT_MAIN_IMAGE color0.a=clamp(color0.a,0.0,1.0);gl_FragColor=color0;
#ifdef ENCODE_OUTPUT
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
}`,ly="uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}",cy=class extends at{constructor(n,e,t,i,s=!1){super({name:"EffectMaterial",defines:{THREE_REVISION:Di.replace(/\D+/g,""),DEPTH_PACKING:"0",ENCODE_OUTPUT:"1"},uniforms:{inputBuffer:new q(null),depthBuffer:new q(null),resolution:new q(new K),texelSize:new q(new K),cameraNear:new q(.3),cameraFar:new q(1e3),aspect:new q(1),time:new q(0)},blending:bt,toneMapped:!1,depthWrite:!1,depthTest:!1,dithering:s}),n&&this.setShaderParts(n),e&&this.setDefines(e),t&&this.setUniforms(t),this.copyCameraSettings(i)}set inputBuffer(n){this.uniforms.inputBuffer.value=n}setInputBuffer(n){this.uniforms.inputBuffer.value=n}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(n){this.uniforms.depthBuffer.value=n}get depthPacking(){return Number(this.defines.DEPTH_PACKING)}set depthPacking(n){this.defines.DEPTH_PACKING=n.toFixed(0),this.needsUpdate=!0}setDepthBuffer(n,e=ln){this.depthBuffer=n,this.depthPacking=e}setShaderData(n){this.setShaderParts(n.shaderParts),this.setDefines(n.defines),this.setUniforms(n.uniforms),this.setExtensions(n.extensions)}setShaderParts(n){return this.fragmentShader=oy.replace(it.FRAGMENT_HEAD,n.get(it.FRAGMENT_HEAD)||"").replace(it.FRAGMENT_MAIN_UV,n.get(it.FRAGMENT_MAIN_UV)||"").replace(it.FRAGMENT_MAIN_IMAGE,n.get(it.FRAGMENT_MAIN_IMAGE)||""),this.vertexShader=ly.replace(it.VERTEX_HEAD,n.get(it.VERTEX_HEAD)||"").replace(it.VERTEX_MAIN_SUPPORT,n.get(it.VERTEX_MAIN_SUPPORT)||""),this.needsUpdate=!0,this}setDefines(n){for(const e of n.entries())this.defines[e[0]]=e[1];return this.needsUpdate=!0,this}setUniforms(n){for(const e of n.entries())this.uniforms[e[0]]=e[1];return this}setExtensions(n){this.extensions={};for(const e of n)this.extensions[e]=!0;return this}get encodeOutput(){return this.defines.ENCODE_OUTPUT!==void 0}set encodeOutput(n){this.encodeOutput!==n&&(n?this.defines.ENCODE_OUTPUT="1":delete this.defines.ENCODE_OUTPUT,this.needsUpdate=!0)}isOutputEncodingEnabled(n){return this.encodeOutput}setOutputEncodingEnabled(n){this.encodeOutput=n}get time(){return this.uniforms.time.value}set time(n){this.uniforms.time.value=n}setDeltaTime(n){this.uniforms.time.value+=n}adoptCameraSettings(n){this.copyCameraSettings(n)}copyCameraSettings(n){n&&(this.uniforms.cameraNear.value=n.near,this.uniforms.cameraFar.value=n.far,n instanceof Qt?this.defines.PERSPECTIVE_CAMERA="1":delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}setSize(n,e){const t=this.uniforms;t.resolution.value.set(n,e),t.texelSize.value.set(1/n,1/e),t.aspect.value=n/e}static get Section(){return it}};function uh(n,e,t){for(const i of e){const s="$1"+n+i.charAt(0).toUpperCase()+i.slice(1),r=new RegExp("([^\\.])(\\b"+i+"\\b)","g");for(const a of t.entries())a[1]!==null&&t.set(a[0],a[1].replace(r,s))}}function hy(n,e,t){let i=e.getFragmentShader(),s=e.getVertexShader();const r=i!==void 0&&/mainImage/.test(i),a=i!==void 0&&/mainUv/.test(i);if(t.attributes|=e.getAttributes(),i===void 0)throw new Error(`Missing fragment shader (${e.name})`);if(a&&(t.attributes&on.CONVOLUTION)!==0)throw new Error(`Effects that transform UVs are incompatible with convolution effects (${e.name})`);if(!r&&!a)throw new Error(`Could not find mainImage or mainUv function (${e.name})`);{const o=/\w+\s+(\w+)\([\w\s,]*\)\s*{/g,l=t.shaderParts;let c=l.get(it.FRAGMENT_HEAD)||"",h=l.get(it.FRAGMENT_MAIN_UV)||"",u=l.get(it.FRAGMENT_MAIN_IMAGE)||"",d=l.get(it.VERTEX_HEAD)||"",f=l.get(it.VERTEX_MAIN_SUPPORT)||"";const g=new Set,v=new Set;if(a&&(h+=`	${n}MainUv(UV);
`,t.uvTransformation=!0),s!==null&&/mainSupport/.test(s)){const A=/mainSupport *\([\w\s]*?uv\s*?\)/.test(s);f+=`	${n}MainSupport(`,f+=A?`vUv);
`:`);
`;for(const y of s.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g))for(const x of y[1].split(/\s*,\s*/))t.varyings.add(x),g.add(x),v.add(x);for(const y of s.matchAll(o))v.add(y[1])}for(const A of i.matchAll(o))v.add(A[1]);for(const A of e.defines.keys())v.add(A.replace(/\([\w\s,]*\)/g,""));for(const A of e.uniforms.keys())v.add(A);v.delete("while"),v.delete("for"),v.delete("if"),e.uniforms.forEach((A,y)=>t.uniforms.set(n+y.charAt(0).toUpperCase()+y.slice(1),A)),e.defines.forEach((A,y)=>t.defines.set(n+y.charAt(0).toUpperCase()+y.slice(1),A));const m=new Map([["fragment",i],["vertex",s]]);uh(n,v,t.defines),uh(n,v,m),i=m.get("fragment"),s=m.get("vertex");const p=e.blendMode;if(t.blendModes.set(p.blendFunction,p),r){e.inputColorSpace!==null&&e.inputColorSpace!==t.colorSpace&&(u+=e.inputColorSpace===et?`color0 = sRGBTransferOETF(color0);
	`:`color0 = sRGBToLinear(color0);
	`),e.outputColorSpace!==yn?t.colorSpace=e.outputColorSpace:e.inputColorSpace!==null&&(t.colorSpace=e.inputColorSpace);const A=/MainImage *\([\w\s,]*?depth[\w\s,]*?\)/;u+=`${n}MainImage(color0, UV, `,(t.attributes&on.DEPTH)!==0&&A.test(i)&&(u+="depth, ",t.readDepth=!0),u+=`color1);
	`;const y=n+"BlendOpacity";t.uniforms.set(y,p.opacity),u+=`color0 = blend${p.blendFunction}(color0, color1, ${y});

	`,c+=`uniform float ${y};

`}if(c+=i+`
`,s!==null&&(d+=s+`
`),l.set(it.FRAGMENT_HEAD,c),l.set(it.FRAGMENT_MAIN_UV,h),l.set(it.FRAGMENT_MAIN_IMAGE,u),l.set(it.VERTEX_HEAD,d),l.set(it.VERTEX_MAIN_SUPPORT,f),e.extensions!==null)for(const A of e.extensions)t.extensions.add(A)}}var Ya=class extends Dt{constructor(n,...e){super("EffectPass"),this.fullscreenMaterial=new cy(null,null,null,n),this.listener=t=>this.handleEvent(t),this.effects=[],this.setEffects(e),this.skipRendering=!1,this.minTime=1,this.maxTime=Number.POSITIVE_INFINITY,this.timeScale=1}set mainScene(n){for(const e of this.effects)e.mainScene=n}set mainCamera(n){this.fullscreenMaterial.copyCameraSettings(n);for(const e of this.effects)e.mainCamera=n}get encodeOutput(){return this.fullscreenMaterial.encodeOutput}set encodeOutput(n){this.fullscreenMaterial.encodeOutput=n}get dithering(){return this.fullscreenMaterial.dithering}set dithering(n){const e=this.fullscreenMaterial;e.dithering=n,e.needsUpdate=!0}setEffects(n){for(const e of this.effects)e.removeEventListener("change",this.listener);this.effects=n.sort((e,t)=>t.attributes-e.attributes);for(const e of this.effects)e.addEventListener("change",this.listener)}updateMaterial(){const n=new Lx;let e=0;for(const a of this.effects)if(a.blendMode.blendFunction===We.DST)n.attributes|=a.getAttributes()&on.DEPTH;else{if((n.attributes&a.getAttributes()&on.CONVOLUTION)!==0)throw new Error(`Convolution effects cannot be merged (${a.name})`);hy("e"+e++,a,n)}let t=n.shaderParts.get(it.FRAGMENT_HEAD),i=n.shaderParts.get(it.FRAGMENT_MAIN_IMAGE),s=n.shaderParts.get(it.FRAGMENT_MAIN_UV);const r=/\bblend\b/g;for(const a of n.blendModes.values())t+=a.getShaderCode().replace(r,`blend${a.blendFunction}`)+`
`;(n.attributes&on.DEPTH)!==0?(n.readDepth&&(i=`float depth = readDepth(UV);

	`+i),this.needsDepthTexture=this.getDepthTexture()===null):this.needsDepthTexture=!1,n.colorSpace===et&&(i+=`color0 = sRGBToLinear(color0);
	`),n.uvTransformation?(s=`vec2 transformedUv = vUv;
`+s,n.defines.set("UV","transformedUv")):n.defines.set("UV","vUv"),n.shaderParts.set(it.FRAGMENT_HEAD,t),n.shaderParts.set(it.FRAGMENT_MAIN_IMAGE,i),n.shaderParts.set(it.FRAGMENT_MAIN_UV,s);for(const[a,o]of n.shaderParts)o!==null&&n.shaderParts.set(a,o.trim().replace(/^#/,`
#`));this.skipRendering=e===0,this.needsSwap=!this.skipRendering,this.fullscreenMaterial.setShaderData(n)}recompile(){this.updateMaterial()}getDepthTexture(){return this.fullscreenMaterial.depthBuffer}setDepthTexture(n,e=ln){this.fullscreenMaterial.depthBuffer=n,this.fullscreenMaterial.depthPacking=e;for(const t of this.effects)t.setDepthTexture(n,e)}render(n,e,t,i,s){for(const r of this.effects)r.update(n,e,i);if(!this.skipRendering||this.renderToScreen){const r=this.fullscreenMaterial;r.inputBuffer=e.texture,r.time+=i*this.timeScale,n.setRenderTarget(this.renderToScreen?null:t),n.render(this.scene,this.camera)}}setSize(n,e){this.fullscreenMaterial.setSize(n,e);for(const t of this.effects)t.setSize(n,e)}initialize(n,e,t){this.renderer=n;for(const i of this.effects)i.initialize(n,e,t);this.updateMaterial(),t!==void 0&&t!==wt&&(this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}dispose(){super.dispose();for(const n of this.effects)n.removeEventListener("change",this.listener),n.dispose()}handleEvent(n){switch(n.type){case"change":this.recompile();break}}},uy=class extends Dt{constructor(n,e,{renderTarget:t,resolutionScale:i=1,width:s=St.AUTO_SIZE,height:r=St.AUTO_SIZE,resolutionX:a=s,resolutionY:o=r}={}){super("NormalPass"),this.needsSwap=!1,this.renderPass=new Al(n,e,new tp);const l=this.renderPass;l.ignoreBackground=!0,l.skipShadowMapUpdate=!0;const c=l.getClearPass();c.overrideClearColor=new De(7829503),c.overrideClearAlpha=1,this.renderTarget=t,this.renderTarget===void 0&&(this.renderTarget=new ct(1,1,{minFilter:dt,magFilter:dt}),this.renderTarget.texture.name="NormalPass.Target");const h=this.resolution=new St(this,a,o,i);h.addEventListener("change",u=>this.setSize(h.baseWidth,h.baseHeight))}set mainScene(n){this.renderPass.mainScene=n}set mainCamera(n){this.renderPass.mainCamera=n}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}getResolutionScale(){return this.resolution.scale}setResolutionScale(n){this.resolution.scale=n}render(n,e,t,i,s){const r=this.renderToScreen?null:this.renderTarget;this.renderPass.render(n,r,r)}setSize(n,e){const t=this.resolution;t.setBaseSize(n,e),this.renderTarget.setSize(t.width,t.height)}};const fh=24,fy=`
  uniform float uOn;
  uniform float uFrame;
  uniform vec4 uScratch; // two long scratches: x of each (0..1, outside it for none), and their strengths

  // Hoskins' hash: no sin, steady at large coordinates
  float fhash(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float fhash1(float n) { return fhash(vec2(n, n * 0.37 + 5.0)); }

  void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
    if (uOn < 0.5) { outputColor = inputColor; return; }
    vec2 px = uv * resolution;
    // a panchromatic stock behind a pale yellow filter: reds and greens carry the picture, the sky goes a shade darker
    float l = dot(max(inputColor.rgb, 0.0), vec3(0.36, 0.54, 0.10));
    // to a perceptual scale for the print's curve
    float p = pow(l, 1.0 / 2.2);
    // the print: contrast through the mids, a shoulder that never quite reaches white, blacks that never reach black
    p = mix(p, p * p * (3.0 - 2.0 * p), 0.85);
    p = 0.035 + 0.925 * p;
    // the lamp: brighter at the middle, falling away to dark, rounded corners (a gate, not a lens)
    vec2 c = uv - 0.5;
    float r2 = dot(c, c);
    p *= mix(1.06, 0.62, smoothstep(0.05, 0.62, r2 * 1.6));
    vec2 q = abs(c) * 2.0;
    p *= 1.0 - 0.55 * smoothstep(0.86, 1.02, pow(pow(q.x, 6.0) + pow(q.y, 6.0), 1.0 / 6.0));
    // flicker: each frame's exposure its own, with a slow breath under it
    p *= 1.0 + 0.045 * (fhash1(uFrame) - 0.5) + 0.02 * sin(uFrame * 0.21);
    // grain: clumps of about a pixel and a half, new each frame, strongest in the mid greys
    float g = fhash(floor(px / 1.6) + vec2(uFrame * 17.0, uFrame * 29.0)) - 0.5;
    float g2 = fhash(floor(px / 3.4) + vec2(uFrame * 7.0, uFrame * 13.0)) - 0.5;
    p += (g * 0.11 + g2 * 0.05) * (0.35 + 0.65 * (1.0 - abs(2.0 * p - 1.0)));
    // two long scratches that wander for a second or two (the renderer moves them), and one short one a frame
    for (int i = 0; i < 2; i++) {
      float sx = i == 0 ? uScratch.x : uScratch.y, sa = i == 0 ? uScratch.z : uScratch.w;
      float d = abs(uv.x - sx - 0.0015 * sin(uv.y * 40.0 + uFrame)) * resolution.x;
      p += sa * (1.0 - smoothstep(0.0, 1.3, d)) * (0.5 + 0.5 * fhash(vec2(floor(uv.y * 90.0), uFrame)));
    }
    float kx = fhash1(uFrame * 3.1 + 1.0), ky = fhash1(uFrame * 5.7 + 2.0), kl = 0.04 + 0.12 * fhash1(uFrame * 1.3);
    if (fhash1(uFrame * 9.3) > 0.72) {
      float d = abs(uv.x - kx) * resolution.x;
      p += 0.22 * (1.0 - smoothstep(0.0, 1.0, d)) * step(ky, uv.y) * step(uv.y, ky + kl);
    }
    // dust on the print: a few dark specks a frame, now and then a white one (dirt on the negative)
    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      vec2 at = vec2(fhash1(uFrame * 1.7 + fi * 11.0), fhash1(uFrame * 2.3 + fi * 23.0));
      float sz = 1.2 + 3.5 * fhash1(uFrame * 4.1 + fi * 31.0);
      float d = length((uv - at) * resolution) / sz;
      float on = step(0.55, fhash1(uFrame * 6.7 + fi * 3.0));
      p = mix(p, i == 3 ? 0.95 : 0.06, on * (1.0 - smoothstep(0.6, 1.0, d)) * 0.8);
    }
    p = clamp(p, 0.0, 1.0);
    // back to the chain's scale; a silver print's faint warmth in the lights and cool in the shadows
    float o = pow(p, 2.2);
    outputColor = vec4(o * mix(vec3(0.97, 1.0, 1.04), vec3(1.03, 1.0, 0.95), p), inputColor.a);
  }
`;class dy extends ni{clock=0;scratch=[{x:-1,left:0,a:0},{x:-1,left:0,a:0}];constructor(){super("ClassicFilmEffect",fy,{uniforms:new Map([["uOn",new q(0)],["uFrame",new q(0)],["uScratch",new q(new Ie(-1,-1,0,0))]])})}get on(){return this.uniforms.get("uOn").value>.5}set on(e){this.uniforms.get("uOn").value=e?1:0}tick(e,t=Math.random){if(!this.on)return;this.clock+=e;const i=Math.floor(this.clock*fh)%8192,s=this.uniforms.get("uFrame");if(s.value===i)return;const r=Math.max(1,Math.min(12,i-s.value));s.value=i;const a=this.uniforms.get("uScratch").value;this.scratch.forEach((o,l)=>{if(o.left-=r/fh,o.left<=0){const c=t()<.004*r;o.x=c?.08+.84*t():-1,o.left=c?.5+2*t():0,o.a=c?t()<.75?.16+.14*t():-.2:0}else o.x+=(t()-.5)*.0012;l===0?(a.x=o.x,a.z=o.a):(a.y=o.x,a.w=o.a)})}}const py=`
  uniform vec3 sunPosition;
  uniform float rayleigh;
  uniform float turbidity;
  uniform float mieCoefficient;
  varying vec3 vDir;
  varying vec3 vBetaR;
  varying vec3 vBetaM;
  varying float vSunE;
  varying float vSunfade;
  void main() {
    vDir = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position.z = gl_Position.w; // the far plane
    vec3 s = normalize(sunPosition);
    vSunE = 1000.0 * max(0.0, 1.0 - exp(-((1.6110731556870734 - acos(clamp(s.y, -1.0, 1.0))) / 1.5)));
    vSunfade = 1.0 - clamp(1.0 - exp(sunPosition.y / 450000.0), 0.0, 1.0);
    vBetaR = vec3(5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5) * (rayleigh - (1.0 - vSunfade));
    vBetaM = 0.434 * (0.2 * turbidity) * 10E-18 * vec3(1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14) * mieCoefficient;
  }
`,my=`
  uniform vec3 sunPosition;
  uniform float mieDirectionalG;
  varying vec3 vDir;
  varying vec3 vBetaR;
  varying vec3 vBetaM;
  varying float vSunE;
  varying float vSunfade;
  uniform sampler2D uDomeA;
  uniform sampler2D uDomeB;
  uniform float uDomeK;
  uniform sampler2D uCloudMap;
  uniform vec4 uCloudAt;
  uniform vec3 uCloudSunCol;
  uniform vec3 uCloudAmb;
  uniform vec3 uCityGlow;
  uniform vec3 uHaze;     // the air's own colour, which far cloud goes to
  uniform float uHazeLen; // metres it takes
  uniform vec4 uSkyBits;  // high streaks, stars, moon, dust over the whole sky
  uniform float uBlue;
  uniform float uSkyEye;
  uniform float uNightSky;
  uniform vec3 uMoonDir;
  uniform vec4 uBolt;     // the way to the strike, and its light this instant
  ${tx}
  float sHash(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  void main() {
    vec3 d = normalize(vDir);
    vec3 sun = normalize(sunPosition);
    // the clear air
    float z = acos(max(0.0, d.y));
    float inv = 1.0 / (cos(z) + 0.15 * pow(93.885 - z * 57.29578, -1.253));
    vec3 fex = exp(-(vBetaR * 8.4E3 * inv + vBetaM * 1.25E3 * inv));
    float c = dot(d, sun);
    float r = c * 0.5 + 0.5, g = mieDirectionalG;
    vec3 br = vBetaR * 0.05968310365946075 * (1.0 + r * r);
    vec3 bm = vBetaM * 0.07957747154594767 * (1.0 - g * g) / pow(1.0 - 2.0 * g * c + g * g, 1.5);
    vec3 sc = vSunE * (br + bm) / (vBetaR + vBetaM);
    vec3 lin = pow(sc * (1.0 - fex), vec3(1.5));
    lin *= mix(vec3(1.0), sqrt(sc * fex), clamp(pow(1.0 - sun.y, 5.0), 0.0, 1.0));
    vec3 l0 = 0.1 * fex;
    float disk = smoothstep(0.999956676946448, 0.999976676946448, c);
    l0 += vSunE * 19000.0 * fex * disk;
    vec3 col = pow((lin + l0) * 0.04 + vec3(0.0, 0.0003, 0.00075), vec3(1.0 / (1.2 + 1.2 * vSunfade)));
    // a clear day's blue: more of its colour, and darker overhead and away from the sun
    // the model's day is two and three times a wall's white, which the bloom spread over the whole town: brought under it,
    // the sun's own glare left. The glass's sky (envsky.ts) is taken as it was, uSkyEye 0: the light on things is not the picture's
    float lum = dot(col, vec3(0.3, 0.55, 0.15));
    float held = 1.0 / (1.0 + 0.7 * min(lum, 3.0) * uSkyEye);
    col *= held; lum *= held;
    col = mix(col, max(mix(vec3(lum), col, 1.65), 0.0) * vec3(0.52, 0.68, 0.86) * (1.0 - 0.55 * smoothstep(0.0, 0.8, d.y) * (1.0 - 0.6 * pow(max(c, 0.0), 3.0))), uBlue * (0.35 + 0.65 * uSkyEye) * (1.0 - disk));
    // three's air goes grey with the sun down: a night's is deep blue overhead and takes the air's colour toward the horizon
    col = mix(col, mix(vec3(0.011, 0.017, 0.042), uHaze * 0.9, exp(-max(d.y, 0.0) * 5.0)), uNightSky);
    // where the last orange meets the night's blue their sum is green; an evening's is rose
    col.g *= 1.0 - 0.8 * uNightSky * (1.0 - uNightSky);
    // under a blown sky the blue is behind the dust
    col = mix(col, uHaze * (0.85 + 0.35 * pow(max(c, 0.0), 6.0)), uSkyBits.w);

    // stars, one in some cells of a grid the sky turns in; no smaller than a pixel, or they crawl
    vec3 q = d * 90.0, cell = floor(q);
    float px = max(length(fwidth(d)), 1e-4);
    if (uSkyBits.y > 0.003 && d.y > 0.0) {
      float h = sHash(cell);
      if (h > 0.965) {
        vec3 at = cell + 0.2 + 0.6 * vec3(sHash(cell + 7.1), sHash(cell + 3.3), sHash(cell + 9.7));
        float away = length(cross(d, normalize(at)));
        float mag = pow(sHash(cell + 1.7), 3.0);
        col += mix(vec3(0.75, 0.85, 1.0), vec3(1.0, 0.86, 0.7), sHash(cell + 5.1)) * (0.12 + 1.1 * mag) * uSkyBits.y * (1.0 - smoothstep(px * 0.45, px * 1.1, away)) * smoothstep(0.0, 0.25, d.y);
      }
    }
    // the moon: a lit ball, so its phase is where the sun stands; twice its own size, as eyes make it
    if (uSkyBits.z > 0.003) {
      const float R = 0.0095;
      float mc = dot(d, uMoonDir);
      vec3 off = d - uMoonDir * mc;
      float rr = length(off) / R;
      col += vec3(0.5, 0.6, 0.8) * uSkyBits.z * (0.05 * exp(-(1.0 - mc) * 900.0) + 0.025 * exp(-(1.0 - mc) * 60.0));
      if (rr < 1.1) {
        vec3 n = off / R - uMoonDir * sqrt(max(0.0, 1.0 - rr * rr));
        float seas = textureLod(uCloudMap, n.xy * 0.11 + 0.4, 2.0).g;
        float lit = smoothstep(-0.05, 0.35, dot(n, sun)) * (0.62 + 0.38 * smoothstep(0.25, 0.7, seas));
        float edge = 1.0 - smoothstep(1.0 - px / R, 1.0 + 0.2 * px / R, rr);
        col = mix(col, vec3(0.95, 0.93, 0.86) * lit + col, edge * min(1.0, uSkyBits.z));
      }
    }
    float up = smoothstep(-0.01, 0.06, d.y);
    // high streaks of ice, thin enough to see through
    if (uSkyBits.x > 0.003) {
      vec2 p = d.xz / max(d.y + 0.08, 0.08) * 0.9;
      float ice = textureLod(uCloudMap, p * 0.45 + uCloudAt.xy * 0.4, 0.0).b * textureLod(uCloudMap, p.yx * 0.17 + 0.2, 0.0).a;
      col += (uCloudSunCol * (0.5 + 0.6 * pow(max(c, 0.0), 8.0)) + uCloudAmb * 0.3) * smoothstep(0.25, 0.95, ice) * uSkyBits.x * up * smoothstep(0.02, 0.3, d.y);
    }
    // the clouds: the dome's shares, coloured now
    vec2 uv = domeUv(d);
    // the picture is a fifth of a degree a texel: its edges are frayed by a finer noise, a texel or two either way
    uv += (textureLod(uCloudMap, uv * vec2(17.0, 5.0), 0.0).ba - 0.5) * vec2(0.0028, 0.007);
    vec4 cl = mix(texture2D(uDomeA, uv), texture2D(uDomeB, uv), uDomeK) * up;
    if (cl.a > 0.002) {
      float far = cl.b / cl.a * 60000.0;
      // looking toward the sun the thin edges shine (forward scatter), the thick middles stay dark
      float rim = 1.0 + (1.0 - 0.7 * cl.a) * 1.1 * pow(max(c, 0.0), 10.0);
      vec3 cc = uCloudSunCol * cl.r * rim + uCloudAmb * cl.g + uCityGlow * cl.a * (1.25 - 0.6 * cl.g / cl.a) * (0.55 + 0.45 * (1.0 - d.y));
      // a strike lights the cloud round it from inside: most near it, the thin parts through, the thick ones round the edge
      if (uBolt.w > 0.001) {
        float near = max(dot(d, uBolt.xyz), 0.0);
        float lump = cl.g / cl.a;
        cc += vec3(0.72, 0.78, 1.0) * uBolt.w * cl.a * (0.10 + 1.5 * pow(near, 14.0) * (0.35 + 1.3 * lump * lump) + 0.5 * pow(near, 3.0) * lump);
      }
      cc = mix(uHaze * cl.a, cc, exp(-far / uHazeLen));
      col = col * (1.0 - cl.a) + cc;
    }
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;class gy extends Ct{constructor(e){super(new hs(1,1,1),new at({name:"SkyDome",vertexShader:py,fragmentShader:my,side:Pt,depthWrite:!1,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.85},sunPosition:{value:new D(0,1,0)},...e.uniforms,uCloudMap:Fn.uCloudMap,uCloudAt:Fn.uCloudAt,uCloudSunCol:{value:new De},uCloudAmb:{value:new De},uCityGlow:{value:new De},uHaze:{value:new De},uHazeLen:{value:3e4},uBlue:{value:0},uSkyEye:{value:1},uNightSky:{value:0},uSkyBits:{value:new Ie},uMoonDir:{value:new D(0,1,0)},uBolt:{value:new Ie(0,1,0,0)}}})),this.frustumCulled=!1,this.renderOrder=1}}const vy=.9,dh=.45,xy=40;class wy{constructor(e,t,i){this.gl=e,this.sky=t,this.size=i,this.pmrem=new zo(e),this.quad=new Ct(new us(2,2),new at({uniforms:{t:{value:null},k:{value:1}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u; void main() { u = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D t; uniform float k; varying vec2 u; void main() { gl_FragColor = vec4(texture2D(t, u).rgb, k); }",blending:ts,blendSrc:Gr,blendDst:Ei,blendSrcAlpha:$n,blendDstAlpha:Zo})),this.quad.frustumCulled=!1,this.scene.add(this.quad)}pmrem;shown=null;next=null;left=0;since=0;want=!1;quad;scene=new Ci;cam=new qs(-1,1,1,-1,0,1);lum=1;lumNext=1;lumNow=1;taken=0;get texture(){return this.shown?.texture??null}get gain(){return Math.max(.4,Math.min(2.5,this.lumNow/Math.max(.001,this.lum)))}ask(){this.want=!0}take(){const e=this.sky.position.clone(),t=this.sky.visible;this.sky.position.set(0,0,0),this.sky.visible=!0,this.sky.updateMatrixWorld();const i=this.gl.getRenderTarget(),s=this.sky.material.uniforms.uSkyEye;s.value=0;const r=this.pmrem.fromScene(this.sky,0,.1,2e4,{size:this.size});return this.gl.setRenderTarget(i),s.value=1,this.sky.position.copy(e),this.sky.visible=t,this.sky.updateMatrixWorld(),this.taken++,this.since=0,this.want=!1,r}lay(e,t){const i=this.gl,s=i.getRenderTarget(),r=i.autoClear;this.quad.material.uniforms.t.value=e.texture,this.quad.material.uniforms.k.value=t,i.autoClear=!1,i.setRenderTarget(this.shown),i.render(this.scene,this.cam),i.setRenderTarget(s),i.autoClear=r}now(e){const t=this.take();this.shown||(this.shown=new ct(t.width,t.height,{magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:Pi,format:It,colorSpace:On,depthBuffer:!1}),this.shown.texture.mapping=Ws,this.shown.texture.name="PMREM.cubeUv"),this.lay(t,1),t.dispose(),this.next?.dispose(),this.next=null,this.lum=this.lumNow=e}update(e,t,i){if(!this.shown){this.now(t);return}if(this.lumNow=t,this.since+=e,this.next){const s=this.left<=e,r=s?1:1-Math.exp(-e/dh);this.lay(this.next,r),this.lum+=(this.lumNext-this.lum)*r,this.left-=e,s&&(this.next.dispose(),this.next=null)}this.since>vy&&(this.want||i&&this.since>xy)&&(this.next?.dispose(),this.next=this.take(),this.left=5*dh,this.lumNext=t)}}const Ai=[36,150,620],Qa=[.38,.34,.28],yy={rain:{fall:9,carried:.6,open:[.05,.12,.4],wide:[.0055,.028,.17],alpha:[.75,.7,.62],wander:0,round:0},snow:{fall:1.35,carried:.85,open:[.012,.03,.08],wide:[.05,.22,1],alpha:[1,1,.9],wander:.5,round:1},sand:{fall:.25,carried:1.15,open:[.03,.09,.3],wide:[.008,.05,.6],alpha:[.45,.3,.16],wander:.35,round:0}},xn=[.94,.34];function ph(n,e){return Math.max(0,n.wind*(1+n.gust*(.45*Math.sin(e*.41)+.3*Math.sin(e*.97+1.3)+.25*Math.sin(e*2.3+.4))))}const Ki=(n,e)=>(n%e+e)%e,Ay=`
  attribute vec4 aSeed;   // where in its box, 0..1, and a number of its own
  attribute float aBox;
  uniform vec3 uShift[3];  // the box's drift less its place, metres, wrapped to it
  uniform vec3 uAhead[3];  // the box's middle from the eye
  uniform vec3 uVel;       // metres a second
  uniform vec3 uOpen; uniform vec3 uWide; uniform vec3 uAlpha;
  uniform vec2 uShape;     // how far it wanders, how round it is
  uniform float uTime; uniform float uGust; uniform float uAmount; uniform float uCount;
  uniform vec2 uRes; uniform float uPx; // the picture, and its pixels to a metre a metre off
  uniform vec3 uCol; uniform vec3 uSunCol; uniform vec3 uSunDir; uniform float uDensity;
  uniform vec4 fogLightPos[${tn}]; uniform vec4 fogLightCol[${tn}]; uniform float uLamps;
  varying vec2 vQ; varying vec4 vC; varying float vL;
  void main() {
    int b = int(aBox + 0.5);
    float B = b == 0 ? ${Ai[0]}.0 : b == 1 ? ${Ai[1]}.0 : ${Ai[2]}.0;
    vec3 k = b == 0 ? vec3(1.0, 0.0, 0.0) : b == 1 ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0);
    vec3 rel = mod(aSeed.xyz * B + uShift[b], B) - 0.5 * B;
    vec3 off = abs(rel) / B;
    float a = 1.0 - smoothstep(0.36, 0.49, max(off.x, max(off.y, off.z)));
    // a flake rocks as it comes down, and a gust turns whole flocks of them
    float own = aSeed.w * 6.2831853;
    vec3 wander = uShape.x * vec3(sin(uTime * (0.9 + aSeed.w) + own), 0.4 * sin(uTime * 1.7 + own * 3.0), cos(uTime * (1.1 + 0.7 * aSeed.x) + own * 2.0));
    vec3 swirl = uShape.x * uGust * B * 0.03 * vec3(sin(rel.y * 9.0 / B + uTime * 1.1), 0.7 * sin(rel.x * 7.0 / B - uTime * 0.8 + 1.0), sin(rel.x * 8.0 / B + rel.y * 5.0 / B + uTime * 0.9));
    vec3 p = uAhead[b] + rel + wander * (0.4 + 0.6 * float(b)) + swirl; // from the eye, along the world's axes
    float open = dot(uOpen, k), wide = dot(uWide, k) * (0.65 + 0.7 * fract(aSeed.w * 7.3));
    vec3 vel = uVel * (0.85 + 0.3 * aSeed.w);
    vec4 q0 = projectionMatrix * vec4(mat3(viewMatrix) * p, 1.0), q1 = projectionMatrix * vec4(mat3(viewMatrix) * (p - vel * open), 1.0);
    float w = min(q0.w, q1.w);
    vQ = position.xy; vC = vec4(0.0); vL = 0.0;
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    if (w < 0.7) return;
    // in pixels: along the streak and across it
    vec2 s0 = q0.xy / q0.w * 0.5 * uRes, s1 = q1.xy / q1.w * 0.5 * uRes, d = s1 - s0;
    float len = length(d);
    vec2 dir = len > 0.01 ? d / len : vec2(0.0, 1.0);
    float px = wide * uPx / w, wpx = max(px, 1.25);
    // thinner than a pixel, fainter: not by the whole ratio, or fine rain is nothing at all on a phone
    a *= dot(uAlpha, k) * pow(px / wpx, mix(0.5, 0.7, uShape.y)) * uAmount;
    // the bigger boxes leave the space by the eye to the smaller: a sheaf of drops there would be a bar
    float dist = length(p);
    if (b > 0) a *= smoothstep(0.05 * B, 0.2 * B, dist);
    // the last tenth of the list is faint, so more or fewer of them is never one that blinks on
    a *= 1.0 - smoothstep(0.9, 1.0, float(gl_InstanceID) / uCount);
    a *= smoothstep(0.7, 2.2, w) * exp(-uDensity * dist * 0.6);
    // a flake turning shows its edge
    a *= mix(1.0, 0.6 + 0.4 * sin(uTime * (3.0 + 4.0 * aSeed.x) + own * 5.0), uShape.y);
    float half_ = 0.5 * wpx, L = len + wpx;
    vec2 at = mix(s0, s1, 0.5) + dir * position.y * 0.5 * L + vec2(-dir.y, dir.x) * position.x * half_;
    vL = L / wpx;
    // its light
    vec3 ray = p / max(dist, 1e-3);
    vec3 lit = uCol + uSunCol * (0.25 + 2.0 * pow(max(dot(ray, uSunDir), 0.0), 6.0));
    if (uLamps > 0.01) {
      vec3 wp = cameraPosition + p;
      for (int i = 0; i < 10; i++) {
        if (fogLightCol[i].w > 2.5) continue;
        vec3 l = fogLightPos[i].xyz - wp;
        lit += fogLightCol[i].rgb * uLamps * 1.1 / (3.0 + dot(l, l) * 0.35);
      }
    }
    vC = vec4(lit, a);
    float z = q0.z / q0.w;
    gl_Position = vec4(at / (0.5 * uRes) * w, z * w, w);
  }`,My=`
  uniform highp sampler2D uDepth; uniform vec2 uRes; uniform float uSoft; uniform vec2 uShape;
  varying vec2 vQ; varying vec4 vC; varying float vL;
  void main() {
    if (uSoft > 0.5 && texture2D(uDepth, gl_FragCoord.xy / uRes).r < gl_FragCoord.z) discard;
    // a capsule: round ends however long it is; soft across; a streak fades toward the end it came from
    float y = max(abs(vQ.y) * vL - (vL - 1.0), 0.0), r = length(vec2(vQ.x, y));
    float a = vC.a * (1.0 - smoothstep(mix(0.3, 0.15, uShape.y), 1.0, r)) * mix(0.55 + 0.45 * -vQ.y, 1.0, uShape.y);
    gl_FragColor = vec4(vC.rgb * a, a);
  }`,Ir=160,mh=.26;class Sy{constructor(e,t){this.cap=e,this.common={...this.shared,uTime:{value:0},uGust:{value:0},uPx:{value:1e3},uSunCol:{value:new De},uSunDir:{value:new D(0,1,0)},uDensity:{value:0},fogLightPos:{value:t.pos},fogLightCol:{value:t.col},uLamps:{value:0}};const i=new Float32Array(e*4),s=new Float32Array(e);let r=1234567;const a=()=>(r=Math.imul(r^r>>>15,739982445),r^=r>>>12,r=Math.imul(r,695872825),r^=r>>>15,((r=r+1831565813|0)>>>0)/4294967296);for(let u=0;u<e;u++){for(let f=0;f<4;f++)i[u*4+f]=a();const d=u*.6180339887%1;s[u]=d<Qa[0]?0:d<Qa[0]+Qa[1]?1:2}const o=new Ft(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3),l=new Si(i,4),c=new Si(s,1);for(const u of["rain","snow","sand"]){const d=yy[u],f=new ko;f.setAttribute("position",o),f.setAttribute("aSeed",l),f.setAttribute("aBox",c),f.setIndex([0,1,2,0,2,3]),f.instanceCount=0;const g=new Ct(f,new at({vertexShader:Ay,fragmentShader:My,depthTest:!1,depthWrite:!1,transparent:!0,side:Ht,blending:ts,blendSrc:$n,blendDst:Ei,uniforms:{...this.common,uShift:{value:Ai.map(()=>new D)},uAhead:{value:Ai.map(()=>new D)},uVel:{value:new D},uCol:{value:new De},uOpen:{value:new D(...d.open)},uWide:{value:new D(...d.wide)},uAlpha:{value:new D(...d.alpha)},uShape:{value:new K(d.wander,d.round)},uAmount:{value:0},uCount:{value:1}}}));g.frustumCulled=!1,g.userData.what=u,this.scene.add(g),this.kinds.push({mesh:g,K:d,of:u,drift:Ai.map(()=>[0,0,0])})}const h=new ko;h.setAttribute("position",o),h.setIndex([0,1,2,0,2,3]),this.aSplash=new Si(new Float32Array(Ir*4).fill(-1e4),4),h.setAttribute("aAt",this.aSplash),h.instanceCount=0,this.splash=new Ct(h,new at({depthTest:!1,depthWrite:!1,transparent:!0,side:Ht,blending:ts,blendSrc:$n,blendDst:Ei,uniforms:{...this.common,uCol:{value:new De}},vertexShader:`
        attribute vec4 aAt; uniform float uTime; varying vec2 vQ; varying float vT;
        void main() {
          vT = (uTime - aAt.w) / ${mh}; vQ = position.xy;
          vec4 v = viewMatrix * vec4(aAt.xyz + vec3(0.0, 0.05 + 0.05 * position.y, 0.0), 1.0);
          v.x += position.x * 0.13;
          v.xyz *= 1.0 - 0.06 / max(-v.z, 0.5); // a hand's breadth nearer, or the road takes half of it
          gl_Position = vT < 0.0 || vT > 1.0 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * v;
        }`,fragmentShader:`
        uniform highp sampler2D uDepth; uniform vec2 uRes; uniform float uSoft; uniform vec3 uCol; varying vec2 vQ; varying float vT;
        void main() {
          if (uSoft > 0.5 && texture2D(uDepth, gl_FragCoord.xy / uRes).r < gl_FragCoord.z) discard;
          // the ring on the ground, seen from its side: a flat ellipse opening; the drops thrown up on arcs from it
          float ring = 1.0 - smoothstep(0.0, 0.16, abs(length(vec2(vQ.x, (vQ.y + 0.72) * 3.6)) - 0.15 - 0.75 * vT));
          float a = ring * 0.5 * (1.0 - vT);
          for (int i = 0; i < 4; i++) {
            float s = float(i) - 1.5;
            vec2 p = vec2(s * 0.42 * vT, -0.7 + (1.0 + 0.5 * fract(s * 0.37 + 0.2)) * (3.6 * vT - 3.8 * vT * vT));
            a += (1.0 - smoothstep(0.03, 0.13, length((vQ - p) * vec2(1.0, 0.8)))) * (1.0 - vT * 0.6);
          }
          a = min(a, 1.0) * 0.6;
          gl_FragColor = vec4(uCol * 1.25 * a, a);
        }`})),this.splash.frustumCulled=!1,this.splash.userData.what="splashes",this.scene.add(this.splash)}scene=new Ci;shared={uDepth:{value:null},uRes:{value:new K(1,1)},uSoft:{value:0}};common;kinds=[];splash;aSplash;cursor=0;owed=0;time=0;floor=null;share=1;warm=10;get counts(){return Object.fromEntries(this.kinds.map(e=>[e.of,e.mesh.visible?e.mesh.geometry.instanceCount:0]))}get any(){return this.scene.children.some(e=>e.visible)}update(e,t,i,s,r,a,o,l){this.time=(this.time+e)%4e3;const c=this.common;c.uTime.value=this.time,c.uGust.value=t.gust,c.uDensity.value=i.density,c.uLamps.value=l,c.uSunDir.value.copy(a),c.uSunCol.value.setRGB(...i.sunColor).multiplyScalar(i.sunI*.2);const h=new D(0,0,-1).applyQuaternion(r.quaternion);for(const u of this.kinds){const d=t[u.of],f=u.mesh.material.uniforms,g=xn[0]*s*u.K.carried,v=xn[1]*s*u.K.carried,m=-u.K.fall*(u.of==="rain"?.7+.3*d:1);Ai.forEach((x,T)=>{const b=u.drift[T];b[0]=Ki(b[0]+g*e,x),b[1]=Ki(b[1]+m*e,x),b[2]=Ki(b[2]+v*e,x);const R=f.uAhead.value[T].copy(h).multiplyScalar(x*.4);f.uShift.value[T].set(Ki(b[0]-r.position.x-R.x+x/2,x),Ki(b[1]-r.position.y-R.y+x/2,x),Ki(b[2]-r.position.z-R.z+x/2,x))}),f.uVel.value.set(g,m,v),f.uAmount.value=Math.min(1,d*4)*(.6+.4*d);const p=u.of==="sand"?i.sand:i.fall,A=u.of==="snow"?1.9:1;f.uCol.value.setRGB(p[0]*A+o*.7,p[1]*A+o*.76,p[2]*A+o*.9);const y=d>.004?Math.ceil(this.cap*this.share*Math.min(1,.12+(u.of==="snow"?1.5:.88)*d)):0;f.uCount.value=Math.max(1,y),u.mesh.geometry.instanceCount=Math.max(y,this.warm>0?1:0),u.mesh.visible=y>0||this.warm>0}this.splashes(e,t.rain,r,i,o),this.warm>0&&this.warm--}splashes(e,t,i,s,r){const a=i.position,o=t>.03&&this.floor&&a.y-this.floor(a.x,a.z)<45;if(o){this.owed=Math.min(40,this.owed+Math.min(e,.1)*t*Ir*.85/mh);const l=new D(0,0,-1).applyQuaternion(i.quaternion),c=Math.atan2(l.x,l.z);for(;this.owed>=1;){this.owed--;const h=c+(Math.random()-.5)*1.5,u=2+30*Math.random()**1.4,d=a.x+Math.sin(h)*u,f=a.z+Math.cos(h)*u;this.aSplash.setXYZW(this.cursor,d,this.floor(d,f)+.02,f,this.time-Math.random()*.08),this.cursor=(this.cursor+1)%Ir,this.aSplash.needsUpdate=!0}}this.splash.material.uniforms.uCol.value.setRGB(s.fall[0]+r,s.fall[1]+r,s.fall[2]+r),this.splash.geometry.instanceCount=Ir,this.splash.visible=!!o||this.warm>0}onto(e,t,i,s){this.shared.uRes.value.set(e,t),this.shared.uDepth.value=i,this.shared.uSoft.value=i?1:0,this.common.uPx.value=.5*t*s.projectionMatrix.elements[5]}}class by extends Dt{constructor(e,t){super("PrecipPass"),this.precip=e,this.cam=t,this.needsSwap=!1,this.needsDepthTexture=!0}depth=null;w=1;h=1;setDepthTexture(e){this.depth=e}setSize(e,t){this.w=e,this.h=t}render(e,t){if(!this.precip.any)return;this.precip.onto(this.w,this.h,this.depth,this.cam);const i=e.autoClear;e.autoClear=!1,e.setRenderTarget(t),e.render(this.precip.scene,this.cam),e.autoClear=i}}const _y=`
  uniform vec4 uVeil;     // rain, snow, sand, and the height it falls from (m)
  uniform vec4 uVeilAt;   // the curtains' drift (m, wrapped) and how far they lean, metres a metre up
  uniform sampler2D uCloudMap;
  float veil(vec3 cam, vec3 dir, float dist) {
    float end = dir.y > 0.001 ? min(dist, max(uVeil.w - cam.y, 0.0) / dir.y) : dist;
    float sigma = uVeil.x * 0.0004 + uVeil.y * 0.0006, sum = 0.0;
    // three stretches of the ray, each asked at its middle how thick the falling is there
    float lo = 0.0;
    for (int i = 0; i < 3; i++) {
      float hi = min(end, i == 0 ? 280.0 : i == 1 ? 900.0 : 2600.0);
      if (hi <= lo) break;
      vec3 p = cam + dir * 0.5 * (lo + hi);
      // no height in it but the lean: a curtain hangs from the cloud to the street
      vec2 q = p.xz + uVeilAt.zw * p.y - uVeilAt.xy;
      float big = textureLod(uCloudMap, q / 1800.0, 0.0).g, fine = textureLod(uCloudMap, q.yx / 600.0, 0.0).a;
      float n = big * (0.55 + 0.9 * fine);
      sum += (hi - lo) * (sigma * (0.3 + 1.7 * n * n) + uVeil.z * 0.0011 * exp(-max(p.y - fogBase, 0.0) / 260.0) * (0.2 + 1.9 * n));
      lo = hi;
    }
    return 1.0 - exp(-sum);
  }
`,Ey=3,Ru=1/Ey+.01;class Ty{last=-1/0;ask(e){return e-this.last<Ru?!1:(this.last=e,!0)}}function Cy(n){const e=[{t:0,a:1}];let t=0;for(let i=1+Math.floor(n()*3.4);i>1;i--)t+=Ru+.02+n()*.22,e.push({t,a:.35+n()*.55});return e}function gh(n,e=!1){return n<0?0:e?.22*Math.min(1,n/.35)*Math.exp(-Math.max(0,n-.35)/.55):Math.min(1,.45+n/.045)*(.75*Math.exp(-n/.07)+.25*Math.exp(-n/.22))}function Ry(n,e,t,i=380){const s=[],r=[],a=(o,l,c,h,u,d)=>{const f=Math.hypot(l[0]-o[0],l[1]-o[1],l[2]-o[2]);if(s.length>=i)return;if(c===0){s.push({ax:o[0],ay:o[1],az:o[2],bx:l[0],by:l[1],bz:l[2],w:h});return}const g=()=>(t()-.5)*f*.3,v=[(o[0]+l[0])/2+g(),(o[1]+l[1])/2+g()*.4,(o[2]+l[2])/2+g()],m=(h+u)/2;if(a(o,v,c-1,h,m,d),d>0&&c>=2&&c<=5&&t()<.34){const p=.55+t()*.9,A=()=>(t()-.5)*f*1.7,y=[v[0]+(l[0]-o[0])*p+A(),Math.max(e[1]+15,v[1]+(l[1]-o[1])*p*.8),v[2]+(l[2]-o[2])*p+A()];r.push(()=>a(v,y,c-1,m*.42,.06,d-1))}a(v,l,c-1,m,u,d)};a(n,e,6,1,.8,2);for(let o=0;o<r.length&&s.length<i;o++)r[o]();return s}class Dy{constructor(e=Math.random){this.rnd=e}wait=2;clock=0;gate=new Ty;lit=[];now=null;flash=0;channel=0;get t(){return this.clock}strike(e){return this.now={...e,t:this.clock,pulses:Cy(this.rnd)}}tick(e,t,i){this.clock+=e;let s=!1;t>.05&&(this.wait-=e*(t/7),this.wait<=0&&(s=!0,this.wait=1.2-Math.log(1-.999*this.rnd())*7.5));const r=this.now;if(r)for(const l of r.pulses)l.a>0&&this.clock-r.t>=l.t&&(this.gate.ask(this.clock)&&!(i&&l.t>0)&&this.lit.push({t:this.clock,a:l.a*r.power}),l.a=-l.a);let a=0,o=0;for(let l=this.lit.length-1;l>=0;l--){const c=this.clock-this.lit[l].t;c>3?this.lit.splice(l,1):a=Math.max(a,this.lit[l].a*gh(c,i))}if(r?.ground){for(const l of r.pulses)o=Math.max(o,Math.abs(l.a)*(this.clock-r.t>=l.t?gh((this.clock-r.t-l.t)*.55):0));i?o=Math.min(.35,o*.4):o>.02&&(o*=.8+.2*Math.sin(this.clock*190)),this.clock-r.t>2.5&&(this.now=null)}return this.flash=a,this.channel=o,s}}const Lr=380;class Py{mesh;a;b;constructor(e){const t=new ko;t.setAttribute("position",new Ft(new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]),3)),t.setIndex([0,1,2,0,2,3]),this.a=new Si(new Float32Array(Lr*4),4),this.b=new Si(new Float32Array(Lr*3),3),t.setAttribute("aA",this.a),t.setAttribute("aB",this.b),t.instanceCount=0,this.mesh=new Ct(t,new at({uniforms:{...e,uGlow:{value:0}},vertexShader:`
        attribute vec4 aA; attribute vec3 aB;
        uniform vec2 uRes;
        varying float vAcross; varying float vW;
        void main() {
          vec4 a = viewMatrix * vec4(aA.xyz, 1.0), b = viewMatrix * vec4(aB, 1.0);
          // run on a little, so the joints close
          vec3 along = normalize(b.xyz - a.xyz);
          float len = max(6.0, 0.012 * -a.z) * aA.w;
          vec3 p = mix(a.xyz - along * len * 0.15, b.xyz + along * len * 0.15, position.x);
          vec3 side = normalize(cross(along, p) + vec3(1e-5, 0.0, 0.0));
          // the glow is metres wide near by and never thinner than a few pixels far off
          vec4 c = projectionMatrix * vec4(p + side * position.y * len, 1.0);
          if (a.z > -1.0 || b.z > -1.0) c = vec4(2.0, 2.0, 2.0, 1.0);
          c.z = min(c.z, c.w * 0.99999);
          gl_Position = c; vAcross = position.y; vW = aA.w;
        }`,fragmentShader:`
        uniform highp sampler2D uDepth; uniform vec2 uRes; uniform float uSoft; uniform float uGlow;
        varying float vAcross; varying float vW;
        void main() {
          if (uSoft > 0.5 && texture2D(uDepth, gl_FragCoord.xy / uRes).r < gl_FragCoord.z) discard;
          float x = abs(vAcross), core = 1.0 - smoothstep(0.05, 0.16, x), halo = pow(1.0 - x, 3.0);
          gl_FragColor = vec4((vec3(1.0, 0.98, 1.0) * core * 3.2 + vec3(0.5, 0.55, 1.0) * halo * 0.4) * uGlow * (0.3 + 0.7 * vW), 1.0);
        }`,transparent:!0,depthWrite:!1,depthTest:!1,blending:ts,blendSrc:$n,blendDst:$n,side:Ht})),this.mesh.frustumCulled=!1,this.mesh.visible=!1}set(e){e.slice(0,Lr).forEach((t,i)=>{this.a.setXYZW(i,t.ax,t.ay,t.az,t.w),this.b.setXYZ(i,t.bx,t.by,t.bz)}),this.a.needsUpdate=this.b.needsUpdate=!0,this.mesh.geometry.instanceCount=Math.min(Lr,e.length)}glow(e){this.mesh.material.uniforms.uGlow.value=e,this.mesh.visible=e>.004}}const Hr=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),zt=(n,e,t)=>{const i=Hr((t-n)/(e-n));return i*i*(3-2*i)},fn=(n,e,t)=>n+(e-n)*t,vt=(n,e,t)=>[fn(n[0],e[0],t),fn(n[1],e[1],t),fn(n[2],e[2],t)],Nt=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],Ka=(n,e)=>[n[0]*e[0],n[1]*e[1],n[2]*e[2]],_s=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],Iy=n=>zt(.55,.98,n.cover);function Ly(n,e,t=1){const i=Math.max(-.12,n),s=Hr((i+.05)/.35),r=Iy(e),a=e.gloom,o=Math.max(e.rain,e.snow),l=e.sand,c=(1-r)*(1-.85*l)*(1-.45*zt(.6,.85,e.fog)),h=1-Hr(i/.4),u=[1,.86+.14*(1-h),.65+.35*(1-h)];let d=vt(u,[.8,.82,.86],r*.8);d=vt(d,[1,.62,.3],l*.8);const f=(.12+1.35*s)*zt(-.06,0,n)*fn(1,fn(.34,.1,a),1-c),g=.2*zt(.06,.2,-n)*c,v=fn(.3,1,zt(0,.6,c)),m=[.55+.25*s,.68+.2*s,1],p=r*zt(.6,1,a);let A=vt(m,[.74,.77,.82],r);A=vt(A,[.66,.74,.74],p*.8),A=vt(A,[.95,.72,.45],l*.85);const y=vt([.29,.258,.22],Nt(A,.75),e.lying*.7),x=t*(1-s)*Math.max(r,e.fog)*.05,T=(.14+.3*s)*fn(1,fn(1.75,.72,a),r*s)*(1+.15*e.lying)+x;let b=[.56*s+.06,.62*s+.08,.7*s+.135];b=vt(b,[.53*s+.045,.555*s+.055,.59*s+.085],Math.max(r,.7*zt(.6,.85,e.fog))),b=vt(b,[.5*s+.04,.57*s+.055,.56*s+.08],p),b=Nt(b,1-.62*r*a*a),b=vt(b,[.47*s+.06,.5*s+.07,.55*s+.1],e.snow*.9),b=vt(b,[.62*s+.06,.4*s+.045,.2*s+.035],l*.92),b=_s(b,Nt([.1,.075,.05],t*(1-s)*zt(.55,.95,Math.max(e.fog,.8*e.snow,.7*r))));const R=vt(vt([1,.8,.55],b,1-s),b,Hr(1-c)),P=.0012+e.fog*.006+r*6e-4,S=40+e.fog*60+90*Math.max(l,e.snow*.6),w=2.4+e.fog*15+3*r+10*l,C=1.75*(1-.6*r)*(1-.8*l),L=.006+e.fog*.02+.006*r+.02*l,U=zt(-.12,.02,n),G=1-zt(.02,.4,Math.max(0,n)),z=Nt(vt(vt([1.06,1.03,.98],vt([1.2,.54,.25],[.62,.56,.58],r*.9),G),[1,.62,.3],l*.8),U*fn(1,.4*(1-.75*a),r));let H=vt([.018,.022,.034],vt([.46,.53,.64],Nt([.92,.95,1],fn(1,.2,a)),r),zt(0,.9,s));H=_s(H,Nt([.17,.1,.12],U*G*(1-r)*(1-.5*s))),H=Ka(H,vt([1,1,1],[.8,.92,.9],zt(.6,1,a))),H=Ka(H,vt([1,1,1],[1.05,.72,.42],l));const $=Nt([.074,.06,.05],t*(1-s)*(1-.45*a)),k=fn(.5,.3,Math.max(r*.6,a));let Q=Ka(b,[k*.96,k,k*1.14]),re=vt(b,_s(Nt(H,.6),Nt(z,.45)),.55*s*(1-.7*a));Q=vt(Q,Nt(b,.74),e.snow*.7),Q=vt(Q,Nt(b,.5),l),re=vt(re,Nt(b,.95),Math.max(l,e.snow));const fe=Nt(A,.25+.75*s);return{day:s,sunColor:d,sunI:f,moonI:g,shadow:v,hemiSky:A,hemiGround:y,hemiI:T,envI:(.18+.12*s)*(1-.25*l),fogColor:b,fogSun:R,density:P,fogHeight:S,turbidity:w,rayleigh:C,mie:L,night:1-zt(-.18,.05,n),blue:s*(1-r)*(1-zt(0,.6,e.fog))*(1-l),cloudSun:z,cloudAmb:H,deck:r,cityGlow:$,stars:zt(.04,.22,-n)*(1-zt(.1,.6,e.fog))*(1-r)*(1-.7*t),bankDark:Q,bankLit:re,fall:_s(Nt(fe,.72*(1-.35*a)),Nt($,.7)),sand:_s(Nt([.8,.52,.27],.15+.85*s),Nt($,.5)),clear:c*(1-.5*o)}}const Du=4,bi=2+Du;function By(n,e){const t=n.filter(s=>s.w>0).sort((s,r)=>r.w-s.w),i=t[e]?.w??0;return t.slice(0,e).map(s=>({...s,w:s.w-i}))}const Uy=new De(1,.42,.12);class Fy{pos=Array.from({length:bi},()=>new Ie);dir=Array.from({length:bi},()=>new Ie(0,1,0,0));col=Array.from({length:bi},()=>new Ie);n=0;put(e,t,i,s,r,a,o,l,c){const h=this.n++;this.pos[h].set(e,t,i,s),r?this.dir[h].set(r.x,r.y,r.z,a):this.dir[h].set(0,1,0,0),this.col[h].set(o.r*l,o.g*l,o.b*l,c)}set(e,t,i,s,r,a){this.n=0;const o=.3+.7*s;if(e.glow>0&&e.len>.01){this.put(e.from.x,e.from.y,e.from.z,Math.max(.6,i*.05),e.dir,e.len,e.color,e.glow*o*i*.55,i*.6);const l=e.len-Math.max(1,i*.05);e.hit&&this.put(e.from.x+e.dir.x*l,e.from.y+e.dir.y*l,e.from.z+e.dir.z*l,Math.max(1,i*.08),null,0,e.color,e.glow*o*i*1.1,i)}for(const l of t)l.w=l.burn*(4+l.r)/(1+((l.x-r.x)**2+(l.y-r.y)**2+(l.z-r.z)**2)/(500*500));for(const l of By(t,Du)){const c=.85+.1*Math.sin(a*7.3+l.x)+.05*Math.sin(a*17.1+l.z*1.7);this.put(l.x,l.y+1.5,l.z,2+l.r*.25,null,0,Uy,l.w*o*1.8*c,25+l.r*2)}}}const Ny=`
  uniform vec4 livePos[${bi}];
  uniform vec4 liveDir[${bi}];
  uniform vec4 liveCol[${bi}];
  uniform int liveN;
  uniform float liveOn;
  uniform sampler2D dustMap;
  uniform float dustOn;
`,Oy=`
  if (liveOn > 0.0 && liveN > 0) {
    vec3 glow = vec3(0.0);
    float far = min(dist, 3000.0);
    for (int i = 0; i < ${bi}; i++) {
      if (i >= liveN) break;
      // the point of its line nearest this ray, then the light a point there scatters along the ray (as the city's)
      vec3 ax = liveDir[i].xyz, oc = camPos - livePos[i].xyz;
      float b = dot(dir, ax), d0 = dot(dir, oc), e0 = dot(ax, oc);
      float along = clamp((e0 - b * d0) / max(1.0 - b * b, 1e-4), 0.0, liveDir[i].w);
      vec3 to = ax * along - oc;
      float s0 = dot(to, dir), hh = sqrt(max(dot(to, to) - s0 * s0, 0.0) + livePos[i].w * livePos[i].w);
      float I = (atan((far - s0) / hh) + atan(s0 / hh)) / hh;
      float r = hh / liveCol[i].w, y = livePos[i].y + ax.y * along;
      glow += liveCol[i].rgb * I / (1.0 + r * r) * max(density * exp(-(y - fogBase) * k), 0.0016);
    }
    // where destruction's dust hangs on this pixel the air holds more to light
    float dusty = dustOn > 0.0 ? texture2D(dustMap, uv).a : 0.0;
    outCol += glow * liveOn * 4.0 * (1.0 + 1.5 * dusty);
  }
`,vh=4,Pu=32,ky=10,xh=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],Yo=1.125,Iu=n=>Math.min(1700,Math.max(320,n*.85));function wh(n){return 320*Math.pow(Yo,Math.round(Math.log(Iu(n)/320)/Math.log(Yo)))}function zy(n){return Iu(n)/Math.sqrt(Yo)}const yh=(n,e,t)=>{const i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function Hy(n,e){return yh(0,.09,n)*(1-.82*yh(.28,.85,n))*(1-Math.max(0,Math.min(1,e)))}const Gy="void main() { gl_Position = vec4(position.xy, 1.0, 1.0); }",Vy=`
  uniform highp sampler2D tDepth;
  uniform highp sampler2D tShadow;
  uniform vec2 uRes;
  uniform mat4 uShadowMat;
  uniform mat4 projInv;
  uniform mat4 viewInv;
  uniform float density;
  uniform float fogBase;
  uniform float fogHeight;
  uniform float uAir;
  uniform float uAirHeight;
  uniform float uCover;
  uniform int uSteps;
  // three packs a shadow map's depth into RGBA
  float unpackDepth(vec4 v) { return dot(v, vec4(255.0 / 256.0, 255.0 / 65536.0, 255.0 / 16777216.0, 1.0 / 16777216.0)); }
  int order(ivec2 p) {
    int i = (p.x & 3) + 4 * (p.y & 3);
    ${xh.slice(0,15).map((n,e)=>`if (i == ${e}) return ${n};`).join(" ")}
    return ${xh[15]};
  }
  void main() {
    // this pixel's one texel of the frame's depth, and the ray to it
    ivec2 ds = textureSize(tDepth, 0);
    ivec2 tx = min(ivec2(gl_FragCoord.xy / uRes * vec2(ds)), ds - 1);
    float depth = texelFetch(tDepth, tx, 0).r;
    vec4 view = projInv * vec4((vec2(tx) + 0.5) / vec2(ds) * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    vec3 cam = viewInv[3].xyz, ray = (viewInv * vec4(view.xyz / view.w, 1.0)).xyz - cam;
    float dist = length(ray);
    vec3 dir = ray / max(dist, 1e-3);
    gl_FragColor = vec4(0.0, 0.0, 0.0, log2(1.0 + dist));
    // the part of it worth asking: inside the shadow map's box (its sides drawn in to uCover), under the air's top
    vec3 q0 = (uShadowMat * vec4(cam, 1.0)).xyz, qd = mat3(uShadowMat) * dir;
    vec3 hs = vec3(uCover, uCover, 0.5);
    vec3 inv = 1.0 / mix(qd, vec3(1e-9), lessThan(abs(qd), vec3(1e-9)));
    vec3 a = (0.5 - hs - q0) * inv, b = (0.5 + hs - q0) * inv;
    vec3 lo = min(a, b), hi = max(a, b);
    float t0 = max(max(lo.x, lo.y), max(lo.z, 0.0)), t1 = min(min(hi.x, hi.y), min(hi.z, dist));
    float top = fogBase + 4.5 * max(fogHeight, uAirHeight);
    if (abs(dir.y) > 1e-5) { float tt = (top - cam.y) / dir.y; if (dir.y > 0.0) t1 = min(t1, tt); else t0 = max(t0, tt); }
    else if (cam.y > top) return;
    if (t1 - t0 < 0.5) return;
    float k = 1.0 / max(fogHeight, 1.0), ka = 1.0 / uAirHeight, h0 = cam.y - fogBase;
    float dt = (t1 - t0) / float(uSteps);
    float t = t0 + dt * (float(order(ivec2(gl_FragCoord.xy))) + 0.5) / 16.0;
    vec3 sum = vec3(0.0);
    for (int i = 0; i < ${Pu}; i++) {
      if (i >= uSteps) break;
      vec3 q = q0 + qd * t;
      float h = h0 + dir.y * t;
      // the haze here, and what of its light is left after the haze between it and the eye (the fog's own integral)
      float e = exp(-h * k), dh = dir.y * t;
      float through = exp(-density * (abs(dh) < 0.01 ? e * t : (exp(-h0 * k) - e) / (k * dh) * t));
      vec2 off = abs(q.xy - 0.5) / uCover;
      float edge = (1.0 - smoothstep(0.66, 1.0, max(off.x, off.y))) * smoothstep(0.0, 0.05, q.z) * (1.0 - smoothstep(0.8, 1.0, q.z));
      float dark = q.z - 0.0008 > unpackDepth(texture2D(tShadow, q.xy)) ? 1.0 : 0.0;
      float air = uAir * exp(-max(h, 0.0) * ka);
      sum += vec3(density * e * dark, air * (1.0 - dark), air * dark) * through * edge;
      t += dt;
    }
    // of all the light the fog gives this ray: a share, so where a near thing's edge takes a far thing's number it is still a sane one
    float whole = 1.0 - exp(-density * max(abs(dir.y * dist) < 0.01 ? exp(-h0 * k) * dist : (exp(-h0 * k) - exp(-(h0 + dir.y * dist) * k)) / (k * dir.y), 0.0));
    gl_FragColor.rgb = clamp(sum * dt / vec3(max(whole, 1e-4), 1.0, 1.0), 0.0, 1.0);
  }
`,Wy=`
  uniform highp sampler2D tMarch;
  void main() {
    ivec2 p = ivec2(gl_FragCoord.xy), top = textureSize(tMarch, 0) - 1;
    vec4 c = texelFetch(tMarch, p, 0);
    vec3 s = vec3(0.0); float w = 0.0;
    for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
      vec4 v = texelFetch(tMarch, clamp(p + ivec2(i, j), ivec2(0), top), 0);
      float k = (abs(i) == 2 ? 0.5 : 1.0) * (abs(j) == 2 ? 0.5 : 1.0);
      // another surface's air is another ray: half as much weight at a quarter nearer or farther
      float dz = (v.a - c.a) * 3.0;
      k /= 1.0 + dz * dz * dz * dz;
      s += v.rgb * k; w += k;
    }
    gl_FragColor = vec4(s / w, c.a);
  }
`;class Xy extends Dt{constructor(e,t,i){super("ShaftsPass"),this.view=e,this.fog=t,this.needsSwap=!1,this.needsDepthTexture=!0,this.steps=i;const s=(r,a)=>new at({vertexShader:Gy,fragmentShader:r,uniforms:a,blending:bt,depthTest:!1,depthWrite:!1});this.marchMat=s(Vy,{tDepth:{value:null},tShadow:{value:null},uRes:{value:new K(1,1)},uShadowMat:{value:new Ve},projInv:{value:null},viewInv:{value:null},density:{value:0},fogBase:{value:0},fogHeight:{value:60},uAir:{value:qy},uAirHeight:{value:Yy},uCover:{value:.5},uSteps:{value:i}}),this.blurMat=s(Wy,{tMarch:{value:this.march.texture}}),this.fullscreenMaterial=this.marchMat}march=new ct(1,1,{depthBuffer:!1,type:Pi,minFilter:dt,magFilter:dt});out=this.march.clone();marchMat;blurMat;ran=0;steps;amount=0;setDepthTexture(e){this.marchMat.uniforms.tDepth.value=e}setSize(e,t){const i=Math.max(1,Math.ceil(e/vh)),s=Math.max(1,Math.ceil(t/vh));this.march.setSize(i,s),this.out.setSize(i,s),this.marchMat.uniforms.uRes.value.set(i,s),this.fog.get("shaftRes").value.set(i,s)}render(e){const t=this.view,i=t.shadow.map,s=i&&this.steps>0?this.amount:0;if(this.fog.get("shaftOn").value=s,!i||s<=0&&this.ran>=ky)return;this.ran++;const r=this.marchMat.uniforms;r.tShadow.value=i.texture,r.uShadowMat.value.copy(t.shadow.matrix),r.projInv.value=t.projInv,r.viewInv.value=t.viewInv,r.density.value=t.density,r.fogBase.value=t.fogBase,r.fogHeight.value=t.fogHeight,r.uCover.value=Math.min(.5,t.cover),r.uSteps.value=Math.max(1,Math.min(Pu,Math.round(this.steps))),this.fullscreenMaterial=this.marchMat,e.setRenderTarget(this.march),e.render(this.scene,this.camera),this.fullscreenMaterial=this.blurMat,e.setRenderTarget(this.out),e.render(this.scene,this.camera),this.fog.get("shaftMap").value=this.out.texture}dispose(){this.march.dispose(),this.out.dispose(),this.marchMat.dispose(),this.blurMat.dispose(),super.dispose()}}const qy=.0024,Yy=170,Qy=2.2,Ky=`
  uniform highp sampler2D shaftMap;
  uniform vec2 shaftRes;
  uniform float shaftOn;
  uniform vec3 shaftShade;
  uniform vec3 shaftSun;
  uniform float shaftDim;
  vec3 shaftAt(vec2 uv, float d) {
    vec2 g = uv * shaftRes - 0.5, b = floor(g), u = g - b;
    vec3 s = vec3(0.0);
    float z = log2(1.0 + d), w = 0.0;
    for (int i = 0; i < 4; i++) {
      ivec2 o = ivec2(i & 1, i >> 1);
      vec4 v = texelFetch(shaftMap, clamp(ivec2(b) + o, ivec2(0), ivec2(shaftRes) - 1), 0);
      vec2 l = mix(1.0 - u, u, vec2(o));
      float dz = v.a - z, k = (l.x * l.y + 1e-3) / (1e-3 + dz * dz);
      s += v.rgb * k; w += k;
    }
    return s / w;
  }
`,jy=`
  vec3 shaftGlow = vec3(0.0);
  if (shaftOn > 0.0) {
    vec3 shaft = shaftAt(uv, dist);
    // the haze in shadow keeps the sky's light and loses the sun's: darker and bluer, the warm side gone with it
    outCol -= max(col - fogColor * shaftShade, 0.0) * min(thick, f) * min(shaft.x * shaftOn, 1.0);
    // the thin air dims what is behind it, lit or not (the sky's picture has its own air in it: less, higher up), and
    // gives back only where the sun reaches it: strongest looking toward the sun (a Henyey-Greenstein lobe, 1 straight at
    // it), faint from the side. The square of the lit share is not physics: a ray half in shadow gives a quarter, so the
    // lanes between the shafts read as dark at a phone's size where the honest sum was an even glow
    float cs = dot(dir, sunDir);
    float air = shaft.y + shaft.z, share = shaft.y / max(air, 1e-4);
    outCol = max(outCol, 0.0) * exp(-shaftDim * (1.0 - 0.7 * smoothstep(0.0, 0.3, dir.y)) * air * shaftOn);
    shaftGlow = shaftSun * (0.01 + 0.99 * 0.042875 / pow(1.4225 - 1.3 * cs, 1.5)) * shaft.y * share * share * shaftOn;
    // less of it over what is far, the sky and the bank: they have their own light, and a whole sky of it was a wash
    shaftGlow *= 1.0 - 0.6 * smoothstep(500.0, 2500.0, dist);
  }
`,Zy="outCol += shaftGlow;";function B1(n,e,t,i,s,r=6){const a=(i>=0?1:-1)/Math.max(Math.abs(i),1e-5),o=(s>=0?1:-1)/Math.max(Math.abs(s),1e-5);let l=0;for(let c=0;c<r;c++){const h=e+i*(l+.5),u=t+s*(l+.5);let d=l;for(const f of n){if(h<f[0]||h>f[2]||u<f[1]||u>f[3])continue;const g=((i>=0?f[2]:f[0])-e)*a,v=((s>=0?f[3]:f[1])-t)*o;d=Math.max(d,Math.min(g,v))}if(d<=l+.25)break;l=d}return l}const In=3,en=48,Jy=.8,Lu=1.2,Qo=.35,U1=1/(Lu*Qo)+.3;class $y{constructor(e){this.cell=e,this.texel=e/In}data=new Uint8Array(en*en);ox=0;oy=0;texel;live=!1;v=new Float32Array(en*en);was=new Float32Array(en*en);goal=new Uint8Array(en*en);oi=NaN;oj=NaN;key="";update(e,t,i,s){const r=en,a=r/In,o=this.cell,l=Math.round(t/o),c=Math.round(i/o);let h=!1;if(!(Math.abs(l-this.oi-a/2)<=3&&Math.abs(c-this.oj-a/2)<=3)){const m=l-a/2,p=c-a/2;if(Number.isFinite(this.oi)){const A=(m-this.oi)*In,y=(p-this.oj)*In,x=new Float32Array(r*r);for(let T=0;T<r;T++)for(let b=0;b<r;b++){const R=b+A,P=T+y;R>=0&&R<r&&P>=0&&P<r&&(x[T*r+b]=this.v[P*r+R])}this.v=x}this.oi=m,this.oj=p,this.ox=m*o-this.texel,this.oy=p*o-this.texel,h=!0}const u=e.map(m=>m.join(",")).sort().join(" ");if(u!==this.key||h){this.key=u,this.goal.fill(0);for(const p of e)for(let A=Math.ceil(p[1]/o-1e-6);A<=Math.floor(p[3]/o+1e-6);A++)for(let y=Math.ceil(p[0]/o-1e-6);y<=Math.floor(p[2]/o+1e-6);y++){const x=(y-this.oi)*In,T=(A-this.oj)*In;for(let b=0;b<In;b++)for(let R=0;R<In;R++){const P=x+R,S=T+b;P>=0&&P<r&&S>=0&&S<r&&(this.goal[S*r+P]=1)}}let m=!1;for(let p=0;p<r*r&&!m;p++)m=this.v[p]>0;if(!m)for(let p=0;p<r*r;p++)this.v[p]=this.goal[p];this.live=!0}if(!this.live)return h;const d=this.v,f=this.was,g=Math.max(0,s);f.set(d);let v=!1;for(let m=0;m<r;m++)for(let p=0;p<r;p++){const A=m*r+p,y=this.goal[A],x=f[A];if(x===y)continue;const T=p>0?f[A-1]:0,b=p<r-1?f[A+1]:0,R=m>0?f[A-r]:0,P=m<r-1?f[A+r]:0,S=y?Math.min(1,x+g*Jy*Math.max(T,b,R,P,Qo)):Math.max(0,x-g*Lu*Math.max(1-Math.min(T,b,R,P),Qo));d[A]=S,S!==y&&(v=!0)}this.live=v;for(let m=0;m<r*r;m++)this.data[m]=Math.round(d[m]*255);return!0}sample(e,t){const i=en,s=(e-this.ox)/this.texel,r=(t-this.oy)/this.texel,a=Math.floor(s),o=Math.floor(r),l=s-a,c=r-o,h=(u,d)=>this.data[Math.min(i-1,Math.max(0,d))*i+Math.min(i-1,Math.max(0,u))]/255;return(h(a,o)*(1-l)+h(a+1,o)*l)*(1-c)+(h(a,o+1)*(1-l)+h(a+1,o+1)*l)*c}}const Kn=Math.PI/180,_i=Math.PI*2,Ko=n=>(n%_i+_i)%_i;function Bu(n,e,t){const i=Math.sin(t)*Math.sin(e)+Math.cos(t)*Math.cos(e)*Math.cos(n),s=-Math.cos(e)*Math.sin(n),r=Math.cos(t)*Math.sin(e)-Math.sin(t)*Math.cos(e)*Math.cos(n);return{alt:Math.asin(Math.max(-1,Math.min(1,i))),az:Ko(Math.atan2(s,r)),hour:Ko(n+Math.PI)/_i*24}}function F1(n,e,t){const i=n/864e5+24405875e-1-2451545,s=(280.46+.9856474*i)*Kn,r=(357.528+.9856003*i)*Kn,a=s+(1.915*Math.sin(r)+.02*Math.sin(2*r))*Kn,o=(23.439-4e-7*i)*Kn,l=Math.atan2(Math.cos(o)*Math.sin(a),Math.cos(a)),c=Math.asin(Math.sin(o)*Math.sin(a)),h=(280.46062+360.98564737*i+t)*Kn;let u=Ko(h-l);return u>Math.PI&&(u-=_i),Bu(u,c,e*Kn)}function Ah(n,e){const t=Math.abs(e)<5?e<0?-5:5:e;return{...Bu((n-12)/24*_i,0,t*Kn),hour:n}}function N1(n){const e=Math.round(n.alt/Kn),t=["north","northeast","east","southeast","south","southwest","west","northwest"][Math.round(n.az/_i*8)%8];return e<-6?"night":e<=0?n.hour<12?"first light":"dusk":`sun ${e}° up in the ${t}`}class Mh extends Dt{constructor(e,t){super("VisibilityPass"),this.objects=e,this.show=t,this.needsSwap=!1}render(){for(const e of this.objects)e.visible=this.show?e.userData.wasVisible??!0:(e.userData.wasVisible=e.visible,!1)}}class e1 extends Dt{constructor(e,t,i){super("DustPass"),this.dust=e,this.cam=t,this.after=i,this.needsSwap=!1,this.needsDepthTexture=!0,this.fullscreenMaterial=new at({uniforms:{tDust:{value:this.rt.texture}},vertexShader:"varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:"uniform sampler2D tDust; varying vec2 vUv; void main() { gl_FragColor = texture2D(tDust, vUv); }",blending:ts,blendSrc:$n,blendDst:Ei,blendSrcAlpha:Zo,blendDstAlpha:$n,depthTest:!1,depthWrite:!1,transparent:!0})}rt=new ct(1,1,{depthBuffer:!1});depth=null;clear=new De;get drawn(){return this.any?this.rt.texture:null}any=!1;setDepthTexture(e){this.depth=e}setSize(e,t){this.rt.setSize(Math.max(1,e>>1),Math.max(1,t>>1))}render(e,t){let i=!1;if(this.dust.traverse(a=>{a!==this.dust&&a.visible&&(i=!0)}),this.any=i,this.after?.(this.drawn),!i)return;this.dust.userData.soft={depth:this.depth,w:this.rt.width,h:this.rt.height,near:this.cam.near,far:this.cam.far};const s=e.getClearAlpha();e.getClearColor(this.clear),e.setRenderTarget(this.rt),e.setClearColor(0,0),e.clear(!0,!1,!1),e.render(this.dust,this.cam),e.setClearColor(this.clear,s),e.setRenderTarget(t);const r=e.autoClear;e.autoClear=!1,e.render(this.scene,this.camera),e.autoClear=r}}class Sh extends Dt{constructor(e,t){super("LayerPass"),this.cam=e,this.on=t,this.needsSwap=!1}render(){this.on?this.cam.layers.enable(ih):this.cam.layers.disable(ih)}}function O1(n,e){return n==="chill"||n==="party"||n==="rave"?n:e?"chill":/Mobi|Android|iPhone|iPad/.test(navigator.userAgent)?"party":"rave"}const t1=200,n1=700,i1=30;class s1 extends ni{constructor(e,t,i){super("HeightFogEffect",`
      uniform vec4 fogLightPos[${tn}];
      uniform vec4 fogLightCol[${tn}];
      uniform vec4 fogLightDir[${tn}];
      uniform int fogLightN;
      uniform float fogLightsOn;
      uniform vec3 fogColor;
      uniform vec3 fogSunColor;
      uniform vec3 sunDir;
      uniform float density;
      uniform float fogBase;
      uniform float fogHeight;
      uniform mat4 projInv;
      uniform mat4 viewInv;
      uniform vec2 rangeFocus;
      uniform float rangeEnd;
      uniform lowp sampler2D edgeMap;
      uniform vec2 edgeOrigin;
      uniform float edgeTexel;
      uniform float edgeOn;
      uniform float edgeStorm;
      uniform float edgeWidth;
      uniform float edgeTime;
      uniform float edgeClear;
      uniform vec3 bankDark;
      uniform vec3 bankLit;
      uniform vec3 veilCol;
      ${_y}
      ${Ky}
      ${Ny}
      // the Hoskins hash (a sin hash loses its precision at world coordinates: facade.ts) and a value-noise fbm
      float eHash(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      float eNoise(vec2 p) {
        vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
        return mix(mix(eHash(i), eHash(i + vec2(1.0, 0.0)), u.x), mix(eHash(i + vec2(0.0, 1.0)), eHash(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      float eFbm(vec2 p) { float a = 0.5, s = 0.0; for (int o = 0; o < 4; o++) { s += a * eNoise(p); p = p * 2.03 + vec2(17.1, 5.3); a *= 0.5; } return s; }
      // the loaded ground as a field (render/edge.ts EdgeField, whose sample() is this read): a texel a third of a square,
      // 1 loaded, read bilinearly by hand (a GPU's own filter has 8 bits of weight: steps of 3 m across a texel, bands
      // in the cloud). 0.5 lies on a straight edge and rounds a corner; a square that comes or goes moves its texels a
      // little a frame, each by its neighbours, so the line rolls across it. q is three's ground (x, z): the sim's y is −z
      float eTex(ivec2 t) { return texelFetch(edgeMap, clamp(t, ivec2(0), ivec2(${en-1})), 0).r; }
      float eField(vec2 q) {
        vec2 g = (vec2(q.x, -q.y) - edgeOrigin) / edgeTexel, b = floor(g), u = g - b;
        ivec2 t = ivec2(b);
        return mix(mix(eTex(t), eTex(t + ivec2(1, 0)), u.x), mix(eTex(t + ivec2(0, 1)), eTex(t + ivec2(1, 1)), u.x), u.y);
      }
      // how deep (metres) a ground point is inside the loaded ground, negative outside: the field's own slope across a
      // straight edge is one texel, so it reads true to half a texel either way and is level past that (the bank's band
      // inside the edge, edgeWidth and its noise, fits in the half)
      float inLoaded(vec2 q) { return (eField(q) - 0.5) * edgeTexel; }
      // the bank over one pixel for an outline. A wall of cloud stands on the outline, EDGE_TOP metres high with a ragged
      // top, and a deck of cloud lies beyond it; inside, it thickens over edgeWidth from the outline. A surface the eye
      // sees is asked where it stands; the sky (nothing drawn: past the far plane, or up) is asked where the ray comes down
      // to sea level. Either is asked whether the ray passes under the wall's top on its way, if it ends past the outline.
      // One model for both, so nothing changes where the far plane cuts the ground. x: the wall's cover, y: how far along
      // the ground it stands; z: the cover where the ray ends (the deck, or the thickening inside), w: how far that is
      vec4 edgeCloud(vec3 camPos, vec3 dir, bool sky, vec2 at) {
        float hl = max(length(dir.xz), 1e-5), slope = dir.y / hl;
        vec2 hd = dir.xz / hl;
        float reach = sky ? (dir.y < -1e-4 ? camPos.y / -slope : 1e9) : length(at - camPos.xz);
        vec2 land = sky ? camPos.xz + hd * min(reach, 1e5) : at;
        vec4 c = vec4(0.0, 0.0, 0.0, min(reach, 1e5));
        float inside = -1.0;
        if (!sky || reach < 1e5) {
          inside = inLoaded(land);
          // the noise rolls the bank's line inward only: at the outline the cover is whole, as the wall's behind it is
          // (rolled both ways it was a third there in places, and the wall's foot drew a line across the ground)
          float n = edgeStorm > 0.0 ? edgeStorm * (eFbm(land / 420.0 + edgeTime * vec2(0.012, 0.007)) - 1.0) : 0.0;
          c.z = 1.0 - smoothstep(0.0, edgeWidth, inside + n * edgeWidth * 0.6);
          // never over loaded ground round the kaiju: the bank is where the world ends, and the kaiju is never there
          if (inside > 0.0) c.z *= smoothstep(edgeClear, edgeClear * 2.0, length(land - rangeFocus));
        }
        if (sky || inside < 0.0) {
          // The ray's way over the ground, marched at 0.4 of a texel: past where it leaves the loaded ground it gathers cloud,
          // by how deep in what is not loaded it runs and for how far, and the cover stands where it was gathered. Straight
          // out of the ground that is a wall a few hundred metres past the outline. Along the side of a missing square it
          // gathers slowly, so the wall runs on into the distance as a side does: taken as one whole wall at the first exit,
          // it stood at the square's corner in one pixel and kilometres back in the next, and the bank ended in a straight
          // upright line (2026-12-24, over Dulles).
          // An eye outside the loaded ground looks for the wall past what it looks over; one that never comes to loaded ground
          // sees only the deck. Cloud whose outline is close to the eye fades out rather than fill the view: a camera on or
          // past the outline would otherwise stand in it, the whole sky storm, and flip as it crossed
          float rag = edgeStorm > 0.0 ? mix(0.5, eFbm(hd * 2.2 + edgeTime * 0.003), edgeStorm) : 0.5;
          float top = ${n1.toFixed(1)} * (0.55 + 0.9 * rag), st = 0.4 * edgeTexel;
          float t0 = 0.0, f0 = eField(camPos.xz) - 0.5, d0 = 0.0, near = 0.0, clear = 1.0, sum = 0.0;
          bool been = f0 >= 0.0;
          for (int i = 1; i <= ${i1}; i++) {
            float t1 = float(i) * st, f1 = eField(camPos.xz + hd * t1) - 0.5, d1 = 0.0;
            // billows, by place and height, or a bank seen end on is a post
            if (f1 < 0.0) { float h1 = camPos.y + slope * t1; d1 = smoothstep(0.0, 0.4, -f1 * (0.3 + 1.4 * mix(0.5, eNoise((camPos.xz + hd * t1 + h1 * vec2(1.1, -0.9)) / 380.0 + edgeTime * vec2(0.012, 0.007)), edgeStorm))); }
            if (f1 >= 0.0) been = true;
            // where this stretch began, by a secant: along a ray the field is a parabola a texel
            else if (f0 >= 0.0) near = smoothstep(80.0, 320.0, mix(t0, t1, f0 / (f0 - f1)));
            if (been && d0 + d1 > 0.0) {
              // the middle of what this step gathers, by its thicker end
              float t = min(mix(t0, t1, (d0 + 2.0 * d1) / (3.0 * (d0 + d1))), reach);
              // thin cloud is low cloud: the bank slopes down to where it ends
              float to = top * (0.15 + 0.85 * 0.5 * (d0 + d1));
              float w = clear * near * (1.0 - smoothstep(to * 0.5, to, camPos.y + slope * t)) * (1.0 - exp(-(d0 + d1) * 0.5 * max(min(t1, reach) - t0, 0.0) / 200.0));
              sum += w * t; clear -= w;
            }
            if (clear < 0.02 || t1 >= reach) break;
            t0 = t1; f0 = f1; d0 = d1;
          }
          if (clear < 1.0) c.xy = vec2(1.0 - clear, sum / (1.0 - clear));
        }
        return c;
      }
      void mainImage(const in vec4 inputColor, const in vec2 uv, const in float depth, out vec4 outputColor) {
        vec4 clip = vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
        vec4 view = projInv * clip; view /= view.w;
        vec4 world = viewInv * view;
        vec3 camPos = viewInv[3].xyz;
        vec3 ray = world.xyz - camPos;
        float dist = length(ray);
        vec3 dir = ray / max(dist, 0.001);
        // integrate exp(-(h - base)/H) along the ray analytically
        float h0 = camPos.y - fogBase, h1 = world.y - fogBase;
        float k = 1.0 / max(fogHeight, 1.0);
        float dh = h1 - h0;
        float integral = abs(dh) < 0.01 ? exp(-h0 * k) * dist : (exp(-h0 * k) - exp(-h1 * k)) / (k * dh) * dist;
        float f = 1.0 - exp(-density * max(integral, 0.0));
        f = clamp(f, 0.0, 0.97);
        float thick = f;
        // the draw radius (ADR-0015): past it nothing is drawn, so the haze must be whole by then. Measured on the
        // ground from the kaiju (or the helicopter's point), not from the eye: the world is loaded round the kaiju. The
        // sky (and anything past the far plane: depth 1) takes a band at the horizon instead, so the hazed ground
        // meets a hazed horizon, not a sky that starts where the city stops
        if (rangeEnd > 0.0) {
          float r = depth >= 0.99999
            ? 1.0 - smoothstep(-0.01, 0.1, dir.y)
            : smoothstep(rangeEnd * 0.55, rangeEnd, length(world.xz - rangeFocus));
          f = max(f, r);
        }
        // sun-side scattering: fog toward the sun goes warm
        float sunAmt = pow(max(dot(dir, sunDir), 0.0), 8.0);
        vec3 col = mix(fogColor, fogSunColor, sunAmt);
        vec3 outCol = mix(inputColor.rgb, col, f);
        // the shadows in the haze and the sun's shafts through it (render/shafts.ts, ADR-0051); under the bank, which hides them
        ${jy}
        // the edge of the loaded world is weather (founder, 2026-10-11: "the visibility shrinks to a circle based on
        // minimum available distance. That sucks... rolling fog/cloud cover with loping perlin noise... more ominous"):
        // a bank of dark cloud that follows the loaded squares' own outline, its edge rolling with a drifting noise. The
        // sky takes it at the horizon in the directions where the ground ends within two kilometres
        if (edgeOn > 0.0) {
          bool sky = depth >= 0.99999;
          // squares that come or go move the field, and the bank with it, a little a frame (edge.ts): one outline, always
          vec4 bank = edgeCloud(camPos, dir, sky, world.xz);
          // the wall in front, what the ray ends on behind it
          float cloud = bank.x + (1.0 - bank.x) * bank.z;
          // billows: lit tops and dark bellies, slowly turning over; a storm's tone, darker than the haze. By the view's
          // direction, not the point's place: the sky's points are on the far plane, kilometres apart a pixel, and a noise
          // of them drew streaks; and the bank over the sea meets the bank in the sky with no seam
          // (the direction's own components: an angle from atan tore a seam where it wrapped). The plain haze (edgeStorm
          // 0, a setting) is the haze's own colour, no noise at all
          vec3 haze = mix(fogColor, fogSunColor, sunAmt * 0.5);
          vec3 tone = haze;
          if (edgeStorm > 0.0 && cloud > 0.0) {
            float billow = eFbm(dir.xz * 3.2 + vec2(dir.y * 7.0, -dir.y * 5.0) + edgeTime * vec2(0.004, -0.009));
            vec3 storm = mix(haze, mix(bankDark, bankLit, billow * billow), edgeStorm);
            // the storm's dark is near; far off it goes to the haze's tone, as the draw radius's haze takes everything there:
            // a wall past the radius is hazed as the ground in front of it is, and the deck meets the sky at the horizon in
            // the sky's own colour (from above the wall's top, the deck's dark met the sky in a hard line)
            vec2 fade = rangeEnd > 0.0 ? vec2(0.7, 1.5) * rangeEnd : vec2(2500.0, 7000.0);
            vec3 wallTone = mix(storm, haze, smoothstep(fade.x, fade.y, bank.y));
            vec3 endTone = mix(storm, haze, smoothstep(fade.x, fade.y, bank.w));
            tone = (bank.x * wallTone + (1.0 - bank.x) * bank.z * endTone) / max(cloud, 1e-4);
          }
          outCol = mix(outCol, tone, clamp(cloud, 0.0, 1.0));
          f = max(f, cloud);
        }
        // rain, snow and sand in the air between (render/precip.ts, ADR-0067)
        if (uVeil.x + uVeil.y + uVeil.z > 0.002) {
          float v = veil(camPos, dir, dist);
          outCol = mix(outCol, veilCol, v);
          f = max(f, v);
        }
        ${Zy}
        // the city's lights in the air: for each light near the camera, the light it scatters toward the eye along this
        // ray, integrated in closed form — the integral of 1 / (h² + (s − s0)²) from the eye to the surface is
        // (atan((t − s0) / h) + atan(s0 / h)) / h — weighted by the haze at the light's height, a lamp's downward cone,
        // a car beam's forward one. lights.ts picks the list; ADR-0008 says why it is not a ray march.
        if (fogLightsOn > 0.01) {
          vec3 ins = vec3(0.0);
          float tEnd = min(dist, 1500.0);
          for (int i = 0; i < ${tn}; i++) {
            if (i >= fogLightN) break;
            vec3 Lp = fogLightPos[i].xyz;
            if (fogLightCol[i].w > 2.5) {
              // a beam in the air (ADR-0045): a cylinder of light from Lp along the unit axis fogLightDir.xyz, as long as
              // its w and as wide as the position's w. What it adds is the length of this ray's chord through it, which
              // is nothing at its rim and most through its middle (a soft edge for free), thinning toward its far end.
              // It does not ask for haze: a searchlight shows in clear air
              vec3 ax = fogLightDir[i].xyz;
              float R = fogLightPos[i].w, Ln = fogLightDir[i].w;
              vec3 oc = camPos - Lp;
              float da = dot(dir, ax), oa = dot(oc, ax);
              vec3 dp = dir - ax * da, op = oc - ax * oa;
              float qa = dot(dp, dp), qb = dot(dp, op), qc = dot(op, op) - R * R;
              float disc = qb * qb - qa * qc;
              if (qa > 1e-6 && disc > 0.0) {
                float sq = sqrt(disc), t0 = max((-qb - sq) / qa, 0.0), t1 = min((-qb + sq) / qa, min(dist, 12000.0));
                if (abs(da) > 1e-5) {
                  float ta = -oa / da, tb = (Ln - oa) / da;
                  t0 = max(t0, min(ta, tb)); t1 = min(t1, max(ta, tb));
                } else if (oa < 0.0 || oa > Ln) t1 = t0;
                if (t1 > t0) {
                  float along = clamp((oa + da * (t0 + t1) * 0.5) / Ln, 0.0, 1.0);
                  float thin = (1.0 - along) * (1.0 - along) * smoothstep(0.0, 0.02, along);
                  // the chord over the width, to the power 1.6: a beam seen from the side is brightest along its
                  // middle and gone well before its rim; seen along itself it is brighter, to a point
                  float core = min((t1 - t0) / (2.0 * R), 4.0);
                  ins += fogLightCol[i].rgb * pow(core, 1.6) * thin * 0.035;
                }
              }
              continue;
            }
            vec3 OL = Lp - camPos;
            float s0 = dot(OL, dir);
            // a landmark's glow (an every-way light with a long reach) comes off a surface metres across: its halo is as
            // wide as that, never a point's spike on the face it stands in
            float kindL = fogLightCol[i].w;
            float hh = max(length(OL - dir * s0), kindL > 0.5 && kindL < 1.5 ? max(0.25, fogLightPos[i].w * 0.08) : 0.25);
            float I = (atan((tEnd - s0) / hh) + atan(s0 / hh)) / hh;
            vec3 P = camPos + dir * clamp(s0, 0.0, tEnd);
            vec3 v = normalize(P - Lp);
            float kind = fogLightCol[i].w;
            float cone = kind < 0.5 ? mix(0.12, 1.0, smoothstep(0.25, 0.9, -v.y)) : kind < 1.5 ? 1.0 : smoothstep(0.82, 0.97, dot(v, fogLightDir[i].xyz)) * 3.0;
            float sigma = max(density * exp(-(Lp.y - fogBase) * k), 0.0012) * (1.0 + 2.0 * f);
            ins += fogLightCol[i].rgb * I * cone * sigma;
          }
          outCol += ins * fogLightsOn * 4.0;
        }
        // the breath and the fires in the air (render/airlights.ts)
        ${Oy}
        outputColor = vec4(outCol, inputColor.a);
      }
    `,{attributes:on.DEPTH,blendFunction:We.SRC,uniforms:new Map([["fogColor",new q(new De(10466504))],["fogSunColor",new q(new De(16767400))],["sunDir",new q(new D(0,1,0))],["density",new q(.0025)],["fogBase",new q(0)],["fogHeight",new q(60)],["projInv",new q(e.projectionMatrixInverse)],["viewInv",new q(e.matrixWorld)],["fogLightPos",new q(t.pos)],["fogLightCol",new q(t.col)],["fogLightDir",new q(t.dir)],["fogLightN",new q(0)],["fogLightsOn",new q(0)],["rangeFocus",new q(new K)],["rangeEnd",new q(0)],["edgeMap",new q(null)],["edgeOrigin",new q(new K)],["edgeTexel",new q(2e3/In)],["edgeOn",new q(0)],["edgeStorm",new q(1)],["edgeWidth",new q(t1)],["edgeClear",new q(40)],["edgeTime",new q(0)],["bankDark",new q(new De)],["bankLit",new q(new De)],["veilCol",new q(new De)],["uVeil",new q(new Ie(0,0,0,900))],["uVeilAt",new q(new Ie)],["uCloudMap",new q(Fn.uCloudMap.value)],["livePos",new q(i.pos)],["liveDir",new q(i.dir)],["liveCol",new q(i.col)],["liveN",new q(0)],["liveOn",new q(0)],["dustMap",new q(null)],["dustOn",new q(0)],["shaftMap",new q(null)],["shaftRes",new q(new K(1,1))],["shaftOn",new q(0)],["shaftShade",new q(new D(.42,.5,.62))],["shaftSun",new q(new De(0,0,0))],["shaftDim",new q(.5)]])})}}function r1(n){return n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  gl_Position.z = gl_Position.w;`)},n.depthWrite=!1,n}class k1{constructor(e,t,i,s){this.renderer=e,this.scene=t,this.camera=i,this.hour=s.hour,this.weather=jc(s.fog),this.target={...this.weather},this.weatherKind=Kc(s.fog),this.dome=new xi(s.knobs.sky.w,s.knobs.sky.h,s.knobs.sky.steps),this.sky=new gy(this.dome),this.precip=new Sy(s.knobs.drops,this.fogLights),this.bolt=new Py(this.precip.shared),this.precip.scene.add(this.bolt.mesh),this.sky.scale.setScalar(2e4),t.add(this.sky,this.sun,this.hemi),this.sunSprite=new Ct(new dl(120,16,16),r1(new ol({color:16773840}))),this.sunSprite.frustumCulled=!1,t.add(this.sunSprite);const r=s.knobs;if(this.knobs=r,this.sun.castShadow=r.shadows>0,this.sun.shadow.mapSize.set(Math.max(256,r.shadows),Math.max(256,r.shadows)),this.sun.shadow.camera.near=10,this.sun.shadow.camera.far=1600,this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.6,e.shadowMap.enabled=this.sun.castShadow,e.shadowMap.type=s.tier==="rave"?bh:jo,this.env=new wy(e,this.sky,r.sky.env),this.composer=new Ix(e,{multisampling:0}),this.composer.addPass(new Al(t,i)),this.passes.push("render"),r.ssao){const l=new uy(t,i,{resolutionScale:.75});this.composer.addPass(new Mh(this.overlay,!1)),this.composer.addPass(new Sh(i,!1)),this.composer.addPass(l),this.composer.addPass(new Sh(i,!0)),this.composer.addPass(new Mh(this.overlay,!0));const c=new $w(i,l.texture,{blendFunction:We.MULTIPLY,samples:s.tier==="rave"?16:9,rings:4,distanceThreshold:.6,distanceFalloff:.1,rangeThreshold:.02,rangeFalloff:.01,luminanceInfluence:.6,radius:.08,intensity:1.6,bias:.02,fade:.01,resolutionScale:.75});this.composer.addPass(new Ya(i,c)),this.passes.push("normals","ssao")}this.composer.addPass(new e1(this.dustScene,i,l=>{const c=this.fog.uniforms;c.get("dustOn").value=l?1:0,l&&(c.get("dustMap").value=l)})),this.passes.push("dust"),this.fog=new s1(i,this.fogLights,this.live);const a=e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float");r.shafts>0&&r.shadows>0&&a&&(this.shaftView={projInv:i.projectionMatrixInverse,viewInv:i.matrixWorld,density:0,fogBase:0,fogHeight:60,shadow:this.sun.shadow,cover:.5},this.shafts=new Xy(this.shaftView,this.fog.uniforms,r.shafts),this.composer.addPass(this.shafts),this.passes.push("shafts")),this.composer.addPass(new Ya(i,this.fog)),this.passes.push("fog"),this.composer.addPass(new by(this.precip,i)),this.passes.push("precip");const o=[];r.bloom&&(this.bloom=new Cw({mipmapBlur:!0,intensity:s.tier==="rave"?.9:.6,luminanceThreshold:.88,luminanceSmoothing:.25,radius:.7}),this.bloomOwn=this.bloom.intensity,o.push(this.bloom),this.passes.push("bloom")),r.godrays&&(o.push(new Bw(i,this.sunSprite,{kernelSize:Ys.SMALL,density:.85,decay:.93,weight:.22,exposure:.16,samples:40,resolutionScale:.5,blur:!0})),this.passes.push("godrays")),o.push(new ay({offset:.3,darkness:.55})),o.push(new sy({mode:Yt.ACES_FILMIC})),this.passes.push("vignette","aces"),r.smaa&&(o.push(new Ww),this.passes.push("smaa")),o.push(this.classic),this.composer.addPass(new Ya(i,...o)),this.setHour(this.hour)}dome;sky;sun=new hp(16777215,3);hemi=new op(12571903,4866616,.6);sunSprite;composer;env;fog;sunDir=new D;hour;weather;weatherKind;target;precip;passes=[];overlay=[];dustScene=new Ci;fogLights={pos:Array.from({length:tn},()=>new Ie),col:Array.from({length:tn},()=>new Ie),dir:Array.from({length:tn},()=>new Ie)};setFogLights(e,t){const i=Math.min(e.n,tn);for(let s=0;s<i;s++)this.fogLights.pos[s].copy(e.pos[s]),this.fogLights.col[s].copy(e.col[s]),this.fogLights.dir[s].copy(e.dir[s]);this.fog.uniforms.get("fogLightN").value=i,this.fog.uniforms.get("fogLightsOn").value=t}knobs;setWeather(e,t=!1){this.weatherKind=Zc(e)?e:Kc(Number(e)||0),this.target={...Zc(e)?bu[e]:jc(Number(e)||0)},(t||!this.drawn)&&(Object.assign(this.weather,this.target),this.dustLies=this.target.sand,this.drawn?this.settle():this.applyLook())}look;lookEnv=[];skyT=0;veilAt=new K;drawn=0;storm=new Dy;bolt;boltDir=new D(0,1,0);moonDir=new D(0,1,0);onStrike=null;strikeTarget=null;softFlash=!1;city=1;cityNow=1;holdFlash=null;settle(){this.cityNow=this.city,this.applyLook(),this.dome.whole(this.renderer,this.cloudShape(),this.camera.position,this.look.day>0?this.sunDir:this.moonDir,this.skyT),this.env.now(this.lum()),this.scene.environment=this.env.texture,this.lookEnv=this.envKey(),this.scene.environmentIntensity=this.look.envI}lum(){const e=this.look,t=e.hemiSky;return e.hemiI*(.3*t[0]+.55*t[1]+.15*t[2])}envKey(){const e=this.look,t=this.weather;return[this.sunDir.x*2,this.sunDir.y*3,this.sunDir.z*2,t.cover,t.gloom,e.deck,t.fog,t.sand,...e.cloudSun,...e.fogColor]}cloudShape(){const e=this.weather,t=this.look.deck;return{cover:e.cover,deck:t,gloom:e.gloom,base:1250-450*t-180*t*e.gloom,thickness:720-100*t+700*t*e.gloom}}tick(e){const t=this.weather,i=Math.min(e,1);this.drawn||this.settle();const s=ax(t,this.target,i);this.dustLies+=(t.sand-this.dustLies)*(1-Math.exp(-i*(t.sand>this.dustLies?1/14:(1+5*t.rain)/60))),this.cityNow+=(this.city-this.cityNow)*(1-Math.exp(-i/2)),this.skyT=(this.skyT+i)%1e5;const r=ph(t,this.skyT),a=Fn.uCloudAt.value,o=(4+1.3*t.wind)*i/Su;a.x=(a.x-xn[0]*o)%100,a.y=(a.y-xn[1]*o)%100,this.veilAt.set((this.veilAt.x+xn[0]*r*i)%1800,(this.veilAt.y+xn[1]*r*i)%1800),this.lightning(i),this.applyLook();const l=this.skySeen();this.dome.update(this.renderer,i,l,this.cloudShape(),this.camera.position,this.look.day>0?this.sunDir:this.moonDir,this.skyT);const c=this.envKey();c.reduce((d,f,g)=>Math.max(d,Math.abs(f-(this.lookEnv[g]??9))),0)>(s?.05:.004)&&this.env.ask();const u=this.env.taken;this.env.update(i,this.lum(),t.cover>.05&&t.cover<.9),this.env.taken!==u&&(this.lookEnv=c),this.scene.environmentIntensity=this.look.envI*this.env.gain,this.precip.share=.3+.7*this.airHeat,this.precip.update(i,t,this.look,r,this.camera,this.look.sunI>0?this.sunDir:this.moonDir,this.flash,this.fog.uniforms.get("fogLightsOn").value),this.placed&&this.placeSun(...this.placed),this.drawn++}placed=null;flash=0;skySeen(){const e=this.camera,t=e.projectionMatrixInverse.elements,i=e.matrixWorld.elements;for(const s of[-1,0,1]){const r=s*t[0],a=t[5];if(i[1]*r+i[5]*a-i[9]>-.02)return!0}return!this.knobs.post}lightning(e){const t=this.storm;t.tick(e,this.weather.thunder*Math.min(1,this.weather.cover*1.2),this.softFlash)&&this.strike(),this.flash=this.holdFlash??t.flash;const i=t.now?Math.exp(-t.now.distance/5e3):1;this.bolt.glow(this.drawn<10?.005:(this.holdFlash!==null&&t.now?.ground?1:t.channel)*i)}strike(e){const t=this.camera.position,i=Math.random,s=e??(i()<.5?this.strikeTarget?.()??null:null),r=!!s||i()<.45,a=new D(0,0,-1).applyQuaternion(this.camera.quaternion),o=Math.atan2(a.z,a.x)+(i()-.5)*(r?1.6:5),l=r?900+i()*3200:1500+i()*6e3,c=s?.x??t.x+Math.cos(o)*l,h=s?.z??t.z+Math.sin(o)*l,u=s?.y??Math.min(0,t.y),d=this.cloudShape().base,f=Math.max(d+60,t.y+d*.4),g=Math.hypot(c-t.x,(r?u:f)-t.y,h-t.z),v=Math.max(.22,Math.min(1,1.15-g/5200))*(r?1:.7);this.storm.strike({x:c,y:u,z:h,top:f,ground:r,power:v,distance:g}),r&&this.bolt.set(Ry([c+(i()-.5)*500,f,h+(i()-.5)*500],[c,u,h],i)),this.boltDir.set(c-t.x,(u+f)/2-Math.min(t.y,u),h-t.z).normalize(),this.boltDir.y=Math.max(this.boltDir.y,.35),this.boltDir.normalize();const m=this.sky.material.uniforms.uBolt.value,p=new D(c-t.x,f-t.y,h-t.z).normalize();m.x=p.x,m.y=p.y,m.z=p.z,this.onStrike?.(g,c,r?u:f,h,v)}lat=37.77;sunAt=Ah(12,37.77);setHour(e){this.hour=e,this.setSun(Ah(e,this.lat))}setSun(e){this.sunAt=e,this.hour=e.hour;const t=Math.max(-.12,e.alt);this.sunDir.set(Math.sin(e.az)*Math.cos(t),Math.sin(t),-Math.cos(e.az)*Math.cos(t)).normalize();const i=e.az+Math.PI+.55,s=Math.max(.12,Math.min(1.1,-e.alt*.9+.12));this.moonDir.set(Math.sin(i)*Math.cos(s),Math.sin(s),-Math.cos(i)*Math.cos(s)).normalize(),this.applyLook()}applyLook(){const e=this.weather,t=this.sunAt.alt,i=this.look=Ly(t,e,this.cityNow),s=this.flash,r=this.sky.material.uniforms,a=this.fog.uniforms,o=(v,m,p=0)=>v.setRGB(m[0]+p*.8,m[1]+p*.86,m[2]+p);r.sunPosition.value.copy(this.sunDir),r.turbidity.value=i.turbidity,r.rayleigh.value=i.rayleigh,r.mieCoefficient.value=i.mie,r.uBlue.value=i.blue,r.uNightSky.value=i.night,o(r.uCloudSunCol.value,i.cloudSun),o(r.uCloudAmb.value,i.cloudAmb),o(r.uCityGlow.value,i.cityGlow),o(r.uHaze.value,i.fogColor,s*.12),r.uHazeLen.value=26e3-17e3*Math.max(i.deck*.6,e.fog),r.uSkyBits.value.set(.32*(.35+Math.min(1,e.cover*1.6))*(1-i.deck)*(1-e.sand),i.stars,Math.min(1,i.moonI*6),e.sand*.9),r.uMoonDir.value.copy(this.moonDir),r.uBolt.value.w=s,Bs.uNight.value=1-i.day;const l=Math.min(1,s/.1),c=i.sunI<=0;this.lightDir.copy(l>.5?this.boltDir:c?this.moonDir:this.sunDir),l>.5?(this.sun.color.setRGB(.78,.84,1),this.sun.intensity=2.1*s*(2*l-1)):c?(this.sun.color.setRGB(.62,.72,1),this.sun.intensity=i.moonI*(1-2*l)):(o(this.sun.color,i.sunColor),this.sun.intensity=i.sunI*(1-2*l)),this.sun.shadow.intensity=l>.5?.85:i.shadow,o(this.hemi.color,i.hemiSky),o(this.hemi.groundColor,i.hemiGround),this.hemi.intensity=i.hemiI+s*.55;const h=1-Math.max(0,Math.min(1,t/.4));this.sunSprite.material.color.setRGB(1,.92-.3*h,.75-.45*h),this.sunSprite.visible=i.deck<.5&&e.sand<.5,o(a.get("fogColor").value,i.fogColor,s*.22),o(a.get("fogSunColor").value,i.fogSun,s*.22),a.get("sunDir").value.copy(this.sunDir),a.get("density").value=i.density,a.get("fogHeight").value=i.fogHeight,o(a.get("bankDark").value,i.bankDark,s*.1),o(a.get("bankLit").value,i.bankLit,s*.4),o(a.get("veilCol").value,i.fogColor,s*.3+.02*e.rain*i.day),a.get("uVeil").value.set(e.rain,e.snow*(.7+.13*e.wind),e.sand,this.cloudShape().base);const u=ph(e,this.skyT)*.5/(2+7*e.rain);a.get("uVeilAt").value.set(this.veilAt.x,this.veilAt.y,xn[0]*u,xn[1]*u);const d=Fn,f=Math.max(.12,this.sunDir.y);d.uCloudAt.value.w=.68*(1-i.deck)*Math.min(1,e.cover*8)*Uh.smoothstep(t,.03,.2)*(1-l),d.uCloudSun.value.set(this.sunDir.x/f,this.sunDir.z/f,this.cloudShape().base,e.cover);const g=pi;if(g.uWet.value=e.wet,g.uSnow.value=e.lying,g.uRain.value=e.rain,g.uFlash.value=s,g.uSand.value=this.dustLies,g.uWindDir.value[0]=xn[0],g.uWindDir.value[1]=xn[1],this.surfaceHold)for(const v of["uWet","uSnow","uRain","uSand"])g[v].value=this.surfaceHold[v]??0;this.shaftHour=t>0?Hy(t,1-i.clear):0,a.get("shaftSun").value.setRGB(1,.86-.5*h,Math.max(.08,.66-.7*h)).multiplyScalar(Qy)}dustLies=0;surfaceHold=null;lightDir=new D(0,1,0);shafts=null;shaftView=null;shaftHour=0;airLight=1;airHeat=1;live=new Fy;setLive(e,t,i,s){this.live.set(e,t,i,Bs.uNight.value,this.camera.position,s),this.lightAir()}lightAir(){const e=this.knobs.shafts>0?this.airLight*this.airHeat:0;this.shafts&&(this.shafts.amount=this.shaftHour*e),this.fog.uniforms.get("liveN").value=this.live.n,this.fog.uniforms.get("liveOn").value=e;const t=this.sun.shadow.map;this.dustScene.userData.air=this.shafts&&t?{map:t.texture,mat:this.sun.shadow.matrix,eye:this.camera.matrixWorld,cover:this.shaftView.cover,on:Math.min(1,this.shaftHour*e)}:null}update(e,t,i,s=0){if(this.placed=[e,t,i,s],this.sky.position.copy(this.camera.position),this.placeSun(e,t,i,s),this.sunSprite.position.copy(this.camera.position).addScaledVector(this.sunDir,9e3),this.fog.uniforms.get("projInv").value=this.camera.projectionMatrixInverse,this.fog.uniforms.get("viewInv").value=this.camera.matrixWorld,this.shafts&&this.shaftView){const r=this.shaftView,a=this.fog.uniforms;r.density=a.get("density").value,r.fogBase=a.get("fogBase").value,r.fogHeight=a.get("fogHeight").value,r.cover=zy(s)/(2*wh(s))}this.lightAir()}placeSun(e,t,i,s){const r=wh(s),a=Math.max(800,r*1.4);this.sun.shadow.camera.far=Math.max(1600,a*2.2);const[o,l,c]=_x(e,i,-t,this.lightDir,2*r/this.sun.shadow.mapSize.x);this.sun.position.set(o+this.lightDir.x*a,l+this.lightDir.y*a,c+this.lightDir.z*a),this.sun.target.position.set(o,l,c),this.sun.target.updateMatrixWorld();const h=this.sun.shadow.camera;h.left=-r,h.right=r,h.top=r,h.bottom=-r,h.updateProjectionMatrix()}setRange(e,t,i){this.fog.uniforms.get("rangeFocus").value.set(e,-t),this.fog.uniforms.get("rangeEnd").value=i}setEdge(e,t,i,s,r,a){const o=this.fog.uniforms;o.get("edgeClear").value=a;const l=Math.max(0,Math.min(.25,s-this.edgeAt));if(this.edgeAt=s,this.edgeDt=l,!this.edge||this.edge.cell!==r){this.edge=new $y(r),this.edgeMap?.dispose();const c=new ei(this.edge.data,en,en,cs,wt);c.minFilter=c.magFilter=dt,c.generateMipmaps=!1,this.edgeMap=c,o.get("edgeMap").value=c,o.get("edgeTexel").value=this.edge.texel}this.edge.update(e,t,i,l)&&(this.edgeMap.needsUpdate=!0,o.get("edgeOrigin").value.set(this.edge.ox,this.edge.oy)),o.get("edgeOn").value=e.length?1:0,this.edgeStorm+=Math.sign(this.edgeLook-this.edgeStorm)*Math.min(Math.abs(this.edgeLook-this.edgeStorm),l/.6),o.get("edgeStorm").value=this.edgeStorm,o.get("edgeTime").value=s}setPicture(e){const t=e==="classic";this.classic.on=t,this.bloom&&(this.bloom.intensity=t?this.bloomOwn*1.9:this.bloomOwn,this.bloom.luminanceMaterial.threshold=t?.72:.88),this.renderer.domElement.style.filter=t&&!this.knobs.post?"grayscale(1) contrast(1.25)":""}get picture(){return this.classic.on?"classic":"colour"}classic=new dy;bloom=null;bloomOwn=.6;setEdgeLook(e,t=!1){this.edgeLook=e==="storm"?1:0,t&&(this.edgeStorm=this.edgeLook)}edge=null;edgeDt=0;edgeMap=null;get edgeMoving(){return this.edge?.live??!1}edgeAt=0;edgeLook=1;edgeStorm=1;resize(e,t){this.composer.setSize(e,t)}render(e){if(this.tick(e),!this.knobs.post){this.renderer.toneMapping=Eh,this.renderer.render(this.scene,this.camera),this.dustScene.userData.soft=null;const t=this.renderer.autoClear;if(this.renderer.autoClear=!1,this.renderer.render(this.dustScene,this.camera),this.precip.any){const i=this.renderer.getDrawingBufferSize(new K);this.precip.onto(i.x,i.y,null,this.camera),this.renderer.render(this.precip.scene,this.camera)}this.renderer.autoClear=t;return}this.classic.tick(e),this.composer.render(e)}}export{Uh as $,pi as A,yt as B,De as C,Ht as D,zn as E,Xe as F,dr as G,b1 as H,o1 as I,Ei as J,$n as K,Mt as L,Ct as M,Jn as N,qs as O,us as P,Xs as Q,It as R,Zi as S,uu as T,wt as U,K as V,ct as W,ts as X,f1 as Y,hl as Z,Rl as _,Ft as a,Sn as a0,Ld as a1,ou as a2,Mx as a3,M1 as a4,Kc as a5,P1 as a6,ll as a7,ol as a8,Qt as a9,et as aA,Ln as aB,bu as aC,Zc as aD,F1 as aE,N1 as aF,O1 as aG,L1 as aH,I1 as aI,p1 as aJ,d1 as aK,l1 as aL,Mi as aM,yn as aN,fd as aO,Yh as aP,wx as aQ,xx as aR,bt as aS,g1 as aT,ei as aU,Vs as aV,Gt as aW,An as aX,ti as aY,v1 as aZ,x1 as a_,Jh as aa,Nn as ab,y1 as ac,jh as ad,fu as ae,Zh as af,R1 as ag,D1 as ah,lu as ai,S1 as aj,hu as ak,Qh as al,cl as am,m1 as an,k1 as ao,T1 as ap,E1 as aq,_1 as ar,Pt as as,w1 as at,U1 as au,B1 as av,A1 as aw,op as ax,hp as ay,u1 as az,ep as b,Ci as c,at as d,D as e,Bs as f,eo as g,ns as h,a1 as i,cu as j,dl as k,Ie as l,Tt as m,qh as n,hs as o,C1 as p,np as q,mf as r,Ve as s,c1 as t,Si as u,Ax as v,vx as w,ih as x,ko as y,h1 as z};
