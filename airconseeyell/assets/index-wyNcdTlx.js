(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xu="180",fx=0,Zf=1,dx=2,T0=1,px=2,Qi=3,Ds=0,Tn=1,rn=2,Cs=0,no=1,Sh=2,Jf=3,Qf=4,mx=5,ir=100,gx=101,xx=102,vx=103,yx=104,Mx=200,_x=201,bx=202,wx=203,Eh=204,Th=205,Sx=206,Ex=207,Tx=208,Ax=209,Rx=210,Cx=211,Px=212,Ix=213,Lx=214,Ah=0,Rh=1,Ch=2,fr=3,Ph=4,Ih=5,Lh=6,Dh=7,A0=0,Dx=1,Ux=2,Ps=0,zx=1,Nx=2,Fx=3,Ox=4,Bx=5,Hx=6,kx=7,R0=300,lo=301,co=302,Uh=303,zh=304,nc=306,Nh=1e3,ws=1001,Fh=1002,Bn=1003,Gx=1004,Ba=1005,Ti=1006,Rc=1007,Ss=1008,ss=1009,C0=1010,P0=1011,aa=1012,$u=1013,dr=1014,Ai=1015,ba=1016,Yu=1017,ju=1018,la=1020,I0=35902,L0=35899,D0=1021,U0=1022,Qn=1023,ca=1026,ha=1027,z0=1028,Ku=1029,N0=1030,Zu=1031,Ju=1033,_l=33776,bl=33777,wl=33778,Sl=33779,Oh=35840,Bh=35841,Hh=35842,kh=35843,Gh=36196,Vh=37492,Wh=37496,qh=37808,Xh=37809,$h=37810,Yh=37811,jh=37812,Kh=37813,Zh=37814,Jh=37815,Qh=37816,tu=37817,eu=37818,nu=37819,iu=37820,su=37821,ru=36492,ou=36494,au=36495,lu=36283,cu=36284,hu=36285,uu=36286,Vx=3200,Wx=3201,qx=0,Xx=1,bs="",Sn="srgb",pr="srgb-linear",Pl="linear",me="srgb",Er=7680,td=519,$x=512,Yx=513,jx=514,F0=515,Kx=516,Zx=517,Jx=518,Qx=519,ed=35044,nd=35048,vn="300 es",Ri=2e3,Il=2001;class bo{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const i=n[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cc=Math.PI/180,fu=180/Math.PI;function wa(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[e&255]+tn[e>>8&255]+tn[e>>16&255]+tn[e>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[n&63|128]+tn[n>>8&255]+"-"+tn[n>>16&255]+tn[n>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function se(e,t,n){return Math.max(t,Math.min(n,e))}function t1(e,t){return(e%t+t)%t}function Pc(e,t,n){return(1-n)*e+n*t}function Do(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function bn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}class ne{constructor(t=0,n=0){ne.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=se(this.x,t.x,n.x),this.y=se(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=se(this.x,t,n),this.y=se(this.y,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wo{constructor(t=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=r}static slerpFlat(t,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3];const f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=f,t[n+1]=d,t[n+2]=g,t[n+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a;const p=l*f+c*d+h*g+u*x,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const _=Math.sqrt(y),b=Math.atan2(_,p*M);m=Math.sin(m*b)/_,a=Math.sin(a*b)/_}const v=a*M;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-a){const _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[n]=a*g+h*u+l*d-c*f,t[n+1]=l*g+h*f+c*u-a*d,t[n+2]=c*g+h*d+a*f-l*u,t[n+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,r){return this._x=t,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],u=n[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,r=t._y,s=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-n;return this._w=d*o+n*this._w,this._x=d*i+n*this._x,this._y=d*r+n*this._y,this._z=d*s+n*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-n)*h)/c,f=Math.sin(n*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class et{constructor(t=0,n=0,i=0){et.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(id.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(id.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const n=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*n-s*r),u=2*(s*i-o*n);return this.x=n+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=se(this.x,t.x,n.x),this.y=se(this.y,t.y,n.y),this.z=se(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=se(this.x,t,n),this.y=se(this.y,t,n),this.z=se(this.z,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,r=t.y,s=t.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ic.copy(this).projectOnVector(t),this.sub(Ic)}reflect(t){return this.sub(Ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ic=new et,id=new wo;class Qt{constructor(t,n,i,r,s,o,a,l,c){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c)}set(t,n,i,r,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=r[0],m=r[3],p=r[6],M=r[1],y=r[4],v=r[7],_=r[2],b=r[5],E=r[8];return s[0]=o*x+a*M+l*_,s[3]=o*m+a*y+l*b,s[6]=o*p+a*v+l*E,s[1]=c*x+h*M+u*_,s[4]=c*m+h*y+u*b,s[7]=c*p+h*v+u*E,s[2]=f*x+d*M+g*_,s[5]=f*m+d*y+g*b,s[8]=f*p+d*v+g*E,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return n*o*h-n*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=n*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(r*c-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=f*x,t[4]=(h*n-r*l)*x,t[5]=(r*s-a*n)*x,t[6]=d*x,t[7]=(i*l-c*n)*x,t[8]=(o*n-i*s)*x,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Lc.makeScale(t,n)),this}rotate(t){return this.premultiply(Lc.makeRotation(-t)),this}translate(t,n){return this.premultiply(Lc.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Lc=new Qt;function O0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ll(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function e1(){const e=Ll("canvas");return e.style.display="block",e}const sd={};function ua(e){e in sd||(sd[e]=!0,console.warn(e))}function n1(e,t,n){return new Promise(function(i,r){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:r();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const rd=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),od=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i1(){const e={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===me&&(r.r=es(r.r),r.g=es(r.g),r.b=es(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(r.r=io(r.r),r.g=io(r.g),r.b=io(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===bs?Pl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ua("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ua("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[pr]:{primaries:t,whitePoint:i,transfer:Pl,toXYZ:rd,fromXYZ:od,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:i,transfer:me,toXYZ:rd,fromXYZ:od,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),e}const le=i1();function es(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function io(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}let Tr;class s1{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Tr===void 0&&(Tr=Ll("canvas")),Tr.width=t.width,Tr.height=t.height;const r=Tr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Tr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Ll("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=es(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(es(n[i]/255)*255):n[i]=es(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let r1=0;class Qu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=wa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Dc(r[o].image)):s.push(Dc(r[o]))}else s=Dc(r);i.url=s}return n||(t.images[this.uuid]=i),i}}function Dc(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?s1.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let o1=0;const Uc=new et;class on extends bo{constructor(t=on.DEFAULT_IMAGE,n=on.DEFAULT_MAPPING,i=ws,r=ws,s=Ti,o=Ss,a=Qn,l=ss,c=on.DEFAULT_ANISOTROPY,h=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=wa(),this.name="",this.source=new Qu(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==R0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nh:t.x=t.x-Math.floor(t.x);break;case ws:t.x=t.x<0?0:1;break;case Fh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nh:t.y=t.y-Math.floor(t.y);break;case ws:t.y=t.y<0?0:1;break;case Fh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=R0;on.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,n=0,i=0,r=1){_e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,r){return this.x=t,this.y=n,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,r,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(c+1)/2,v=(d+1)/2,_=(p+1)/2,b=(h+f)/4,E=(u+x)/4,T=(g+m)/4;return y>v&&y>_?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=b/i,s=E/i):v>_?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=b/r,s=T/r):_<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(_),i=E/s,r=T/s),this.set(i,r,s,n),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=se(this.x,t.x,n.x),this.y=se(this.y,t.y,n.y),this.z=se(this.z,t.z,n.z),this.w=se(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=se(this.x,t,n),this.y=se(this.y,t,n),this.z=se(this.z,t,n),this.w=se(this.w,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class a1 extends bo{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new _e(0,0,t,n),this.scissorTest=!1,this.viewport=new _e(0,0,t,n);const r={width:t,height:n,depth:i.depth},s=new on(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const n={minFilter:Ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},t.textures[n].image);this.textures[n].source=new Qu(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mr extends a1{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class B0 extends on{constructor(t=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class l1 extends on{constructor(t=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sa{constructor(t=new et(1/0,1/0,1/0),n=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(oi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(oi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=oi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(s,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ha.copy(i.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Uo),ka.subVectors(this.max,Uo),Ar.subVectors(t.a,Uo),Rr.subVectors(t.b,Uo),Cr.subVectors(t.c,Uo),hs.subVectors(Rr,Ar),us.subVectors(Cr,Rr),$s.subVectors(Ar,Cr);let n=[0,-hs.z,hs.y,0,-us.z,us.y,0,-$s.z,$s.y,hs.z,0,-hs.x,us.z,0,-us.x,$s.z,0,-$s.x,-hs.y,hs.x,0,-us.y,us.x,0,-$s.y,$s.x,0];return!zc(n,Ar,Rr,Cr,ka)||(n=[1,0,0,0,1,0,0,0,1],!zc(n,Ar,Rr,Cr,ka))?!1:(Ga.crossVectors(hs,us),n=[Ga.x,Ga.y,Ga.z],zc(n,Ar,Rr,Cr,ka))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Wi=[new et,new et,new et,new et,new et,new et,new et,new et],oi=new et,Ha=new Sa,Ar=new et,Rr=new et,Cr=new et,hs=new et,us=new et,$s=new et,Uo=new et,ka=new et,Ga=new et,Ys=new et;function zc(e,t,n,i,r){for(let s=0,o=e.length-3;s<=o;s+=3){Ys.fromArray(e,s);const a=r.x*Math.abs(Ys.x)+r.y*Math.abs(Ys.y)+r.z*Math.abs(Ys.z),l=t.dot(Ys),c=n.dot(Ys),h=i.dot(Ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const c1=new Sa,zo=new et,Nc=new et;class Ea{constructor(t=new et,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):c1.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zo.subVectors(t,this.center);const n=zo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(zo,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zo.copy(t.center).add(Nc)),this.expandByPoint(zo.copy(t.center).sub(Nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const qi=new et,Fc=new et,Va=new et,fs=new et,Oc=new et,Wa=new et,Bc=new et;class h1{constructor(t=new et,n=new et(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=qi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,n),qi.distanceToSquared(t))}distanceSqToSegment(t,n,i,r){Fc.copy(t).add(n).multiplyScalar(.5),Va.copy(n).sub(t).normalize(),fs.copy(this.origin).sub(Fc);const s=t.distanceTo(n)*.5,o=-this.direction.dot(Va),a=fs.dot(this.direction),l=-fs.dot(Va),c=fs.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Fc).addScaledVector(Va,f),d}intersectSphere(t,n){qi.subVectors(t.center,this.origin);const i=qi.dot(this.direction),r=qi.dot(qi)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,n,i,r,s){Oc.subVectors(n,t),Wa.subVectors(i,t),Bc.crossVectors(Oc,Wa);let o=this.direction.dot(Bc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fs.subVectors(this.origin,t);const l=a*this.direction.dot(Wa.crossVectors(fs,Wa));if(l<0)return null;const c=a*this.direction.dot(Oc.cross(fs));if(c<0||l+c>o)return null;const h=-a*fs.dot(Bc);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Le{constructor(t,n,i,r,s,o,a,l,c,h,u,f,d,g,x,m){Le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c,h,u,f,d,g,x,m)}set(t,n,i,r,s,o,a,l,c,h,u,f,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Le().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,i=t.elements,r=1/Pr.setFromMatrixColumn(t,0).length(),s=1/Pr.setFromMatrixColumn(t,1).length(),o=1/Pr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,x=a*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=d+g*c,n[5]=f-x*c,n[9]=-a*l,n[2]=x-f*c,n[6]=g+d*c,n[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,x=c*u;n[0]=f+x*a,n[4]=g*a-d,n[8]=o*c,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=d*a-g,n[6]=x+f*a,n[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,x=c*u;n[0]=f-x*a,n[4]=-o*u,n[8]=g+d*a,n[1]=d+g*a,n[5]=o*h,n[9]=x-f*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,x=a*u;n[0]=l*h,n[4]=g*c-d,n[8]=f*c+x,n[1]=l*u,n[5]=x*c+f,n[9]=d*c-g,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,x=a*c;n[0]=l*h,n[4]=x-f*u,n[8]=g*u+d,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=d*u+g,n[10]=f-x*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,x=a*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=f*u+x,n[5]=o*h,n[9]=d*u-g,n[2]=g*u-d,n[6]=a*h,n[10]=x*u+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(u1,t,f1)}lookAt(t,n,i){const r=this.elements;return Pn.subVectors(t,n),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ds.crossVectors(i,Pn),ds.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ds.crossVectors(i,Pn)),ds.normalize(),qa.crossVectors(Pn,ds),r[0]=ds.x,r[4]=qa.x,r[8]=Pn.x,r[1]=ds.y,r[5]=qa.y,r[9]=Pn.y,r[2]=ds.z,r[6]=qa.z,r[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],M=i[3],y=i[7],v=i[11],_=i[15],b=r[0],E=r[4],T=r[8],S=r[12],w=r[1],A=r[5],C=r[9],R=r[13],I=r[2],N=r[6],F=r[10],H=r[14],U=r[3],B=r[7],D=r[11],G=r[15];return s[0]=o*b+a*w+l*I+c*U,s[4]=o*E+a*A+l*N+c*B,s[8]=o*T+a*C+l*F+c*D,s[12]=o*S+a*R+l*H+c*G,s[1]=h*b+u*w+f*I+d*U,s[5]=h*E+u*A+f*N+d*B,s[9]=h*T+u*C+f*F+d*D,s[13]=h*S+u*R+f*H+d*G,s[2]=g*b+x*w+m*I+p*U,s[6]=g*E+x*A+m*N+p*B,s[10]=g*T+x*C+m*F+p*D,s[14]=g*S+x*R+m*H+p*G,s[3]=M*b+y*w+v*I+_*U,s[7]=M*E+y*A+v*N+_*B,s[11]=M*T+y*C+v*F+_*D,s[15]=M*S+y*R+v*H+_*G,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*l*u-r*c*u-s*a*f+i*c*f+r*a*d-i*l*d)+x*(+n*l*d-n*c*f+s*o*f-r*o*d+r*c*h-s*l*h)+m*(+n*c*u-n*a*d-s*o*u+i*o*d+s*a*h-i*c*h)+p*(-r*a*h-n*l*u+n*a*f+r*o*u-i*o*f+i*l*h)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,y=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,_=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,b=n*M+i*y+r*v+s*_;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=M*E,t[1]=(x*f*s-u*m*s-x*r*d+i*m*d+u*r*p-i*f*p)*E,t[2]=(a*m*s-x*l*s+x*r*c-i*m*c-a*r*p+i*l*p)*E,t[3]=(u*l*s-a*f*s-u*r*c+i*f*c+a*r*d-i*l*d)*E,t[4]=y*E,t[5]=(h*m*s-g*f*s+g*r*d-n*m*d-h*r*p+n*f*p)*E,t[6]=(g*l*s-o*m*s-g*r*c+n*m*c+o*r*p-n*l*p)*E,t[7]=(o*f*s-h*l*s+h*r*c-n*f*c-o*r*d+n*l*d)*E,t[8]=v*E,t[9]=(g*u*s-h*x*s-g*i*d+n*x*d+h*i*p-n*u*p)*E,t[10]=(o*x*s-g*a*s+g*i*c-n*x*c-o*i*p+n*a*p)*E,t[11]=(h*a*s-o*u*s-h*i*c+n*u*c+o*i*d-n*a*d)*E,t[12]=_*E,t[13]=(h*x*r-g*u*r+g*i*f-n*x*f-h*i*m+n*u*m)*E,t[14]=(g*a*r-o*x*r-g*i*l+n*x*l+o*i*m-n*a*m)*E,t[15]=(o*u*r-h*a*r+h*i*l-n*u*l-o*i*f+n*a*f)*E,this}scale(t){const n=this.elements,i=t.x,r=t.y,s=t.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,x=o*h,m=o*u,p=a*u,M=l*c,y=l*h,v=l*u,_=i.x,b=i.y,E=i.z;return r[0]=(1-(x+p))*_,r[1]=(d+v)*_,r[2]=(g-y)*_,r[3]=0,r[4]=(d-v)*b,r[5]=(1-(f+p))*b,r[6]=(m+M)*b,r[7]=0,r[8]=(g+y)*E,r[9]=(m-M)*E,r[10]=(1-(f+x))*E,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){const r=this.elements;let s=Pr.set(r[0],r[1],r[2]).length();const o=Pr.set(r[4],r[5],r[6]).length(),a=Pr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],ai.copy(this);const c=1/s,h=1/o,u=1/a;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,n.setFromRotationMatrix(ai),i.x=s,i.y=o,i.z=a,this}makePerspective(t,n,i,r,s,o,a=Ri,l=!1){const c=this.elements,h=2*s/(n-t),u=2*s/(i-r),f=(n+t)/(n-t),d=(i+r)/(i-r);let g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Ri)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Il)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,r,s,o,a=Ri,l=!1){const c=this.elements,h=2/(n-t),u=2/(i-r),f=-(n+t)/(n-t),d=-(i+r)/(i-r);let g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Ri)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Il)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}const Pr=new et,ai=new Le,u1=new et(0,0,0),f1=new et(1,1,1),ds=new et,qa=new et,Pn=new et,ad=new Le,ld=new wo;class rs{constructor(t=0,n=0,i=0,r=rs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(n){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ad,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return ld.setFromEuler(this),this.setFromQuaternion(ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rs.DEFAULT_ORDER="XYZ";class H0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let d1=0;const cd=new et,Ir=new wo,Xi=new Le,Xa=new et,No=new et,p1=new et,m1=new wo,hd=new et(1,0,0),ud=new et(0,1,0),fd=new et(0,0,1),dd={type:"added"},g1={type:"removed"},Lr={type:"childadded",child:null},Hc={type:"childremoved",child:null};class Hn extends bo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=wa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Hn.DEFAULT_UP.clone();const t=new et,n=new rs,i=new wo,r=new et(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Le},normalMatrix:{value:new Qt}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=Hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new H0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Ir.setFromAxisAngle(t,n),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,n){return Ir.setFromAxisAngle(t,n),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(hd,t)}rotateY(t){return this.rotateOnAxis(ud,t)}rotateZ(t){return this.rotateOnAxis(fd,t)}translateOnAxis(t,n){return cd.copy(t).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(hd,t)}translateY(t){return this.translateOnAxis(ud,t)}translateZ(t){return this.translateOnAxis(fd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Xa.copy(t):Xa.set(t,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(No,Xa,this.up):Xi.lookAt(Xa,No,this.up),this.quaternion.setFromRotationMatrix(Xi),r&&(Xi.extractRotation(r.matrixWorld),Ir.setFromRotationMatrix(Xi),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dd),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(g1),Hc.child=t,this.dispatchEvent(Hc),Hc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dd),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,t,p1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,m1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(n){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Hn.DEFAULT_UP=new et(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const li=new et,$i=new et,kc=new et,Yi=new et,Dr=new et,Ur=new et,pd=new et,Gc=new et,Vc=new et,Wc=new et,qc=new _e,Xc=new _e,$c=new _e;class di{constructor(t=new et,n=new et,i=new et){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,r){r.subVectors(i,n),li.subVectors(t,n),r.cross(li);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,n,i,r,s){li.subVectors(r,n),$i.subVectors(i,n),kc.subVectors(t,n);const o=li.dot(li),a=li.dot($i),l=li.dot(kc),c=$i.dot($i),h=$i.dot(kc),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,n,i,r){return this.getBarycoord(t,n,i,r,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,n,i,r,s,o,a,l){return this.getBarycoord(t,n,i,r,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Yi.x),l.addScaledVector(o,Yi.y),l.addScaledVector(a,Yi.z),l)}static getInterpolatedAttribute(t,n,i,r,s,o){return qc.setScalar(0),Xc.setScalar(0),$c.setScalar(0),qc.fromBufferAttribute(t,n),Xc.fromBufferAttribute(t,i),$c.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(qc,s.x),o.addScaledVector(Xc,s.y),o.addScaledVector($c,s.z),o}static isFrontFacing(t,n,i,r){return li.subVectors(i,n),$i.subVectors(t,n),li.cross($i).dot(r)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,r){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,i,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),li.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return di.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return di.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,r,s){return di.getInterpolation(t,this.a,this.b,this.c,n,i,r,s)}containsPoint(t){return di.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return di.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,r=this.b,s=this.c;let o,a;Dr.subVectors(r,i),Ur.subVectors(s,i),Gc.subVectors(t,i);const l=Dr.dot(Gc),c=Ur.dot(Gc);if(l<=0&&c<=0)return n.copy(i);Vc.subVectors(t,r);const h=Dr.dot(Vc),u=Ur.dot(Vc);if(h>=0&&u<=h)return n.copy(r);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(Dr,o);Wc.subVectors(t,s);const d=Dr.dot(Wc),g=Ur.dot(Wc);if(g>=0&&d<=g)return n.copy(s);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),n.copy(i).addScaledVector(Ur,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return pd.subVectors(s,r),a=(u-h)/(u-h+(d-g)),n.copy(r).addScaledVector(pd,a);const p=1/(m+x+f);return o=x*p,a=f*p,n.copy(i).addScaledVector(Dr,o).addScaledVector(Ur,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const k0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},$a={h:0,s:0,l:0};function Yc(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class de{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,n),this}setRGB(t,n,i,r=le.workingColorSpace){return this.r=t,this.g=n,this.b=i,le.colorSpaceToWorking(this,r),this}setHSL(t,n,i,r=le.workingColorSpace){if(t=t1(t,1),n=se(n,0,1),i=se(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Yc(o,s,t+1/3),this.g=Yc(o,s,t),this.b=Yc(o,s,t-1/3)}return le.colorSpaceToWorking(this,r),this}setStyle(t,n=Sn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Sn){const i=k0[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=io(t.r),this.g=io(t.g),this.b=io(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return le.workingToColorSpace(en.copy(this),t),Math.round(se(en.r*255,0,255))*65536+Math.round(se(en.g*255,0,255))*256+Math.round(se(en.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=le.workingColorSpace){le.workingToColorSpace(en.copy(this),n);const i=en.r,r=en.g,s=en.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=le.workingColorSpace){return le.workingToColorSpace(en.copy(this),n),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Sn){le.workingToColorSpace(en.copy(this),t);const n=en.r,i=en.g,r=en.b;return t!==Sn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,n,i){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+n,ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(ps),t.getHSL($a);const i=Pc(ps.h,$a.h,n),r=Pc(ps.s,$a.s,n),s=Pc(ps.l,$a.l,n);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new de;de.NAMES=k0;let x1=0;class ic extends bo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=wa(),this.name="",this.type="Material",this.blending=no,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=Th,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==no&&(i.blending=this.blending),this.side!==Ds&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Eh&&(i.blendSrc=this.blendSrc),this.blendDst!==Th&&(i.blendDst=this.blendDst),this.blendEquation!==ir&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==td&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Er&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Er&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Er&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class fa extends ic{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=A0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new et,Ya=new ne;let v1=0;class Ae{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:v1++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=ed,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=n.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ya.fromBufferAttribute(this,n),Ya.applyMatrix3(t),this.setXY(n,Ya.x,Ya.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Pe.fromBufferAttribute(this,n),Pe.applyMatrix3(t),this.setXYZ(n,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Pe.fromBufferAttribute(this,n),Pe.applyMatrix4(t),this.setXYZ(n,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Pe.fromBufferAttribute(this,n),Pe.applyNormalMatrix(t),this.setXYZ(n,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Pe.fromBufferAttribute(this,n),Pe.transformDirection(t),this.setXYZ(n,Pe.x,Pe.y,Pe.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Do(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=bn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Do(n,this.array)),n}setX(t,n){return this.normalized&&(n=bn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Do(n,this.array)),n}setY(t,n){return this.normalized&&(n=bn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Do(n,this.array)),n}setZ(t,n){return this.normalized&&(n=bn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Do(n,this.array)),n}setW(t,n){return this.normalized&&(n=bn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=bn(n,this.array),i=bn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,r){return t*=this.itemSize,this.normalized&&(n=bn(n,this.array),i=bn(i,this.array),r=bn(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t*=this.itemSize,this.normalized&&(n=bn(n,this.array),i=bn(i,this.array),r=bn(r,this.array),s=bn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ed&&(t.usage=this.usage),t}}class G0 extends Ae{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class V0 extends Ae{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class ce extends Ae{constructor(t,n,i){super(new Float32Array(t),n,i)}}let y1=0;const $n=new Le,jc=new Hn,zr=new et,In=new Sa,Fo=new Sa,Oe=new et;class De extends bo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=wa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(O0(t)?V0:G0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Qt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,n,i){return $n.makeTranslation(t,n,i),this.applyMatrix4($n),this}scale(t,n,i){return $n.makeScale(t,n,i),this.applyMatrix4($n),this}lookAt(t){return jc.lookAt(t),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(i,3))}else{const i=Math.min(t.length,n.count);for(let r=0;r<i;r++){const s=t[r];n.setXYZ(r,s.x,s.y,s.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sa);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];In.setFromBufferAttribute(s),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ea);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){const i=this.boundingSphere.center;if(In.setFromBufferAttribute(t),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Fo.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(In.min,Fo.min),In.expandByPoint(Oe),Oe.addVectors(In.max,Fo.max),In.expandByPoint(Oe)):(In.expandByPoint(Fo.min),In.expandByPoint(Fo.max))}In.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Oe.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Oe));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Oe.fromBufferAttribute(a,c),l&&(zr.fromBufferAttribute(t,c),Oe.add(zr)),r=Math.max(r,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new et,l[T]=new et;const c=new et,h=new et,u=new et,f=new ne,d=new ne,g=new ne,x=new et,m=new et;function p(T,S,w){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,w),f.fromBufferAttribute(s,T),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,w),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(A),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(A),a[T].add(x),a[S].add(x),a[w].add(x),l[T].add(m),l[S].add(m),l[w].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,S=M.length;T<S;++T){const w=M[T],A=w.start,C=w.count;for(let R=A,I=A+C;R<I;R+=3)p(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const y=new et,v=new et,_=new et,b=new et;function E(T){_.fromBufferAttribute(r,T),b.copy(_);const S=a[T];y.copy(S),y.sub(_.multiplyScalar(_.dot(S))).normalize(),v.crossVectors(b,S);const A=v.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,A)}for(let T=0,S=M.length;T<S;++T){const w=M[T],A=w.start,C=w.count;for(let R=A,I=A+C;R<I;R+=3)E(t.getX(R+0)),E(t.getX(R+1)),E(t.getX(R+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ae(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new et,s=new et,o=new et,a=new et,l=new et,c=new et,h=new et,u=new et;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=n.count;f<d;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Oe.fromBufferAttribute(t,n),Oe.normalize(),t.setXYZ(n,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Ae(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new De,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(n))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const md=new Le,js=new h1,ja=new Ea,gd=new et,Ka=new et,Za=new et,Ja=new et,Kc=new et,Qa=new et,xd=new et,tl=new et;class Re extends Hn{constructor(t=new De,n=new fa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Qa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Kc.fromBufferAttribute(u,t),o?Qa.addScaledVector(Kc,h):Qa.addScaledVector(Kc.sub(n),h))}n.add(Qa)}return n}raycast(t,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ja.copy(i.boundingSphere),ja.applyMatrix4(s),js.copy(t.ray).recast(t.near),!(ja.containsPoint(js.origin)===!1&&(js.intersectSphere(ja,gd)===null||js.origin.distanceToSquared(gd)>(t.far-t.near)**2))&&(md.copy(s).invert(),js.copy(t.ray).applyMatrix4(md),!(i.boundingBox!==null&&js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,js)))}_computeIntersections(t,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,_=y;v<_;v+=3){const b=a.getX(v),E=a.getX(v+1),T=a.getX(v+2);r=el(this,p,t,i,c,h,u,b,E,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const M=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);r=el(this,o,t,i,c,h,u,M,y,v),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,_=y;v<_;v+=3){const b=v,E=v+1,T=v+2;r=el(this,p,t,i,c,h,u,b,E,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const M=m,y=m+1,v=m+2;r=el(this,o,t,i,c,h,u,M,y,v),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function M1(e,t,n,i,r,s,o,a){let l;if(t.side===Tn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===Ds,a),l===null)return null;tl.copy(a),tl.applyMatrix4(e.matrixWorld);const c=n.ray.origin.distanceTo(tl);return c<n.near||c>n.far?null:{distance:c,point:tl.clone(),object:e}}function el(e,t,n,i,r,s,o,a,l,c){e.getVertexPosition(a,Ka),e.getVertexPosition(l,Za),e.getVertexPosition(c,Ja);const h=M1(e,t,n,i,Ka,Za,Ja,xd);if(h){const u=new et;di.getBarycoord(xd,Ka,Za,Ja,u),r&&(h.uv=di.getInterpolatedAttribute(r,a,l,c,u,new ne)),s&&(h.uv1=di.getInterpolatedAttribute(s,a,l,c,u,new ne)),o&&(h.normal=di.getInterpolatedAttribute(o,a,l,c,u,new et),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new et,materialIndex:0};di.getNormal(Ka,Za,Ja,f.normal),h.face=f,h.barycoord=u}return h}class _r extends De{constructor(t=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,n,t,o,s,0),g("z","y","x",1,-1,i,n,-t,o,s,1),g("x","z","y",1,1,t,i,n,r,o,2),g("x","z","y",1,-1,t,i,-n,r,o,3),g("x","y","z",1,-1,t,n,i,r,s,4),g("x","y","z",-1,-1,t,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function g(x,m,p,M,y,v,_,b,E,T,S){const w=v/E,A=_/T,C=v/2,R=_/2,I=b/2,N=E+1,F=T+1;let H=0,U=0;const B=new et;for(let D=0;D<F;D++){const G=D*A-R;for(let X=0;X<N;X++){const W=X*w-C;B[x]=W*M,B[m]=G*y,B[p]=I,c.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[p]=b>0?1:-1,h.push(B.x,B.y,B.z),u.push(X/E),u.push(1-D/T),H+=1}}for(let D=0;D<T;D++)for(let G=0;G<E;G++){const X=f+G+N*D,W=f+G+N*(D+1),Z=f+(G+1)+N*(D+1),nt=f+(G+1)+N*D;l.push(X,W,nt),l.push(W,Z,nt),U+=6}a.addGroup(d,U,S),d+=U,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ho(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const r=e[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function fn(e){const t={};for(let n=0;n<e.length;n++){const i=ho(e[n]);for(const r in i)t[r]=i[r]}return t}function _1(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function W0(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const b1={clone:ho,merge:fn};var w1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class os extends ic{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w1,this.fragmentShader=S1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ho(t.uniforms),this.uniformsGroups=_1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class q0 extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ms=new et,vd=new ne,yd=new ne;class Kn extends q0{constructor(t=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=fu*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fu*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,n){return this.getViewBounds(t,vd,yd),n.subVectors(yd,vd)}setViewOffset(t,n,i,r,s,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(Cc*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Nr=-90,Fr=1;class E1 extends Hn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Kn(Nr,Fr,t,n);r.layers=this.layers,this.add(r);const s=new Kn(Nr,Fr,t,n);s.layers=this.layers,this.add(s);const o=new Kn(Nr,Fr,t,n);o.layers=this.layers,this.add(o);const a=new Kn(Nr,Fr,t,n);a.layers=this.layers,this.add(a);const l=new Kn(Nr,Fr,t,n);l.layers=this.layers,this.add(l);const c=new Kn(Nr,Fr,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Il)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(n,s),t.setRenderTarget(i,1,r),t.render(n,o),t.setRenderTarget(i,2,r),t.render(n,a),t.setRenderTarget(i,3,r),t.render(n,l),t.setRenderTarget(i,4,r),t.render(n,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(n,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class X0 extends on{constructor(t=[],n=lo,i,r,s,o,a,l,c,h){super(t,n,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class T1 extends mr{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new X0(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _r(5,5,5),s=new os({name:"CubemapFromEquirect",uniforms:ho(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:Cs});s.uniforms.tEquirect.value=n;const o=new Re(r,s),a=n.minFilter;return n.minFilter===Ss&&(n.minFilter=Ti),new E1(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,r);t.setRenderTarget(s)}}class xn extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const A1={type:"move"};class Zc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=n.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=n.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(A1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new xn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}class R1 extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class $0 extends on{constructor(t=null,n=1,i=1,r,s,o,a,l,c=Bn,h=Bn,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dl extends Ae{constructor(t,n,i,r=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Jc=new et,C1=new et,P1=new Qt;class Qs{constructor(t=new et(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,r){return this.normal.set(t,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const r=Jc.subVectors(i,n).cross(C1.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const i=t.delta(Jc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||P1.getNormalMatrix(t),r=this.coplanarPoint(Jc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ks=new Ea,I1=new ne(.5,.5),nl=new et;class Y0{constructor(t=new Qs,n=new Qs,i=new Qs,r=new Qs,s=new Qs,o=new Qs){this.planes=[t,n,i,r,s,o]}set(t,n,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ri,i=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],x=s[9],m=s[10],p=s[11],M=s[12],y=s[13],v=s[14],_=s[15];if(r[0].setComponents(c-o,d-h,p-g,_-M).normalize(),r[1].setComponents(c+o,d+h,p+g,_+M).normalize(),r[2].setComponents(c+a,d+u,p+x,_+y).normalize(),r[3].setComponents(c-a,d-u,p-x,_-y).normalize(),i)r[4].setComponents(l,f,m,v).normalize(),r[5].setComponents(c-l,d-f,p-m,_-v).normalize();else if(r[4].setComponents(c-l,d-f,p-m,_-v).normalize(),n===Ri)r[5].setComponents(c+l,d+f,p+m,_+v).normalize();else if(n===Il)r[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);const n=I1.distanceTo(t.center);return Ks.radius=.7071067811865476+n,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){const n=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(nl.x=r.normal.x>0?t.max.x:t.min.x,nl.y=r.normal.y>0?t.max.y:t.min.y,nl.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(nl)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class j0 extends on{constructor(t,n,i=dr,r,s,o,a=Bn,l=Bn,c,h=ca,u=1){if(h!==ca&&h!==ha)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:n,depth:u};super(f,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class K0 extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class tf extends De{constructor(t=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],c=new et,h=new ne;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=n;u++,f+=3){const d=i+u/n*r;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=n;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tf(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ef extends De{constructor(t=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],f=[],d=[];let g=0;const x=[],m=i/2;let p=0;M(),o===!1&&(t>0&&y(!0),n>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function M(){const v=new et,_=new et;let b=0;const E=(n-t)/i;for(let T=0;T<=s;T++){const S=[],w=T/s,A=w*(n-t)+t;for(let C=0;C<=r;C++){const R=C/r,I=R*l+a,N=Math.sin(I),F=Math.cos(I);_.x=A*N,_.y=-w*i+m,_.z=A*F,u.push(_.x,_.y,_.z),v.set(N,E,F).normalize(),f.push(v.x,v.y,v.z),d.push(R,1-w),S.push(g++)}x.push(S)}for(let T=0;T<r;T++)for(let S=0;S<s;S++){const w=x[S][T],A=x[S+1][T],C=x[S+1][T+1],R=x[S][T+1];(t>0||S!==0)&&(h.push(w,A,R),b+=3),(n>0||S!==s-1)&&(h.push(A,C,R),b+=3)}c.addGroup(p,b,0),p+=b}function y(v){const _=g,b=new ne,E=new et;let T=0;const S=v===!0?t:n,w=v===!0?1:-1;for(let C=1;C<=r;C++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),g++;const A=g;for(let C=0;C<=r;C++){const I=C/r*l+a,N=Math.cos(I),F=Math.sin(I);E.x=S*F,E.y=m*w,E.z=S*N,u.push(E.x,E.y,E.z),f.push(0,w,0),b.x=N*.5+.5,b.y=F*.5*w+.5,d.push(b.x,b.y),g++}for(let C=0;C<r;C++){const R=_+C,I=A+C;v===!0?h.push(I,I+1,R):h.push(I+1,I,R),T+=3}c.addGroup(p,T,v===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ef(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nf extends ef{constructor(t=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new nf(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sf extends De{constructor(t=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=se(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],h=1/n,u=new et,f=new ne,d=new et,g=new et,x=new et;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let M=0;M<=n;M++){const y=i+M*h*r,v=Math.sin(y),_=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*v,u.y=t[b].y,u.z=t[b].x*_,o.push(u.x,u.y,u.z),f.x=M/n,f.y=b/(t.length-1),a.push(f.x,f.y);const E=l[3*b+0]*v,T=l[3*b+1],S=l[3*b+0]*_;c.push(E,T,S)}}for(let M=0;M<n;M++)for(let y=0;y<t.length-1;y++){const v=y+M*t.length,_=v,b=v+t.length,E=v+t.length+1,T=v+1;s.push(_,b,T),s.push(E,T,b)}this.setIndex(s),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sf(t.points,t.segments,t.phiStart,t.phiLength)}}class Ta extends De{constructor(t=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:r};const s=t/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=n/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const M=p*f-o;for(let y=0;y<c;y++){const v=y*u-s;g.push(v,-M,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const y=M+c*p,v=M+c*(p+1),_=M+1+c*(p+1),b=M+1+c*p;d.push(y,v,b),d.push(v,_,b)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.width,t.height,t.widthSegments,t.heightSegments)}}class Gn extends os{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class L1 extends ic{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class D1 extends ic{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class U1 extends q0{constructor(t=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class rf extends De{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class z1 extends Kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Md(e,t,n,i){const r=N1(i);switch(n){case D0:return e*t;case z0:return e*t/r.components*r.byteLength;case Ku:return e*t/r.components*r.byteLength;case N0:return e*t*2/r.components*r.byteLength;case Zu:return e*t*2/r.components*r.byteLength;case U0:return e*t*3/r.components*r.byteLength;case Qn:return e*t*4/r.components*r.byteLength;case Ju:return e*t*4/r.components*r.byteLength;case _l:case bl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case wl:case Sl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Bh:case kh:return Math.max(e,16)*Math.max(t,8)/4;case Oh:case Hh:return Math.max(e,8)*Math.max(t,8)/2;case Gh:case Vh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Wh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case qh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Xh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case $h:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Yh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case jh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Zh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Jh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Qh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case tu:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case eu:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case nu:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case iu:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case su:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ru:case ou:case au:return Math.ceil(e/4)*Math.ceil(t/4)*16;case lu:case cu:return Math.ceil(e/4)*Math.ceil(t/4)*8;case hu:case uu:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function N1(e){switch(e){case ss:case C0:return{byteLength:1,components:1};case aa:case P0:case ba:return{byteLength:2,components:1};case Yu:case ju:return{byteLength:2,components:4};case dr:case $u:case Ai:return{byteLength:4,components:1};case I0:case L0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Z0(){let e=null,t=!1,n=null,i=null;function r(s,o){n(s,o),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function F1(e){const t=new WeakMap;function n(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(e.bindBuffer(c,a),u.length===0)e.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];e.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var O1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B1=`#ifdef USE_ALPHAHASH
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
#endif`,H1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W1=`#ifdef USE_AOMAP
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
#endif`,q1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X1=`#ifdef USE_BATCHING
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
#endif`,$1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z1=`#ifdef USE_IRIDESCENCE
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
#endif`,J1=`#ifdef USE_BUMPMAP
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
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ov=`#if defined( USE_COLOR_ALPHA )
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
#endif`,av=`#define PI 3.141592653589793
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
} // validated`,lv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cv=`vec3 transformedNormal = objectNormal;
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
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pv="gl_FragColor = linearToOutputTexel( gl_FragColor );",mv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,yv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ev=`#ifdef USE_GRADIENTMAP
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
}`,Tv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Av=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cv=`uniform bool receiveShadow;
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
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zv=`PhysicalMaterial material;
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
#endif`,Nv=`struct PhysicalMaterial {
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
}`,Fv=`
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
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$v=`#if defined( USE_POINTS_UV )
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
#endif`,Yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qv=`#ifdef USE_MORPHTARGETS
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
#endif`,ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ey=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ny=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,oy=`#ifdef USE_NORMALMAP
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
#endif`,ay=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ly=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,py=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,my=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,My=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,by=`float getShadowMask() {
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
}`,wy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,Ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ty=`#ifdef USE_SKINNING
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
#endif`,Ay=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Py=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iy=`#ifdef USE_TRANSMISSION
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
#endif`,Ly=`#ifdef USE_TRANSMISSION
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ny=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Oy=`uniform sampler2D t2D;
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vy=`#include <common>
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
}`,Wy=`#if DEPTH_PACKING == 3200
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
}`,qy=`#define DISTANCE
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
}`,Xy=`#define DISTANCE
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jy=`uniform float scale;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,Zy=`#include <common>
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
}`,Jy=`uniform vec3 diffuse;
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
}`,Qy=`#define LAMBERT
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
}`,tM=`#define LAMBERT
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
}`,eM=`#define MATCAP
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
}`,nM=`#define MATCAP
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
}`,iM=`#define NORMAL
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
}`,sM=`#define NORMAL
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
}`,rM=`#define PHONG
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
}`,oM=`#define PHONG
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
}`,aM=`#define STANDARD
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
}`,lM=`#define STANDARD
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
}`,cM=`#define TOON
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
}`,hM=`#define TOON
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
}`,uM=`uniform float size;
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
}`,fM=`uniform vec3 diffuse;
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
}`,dM=`#include <common>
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
}`,pM=`uniform vec3 color;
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
}`,mM=`uniform float rotation;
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
}`,gM=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:O1,alphahash_pars_fragment:B1,alphamap_fragment:H1,alphamap_pars_fragment:k1,alphatest_fragment:G1,alphatest_pars_fragment:V1,aomap_fragment:W1,aomap_pars_fragment:q1,batching_pars_vertex:X1,batching_vertex:$1,begin_vertex:Y1,beginnormal_vertex:j1,bsdfs:K1,iridescence_fragment:Z1,bumpmap_pars_fragment:J1,clipping_planes_fragment:Q1,clipping_planes_pars_fragment:tv,clipping_planes_pars_vertex:ev,clipping_planes_vertex:nv,color_fragment:iv,color_pars_fragment:sv,color_pars_vertex:rv,color_vertex:ov,common:av,cube_uv_reflection_fragment:lv,defaultnormal_vertex:cv,displacementmap_pars_vertex:hv,displacementmap_vertex:uv,emissivemap_fragment:fv,emissivemap_pars_fragment:dv,colorspace_fragment:pv,colorspace_pars_fragment:mv,envmap_fragment:gv,envmap_common_pars_fragment:xv,envmap_pars_fragment:vv,envmap_pars_vertex:yv,envmap_physical_pars_fragment:Pv,envmap_vertex:Mv,fog_vertex:_v,fog_pars_vertex:bv,fog_fragment:wv,fog_pars_fragment:Sv,gradientmap_pars_fragment:Ev,lightmap_pars_fragment:Tv,lights_lambert_fragment:Av,lights_lambert_pars_fragment:Rv,lights_pars_begin:Cv,lights_toon_fragment:Iv,lights_toon_pars_fragment:Lv,lights_phong_fragment:Dv,lights_phong_pars_fragment:Uv,lights_physical_fragment:zv,lights_physical_pars_fragment:Nv,lights_fragment_begin:Fv,lights_fragment_maps:Ov,lights_fragment_end:Bv,logdepthbuf_fragment:Hv,logdepthbuf_pars_fragment:kv,logdepthbuf_pars_vertex:Gv,logdepthbuf_vertex:Vv,map_fragment:Wv,map_pars_fragment:qv,map_particle_fragment:Xv,map_particle_pars_fragment:$v,metalnessmap_fragment:Yv,metalnessmap_pars_fragment:jv,morphinstance_vertex:Kv,morphcolor_vertex:Zv,morphnormal_vertex:Jv,morphtarget_pars_vertex:Qv,morphtarget_vertex:ty,normal_fragment_begin:ey,normal_fragment_maps:ny,normal_pars_fragment:iy,normal_pars_vertex:sy,normal_vertex:ry,normalmap_pars_fragment:oy,clearcoat_normal_fragment_begin:ay,clearcoat_normal_fragment_maps:ly,clearcoat_pars_fragment:cy,iridescence_pars_fragment:hy,opaque_fragment:uy,packing:fy,premultiplied_alpha_fragment:dy,project_vertex:py,dithering_fragment:my,dithering_pars_fragment:gy,roughnessmap_fragment:xy,roughnessmap_pars_fragment:vy,shadowmap_pars_fragment:yy,shadowmap_pars_vertex:My,shadowmap_vertex:_y,shadowmask_pars_fragment:by,skinbase_vertex:wy,skinning_pars_vertex:Sy,skinning_vertex:Ey,skinnormal_vertex:Ty,specularmap_fragment:Ay,specularmap_pars_fragment:Ry,tonemapping_fragment:Cy,tonemapping_pars_fragment:Py,transmission_fragment:Iy,transmission_pars_fragment:Ly,uv_pars_fragment:Dy,uv_pars_vertex:Uy,uv_vertex:zy,worldpos_vertex:Ny,background_vert:Fy,background_frag:Oy,backgroundCube_vert:By,backgroundCube_frag:Hy,cube_vert:ky,cube_frag:Gy,depth_vert:Vy,depth_frag:Wy,distanceRGBA_vert:qy,distanceRGBA_frag:Xy,equirect_vert:$y,equirect_frag:Yy,linedashed_vert:jy,linedashed_frag:Ky,meshbasic_vert:Zy,meshbasic_frag:Jy,meshlambert_vert:Qy,meshlambert_frag:tM,meshmatcap_vert:eM,meshmatcap_frag:nM,meshnormal_vert:iM,meshnormal_frag:sM,meshphong_vert:rM,meshphong_frag:oM,meshphysical_vert:aM,meshphysical_frag:lM,meshtoon_vert:cM,meshtoon_frag:hM,points_vert:uM,points_frag:fM,shadow_vert:dM,shadow_frag:pM,sprite_vert:mM,sprite_frag:gM},Ct={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},bi={basic:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new de(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:fn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:fn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new de(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:fn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:fn([Ct.points,Ct.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:fn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:fn([Ct.common,Ct.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:fn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:fn([Ct.sprite,Ct.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:fn([Ct.common,Ct.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:fn([Ct.lights,Ct.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};bi.physical={uniforms:fn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const il={r:0,b:0,g:0},Zs=new rs,xM=new Le;function vM(e,t,n,i,r,s,o){const a=new de(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?n:t).get(v)),v}function x(y){let v=!1;const _=g(y);_===null?p(a,l):_&&_.isColor&&(p(_,1),v=!0);const b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(y,v){const _=g(v);_&&(_.isCubeTexture||_.mapping===nc)?(h===void 0&&(h=new Re(new _r(1,1,1),new os({name:"BackgroundCubeMaterial",uniforms:ho(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Zs.copy(v.backgroundRotation),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xM.makeRotationFromEuler(Zs)),h.material.toneMapped=le.getTransfer(_.colorSpace)!==me,(u!==_||f!==_.version||d!==e.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=e.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Re(new Ta(2,2),new os({name:"BackgroundMaterial",uniforms:ho(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=le.getTransfer(_.colorSpace)!==me,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=e.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(il,W0(e)),i.buffers.color.setClear(il.r,il.g,il.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:M}}function yM(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(w,A,C,R,I){let N=!1;const F=u(R,C,A);s!==F&&(s=F,c(s.object)),N=d(w,R,C,I),N&&g(w,R,C,I),I!==null&&t.update(I,e.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,v(w,A,C,R),I!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return e.createVertexArray()}function c(w){return e.bindVertexArray(w)}function h(w){return e.deleteVertexArray(w)}function u(w,A,C){const R=C.wireframe===!0;let I=i[w.id];I===void 0&&(I={},i[w.id]=I);let N=I[A.id];N===void 0&&(N={},I[A.id]=N);let F=N[R];return F===void 0&&(F=f(l()),N[R]=F),F}function f(w){const A=[],C=[],R=[];for(let I=0;I<n;I++)A[I]=0,C[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:R,object:w,attributes:{},index:null}}function d(w,A,C,R){const I=s.attributes,N=A.attributes;let F=0;const H=C.getAttributes();for(const U in H)if(H[U].location>=0){const D=I[U];let G=N[U];if(G===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(G=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(G=w.instanceColor)),D===void 0||D.attribute!==G||G&&D.data!==G.data)return!0;F++}return s.attributesNum!==F||s.index!==R}function g(w,A,C,R){const I={},N=A.attributes;let F=0;const H=C.getAttributes();for(const U in H)if(H[U].location>=0){let D=N[U];D===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(D=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(D=w.instanceColor));const G={};G.attribute=D,D&&D.data&&(G.data=D.data),I[U]=G,F++}s.attributes=I,s.attributesNum=F,s.index=R}function x(){const w=s.newAttributes;for(let A=0,C=w.length;A<C;A++)w[A]=0}function m(w){p(w,0)}function p(w,A){const C=s.newAttributes,R=s.enabledAttributes,I=s.attributeDivisors;C[w]=1,R[w]===0&&(e.enableVertexAttribArray(w),R[w]=1),I[w]!==A&&(e.vertexAttribDivisor(w,A),I[w]=A)}function M(){const w=s.newAttributes,A=s.enabledAttributes;for(let C=0,R=A.length;C<R;C++)A[C]!==w[C]&&(e.disableVertexAttribArray(C),A[C]=0)}function y(w,A,C,R,I,N,F){F===!0?e.vertexAttribIPointer(w,A,C,I,N):e.vertexAttribPointer(w,A,C,R,I,N)}function v(w,A,C,R){x();const I=R.attributes,N=C.getAttributes(),F=A.defaultAttributeValues;for(const H in N){const U=N[H];if(U.location>=0){let B=I[H];if(B===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(B=w.instanceColor)),B!==void 0){const D=B.normalized,G=B.itemSize,X=t.get(B);if(X===void 0)continue;const W=X.buffer,Z=X.type,nt=X.bytesPerElement,V=Z===e.INT||Z===e.UNSIGNED_INT||B.gpuType===$u;if(B.isInterleavedBufferAttribute){const $=B.data,Q=$.stride,tt=B.offset;if($.isInstancedInterleavedBuffer){for(let Y=0;Y<U.locationSize;Y++)p(U.location+Y,$.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Y=0;Y<U.locationSize;Y++)m(U.location+Y);e.bindBuffer(e.ARRAY_BUFFER,W);for(let Y=0;Y<U.locationSize;Y++)y(U.location+Y,G/U.locationSize,Z,D,Q*nt,(tt+G/U.locationSize*Y)*nt,V)}else{if(B.isInstancedBufferAttribute){for(let $=0;$<U.locationSize;$++)p(U.location+$,B.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let $=0;$<U.locationSize;$++)m(U.location+$);e.bindBuffer(e.ARRAY_BUFFER,W);for(let $=0;$<U.locationSize;$++)y(U.location+$,G/U.locationSize,Z,D,G*nt,G/U.locationSize*$*nt,V)}}else if(F!==void 0){const D=F[H];if(D!==void 0)switch(D.length){case 2:e.vertexAttrib2fv(U.location,D);break;case 3:e.vertexAttrib3fv(U.location,D);break;case 4:e.vertexAttrib4fv(U.location,D);break;default:e.vertexAttrib1fv(U.location,D)}}}}M()}function _(){T();for(const w in i){const A=i[w];for(const C in A){const R=A[C];for(const I in R)h(R[I].object),delete R[I];delete A[C]}delete i[w]}}function b(w){if(i[w.id]===void 0)return;const A=i[w.id];for(const C in A){const R=A[C];for(const I in R)h(R[I].object),delete R[I];delete A[C]}delete i[w.id]}function E(w){for(const A in i){const C=i[A];if(C[w.id]===void 0)continue;const R=C[w.id];for(const I in R)h(R[I].object),delete R[I];delete C[w.id]}}function T(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:_,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function MM(e,t,n){let i;function r(c){i=c}function s(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,u){u!==0&&(e.drawArraysInstanced(i,c,h,u),n.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];n.update(d,i,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];n.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function _M(e,t,n,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==Qn&&i.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const T=E===ba&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ss&&i.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ai&&!T)}function l(E){if(E==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),_=g>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:_,maxSamples:b}}function bM(e){const t=this;let n=null,i=0,r=!1,s=!1;const o=new Qs,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){n=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=e.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const M=s?0:i,y=M*4;let v=p.clippingState||null;l.value=v,v=h(g,f,y,d);for(let _=0;_!==y;++_)v[_]=n[_];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function wM(e){let t=new WeakMap;function n(o,a){return a===Uh?o.mapping=lo:a===zh&&(o.mapping=co),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Uh||a===zh)if(t.has(o)){const l=t.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new T1(l.height);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const jr=4,_d=[.125,.215,.35,.446,.526,.582],sr=20,Qc=new U1,bd=new de;let th=null,eh=0,nh=0,ih=!1;const tr=(1+Math.sqrt(5))/2,Or=1/tr,wd=[new et(-tr,Or,0),new et(tr,Or,0),new et(-Or,0,tr),new et(Or,0,tr),new et(0,tr,-Or),new et(0,tr,Or),new et(-1,1,-1),new et(1,1,-1),new et(-1,1,1),new et(1,1,1)],SM=new et;class Sd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=SM}=s;th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(th,eh,nh),this._renderer.xr.enabled=ih,t.scissorTest=!1,sl(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===lo||t.mapping===co?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Ti,minFilter:Ti,generateMipmaps:!1,type:ba,format:Qn,colorSpace:pr,depthBuffer:!1},r=Ed(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ed(t,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=EM(s)),this._blurMaterial=TM(s,t,n)}return r}_compileMaterial(t){const n=new Re(this._lodPlanes[0],t);this._renderer.compile(n,Qc)}_sceneToCubeUV(t,n,i,r,s){const l=new Kn(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(bd),u.toneMapping=Ps,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const x=new fa({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),m=new Re(new _r,x);let p=!1;const M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,p=!0):(x.color.copy(bd),p=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));const _=this._cubeSize;sl(r,v*_,y>2?_:0,_,_),u.setRenderTarget(r),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=M}_textureToCubeUV(t,n){const i=this._renderer,r=t.mapping===lo||t.mapping===co;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Td());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;sl(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Qc)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=wd[(r-s-1)%wd.length];this._blur(t,s-1,s,o,a)}n.autoClear=i}_blur(t,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,n,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Re(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*sr-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):sr;m>sr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${sr}`);const p=[];let M=0;for(let E=0;E<sr;++E){const T=E/x,S=Math.exp(-T*T/2);p.push(S),E===0?M+=S:E<m&&(M+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;const v=this._sizeLods[r],_=3*v*(r>y-jr?r-y+jr:0),b=4*(this._cubeSize-v);sl(n,_,b,3*v,2*v),l.setRenderTarget(n),l.render(u,Qc)}}function EM(e){const t=[],n=[],i=[];let r=e;const s=e-jr+1+_d.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let l=1/a;o>e-jr?l=_d[o-e+jr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),y=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let b=0;b<d;b++){const E=b%3*2/3-1,T=b>2?0:-1,S=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];M.set(S,x*g*b),y.set(f,m*g*b);const w=[b,b,b,b,b,b];v.set(w,p*g*b)}const _=new De;_.setAttribute("position",new Ae(M,x)),_.setAttribute("uv",new Ae(y,m)),_.setAttribute("faceIndex",new Ae(v,p)),t.push(_),r>jr&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Ed(e,t,n){const i=new mr(e,t,n);return i.texture.mapping=nc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sl(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function TM(e,t,n){const i=new Float32Array(sr),r=new et(0,1,0);return new os({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:of(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Td(){return new os({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:of(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Ad(){return new os({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function of(){return`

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
	`}function AM(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Uh||l===zh,h=l===lo||l===co;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return n===null&&(n=new Sd(e)),u=c?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(n===null&&(n=new Sd(e)),u=c?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function RM(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&ua("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function CM(e,t,n,i){const r={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,n.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],e.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const M=d.array;x=d.version;for(let y=0,v=M.length;y<v;y+=3){const _=M[y+0],b=M[y+1],E=M[y+2];f.push(_,b,b,E,E,_)}}else if(g!==void 0){const M=g.array;x=g.version;for(let y=0,v=M.length/3-1;y<v;y+=3){const _=y+0,b=y+1,E=y+2;f.push(_,b,b,E,E,_)}}else return;const m=new(O0(f)?V0:G0)(f,1);m.version=x;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function PM(e,t,n){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){e.drawElements(i,d,s,f*o),n.update(d,i,1)}function c(f,d,g){g!==0&&(e.drawElementsInstanced(i,d,s,f*o,g),n.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];n.update(m,i,1)}function u(f,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*x[M];n.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function IM(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(s/3);break;case e.LINES:n.lines+=a*(s/2);break;case e.LINE_STRIP:n.lines+=a*(s-1);break;case e.LINE_LOOP:n.lines+=a*s;break;case e.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function LM(e,t,n){const i=new WeakMap,r=new _e;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let S=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,_=1;v>t.maxTextureSize&&(_=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const b=new Float32Array(v*_*4*u),E=new B0(b,v,_,u);E.type=Ai,E.needsUpdate=!0;const T=y*4;for(let w=0;w<u;w++){const A=m[w],C=p[w],R=M[w],I=v*_*4*w;for(let N=0;N<A.count;N++){const F=N*T;d===!0&&(r.fromBufferAttribute(A,N),b[I+F+0]=r.x,b[I+F+1]=r.y,b[I+F+2]=r.z,b[I+F+3]=0),g===!0&&(r.fromBufferAttribute(C,N),b[I+F+4]=r.x,b[I+F+5]=r.y,b[I+F+6]=r.z,b[I+F+7]=0),x===!0&&(r.fromBufferAttribute(R,N),b[I+F+8]=r.x,b[I+F+9]=r.y,b[I+F+10]=r.z,b[I+F+11]=R.itemSize===4?r.w:1)}}f={count:u,texture:E,size:new ne(v,_)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:s}}function DM(e,t,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}const J0=new on,Rd=new j0(1,1),Q0=new B0,tm=new l1,em=new X0,Cd=[],Pd=[],Id=new Float32Array(16),Ld=new Float32Array(9),Dd=new Float32Array(4);function So(e,t,n){const i=e[0];if(i<=0||i>0)return e;const r=t*n;let s=Cd[r];if(s===void 0&&(s=new Float32Array(r),Cd[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(s,a)}return s}function Ne(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Fe(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function sc(e,t){let n=Pd[t];n===void 0&&(n=new Int32Array(t),Pd[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function UM(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function zM(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ne(n,t))return;e.uniform2fv(this.addr,t),Fe(n,t)}}function NM(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ne(n,t))return;e.uniform3fv(this.addr,t),Fe(n,t)}}function FM(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ne(n,t))return;e.uniform4fv(this.addr,t),Fe(n,t)}}function OM(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ne(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Fe(n,t)}else{if(Ne(n,i))return;Dd.set(i),e.uniformMatrix2fv(this.addr,!1,Dd),Fe(n,i)}}function BM(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ne(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Fe(n,t)}else{if(Ne(n,i))return;Ld.set(i),e.uniformMatrix3fv(this.addr,!1,Ld),Fe(n,i)}}function HM(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ne(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Fe(n,t)}else{if(Ne(n,i))return;Id.set(i),e.uniformMatrix4fv(this.addr,!1,Id),Fe(n,i)}}function kM(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function GM(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ne(n,t))return;e.uniform2iv(this.addr,t),Fe(n,t)}}function VM(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ne(n,t))return;e.uniform3iv(this.addr,t),Fe(n,t)}}function WM(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ne(n,t))return;e.uniform4iv(this.addr,t),Fe(n,t)}}function qM(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function XM(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ne(n,t))return;e.uniform2uiv(this.addr,t),Fe(n,t)}}function $M(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ne(n,t))return;e.uniform3uiv(this.addr,t),Fe(n,t)}}function YM(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ne(n,t))return;e.uniform4uiv(this.addr,t),Fe(n,t)}}function jM(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_2D_SHADOW?(Rd.compareFunction=F0,s=Rd):s=J0,n.setTexture2D(t||s,r)}function KM(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||tm,r)}function ZM(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||em,r)}function JM(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||Q0,r)}function QM(e){switch(e){case 5126:return UM;case 35664:return zM;case 35665:return NM;case 35666:return FM;case 35674:return OM;case 35675:return BM;case 35676:return HM;case 5124:case 35670:return kM;case 35667:case 35671:return GM;case 35668:case 35672:return VM;case 35669:case 35673:return WM;case 5125:return qM;case 36294:return XM;case 36295:return $M;case 36296:return YM;case 35678:case 36198:case 36298:case 36306:case 35682:return jM;case 35679:case 36299:case 36307:return KM;case 35680:case 36300:case 36308:case 36293:return ZM;case 36289:case 36303:case 36311:case 36292:return JM}}function t_(e,t){e.uniform1fv(this.addr,t)}function e_(e,t){const n=So(t,this.size,2);e.uniform2fv(this.addr,n)}function n_(e,t){const n=So(t,this.size,3);e.uniform3fv(this.addr,n)}function i_(e,t){const n=So(t,this.size,4);e.uniform4fv(this.addr,n)}function s_(e,t){const n=So(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function r_(e,t){const n=So(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function o_(e,t){const n=So(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function a_(e,t){e.uniform1iv(this.addr,t)}function l_(e,t){e.uniform2iv(this.addr,t)}function c_(e,t){e.uniform3iv(this.addr,t)}function h_(e,t){e.uniform4iv(this.addr,t)}function u_(e,t){e.uniform1uiv(this.addr,t)}function f_(e,t){e.uniform2uiv(this.addr,t)}function d_(e,t){e.uniform3uiv(this.addr,t)}function p_(e,t){e.uniform4uiv(this.addr,t)}function m_(e,t,n){const i=this.cache,r=t.length,s=sc(n,r);Ne(i,s)||(e.uniform1iv(this.addr,s),Fe(i,s));for(let o=0;o!==r;++o)n.setTexture2D(t[o]||J0,s[o])}function g_(e,t,n){const i=this.cache,r=t.length,s=sc(n,r);Ne(i,s)||(e.uniform1iv(this.addr,s),Fe(i,s));for(let o=0;o!==r;++o)n.setTexture3D(t[o]||tm,s[o])}function x_(e,t,n){const i=this.cache,r=t.length,s=sc(n,r);Ne(i,s)||(e.uniform1iv(this.addr,s),Fe(i,s));for(let o=0;o!==r;++o)n.setTextureCube(t[o]||em,s[o])}function v_(e,t,n){const i=this.cache,r=t.length,s=sc(n,r);Ne(i,s)||(e.uniform1iv(this.addr,s),Fe(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(t[o]||Q0,s[o])}function y_(e){switch(e){case 5126:return t_;case 35664:return e_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return o_;case 5124:case 35670:return a_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return f_;case 36295:return d_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return v_}}class M_{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=QM(n.type)}}class __{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=y_(n.type)}}class b_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,n[a.id],i)}}}const sh=/(\w+)(\])?(\[|\.)?/g;function Ud(e,t){e.seq.push(t),e.map[t.id]=t}function w_(e,t,n){const i=e.name,r=i.length;for(sh.lastIndex=0;;){const s=sh.exec(i),o=sh.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ud(n,c===void 0?new M_(a,e,t):new __(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new b_(a),Ud(n,u)),n=u}}}class El{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(n,r),o=t.getUniformLocation(n,s.name);w_(s,o,this)}}setValue(t,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(t,i,r)}setOptional(t,n,i){const r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,n){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in n&&i.push(o)}return i}}function zd(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const S_=37297;let E_=0;function T_(e,t){const n=e.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Nd=new Qt;function A_(e){le._getMatrix(Nd,le.workingColorSpace,e);const t=`mat3( ${Nd.elements.map(n=>n.toFixed(4))} )`;switch(le.getTransfer(e)){case Pl:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Fd(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+T_(e.getShaderSource(t),a)}else return s}function R_(e,t){const n=A_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function C_(e,t){let n;switch(t){case zx:n="Linear";break;case Nx:n="Reinhard";break;case Fx:n="Cineon";break;case Ox:n="ACESFilmic";break;case Hx:n="AgX";break;case kx:n="Neutral";break;case Bx:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const rl=new et;function P_(){le.getLuminanceCoefficients(rl);const e=rl.x.toFixed(4),t=rl.y.toFixed(4),n=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function L_(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function D_(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=e.getActiveAttrib(t,r),o=s.name;let a=1;s.type===e.FLOAT_MAT2&&(a=2),s.type===e.FLOAT_MAT3&&(a=3),s.type===e.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Xo(e){return e!==""}function Od(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const U_=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(e){return e.replace(U_,N_)}const z_=new Map;function N_(e,t){let n=te[t];if(n===void 0){const i=z_.get(t);if(i!==void 0)n=te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return du(n)}const F_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(e){return e.replace(F_,O_)}function O_(e,t,n,i){let r="";for(let s=parseInt(t);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function kd(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function B_(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===T0?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===px?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Qi&&(t="SHADOWMAP_TYPE_VSM"),t}function H_(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case lo:case co:t="ENVMAP_TYPE_CUBE";break;case nc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function k_(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case co:t="ENVMAP_MODE_REFRACTION";break}return t}function G_(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case A0:t="ENVMAP_BLENDING_MULTIPLY";break;case Dx:t="ENVMAP_BLENDING_MIX";break;case Ux:t="ENVMAP_BLENDING_ADD";break}return t}function V_(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function W_(e,t,n,i){const r=e.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=B_(n),c=H_(n),h=k_(n),u=G_(n),f=V_(n),d=I_(n),g=L_(s),x=r.createProgram();let m,p,M=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Xo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Xo).join(`
`),p.length>0&&(p+=`
`)):(m=[kd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),p=[kd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ps?"#define TONE_MAPPING":"",n.toneMapping!==Ps?te.tonemapping_pars_fragment:"",n.toneMapping!==Ps?C_("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,R_("linearToOutputTexel",n.outputColorSpace),P_(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Xo).join(`
`)),o=du(o),o=Od(o,n),o=Bd(o,n),a=du(a),a=Od(a,n),a=Bd(a,n),o=Hd(o),a=Hd(a),n.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",n.glslVersion===vn?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===vn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+m+o,v=M+p+a,_=zd(r,r.VERTEX_SHADER,y),b=zd(r,r.FRAGMENT_SHADER,v);r.attachShader(x,_),r.attachShader(x,b),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function E(A){if(e.debug.checkShaderErrors){const C=r.getProgramInfoLog(x)||"",R=r.getShaderInfoLog(_)||"",I=r.getShaderInfoLog(b)||"",N=C.trim(),F=R.trim(),H=I.trim();let U=!0,B=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(U=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,x,_,b);else{const D=Fd(r,_,"vertex"),G=Fd(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+D+`
`+G)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||H==="")&&(B=!1);B&&(A.diagnostics={runnable:U,programLog:N,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:p}})}r.deleteShader(_),r.deleteShader(b),T=new El(r,x),S=D_(r,x)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let w=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(x,S_)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=E_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=b,this}let q_=0;class X_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new $_(t),n.set(t,i)),i}}class $_{constructor(t){this.id=q_++,this.code=t,this.usedTimes=0}}function Y_(e,t,n,i,r,s,o){const a=new H0,l=new X_,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,w,A,C,R){const I=C.fog,N=R.geometry,F=S.isMeshStandardMaterial?C.environment:null,H=(S.isMeshStandardMaterial?n:t).get(S.envMap||F),U=H&&H.mapping===nc?H.image.height:null,B=g[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const D=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,G=D!==void 0?D.length:0;let X=0;N.morphAttributes.position!==void 0&&(X=1),N.morphAttributes.normal!==void 0&&(X=2),N.morphAttributes.color!==void 0&&(X=3);let W,Z,nt,V;if(B){const ee=bi[B];W=ee.vertexShader,Z=ee.fragmentShader}else W=S.vertexShader,Z=S.fragmentShader,l.update(S),nt=l.getVertexShaderID(S),V=l.getFragmentShaderID(S);const $=e.getRenderTarget(),Q=e.state.buffers.depth.getReversed(),tt=R.isInstancedMesh===!0,Y=R.isBatchedMesh===!0,rt=!!S.map,pt=!!S.matcap,O=!!H,gt=!!S.aoMap,_t=!!S.lightMap,yt=!!S.bumpMap,dt=!!S.normalMap,kt=!!S.displacementMap,xt=!!S.emissiveMap,Rt=!!S.metalnessMap,$t=!!S.roughnessMap,Wt=S.anisotropy>0,k=S.clearcoat>0,P=S.dispersion>0,J=S.iridescence>0,at=S.sheen>0,ft=S.transmission>0,ot=Wt&&!!S.anisotropyMap,Lt=k&&!!S.clearcoatMap,Mt=k&&!!S.clearcoatNormalMap,Ut=k&&!!S.clearcoatRoughnessMap,Dt=J&&!!S.iridescenceMap,mt=J&&!!S.iridescenceThicknessMap,At=at&&!!S.sheenColorMap,Gt=at&&!!S.sheenRoughnessMap,zt=!!S.specularMap,Et=!!S.specularColorMap,Vt=!!S.specularIntensityMap,q=ft&&!!S.transmissionMap,ht=ft&&!!S.thicknessMap,ut=!!S.gradientMap,wt=!!S.alphaMap,ct=S.alphaTest>0,lt=!!S.alphaHash,Tt=!!S.extensions;let Bt=Ps;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Bt=e.toneMapping);const Zt={shaderID:B,shaderType:S.type,shaderName:S.name,vertexShader:W,fragmentShader:Z,defines:S.defines,customVertexShaderID:nt,customFragmentShaderID:V,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Y,batchingColor:Y&&R._colorsTexture!==null,instancing:tt,instancingColor:tt&&R.instanceColor!==null,instancingMorph:tt&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?e.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:pr,alphaToCoverage:!!S.alphaToCoverage,map:rt,matcap:pt,envMap:O,envMapMode:O&&H.mapping,envMapCubeUVHeight:U,aoMap:gt,lightMap:_t,bumpMap:yt,normalMap:dt,displacementMap:f&&kt,emissiveMap:xt,normalMapObjectSpace:dt&&S.normalMapType===Xx,normalMapTangentSpace:dt&&S.normalMapType===qx,metalnessMap:Rt,roughnessMap:$t,anisotropy:Wt,anisotropyMap:ot,clearcoat:k,clearcoatMap:Lt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Ut,dispersion:P,iridescence:J,iridescenceMap:Dt,iridescenceThicknessMap:mt,sheen:at,sheenColorMap:At,sheenRoughnessMap:Gt,specularMap:zt,specularColorMap:Et,specularIntensityMap:Vt,transmission:ft,transmissionMap:q,thicknessMap:ht,gradientMap:ut,opaque:S.transparent===!1&&S.blending===no&&S.alphaToCoverage===!1,alphaMap:wt,alphaTest:ct,alphaHash:lt,combine:S.combine,mapUv:rt&&x(S.map.channel),aoMapUv:gt&&x(S.aoMap.channel),lightMapUv:_t&&x(S.lightMap.channel),bumpMapUv:yt&&x(S.bumpMap.channel),normalMapUv:dt&&x(S.normalMap.channel),displacementMapUv:kt&&x(S.displacementMap.channel),emissiveMapUv:xt&&x(S.emissiveMap.channel),metalnessMapUv:Rt&&x(S.metalnessMap.channel),roughnessMapUv:$t&&x(S.roughnessMap.channel),anisotropyMapUv:ot&&x(S.anisotropyMap.channel),clearcoatMapUv:Lt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:At&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&x(S.sheenRoughnessMap.channel),specularMapUv:zt&&x(S.specularMap.channel),specularColorMapUv:Et&&x(S.specularColorMap.channel),specularIntensityMapUv:Vt&&x(S.specularIntensityMap.channel),transmissionMapUv:q&&x(S.transmissionMap.channel),thicknessMapUv:ht&&x(S.thicknessMap.channel),alphaMapUv:wt&&x(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(dt||Wt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(rt||wt),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:R.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:X,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:Bt,decodeVideoTexture:rt&&S.map.isVideoTexture===!0&&le.getTransfer(S.map.colorSpace)===me,decodeVideoTextureEmissive:xt&&S.emissiveMap.isVideoTexture===!0&&le.getTransfer(S.emissiveMap.colorSpace)===me,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===rn,flipSided:S.side===Tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Tt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&S.extensions.multiDraw===!0||Y)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Zt.vertexUv1s=c.has(1),Zt.vertexUv2s=c.has(2),Zt.vertexUv3s=c.has(3),c.clear(),Zt}function p(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const A in S.defines)w.push(A),w.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(M(w,S),y(w,S),w.push(e.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function M(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function y(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const w=g[S.type];let A;if(w){const C=bi[w];A=b1.clone(C.uniforms)}else A=S.uniforms;return A}function _(S,w){let A;for(let C=0,R=h.length;C<R;C++){const I=h[C];if(I.cacheKey===w){A=I,++A.usedTimes;break}}return A===void 0&&(A=new W_(e,w,S,s),h.push(A)),A}function b(S){if(--S.usedTimes===0){const w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:_,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:T}}function j_(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function r(o,a,l){e.get(o)[a]=l}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:s}}function K_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Gd(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Vd(){const e=[];let t=0;const n=[],i=[],r=[];function s(){t=0,n.length=0,i.length=0,r.length=0}function o(u,f,d,g,x,m){let p=e[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},e[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):n.push(p)}function l(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):n.unshift(p)}function c(u,f){n.length>1&&n.sort(u||K_),i.length>1&&i.sort(f||Gd),r.length>1&&r.sort(f||Gd)}function h(){for(let u=t,f=e.length;u<f;u++){const d=e[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Z_(){let e=new WeakMap;function t(i,r){const s=e.get(i);let o;return s===void 0?(o=new Vd,e.set(i,[o])):r>=s.length?(o=new Vd,s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function J_(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new et,color:new de};break;case"SpotLight":n={position:new et,direction:new et,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new et,color:new de,distance:0,decay:0};break;case"HemisphereLight":n={direction:new et,skyColor:new de,groundColor:new de};break;case"RectAreaLight":n={color:new de,position:new et,halfWidth:new et,halfHeight:new et};break}return e[t.id]=n,n}}}function Q_(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let tb=0;function eb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function nb(e){const t=new J_,n=Q_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new et);const r=new et,s=new Le,o=new Le;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,M=0,y=0,v=0,_=0,b=0,E=0;c.sort(eb);for(let S=0,w=c.length;S<w;S++){const A=c[S],C=A.color,R=A.intensity,I=A.distance,N=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=C.r*R,u+=C.g*R,f+=C.b*R;else if(A.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(A.sh.coefficients[F],R);E++}else if(A.isDirectionalLight){const F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const H=A.shadow,U=n.get(A);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,i.directionalShadow[d]=U,i.directionalShadowMap[d]=N,i.directionalShadowMatrix[d]=A.shadow.matrix,M++}i.directional[d]=F,d++}else if(A.isSpotLight){const F=t.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(C).multiplyScalar(R),F.distance=I,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,i.spot[x]=F;const H=A.shadow;if(A.map&&(i.spotLightMap[_]=A.map,_++,H.updateMatrices(A),A.castShadow&&b++),i.spotLightMatrix[x]=H.matrix,A.castShadow){const U=n.get(A);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,i.spotShadow[x]=U,i.spotShadowMap[x]=N,v++}x++}else if(A.isRectAreaLight){const F=t.get(A);F.color.copy(C).multiplyScalar(R),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=F,m++}else if(A.isPointLight){const F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){const H=A.shadow,U=n.get(A);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,U.shadowCameraNear=H.camera.near,U.shadowCameraFar=H.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=A.shadow.matrix,y++}i.point[g]=F,g++}else if(A.isHemisphereLight){const F=t.get(A);F.skyColor.copy(A.color).multiplyScalar(R),F.groundColor.copy(A.groundColor).multiplyScalar(R),i.hemi[p]=F,p++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const T=i.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==M||T.numPointShadows!==y||T.numSpotShadows!==v||T.numSpotMaps!==_||T.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+_-b,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=E,T.directionalLength=d,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=M,T.numPointShadows=y,T.numSpotShadows=v,T.numSpotMaps=_,T.numLightProbes=E,i.version=tb++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const y=c[p];if(y.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(y.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(y.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Wd(e){const t=new nb(e),n=[],i=[];function r(h){c.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function ib(e){let t=new WeakMap;function n(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Wd(e),t.set(r,[a])):s>=o.length?(a=new Wd(e),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:n,dispose:i}}const sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rb=`uniform sampler2D shadow_pass;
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
}`;function ob(e,t,n){let i=new Y0;const r=new ne,s=new ne,o=new _e,a=new L1({depthPacking:Wx}),l=new D1,c={},h=n.maxTextureSize,u={[Ds]:Tn,[Tn]:Ds,[rn]:rn},f=new os({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:sb,fragmentShader:rb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new De;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Re(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=T0;let p=this.type;this.render=function(b,E,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const S=e.getRenderTarget(),w=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),C=e.state;C.setBlending(Cs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const R=p!==Qi&&this.type===Qi,I=p===Qi&&this.type!==Qi;for(let N=0,F=b.length;N<F;N++){const H=b[N],U=H.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const B=U.getFrameExtents();if(r.multiply(B),s.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/B.x),r.x=s.x*B.x,U.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/B.y),r.y=s.y*B.y,U.mapSize.y=s.y)),U.map===null||R===!0||I===!0){const G=this.type!==Qi?{minFilter:Bn,magFilter:Bn}:{};U.map!==null&&U.map.dispose(),U.map=new mr(r.x,r.y,G),U.map.texture.name=H.name+".shadowMap",U.camera.updateProjectionMatrix()}e.setRenderTarget(U.map),e.clear();const D=U.getViewportCount();for(let G=0;G<D;G++){const X=U.getViewport(G);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),C.viewport(o),U.updateMatrices(H,G),i=U.getFrustum(),v(E,T,U.camera,H,this.type)}U.isPointLightShadow!==!0&&this.type===Qi&&M(U,T),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(S,w,A)};function M(b,E){const T=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new mr(r.x,r.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(E,null,T,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(E,null,T,d,x,null)}function y(b,E,T,S){let w=null;const A=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)w=A;else if(w=T.isPointLight===!0?l:a,e.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const C=w.uuid,R=E.uuid;let I=c[C];I===void 0&&(I={},c[C]=I);let N=I[R];N===void 0&&(N=w.clone(),I[R]=N,E.addEventListener("dispose",_)),w=N}if(w.visible=E.visible,w.wireframe=E.wireframe,S===Qi?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:u[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const C=e.properties.get(w);C.light=T}return w}function v(b,E,T,S,w){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===Qi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);const R=t.update(b),I=b.material;if(Array.isArray(I)){const N=R.groups;for(let F=0,H=N.length;F<H;F++){const U=N[F],B=I[U.materialIndex];if(B&&B.visible){const D=y(b,B,S,w);b.onBeforeShadow(e,b,E,T,R,D,U),e.renderBufferDirect(T,null,R,D,b,U),b.onAfterShadow(e,b,E,T,R,D,U)}}}else if(I.visible){const N=y(b,I,S,w);b.onBeforeShadow(e,b,E,T,R,N,null),e.renderBufferDirect(T,null,R,N,b,null),b.onAfterShadow(e,b,E,T,R,N,null)}}const C=b.children;for(let R=0,I=C.length;R<I;R++)v(C[R],E,T,S,w)}function _(b){b.target.removeEventListener("dispose",_);for(const T in c){const S=c[T],w=b.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const ab={[Ah]:Rh,[Ch]:Lh,[Ph]:Dh,[fr]:Ih,[Rh]:Ah,[Lh]:Ch,[Dh]:Ph,[Ih]:fr};function lb(e,t){function n(){let q=!1;const ht=new _e;let ut=null;const wt=new _e(0,0,0,0);return{setMask:function(ct){ut!==ct&&!q&&(e.colorMask(ct,ct,ct,ct),ut=ct)},setLocked:function(ct){q=ct},setClear:function(ct,lt,Tt,Bt,Zt){Zt===!0&&(ct*=Bt,lt*=Bt,Tt*=Bt),ht.set(ct,lt,Tt,Bt),wt.equals(ht)===!1&&(e.clearColor(ct,lt,Tt,Bt),wt.copy(ht))},reset:function(){q=!1,ut=null,wt.set(-1,0,0,0)}}}function i(){let q=!1,ht=!1,ut=null,wt=null,ct=null;return{setReversed:function(lt){if(ht!==lt){const Tt=t.get("EXT_clip_control");lt?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),ht=lt;const Bt=ct;ct=null,this.setClear(Bt)}},getReversed:function(){return ht},setTest:function(lt){lt?$(e.DEPTH_TEST):Q(e.DEPTH_TEST)},setMask:function(lt){ut!==lt&&!q&&(e.depthMask(lt),ut=lt)},setFunc:function(lt){if(ht&&(lt=ab[lt]),wt!==lt){switch(lt){case Ah:e.depthFunc(e.NEVER);break;case Rh:e.depthFunc(e.ALWAYS);break;case Ch:e.depthFunc(e.LESS);break;case fr:e.depthFunc(e.LEQUAL);break;case Ph:e.depthFunc(e.EQUAL);break;case Ih:e.depthFunc(e.GEQUAL);break;case Lh:e.depthFunc(e.GREATER);break;case Dh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}wt=lt}},setLocked:function(lt){q=lt},setClear:function(lt){ct!==lt&&(ht&&(lt=1-lt),e.clearDepth(lt),ct=lt)},reset:function(){q=!1,ut=null,wt=null,ct=null,ht=!1}}}function r(){let q=!1,ht=null,ut=null,wt=null,ct=null,lt=null,Tt=null,Bt=null,Zt=null;return{setTest:function(ee){q||(ee?$(e.STENCIL_TEST):Q(e.STENCIL_TEST))},setMask:function(ee){ht!==ee&&!q&&(e.stencilMask(ee),ht=ee)},setFunc:function(ee,Ze,qe){(ut!==ee||wt!==Ze||ct!==qe)&&(e.stencilFunc(ee,Ze,qe),ut=ee,wt=Ze,ct=qe)},setOp:function(ee,Ze,qe){(lt!==ee||Tt!==Ze||Bt!==qe)&&(e.stencilOp(ee,Ze,qe),lt=ee,Tt=Ze,Bt=qe)},setLocked:function(ee){q=ee},setClear:function(ee){Zt!==ee&&(e.clearStencil(ee),Zt=ee)},reset:function(){q=!1,ht=null,ut=null,wt=null,ct=null,lt=null,Tt=null,Bt=null,Zt=null}}}const s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,y=null,v=null,_=null,b=null,E=new de(0,0,0),T=0,S=!1,w=null,A=null,C=null,R=null,I=null;const N=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,H=0;const U=e.getParameter(e.VERSION);U.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=H>=1):U.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=H>=2);let B=null,D={};const G=e.getParameter(e.SCISSOR_BOX),X=e.getParameter(e.VIEWPORT),W=new _e().fromArray(G),Z=new _e().fromArray(X);function nt(q,ht,ut,wt){const ct=new Uint8Array(4),lt=e.createTexture();e.bindTexture(q,lt),e.texParameteri(q,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(q,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Tt=0;Tt<ut;Tt++)q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY?e.texImage3D(ht,0,e.RGBA,1,1,wt,0,e.RGBA,e.UNSIGNED_BYTE,ct):e.texImage2D(ht+Tt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ct);return lt}const V={};V[e.TEXTURE_2D]=nt(e.TEXTURE_2D,e.TEXTURE_2D,1),V[e.TEXTURE_CUBE_MAP]=nt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[e.TEXTURE_2D_ARRAY]=nt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),V[e.TEXTURE_3D]=nt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(e.DEPTH_TEST),o.setFunc(fr),yt(!1),dt(Zf),$(e.CULL_FACE),gt(Cs);function $(q){h[q]!==!0&&(e.enable(q),h[q]=!0)}function Q(q){h[q]!==!1&&(e.disable(q),h[q]=!1)}function tt(q,ht){return u[q]!==ht?(e.bindFramebuffer(q,ht),u[q]=ht,q===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=ht),q===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=ht),!0):!1}function Y(q,ht){let ut=d,wt=!1;if(q){ut=f.get(ht),ut===void 0&&(ut=[],f.set(ht,ut));const ct=q.textures;if(ut.length!==ct.length||ut[0]!==e.COLOR_ATTACHMENT0){for(let lt=0,Tt=ct.length;lt<Tt;lt++)ut[lt]=e.COLOR_ATTACHMENT0+lt;ut.length=ct.length,wt=!0}}else ut[0]!==e.BACK&&(ut[0]=e.BACK,wt=!0);wt&&e.drawBuffers(ut)}function rt(q){return g!==q?(e.useProgram(q),g=q,!0):!1}const pt={[ir]:e.FUNC_ADD,[gx]:e.FUNC_SUBTRACT,[xx]:e.FUNC_REVERSE_SUBTRACT};pt[vx]=e.MIN,pt[yx]=e.MAX;const O={[Mx]:e.ZERO,[_x]:e.ONE,[bx]:e.SRC_COLOR,[Eh]:e.SRC_ALPHA,[Rx]:e.SRC_ALPHA_SATURATE,[Tx]:e.DST_COLOR,[Sx]:e.DST_ALPHA,[wx]:e.ONE_MINUS_SRC_COLOR,[Th]:e.ONE_MINUS_SRC_ALPHA,[Ax]:e.ONE_MINUS_DST_COLOR,[Ex]:e.ONE_MINUS_DST_ALPHA,[Cx]:e.CONSTANT_COLOR,[Px]:e.ONE_MINUS_CONSTANT_COLOR,[Ix]:e.CONSTANT_ALPHA,[Lx]:e.ONE_MINUS_CONSTANT_ALPHA};function gt(q,ht,ut,wt,ct,lt,Tt,Bt,Zt,ee){if(q===Cs){x===!0&&(Q(e.BLEND),x=!1);return}if(x===!1&&($(e.BLEND),x=!0),q!==mx){if(q!==m||ee!==S){if((p!==ir||v!==ir)&&(e.blendEquation(e.FUNC_ADD),p=ir,v=ir),ee)switch(q){case no:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Sh:e.blendFunc(e.ONE,e.ONE);break;case Jf:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Qf:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case no:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Sh:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Jf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}M=null,y=null,_=null,b=null,E.set(0,0,0),T=0,m=q,S=ee}return}ct=ct||ht,lt=lt||ut,Tt=Tt||wt,(ht!==p||ct!==v)&&(e.blendEquationSeparate(pt[ht],pt[ct]),p=ht,v=ct),(ut!==M||wt!==y||lt!==_||Tt!==b)&&(e.blendFuncSeparate(O[ut],O[wt],O[lt],O[Tt]),M=ut,y=wt,_=lt,b=Tt),(Bt.equals(E)===!1||Zt!==T)&&(e.blendColor(Bt.r,Bt.g,Bt.b,Zt),E.copy(Bt),T=Zt),m=q,S=!1}function _t(q,ht){q.side===rn?Q(e.CULL_FACE):$(e.CULL_FACE);let ut=q.side===Tn;ht&&(ut=!ut),yt(ut),q.blending===no&&q.transparent===!1?gt(Cs):gt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),s.setMask(q.colorWrite);const wt=q.stencilWrite;a.setTest(wt),wt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),xt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?$(e.SAMPLE_ALPHA_TO_COVERAGE):Q(e.SAMPLE_ALPHA_TO_COVERAGE)}function yt(q){w!==q&&(q?e.frontFace(e.CW):e.frontFace(e.CCW),w=q)}function dt(q){q!==fx?($(e.CULL_FACE),q!==A&&(q===Zf?e.cullFace(e.BACK):q===dx?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Q(e.CULL_FACE),A=q}function kt(q){q!==C&&(F&&e.lineWidth(q),C=q)}function xt(q,ht,ut){q?($(e.POLYGON_OFFSET_FILL),(R!==ht||I!==ut)&&(e.polygonOffset(ht,ut),R=ht,I=ut)):Q(e.POLYGON_OFFSET_FILL)}function Rt(q){q?$(e.SCISSOR_TEST):Q(e.SCISSOR_TEST)}function $t(q){q===void 0&&(q=e.TEXTURE0+N-1),B!==q&&(e.activeTexture(q),B=q)}function Wt(q,ht,ut){ut===void 0&&(B===null?ut=e.TEXTURE0+N-1:ut=B);let wt=D[ut];wt===void 0&&(wt={type:void 0,texture:void 0},D[ut]=wt),(wt.type!==q||wt.texture!==ht)&&(B!==ut&&(e.activeTexture(ut),B=ut),e.bindTexture(q,ht||V[q]),wt.type=q,wt.texture=ht)}function k(){const q=D[B];q!==void 0&&q.type!==void 0&&(e.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function P(){try{e.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function J(){try{e.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function at(){try{e.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ft(){try{e.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ot(){try{e.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Lt(){try{e.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Mt(){try{e.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ut(){try{e.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Dt(){try{e.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function mt(){try{e.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function At(q){W.equals(q)===!1&&(e.scissor(q.x,q.y,q.z,q.w),W.copy(q))}function Gt(q){Z.equals(q)===!1&&(e.viewport(q.x,q.y,q.z,q.w),Z.copy(q))}function zt(q,ht){let ut=c.get(ht);ut===void 0&&(ut=new WeakMap,c.set(ht,ut));let wt=ut.get(q);wt===void 0&&(wt=e.getUniformBlockIndex(ht,q.name),ut.set(q,wt))}function Et(q,ht){const wt=c.get(ht).get(q);l.get(ht)!==wt&&(e.uniformBlockBinding(ht,wt,q.__bindingPointIndex),l.set(ht,wt))}function Vt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},B=null,D={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,y=null,v=null,_=null,b=null,E=new de(0,0,0),T=0,S=!1,w=null,A=null,C=null,R=null,I=null,W.set(0,0,e.canvas.width,e.canvas.height),Z.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:$,disable:Q,bindFramebuffer:tt,drawBuffers:Y,useProgram:rt,setBlending:gt,setMaterial:_t,setFlipSided:yt,setCullFace:dt,setLineWidth:kt,setPolygonOffset:xt,setScissorTest:Rt,activeTexture:$t,bindTexture:Wt,unbindTexture:k,compressedTexImage2D:P,compressedTexImage3D:J,texImage2D:Dt,texImage3D:mt,updateUBOMapping:zt,uniformBlockBinding:Et,texStorage2D:Mt,texStorage3D:Ut,texSubImage2D:at,texSubImage3D:ft,compressedTexSubImage2D:ot,compressedTexSubImage3D:Lt,scissor:At,viewport:Gt,reset:Vt}}function cb(e,t,n,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,P){return d?new OffscreenCanvas(k,P):Ll("canvas")}function x(k,P,J){let at=1;const ft=Wt(k);if((ft.width>J||ft.height>J)&&(at=J/Math.max(ft.width,ft.height)),at<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const ot=Math.floor(at*ft.width),Lt=Math.floor(at*ft.height);u===void 0&&(u=g(ot,Lt));const Mt=P?g(ot,Lt):u;return Mt.width=ot,Mt.height=Lt,Mt.getContext("2d").drawImage(k,0,0,ot,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ot+"x"+Lt+")."),Mt}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),k;return k}function m(k){return k.generateMipmaps}function p(k){e.generateMipmap(k)}function M(k){return k.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?e.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(k,P,J,at,ft=!1){if(k!==null){if(e[k]!==void 0)return e[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let ot=P;if(P===e.RED&&(J===e.FLOAT&&(ot=e.R32F),J===e.HALF_FLOAT&&(ot=e.R16F),J===e.UNSIGNED_BYTE&&(ot=e.R8)),P===e.RED_INTEGER&&(J===e.UNSIGNED_BYTE&&(ot=e.R8UI),J===e.UNSIGNED_SHORT&&(ot=e.R16UI),J===e.UNSIGNED_INT&&(ot=e.R32UI),J===e.BYTE&&(ot=e.R8I),J===e.SHORT&&(ot=e.R16I),J===e.INT&&(ot=e.R32I)),P===e.RG&&(J===e.FLOAT&&(ot=e.RG32F),J===e.HALF_FLOAT&&(ot=e.RG16F),J===e.UNSIGNED_BYTE&&(ot=e.RG8)),P===e.RG_INTEGER&&(J===e.UNSIGNED_BYTE&&(ot=e.RG8UI),J===e.UNSIGNED_SHORT&&(ot=e.RG16UI),J===e.UNSIGNED_INT&&(ot=e.RG32UI),J===e.BYTE&&(ot=e.RG8I),J===e.SHORT&&(ot=e.RG16I),J===e.INT&&(ot=e.RG32I)),P===e.RGB_INTEGER&&(J===e.UNSIGNED_BYTE&&(ot=e.RGB8UI),J===e.UNSIGNED_SHORT&&(ot=e.RGB16UI),J===e.UNSIGNED_INT&&(ot=e.RGB32UI),J===e.BYTE&&(ot=e.RGB8I),J===e.SHORT&&(ot=e.RGB16I),J===e.INT&&(ot=e.RGB32I)),P===e.RGBA_INTEGER&&(J===e.UNSIGNED_BYTE&&(ot=e.RGBA8UI),J===e.UNSIGNED_SHORT&&(ot=e.RGBA16UI),J===e.UNSIGNED_INT&&(ot=e.RGBA32UI),J===e.BYTE&&(ot=e.RGBA8I),J===e.SHORT&&(ot=e.RGBA16I),J===e.INT&&(ot=e.RGBA32I)),P===e.RGB&&(J===e.UNSIGNED_INT_5_9_9_9_REV&&(ot=e.RGB9_E5),J===e.UNSIGNED_INT_10F_11F_11F_REV&&(ot=e.R11F_G11F_B10F)),P===e.RGBA){const Lt=ft?Pl:le.getTransfer(at);J===e.FLOAT&&(ot=e.RGBA32F),J===e.HALF_FLOAT&&(ot=e.RGBA16F),J===e.UNSIGNED_BYTE&&(ot=Lt===me?e.SRGB8_ALPHA8:e.RGBA8),J===e.UNSIGNED_SHORT_4_4_4_4&&(ot=e.RGBA4),J===e.UNSIGNED_SHORT_5_5_5_1&&(ot=e.RGB5_A1)}return(ot===e.R16F||ot===e.R32F||ot===e.RG16F||ot===e.RG32F||ot===e.RGBA16F||ot===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(k,P){let J;return k?P===null||P===dr||P===la?J=e.DEPTH24_STENCIL8:P===Ai?J=e.DEPTH32F_STENCIL8:P===aa&&(J=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===dr||P===la?J=e.DEPTH_COMPONENT24:P===Ai?J=e.DEPTH_COMPONENT32F:P===aa&&(J=e.DEPTH_COMPONENT16),J}function _(k,P){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==Bn&&k.minFilter!==Ti?Math.log2(Math.max(P.width,P.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?P.mipmaps.length:1}function b(k){const P=k.target;P.removeEventListener("dispose",b),T(P),P.isVideoTexture&&h.delete(P)}function E(k){const P=k.target;P.removeEventListener("dispose",E),w(P)}function T(k){const P=i.get(k);if(P.__webglInit===void 0)return;const J=k.source,at=f.get(J);if(at){const ft=at[P.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&S(k),Object.keys(at).length===0&&f.delete(J)}i.remove(k)}function S(k){const P=i.get(k);e.deleteTexture(P.__webglTexture);const J=k.source,at=f.get(J);delete at[P.__cacheKey],o.memory.textures--}function w(k){const P=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(P.__webglFramebuffer[at]))for(let ft=0;ft<P.__webglFramebuffer[at].length;ft++)e.deleteFramebuffer(P.__webglFramebuffer[at][ft]);else e.deleteFramebuffer(P.__webglFramebuffer[at]);P.__webglDepthbuffer&&e.deleteRenderbuffer(P.__webglDepthbuffer[at])}else{if(Array.isArray(P.__webglFramebuffer))for(let at=0;at<P.__webglFramebuffer.length;at++)e.deleteFramebuffer(P.__webglFramebuffer[at]);else e.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&e.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&e.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let at=0;at<P.__webglColorRenderbuffer.length;at++)P.__webglColorRenderbuffer[at]&&e.deleteRenderbuffer(P.__webglColorRenderbuffer[at]);P.__webglDepthRenderbuffer&&e.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const J=k.textures;for(let at=0,ft=J.length;at<ft;at++){const ot=i.get(J[at]);ot.__webglTexture&&(e.deleteTexture(ot.__webglTexture),o.memory.textures--),i.remove(J[at])}i.remove(k)}let A=0;function C(){A=0}function R(){const k=A;return k>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+r.maxTextures),A+=1,k}function I(k){const P=[];return P.push(k.wrapS),P.push(k.wrapT),P.push(k.wrapR||0),P.push(k.magFilter),P.push(k.minFilter),P.push(k.anisotropy),P.push(k.internalFormat),P.push(k.format),P.push(k.type),P.push(k.generateMipmaps),P.push(k.premultiplyAlpha),P.push(k.flipY),P.push(k.unpackAlignment),P.push(k.colorSpace),P.join()}function N(k,P){const J=i.get(k);if(k.isVideoTexture&&Rt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&J.__version!==k.version){const at=k.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(J,k,P);return}}else k.isExternalTexture&&(J.__webglTexture=k.sourceTexture?k.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,J.__webglTexture,e.TEXTURE0+P)}function F(k,P){const J=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&J.__version!==k.version){V(J,k,P);return}n.bindTexture(e.TEXTURE_2D_ARRAY,J.__webglTexture,e.TEXTURE0+P)}function H(k,P){const J=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&J.__version!==k.version){V(J,k,P);return}n.bindTexture(e.TEXTURE_3D,J.__webglTexture,e.TEXTURE0+P)}function U(k,P){const J=i.get(k);if(k.version>0&&J.__version!==k.version){$(J,k,P);return}n.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture,e.TEXTURE0+P)}const B={[Nh]:e.REPEAT,[ws]:e.CLAMP_TO_EDGE,[Fh]:e.MIRRORED_REPEAT},D={[Bn]:e.NEAREST,[Gx]:e.NEAREST_MIPMAP_NEAREST,[Ba]:e.NEAREST_MIPMAP_LINEAR,[Ti]:e.LINEAR,[Rc]:e.LINEAR_MIPMAP_NEAREST,[Ss]:e.LINEAR_MIPMAP_LINEAR},G={[$x]:e.NEVER,[Qx]:e.ALWAYS,[Yx]:e.LESS,[F0]:e.LEQUAL,[jx]:e.EQUAL,[Jx]:e.GEQUAL,[Kx]:e.GREATER,[Zx]:e.NOTEQUAL};function X(k,P){if(P.type===Ai&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Ti||P.magFilter===Rc||P.magFilter===Ba||P.magFilter===Ss||P.minFilter===Ti||P.minFilter===Rc||P.minFilter===Ba||P.minFilter===Ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(k,e.TEXTURE_WRAP_S,B[P.wrapS]),e.texParameteri(k,e.TEXTURE_WRAP_T,B[P.wrapT]),(k===e.TEXTURE_3D||k===e.TEXTURE_2D_ARRAY)&&e.texParameteri(k,e.TEXTURE_WRAP_R,B[P.wrapR]),e.texParameteri(k,e.TEXTURE_MAG_FILTER,D[P.magFilter]),e.texParameteri(k,e.TEXTURE_MIN_FILTER,D[P.minFilter]),P.compareFunction&&(e.texParameteri(k,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(k,e.TEXTURE_COMPARE_FUNC,G[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Bn||P.minFilter!==Ba&&P.minFilter!==Ss||P.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");e.texParameterf(k,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function W(k,P){let J=!1;k.__webglInit===void 0&&(k.__webglInit=!0,P.addEventListener("dispose",b));const at=P.source;let ft=f.get(at);ft===void 0&&(ft={},f.set(at,ft));const ot=I(P);if(ot!==k.__cacheKey){ft[ot]===void 0&&(ft[ot]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ft[ot].usedTimes++;const Lt=ft[k.__cacheKey];Lt!==void 0&&(ft[k.__cacheKey].usedTimes--,Lt.usedTimes===0&&S(P)),k.__cacheKey=ot,k.__webglTexture=ft[ot].texture}return J}function Z(k,P,J){return Math.floor(Math.floor(k/J)/P)}function nt(k,P,J,at){const ot=k.updateRanges;if(ot.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,P.width,P.height,J,at,P.data);else{ot.sort((mt,At)=>mt.start-At.start);let Lt=0;for(let mt=1;mt<ot.length;mt++){const At=ot[Lt],Gt=ot[mt],zt=At.start+At.count,Et=Z(Gt.start,P.width,4),Vt=Z(At.start,P.width,4);Gt.start<=zt+1&&Et===Vt&&Z(Gt.start+Gt.count-1,P.width,4)===Et?At.count=Math.max(At.count,Gt.start+Gt.count-At.start):(++Lt,ot[Lt]=Gt)}ot.length=Lt+1;const Mt=e.getParameter(e.UNPACK_ROW_LENGTH),Ut=e.getParameter(e.UNPACK_SKIP_PIXELS),Dt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,P.width);for(let mt=0,At=ot.length;mt<At;mt++){const Gt=ot[mt],zt=Math.floor(Gt.start/4),Et=Math.ceil(Gt.count/4),Vt=zt%P.width,q=Math.floor(zt/P.width),ht=Et,ut=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Vt),e.pixelStorei(e.UNPACK_SKIP_ROWS,q),n.texSubImage2D(e.TEXTURE_2D,0,Vt,q,ht,ut,J,at,P.data)}k.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,Mt),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(e.UNPACK_SKIP_ROWS,Dt)}}function V(k,P,J){let at=e.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(at=e.TEXTURE_2D_ARRAY),P.isData3DTexture&&(at=e.TEXTURE_3D);const ft=W(k,P),ot=P.source;n.bindTexture(at,k.__webglTexture,e.TEXTURE0+J);const Lt=i.get(ot);if(ot.version!==Lt.__version||ft===!0){n.activeTexture(e.TEXTURE0+J);const Mt=le.getPrimaries(le.workingColorSpace),Ut=P.colorSpace===bs?null:le.getPrimaries(P.colorSpace),Dt=P.colorSpace===bs||Mt===Ut?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let mt=x(P.image,!1,r.maxTextureSize);mt=$t(P,mt);const At=s.convert(P.format,P.colorSpace),Gt=s.convert(P.type);let zt=y(P.internalFormat,At,Gt,P.colorSpace,P.isVideoTexture);X(at,P);let Et;const Vt=P.mipmaps,q=P.isVideoTexture!==!0,ht=Lt.__version===void 0||ft===!0,ut=ot.dataReady,wt=_(P,mt);if(P.isDepthTexture)zt=v(P.format===ha,P.type),ht&&(q?n.texStorage2D(e.TEXTURE_2D,1,zt,mt.width,mt.height):n.texImage2D(e.TEXTURE_2D,0,zt,mt.width,mt.height,0,At,Gt,null));else if(P.isDataTexture)if(Vt.length>0){q&&ht&&n.texStorage2D(e.TEXTURE_2D,wt,zt,Vt[0].width,Vt[0].height);for(let ct=0,lt=Vt.length;ct<lt;ct++)Et=Vt[ct],q?ut&&n.texSubImage2D(e.TEXTURE_2D,ct,0,0,Et.width,Et.height,At,Gt,Et.data):n.texImage2D(e.TEXTURE_2D,ct,zt,Et.width,Et.height,0,At,Gt,Et.data);P.generateMipmaps=!1}else q?(ht&&n.texStorage2D(e.TEXTURE_2D,wt,zt,mt.width,mt.height),ut&&nt(P,mt,At,Gt)):n.texImage2D(e.TEXTURE_2D,0,zt,mt.width,mt.height,0,At,Gt,mt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){q&&ht&&n.texStorage3D(e.TEXTURE_2D_ARRAY,wt,zt,Vt[0].width,Vt[0].height,mt.depth);for(let ct=0,lt=Vt.length;ct<lt;ct++)if(Et=Vt[ct],P.format!==Qn)if(At!==null)if(q){if(ut)if(P.layerUpdates.size>0){const Tt=Md(Et.width,Et.height,P.format,P.type);for(const Bt of P.layerUpdates){const Zt=Et.data.subarray(Bt*Tt/Et.data.BYTES_PER_ELEMENT,(Bt+1)*Tt/Et.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ct,0,0,Bt,Et.width,Et.height,1,At,Zt)}P.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ct,0,0,0,Et.width,Et.height,mt.depth,At,Et.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ct,zt,Et.width,Et.height,mt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?ut&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ct,0,0,0,Et.width,Et.height,mt.depth,At,Gt,Et.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ct,zt,Et.width,Et.height,mt.depth,0,At,Gt,Et.data)}else{q&&ht&&n.texStorage2D(e.TEXTURE_2D,wt,zt,Vt[0].width,Vt[0].height);for(let ct=0,lt=Vt.length;ct<lt;ct++)Et=Vt[ct],P.format!==Qn?At!==null?q?ut&&n.compressedTexSubImage2D(e.TEXTURE_2D,ct,0,0,Et.width,Et.height,At,Et.data):n.compressedTexImage2D(e.TEXTURE_2D,ct,zt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?ut&&n.texSubImage2D(e.TEXTURE_2D,ct,0,0,Et.width,Et.height,At,Gt,Et.data):n.texImage2D(e.TEXTURE_2D,ct,zt,Et.width,Et.height,0,At,Gt,Et.data)}else if(P.isDataArrayTexture)if(q){if(ht&&n.texStorage3D(e.TEXTURE_2D_ARRAY,wt,zt,mt.width,mt.height,mt.depth),ut)if(P.layerUpdates.size>0){const ct=Md(mt.width,mt.height,P.format,P.type);for(const lt of P.layerUpdates){const Tt=mt.data.subarray(lt*ct/mt.data.BYTES_PER_ELEMENT,(lt+1)*ct/mt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,lt,mt.width,mt.height,1,At,Gt,Tt)}P.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,At,Gt,mt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,zt,mt.width,mt.height,mt.depth,0,At,Gt,mt.data);else if(P.isData3DTexture)q?(ht&&n.texStorage3D(e.TEXTURE_3D,wt,zt,mt.width,mt.height,mt.depth),ut&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,At,Gt,mt.data)):n.texImage3D(e.TEXTURE_3D,0,zt,mt.width,mt.height,mt.depth,0,At,Gt,mt.data);else if(P.isFramebufferTexture){if(ht)if(q)n.texStorage2D(e.TEXTURE_2D,wt,zt,mt.width,mt.height);else{let ct=mt.width,lt=mt.height;for(let Tt=0;Tt<wt;Tt++)n.texImage2D(e.TEXTURE_2D,Tt,zt,ct,lt,0,At,Gt,null),ct>>=1,lt>>=1}}else if(Vt.length>0){if(q&&ht){const ct=Wt(Vt[0]);n.texStorage2D(e.TEXTURE_2D,wt,zt,ct.width,ct.height)}for(let ct=0,lt=Vt.length;ct<lt;ct++)Et=Vt[ct],q?ut&&n.texSubImage2D(e.TEXTURE_2D,ct,0,0,At,Gt,Et):n.texImage2D(e.TEXTURE_2D,ct,zt,At,Gt,Et);P.generateMipmaps=!1}else if(q){if(ht){const ct=Wt(mt);n.texStorage2D(e.TEXTURE_2D,wt,zt,ct.width,ct.height)}ut&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,At,Gt,mt)}else n.texImage2D(e.TEXTURE_2D,0,zt,At,Gt,mt);m(P)&&p(at),Lt.__version=ot.version,P.onUpdate&&P.onUpdate(P)}k.__version=P.version}function $(k,P,J){if(P.image.length!==6)return;const at=W(k,P),ft=P.source;n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+J);const ot=i.get(ft);if(ft.version!==ot.__version||at===!0){n.activeTexture(e.TEXTURE0+J);const Lt=le.getPrimaries(le.workingColorSpace),Mt=P.colorSpace===bs?null:le.getPrimaries(P.colorSpace),Ut=P.colorSpace===bs||Lt===Mt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const Dt=P.isCompressedTexture||P.image[0].isCompressedTexture,mt=P.image[0]&&P.image[0].isDataTexture,At=[];for(let lt=0;lt<6;lt++)!Dt&&!mt?At[lt]=x(P.image[lt],!0,r.maxCubemapSize):At[lt]=mt?P.image[lt].image:P.image[lt],At[lt]=$t(P,At[lt]);const Gt=At[0],zt=s.convert(P.format,P.colorSpace),Et=s.convert(P.type),Vt=y(P.internalFormat,zt,Et,P.colorSpace),q=P.isVideoTexture!==!0,ht=ot.__version===void 0||at===!0,ut=ft.dataReady;let wt=_(P,Gt);X(e.TEXTURE_CUBE_MAP,P);let ct;if(Dt){q&&ht&&n.texStorage2D(e.TEXTURE_CUBE_MAP,wt,Vt,Gt.width,Gt.height);for(let lt=0;lt<6;lt++){ct=At[lt].mipmaps;for(let Tt=0;Tt<ct.length;Tt++){const Bt=ct[Tt];P.format!==Qn?zt!==null?q?ut&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,0,0,Bt.width,Bt.height,zt,Bt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,Vt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,0,0,Bt.width,Bt.height,zt,Et,Bt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,Vt,Bt.width,Bt.height,0,zt,Et,Bt.data)}}}else{if(ct=P.mipmaps,q&&ht){ct.length>0&&wt++;const lt=Wt(At[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,wt,Vt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(mt){q?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,At[lt].width,At[lt].height,zt,Et,At[lt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Vt,At[lt].width,At[lt].height,0,zt,Et,At[lt].data);for(let Tt=0;Tt<ct.length;Tt++){const Zt=ct[Tt].image[lt].image;q?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,0,0,Zt.width,Zt.height,zt,Et,Zt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,Vt,Zt.width,Zt.height,0,zt,Et,Zt.data)}}else{q?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,zt,Et,At[lt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Vt,zt,Et,At[lt]);for(let Tt=0;Tt<ct.length;Tt++){const Bt=ct[Tt];q?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,0,0,zt,Et,Bt.image[lt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,Vt,zt,Et,Bt.image[lt])}}}m(P)&&p(e.TEXTURE_CUBE_MAP),ot.__version=ft.version,P.onUpdate&&P.onUpdate(P)}k.__version=P.version}function Q(k,P,J,at,ft,ot){const Lt=s.convert(J.format,J.colorSpace),Mt=s.convert(J.type),Ut=y(J.internalFormat,Lt,Mt,J.colorSpace),Dt=i.get(P),mt=i.get(J);if(mt.__renderTarget=P,!Dt.__hasExternalTextures){const At=Math.max(1,P.width>>ot),Gt=Math.max(1,P.height>>ot);ft===e.TEXTURE_3D||ft===e.TEXTURE_2D_ARRAY?n.texImage3D(ft,ot,Ut,At,Gt,P.depth,0,Lt,Mt,null):n.texImage2D(ft,ot,Ut,At,Gt,0,Lt,Mt,null)}n.bindFramebuffer(e.FRAMEBUFFER,k),xt(P)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,at,ft,mt.__webglTexture,0,kt(P)):(ft===e.TEXTURE_2D||ft>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,at,ft,mt.__webglTexture,ot),n.bindFramebuffer(e.FRAMEBUFFER,null)}function tt(k,P,J){if(e.bindRenderbuffer(e.RENDERBUFFER,k),P.depthBuffer){const at=P.depthTexture,ft=at&&at.isDepthTexture?at.type:null,ot=v(P.stencilBuffer,ft),Lt=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Mt=kt(P);xt(P)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Mt,ot,P.width,P.height):J?e.renderbufferStorageMultisample(e.RENDERBUFFER,Mt,ot,P.width,P.height):e.renderbufferStorage(e.RENDERBUFFER,ot,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Lt,e.RENDERBUFFER,k)}else{const at=P.textures;for(let ft=0;ft<at.length;ft++){const ot=at[ft],Lt=s.convert(ot.format,ot.colorSpace),Mt=s.convert(ot.type),Ut=y(ot.internalFormat,Lt,Mt,ot.colorSpace),Dt=kt(P);J&&xt(P)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Dt,Ut,P.width,P.height):xt(P)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Dt,Ut,P.width,P.height):e.renderbufferStorage(e.RENDERBUFFER,Ut,P.width,P.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Y(k,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,k),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const at=i.get(P.depthTexture);at.__renderTarget=P,(!at.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),N(P.depthTexture,0);const ft=at.__webglTexture,ot=kt(P);if(P.depthTexture.format===ca)xt(P)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ft,0,ot):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ft,0);else if(P.depthTexture.format===ha)xt(P)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ft,0,ot):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function rt(k){const P=i.get(k),J=k.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==k.depthTexture){const at=k.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),at){const ft=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,at.removeEventListener("dispose",ft)};at.addEventListener("dispose",ft),P.__depthDisposeCallback=ft}P.__boundDepthTexture=at}if(k.depthTexture&&!P.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");const at=k.texture.mipmaps;at&&at.length>0?Y(P.__webglFramebuffer[0],k):Y(P.__webglFramebuffer,k)}else if(J){P.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(n.bindFramebuffer(e.FRAMEBUFFER,P.__webglFramebuffer[at]),P.__webglDepthbuffer[at]===void 0)P.__webglDepthbuffer[at]=e.createRenderbuffer(),tt(P.__webglDepthbuffer[at],k,!1);else{const ft=k.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ot=P.__webglDepthbuffer[at];e.bindRenderbuffer(e.RENDERBUFFER,ot),e.framebufferRenderbuffer(e.FRAMEBUFFER,ft,e.RENDERBUFFER,ot)}}else{const at=k.texture.mipmaps;if(at&&at.length>0?n.bindFramebuffer(e.FRAMEBUFFER,P.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=e.createRenderbuffer(),tt(P.__webglDepthbuffer,k,!1);else{const ft=k.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ot=P.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ot),e.framebufferRenderbuffer(e.FRAMEBUFFER,ft,e.RENDERBUFFER,ot)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function pt(k,P,J){const at=i.get(k);P!==void 0&&Q(at.__webglFramebuffer,k,k.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),J!==void 0&&rt(k)}function O(k){const P=k.texture,J=i.get(k),at=i.get(P);k.addEventListener("dispose",E);const ft=k.textures,ot=k.isWebGLCubeRenderTarget===!0,Lt=ft.length>1;if(Lt||(at.__webglTexture===void 0&&(at.__webglTexture=e.createTexture()),at.__version=P.version,o.memory.textures++),ot){J.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer[Mt]=[];for(let Ut=0;Ut<P.mipmaps.length;Ut++)J.__webglFramebuffer[Mt][Ut]=e.createFramebuffer()}else J.__webglFramebuffer[Mt]=e.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer=[];for(let Mt=0;Mt<P.mipmaps.length;Mt++)J.__webglFramebuffer[Mt]=e.createFramebuffer()}else J.__webglFramebuffer=e.createFramebuffer();if(Lt)for(let Mt=0,Ut=ft.length;Mt<Ut;Mt++){const Dt=i.get(ft[Mt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=e.createTexture(),o.memory.textures++)}if(k.samples>0&&xt(k)===!1){J.__webglMultisampledFramebuffer=e.createFramebuffer(),J.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ft.length;Mt++){const Ut=ft[Mt];J.__webglColorRenderbuffer[Mt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,J.__webglColorRenderbuffer[Mt]);const Dt=s.convert(Ut.format,Ut.colorSpace),mt=s.convert(Ut.type),At=y(Ut.internalFormat,Dt,mt,Ut.colorSpace,k.isXRRenderTarget===!0),Gt=kt(k);e.renderbufferStorageMultisample(e.RENDERBUFFER,Gt,At,k.width,k.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Mt,e.RENDERBUFFER,J.__webglColorRenderbuffer[Mt])}e.bindRenderbuffer(e.RENDERBUFFER,null),k.depthBuffer&&(J.__webglDepthRenderbuffer=e.createRenderbuffer(),tt(J.__webglDepthRenderbuffer,k,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ot){n.bindTexture(e.TEXTURE_CUBE_MAP,at.__webglTexture),X(e.TEXTURE_CUBE_MAP,P);for(let Mt=0;Mt<6;Mt++)if(P.mipmaps&&P.mipmaps.length>0)for(let Ut=0;Ut<P.mipmaps.length;Ut++)Q(J.__webglFramebuffer[Mt][Ut],k,P,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ut);else Q(J.__webglFramebuffer[Mt],k,P,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);m(P)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Lt){for(let Mt=0,Ut=ft.length;Mt<Ut;Mt++){const Dt=ft[Mt],mt=i.get(Dt);let At=e.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(At=k.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(At,mt.__webglTexture),X(At,Dt),Q(J.__webglFramebuffer,k,Dt,e.COLOR_ATTACHMENT0+Mt,At,0),m(Dt)&&p(At)}n.unbindTexture()}else{let Mt=e.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Mt=k.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Mt,at.__webglTexture),X(Mt,P),P.mipmaps&&P.mipmaps.length>0)for(let Ut=0;Ut<P.mipmaps.length;Ut++)Q(J.__webglFramebuffer[Ut],k,P,e.COLOR_ATTACHMENT0,Mt,Ut);else Q(J.__webglFramebuffer,k,P,e.COLOR_ATTACHMENT0,Mt,0);m(P)&&p(Mt),n.unbindTexture()}k.depthBuffer&&rt(k)}function gt(k){const P=k.textures;for(let J=0,at=P.length;J<at;J++){const ft=P[J];if(m(ft)){const ot=M(k),Lt=i.get(ft).__webglTexture;n.bindTexture(ot,Lt),p(ot),n.unbindTexture()}}}const _t=[],yt=[];function dt(k){if(k.samples>0){if(xt(k)===!1){const P=k.textures,J=k.width,at=k.height;let ft=e.COLOR_BUFFER_BIT;const ot=k.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Lt=i.get(k),Mt=P.length>1;if(Mt)for(let Dt=0;Dt<P.length;Dt++)n.bindFramebuffer(e.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Dt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Lt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Dt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);const Ut=k.texture.mipmaps;Ut&&Ut.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Dt=0;Dt<P.length;Dt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ft|=e.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ft|=e.STENCIL_BUFFER_BIT)),Mt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);const mt=i.get(P[Dt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,mt,0)}e.blitFramebuffer(0,0,J,at,0,0,J,at,ft,e.NEAREST),l===!0&&(_t.length=0,yt.length=0,_t.push(e.COLOR_ATTACHMENT0+Dt),k.depthBuffer&&k.resolveDepthBuffer===!1&&(_t.push(ot),yt.push(ot),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,yt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_t))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Mt)for(let Dt=0;Dt<P.length;Dt++){n.bindFramebuffer(e.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Dt,e.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);const mt=i.get(P[Dt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Lt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Dt,e.TEXTURE_2D,mt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){const P=k.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[P])}}}function kt(k){return Math.min(r.maxSamples,k.samples)}function xt(k){const P=i.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Rt(k){const P=o.render.frame;h.get(k)!==P&&(h.set(k,P),k.update())}function $t(k,P){const J=k.colorSpace,at=k.format,ft=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||J!==pr&&J!==bs&&(le.getTransfer(J)===me?(at!==Qn||ft!==ss)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),P}function Wt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=C,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=H,this.setTextureCube=U,this.rebindTextures=pt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=xt}function hb(e,t){function n(i,r=bs){let s;const o=le.getTransfer(r);if(i===ss)return e.UNSIGNED_BYTE;if(i===Yu)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ju)return e.UNSIGNED_SHORT_5_5_5_1;if(i===I0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===L0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===C0)return e.BYTE;if(i===P0)return e.SHORT;if(i===aa)return e.UNSIGNED_SHORT;if(i===$u)return e.INT;if(i===dr)return e.UNSIGNED_INT;if(i===Ai)return e.FLOAT;if(i===ba)return e.HALF_FLOAT;if(i===D0)return e.ALPHA;if(i===U0)return e.RGB;if(i===Qn)return e.RGBA;if(i===ca)return e.DEPTH_COMPONENT;if(i===ha)return e.DEPTH_STENCIL;if(i===z0)return e.RED;if(i===Ku)return e.RED_INTEGER;if(i===N0)return e.RG;if(i===Zu)return e.RG_INTEGER;if(i===Ju)return e.RGBA_INTEGER;if(i===_l||i===bl||i===wl||i===Sl)if(o===me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===_l)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===_l)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oh||i===Bh||i===Hh||i===kh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Oh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gh||i===Vh||i===Wh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Gh||i===Vh)return o===me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Wh)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qh||i===Xh||i===$h||i===Yh||i===jh||i===Kh||i===Zh||i===Jh||i===Qh||i===tu||i===eu||i===nu||i===iu||i===su)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===qh)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xh)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$h)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yh)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jh)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kh)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zh)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jh)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qh)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tu)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===eu)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nu)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===iu)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===su)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ru||i===ou||i===au)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===ru)return o===me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ou)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===au)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lu||i===cu||i===hu||i===uu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===lu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===cu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===la?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const ub=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fb=`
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

}`;class db{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new K0(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new os({vertexShader:ub,fragmentShader:fb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Re(new Ta(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pb extends bo{constructor(t,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",m=new db,p={},M=n.getContextAttributes();let y=null,v=null;const _=[],b=[],E=new ne;let T=null;const S=new Kn;S.viewport=new _e;const w=new Kn;w.viewport=new _e;const A=[S,w],C=new z1;let R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=_[V];return $===void 0&&($=new Zc,_[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=_[V];return $===void 0&&($=new Zc,_[V]=$),$.getGripSpace()},this.getHand=function(V){let $=_[V];return $===void 0&&($=new Zc,_[V]=$),$.getHandSpace()};function N(V){const $=b.indexOf(V.inputSource);if($===-1)return;const Q=_[$];Q!==void 0&&(Q.update(V.inputSource,V.frame,c||o),Q.dispatchEvent({type:V.type,data:V.inputSource}))}function F(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",H);for(let V=0;V<_.length;V++){const $=b[V];$!==null&&(b[V]=null,_[V].disconnect($))}R=null,I=null,m.reset();for(const V in p)delete p[V];t.setRenderTarget(y),d=null,f=null,u=null,r=null,v=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",F),r.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await n.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,tt=null,Y=null;M.depth&&(Y=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Q=M.stencil?ha:ca,tt=M.stencil?la:dr);const rt={colorFormat:n.RGBA8,depthFormat:Y,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(rt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new mr(f.textureWidth,f.textureHeight,{format:Qn,type:ss,depthTexture:new j0(f.textureWidth,f.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Q={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,n,Q),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new mr(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:ss,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),nt.setContext(r),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(V){for(let $=0;$<V.removed.length;$++){const Q=V.removed[$],tt=b.indexOf(Q);tt>=0&&(b[tt]=null,_[tt].disconnect(Q))}for(let $=0;$<V.added.length;$++){const Q=V.added[$];let tt=b.indexOf(Q);if(tt===-1){for(let rt=0;rt<_.length;rt++)if(rt>=b.length){b.push(Q),tt=rt;break}else if(b[rt]===null){b[rt]=Q,tt=rt;break}if(tt===-1)break}const Y=_[tt];Y&&Y.connect(Q)}}const U=new et,B=new et;function D(V,$,Q){U.setFromMatrixPosition($.matrixWorld),B.setFromMatrixPosition(Q.matrixWorld);const tt=U.distanceTo(B),Y=$.projectionMatrix.elements,rt=Q.projectionMatrix.elements,pt=Y[14]/(Y[10]-1),O=Y[14]/(Y[10]+1),gt=(Y[9]+1)/Y[5],_t=(Y[9]-1)/Y[5],yt=(Y[8]-1)/Y[0],dt=(rt[8]+1)/rt[0],kt=pt*yt,xt=pt*dt,Rt=tt/(-yt+dt),$t=Rt*-yt;if($.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX($t),V.translateZ(Rt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Y[10]===-1)V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Wt=pt+Rt,k=O+Rt,P=kt-$t,J=xt+(tt-$t),at=gt*O/k*Wt,ft=_t*O/k*Wt;V.projectionMatrix.makePerspective(P,J,at,ft,Wt,k),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function G(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let $=V.near,Q=V.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),C.near=w.near=S.near=$,C.far=w.far=S.far=Q,(R!==C.near||I!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,I=C.far),C.layers.mask=V.layers.mask|6,S.layers.mask=C.layers.mask&3,w.layers.mask=C.layers.mask&5;const tt=V.parent,Y=C.cameras;G(C,tt);for(let rt=0;rt<Y.length;rt++)G(Y[rt],tt);Y.length===2?D(C,S,w):C.projectionMatrix.copy(S.projectionMatrix),X(V,C,tt)};function X(V,$,Q){Q===null?V.matrix.copy($.matrixWorld):(V.matrix.copy(Q.matrixWorld),V.matrix.invert(),V.matrix.multiply($.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=fu*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(V){return p[V]};let W=null;function Z(V,$){if(h=$.getViewerPose(c||o),g=$,h!==null){const Q=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let tt=!1;Q.length!==C.cameras.length&&(C.cameras.length=0,tt=!0);for(let O=0;O<Q.length;O++){const gt=Q[O];let _t=null;if(d!==null)_t=d.getViewport(gt);else{const dt=u.getViewSubImage(f,gt);_t=dt.viewport,O===0&&(t.setRenderTargetTextures(v,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(v))}let yt=A[O];yt===void 0&&(yt=new Kn,yt.layers.enable(O),yt.viewport=new _e,A[O]=yt),yt.matrix.fromArray(gt.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(gt.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(_t.x,_t.y,_t.width,_t.height),O===0&&(C.matrix.copy(yt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),tt===!0&&C.cameras.push(yt)}const Y=r.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const O=u.getDepthInformation(Q[0]);O&&O.isValid&&O.texture&&m.init(O,r.renderState)}if(Y&&Y.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let O=0;O<Q.length;O++){const gt=Q[O].camera;if(gt){let _t=p[gt];_t||(_t=new K0,p[gt]=_t);const yt=u.getCameraImage(gt);_t.sourceTexture=yt}}}}for(let Q=0;Q<_.length;Q++){const tt=b[Q],Y=_[Q];tt!==null&&Y!==void 0&&Y.update(tt,$,c||o)}W&&W(V,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}const nt=new Z0;nt.setAnimationLoop(Z),this.setAnimationLoop=function(V){W=V},this.dispose=function(){}}}const Js=new rs,mb=new Le;function gb(e,t){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,W0(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,M,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),y=M.envMap,v=M.envMapRotation;y&&(m.envMap.value=y,Js.copy(v),Js.x*=-1,Js.y*=-1,Js.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),m.envMapRotation.value.setFromMatrix4(mb.makeRotationFromEuler(Js)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function xb(e,t,n,i){let r={},s={},o=[];const a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const v=y.program;i.uniformBlockBinding(M,v)}function c(M,y){let v=r[M.id];v===void 0&&(g(M),v=h(M),r[M.id]=v,M.addEventListener("dispose",m));const _=y.program;i.updateUBOMapping(M,_);const b=t.render.frame;s[M.id]!==b&&(f(M),s[M.id]=b)}function h(M){const y=u();M.__bindingPointIndex=y;const v=e.createBuffer(),_=M.__size,b=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,_,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,y,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const y=r[M.id],v=M.uniforms,_=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let b=0,E=v.length;b<E;b++){const T=Array.isArray(v[b])?v[b]:[v[b]];for(let S=0,w=T.length;S<w;S++){const A=T[S];if(d(A,b,S,_)===!0){const C=A.__offset,R=Array.isArray(A.value)?A.value:[A.value];let I=0;for(let N=0;N<R.length;N++){const F=R[N],H=x(F);typeof F=="number"||typeof F=="boolean"?(A.__data[0]=F,e.bufferSubData(e.UNIFORM_BUFFER,C+I,A.__data)):F.isMatrix3?(A.__data[0]=F.elements[0],A.__data[1]=F.elements[1],A.__data[2]=F.elements[2],A.__data[3]=0,A.__data[4]=F.elements[3],A.__data[5]=F.elements[4],A.__data[6]=F.elements[5],A.__data[7]=0,A.__data[8]=F.elements[6],A.__data[9]=F.elements[7],A.__data[10]=F.elements[8],A.__data[11]=0):(F.toArray(A.__data,I),I+=H.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,C,A.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(M,y,v,_){const b=M.value,E=y+"_"+v;if(_[E]===void 0)return typeof b=="number"||typeof b=="boolean"?_[E]=b:_[E]=b.clone(),!0;{const T=_[E];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return _[E]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function g(M){const y=M.uniforms;let v=0;const _=16;for(let E=0,T=y.length;E<T;E++){const S=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,A=S.length;w<A;w++){const C=S[w],R=Array.isArray(C.value)?C.value:[C.value];for(let I=0,N=R.length;I<N;I++){const F=R[I],H=x(F),U=v%_,B=U%H.boundary,D=U+B;v+=B,D!==0&&_-D<H.storage&&(v+=_-D),C.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=H.storage}}}const b=v%_;return b>0&&(v+=_-b),M.__size=v,M.__cache={},this}function x(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),e.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(const M in r)e.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class vb{constructor(t={}){const{canvas:n=e1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const M=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let _=!1;this._outputColorSpace=Sn;let b=0,E=0,T=null,S=-1,w=null;const A=new _e,C=new _e;let R=null;const I=new de(0);let N=0,F=n.width,H=n.height,U=1,B=null,D=null;const G=new _e(0,0,F,H),X=new _e(0,0,F,H);let W=!1;const Z=new Y0;let nt=!1,V=!1;const $=new Le,Q=new et,tt=new _e,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function pt(){return T===null?U:1}let O=i;function gt(z,j){return n.getContext(z,j)}try{const z={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Xu}`),n.addEventListener("webglcontextlost",ut,!1),n.addEventListener("webglcontextrestored",wt,!1),n.addEventListener("webglcontextcreationerror",ct,!1),O===null){const j="webgl2";if(O=gt(j,z),O===null)throw gt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let _t,yt,dt,kt,xt,Rt,$t,Wt,k,P,J,at,ft,ot,Lt,Mt,Ut,Dt,mt,At,Gt,zt,Et,Vt;function q(){_t=new RM(O),_t.init(),zt=new hb(O,_t),yt=new _M(O,_t,t,zt),dt=new lb(O,_t),yt.reversedDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),kt=new IM(O),xt=new j_,Rt=new cb(O,_t,dt,xt,yt,zt,kt),$t=new wM(v),Wt=new AM(v),k=new F1(O),Et=new yM(O,k),P=new CM(O,k,kt,Et),J=new DM(O,P,k,kt),mt=new LM(O,yt,Rt),Mt=new bM(xt),at=new Y_(v,$t,Wt,_t,yt,Et,Mt),ft=new gb(v,xt),ot=new Z_,Lt=new ib(_t),Dt=new vM(v,$t,Wt,dt,J,d,l),Ut=new ob(v,J,yt),Vt=new xb(O,kt,yt,dt),At=new MM(O,_t,kt),Gt=new PM(O,_t,kt),kt.programs=at.programs,v.capabilities=yt,v.extensions=_t,v.properties=xt,v.renderLists=ot,v.shadowMap=Ut,v.state=dt,v.info=kt}q();const ht=new pb(v,O);this.xr=ht,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const z=_t.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){const z=_t.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(z){z!==void 0&&(U=z,this.setSize(F,H,!1))},this.getSize=function(z){return z.set(F,H)},this.setSize=function(z,j,it=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=z,H=j,n.width=Math.floor(z*U),n.height=Math.floor(j*U),it===!0&&(n.style.width=z+"px",n.style.height=j+"px"),this.setViewport(0,0,z,j)},this.getDrawingBufferSize=function(z){return z.set(F*U,H*U).floor()},this.setDrawingBufferSize=function(z,j,it){F=z,H=j,U=it,n.width=Math.floor(z*it),n.height=Math.floor(j*it),this.setViewport(0,0,z,j)},this.getCurrentViewport=function(z){return z.copy(A)},this.getViewport=function(z){return z.copy(G)},this.setViewport=function(z,j,it,st){z.isVector4?G.set(z.x,z.y,z.z,z.w):G.set(z,j,it,st),dt.viewport(A.copy(G).multiplyScalar(U).round())},this.getScissor=function(z){return z.copy(X)},this.setScissor=function(z,j,it,st){z.isVector4?X.set(z.x,z.y,z.z,z.w):X.set(z,j,it,st),dt.scissor(C.copy(X).multiplyScalar(U).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(z){dt.setScissorTest(W=z)},this.setOpaqueSort=function(z){B=z},this.setTransparentSort=function(z){D=z},this.getClearColor=function(z){return z.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(z=!0,j=!0,it=!0){let st=0;if(z){let K=!1;if(T!==null){const St=T.texture.format;K=St===Ju||St===Zu||St===Ku}if(K){const St=T.texture.type,It=St===ss||St===dr||St===aa||St===la||St===Yu||St===ju,Ot=Dt.getClearColor(),Nt=Dt.getClearAlpha(),jt=Ot.r,Kt=Ot.g,qt=Ot.b;It?(g[0]=jt,g[1]=Kt,g[2]=qt,g[3]=Nt,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=jt,x[1]=Kt,x[2]=qt,x[3]=Nt,O.clearBufferiv(O.COLOR,0,x))}else st|=O.COLOR_BUFFER_BIT}j&&(st|=O.DEPTH_BUFFER_BIT),it&&(st|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ut,!1),n.removeEventListener("webglcontextrestored",wt,!1),n.removeEventListener("webglcontextcreationerror",ct,!1),Dt.dispose(),ot.dispose(),Lt.dispose(),xt.dispose(),$t.dispose(),Wt.dispose(),J.dispose(),Et.dispose(),Vt.dispose(),at.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",qe),ht.removeEventListener("sessionend",wr),si.stop()};function ut(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const z=kt.autoReset,j=Ut.enabled,it=Ut.autoUpdate,st=Ut.needsUpdate,K=Ut.type;q(),kt.autoReset=z,Ut.enabled=j,Ut.autoUpdate=it,Ut.needsUpdate=st,Ut.type=K}function ct(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function lt(z){const j=z.target;j.removeEventListener("dispose",lt),Tt(j)}function Tt(z){Bt(z),xt.remove(z)}function Bt(z){const j=xt.get(z).programs;j!==void 0&&(j.forEach(function(it){at.releaseProgram(it)}),z.isShaderMaterial&&at.releaseShaderCache(z))}this.renderBufferDirect=function(z,j,it,st,K,St){j===null&&(j=Y);const It=K.isMesh&&K.matrixWorld.determinant()<0,Ot=Vi(z,j,it,st,K);dt.setMaterial(st,It);let Nt=it.index,jt=1;if(st.wireframe===!0){if(Nt=P.getWireframeAttribute(it),Nt===void 0)return;jt=2}const Kt=it.drawRange,qt=it.attributes.position;let ie=Kt.start*jt,pe=(Kt.start+Kt.count)*jt;St!==null&&(ie=Math.max(ie,St.start*jt),pe=Math.min(pe,(St.start+St.count)*jt)),Nt!==null?(ie=Math.max(ie,0),pe=Math.min(pe,Nt.count)):qt!=null&&(ie=Math.max(ie,0),pe=Math.min(pe,qt.count));const Ce=pe-ie;if(Ce<0||Ce===1/0)return;Et.setup(K,st,Ot,it,Nt);let ye,xe=At;if(Nt!==null&&(ye=k.get(Nt),xe=Gt,xe.setIndex(ye)),K.isMesh)st.wireframe===!0?(dt.setLineWidth(st.wireframeLinewidth*pt()),xe.setMode(O.LINES)):xe.setMode(O.TRIANGLES);else if(K.isLine){let Yt=st.linewidth;Yt===void 0&&(Yt=1),dt.setLineWidth(Yt*pt()),K.isLineSegments?xe.setMode(O.LINES):K.isLineLoop?xe.setMode(O.LINE_LOOP):xe.setMode(O.LINE_STRIP)}else K.isPoints?xe.setMode(O.POINTS):K.isSprite&&xe.setMode(O.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ua("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(_t.get("WEBGL_multi_draw"))xe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Yt=K._multiDrawStarts,Ee=K._multiDrawCounts,oe=K._multiDrawCount,Rn=Nt?k.get(Nt).bytesPerElement:1,Sr=xt.get(st).currentProgram.getUniforms();for(let Cn=0;Cn<oe;Cn++)Sr.setValue(O,"_gl_DrawID",Cn),xe.render(Yt[Cn]/Rn,Ee[Cn])}else if(K.isInstancedMesh)xe.renderInstances(ie,Ce,K.count);else if(it.isInstancedBufferGeometry){const Yt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Ee=Math.min(it.instanceCount,Yt);xe.renderInstances(ie,Ce,Ee)}else xe.render(ie,Ce)};function Zt(z,j,it){z.transparent===!0&&z.side===rn&&z.forceSinglePass===!1?(z.side=Tn,z.needsUpdate=!0,ri(z,j,it),z.side=Ds,z.needsUpdate=!0,ri(z,j,it),z.side=rn):ri(z,j,it)}this.compile=function(z,j,it=null){it===null&&(it=z),p=Lt.get(it),p.init(j),y.push(p),it.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),z!==it&&z.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();const st=new Set;return z.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const St=K.material;if(St)if(Array.isArray(St))for(let It=0;It<St.length;It++){const Ot=St[It];Zt(Ot,it,K),st.add(Ot)}else Zt(St,it,K),st.add(St)}),p=y.pop(),st},this.compileAsync=function(z,j,it=null){const st=this.compile(z,j,it);return new Promise(K=>{function St(){if(st.forEach(function(It){xt.get(It).currentProgram.isReady()&&st.delete(It)}),st.size===0){K(z);return}setTimeout(St,10)}_t.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let ee=null;function Ze(z){ee&&ee(z)}function qe(){si.stop()}function wr(){si.start()}const si=new Z0;si.setAnimationLoop(Ze),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(z){ee=z,ht.setAnimationLoop(z),z===null?si.stop():si.start()},ht.addEventListener("sessionstart",qe),ht.addEventListener("sessionend",wr),this.render=function(z,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(j),j=ht.getCamera()),z.isScene===!0&&z.onBeforeRender(v,z,j,T),p=Lt.get(z,y.length),p.init(j),y.push(p),$.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Z.setFromProjectionMatrix($,Ri,j.reversedDepth),V=this.localClippingEnabled,nt=Mt.init(this.clippingPlanes,V),m=ot.get(z,M.length),m.init(),M.push(m),ht.enabled===!0&&ht.isPresenting===!0){const St=v.xr.getDepthSensingMesh();St!==null&&Vs(St,j,-1/0,v.sortObjects)}Vs(z,j,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(B,D),rt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,rt&&Dt.addToRenderList(m,z),this.info.render.frame++,nt===!0&&Mt.beginShadows();const it=p.state.shadowsArray;Ut.render(it,z,j),nt===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=m.opaque,K=m.transmissive;if(p.setupLights(),j.isArrayCamera){const St=j.cameras;if(K.length>0)for(let It=0,Ot=St.length;It<Ot;It++){const Nt=St[It];qs(st,K,z,Nt)}rt&&Dt.render(z);for(let It=0,Ot=St.length;It<Ot;It++){const Nt=St[It];Ws(m,z,Nt,Nt.viewport)}}else K.length>0&&qs(st,K,z,j),rt&&Dt.render(z),Ws(m,z,j);T!==null&&E===0&&(Rt.updateMultisampleRenderTarget(T),Rt.updateRenderTargetMipmap(T)),z.isScene===!0&&z.onAfterRender(v,z,j),Et.resetDefaultState(),S=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],nt===!0&&Mt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Vs(z,j,it,st){if(z.visible===!1)return;if(z.layers.test(j.layers)){if(z.isGroup)it=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(j);else if(z.isLight)p.pushLight(z),z.castShadow&&p.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||Z.intersectsSprite(z)){st&&tt.setFromMatrixPosition(z.matrixWorld).applyMatrix4($);const It=J.update(z),Ot=z.material;Ot.visible&&m.push(z,It,Ot,it,tt.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||Z.intersectsObject(z))){const It=J.update(z),Ot=z.material;if(st&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),tt.copy(z.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),tt.copy(It.boundingSphere.center)),tt.applyMatrix4(z.matrixWorld).applyMatrix4($)),Array.isArray(Ot)){const Nt=It.groups;for(let jt=0,Kt=Nt.length;jt<Kt;jt++){const qt=Nt[jt],ie=Ot[qt.materialIndex];ie&&ie.visible&&m.push(z,It,ie,it,tt.z,qt)}}else Ot.visible&&m.push(z,It,Ot,it,tt.z,null)}}const St=z.children;for(let It=0,Ot=St.length;It<Ot;It++)Vs(St[It],j,it,st)}function Ws(z,j,it,st){const K=z.opaque,St=z.transmissive,It=z.transparent;p.setupLightsView(it),nt===!0&&Mt.setGlobalState(v.clippingPlanes,it),st&&dt.viewport(A.copy(st)),K.length>0&&Hi(K,j,it),St.length>0&&Hi(St,j,it),It.length>0&&Hi(It,j,it),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function qs(z,j,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[st.id]===void 0&&(p.state.transmissionRenderTarget[st.id]=new mr(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float")?ba:ss,minFilter:Ss,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const St=p.state.transmissionRenderTarget[st.id],It=st.viewport||A;St.setSize(It.z*v.transmissionResolutionScale,It.w*v.transmissionResolutionScale);const Ot=v.getRenderTarget(),Nt=v.getActiveCubeFace(),jt=v.getActiveMipmapLevel();v.setRenderTarget(St),v.getClearColor(I),N=v.getClearAlpha(),N<1&&v.setClearColor(16777215,.5),v.clear(),rt&&Dt.render(it);const Kt=v.toneMapping;v.toneMapping=Ps;const qt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),p.setupLightsView(st),nt===!0&&Mt.setGlobalState(v.clippingPlanes,st),Hi(z,it,st),Rt.updateMultisampleRenderTarget(St),Rt.updateRenderTargetMipmap(St),_t.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let pe=0,Ce=j.length;pe<Ce;pe++){const ye=j[pe],xe=ye.object,Yt=ye.geometry,Ee=ye.material,oe=ye.group;if(Ee.side===rn&&xe.layers.test(st.layers)){const Rn=Ee.side;Ee.side=Tn,Ee.needsUpdate=!0,hn(xe,it,st,Yt,Ee,oe),Ee.side=Rn,Ee.needsUpdate=!0,ie=!0}}ie===!0&&(Rt.updateMultisampleRenderTarget(St),Rt.updateRenderTargetMipmap(St))}v.setRenderTarget(Ot,Nt,jt),v.setClearColor(I,N),qt!==void 0&&(st.viewport=qt),v.toneMapping=Kt}function Hi(z,j,it){const st=j.isScene===!0?j.overrideMaterial:null;for(let K=0,St=z.length;K<St;K++){const It=z[K],Ot=It.object,Nt=It.geometry,jt=It.group;let Kt=It.material;Kt.allowOverride===!0&&st!==null&&(Kt=st),Ot.layers.test(it.layers)&&hn(Ot,j,it,Nt,Kt,jt)}}function hn(z,j,it,st,K,St){z.onBeforeRender(v,j,it,st,K,St),z.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),K.onBeforeRender(v,j,it,st,z,St),K.transparent===!0&&K.side===rn&&K.forceSinglePass===!1?(K.side=Tn,K.needsUpdate=!0,v.renderBufferDirect(it,j,st,K,z,St),K.side=Ds,K.needsUpdate=!0,v.renderBufferDirect(it,j,st,K,z,St),K.side=rn):v.renderBufferDirect(it,j,st,K,z,St),z.onAfterRender(v,j,it,st,K,St)}function ri(z,j,it){j.isScene!==!0&&(j=Y);const st=xt.get(z),K=p.state.lights,St=p.state.shadowsArray,It=K.state.version,Ot=at.getParameters(z,K.state,St,j,it),Nt=at.getProgramCacheKey(Ot);let jt=st.programs;st.environment=z.isMeshStandardMaterial?j.environment:null,st.fog=j.fog,st.envMap=(z.isMeshStandardMaterial?Wt:$t).get(z.envMap||st.environment),st.envMapRotation=st.environment!==null&&z.envMap===null?j.environmentRotation:z.envMapRotation,jt===void 0&&(z.addEventListener("dispose",lt),jt=new Map,st.programs=jt);let Kt=jt.get(Nt);if(Kt!==void 0){if(st.currentProgram===Kt&&st.lightsStateVersion===It)return Gi(z,Ot),Kt}else Ot.uniforms=at.getUniforms(z),z.onBeforeCompile(Ot,v),Kt=at.acquireProgram(Ot,Nt),jt.set(Nt,Kt),st.uniforms=Ot.uniforms;const qt=st.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(qt.clippingPlanes=Mt.uniform),Gi(z,Ot),st.needsLights=Je(z),st.lightsStateVersion=It,st.needsLights&&(qt.ambientLightColor.value=K.state.ambient,qt.lightProbe.value=K.state.probe,qt.directionalLights.value=K.state.directional,qt.directionalLightShadows.value=K.state.directionalShadow,qt.spotLights.value=K.state.spot,qt.spotLightShadows.value=K.state.spotShadow,qt.rectAreaLights.value=K.state.rectArea,qt.ltc_1.value=K.state.rectAreaLTC1,qt.ltc_2.value=K.state.rectAreaLTC2,qt.pointLights.value=K.state.point,qt.pointLightShadows.value=K.state.pointShadow,qt.hemisphereLights.value=K.state.hemi,qt.directionalShadowMap.value=K.state.directionalShadowMap,qt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,qt.spotShadowMap.value=K.state.spotShadowMap,qt.spotLightMatrix.value=K.state.spotLightMatrix,qt.spotLightMap.value=K.state.spotLightMap,qt.pointShadowMap.value=K.state.pointShadowMap,qt.pointShadowMatrix.value=K.state.pointShadowMatrix),st.currentProgram=Kt,st.uniformsList=null,Kt}function ki(z){if(z.uniformsList===null){const j=z.currentProgram.getUniforms();z.uniformsList=El.seqWithValue(j.seq,z.uniforms)}return z.uniformsList}function Gi(z,j){const it=xt.get(z);it.outputColorSpace=j.outputColorSpace,it.batching=j.batching,it.batchingColor=j.batchingColor,it.instancing=j.instancing,it.instancingColor=j.instancingColor,it.instancingMorph=j.instancingMorph,it.skinning=j.skinning,it.morphTargets=j.morphTargets,it.morphNormals=j.morphNormals,it.morphColors=j.morphColors,it.morphTargetsCount=j.morphTargetsCount,it.numClippingPlanes=j.numClippingPlanes,it.numIntersection=j.numClipIntersection,it.vertexAlphas=j.vertexAlphas,it.vertexTangents=j.vertexTangents,it.toneMapping=j.toneMapping}function Vi(z,j,it,st,K){j.isScene!==!0&&(j=Y),Rt.resetTextureUnits();const St=j.fog,It=st.isMeshStandardMaterial?j.environment:null,Ot=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:pr,Nt=(st.isMeshStandardMaterial?Wt:$t).get(st.envMap||It),jt=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Kt=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),qt=!!it.morphAttributes.position,ie=!!it.morphAttributes.normal,pe=!!it.morphAttributes.color;let Ce=Ps;st.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ce=v.toneMapping);const ye=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,xe=ye!==void 0?ye.length:0,Yt=xt.get(st),Ee=p.state.lights;if(nt===!0&&(V===!0||z!==w)){const un=z===w&&st.id===S;Mt.setState(st,z,un)}let oe=!1;st.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Ee.state.version||Yt.outputColorSpace!==Ot||K.isBatchedMesh&&Yt.batching===!1||!K.isBatchedMesh&&Yt.batching===!0||K.isBatchedMesh&&Yt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Yt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Yt.instancing===!1||!K.isInstancedMesh&&Yt.instancing===!0||K.isSkinnedMesh&&Yt.skinning===!1||!K.isSkinnedMesh&&Yt.skinning===!0||K.isInstancedMesh&&Yt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Yt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Yt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Yt.instancingMorph===!1&&K.morphTexture!==null||Yt.envMap!==Nt||st.fog===!0&&Yt.fog!==St||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Mt.numPlanes||Yt.numIntersection!==Mt.numIntersection)||Yt.vertexAlphas!==jt||Yt.vertexTangents!==Kt||Yt.morphTargets!==qt||Yt.morphNormals!==ie||Yt.morphColors!==pe||Yt.toneMapping!==Ce||Yt.morphTargetsCount!==xe)&&(oe=!0):(oe=!0,Yt.__version=st.version);let Rn=Yt.currentProgram;oe===!0&&(Rn=ri(st,j,K));let Sr=!1,Cn=!1,Lo=!1;const Te=Rn.getUniforms(),qn=Yt.uniforms;if(dt.useProgram(Rn.program)&&(Sr=!0,Cn=!0,Lo=!0),st.id!==S&&(S=st.id,Cn=!0),Sr||w!==z){dt.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Te.setValue(O,"projectionMatrix",z.projectionMatrix),Te.setValue(O,"viewMatrix",z.matrixWorldInverse);const _n=Te.map.cameraPosition;_n!==void 0&&_n.setValue(O,Q.setFromMatrixPosition(z.matrixWorld)),yt.logarithmicDepthBuffer&&Te.setValue(O,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Te.setValue(O,"isOrthographic",z.isOrthographicCamera===!0),w!==z&&(w=z,Cn=!0,Lo=!0)}if(K.isSkinnedMesh){Te.setOptional(O,K,"bindMatrix"),Te.setOptional(O,K,"bindMatrixInverse");const un=K.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Te.setValue(O,"boneTexture",un.boneTexture,Rt))}K.isBatchedMesh&&(Te.setOptional(O,K,"batchingTexture"),Te.setValue(O,"batchingTexture",K._matricesTexture,Rt),Te.setOptional(O,K,"batchingIdTexture"),Te.setValue(O,"batchingIdTexture",K._indirectTexture,Rt),Te.setOptional(O,K,"batchingColorTexture"),K._colorsTexture!==null&&Te.setValue(O,"batchingColorTexture",K._colorsTexture,Rt));const Xn=it.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&mt.update(K,it,Rn),(Cn||Yt.receiveShadow!==K.receiveShadow)&&(Yt.receiveShadow=K.receiveShadow,Te.setValue(O,"receiveShadow",K.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(qn.envMap.value=Nt,qn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&j.environment!==null&&(qn.envMapIntensity.value=j.environmentIntensity),Cn&&(Te.setValue(O,"toneMappingExposure",v.toneMappingExposure),Yt.needsLights&&Wn(qn,Lo),St&&st.fog===!0&&ft.refreshFogUniforms(qn,St),ft.refreshMaterialUniforms(qn,st,U,H,p.state.transmissionRenderTarget[z.id]),El.upload(O,ki(Yt),qn,Rt)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(El.upload(O,ki(Yt),qn,Rt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Te.setValue(O,"center",K.center),Te.setValue(O,"modelViewMatrix",K.modelViewMatrix),Te.setValue(O,"normalMatrix",K.normalMatrix),Te.setValue(O,"modelMatrix",K.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const un=st.uniformsGroups;for(let _n=0,Ac=un.length;_n<Ac;_n++){const Xs=un[_n];Vt.update(Xs,Rn),Vt.bind(Xs,Rn)}}return Rn}function Wn(z,j){z.ambientLightColor.needsUpdate=j,z.lightProbe.needsUpdate=j,z.directionalLights.needsUpdate=j,z.directionalLightShadows.needsUpdate=j,z.pointLights.needsUpdate=j,z.pointLightShadows.needsUpdate=j,z.spotLights.needsUpdate=j,z.spotLightShadows.needsUpdate=j,z.rectAreaLights.needsUpdate=j,z.hemisphereLights.needsUpdate=j}function Je(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(z,j,it){const st=xt.get(z);st.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),xt.get(z.texture).__webglTexture=j,xt.get(z.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:it,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,j){const it=xt.get(z);it.__webglFramebuffer=j,it.__useDefaultFramebuffer=j===void 0};const Qe=O.createFramebuffer();this.setRenderTarget=function(z,j=0,it=0){T=z,b=j,E=it;let st=!0,K=null,St=!1,It=!1;if(z){const Nt=xt.get(z);if(Nt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(O.FRAMEBUFFER,null),st=!1;else if(Nt.__webglFramebuffer===void 0)Rt.setupRenderTarget(z);else if(Nt.__hasExternalTextures)Rt.rebindTextures(z,xt.get(z.texture).__webglTexture,xt.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){const qt=z.depthTexture;if(Nt.__boundDepthTexture!==qt){if(qt!==null&&xt.has(qt)&&(z.width!==qt.image.width||z.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Rt.setupDepthRenderbuffer(z)}}const jt=z.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(It=!0);const Kt=xt.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(Kt[j])?K=Kt[j][it]:K=Kt[j],St=!0):z.samples>0&&Rt.useMultisampledRTT(z)===!1?K=xt.get(z).__webglMultisampledFramebuffer:Array.isArray(Kt)?K=Kt[it]:K=Kt,A.copy(z.viewport),C.copy(z.scissor),R=z.scissorTest}else A.copy(G).multiplyScalar(U).floor(),C.copy(X).multiplyScalar(U).floor(),R=W;if(it!==0&&(K=Qe),dt.bindFramebuffer(O.FRAMEBUFFER,K)&&st&&dt.drawBuffers(z,K),dt.viewport(A),dt.scissor(C),dt.setScissorTest(R),St){const Nt=xt.get(z.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+j,Nt.__webglTexture,it)}else if(It){const Nt=j;for(let jt=0;jt<z.textures.length;jt++){const Kt=xt.get(z.textures[jt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+jt,Kt.__webglTexture,it,Nt)}}else if(z!==null&&it!==0){const Nt=xt.get(z.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Nt.__webglTexture,it)}S=-1},this.readRenderTargetPixels=function(z,j,it,st,K,St,It,Ot=0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=xt.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt){dt.bindFramebuffer(O.FRAMEBUFFER,Nt);try{const jt=z.textures[Ot],Kt=jt.format,qt=jt.type;if(!yt.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=z.width-st&&it>=0&&it<=z.height-K&&(z.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ot),O.readPixels(j,it,st,K,zt.convert(Kt),zt.convert(qt),St))}finally{const jt=T!==null?xt.get(T).__webglFramebuffer:null;dt.bindFramebuffer(O.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(z,j,it,st,K,St,It,Ot=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=xt.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt)if(j>=0&&j<=z.width-st&&it>=0&&it<=z.height-K){dt.bindFramebuffer(O.FRAMEBUFFER,Nt);const jt=z.textures[Ot],Kt=jt.format,qt=jt.type;if(!yt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ie),O.bufferData(O.PIXEL_PACK_BUFFER,St.byteLength,O.STREAM_READ),z.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ot),O.readPixels(j,it,st,K,zt.convert(Kt),zt.convert(qt),0);const pe=T!==null?xt.get(T).__webglFramebuffer:null;dt.bindFramebuffer(O.FRAMEBUFFER,pe);const Ce=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await n1(O,Ce,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ie),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,St),O.deleteBuffer(ie),O.deleteSync(Ce),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,j=null,it=0){const st=Math.pow(2,-it),K=Math.floor(z.image.width*st),St=Math.floor(z.image.height*st),It=j!==null?j.x:0,Ot=j!==null?j.y:0;Rt.setTexture2D(z,0),O.copyTexSubImage2D(O.TEXTURE_2D,it,0,0,It,Ot,K,St),dt.unbindTexture()};const vi=O.createFramebuffer(),ux=O.createFramebuffer();this.copyTextureToTexture=function(z,j,it=null,st=null,K=0,St=null){St===null&&(K!==0?(ua("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=K,K=0):St=0);let It,Ot,Nt,jt,Kt,qt,ie,pe,Ce;const ye=z.isCompressedTexture?z.mipmaps[St]:z.image;if(it!==null)It=it.max.x-it.min.x,Ot=it.max.y-it.min.y,Nt=it.isBox3?it.max.z-it.min.z:1,jt=it.min.x,Kt=it.min.y,qt=it.isBox3?it.min.z:0;else{const Xn=Math.pow(2,-K);It=Math.floor(ye.width*Xn),Ot=Math.floor(ye.height*Xn),z.isDataArrayTexture?Nt=ye.depth:z.isData3DTexture?Nt=Math.floor(ye.depth*Xn):Nt=1,jt=0,Kt=0,qt=0}st!==null?(ie=st.x,pe=st.y,Ce=st.z):(ie=0,pe=0,Ce=0);const xe=zt.convert(j.format),Yt=zt.convert(j.type);let Ee;j.isData3DTexture?(Rt.setTexture3D(j,0),Ee=O.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Rt.setTexture2DArray(j,0),Ee=O.TEXTURE_2D_ARRAY):(Rt.setTexture2D(j,0),Ee=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,j.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,j.unpackAlignment);const oe=O.getParameter(O.UNPACK_ROW_LENGTH),Rn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Sr=O.getParameter(O.UNPACK_SKIP_PIXELS),Cn=O.getParameter(O.UNPACK_SKIP_ROWS),Lo=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ye.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,jt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Kt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,qt);const Te=z.isDataArrayTexture||z.isData3DTexture,qn=j.isDataArrayTexture||j.isData3DTexture;if(z.isDepthTexture){const Xn=xt.get(z),un=xt.get(j),_n=xt.get(Xn.__renderTarget),Ac=xt.get(un.__renderTarget);dt.bindFramebuffer(O.READ_FRAMEBUFFER,_n.__webglFramebuffer),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ac.__webglFramebuffer);for(let Xs=0;Xs<Nt;Xs++)Te&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xt.get(z).__webglTexture,K,qt+Xs),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xt.get(j).__webglTexture,St,Ce+Xs)),O.blitFramebuffer(jt,Kt,It,Ot,ie,pe,It,Ot,O.DEPTH_BUFFER_BIT,O.NEAREST);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(K!==0||z.isRenderTargetTexture||xt.has(z)){const Xn=xt.get(z),un=xt.get(j);dt.bindFramebuffer(O.READ_FRAMEBUFFER,vi),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,ux);for(let _n=0;_n<Nt;_n++)Te?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xn.__webglTexture,K,qt+_n):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Xn.__webglTexture,K),qn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,un.__webglTexture,St,Ce+_n):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,un.__webglTexture,St),K!==0?O.blitFramebuffer(jt,Kt,It,Ot,ie,pe,It,Ot,O.COLOR_BUFFER_BIT,O.NEAREST):qn?O.copyTexSubImage3D(Ee,St,ie,pe,Ce+_n,jt,Kt,It,Ot):O.copyTexSubImage2D(Ee,St,ie,pe,jt,Kt,It,Ot);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else qn?z.isDataTexture||z.isData3DTexture?O.texSubImage3D(Ee,St,ie,pe,Ce,It,Ot,Nt,xe,Yt,ye.data):j.isCompressedArrayTexture?O.compressedTexSubImage3D(Ee,St,ie,pe,Ce,It,Ot,Nt,xe,ye.data):O.texSubImage3D(Ee,St,ie,pe,Ce,It,Ot,Nt,xe,Yt,ye):z.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,St,ie,pe,It,Ot,xe,Yt,ye.data):z.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,St,ie,pe,ye.width,ye.height,xe,ye.data):O.texSubImage2D(O.TEXTURE_2D,St,ie,pe,It,Ot,xe,Yt,ye);O.pixelStorei(O.UNPACK_ROW_LENGTH,oe),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Rn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Sr),O.pixelStorei(O.UNPACK_SKIP_ROWS,Cn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Lo),St===0&&j.generateMipmaps&&O.generateMipmap(Ee),dt.unbindTexture()},this.initRenderTarget=function(z){xt.get(z).__webglFramebuffer===void 0&&Rt.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?Rt.setTextureCube(z,0):z.isData3DTexture?Rt.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?Rt.setTexture2DArray(z,0):Rt.setTexture2D(z,0),dt.unbindTexture()},this.resetState=function(){b=0,E=0,T=null,dt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),n.unpackColorSpace=le._getUnpackColorSpace()}}const pu=6378137,Ul=2*Math.PI*pu,ns=Math.PI/180,Ye=e=>(e+180)/360,je=e=>(1-Math.asinh(Math.tan(e*ns))/Math.PI)/2,rc=e=>e*360-180,gr=e=>Math.atan(Math.sinh(Math.PI*(1-2*e)))/ns,br=e=>Ul*Math.cos(e*ns),Ui=e=>e-Math.round(e);function an(e,t){const n=br(e.lat);return[Ui(Ye(t.lon)-Ye(e.lon))*n,t.alt-e.alt,(je(t.lat)-je(e.lat))*n]}function we(e,t,n,i){let r=e.lon+t/(pu*Math.cos(e.lat*ns))/ns;return r>180?r-=360:r<-180&&(r+=360),{lon:r,lat:Math.max(-85,Math.min(85,e.lat-i/pu/ns)),alt:e.alt+n}}const qd=(e,t)=>Math.hypot(...an(e,t)),Fn=(e,t)=>[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]],En=(e,t)=>{const n=Math.sin(t/2);return[e[0]*n,e[1]*n,e[2]*n,Math.cos(t/2)]},uo=e=>{const t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t,e[3]/t]};function af(e,t){const[n,i,r,s]=e,o=2*(i*t[2]-r*t[1]),a=2*(r*t[0]-n*t[2]),l=2*(n*t[1]-i*t[0]);return[t[0]+s*o+i*l-r*a,t[1]+s*a+r*o-n*l,t[2]+s*l+n*a-i*o]}const Ve=e=>af(e,[0,0,-1]),Os=e=>af(e,[1,0,0]),Aa=e=>af(e,[0,1,0]),ti=(e,t=0)=>Fn(En([0,1,0],-e*ns),En([1,0,0],t*ns)),oc=e=>{const t=Ve(e);return(Math.atan2(t[0],-t[2])/ns+360)%360};function yb(e,t,n){const i=e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]<0?-1:1;return uo([e[0]+(t[0]*i-e[0])*n,e[1]+(t[1]*i-e[1])*n,e[2]+(t[2]*i-e[2])*n,e[3]+(t[3]*i-e[3])*n])}const lf=[{id:"stunt",name:"Stunt plane",what:"rolls in a second, turns in a street",wing:4.5,nose:4.3,tail:4.1,belly:1.6,room:0,start:78,arcade:{stall:28,slow:36,cruise:95,full:130,boost:250,pitch:1.25,roll:3.4,turn:.6},aero:{mass:870,area:10.7,span:8,chord:1.37,ix:950,iy:1250,iz:2050,cl0:.02,cla:5.1,stall:.35,soft:.04,cd0:.028,e:.75,mdd:.7,cdw:.05,brake:0,cma:-.55,cmq:-9,most:.4,gMax:9,gMin:-8,clb:-.02,clp:-.42,clr:.08,helix:.36,pMax:6.6,spin:1.25,cnb:.07,cnr:-.12,cnp:-.02,adverse:-.006,slip:.4,prop:.05,cyb:-.6,wire:!1,damper:!1,watts:224e3*.8,still:4600,lag:.35,fade:1,rated:0}},{id:"cessna",name:"Cessna 172",what:"slow, kind, sees everything",wing:5.5,nose:2.6,tail:5.6,belly:1.4,room:0,start:58,arcade:{stall:20,slow:26,cruise:62,full:78,boost:120,pitch:.95,roll:1.9,turn:.55},aero:{mass:1043,area:16.2,span:10.9,chord:1.49,ix:1285,iy:1825,iz:2667,cl0:.31,cla:5.1,stall:.295,soft:.035,cd0:.031,e:.77,mdd:.6,cdw:.05,brake:0,cma:-.89,cmq:-12.4,most:.34,gMax:3.8,gMin:-1.5,clb:-.089,clp:-.47,clr:.096,helix:.105,pMax:1.6,spin:1.1,cnb:.065,cnr:-.099,cnp:-.03,adverse:-.012,slip:.22,prop:.035,cyb:-.31,wire:!1,damper:!1,watts:119300*.78,still:2500,lag:.4,fade:1.1,rated:0}},{id:"spitfire",name:"Spitfire",what:"1942, and the wing everyone knows",wing:5.6,nose:3.3,tail:6.2,belly:1.7,room:0,start:105,arcade:{stall:38,slow:48,cruise:115,full:150,boost:230,pitch:1.1,roll:2.6,turn:.6},aero:{mass:3400,area:22.5,span:11.2,chord:2,ix:9500,iy:11500,iz:18500,cl0:.15,cla:4.9,stall:.32,soft:.04,cd0:.0215,e:.85,mdd:.72,cdw:.06,brake:0,cma:-.45,cmq:-10,most:.36,gMax:8,gMin:-4,clb:-.06,clp:-.4,clr:.13,helix:.135,pMax:1.9,spin:1.2,cnb:.1,cnr:-.15,cnp:-.03,adverse:-.006,slip:.25,prop:.05,cyb:-.7,wire:!1,damper:!1,watts:1178e3*.8,still:15500,lag:.5,fade:.9,rated:2500}},{id:"hornet",name:"F/A-18 Hornet",what:"two engines, afterburners, no manners",wing:5.7,nose:9.2,tail:7.9,belly:1.9,room:90,start:190,arcade:{stall:45,slow:62,cruise:170,full:250,boost:380,pitch:1.2,roll:3.6,turn:.6},aero:{mass:15e3,area:37.2,span:11.4,chord:3.51,ix:3e4,iy:195e3,iz:218e3,cl0:.05,cla:3.6,stall:.6,soft:.07,cd0:.0205,e:.8,mdd:.9,cdw:.031,brake:.09,cma:-.7,cmq:-7,most:.56,gMax:7.5,gMin:-3,clb:-.05,clp:-.36,clr:.1,helix:.13,pMax:3.9,spin:.7,cnb:.14,cnr:-.35,cnp:-.02,adverse:0,slip:.16,prop:0,cyb:-.95,wire:!0,damper:!0,dry:97900,wet:157e3,lag:1.1,fade:.8,rated:0}},{id:"jumbo",name:"Boeing 747",what:"250 tonnes. Think well ahead",wing:32.2,nose:33,tail:37,belly:4.6,room:420,start:135,arcade:{stall:52,slow:70,cruise:130,full:190,boost:260,pitch:.5,roll:.85,turn:.32},aero:{mass:25e4,area:525,span:64.4,chord:8.32,ix:23e6,iy:42e6,iz:63e6,cl0:.21,cla:4.6,stall:.33,soft:.035,cd0:.0175,e:.8,mdd:.86,cdw:.05,brake:.04,cma:-1,cmq:-21,most:.35,gMax:2.5,gMin:-.5,clb:-.13,clp:-.4,clr:.13,helix:.085,pMax:.42,spin:.9,cnb:.15,cnr:-.25,cnp:-.03,adverse:0,slip:.14,prop:0,cyb:-.95,wire:!1,damper:!0,dry:1104e3,wet:1104e3,lag:2.8,fade:.8,rated:0}}],Ra=lf[0],Eo=e=>lf.find(t=>t.id===e)??Ra,ze=60,wn=1/ze,Mb=9.81,_b={pitch:0,roll:0,yaw:0,throttle:.6,boost:!1,brake:!1},bb=Ra.arcade,wb=.5,Sb=1.25,Xd=.93,$d=15,Eb=5,nm=(e,t,n=bb.cruise)=>{const i=Ve(t);return{at:{...e},q:[...t],v:[i[0]*n,i[1]*n,i[2]*n],w:[0,0,0],down:!1,tick:0}},Ca=e=>Math.hypot(...e.v);function Tb(e,t,n,i=Ra){const r=i.arcade,s=i.arcade.pitch,o=i.arcade.roll,a=i.arcade.turn;if(e.tick++,e.down)return[];const l=[];let c=Ca(e),h=Ve(e.q);const u=Aa(e.q),f=Os(e.q),d=Math.max(.15,Math.min(1,(c-r.slow/3)/(r.slow*(2/3)))),g=Math.atan2(-f[1],u[1]);let x;Math.abs(t.roll)>Xd?x=Math.sign(t.roll)*o:Math.abs(g)<2&&Math.abs(h[1])<.94?x=Math.max(-o*.7647,Math.min(o*.7647,(t.roll*Sb/Xd-g)*(t.roll?3.2:1.6))):x=t.roll*o;const m=[t.pitch*s,x,t.yaw*wb],p=1-Math.exp(-wn*9);for(let b=0;b<3;b++)e.w[b]+=(m[b]*d-e.w[b])*p;if(e.q=Fn(e.q,Fn(Fn(En([1,0,0],e.w[0]*wn),En([0,0,1],-e.w[1]*wn)),En([0,1,0],-e.w[2]*wn))),e.q=uo(Fn(En([0,1,0],f[1]*a*d*wn*Math.sqrt(Math.max(0,1-h[1]*h[1]))),e.q)),c<r.stall){h=Ve(e.q);const b=Math.hypot(h[0],h[2]);b>.05&&(e.q=uo(Fn(En([h[2]/b,0,-h[0]/b],(r.stall-c)/r.stall*1.4*wn*b),e.q)))}h=Ve(e.q);const M=t.brake?r.stall*.93:t.boost?r.boost:r.slow+(r.full-r.slow)*t.throttle;c=Math.max(4,c+((M-c)*(t.brake?.9:t.boost?.55:.32)-Mb*h[1])*wn);const y=1-Math.exp(-wn*5*d);let v=[e.v[0]/c,e.v[1]/c,e.v[2]/c];v=[v[0]+(h[0]-v[0])*y,v[1]+(h[1]-v[1])*y,v[2]+(h[2]-v[2])*y];const _=Math.hypot(...v)||1;return e.v=[v[0]/_*c,v[1]/_*c,v[2]/_*c],im(e,we(e.at,e.v[0]*wn,e.v[1]*wn,e.v[2]*wn),n,i,l,!1)||sm(e,n,i,l,!1),l}function im(e,t,n,i,r,s){const o=n.ground(e.at.lon,e.at.lat),a=n.ground(t.lon,t.lat),l=Ve(e.q);if(e.at=t,!(a>-1/0&&t.alt<a+i.belly))return!1;const c=o>-1/0?(a-o)/wn:0,h=c-e.v[1],u=Math.hypot(l[0],l[2])||1,f=Os(e.q),d=Aa(e.q);return h>(s?Eb:$d)||s&&(d[1]<.8||c>12)?(e.down=!0,e.at.alt=Math.max(t.alt,a),r.push({type:"crash",into:"ground"}),!0):(e.at.alt=a+i.belly,e.v[1]=Math.max(e.v[1],Math.min(c,$d)),s?(e.v[0]*=.9996,e.v[2]*=.9996,e.w[1]=-Math.atan2(-f[1],d[1])*4,l[1]<0&&(e.w[0]=Math.max(e.w[0],0),e.q=uo(Fn(En([-l[2]/u,0,l[0]/u],Math.min(1.2*wn,-l[1])),e.q)))):(e.v[0]*=.998,e.v[2]*=.998,l[1]<.02&&(e.q=uo(Fn(En([-l[2]/u,0,l[0]/u],1.2*wn),e.q)))),r.push({type:"skim"}),!1)}function sm(e,t,n,i,r){const s=t.strike?.(e.at,Os(e.q),Ve(e.q));if(s){if(s.kind==="landmark"){e.down=!0,i.push({type:"crash",into:"landmark",name:s.name});return}if(i.push({type:"smash",strike:s}),r){e.down=!0,i.push({type:"crash",into:"building"});return}for(let o=0;o<3;o++)e.v[o]*=.93;e.w[1]+=(e.tick&1?1:-1)*n.arcade.roll*(.7/3.4)}}const rr=9.81,mu=4,Ln=1/ze/mu;function ac(e){const t=Math.max(-500,Math.min(2e4,e)),n=288.15-.0065*Math.min(t,11e3);let i=101325*(n/288.15)**5.2559;return t>11e3&&(i*=Math.exp(-rr*(t-11e3)/(287.05*n))),{rho:i/(287.05*n),sound:Math.sqrt(1.4*287.05*n)}}const Mi=(e,t,n)=>Math.max(t,Math.min(n,e)),cf=(e,t)=>1/(1+Math.exp((e.stall-Math.abs(t))/e.soft*2.2)),Ab=(e,t)=>{const n=cf(e,t);return(1-n)*(e.cl0+e.cla*t)+n*1.8*Math.sin(t)*Math.cos(t)};function rm(e,t,n=0){const i=cf(e,t),r=e.cl0+e.cla*t,s=1/(Math.PI*e.e*(e.span*e.span/e.area)),o=Mi((n-e.mdd)/.16,0,1);return e.cd0+(1-i)*s*r*r+i*1.8*Math.sin(t)**2+e.cdw*o*o*(3-2*o)}const lr=.8;function gu(e,t,n,i,r){const s=Math.min(1,i/ac(e.rated).rho)**e.fade;if(e.watts){const u=e.watts/e.still;return t*s*e.watts/(Math.max(0,n)**4+u**4)**.25}const o=n/r,a=e.dry,l=e.wet,c=l>a;return(c?t<=lr?t/lr*a:a+(t-lr)/(1-lr)*(l-a):t*a)*s*(c?1-.25*o+.22*o*o:Math.max(.35,1-.75*o+.25*o*o))}function om(e,t,n){const i=e.aero,{rho:r,sound:s}=ac(t),o=.5*r*n*n*i.area,a=Mi((i.mass*rr/o-i.cl0)/i.cla,-.1,i.stall*.85),l=o*rm(i,a,n/s);let c=0,h=1;for(let u=0;u<24;u++){const f=(c+h)/2;gu(i,f,n,r,s)<l?c=f:h=f}return{aoa:a,throttle:h}}function am(e,t,n,i=e.start){const r=Ve(n),s=om(e,t.alt,i);return{at:{...t},q:Fn(n,En([1,0,0],s.aoa)),v:[r[0]*i,r[1]*i,r[2]*i],w:[0,0,0],down:!1,tick:0,real:{power:s.throttle,trim:s.aoa,feet:0,s:[0,0,0],g:1,aoa:s.aoa,slip:0,mach:i/ac(t.alt).sound,stalled:0}}}function Rb(e,t,n,i=Ra){if(e.tick++,e.down)return[];const r=i.aero,s=e.real??=am(i,e.at,e.q).real,o=r.mass*rr,a=Mi(t.throttle,0,1);s.power+=(a-s.power)*(1-Math.exp(-1/ze/r.lag));const l=1-Math.exp(-1/ze/.09);s.s[0]+=(Mi(t.pitch,-1,1)-s.s[0])*l,s.s[1]+=(Mi(t.roll,-1,1)-s.s[1])*l,s.s[2]+=(Mi(t.yaw,-1,1)-s.s[2])*l;const{rho:c,sound:h}=ac(e.at.alt),u=r.span/2;let f=0;r.prop&&!s.feet&&(s.feet=gu(r,s.power,Math.hypot(...e.v),c,h)/(.5*c*Math.max(400,e.v[0]**2+e.v[1]**2+e.v[2]**2)*r.area));for(let x=0;x<mu;x++){const m=Ve(e.q),p=Os(e.q),M=Aa(e.q),y=P=>e.v[0]*P[0]+e.v[1]*P[1]+e.v[2]*P[2],v=y(m),_=y(p),b=-y(M),E=Math.max(6,Math.hypot(...e.v)),T=Math.atan2(b,v),S=Math.asin(Mi(_/E,-1,1)),w=.5*c*E*E,A=w*r.area,C=cf(r,T),[R,I,N]=e.w,F=Mi((o/A-r.cl0)/r.cla,-.1,r.stall*.85);s.trim+=(F-s.trim)*(1-Math.exp(-Ln/(r.wire?.25:5)));const H=Math.max(s.trim+.02,Math.min(r.most,(r.gMax*o/A-r.cl0)/r.cla)),U=Math.min(s.trim-.02,Math.max(-r.stall*.8,(r.gMin*o/A-r.cl0)/r.cla)),B=s.s[0]>0?s.trim+(H-s.trim)*s.s[0]:s.trim+(s.trim-U)*s.s[0],D=(r.cl0+r.cla*B)*A/o-1,G=r.cmq*r.chord/(2*E)*D*rr/E/r.cma,X=Ab(r,T),W=rm(r,T,E/h)+(t.brake?r.brake:0)+.6*Math.sin(S)**2,Z=gu(r,s.power,v,c,h);s.feet+=(Z/A-s.feet)*(1-Math.exp(-Ln/2.5));const nt=Math.cos(T),V=Math.sin(T),$=A*(X*V-W*nt)+Z,Q=A*r.cyb*Math.sin(S),tt=A*(X*nt+W*V);f+=tt/o/mu;for(let P=0;P<3;P++)e.v[P]+=($*m[P]+Q*p[P]+tt*M[P])/r.mass*Ln;e.v[1]-=rr*Ln;const Y=u/E,rt=r.chord/(2*E),pt=1-.75*C,O=Math.min(r.helix,r.pMax*Y),gt=r.wire?.7*Math.sqrt(-r.cma*A*r.chord*r.iy):0,_t=A*r.chord*r.cma*(Math.sin(T)-Math.sin(B+(T>r.stall?0:G)))+gt*((tt*nt+$*V)/r.mass-rr*(M[1]*nt+m[1]*V))/E,yt=-A*r.chord*r.cmq*rt+gt,dt=A*r.span*(r.clb*S-r.clp*O*s.s[1]*pt+r.clr*Y*N),kt=-A*r.span*r.clp*Y*(1-r.spin*C),xt=Math.hypot(p[1],M[1])||1,Rt=r.damper?rr*-p[1]/xt/E*(Math.abs(m[1])<.9?1:0):0,$t=Math.min(1,(i.start*1.2)**2/(E*E)),Wt=A*r.span*(r.cnb*(Math.sin(S)+r.slip*s.s[2]*$t)+r.cnp*Y*I+r.adverse*s.s[1]*pt-r.cnr*Y*Rt)-A*r.span*r.prop*Mi(Z/A-s.feet,-.15,.35),k=-A*r.span*r.cnr*Y;e.w=[(R+(_t+(r.iz-r.ix)*I*N)/r.iy*Ln)/(1+yt/r.iy*Ln),(I+(dt+(r.iy-r.iz)*R*N)/r.ix*Ln)/(1+kt/r.ix*Ln),(N+(Wt+(r.ix-r.iy)*I*R)/r.iz*Ln)/(1+k/r.iz*Ln)];for(let P=0;P<3;P++)e.w[P]=Mi(e.w[P],-9,9);e.q=uo(Fn(e.q,Fn(Fn(En([1,0,0],e.w[0]*Ln),En([0,0,1],-e.w[1]*Ln)),En([0,1,0],-e.w[2]*Ln)))),s.aoa=T,s.slip=S,s.stalled=C,s.mach=E/h}s.g=f;const d=[],g=we(e.at,e.v[0]/ze,e.v[1]/ze,e.v[2]/ze);return im(e,g,n,i,d,!0)||sm(e,n,i,d,!0),d}const xu=1,Cb=864e3,zl=1e7,lm=20,cm=1e3;class Pb{constructor(t=10){this.hz=t}s=[];get n(){return this.s.length/7}get seconds(){return Math.max(0,this.n-1)/this.hz}push(t,n){this.s.push(t.lon,t.lat,t.alt,...n)}cut(t){this.s.length=Math.max(0,Math.min(this.n,t))*7}drop(t){this.s.splice(0,Math.max(0,t)*7)}clear(){this.s.length=0}pose(t){const n=t*7,i=this.s;return{at:{lon:i[n],lat:i[n+1],alt:i[n+2]},q:[i[n+3],i[n+4],i[n+5],i[n+6]]}}flight(){return Ib(Array.from({length:this.n},(t,n)=>this.pose(n)),this.hz)}}function Ib(e,t){const n=e.length,i={hz:t,n,lon:new Float64Array(n),lat:new Float64Array(n),alt:new Float64Array(n),q:new Float64Array(n*4)};return e.forEach((r,s)=>{i.lon[s]=r.at.lon,i.lat[s]=r.at.lat,i.alt[s]=r.at.alt,i.q.set(r.q,s*4)}),i}const Nl=e=>Math.max(0,e.n-1)/e.hz,pi=(e,t)=>({at:{lon:e.lon[t],lat:e.lat[t],alt:e.alt[t]},q:[e.q[t*4],e.q[t*4+1],e.q[t*4+2],e.q[t*4+3]]});function ol(e,t,n){return t=Math.max(0,Math.min(e.n-1,Math.round(t))),n=Math.max(t,Math.min(e.n-1,Math.round(n))),{hz:e.hz,n:n-t+1,lon:e.lon.slice(t,n+1),lat:e.lat.slice(t,n+1),alt:e.alt.slice(t,n+1),q:e.q.slice(t*4,(n+1)*4)}}const hf=(e,t)=>e-360*Math.round((e-t)/360);function ei(e,t){const n=Math.max(0,Math.min(e.n-1,t*e.hz)),i=Math.min(e.n-2,Math.floor(n));if(e.n<2)return pi(e,0);const r=n-i,s=c=>{const h=c(i),u=c(i+1);return o(i?c(i-1):2*h-u,h,u,i+2<e.n?c(i+2):2*u-h)},o=(c,h,u,f)=>h+.5*r*(u-c+r*(2*c-5*h+4*u-f+r*(3*(h-u)+f-c))),a=e.lon[i],l=s(c=>hf(e.lon[c],a));return{at:{lon:l>180?l-360:l<-180?l+360:l,lat:s(c=>e.lat[c]),alt:s(c=>e.alt[c])},q:yb(pi(e,i).q,pi(e,i+1).q,r)}}class Lb{b=[];int(t){let n=t<0?-t*2-1:t*2;for(;n>=128;)this.b.push(n%128|128),n=Math.floor(n/128);this.b.push(n)}}class Db{constructor(t,n=0){this.b=t,this.at=n}int(){let t=0,n=1;for(let i=0;i<8;i++){const r=this.b[this.at++];if(r===void 0)throw new Error("flight: ends too soon");if(t+=(r&127)*n,r<128)return t%2?-(t+1)/2:t/2;n*=128}throw new Error("flight: a number too long")}}function Ub(e){const t=new Lb;t.b.push(65,67,83,89,xu),t.int(e.hz),t.int(e.n);const n=(s,o)=>{let a=0,l=0;for(let c=0;c<e.n;c++){const h=Math.round(s[c]*o),u=h-a;t.int(c>1?u-l:u),a=h,l=u}},i=Float64Array.from(e.lon);for(let s=1;s<e.n;s++)i[s]=hf(i[s],i[s-1]);n(i,zl),n(e.lat,zl),n(e.alt,lm);const r=Float64Array.from(e.q);for(let s=1;s<e.n;s++){let o=0;for(let a=0;a<4;a++)o+=r[s*4+a]*r[s*4-4+a];if(o<0)for(let a=0;a<4;a++)r[s*4+a]*=-1}for(let s=0;s<4;s++){let o=0;for(let a=0;a<e.n;a++){const l=Math.round(r[a*4+s]*cm);t.int(l-o),o=l}}return Uint8Array.from(t.b)}function zb(e){if(e[0]!==65||e[1]!==67||e[2]!==83||e[3]!==89)throw new Error("flight: not one");if(e[4]!==xu)throw new Error(`flight: version ${e[4]}, this game reads ${xu}`);const t=new Db(e,5),n=t.int(),i=t.int();if(n<1||n>60||i<2||i>Cb||i*7>e.length)throw new Error("flight: rate or count");const r=c=>{const h=new Float64Array(i);let u=0,f=0;for(let d=0;d<i;d++){const g=d>1?t.int()+f:t.int();u+=g,f=g,h[d]=u/c}return h},s=r(zl),o=r(zl),a=r(lm),l=new Float64Array(i*4);for(let c=0;c<4;c++){let h=0;for(let u=0;u<i;u++)h+=t.int(),l[u*4+c]=h/cm}for(let c=0;c<i;c++){s[c]=hf(s[c],0);const h=Math.hypot(l[c*4],l[c*4+1],l[c*4+2],l[c*4+3]);if(!(Math.abs(o[c])<=85.1)||!(a[c]>-1e3&&a[c]<1e5)||!(h>.5&&h<2))throw new Error("flight: leaves the world");for(let u=0;u<4;u++)l[c*4+u]/=h}return{hz:n,n:i,lon:s,lat:o,alt:a,q:l}}const Jo=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Es=e=>{const t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function hm(e,t){e=Es(e);let n=Jo(e,t);Math.hypot(...n)<1e-4&&(n=Jo(e,[1,0,0])),n=Es(n),t=Jo(n,e);const i=[n[0],t[0],-e[0],n[1],t[1],-e[1],n[2],t[2],-e[2]],r=i[0]+i[4]+i[8];if(r>0){const o=Math.sqrt(r+1)*2;return[(i[7]-i[5])/o,(i[2]-i[6])/o,(i[3]-i[1])/o,o/4]}if(i[0]>i[4]&&i[0]>i[8]){const o=Math.sqrt(1+i[0]-i[4]-i[8])*2;return[o/4,(i[1]+i[3])/o,(i[2]+i[6])/o,(i[7]-i[5])/o]}if(i[4]>i[8]){const o=Math.sqrt(1+i[4]-i[0]-i[8])*2;return[(i[1]+i[3])/o,o/4,(i[5]+i[7])/o,(i[2]-i[6])/o]}const s=Math.sqrt(1+i[8]-i[0]-i[4])*2;return[(i[2]+i[6])/s,(i[5]+i[7])/s,s/4,(i[3]-i[1])/s]}class vu{f=[0,0,-1];u=[0,1,0];fast=0;fresh=!0;size=1;cruise=95;top=250;suit(t,n,i){this.size=Math.max(.95,(t/8.4)**.85),this.cruise=n,this.top=i}reset(){this.fresh=!0}see(t,n,i,r){const s=Ve(n),o=Aa(n),a=o[1]>-.2&&Math.abs(s[1])<.85,l=a?Es([o[0]*.45,o[1]*.45+.55,o[2]*.45]):o,c=this.fresh?1:1-Math.exp(-r*5.5),h=this.fresh?1:1-Math.exp(-r*3.2);this.f=Es([0,1,2].map(m=>this.f[m]+(s[m]-this.f[m])*c)),this.u=Es([0,1,2].map(m=>this.u[m]+(l[m]-this.u[m])*h)),this.fast+=(Math.max(0,Math.min(1,(i-this.cruise+5)/(this.top-this.cruise+5)))-this.fast)*(this.fresh?1:1-Math.exp(-r*1.5)),this.fresh=!1;const u=Es(Jo(this.f,this.u)),f=Jo(u,this.f),d=(19+5*this.fast)*this.size,g=5.2*this.size;return{at:we(t,-this.f[0]*d+f[0]*g,-this.f[1]*d+f[1]*g,-this.f[2]*d+f[2]*g),q:hm([this.f[0]-f[0]*.1,this.f[1]-f[1]*.1,this.f[2]-f[2]*.1],this.u),fov:62+16*this.fast}}}class Nb{constructor(t,n,i=1){this.f=t,this.floor=n,this.size=i}spot=null;left=0;side=1;n=0;aim=[0,0,-1];see(t,n){const i=ei(this.f,t),r=Nl(this.f);if(this.left-=n,!this.spot||this.left<=0||qd(this.spot,i.at)>900*this.size){this.n++,this.side=-this.side,this.left=3.6;const l=ei(this.f,Math.min(r,t+1.7)),c=Ve(l.q),h=Math.hypot(c[0],c[2])||1,u=[26,60,34,110][this.n%4]*this.size,f=[4,22,-5,40][this.n%4]*this.size;this.spot=we(l.at,-c[2]/h*u*this.side,f,c[0]/h*u*this.side),this.spot.alt=Math.max(this.spot.alt,this.floor(this.spot.lon,this.spot.lat)+3),this.aim=[0,0,0]}const s=Math.cos(this.spot.lat*Math.PI/180)*111319.49,o=Es([((i.at.lon-this.spot.lon+540)%360-180)*s,i.at.alt-this.spot.alt,-(i.at.lat-this.spot.lat)*111319.49]);this.aim=Math.hypot(...this.aim)<.5?o:Es([0,1,2].map(l=>this.aim[l]+(o[l]-this.aim[l])*(1-Math.exp(-n*14))));const a=qd(this.spot,i.at);return{at:this.spot,q:hm(this.aim,[0,1,0]),fov:Math.max(16,Math.min(60,Math.atan(34*this.size/a)*360/Math.PI))}}}const yn={uSun:{value:new et(-.55,.42,.45).normalize()},uEye:{value:0},uTime:{value:0}},Se=`precision highp float; precision highp int;
`,Bs=`
vec3 bend(vec3 p) { p.y -= dot(p.xz, p.xz) / 12756274.0; return p; }
`,Vn=`
uniform vec3 uSun; uniform float uEye; uniform float uTime;
const vec3 SUNLIGHT = vec3(1.0, 0.86, 0.66) * 2.5;
vec3 skyAt(vec3 d) {
  float up = clamp(d.y, 0.0, 1.0), s = max(dot(d, uSun), 0.0), thin = exp(-uEye / 9000.0);
  vec3 zenith = mix(vec3(0.03, 0.07, 0.22), vec3(0.13, 0.30, 0.66), thin), rim = vec3(0.74, 0.80, 0.86);
  rim = mix(rim, vec3(1.0, 0.80, 0.56), 0.55 * pow(s, 3.0));
  vec3 c = mix(rim, zenith, 1.0 - pow(1.0 - up, 3.4));
  return c + vec3(1.0, 0.72, 0.42) * (0.30 * pow(s, 9.0) + 0.5 * pow(s, 90.0));
}
// haze between the eye and a point: thick low down, thin aloft, the mean of the air along the way
vec3 air(vec3 c, vec3 p) {
  float d = length(p), h0 = max(uEye, 0.0) / 2600.0, h1 = max(uEye + p.y, 0.0) / 2600.0, dh = h1 - h0;
  float mean = abs(dh) < 0.01 ? exp(-h0) : (exp(-h0) - exp(-h1)) / dh;
  float t = 1.0 - exp(-d * (2.1e-5 * mean + 3.0e-6));
  vec3 dir = p / max(d, 1.0);
  return mix(c, skyAt(normalize(vec3(dir.x, max(dir.y, 0.015), dir.z))), t);
}
vec3 light(vec3 n) { return SUNLIGHT * max(dot(n, uSun), 0.0) + mix(vec3(0.30, 0.27, 0.24), vec3(0.42, 0.54, 0.74), n.y * 0.5 + 0.5); }
float h21(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
vec4 film(vec3 c) {
  c *= 0.62;
  c = clamp((c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0);
  return vec4(mix(12.92 * c, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)), 1.0);
}
`,Fb=Se+Bs+`uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal, color; out vec3 vP, vN, vC;
void main() { vec4 p = modelMatrix * vec4(position, 1.0); vP = bend(p.xyz); vN = mat3(modelMatrix) * normal; vC = color; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,Ob=Se+Vn+`uniform float uGhost; in vec3 vP, vN, vC; out vec4 o;
void main() {
  vec3 n = normalize(vN), v = normalize(vP), b = reflect(v, n); if (dot(n, v) > 0.0) n = -n;
  float f = 0.05 + 0.55 * pow(1.0 - max(dot(-v, n), 0.0), 4.0);
  vec3 c = vC * light(n) + skyAt(normalize(vec3(b.x, abs(b.y), b.z))) * f + SUNLIGHT * 1.5 * pow(max(dot(b, uSun), 0.0), 60.0) * 0.35;
  if (uGhost > 0.0) { c = vC * 0.6 + skyAt(vec3(0, 1, 0)) * 0.8 + vec3(0.6, 0.9, 1.2) * pow(1.0 - max(dot(-v, n), 0.0), 2.0); o = film(c); o.a = uGhost * smoothstep(3.0, 12.0, length(vP)); return; }
  o = film(air(c, vP));
}`,Yd=[{body:16052714,trim:15021355,belly:2832981},{body:2060241,trim:16765503,belly:16052714},{body:16761902,trim:1842210,belly:1842210},{body:2792815,trim:16052714,belly:1456172}],um=(e,t,n)=>e+(t-e)*n;class Bb{pos=[];col=[];c=new de;tri(t,n,i,r){this.c.set(r),this.pos.push(...t,...n,...i);for(let s=0;s<3;s++)this.col.push(this.c.r,this.c.g,this.c.b)}quad(t,n,i,r,s){this.tri(t,n,i,s),this.tri(t,i,r,s)}body(t,n,i=20,r=2){const s=(o,a)=>{const l=a/i*Math.PI*2,c=Math.sin(l),h=Math.cos(l),u=2/r;return[(o[5]??0)+Math.sign(c)*Math.abs(c)**u*o[1],o[4]+Math.sign(h)*Math.abs(h)**u*(h>0?o[2]:o[3]),o[0]]};for(let o=0;o+1<t.length;o++)for(let a=0;a<i;a++){const l=Math.cos((a+.5)/i*Math.PI*2),c=typeof n=="number"?n:n(o,l,a<i/2?1:-1);this.quad(s(t[o],a),s(t[o+1],a),s(t[o+1],a+1),s(t[o],a+1),c)}}wing(t,n,i,r=4){const s=[[0,0],[.04,.55],[.14,.88],[.35,1],[.7,.55],[1,.03]],o=(t.length-1)*r,a=(l,c,h)=>{const u=Math.min(t.length-2,Math.floor(l/r)),f=l/r-u,d=t[u],g=t[u+1],x=M=>um(d[M],g[M],f),m=s[c],p=m[1]*x(3)*x(4)*h/2;return[x(0)+n[0]*p,x(1)+n[1]*p,x(2)+m[0]*x(3)+n[2]*p]};for(let l=0;l<o;l++)for(let c=0;c+1<s.length;c++)for(const h of[1,-1])this.quad(a(l,c,h),a(l,c+1,h),a(l+1,c+1,h),a(l+1,c,h),typeof i=="number"?i:i((l+.5)/o,(s[c][0]+s[c+1][0])/2,h));for(let l=0;l+1<s.length;l++)this.quad(a(o,l,1),a(o,l+1,1),a(o,l+1,-1),a(o,l,-1),typeof i=="number"?i:i(1,.5,1))}rod(t,n,i,r,s=i,o=8){const a=new et(n[0]-t[0],n[1]-t[1],n[2]-t[2]).normalize(),l=new et(0,1,0).cross(a);l.lengthSq()<1e-4&&l.set(1,0,0),l.normalize();const c=l.clone().cross(a),h=(u,f,d)=>{const g=f/o*Math.PI*2,x=Math.cos(g)*d,m=Math.sin(g)*d;return[u[0]+l.x*x+c.x*m,u[1]+l.y*x+c.y*m,u[2]+l.z*x+c.z*m]};for(let u=0;u<o;u++)this.quad(h(t,u,i),h(n,u,s),h(n,u+1,s),h(t,u+1,i),r),this.tri(t,h(t,u,i),h(t,u+1,i),r),this.tri(n,h(n,u+1,s),h(n,u,s),r)}wheel(t,n,i,r,s){this.rod([t-s/2,n,i],[t+s/2,n,i],r,1513756,r,14),this.rod([t-s*.53,n,i],[t+s*.53,n,i],r*.5,12172996,r*.5,10)}target(t,n,i,r,s){r.forEach(([a,l],c)=>{const h=f=>{const d=f/24*Math.PI*2,g=Math.cos(d)*a,x=Math.sin(d)*a,m=c+1;return[t[0]+n[0]*g+i[0]*x+s[0]*m,t[1]+n[1]*g+i[1]*x+s[1]*m,t[2]+n[2]*g+i[2]*x+s[2]*m]},u=[t[0]+s[0]*(c+1),t[1]+s[1]*(c+1),t[2]+s[2]*(c+1)];for(let f=0;f<24;f++)this.tri(u,h(f),h(f+1),l)})}mesh(){const t=new De,n=this.pos,i=Array.from({length:n.length/3},(a,l)=>l);t.setAttribute("position",new ce(n,3)),t.setAttribute("color",new ce(this.col,3)),t.setIndex(i),t.computeVertexNormals();const r=t.getAttribute("normal"),s=new Map;for(let a=0;a<n.length/3;a++){const l=`${n[a*3].toFixed(3)},${n[a*3+1].toFixed(3)},${n[a*3+2].toFixed(3)}`,c=s.get(l);c?c.push(a):s.set(l,[a])}const o=Float32Array.from(r.array);for(const a of s.values())for(const l of a){let c=0,h=0,u=0;for(const d of a)o[l*3]*o[d*3]+o[l*3+1]*o[d*3+1]+o[l*3+2]*o[d*3+2]>.6&&(c+=o[d*3],h+=o[d*3+1],u+=o[d*3+2]);const f=Math.hypot(c,h,u)||1;r.setXYZ(l,c/f,h/f,u/f)}return t}}const fm=1054752,uf=10133672,Hb=[16726832,16749824,16766474,3458905,689407,6184166,12540658];function dm(e,t){const{body:n,trim:i,belly:r}=t;e.body([[-4.3,.05,.05,.05,0],[-4.05,.42,.42,.42,0],[-3.4,.62,.64,.64,0],[-2.2,.66,.74,.74,.02],[-.6,.6,.74,.74,.05],[1.2,.44,.56,.56,.12],[3,.24,.34,.34,.22],[4.1,.08,.16,.16,.3]],(s,o)=>s<2?i:o<-.35?r:Math.abs(o)<.28&&s>2?i:n),e.body([[-1.7,.05,.05,.05,.7],[-1.2,.34,.36,.36,.72],[-.4,.38,.5,.5,.72],[.5,.3,.36,.36,.66],[1.3,.05,.05,.05,.6]],fm);for(const s of[-1,1])e.wing([[.4*s,-.25,-1.7,1.75,.14],[4.5*s,.05,-1.35,.95,.14]],[0,1,0],(o,a,l)=>o>.66||l<0?i:n,6),e.wing([[.1*s,.3,3,1.05,.1],[1.7*s,.34,3.35,.6,.1]],[0,1,0],(o,a,l)=>l<0?i:n),e.rod([.55*s,-.5,-1.2],[1.05*s,-1.25,-1.35],.05,n),e.wheel(1.05*s,-1.3,-1.35,.24,.16);return e.wing([[0,.35,2.7,1.3,.09],[0,1.75,3.6,.62,.09]],[1,0,0],i),{props:[[0,0,-4.12,1]]}}function kb(e,t){const{body:n,trim:i}=t,r=1780280;e.body([[-2.45,.1,.1,.1,0],[-2.4,.42,.3,.36,-.02],[-2.1,.5,.38,.46,-.02],[-1.15,.53,.46,.6,-.02],[-.45,.55,.95,.66,0],[.75,.56,1,.66,0],[1.7,.47,.72,.52,.06],[3.2,.27,.4,.3,.2],[5.1,.09,.22,.14,.32]],(s,o)=>s===3&&o>.25||(s===4||s===5)&&o>.28&&o<.93?r:Math.abs(o+.12)<.16?i:n,24,2.7);for(const s of[-1,1])e.wing([[0,.98,-.52,1.63,.13],[2.6*s,1.03,-.52,1.63,.13],[5.5*s,1.12,-.3,1.12,.1]],[0,1,0],(o,a)=>o>.86?i:a>.8?14868440:n,5),e.rod([.5*s,-.42,.05],[2.55*s,.94,.05],.055,n),e.rod([.42*s,-.55,.3],[1.22*s,-1.12,.36],.055,n),e.wheel(1.27*s,-1.17,.36,.22,.16),e.body([[-.1,.03,.03,.03,-1.12,1.27*s],[.12,.13,.14,.16,-1.1,1.27*s],[.5,.12,.13,.15,-1.1,1.27*s],[.95,.02,.02,.02,-1.06,1.27*s]],i,10),e.wing([[.05*s,.34,4.05,1.2,.09],[1.72*s,.34,4.35,.8,.09]],[0,1,0],n);return e.wing([[0,.45,2.7,.3,.1],[0,.6,3.6,1.75,.08],[0,1.68,4.55,.88,.09]],[1,0,0],s=>s>.75?i:n),e.rod([0,-.4,-1.95],[0,-1.1,-2],.045,uf),e.wheel(0,-1.18,-2,.19,.14),e.body([[-2.75,.02,.02,.02,0],[-2.6,.12,.12,.12,0],[-2.42,.17,.17,.17,0]],i,12),{props:[[0,0,-2.58,.95]]}}function Gb(e){const r=(c,h)=>Math.sin(c*1.15+h*.7)+Math.sin(h*1.5-c*.55+1.3)>.1?5069370:7034424,s=[-2.75,-2.2,-1.4,-.5,.35,1.2,2.2,3.2,4.3,5.4,6.1],o=[.3,.4,.43,.44,.43,.41,.35,.27,.18,.09,.03],a=[.32,.42,.47,.52,.58,.62,.52,.42,.32,.22,.08],l=[.36,.5,.62,.68,.68,.6,.48,.36,.25,.15,.06];e.body(s.map((c,h)=>[c,o[h],a[h],l[h],.02+h*.012]),(c,h,u)=>h<-.45?11122868:c===8?13226692:r(u*2+h,s[c]+.4),22,2.2),e.body([[-3.3,.02,.02,.02,0],[-3.05,.19,.19,.19,0],[-2.75,.29,.29,.31,0]],13226692,16),e.body([[.05,.05,.05,.05,.56],[.4,.25,.32,.3,.6],[.9,.28,.38,.3,.62],[1.4,.25,.3,.3,.6],[1.9,.14,.1,.2,.55]],fm,16);for(const c of[-1,1]){const h=[0,.15,.3,.45,.6,.72,.82,.9,.96,.995].map(f=>{const d=2.55*Math.sqrt(1-f*f);return[5.6*f*c,-.42+.56*f,-.72+(2.55-d)*.33,Math.max(.12,d),.13-.05*f]});e.wing(h,[0,1,0],(f,d,g)=>g<0?11122868:r(f*5.6*c,d*2.4),2),e.target([3.95*c,.075,.27],[1,.1*c,0],[0,0,1],[[.62,2308715],[.24,11023148]],[0,.012,0]),e.target([4*c,-.135,.27],[1,.1*c,0],[0,0,1],[[.6,2308715],[.44,15328986],[.22,11023148]],[0,-.012,0]),e.target([.345*c,.1,2.75],[0,1,0],[-.09*c,0,1],[[.36,14266940],[.31,2308715],[.2,15328986],[.12,11023148]],[.008*c,0,0]),e.body([[.05,.3,.12,.2,-.44,1.55*c],[.9,.3,.1,.22,-.42,1.55*c],[1.4,.26,.05,.05,-.36,1.55*c]],11122868,12,4),e.rod([2.35*c,-.2,-1.35],[2.35*c,-.2,-.4],.05,uf,.06);for(let f=0;f<6;f++)e.rod([.38*c,.2,-2.1+f*.24],[.5*c,.17,-1.98+f*.24],.045,5917248,.045,6);const u=[0,.4,.7,.9,.99].map(f=>{const d=1.25*Math.sqrt(1-f*f);return[1.6*f*c,.28,4.35+(1.25-d)*.35,Math.max(.08,d),.09]});e.wing(u,[0,1,0],(f,d,g)=>g<0?11122868:r(f*2*c,5+d),2)}return e.wing([[0,.25,4.5,1.5,.08],[0,.8,4.75,1.35,.08],[0,1.3,5.02,.98,.08],[0,1.58,5.3,.5,.08],[0,1.66,5.5,.12,.08]],[1,0,0],(c,h)=>r(1+c*1.5,5+h),3),{props:[[0,0,-2.95,1.64]]}}function Vb(e,t){const{trim:o}=t,a=(l,c)=>c>.45?8226963:c<-.3?11844803:10003115;e.body([[-9.2,.03,.03,.03,-.12],[-8.6,.2,.2,.2,-.1],[-7.7,.38,.38,.36,-.06],[-6.6,.5,.5,.48,0],[-5.4,.56,.58,.55,.03],[-3.6,.62,.72,.6,.05],[-1.6,.7,.78,.62,.05],[1.2,.72,.66,.6,.05],[4.2,.6,.42,.5,.02],[5.9,.35,.22,.3,0]],(l,c)=>l<2?9081755:a(l,c),20,2.3),e.body([[-6.7,.05,.03,.05,.46],[-6.1,.33,.36,.2,.5],[-5.2,.4,.58,.2,.52],[-4.2,.4,.56,.2,.56],[-3.2,.3,.32,.2,.66],[-2.4,.1,.1,.1,.74]],2828834,18);for(const l of[-1,1])e.wing([[.55*l,.32,-5.6,7.2,.012],[.95*l,.31,-4.5,6.1,.014],[1.3*l,.3,-2.7,4.3,.022],[1.6*l,.28,-.9,2.6,.04]],[0,1,0],(h,u,f)=>f>0?8226963:11844803,3),e.wing([[1.25*l,.26,-.5,4.1,.05],[5.65*l,.1,1.2,1.9,.04]],[0,1,0],(h,u,f)=>f<0?11844803:u>.82?7371654:h>.97?o:8226963,6),e.body([[-2.1,.4,.42,.5,-.38,.98*l],[-.6,.5,.5,.55,-.34,.98*l],[2.2,.62,.56,.6,-.22,.86*l],[4.8,.6,.56,.56,-.08,.74*l],[6.1,.52,.5,.5,-.02,.64*l]],a,18,3),e.quad([.62*l,.02,-2.115],[1.34*l,.02,-2.115],[1.34*l,-.84,-2.115],[.62*l,-.84,-2.115],1316634),e.body([[6.1,.5,.5,.5,-.02,.64*l],[6.65,.44,.44,.44,0,.62*l],[7.2,.35,.35,.35,.02,.6*l]],h=>h?4867651:3883336,16),e.body([[7.19,.34,.34,.34,.02,.6*l],[6.65,.02,.02,.02,.02,.6*l]],1380623,14),e.wing([[1.15*l,.35,2.55,3,.05],[(1.15+2.75*.36)*l,3,4.85,1.35,.045]],[Math.cos(.35),-Math.sin(.35)*l,0],(h,u)=>h>.82?o:u>.75?7371654:10003115,5),e.wing([[1.05*l,-.02,4.4,2.5,.045],[3.35*l,-.08,6.75,1.12,.04]],[0,1,0],(h,u,f)=>f>0?8226963:11844803,4),e.body([[-.6,.02,.02,.02,.1,5.74*l],[-.35,.065,.065,.065,.1,5.74*l],[2.2,.065,.065,.065,.1,5.74*l],[2.3,.02,.02,.02,.1,5.74*l]],14277855,8),e.wing([[5.7*l,.1,1.8,.5,.05],[5.98*l,.1,2,.3,.05]],[0,1,0],14277855,1);return{burners:[[.6,.02,7.05,.32,5.5],[-.6,.02,7.05,.32,5.5]]}}function Wb(e){const s=[[-33.2,.1,.1,.1,-.75],[-32.6,1.05,1,.9,-.7],[-31.2,1.95,1.9,1.7,-.5],[-29,2.7,2.65,2.5,-.25],[-26,3.15,3.1,3.1,-.05],[-22,3.25,3.25,3.35,0],[-10,3.25,3.25,3.4,0],[6,3.25,3.25,3.4,0],[14,3.2,3.25,3.1,.05],[22,2.75,2.95,2.3,.35],[29,1.9,2.2,1.45,.85],[34,1,1.25,.85,1.35],[37.2,.28,.35,.3,1.75]];e.body(s,(o,a)=>a<-.45?12172996:a<-.2&&a>-.35?2060241:16053230,36),e.body([[-32.2,.3,.2,.2,-.1],[-31,1.25,1.25,1,.55],[-29.4,1.85,2,1,1.35],[-27.4,2.2,2.55,1,1.85],[-24,2.35,2.75,1,2],[-12,2.35,2.7,1,2],[-8,2.1,2.1,1,1.75],[-3,1.5,1.3,1,1.7],[2,.6,.5,.5,2.4]],16053230,28);for(const o of[-1,1]){for(let a=0;a<3;a++){const l=[[.05,2.7,-30.15],[.78,2.6,-29.95],[1.42,2.4,-29.3],[1.78,2.35,-28.4]][a],c=[[.05,2.7,-30.15],[.78,2.6,-29.95],[1.42,2.4,-29.3],[1.78,2.35,-28.4]][a+1],h=.62,u=.62;e.quad([l[0]*o,l[1]-.05,l[2]-.14],[c[0]*o-.04*o,c[1]-.05,c[2]-.14],[(c[0]-.1)*o,c[1]+h,c[2]+u-.22],[l[0]*o,l[1]+h,l[2]+u-.22],1845043)}for(let a=-26;a<25;a+=1.02)if(Math.abs(a+11)>.9&&Math.abs(a-9)>.9){const l=a>14?um(3.2,2.62,(a-14)/11):3.25,c=.62+(a>14?(a-14)*.03:0);e.quad([(l+0)*o,c,a],[(l+0)*o,c,a+.4],[(l-.05)*o,c+.52,a+.4],[(l-.05)*o,c+.52,a],1845043)}for(let a=-26.5;a<-9.5;a+=1.02)e.quad([2.37*o,2.35,a],[2.37*o,2.35,a+.4],[2.3*o,2.85,a+.4],[2.3*o,2.85,a],1845043);e.wing([[2.2*o,-2.3,-12.6,16.6,.13],[11.8*o,-1.35,-4.4,10.4,.1],[31.6*o,.95,13.2,4,.08]],[0,1,0],(a,l,c)=>c<0?10923187:l>.8?10133929:12172996,6),e.wing([[31.6*o,.95,13.4,3.6,.06],[32.2*o,2.75,16.2,1.3,.06]],[1,-.3*o,0],2060241,2);for(const[a,l,c]of[[11.7,-3.55,-9.7],[21.2,-2.45,-.9]])e.body([[c,1.2,1.2,1.2,l,a*o],[c+.35,1.36,1.36,1.36,l,a*o],[c+2.6,1.38,1.38,1.38,l,a*o],[c+4.4,1.05,1.05,1.05,l,a*o]],h=>h?16053230:uf,22),e.body([[c+.12,1.16,1.16,1.16,l,a*o],[c+.7,.35,.35,.35,l,a*o],[c+.25,.02,.02,.02,l,a*o]],2369581,22),e.body([[c+4.3,.78,.78,.78,l,a*o],[c+5.9,.42,.42,.42,l,a*o],[c+6.8,.06,.06,.06,l,a*o]],7169887,16),e.wing([[a*o,l+1.2,c+1.2,6.4,.06],[a*o,l+2.35,c+4.2,6.2,.06]],[1,0,0],12172996,1);e.wing([[.6*o,1.3,25.4,9.2,.09],[11.1*o,2.6,33.6,2.7,.08]],[0,1,0],12172996,5)}return e.wing([[0,2.9,20.6,13.6,.07],[0,4.6,24.2,10.6,.08],[0,14.6,32.3,4.7,.08]],[1,0,0],o=>o<.28?16053230:Hb[6-Math.min(6,Math.floor((o-.28)/.72*7))],14),{}}const qb={stunt:dm,cessna:kb,spitfire:e=>Gb(e),hornet:Vb,jumbo:e=>Wb(e)},jd=new Map;function Kd(e,t){const n=`${e} ${t}`;let i=jd.get(n);if(!i){const r=new Bb,s=(qb[e]??dm)(r,Yd[t]??Yd[0]);jd.set(n,i={props:[],burners:[],...s,g:r.mesh()})}return i}class da extends xn{constructor(t,n=0,i=0){super(),this.paint=n,this.mesh=new Re(Kd("stunt",n).g,new Gn({glslVersion:vn,vertexShader:Fb,fragmentShader:Ob,side:rn,transparent:i>0,depthWrite:i===0,uniforms:{...yn,uGhost:{value:i}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i?6:2,this.blur=new fa({color:5857900,transparent:!0,opacity:i?.06:.16,depthWrite:!1,side:rn}),this.add(this.mesh,this.spin,this.fire),this.become(t)}craft="";mesh;spin=new xn;fire=new xn;burn=0;static disc=new tf(1,40);static flame=new nf(1,1,16,1,!0).rotateX(Math.PI/2).translate(0,0,.5);blur;hot=[16742954,16763024,10470655].map((t,n)=>new fa({color:t,transparent:!0,opacity:[.3,.5,.75][n],blending:Sh,depthWrite:!1,side:rn}));become(t){if(t=Eo(t).id,t===this.craft)return;this.craft=t;const n=Kd(t,this.paint);this.mesh.geometry=n.g,this.spin.clear(),this.fire.clear();for(const[i,r,s,o]of n.props){const a=new Re(da.disc,this.blur);a.position.set(i,r,s),a.scale.setScalar(o),a.renderOrder=7,a.frustumCulled=!1,this.spin.add(a)}for(const[i,r,s,o,a]of n.burners)[1,.72,.45].forEach((l,c)=>{const h=new Re(da.flame,this.hot[c]);h.position.set(i,r,s),h.scale.set(o*l,o*l,a*l),h.userData.l=a*l,h.renderOrder=7,h.frustumCulled=!1,this.fire.add(h)})}engine(t,n,i){this.burn+=(t-this.burn)*(1-Math.exp(-n*5)),this.fire.visible=this.burn>.02,this.fire.visible&&this.fire.children.forEach((r,s)=>{r.scale.z=r.userData.l*this.burn*(1+.08*Math.sin(i*61+s*2))})}}const Fl=e=>({mx:Ye(e.lon),my:je(e.lat),alt:e.alt,k:br(e.lat)});class Xb{mx=0;my=0;alt=0;k=1;at={lon:0,lat:0,alt:0};set(t){this.at=t,this.mx=Ye(t.lon),this.my=je(t.lat),this.alt=t.alt,this.k=br(t.lat)}see(t){return[Ui(Ye(t.lon)-this.mx)*this.k,t.alt-this.alt,(je(t.lat)-this.my)*this.k]}place(t,n){const i=this.k/n.k;t.position.set(Ui(n.mx-this.mx)*this.k,n.alt-this.alt,(n.my-this.my)*this.k),t.scale.set(i,1,i)}}const Ol=[{name:"rainbow",bands:[16726832,16749824,16766474,3458905,689407,6184166,12540658]},{name:"sunset",bands:[16769162,16757847,16742989,15877994,10893964,5910415,2827366]},{name:"sea",bands:[15400949,11071712,6084310,2861529,2061513,1787550,1452646]},{name:"smoke",bands:[16777215,16053494,15329774,16777215,15329774,16053494,16777215]},{name:"candy",bands:[16736162,16777215,16736162,16777215,16736162,16777215,16736162]},{name:"wasp",bands:[16766474,1710618,16766474,1710618,16766474,1710618,16766474]},{name:"forest",bands:[15333288,11918683,7126858,3119440,1733458,1200191,799532]}],yu=3.2,rh=48,ff=e=>Math.max(yu,e*.5),$b=Se+Bs+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uPixel, uNow, uFade, uHalf;
in vec3 position; in vec3 wing; in vec2 at; out vec3 vP; out float vX; out float vA; out float vT;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float d = length(p);
  // never thinner than a few pixels, however far: the sky is meant to be read from a distance
  float half_ = max(uHalf, d * uPixel * 1.6);
  p += wing * at.x * half_; p = bend(p); vP = p; vX = at.x * 0.5 + 0.5; vT = at.y;
  vA = smoothstep(4.0, 26.0, d) * (1.0 - smoothstep(60000.0, 110000.0, d)) * uFade;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,Yb=Se+Vn+`
uniform vec3 uBands[7]; uniform float uDone, uGlow; in vec3 vP; in float vX; in float vA; in float vT; out vec4 o;
void main() {
  float x = vX * 7.0, w = max(fwidth(x), 0.02), i = floor(x), e = clamp((fract(x) - 1.0 + w * 0.5) / w + 0.5, 0.0, 1.0);
  int a = int(clamp(i, 0.0, 6.0)), b = min(a + 1, 6);
  vec3 c = mix(uBands[a], uBands[b], fract(x) > 0.5 ? e : 0.0);
  // the part already flown burns, the rest waits
  float lit = vT < uDone ? 1.0 : 0.0; c *= 1.15 + uGlow * lit; c += vec3(0.5) * lit * uGlow * 0.4;
  float edge = smoothstep(0.0, 0.03 + fwidth(vX), vX) * smoothstep(0.0, 0.03 + fwidth(vX), 1.0 - vX);
  o = film(air(c, vP)); o.a = 0.9 * vA * edge;
}`;class Pa{constructor(t=0,n=yu){this.dye=t,this.mat=new Gn({glslVersion:vn,vertexShader:$b,fragmentShader:Yb,transparent:!0,depthWrite:!1,side:rn,uniforms:{...yn,uPixel:{value:.001},uNow:{value:0},uFade:{value:1},uHalf:{value:n},uDone:{value:-1},uGlow:{value:0},uBands:{value:[]}}}),this.paint(t)}group=new xn;mat;lengths=[];tail=[];from=0;static of(t,n,i=yu){const r=new Pa(n,i),s=[],o=3;for(let a=0;a<t.n-1;a++)for(let l=0;l<o;l++)s.push(l?ei(t,(a+l/o)/t.hz):pi(t,a));s.push(pi(t,t.n-1));for(let a=0;a<s.length-1;a+=rh)r.length(s.slice(a,a+rh+1),a/o/t.hz,1/o/t.hz);return r}set half(t){this.mat.uniforms.uHalf.value=t}paint(t){this.dye=t,this.mat.uniforms.uBands.value=(Ol[t]??Ol[0]).bands.map(n=>{const i=new de(n);return new et(i.r,i.g,i.b)})}length(t,n,i,r){const s=Fl(t[0].at),o=[],a=[],l=[],c=[],h=new De;if(t.forEach((f,d)=>{const g=((f.at.lon-t[0].at.lon+540)%360-180)/360*s.k,x=(Fl(f.at).my-s.my)*s.k,m=f.at.alt-s.alt,p=Os(f.q);for(const M of[-1,1])o.push(g,m,x),a.push(...p),l.push(M,n+d*i);if(d){const M=d*2;c.push(M-2,M-1,M,M,M-1,M+1)}}),h.setAttribute("position",new ce(o,3)),h.setAttribute("wing",new ce(a,3)),h.setAttribute("at",new ce(l,2)),h.setIndex(c),h.computeBoundingSphere(),h.boundingSphere.radius+=200,r)return r.mesh.geometry.dispose(),r.mesh.geometry=h,r.anchor=s,r;const u={mesh:new Re(h,this.mat),anchor:s};return u.mesh.renderOrder=5,u.mesh.frustumCulled=!0,this.group.add(u.mesh),this.lengths.push(u),u}push(t,n){this.tail.length>rh/2&&(this.from+=this.tail.length-1,this.tail=[this.tail.at(-1)],this.open=null),this.tail.push({at:{...t.at},q:[...t.q]}),this.tail.length>1&&(this.open=this.length(this.tail,this.from/n,1/n,this.open??void 0))}open=null;clear(){for(const t of this.lengths)this.group.remove(t.mesh),t.mesh.geometry.dispose();this.lengths.length=0,this.tail=[],this.from=0,this.open=null}update(t,n){this.mat.uniforms.uPixel.value=n;for(const i of this.lengths)t.place(i.mesh,i.anchor)}dispose(){this.clear(),this.mat.dispose()}}const Kr=8,lc=4,Mu=62,jb=38,Kb=230,Zb=16,Jb=15,oh=60,Zd=e=>{e.rng=e.rng+1831565813|0;let t=Math.imul(e.rng^e.rng>>>15,1|e.rng);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function Qb(e,t,n,i=1,r=0){const s=[];for(let o=0;o<lc;o++)for(let a=0;a<Kr;a++)s.push({row:o,col:a,alive:!0});return{over:e,floor:t,wave:i,saucers:s,x:0,way:1,down:0,bombs:[],next:60,rng:n|0,score:r,state:"on",tick:0}}const pa=(e,t)=>we(e.over,(t.col-(Kr-1)/2)*Mu+e.x,(lc-1-t.row)*jb-e.down,0),Bl=e=>e.saucers.reduce((t,n)=>t+(n.alive?1:0),0);function tw(e){if(e.state!=="on")return;e.tick++;const t=Bl(e);if(!t){e.state="cleared";return}const n=(16+8*e.wave)*(1+2.6*(1-t/(Kr*lc))**2);e.x+=e.way*n/oh;let i=0,r=1/0;for(const s of e.saucers)s.alive&&(i=Math.max(i,e.way*((s.col-(Kr-1)/2)*Mu+e.x)),r=Math.min(r,pa(e,s).alt));if(i>Kb+(Kr-1)/2*Mu&&(e.way=e.way>0?-1:1,e.down+=Zb),r<e.floor){e.state="landed";return}if(--e.next<=0){const s=Math.floor(Zd(e)*Kr),o=e.saucers.filter(a=>a.alive&&a.col===s).sort((a,l)=>l.row-a.row)[0];if(o){const a=pa(e,o);e.bombs.push({at:{...a,alt:a.alt-6},v:30,age:0})}e.next=Math.round((40+Zd(e)*60)/(1+.25*e.wave))}for(const s of e.bombs)s.v=Math.min(110,s.v+9.81/oh),s.at={...s.at,alt:s.at.alt-s.v/oh},s.age++}function pm(e,t,n=Jb){for(const i of e.saucers){if(!i.alive)continue;const r=an(pa(e,i),t);if(Math.hypot(r[0],r[1]*1.6,r[2])<n)return i.alive=!1,e.score+=10*(lc-i.row)*e.wave,i}return null}const ew=Se+"uniform mat4 viewMatrix, projectionMatrix; in vec3 position, normal, color; in vec4 at; out vec3 vN, vP, vC, vQ; void main() { vQ = position; vN = normal; vC = color; vP = position * at.w + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",nw=Se+Vn+`in vec3 vN, vP, vC, vQ; out vec4 o; void main() { vec3 n = normalize(vN), v = normalize(vP), b = reflect(v, n); b.y = abs(b.y) + 0.05;
  vec3 c = vC * light(n) * 0.7 + skyAt(normalize(b)) * 0.3; float a = atan(vQ.z, vQ.x) * 1.9099, r = length(vQ.xz);
  float lamp = smoothstep(0.16, 0.08, length(vec2(fract(a) - 0.5, (r - 11.0) * 0.35))) * step(vQ.y, 0.2); c += lamp * mix(vec3(0.1, 1.6, 0.5), vec3(1.8, 1.2, 0.1), step(0.5, fract(floor(a) * 0.5 + uTime * 1.5)));
  o = film(air(c, vP)); }`;function Jd(e,t){const n=new sf(e.map(([s,o])=>new ne(s,o)),t),i=n.getAttribute("position").count,r=new Float32Array(i*3);for(let s=0;s<i;s++){const o=e[s%e.length][2];r[s*3]=(o>>16&255)/255,r[s*3+1]=(o>>8&255)/255,r[s*3+2]=(o&255)/255}return n.setAttribute("color",new Ae(r,3)),n.deleteAttribute("uv"),n}class iw{group=new xn;hulls=this.many(Jd([[.01,-3.2,5922920],[6,-2.8,5922920],[12.5,-.7,9080984],[14,0,12896460],[12.5,.8,11580858],[6.5,2.5,11580858],[6,2.7,10217471],[4.6,5.2,8048880],[.01,6.4,8048880]],28),32);bombs=this.many(Jd([[.01,-2.4,16734768],[1.3,-1,16734768],[1.3,1,3159098],[.6,2,3159098],[1.6,3,3159098],[.01,3,3159098]],10),64);constructor(){this.group.visible=!1,this.group.add(this.hulls,this.bombs)}many(t,n){const i=new rf;i.index=t.index;for(const s of["position","normal","color"])i.setAttribute(s,t.getAttribute(s));i.setAttribute("at",new Dl(new Float32Array(n*4),4)),i.instanceCount=0;const r=new Re(i,new Gn({glslVersion:vn,vertexShader:ew,fragmentShader:nw,uniforms:{...yn}}));return r.frustumCulled=!1,r}update(t,n,i){if(this.group.visible=!!t&&(Bl(t)>0||t.bombs.length>0),!t)return;const r=(s,o)=>{const a=s.geometry.getAttribute("at"),l=Math.min(o.length,a.count);for(let c=0;c<l;c++){const h=n.see(o[c].at);a.setXYZW(c,h[0],h[1],h[2],o[c].s)}a.needsUpdate=!0,s.geometry.instanceCount=l};r(this.hulls,t.saucers.filter(s=>s.alive).map(s=>{const o=pa(t,s);return o.alt+=Math.sin(i*2+s.col*.9+s.row)*1.6,{at:o,s:1}})),r(this.bombs,t.bombs.map(s=>({at:s.at,s:1.3})))}}const mm={rings:[],ring:20,ceiling:null,deck:null,over:"sea",line:null},gm=e=>!e.rings.length&&e.ceiling===null&&e.deck===null&&e.line===null,Hl={race:5,trace:4},sw=2,xm=64;function rw(e,t){const n=e.length,i=[];let r=0;for(let s=1;s<=Math.min(t,xm);s++){const o=e[n-1]*s/t;for(;r<n-1&&e[r]<o;)r++;i.at(-1)!==r&&i.push(r)}return i}function ow(e){return!e||gm(e)?0:[Math.round(e.ring),e.rings.map((t,n)=>t-(e.rings[n-1]??0)),e.ceiling===null?null:Math.round(e.ceiling),e.deck===null?null:Math.round(e.deck),e.over==="ground"?1:0,e.line===null?null:Math.round(e.line)]}function aw(e,t){if(e===0||e===null||e===void 0)return null;const n=()=>{throw new Error("post: limits that are not")};if(!Array.isArray(e)||!t||!Array.isArray(e[1])||e[1].length>xm)return n();const i=(l,c,h)=>typeof l=="number"&&l>=c&&l<=h?l:n(),r=(l,c,h)=>l===null?null:i(l,c,h);let s=0;const o=e[1].map(l=>(s+=i(l,1,t.n),Number.isInteger(s)&&s<t.n?s:n())),a={ring:i(e[0],4,400),rings:o,ceiling:r(e[2],-500,4e4),deck:r(e[3],-500,4e4),over:e[4]===1?"ground":"sea",line:r(e[5],4,1e3)};return a.ceiling!==null&&a.deck!==null&&a.ceiling-a.deck<5?n():gm(a)?null:a}const Qd={race:60,trace:45},lw=250,cw=220,tp=5;class _u{constructor(t,n,i=null){this.flight=t,this.kind=n,this.limits=i??mm,this.tolerance=this.limits.line??(this.limits.rings.length?lw:Qd[n]);const r=t.n,s=pi(t,0).at;this.mx=Ye(s.lon),this.my=je(s.lat),this.k=br(s.lat),this.x=new Float64Array(r),this.y=new Float64Array(r),this.z=new Float64Array(r),this.along=new Float64Array(r);for(let o=0;o<r;o++)[this.x[o],this.y[o],this.z[o]]=this.here(pi(t,o).at),o&&(this.along[o]=this.along[o-1]+Math.hypot(this.x[o]-this.x[o-1],this.y[o]-this.y[o-1],this.z[o]-this.z[o-1]));this.length=this.along[r-1],this.par=Nl(t);for(const o of this.limits.rings){const a=Math.max(0,o-5),l=Math.min(r-1,o+5),c=[this.x[l]-this.x[a],this.y[l]-this.y[a],this.z[l]-this.z[a]],h=Math.hypot(...c)||1;this.rings.push({i:o,along:this.along[o],at:[this.x[o],this.y[o],this.z[o]],way:[c[0]/h,c[1]/h,c[2]/h]})}}x;y;z;along;length;par;mx;my;k;tolerance;rings=[];limits;here(t){return[Ui(Ye(t.lon)-this.mx)*this.k,t.alt,(je(t.lat)-this.my)*this.k]}placeAt(t){const n=this.along;let i=0,r=n.length-1;for(;i<r-1;){const o=i+r>>1;n[o]<=t?i=o:r=o}const s=Math.max(0,Math.min(1,(t-n[i])/(n[r]-n[i]||1)));return[this.x[i]+(this.x[r]-this.x[i])*s,this.y[i]+(this.y[r]-this.y[i])*s,this.z[i]+(this.z[r]-this.z[i])*s]}nearest(t,n,i){const[r,s,o]=this.here(t),a=this.along;let l=0,c=a.length-1;for(;l<c-1;){const u=l+c>>1;a[u]<=n?l=u:c=u}let h={along:n,off:1/0};for(let u=l;u<a.length-1&&a[u]<=i;u++){const f=this.x[u],d=this.y[u],g=this.z[u],x=this.x[u+1]-f,m=this.y[u+1]-d,p=this.z[u+1]-g,M=x*x+m*m+p*p,y=a[u+1]-a[u],v=y?Math.max(0,(n-a[u])/y):0,_=y?Math.min(1,(i-a[u])/y):0,b=Math.max(v,Math.min(_,M?((r-f)*x+(s-d)*m+(o-g)*p)/M:0)),E=Math.hypot(f+x*b-r,d+m*b-s,g+p*b-o);E<h.off&&(h={along:a[u]+y*b,off:E})}return h}begins(t,n){const[i,r,s]=this.here(t);if(Math.hypot(i-this.x[0],r-this.y[0],s-this.z[0])>Qd[this.kind])return!1;const o=Ve(n),a=Math.min(this.flight.n-1,5),l=[this.x[a]-this.x[0],this.y[a]-this.y[0],this.z[a]-this.z[0]],c=Math.hypot(...l)||1;return(o[0]*l[0]+o[1]*l[1]+o[2]*l[2])/c>.5}medal(t){return this.kind==="race"?t.seconds<this.par?"gold":t.seconds<this.par*1.1?"silver":t.seconds<this.par*1.3?"bronze":"done":t.off<6?"gold":t.off<12?"silver":t.off<22?"bronze":"done"}better(t,n){return this.kind==="race"?t.seconds<n.seconds:t.off<n.off}}class hw{constructor(t,n){this.course=t,this.hz=n}along=0;off=0;on=!0;ticks=0;done=null;lost=!1;next=0;passed=[];breach=null;left=0;why=null;over=0;was=null;sum=0;away=0;get share(){return this.along/this.course.length}get missed(){return this.passed.filter(t=>!t).length}thread(t){const n=this.course.rings[this.next],i=this.was;if(this.was=t,!n||!i)return;const r=a=>(a[0]-n.at[0])*n.way[0]+(a[1]-n.at[1])*n.way[1]+(a[2]-n.at[2])*n.way[2],s=r(i),o=r(t);if(s<0&&o>=0){const a=s/(s-o),l=Math.hypot(i[0]+(t[0]-i[0])*a-n.at[0],i[1]+(t[1]-i[1])*a-n.at[1],i[2]+(t[2]-i[2])*a-n.at[2]),c=this.course.limits.ring;if(l<=c){this.passed.push(!0),this.next++;return}if(l<c*3+60){this.passed.push(!1),this.next++;return}}this.along>n.along+60&&(this.passed.push(!1),this.next++)}level(t,n){const i=this.course.limits,r=i.over==="ground"?t.alt-n:t.alt;return i.over==="ground"&&!(n>-1/0)?null:i.ceiling!==null&&r>i.ceiling?"ceiling":i.deck!==null&&r<i.deck?"deck":null}step(t,n=0){if(this.done||this.lost)return!1;this.ticks++;const i=this.level(t,n);if(this.over=i?this.over+1:0,this.breach=i,this.left=sw-this.over/this.hz,this.left<=0)return this.lost=!0,this.why=i,!1;this.thread(this.course.here(t));const r=this.course,s=r.nearest(t,this.along,Math.min(r.length,this.along+cw+this.away/this.hz*(r.length/Math.max(1,r.par))));if(this.off=s.off,this.on=s.off<=r.tolerance,this.away=this.on?0:this.away+1,!this.on)return this.breach||(this.breach="line",this.left=tp-this.away/this.hz),this.lost=this.away>tp*this.hz,this.lost&&(this.why="line"),!1;if(this.sum+=s.off*(s.along-this.along),this.along=s.along,this.along<r.length-Math.min(8,r.length*.02))return!1;if(this.next<r.rings.length&&this.was){const l=r.rings[this.next],c=this.was;if((c[0]-l.at[0])*l.way[0]+(c[1]-l.at[1])*l.way[1]+(c[2]-l.at[2])*l.way[2]<0)return!1}for(;this.passed.length<r.rings.length;)this.passed.push(!1);const o=this.missed,a=r.kind==="race";return this.done={seconds:this.ticks/this.hz+(a?o*Hl.race:0),off:this.sum/Math.max(1,this.along)+(a?0:o*Hl.trace),...r.rings.length?{missed:o}:{}},!0}}const uw=Se+Bs+`uniform mat4 viewMatrix, projectionMatrix; uniform float uPixel;
in vec3 position; in vec4 at; in vec4 way; in vec4 dye; out vec3 vP, vN; out vec4 vDye; out float vA;
void main() {
  // round the hoop by one angle, round its tube by the other; never thinner than a few pixels, so that it is seen from far off
  vec3 f = way.xyz, r = normalize(cross(f, abs(f.y) > 0.99 ? vec3(1, 0, 0) : vec3(0, 1, 0))), u = cross(r, f);
  float d = length(at.xyz), tube = max(way.w, d * uPixel * 1.7), a = position.x, b = position.y;
  vec3 out_ = r * cos(a) + u * sin(a); vN = out_ * cos(b) + f * sin(b);
  vec3 p = bend(at.xyz + out_ * at.w + vN * tube); vP = p; vDye = dye; vA = a; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,fw=Se+Vn+`in vec3 vP, vN; in vec4 vDye; in float vA; out vec4 o;
void main() { vec3 n = normalize(vN), v = normalize(vP); float rim = pow(1.0 - abs(dot(n, v)), 2.0); vec3 c = vDye.rgb * (0.55 + 0.5 * max(dot(n, uSun), 0.0) + 0.9 * rim); o = film(air(c, vP)); o.a = vDye.a; }`,dw=Se+Bs+"uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position; in vec2 where; out vec3 vP; out vec2 vW; void main() { vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; vP = p; vW = where; gl_Position = projectionMatrix * viewMatrix * vec4(bend(p), 1.0); }",pw=Se+Vn+`uniform vec3 uDye; uniform float uNear, uOut, uReach; uniform vec3 uPlane; in vec3 vP; in vec2 vW; out vec4 o;
float line_(vec2 p, float w) { vec2 g = abs(fract(p - 0.5) - 0.5), f = fwidth(p); vec2 l = 1.0 - smoothstep(vec2(w), vec2(w) + f * 1.3, g); return max(l.x, l.y) * clamp(0.6 / max(f.x, f.y), 0.0, 1.0); }
void main() {
  float d = length(vP.xz - uPlane.xz), away = 1.0 - smoothstep(uReach * 0.45, uReach, d), close = 1.0 - smoothstep(0.0, 260.0, d);
  float a = 0.035 + 0.05 * uNear + (0.16 + 0.55 * uNear) * line_(vW / 40.0, 0.012) + 0.4 * uNear * close * line_(vW / 10.0, 0.02);
  // a ring of light where the plane is about to touch it
  float gap = abs(vP.y - uPlane.y); a += uNear * 0.6 * smoothstep(3.0, 0.0, abs(d - gap - 8.0));
  if (uOut > 0.5) a += 0.14 + 0.10 * sin(uTime * 14.0);
  o = film(air(uDye * 1.25, vP)); o.a = clamp(a * away, 0.0, 0.85);
}`,mw=[1,.72,.1],gw=[.85,.93,1],xw=[.2,.95,.45],bu=[1,.2,.14],vm=[.35,.85,1],ym=[1,.62,.1],nn=45,Br=40,ep=96;class np{mesh;anchor=null;from=null;wait=0;shown=0;constructor(){const t=new De,n=[];for(let i=0;i<nn-1;i++)for(let r=0;r<nn-1;r++){const s=i*nn+r;n.push(s,s+1,s+nn,s+1,s+nn+1,s+nn)}t.setAttribute("position",new Ae(new Float32Array(nn*nn*3),3)),t.setAttribute("where",new Ae(new Float32Array(nn*nn*2),2)),t.setIndex(n),this.mesh=new Re(t,new Gn({glslVersion:vn,vertexShader:dw,fragmentShader:pw,transparent:!0,depthWrite:!1,side:rn,uniforms:{...yn,uDye:{value:new et},uNear:{value:0},uOut:{value:0},uReach:{value:nn*Br/2},uPlane:{value:new et}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.visible=!1}update(t,n,i,r,s,o){if(this.shown+=((i===null?0:1)-this.shown)*(1-Math.exp(-o*4)),this.mesh.visible=this.shown>.02&&this.anchor!==null||i!==null,i!==null){this.wait-=o;const a=this.from?an(this.from,n):null;(!a||Math.hypot(a[0],a[2])>Br*4||r&&this.wait<0)&&this.lay(n,i,r);const l=r?r(n.lon,n.lat)+i:i,c=Math.abs(n.alt-l),h=this.mesh.material.uniforms;h.uNear.value+=(Math.max(0,1-c/90)-h.uNear.value)*(1-Math.exp(-o*6)),h.uOut.value=s?1:0,h.uDye.value.set(...s?bu:c<20?ym:vm),h.uPlane.value.set(...t.see(n)),h.uReach.value=(nn-9)*Br/2}this.anchor&&t.place(this.mesh,this.anchor),i===null&&this.shown<.02&&(this.from=null)}lay(t,n,i){const r=Br/111319.49,s=r/Math.max(.05,Math.cos(Math.round(t.lat)*Math.PI/180)),o=Math.round(t.lon/s),a=Math.round(t.lat/r),l={lon:o*s,lat:a*r,alt:0},c=this.mesh.geometry,h=c.getAttribute("position"),u=c.getAttribute("where"),f=(nn-1)/2,d=an(l,{...l,lon:l.lon+s}),g=an(l,{...l,lat:l.lat+r});let x=n+(i?Math.max(0,t.alt-n):0);for(let m=0;m<nn;m++)for(let p=0;p<nn;p++){const M=m*nn+p,y=p-f,v=m-f,_=i?i(l.lon+y*s,l.lat+v*r):0;_>-1/0&&(x=_+n),h.setXYZ(M,y*d[0],x,v*g[2]),u.setXY(M,(o+y)%4e3*Br,(a+v)%4e3*Br)}h.needsUpdate=u.needsUpdate=!0,this.anchor=Fl(l),this.from={...t},this.wait=1.2}}class vw{group=new xn;rings;ceiling=new np;deck=new np;of=null;places=[];went=[];hoops=0;constructor(){const t=new rf,n=72,i=8,r=[],s=[];for(let o=0;o<=n;o++)for(let a=0;a<=i;a++)r.push(o/n*Math.PI*2,a/i*Math.PI*2,0);for(let o=0;o<n;o++)for(let a=0;a<i;a++){const l=o*(i+1)+a;s.push(l,l+i+1,l+1,l+1,l+i+1,l+i+2)}t.setAttribute("position",new ce(r,3)),t.setIndex(s);for(const o of["at","way","dye"])t.setAttribute(o,new Dl(new Float32Array(ep*4),4));t.instanceCount=0,this.rings=new Re(t,new Gn({glslVersion:vn,vertexShader:uw,fragmentShader:fw,transparent:!0,depthWrite:!1,side:rn,uniforms:{...yn,uPixel:{value:.001}}})),this.rings.frustumCulled=!1,this.rings.renderOrder=6,this.group.add(this.ceiling.mesh,this.deck.mesh,this.rings)}update(t,n,i,r,s,o,a,l){n!==this.of&&(this.of=n,this.went=[],this.places=n?n.rings.map(p=>pi(n.flight,p.i).at):[]);const c=n?.limits,h=c?.over==="ground"?s:null;this.ceiling.update(t,r,c?.ceiling??null,h,i?.breach==="ceiling",a),this.deck.update(t,r,c?.deck??null,h,i?.breach==="deck",a);const u=this.rings.geometry,f=u.getAttribute("at"),d=u.getAttribute("way"),g=u.getAttribute("dye");let x=0;const m=(p,M,y,v,_,b)=>{x>=ep||b<.01||(f.setXYZW(x,p[0],p[1],p[2],M),d.setXYZW(x,y[0],y[1],y[2],v),g.setXYZW(x,_[0],_[1],_[2],b),x++)};if(n&&c){n.rings.forEach((y,v)=>{const _=t.see(this.places[v]),b=i?i.passed[v]:void 0,E=!i||v===i.next,T=c.ring,S=T*.05;if(b===void 0){const w=v-(i?.next??0);m(_,T,y.way,E&&i?S*(1.45+.35*Math.sin(o*6)):S,E&&i?mw:gw,E?1:Math.max(.3,.85-w*.12))}else{const w=Math.min(1,(this.went[v]=(this.went[v]??0)+a)/.8);w<1&&m(_,b?T*(1+w*.6):T*(1-w*.5),y.way,S*(1.6-w),b?xw:bu,1-w)}});const p=i?i.off/n.tolerance:0,M=c.line!==null?.35+.6*Math.min(1,p):c.rings.length?0:Math.max(0,Math.min(1,(p-.55)*2.5));if(this.hoops+=(M-this.hoops)*(1-Math.exp(-a*5)),this.hoops>.02){const y=Math.max(45,n.tolerance*1.5),v=Math.ceil((i?.along??0)/y)*y,_=t.see(pi(n.flight,0).at),b=p>1?bu:p>.7?ym:vm;for(let E=v;E<v+y*14&&E<n.length;E+=y){const T=n.placeAt(E),S=n.placeAt(Math.min(n.length,E+4)),w=n.placeAt(0),A=[S[0]-T[0],S[1]-T[1],S[2]-T[2]],C=Math.hypot(...A)||1,R=(E-(i?.along??0))/(y*14);m([_[0]+T[0]-w[0],_[1]+T[1]-w[1],_[2]+T[2]-w[2]],n.tolerance,A.map(I=>I/C),.25,b,this.hoops*(1-R)*Math.min(1,(E-(i?.along??0))/20+.1))}}}f.needsUpdate=d.needsUpdate=g.needsUpdate=!0,u.instanceCount=x,this.rings.visible=x>0,this.rings.material.uniforms.uPixel.value=l}}const yw=60;class Mw{constructor(t){this.root=t,t.innerHTML='<div id="scope" title="where the ribbon is from you"><i class="x"></i><i class="y"></i><b id="dot"></b></div><div id="tape"><b class="c"></b><b class="d"></b><i></i></div><div id="pips"></div><div id="warn"></div><div id="point"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M12 2l8 18-8-4-8 4z" fill="#ffc42e" stroke="#0d1b33" stroke-width="1.2"/></svg><span></span></div><div id="edge"></div>',this.q=n=>t.querySelector(n)}q;pips="";flash=0;v=new _e;ring(t){this.flash=t?.45:-.45}update(t,n,i,r,s,o,a){if(this.root.hidden=!t,!t){document.body.classList.remove("warned");return}const{a:l}=t,c=l.course,h=c.limits,u=(B,D,G)=>B.classList.toggle(D,G),f=c.here(n.at),d=c.nearest(n.at,l.along,Math.min(c.length,l.along+60)),g=c.placeAt(d.along),x=Os(n.q),m=Aa(n.q),p=[g[0]-f[0],g[1]-f[1],g[2]-f[2]],M=(p[0]*x[0]+p[1]*x[1]+p[2]*x[2])/c.tolerance,y=(p[0]*m[0]+p[1]*m[1]+p[2]*m[2])/c.tolerance,v=Math.max(1,Math.hypot(M,y)),_=this.q("#dot"),b=this.q("#scope");_.style.transform=`translate(${M/v*31}px,${-y/v*31}px)`,u(b,"near",l.off>c.tolerance*.7),u(b,"out",l.off>c.tolerance);const E=h.over==="ground"&&i>-1/0?n.at.alt-i:n.at.alt,T=this.q("#tape");if(T.hidden=h.ceiling===null&&h.deck===null,!T.hidden){const B=this.q("#tape .c"),D=this.q("#tape .d"),G=X=>`${50-Math.max(-1,Math.min(1,X/yw))*50}%`;B.hidden=h.ceiling===null,D.hidden=h.deck===null,h.ceiling!==null&&(B.style.height=G(h.ceiling-E),u(B,"near",h.ceiling-E<20)),h.deck!==null&&(D.style.height=G(E-h.deck),u(D,"near",E-h.deck<20))}const S=c.rings.map((B,D)=>l.passed[D]===void 0?D===l.next?"n":"":l.passed[D]?"y":"x").join(",");S!==this.pips&&(this.pips=S,this.q("#pips").innerHTML=c.rings.map((B,D)=>`<i class="${S.split(",")[D]}"></i>`).join(""));const w=this.q("#point"),A=c.rings[l.next];let C=!1;if(A){const B=s.see(pi(c.flight,A.i).at),D=this.v.set(B[0],B[1],B[2],1).applyMatrix4(r),G=D.w<=0;let X=D.x/Math.abs(D.w),W=D.y/Math.abs(D.w);if(G||Math.abs(X)>.92||Math.abs(W)>.88){C=!0,G&&Math.abs(X)<.3&&Math.abs(W)<.3&&(W=-1);const Z=Math.max(Math.abs(X)/.84,W>0?W/.22:-W/.34,.001);X/=Z,W/=Z,w.style.transform=`translate(${(X+1)/2*innerWidth}px,${(1-W)/2*innerHeight}px)`,this.q("#point svg").style.transform=`rotate(${Math.atan2(X*innerWidth,W*innerHeight)*180/Math.PI}deg)`,this.q("#point span").textContent=`${Math.round(Math.hypot(...B)/10)*10} m`}}w.hidden=!C;const R=this.q("#warn"),I=Math.max(0,l.left).toFixed(1),N=h.ceiling===null?1/0:h.ceiling-E,F=h.deck===null?1/0:E-h.deck,H=l.breach==="ceiling"?`TOO HIGH · ${I}`:l.breach==="deck"?`TOO LOW · ${I}`:l.breach==="line"?`OFF THE LINE · ${I}`:N<20?`CEILING ${Math.max(0,Math.round(N))} m`:F<20?`DECK ${Math.max(0,Math.round(F))} m`:"";R.textContent!==H&&(R.textContent=H),document.body.classList.toggle("warned",!!H),u(R,"out",!!l.breach),this.flash-=Math.sign(this.flash)*Math.min(Math.abs(this.flash),a);const U=this.q("#edge");u(U,"good",this.flash>0),U.style.opacity=String(l.breach?.65+.35*Math.sin(o*12):Math.min(1,Math.abs(this.flash)*2.5))}}var $e=Uint8Array,On=Uint16Array,df=Int32Array,cc=new $e([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),hc=new $e([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),wu=new $e([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Mm=function(e,t){for(var n=new On(31),i=0;i<31;++i)n[i]=t+=1<<e[i-1];for(var r=new df(n[30]),i=1;i<30;++i)for(var s=n[i];s<n[i+1];++s)r[s]=s-n[i]<<5|i;return{b:n,r}},_m=Mm(cc,2),bm=_m.b,Su=_m.r;bm[28]=258,Su[258]=28;var wm=Mm(hc,0),_w=wm.b,ip=wm.r,Eu=new On(32768);for(var be=0;be<32768;++be){var gs=(be&43690)>>1|(be&21845)<<1;gs=(gs&52428)>>2|(gs&13107)<<2,gs=(gs&61680)>>4|(gs&3855)<<4,Eu[be]=((gs&65280)>>8|(gs&255)<<8)>>1}var Ii=(function(e,t,n){for(var i=e.length,r=0,s=new On(t);r<i;++r)e[r]&&++s[e[r]-1];var o=new On(t);for(r=1;r<t;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(n){a=new On(1<<t);var l=15-t;for(r=0;r<i;++r)if(e[r])for(var c=r<<4|e[r],h=t-e[r],u=o[e[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[Eu[u]>>l]=c}else for(a=new On(i),r=0;r<i;++r)e[r]&&(a[r]=Eu[o[e[r]-1]++]>>15-e[r]);return a}),Us=new $e(288);for(var be=0;be<144;++be)Us[be]=8;for(var be=144;be<256;++be)Us[be]=9;for(var be=256;be<280;++be)Us[be]=7;for(var be=280;be<288;++be)Us[be]=8;var ma=new $e(32);for(var be=0;be<32;++be)ma[be]=5;var bw=Ii(Us,9,0),ww=Ii(Us,9,1),Sw=Ii(ma,5,0),Ew=Ii(ma,5,1),ah=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},ci=function(e,t,n){var i=t/8|0;return(e[i]|e[i+1]<<8)>>(t&7)&n},lh=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},pf=function(e){return(e+7)/8|0},Sm=function(e,t,n){return(n==null||n>e.length)&&(n=e.length),new $e(e.subarray(t,n))},Tw=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Nn=function(e,t,n){var i=new Error(t||Tw[e]);if(i.code=e,Error.captureStackTrace&&Error.captureStackTrace(i,Nn),!n)throw i;return i},mf=function(e,t,n,i){var r=e.length,s=i?i.length:0,o=r*8,a=!n,l=t.i,c=a||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,g=t.d,x=t.m,m=t.n;if(!r||h&&!d)return a?new $e(0):n.subarray(0,t.b||0);a&&(n=new $e(r*3));var p=function(rt){var pt=n.length;if(rt>pt){var O=new $e(Math.max(pt*2,rt));O.set(n),n=O}};do{if(!d){h=ci(e,u,1);var M=ci(e,u+1,3);if(u+=3,M)if(M==1)d=ww,g=Ew,x=9,m=5;else if(M==2){var b=ci(e,u,31)+257,E=ci(e,u+10,15)+4,T=b+ci(e,u+5,31)+1;u+=14;for(var S=new $e(T),w=new $e(19),A=0;A<E;++A)w[wu[A]]=ci(e,u+A*3,7);u+=E*3;for(var C=ah(w),R=(1<<C)-1,I=Ii(w,C,1),A=0;A<T;){var N=I[ci(e,u,R)];u+=N&15;var y=N>>4;if(y<16)S[A++]=y;else{var F=0,H=0;for(y==16?(H=3+ci(e,u,3),u+=2,F=S[A-1]):y==17?(H=3+ci(e,u,7),u+=3):y==18&&(H=11+ci(e,u,127),u+=7);H--;)S[A++]=F}}var U=S.subarray(0,b),B=S.subarray(b);x=ah(U),m=ah(B),d=Ii(U,x,1),g=Ii(B,m,1)}else Nn(1);else{var y=pf(u)+4,v=e[y-4]|e[y-3]<<8,_=y+v;if(_>r){l&&Nn(0);break}c&&p(f+v),n.set(e.subarray(y,Math.min(_,y+n.length-f)),f),t.b=f+=v,t.p=u=_*8,t.f=h;continue}if(u>o){l&&Nn(0);break}}c&&p(f+131072);for(var D=(1<<x)-1,G=(1<<m)-1,X=u;;X=u){var F=d[lh(e,u)&D],W=F>>4;if(u+=F&15,u>o){l&&Nn(0);break}if(F||Nn(2),W<256)n[f++]=W;else if(W==256){X=u,d=null;break}else{var Z=W-254;if(W>264){var A=W-257,nt=cc[A];Z=ci(e,u,(1<<nt)-1)+bm[A],u+=nt}var V=g[lh(e,u)&G],$=V>>4;V||Nn(3),u+=V&15;var B=_w[$];if($>3){var nt=hc[$];B+=lh(e,u)&(1<<nt)-1,u+=nt}if(u>o){l&&Nn(0);break}c&&p(f+131072);var Q=f+Z;if(f<B){var tt=s-B,Y=Math.min(B,Q);for(tt+f<0&&Nn(3);f<Y;++f)n[f]=i[tt+f]}for(;f<Q;++f)n[f]=n[f-B]}}t.l=d,t.p=X,t.b=f,t.f=h,d&&(h=1,t.m=x,t.d=g,t.n=m)}while(!h&&(c||f<n.length));return f!=n.length&&a?Sm(n,0,f):n.subarray(0,f)},ji=function(e,t,n){n<<=t&7;var i=t/8|0;e[i]|=n,e[i+1]|=n>>8},Oo=function(e,t,n){n<<=t&7;var i=t/8|0;e[i]|=n,e[i+1]|=n>>8,e[i+2]|=n>>16},ch=function(e,t){for(var n=[],i=0;i<e.length;++i)e[i]&&n.push({s:i,f:e[i]});var r=n.length,s=n.slice();if(r<=1){var o=r&&n[0].s,a=new $e(o+1);return a[o]=1,{t:a,l:1}}n.sort(function(b,E){return b.f-E.f}),n.push({s:-1,f:25001});var l=n[0],c=n[1],h=0,u=1,f=2;for(n[0]={s:-1,f:l.f+c.f,l,r:c};u!=r-1;)l=n[n[h].f<n[f].f?h++:f++],c=n[h!=u&&n[h].f<n[f].f?h++:f++],n[u++]={s:-1,f:l.f+c.f,l,r:c};for(var d=s[0].s,i=1;i<r;++i)s[i].s>d&&(d=s[i].s);var g=new On(d+1),x=Tu(n[u-1],g,0);if(x>t){var i=0,m=0,p=x-t,M=1<<p;for(s.sort(function(E,T){return g[T.s]-g[E.s]||E.f-T.f});i<r;++i){var y=s[i].s;if(g[y]>t)m+=M-(1<<x-g[y]),g[y]=t;else break}for(m>>=p;m>0;){var v=s[i].s;g[v]<t?m-=1<<t-g[v]++-1:++i}for(;i>=0&&m;--i){var _=s[i].s;g[_]==t&&(--g[_],++m)}x=t}return{t:new $e(g),l:x}},Tu=function(e,t,n){return e.s==-1?Math.max(Tu(e.l,t,n+1),Tu(e.r,t,n+1)):t[e.s]=n},sp=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new On(++t),i=0,r=e[0],s=1,o=function(l){n[i++]=l},a=1;a<=t;++a)if(e[a]==r&&a!=t)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=e[a]}return{c:n.subarray(0,i),n:t}},Bo=function(e,t){for(var n=0,i=0;i<t.length;++i)n+=e[i]*t[i];return n},Em=function(e,t,n){var i=n.length,r=pf(t+2);e[r]=i,e[r+1]=i>>8,e[r+2]=e[r]^255,e[r+3]=e[r+1]^255;for(var s=0;s<i;++s)e[r+s+4]=n[s];return(r+4+i)*8},rp=function(e,t,n,i,r,s,o,a,l,c,h){ji(t,h++,n),++r[256];for(var u=ch(r,15),f=u.t,d=u.l,g=ch(s,15),x=g.t,m=g.l,p=sp(f),M=p.c,y=p.n,v=sp(x),_=v.c,b=v.n,E=new On(19),T=0;T<M.length;++T)++E[M[T]&31];for(var T=0;T<_.length;++T)++E[_[T]&31];for(var S=ch(E,7),w=S.t,A=S.l,C=19;C>4&&!w[wu[C-1]];--C);var R=c+5<<3,I=Bo(r,Us)+Bo(s,ma)+o,N=Bo(r,f)+Bo(s,x)+o+14+3*C+Bo(E,w)+2*E[16]+3*E[17]+7*E[18];if(l>=0&&R<=I&&R<=N)return Em(t,h,e.subarray(l,l+c));var F,H,U,B;if(ji(t,h,1+(N<I)),h+=2,N<I){F=Ii(f,d,0),H=f,U=Ii(x,m,0),B=x;var D=Ii(w,A,0);ji(t,h,y-257),ji(t,h+5,b-1),ji(t,h+10,C-4),h+=14;for(var T=0;T<C;++T)ji(t,h+3*T,w[wu[T]]);h+=3*C;for(var G=[M,_],X=0;X<2;++X)for(var W=G[X],T=0;T<W.length;++T){var Z=W[T]&31;ji(t,h,D[Z]),h+=w[Z],Z>15&&(ji(t,h,W[T]>>5&127),h+=W[T]>>12)}}else F=bw,H=Us,U=Sw,B=ma;for(var T=0;T<a;++T){var nt=i[T];if(nt>255){var Z=nt>>18&31;Oo(t,h,F[Z+257]),h+=H[Z+257],Z>7&&(ji(t,h,nt>>23&31),h+=cc[Z]);var V=nt&31;Oo(t,h,U[V]),h+=B[V],V>3&&(Oo(t,h,nt>>5&8191),h+=hc[V])}else Oo(t,h,F[nt]),h+=H[nt]}return Oo(t,h,F[256]),h+H[256]},Aw=new df([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Rw=new $e(0),Cw=function(e,t,n,i,r,s){var o=s.z==null?e.length:s.z,a=new $e(i+o+5*(1+Math.ceil(o/7e3))+r),l=a.subarray(i,a.length-r),c=s.l,h=(s.r||0)&7,u=s.w||0;if(t){h&&(l[0]=s.r>>3);for(var f=Aw[t-1],d=f>>13,g=f&8191,x=(1<<n)-1,m=s.p||new On(32768),p=s.h||new On(x+1),M=Math.ceil(n/3),y=2*M,v=function(_t){return(e[_t]^e[_t+1]<<M^e[_t+2]<<y)&x},_=new df(25e3),b=new On(288),E=new On(32),T=0,S=0,w=s.i||0,A=0,C=u;w+2<o;++w){var R=v(w),I=w&32767,N=p[R];if(m[I]=N,p[R]=I,u<=w){var F=o-w;if((T>7e3||A>24576)&&(F>423||!c)){h=rp(e,l,0,_,b,E,S,A,C,w-C,h),A=T=S=0,C=w;for(var H=0;H<286;++H)b[H]=0;for(var H=0;H<30;++H)E[H]=0}var U=2,B=0,D=g,G=I-N&32767;if(F>2&&R==v(w-G))for(var X=Math.min(d,F)-1,W=Math.min(32767,w),Z=Math.min(258,F);G<=W&&--D&&I!=N;){if(e[w+U]==e[w+U-G]){for(var nt=0;nt<Z&&e[w+nt]==e[w+nt-G];++nt);if(nt>U){if(U=nt,B=G,nt>X)break;for(var V=Math.min(G,nt-2),$=0,H=0;H<V;++H){var Q=w-G+H&32767,tt=m[Q],Y=Q-tt&32767;Y>$&&($=Y,N=Q)}}}I=N,N=m[I],G+=I-N&32767}if(B){_[A++]=268435456|Su[U]<<18|ip[B];var rt=Su[U]&31,pt=ip[B]&31;S+=cc[rt]+hc[pt],++b[257+rt],++E[pt],u=w+U,++T}else _[A++]=e[w],++b[e[w]]}}for(w=Math.max(w,u);w<o;++w)_[A++]=e[w],++b[e[w]];h=rp(e,l,c,_,b,E,S,A,C,w-C,h),c||(s.r=h&7|l[h/8|0]<<3,h-=7,s.h=p,s.p=m,s.i=w)}else{for(var O=Math.max(o,u+c),w=u;w<O;w+=65535){var gt=w+65535;gt>=o&&(l[h/8|0]=c,gt=o),h=Em(l,h+1,e.subarray(w,gt))}s.i=o}return Sm(a,0,i+pf(h)+r)},Pw=function(e,t,n,i,r){if(!r&&(r={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new $e(s.length+e.length);o.set(s),o.set(e,s.length),e=o,r.w=s.length}return Cw(e,t.level==null?6:t.level,t.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,i,r)},Iw=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&Nn(6,"invalid gzip data");var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!e[n++]);return n+(t&2)},Lw=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0},Dw=function(e,t){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&Nn(6,"invalid zlib data"),(e[1]>>5&1)==1&&Nn(6,"invalid zlib data: "+(e[1]&32?"need":"unexpected")+" dictionary"),(e[1]>>3&4)+2};function Tm(e,t){return Pw(e,t||{},0,0)}function gf(e,t){return mf(e,{i:2},t&&t.out,t&&t.dictionary)}function Uw(e,t){var n=Iw(e),i=e.length-n-8,r=Lw(e);return(i<0||r>i*1032)&&Nn(6,"invalid gzip data"),mf(e.subarray(n,-8),{i:2},new $e(r),t)}function zw(e,t){return mf(e.subarray(Dw(e),-4),{i:2},t,t)}function Nw(e,t){return e[0]==31&&e[1]==139&&e[2]==8?Uw(e,t):(e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31?gf(e,t):zw(e,t)}var Fw=typeof TextDecoder<"u"&&new TextDecoder,Ow=0;try{Fw.decode(Rw,{stream:!0}),Ow=1}catch{}const mi={name:60,by:24,message:280},Au=2,Am=["race","trace","note"],Bw=1<<20,Ts=(e,t)=>[...String(e??"").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g," ").trim()].slice(0,t).join("");function xf(e){const t=new TextEncoder().encode(JSON.stringify([Am.indexOf(e.kind),Ts(e.name,mi.name),Ts(e.by,mi.by),Ts(e.message,mi.message),e.dye,e.day,Ts(e.plane??"stunt",16),e.real?1:0,e.flight?ow(e.limits):0,...e.flight?[]:[e.at.lon,e.at.lat,e.at.alt]])),n=e.flight?Ub(e.flight):new Uint8Array(0),i=new Uint8Array(3+t.length+n.length);return i[0]=Au,i[1]=t.length&255,i[2]=t.length>>8,i.set(t,3),i.set(n,3+t.length),Tm(i,{level:9})}function Hw(e){const t=gf(e,{out:new Uint8Array(Bw)}),n=t[0];if(n!==1&&n!==Au)throw new Error(`post: version ${n}, this game reads ${Au}`);const i=t[1]|t[2]<<8,r=JSON.parse(new TextDecoder().decode(t.subarray(3,3+i))),s=Am[r[0]],o=n===1?6:9;if(!Array.isArray(r)||!s)throw new Error("post: not one");const a=s==="note"?null:zb(t.slice(3+i)),l=(h,u,f)=>{if(typeof h!="number"||!(h>=u&&h<=f))throw new Error("post: a number out of range");return h},c=a?pi(a,0).at:{lon:l(r[o],-180,180),lat:l(r[o+1],-85,85),alt:l(r[o+2],-1e3,1e5)};return{id:kw(e),kind:s,name:Ts(r[1],mi.name),by:Ts(r[2],mi.by),message:Ts(r[3],mi.message),dye:l(r[4],0,255),day:l(r[5],0,1e6),at:c,flight:a,plane:n===1?"stunt":Ts(r[6],16)||"stunt",real:n!==1&&r[7]===1,limits:n===1?null:aw(r[8],a)}}function kw(e){let t=0xcbf29ce484222325n;for(const n of e)t=(t^BigInt(n))*0x100000001b3n&0xffffffffffffffffn;return t.toString(36).padStart(13,"0")}const Rm="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function Gw(e){let t="";for(let n=0;n<e.length;n+=3){const i=e[n]<<16|(e[n+1]??0)<<8|(e[n+2]??0),r=Math.min(3,e.length-n);for(let s=0;s<=r;s++)t+=Rm[i>>18-6*s&63]}return t}function Vw(e){const t=new Uint8Array(Math.floor(e.length*3/4));let n=0,i=0,r=0;for(const s of e){const o=Rm.indexOf(s);if(o<0)throw new Error("link: a letter that is not ours");n=(n<<6|o)&16777215,i+=6,i>=8&&(i-=8,t[r++]=n>>i&255)}return t}class Ww{constructor(t,n,i,r,s={win:window,doc:document}){this.pad=t,this.knob=n,this.button=i,this.onOdd=r,this.win=s.win,this.doc=s.doc,this.radius=t.clientWidth/2||60,t.addEventListener("pointerdown",this.onDown),t.addEventListener("pointermove",this.onMove),t.addEventListener("pointerup",this.onUp),t.addEventListener("pointercancel",this.onUp),t.addEventListener("lostpointercapture",this.onLost),this.win.addEventListener("pointerup",this.onUpAnywhere,!0),this.win.addEventListener("pointercancel",this.onUpAnywhere,!0);for(const o of["touchstart","touchend","touchcancel"])this.doc.addEventListener(o,this.onTouches,{capture:!0,passive:!0});this.doc.addEventListener("visibilitychange",this.onHidden),this.win.addEventListener("blur",this.onBlur),this.win.addEventListener("pagehide",this.onBlur),i.addEventListener("pointerdown",this.onStompDown),i.addEventListener("pointerup",this.onStompUp),i.addEventListener("pointercancel",this.onStompUp)}x=0;y=0;stomp=!1;pointer=null;finger=!1;radius;onDown=t=>{this.pointer!==null&&this.pointer!==t.pointerId&&this.release("a new touch took the stick"),this.pointer=t.pointerId,this.finger=t.pointerType==="touch";try{this.pad.setPointerCapture(t.pointerId)}catch{}this.move(t)};onMove=t=>{t.pointerId===this.pointer&&this.move(t)};onUp=t=>{t.pointerId===this.pointer&&this.release(t.type==="pointerup"?null:t.type)};onUpAnywhere=t=>{t.pointerId===this.pointer&&t.target!==this.pad&&this.release(`${t.type} off the pad`)};onLost=t=>{t.pointerId===this.pointer&&this.release("lostpointercapture")};onTouches=t=>{if(!(this.pointer===null||!this.finger)){for(let n=0;n<t.touches.length;n++){const i=t.touches[n].target;if(i===this.pad||this.pad.contains(i))return}this.release(`no touch on the pad at ${t.type}`)}};onHidden=()=>{this.doc.visibilityState==="hidden"&&this.letGo("page hidden")};onBlur=()=>this.letGo("window blurred");onStompDown=t=>{t.preventDefault(),this.stomp=!0};onStompUp=()=>{this.stomp=!1};win;doc;release(t){if(this.pointer===null)return;const n=this.pointer;this.pointer=null,this.x=this.y=0,this.knob.style.transform="";try{this.pad.hasPointerCapture(n)&&this.pad.releasePointerCapture(n)}catch{}t&&this.onOdd?.(t)}letGo(t){this.stomp=!1,this.release(t)}move(t){const n=this.pad.getBoundingClientRect();let i=(t.clientX-(n.left+n.width/2))/this.radius,r=(t.clientY-(n.top+n.height/2))/this.radius;const s=Math.hypot(i,r);s>1&&(i/=s,r/=s),this.x=i,this.y=-r,this.knob.style.transform=`translate(${i*this.radius*.6}px, ${r*this.radius*.6}px)`}sample(){return{x:this.x,y:this.y,target:null,confidence:this.pointer===null?0:1,stomp:this.stomp}}dispose(){this.pad.removeEventListener("pointerdown",this.onDown),this.pad.removeEventListener("pointermove",this.onMove),this.pad.removeEventListener("pointerup",this.onUp),this.pad.removeEventListener("pointercancel",this.onUp),this.pad.removeEventListener("lostpointercapture",this.onLost),this.win.removeEventListener("pointerup",this.onUpAnywhere,!0),this.win.removeEventListener("pointercancel",this.onUpAnywhere,!0);for(const t of["touchstart","touchend","touchcancel"])this.doc.removeEventListener(t,this.onTouches,{capture:!0});this.doc.removeEventListener("visibilitychange",this.onHidden),this.win.removeEventListener("blur",this.onBlur),this.win.removeEventListener("pagehide",this.onBlur),this.button.removeEventListener("pointerdown",this.onStompDown),this.button.removeEventListener("pointerup",this.onStompUp),this.button.removeEventListener("pointercancel",this.onStompUp)}}class qw{keys=new Set;held=new Set;stick;throttle=.6;real=!1;lever=.5;feet=0;foot=0;pull=!0;fire=!1;onKey=()=>{};x=0;y=0;constructor(t){const n=s=>t.querySelector(s);this.stick=new Ww(n("#stick"),n("#knob"),document.createElement("button")),this.slides(n("#rudder"),n("#lever"));const i=s=>/^(INPUT|TEXTAREA|SELECT)$/.test(s.target?.tagName??"");window.addEventListener("keydown",s=>{i(s)||s.metaKey||s.ctrlKey||s.altKey||(/^(Arrow|Space)/.test(s.code)&&s.preventDefault(),s.repeat||this.onKey(s.code),this.keys.add(s.code))}),window.addEventListener("keyup",s=>this.keys.delete(s.code));const r=()=>{this.keys.clear(),this.held.clear(),this.foot=0};window.addEventListener("blur",r),document.addEventListener("visibilitychange",()=>{document.hidden&&r()});for(const s of t.querySelectorAll("[data-hold]")){const o=s.dataset.hold;s.addEventListener("pointerdown",a=>{a.preventDefault(),this.held.add(o),s.classList.add("on");try{s.setPointerCapture(a.pointerId)}catch{}});for(const a of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(a,()=>{this.held.delete(o),s.classList.remove("on")});s.addEventListener("contextmenu",a=>a.preventDefault())}}slides(t,n){const i=(r,s,o)=>{let a=null;r.addEventListener("pointerdown",c=>{c.preventDefault(),a=c.pointerId,r.classList.add("on");try{r.setPointerCapture(a)}catch{}s(c,r.getBoundingClientRect())}),r.addEventListener("pointermove",c=>{c.pointerId===a&&s(c,r.getBoundingClientRect())});const l=()=>{a!==null&&(a=null,r.classList.remove("on"),o())};for(const c of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(c,h=>{h.pointerId===a&&l()});for(const c of["touchend","touchcancel"])window.addEventListener(c,h=>{[...h.touches].some(u=>r.contains(u.target))||l()});window.addEventListener("blur",l),r.addEventListener("contextmenu",c=>c.preventDefault())};i(t,(r,s)=>{const o=Math.max(-1,Math.min(1,((r.clientX-s.left)/s.width-.5)*2.5));this.foot=Math.sign(o)*Math.abs(o)**1.3},()=>{this.foot=0}),i(n,(r,s)=>{this.lever=Math.max(0,Math.min(1,1-(r.clientY-s.top-16)/(s.height-32)))},()=>{}),this.show=()=>{t.style.setProperty("--v",this.feet.toFixed(3)),n.style.setProperty("--v",this.lever.toFixed(3))}}show=()=>{};read(t){const n=(...g)=>g.some(x=>this.keys.has(x)),i=this.stick.sample(),r={..._b};let s=(n("ArrowRight","KeyD")?1:0)-(n("ArrowLeft","KeyA")?1:0),o=(n("ArrowUp","KeyW")?1:0)-(n("ArrowDown","KeyS")?1:0),a=(n("KeyE")?1:0)-(n("KeyQ")?1:0),l=(n("KeyC","Period")?1:0)-(n("KeyZ","Comma")?1:0),c=n("ShiftLeft","ShiftRight")||this.held.has("boost"),h=n("KeyX")||this.held.has("brake"),u=n("Space","KeyF")||this.held.has("fire");n("Equal","NumpadAdd")&&(this.throttle=Math.min(1,this.throttle+t*.5)),n("Minus","NumpadSubtract")&&(this.throttle=Math.max(0,this.throttle-t*.5));const f=1-Math.exp(-t*7);if(this.x+=(s*.9-this.x)*f,this.y+=(o-this.y)*f,s=this.x,o=this.y,i.confidence){const g=x=>Math.sign(x)*Math.abs(x)**1.5;s=g(i.x),o=g(i.y)}const d=[...navigator.getGamepads?.()??[]].find(g=>g?.connected);if(d){const g=(p=0)=>Math.abs(p)<.12?0:p,x=g(d.axes[0]),m=g(d.axes[1]);(x||m)&&(s=x*.92,o=-m),l||=g(d.axes[2]),this.real&&(this.lever=Math.max(0,Math.min(1,this.lever+((d.buttons[7]?.value??0)-(d.buttons[6]?.value??0))*t*.7))),a||=(d.buttons[5]?.pressed?1:0)-(d.buttons[4]?.pressed?1:0),c||=(d.buttons[7]?.value??0)>.3,h||=(d.buttons[6]?.value??0)>.3,u||=!!d.buttons[0]?.pressed}if(r.roll=a||Math.max(-1,Math.min(1,s)),r.pitch=this.pull?-o:o,r.yaw=l,r.throttle=this.throttle,r.boost=c,r.brake=h,this.fire=u,this.real){this.lever=Math.max(0,Math.min(1,this.lever+((n("ShiftLeft","ShiftRight","Equal","NumpadAdd")?1:0)-(n("KeyX","Minus","NumpadSubtract")?1:0))*t*.5));const g=this.foot||l;this.feet+=(g-this.feet)*(1-Math.exp(-t*(this.foot?25:6))),r.yaw=this.feet,r.throttle=this.lever,r.boost=!1,r.brake=n("KeyB")||this.held.has("brake")||!!d?.buttons[1]?.pressed}return r}}class Xw{tiles=new Map;cut(t,n,i){let r=this.tiles.get(t);r||this.tiles.set(t,r=new Map);const s=Math.round(i*10),o=r.get(n);return o!==void 0&&o<=s?!1:(r.set(n,s),!0)}topOf(t,n){const i=this.tiles.get(t)?.get(n);return i===void 0?void 0:i/10}merge(t,n){for(const[i,r]of n)this.cut(t,i,r/10)}get count(){let t=0;for(const n of this.tiles.values())t+=n.size;return t}clear(){this.tiles.clear()}}const $w=e=>Tm(new TextEncoder().encode([...e].sort((t,n)=>t[0]<n[0]?-1:1).map(([t,n])=>`${t} ${n}`).join(`
`)));function Yw(e){const t=new Map;for(const n of new TextDecoder().decode(gf(e,{out:new Uint8Array(4<<20)})).split(`
`)){const i=/^([0-9a-zA-Z-]{1,64}) (-?\d{1,6})$/.exec(n);i&&t.set(i[1],Math.min(t.get(i[1])??1/0,Number(i[2])))}return t}const jw="airconseeyell",Kw=["posts","best","scars"];let Zw=null;const Jw=()=>Zw??=new Promise((e,t)=>{const n=indexedDB.open(jw,1);n.onupgradeneeded=()=>{for(const i of Kw)n.result.createObjectStore(i)},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)}),Ki=async(e,t,n)=>{const i=await Jw();return new Promise((r,s)=>{const o=n(i.transaction(e,t).objectStore(e));o.onsuccess=()=>r(o.result),o.onerror=()=>s(o.error)})},Li={posts:async()=>await Ki("posts","readonly",e=>e.getAll()),keepPost:(e,t)=>Ki("posts","readwrite",n=>n.put(t,e)),dropPost:e=>Ki("posts","readwrite",t=>t.delete(e)),best:async()=>{const[e,t]=[await Ki("best","readonly",n=>n.getAllKeys()),await Ki("best","readonly",n=>n.getAll())];return new Map(e.map((n,i)=>[String(n),t[i]]))},keepBest:(e,t)=>Ki("best","readwrite",n=>n.put(t,e)),scars:async e=>{const t=await Ki("scars","readonly",n=>n.get(e));return t?Yw(t):null},keepScars:(e,t)=>Ki("scars","readwrite",n=>n.put($w(t),e)),dropScars:()=>Ki("scars","readwrite",e=>e.clear())},op="acsy.",We={get:(e,t)=>{try{return localStorage.getItem(op+e)??t}catch{return t}},set:(e,t)=>{try{localStorage.setItem(op+e,t)}catch{}}},Cm="Place search: Nominatim, © OpenStreetMap contributors",Qw=84.5,t2=/^\s*(-?\d{1,2}(?:\.\d+)?)\s*°?\s*([NS])?\s*[,\s]\s*(-?\d{1,3}(?:\.\d+)?)\s*°?\s*([EW])?\s*$/i;function e2(e){const t=t2.exec(e);if(!t)return null;const n=Number(t[1])*(/s/i.test(t[2]??"")?-1:1),i=Number(t[3])*(/w/i.test(t[4]??"")?-1:1);return Math.abs(n)<=90&&Math.abs(i)<=180?{label:`${n.toFixed(4)}, ${i.toFixed(4)}`,lat:n,lon:i,wide:0}:null}let ap=0;async function n2(e){const t=e2(e);if(t)return[t];const n=Date.now(),i=Math.max(n,ap+1100);ap=i,i>n&&await new Promise(s=>setTimeout(s,i-n));const r=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=${encodeURIComponent(e)}`,{headers:{Accept:"application/json"},signal:AbortSignal.timeout(2e4)});if(!r.ok)throw new Error(`the place search answered ${r.status}`);return(await r.json()).map(s=>{const o=(s.boundingbox??[]).map(Number),a=Number(s.lat),l=o.length===4&&o.every(Number.isFinite)?Math.hypot((o[1]-o[0])*111320,(o[3]-o[2])*111320*Math.cos(a*Math.PI/180)):0;return{label:s.display_name,lat:a,lon:Number(s.lon),wide:l}}).filter(s=>Number.isFinite(s.lat)&&Number.isFinite(s.lon))}function vf(){try{return JSON.parse(We.get("went","[]")).filter(e=>typeof e.label=="string"&&Number.isFinite(e.lat)&&Number.isFinite(e.lon))}catch{return[]}}function i2(e){We.set("went",JSON.stringify([e,...vf().filter(t=>t.label!==e.label)].slice(0,4)))}const lp=[{name:"San Francisco",what:"under the Golden Gate, down Market Street",at:[-122.4935,37.8105,130,62]},{name:"Manhattan",what:"the canyons of Midtown",at:[-73.9995,40.7305,190,29]},{name:"Paris",what:"the Seine and the Tower",at:[2.319,48.8635,120,253]},{name:"London",what:"up the river to the bridge",at:[-.112,51.5075,110,92]},{name:"Tokyo",what:"low over Minato",at:[139.7565,35.6445,170,330]},{name:"Grand Canyon",what:"below the rim",at:[-112.118,36.078,1750,290]},{name:"Matterhorn",what:"round the horn",at:[7.7105,46.0008,3700,243]},{name:"Rio",what:"past the Sugarloaf",at:[-43.135,-22.9445,260,290]}],Xt=0,cp=1,Qo=2,s2=3,Pm=4,hp=5,ln=[{id:0,name:"empty",score:0,color:0,interior:0,brittle:0,density:0},{id:1,name:"brick",score:1,color:10115644,interior:12092522,brittle:.7,density:.8},{id:2,name:"concrete",score:1.5,color:10197909,interior:9210500,brittle:.5,density:1},{id:3,name:"glass",score:.5,color:8370134,interior:12180714,brittle:1,density:.5},{id:4,name:"steel",score:2,color:6122360,interior:4871520,brittle:.15,density:1},{id:5,name:"stucco",score:.8,color:14273456,interior:15327180,brittle:.8,density:.45}],up=24,Im=480,Ft=1,Be=32,r2=60,he=1/r2,o2=100,a2=1.5,Lm=(e,t)=>Math.max(o2,a2*e)*t,l2=.1,c2=.6,h2=(e,t,n,i)=>i>0&&e<=i*n&&t<=c2*n,u2=e=>!!e.lm&&!e.id.startsWith("ap:"),f2=/office|commercial|retail|supermarket|hotel|apartments|residential|house|dormitory|hospital|medical|parking|garage|roof|canopy|industrial|warehouse|service|college|university|terminal|concourse|hangar|cargo|control_tower/;function d2(e){const t=e.length-1;if(t<3)return 0;let n=0,i=0,r=0,s=0;for(let o=0;o<t;o++)n+=e[o][0]*e[o+1][1]-e[o+1][0]*e[o][1],i+=e[o][0]/t,r+=e[o][1]/t;if(n=Math.abs(n/2),n>260||n<=0)return 0;for(let o=0;o<t;o++){const a=e[o][0]-i,l=e[o][1]-r;s=Math.max(s,a*a+l*l)}return n/s>=1.5?Math.sqrt(n):0}const p2=(e,t)=>e>=(t<=11?3.5:4.5)*t;function m2(e,t){if(e.lm||f2.test(e.c??""))return!1;const n=e.h??0;if(Math.max(n,e.h??0)<25||e.f&&(e.h??0)/e.f<5||/glass|metal|steel|alumin/.test(e.fm??""))return!1;const i=d2(e.r);return i>0?p2(e.h??0,i):!1}function g2(e){let t=e+1831565813|0,n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,{value:((n^n>>>14)>>>0)/4294967296,state:t}}function re(e,t=0,n=1){const i=g2(e.rngState);return e.rngState=i.state,t+(n-t)*i.value}const al=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],x2=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function v2(e){const t=e.p,n=e.n,i=t.length/3/n,r=[],s=[],o=[];for(let c=0;c<t.length;c+=3)r.push([t[c],t[c+1],t[c+2]]),s.push([0,0,0]);const a=(c,h,u)=>{const f=x2(al(r[h],r[c]),al(r[u],r[c]));if(!(Math.sqrt(f[0]*f[0]+f[1]*f[1]+f[2]*f[2])<1e-5)){o.push([c,h,u]);for(const d of[c,h,u])for(let g=0;g<3;g++)s[d][g]+=f[g]}};for(let c=0;c+1<i;c++)for(let h=0;h+1<n;h++){const u=c*n+h,f=u+1,d=u+n+1,g=u+n,x=Math.hypot(...al(r[u],r[d])),m=Math.hypot(...al(r[f],r[g]));x<=m?(a(u,f,d),a(u,d,g)):(a(u,f,g),a(f,d,g))}const l=new Map;return r.forEach((c,h)=>{const u=c.map(d=>Math.round(d*1e3)).join(),f=l.get(u);if(f)for(let d=0;d<3;d++)f[d]+=s[h][d];else l.set(u,[...s[h]])}),r.forEach((c,h)=>{const u=l.get(c.map(d=>Math.round(d*1e3)).join()),f=Math.sqrt(u[0]*u[0]+u[1]*u[1]+u[2]*u[2])||1;s[h]=[u[0]/f,u[1]/f,u[2]/f]}),{n,m:i,at:r,nr:s,tris:o}}function y2(e,t,n,i,r,s){const o=r[0]-i[0],a=r[1]-i[1],l=r[2]-i[2],c=s[0]-i[0],h=s[1]-i[1],u=s[2]-i[2],f=e-i[0],d=t-i[1],g=n-i[2],x=o*f+a*d+l*g,m=c*f+h*d+u*g,p=(F,H)=>{const U=f-o*F-c*H,B=d-a*F-h*H,D=g-l*F-u*H;return U*U+B*B+D*D};if(x<=0&&m<=0)return p(0,0);const M=e-r[0],y=t-r[1],v=n-r[2],_=o*M+a*y+l*v,b=c*M+h*y+u*v;if(_>=0&&b<=_)return p(1,0);const E=x*b-_*m;if(E<=0&&x>=0&&_<=0)return p(x/(x-_),0);const T=e-s[0],S=t-s[1],w=n-s[2],A=o*T+a*S+l*w,C=c*T+h*S+u*w;if(C>=0&&A<=C)return p(0,1);const R=A*m-x*C;if(R<=0&&m>=0&&C<=0)return p(0,m/(m-C));const I=_*C-A*b;if(I<=0&&b-_>=0&&A-C>=0){const F=(b-_)/(b-_+(A-C));return p(1-F,F)}const N=1/(I+R+E);return p(R*N,E*N)}function M2(e){const t=v2(e),n=e.hz??.2,i=[1/0,1/0,1/0,-1/0,-1/0,-1/0],r=[];for(let s=0;s<t.tris.length;s+=6){const o=t.tris.slice(s,s+6).map(([l,c,h])=>[t.at[l],t.at[c],t.at[h]]),a=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const l of o)for(const c of l)for(let h=0;h<3;h++)a[h]=Math.min(a[h],c[h]-n),a[h+3]=Math.max(a[h+3],c[h]+n);for(let l=0;l<3;l++)i[l]=Math.min(i[l],a[l]),i[l+3]=Math.max(i[l+3],a[l+3]);r.push({bb:a,t:o})}return{bb:i,d:(s,o,a)=>{let l=1/0;for(const c of r){const h=c.bb,u=Math.max(h[0]-s,s-h[3],0),f=Math.max(h[1]-o,o-h[4],0),d=Math.max(h[2]-a,a-h[5],0);if(!(u*u+f*f+d*d>l))for(const[g,x,m]of c.t){const p=y2(s,o,a,g,x,m);p<l&&(l=p)}}return Math.sqrt(l)-n}}}const fp=new WeakMap;function _2(e){return e.mesh==="prims"?.03:Math.max(.03,e.res/2)}const Dm=2;function Ru(e,t,n,i){const r=Math.abs(e)-n,s=Math.abs(t)-i,o=r>0?r:0,a=s>0?s:0;return Math.sqrt(o*o+a*a)+Math.min(Math.max(r,s),0)}function Um(e,t,n,i){const r=Math.hypot(e/n,t/i),s=Math.hypot(e/(n*n),t/(i*i));return s<1e-9?-Math.min(n,i):r*(r-1)/s}function b2(e,t,n){const i=Math.sqrt(3);let r=Math.abs(e)-n,s=t+n/i;if(r+i*s>0){const o=(r-i*s)/2,a=(-i*r-s)/2;r=o,s=a}return r-=Math.min(Math.max(r,-2*n),0),-Math.sqrt(r*r+s*s)*Math.sign(s)}function dp(e,t,n,i){let r=1/0,s=!1;for(let o=0,a=t-1;o<t;a=o++){const l=e[a*2],c=e[a*2+1],h=e[o*2],u=e[o*2+1],f=h-l,d=u-c,g=n-l,x=i-c,m=Math.max(0,Math.min(1,(g*f+x*d)/(f*f+d*d||1))),p=g-f*m,M=x-d*m,y=p*p+M*M;y<r&&(r=y),c>i!=u>i&&n<f*(i-c)/(d||1e-12)+l&&(s=!s)}return s?-Math.sqrt(r):Math.sqrt(r)}const w2=e=>{const t=Math.min(1,Math.abs(e));return t*t*Math.sqrt(t)};function pp(e,t,n,i){const r=2*Math.PI/i,s=Math.sqrt(e*e+t*t);let o=Math.atan2(t,e);o-=r*Math.floor(o/r)+r/2;const a=s*Math.sin(o),l=s*Math.cos(o);return{d:l-n*Math.cos(r/2),t:l>1e-6?a/(l*Math.tan(r/2)):0}}function S2(e,t,n,i,r,s){const o=e.yaw??0,a=Math.cos(o),l=Math.sin(o),c=e.lift,h=e.s==="round",u=e.n??0;if(o)for(let m=0;m<n;m++){const p=t[m*5+1],M=t[m*5+2],y=t[m*5+3],v=t[m*5+4],_=h?Math.max(y,v):Math.abs(a)*y+Math.abs(l)*v,b=h?_:Math.abs(l)*y+Math.abs(a)*v;r=m?[Math.min(r[0],p-_),Math.min(r[1],M-b),r[2],Math.max(r[3],p+_),Math.max(r[4],M+b),r[5]]:[p-_,M-b,r[2],p+_,M+b,r[5]]}if(c)for(let m=0;m<n;m++)r=[r[0],r[1],r[2],r[3],r[4],Math.max(r[5],t[m*5]+c[m])];const f=t[0],d=t[(n-1)*5],g=m=>{let p=0;for(;p+2<n&&m>t[(p+1)*5];)p++;return[p,Math.min(1,Math.max(0,(m-t[p*5])/Math.max(1e-6,t[(p+1)*5]-t[p*5])))]},x=(m,p)=>{let M=f+p*c[0];if(m<=M)return m-p*c[0];for(let y=0;y+1<n;y++){const v=t[y*5],_=t[(y+1)*5],b=_+p*c[y+1];if(m<=b&&b>M)return v+(_-v)*(m-M)/(b-M);M=b}return m-p*c[n-1]};return{sub:e.sub===1,k:e.k??0,look:e.look??0,bb:s(r),d:(m,p,M)=>{let y=c?x(M,1):M;for(let v=c?0:4;;v++){const[_,b]=g(y),E=F=>t[_*5+F]+(t[(_+1)*5+F]-t[_*5+F])*b,T=m-E(1),S=p-E(2),w=E(3),A=E(4),C=a*T+l*S,R=-l*T+a*S;if(v<4){const F=Math.abs(C)/Math.max(.001,w),H=Math.abs(R)/Math.max(.001,A),U=u?pp(C,R*w/Math.max(.001,A),w,u):null,B=w2(U?U.t:Math.max(F,H)>1e-6?Math.min(F,H)/Math.max(F,H):0),D=U?1+U.d/Math.max(.001,w*Math.cos(Math.PI/u)):Math.max(F,H);y=x(M,B*Math.min(1,Math.max(0,D)));continue}const I=u&&u<16?pp(C,R*w/Math.max(.001,A),w,u).d*Math.min(1,A/Math.max(.001,w)):h?Um(C,R,w,A):Ru(C,R,w,A),N=$o(I*i[_],Math.max(f-y,y-d));return N>0&&i[_]<.5?Math.max(N,Zr(r,m,p,M)):N}}}}function $o(e,t){return t>0?e>0?Math.sqrt(e*e+t*t):t:e>t?e:t}function E2(e){const t=T2(e),n=e.cut;if(!n?.length)return t;const i=t.d;let r=t.bb[5];for(const[s,o,a,l]of n)a>.05&&(r=Math.min(r,(l-Math.min(s*t.bb[0],s*t.bb[3])-Math.min(o*t.bb[1],o*t.bb[4]))/a));return{...t,bb:[t.bb[0],t.bb[1],t.bb[2],t.bb[3],t.bb[4],Math.max(t.bb[2],r)],d:(s,o,a)=>{let l=i(s,o,a);for(let c=0;c<n.length;c++){const h=n[c],u=h[0]*s+h[1]*o+h[2]*a-h[3];u>l&&(l=u)}return l}}}function T2(e){const t=e.k??0,n=e.look??0,i=e.sub===1,r=e.round??0,s=y=>[y[0]-t,y[1]-t,y[2]-t,y[3]+t,y[4]+t,y[5]+t];if(e.t==="box"){const[y,v,_]=e.c,[b,E,T]=e.e,S=e.yaw??0,w=Math.cos(S),A=Math.sin(S),C=Math.abs(w)*b+Math.abs(A)*E,R=Math.abs(A)*b+Math.abs(w)*E;return{sub:i,k:t,look:n,bb:s([y-C,v-R,_-T,y+C,v+R,_+T]),d:(I,N,F)=>{const H=I-y,U=N-v,B=w*H+A*U,D=-A*H+w*U,G=Math.abs(B)-b,X=Math.abs(D)-E,W=Math.abs(F-_)-T;return Math.hypot(Math.max(G,0),Math.max(X,0),Math.max(W,0))+Math.min(Math.max(G,X,W),0)}}}if(e.t==="patch"){const y=M2(e);return{sub:i,k:t,look:n,bb:s(y.bb),d:y.d}}if(e.t==="slab"){const[y,v,_]=e.c,[b,E,T]=e.e,S=e.a,w=Math.hypot(S[0],S[1],S[2])||1,A=e.roll??0,C=[S[0]/w,S[1]/w,S[2]/w];let R=[-C[1],C[0],0];const I=Math.hypot(R[0],R[1]);R=I<1e-6?[0,1,0]:[R[0]/I,R[1]/I,0];const N=[C[1]*R[2]-C[2]*R[1],C[2]*R[0]-C[0]*R[2],C[0]*R[1]-C[1]*R[0]],F=Math.cos(A),H=Math.sin(A),U=[0,1,2].map(G=>F*R[G]+H*N[G]),B=[0,1,2].map(G=>-H*R[G]+F*N[G]),D=[0,1,2].map(G=>Math.abs(C[G])*b+Math.abs(U[G])*E+Math.abs(B[G])*T);return{sub:i,k:t,look:n,bb:s([y-D[0],v-D[1],_-D[2],y+D[0],v+D[1],_+D[2]]),d:(G,X,W)=>{const Z=G-y,nt=X-v,V=W-_,$=Math.abs(Z*C[0]+nt*C[1]+V*C[2])-b,Q=Math.abs(Z*U[0]+nt*U[1]+V*U[2])-E,tt=Math.abs(Z*B[0]+nt*B[1]+V*B[2])-T;return Math.hypot(Math.max($,0),Math.max(Q,0),Math.max(tt,0))+Math.min(Math.max($,Q,tt),0)}}}if(e.t==="ell"){const[y,v,_]=e.c,[b,E,T]=e.e;return{sub:i,k:t,look:n,bb:s([y-b,v-E,_-T,y+b,v+E,_+T]),d:(S,w,A)=>{const C=S-y,R=w-v,I=A-_,N=Math.hypot(C/b,R/E,I/T),F=Math.hypot(C/(b*b),R/(E*E),I/(T*T));return F<1e-9?-Math.min(b,E,T):N*(N-1)/F}}}if(e.t==="loft"){const y=e.p,v=y.length/5;let _=[1/0,1/0,y[0],-1/0,-1/0,y[(v-1)*5]];for(let S=0;S<v;S++){const w=y[S*5+1],A=y[S*5+2],C=y[S*5+3],R=y[S*5+4];_=[Math.min(_[0],w-C),Math.min(_[1],A-R),_[2],Math.max(_[3],w+C),Math.max(_[4],A+R),_[5]]}const b=[];for(let S=0;S+1<v;S++){const w=Math.max(1e-6,y[(S+1)*5]-y[S*5]);let A=0;for(const[C,R]of[[1,3],[2,4]]){const I=y[S*5+C]-y[S*5+R],N=y[(S+1)*5+C]-y[(S+1)*5+R],F=y[S*5+C]+y[S*5+R],H=y[(S+1)*5+C]+y[(S+1)*5+R];A=Math.max(A,Math.abs(N-I)/w,Math.abs(H-F)/w)}b.push(1/Math.sqrt(1+A*A))}const E=y[0],T=y[(v-1)*5];return e.lift||e.n||e.yaw?S2(e,y,v,b,_,s):{sub:i,k:t,look:n,bb:s(_),d:(S,w,A)=>{let C=0;for(;C+2<v&&A>y[(C+1)*5];)C++;const R=y[C*5],I=y[(C+1)*5],N=Math.min(1,Math.max(0,(A-R)/Math.max(1e-6,I-R))),F=W=>y[C*5+W]+(y[(C+1)*5+W]-y[C*5+W])*N,H=S-F(1),U=w-F(2),B=F(3),D=F(4),G=(e.s==="round"?Um(H,U,B,D):Ru(H,U,B-r,D-r)-r)*b[C],X=$o(G,Math.max(E-A,A-T));return X>0&&b[C]<.5?Math.max(X,Zr(_,S,w,A)):X}}}if(e.t==="prism"){const y=e.p,v=y.length/2,[_,b]=e.z;let E=[1/0,1/0,_,-1/0,-1/0,b];for(let S=0;S<v;S++)E=[Math.min(E[0],y[S*2]),Math.min(E[1],y[S*2+1]),_,Math.max(E[3],y[S*2]),Math.max(E[4],y[S*2+1]),b];const T=e.q;if(T){let S=0;for(let C=0;C<v;C++)E=[Math.min(E[0],T[C*2]),Math.min(E[1],T[C*2+1]),_,Math.max(E[3],T[C*2]),Math.max(E[4],T[C*2+1]),b];for(let C=0,R=v-1;C<v;R=C++)for(const I of[y,T]){const N=I[C*2]-I[R*2],F=I[C*2+1]-I[R*2+1],H=Math.hypot(N,F);if(!(H<1e-6))for(const U of[C,R])S=Math.max(S,Math.abs((T[U*2]-y[U*2])*F-(T[U*2+1]-y[U*2+1])*N)/H/Math.max(1e-6,b-_))}const w=1/Math.sqrt(1+S*S),A=new Float64Array(v*2);return{sub:i,k:t,look:n,bb:s(E),d:(C,R,I)=>{const N=Math.min(1,Math.max(0,(I-_)/(b-_)));for(let H=0;H<v*2;H++)A[H]=y[H]+(T[H]-y[H])*N;const F=$o(dp(A,v,C,R)*w,Math.max(_-I,I-b));return F>0&&w<.5?Math.max(F,Zr(E,C,R,I)):F}}}return{sub:i,k:t,look:n,bb:s(E),d:(S,w,A)=>$o(dp(y,v,S,w),Math.max(_-A,A-b))}}const o=e.p,a=o.length/4,l=e.s??"square",c=e.hz??0,h=e.frame==="local",u=y=>l==="rect"?Math.hypot(y,c):y*(l==="square"?1.42:l==="tri"?1.16:1);let f=o[(a-1)*4]-o[0],d=o[(a-1)*4+1]-o[1],g=Math.hypot(f,d);g<1e-6&&(f=1,d=0,g=1);const x=[d/g,-f/g,0],m=[];for(let y=0;y+1<a;y++){const v=o[y*4],_=o[y*4+1],b=o[y*4+2],E=o[y*4+4]-v,T=o[y*4+5]-_,S=o[y*4+6]-b,w=Math.hypot(E,T,S);if(w<1e-6)continue;const A=E/w,C=T/w,R=S/w,I=Math.hypot(A,C),N=h&&I>.001?[C/I,-A/I,0]:x,F=N[0]*A+N[1]*C;let H=[N[0]-F*A,N[1]-F*C,-F*R];const U=Math.hypot(H[0],H[1],H[2])||1;H=H.map(D=>D/U);const B=[H[1]*R-H[2]*C,H[2]*A-H[0]*R,H[0]*C-H[1]*A];m.push({ax:v,ay:_,az:b,tx:A,ty:C,tz:R,len:w,ra:o[y*4+3],rb:o[y*4+7],s1:H,s2:B,e0:0,e1:0,bb:[0,0,0,0,0,0]})}for(let y=0;y+1<m.length;y++){const v=m[y],_=m[y+1],b=Math.max(-1,Math.min(1,v.tx*_.tx+v.ty*_.ty+v.tz*_.tz)),E=Math.acos(b)/2,T=u(v.rb)*Math.tan(Math.min(E,1.2));v.e1=T,_.e0=T}for(const y of m){const v=u(Math.max(y.ra,y.rb)),_=y.ax+y.tx*(y.len+y.e1),b=y.ay+y.ty*(y.len+y.e1),E=y.az+y.tz*(y.len+y.e1),T=y.ax-y.tx*y.e0,S=y.ay-y.ty*y.e0,w=y.az-y.tz*y.e0;y.bb=[Math.min(T,_)-v,Math.min(S,b)-v,Math.min(w,E)-v,Math.max(T,_)+v,Math.max(S,b)+v,Math.max(w,E)+v]}let p=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let y=0;y<a;y++){const v=u(o[y*4+3]);p=[Math.min(p[0],o[y*4]-v),Math.min(p[1],o[y*4+1]-v),Math.min(p[2],o[y*4+2]-v),Math.max(p[3],o[y*4]+v),Math.max(p[4],o[y*4+1]+v),Math.max(p[5],o[y*4+2]+v)]}for(const y of m)for(let v=0;v<3;v++)p[v]=Math.min(p[v],y.bb[v]),p[v+3]=Math.max(p[v+3],y.bb[v+3]);const M=[];for(let y=0;y<m.length;y+=8){const v=m.slice(y,y+8),_=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const b of v)for(let E=0;E<3;E++)_[E]=Math.min(_[E],b.bb[E]),_[E+3]=Math.max(_[E+3],b.bb[E+3]);M.push({bb:_,segs:v})}return{sub:i,k:t,look:n,bb:s(p),d:(y,v,_)=>{let b=1/0;for(let E=0;E<M.length;E++){const T=M[E];if(!(Zr(T.bb,y,v,_)>=b))for(let S=0;S<T.segs.length;S++){const w=T.segs[S];if(b<1e9&&Zr(w.bb,y,v,_)>=b)continue;const A=y-w.ax,C=v-w.ay,R=_-w.az,I=A*w.tx+C*w.ty+R*w.tz,N=Math.min(1,Math.max(0,I/w.len)),F=w.ra+(w.rb-w.ra)*N;let H;if(l==="round"){const U=A-w.tx*N*w.len,B=C-w.ty*N*w.len,D=R-w.tz*N*w.len;H=Math.sqrt(U*U+B*B+D*D)-F}else{const U=A*w.s1[0]+C*w.s1[1]+R*w.s1[2],B=A*w.s2[0]+C*w.s2[1]+R*w.s2[2],D=(l==="tri"?b2(U,B,F-r*1.732):Ru(U,B,F-r,(l==="rect"?c:F)-r))-r;H=$o(D,Math.max(-I-w.e0,I-w.len-w.e1))}H<b&&(b=H)}}return b}}}function yf(e){let t=fp.get(e);if(t)return t;const n=e.prims.map(E2),i=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const a of n)if(!a.sub)for(let l=0;l<3;l++)i[l]=Math.min(i[l],a.bb[l]),i[l+3]=Math.max(i[l+3],a.bb[l+3]);i[2]=Math.max(i[2],-Dm);const r=e.clip,s=e.whole?[...e.whole]:[...i];let o;if(r){const a=_2(e);o=[r[0]-a,r[1]-a,r[2]+a,r[3]+a],i[0]=Math.max(i[0],o[0]),i[1]=Math.max(i[1],o[1]),i[3]=Math.min(i[3],o[2]),i[4]=Math.min(i[4],o[3])}return t={prims:n,bb:i,exact:e.prims.every(a=>a.t!=="ell"&&!a.lift&&!(a.t!=="tube"&&a.k)),...r?{clip:r,draw:o,whole:s}:{}},fp.set(e,t),t}function Zr(e,t,n,i){const r=e[0]-t>0?e[0]-t:t-e[3]>0?t-e[3]:0,s=e[1]-n>0?e[1]-n:n-e[4]>0?n-e[4]:0,o=e[2]-i>0?e[2]-i:i-e[5]>0?i-e[5]:0;return Math.sqrt(r*r+s*s+o*o)}function A2(e,t,n,i,r){const s=Yo(e,t,n,i),o=e.draw;return o?Math.max(s,o[0]-t,t-o[2],o[1]-n,n-o[3]):s}function Yo(e,t,n,i,r){let s=1e9;for(const o of e.prims){const a=Zr(o.bb,t,n,i);if(o.sub){if(a>Math.abs(s)+o.k)continue;const c=-o.d(t,n,i);if(o.k>0){const h=Math.max(o.k-Math.abs(s-c),0)/o.k;s=Math.max(s,c)+h*h*o.k/4}else s=Math.max(s,c);continue}if(a>s+o.k)continue;const l=o.d(t,n,i);if(o.k>0){const c=Math.max(o.k-Math.abs(s-l),0)/o.k;s=Math.min(s,l)-c*c*o.k/4}else s=Math.min(s,l)}return Math.max(s,-(i+Dm))}function R2(e,t,n,i,r,s,o,a){let l=a;for(const h of e.prims)l+=h.k;const c=e.prims.filter(h=>{const u=h.bb,f=Math.max(0,u[0]-r,t-u[3]),d=Math.max(0,u[1]-s,n-u[4]),g=Math.max(0,u[2]-o,i-u[5]);return f*f+d*d+g*g<=l*l});return c.length===e.prims.length?e:c.some(h=>!h.sub)?{...e,prims:c}:null}function C2(e,t,n){const i=t-e.x,r=n-e.y,s=Math.cos(e.yaw),o=Math.sin(e.yaw);return[i*s+r*o,-i*o+r*s]}function P2(e,t,n){const i=Math.cos(e.yaw),r=Math.sin(e.yaw);return[e.x+t*i-n*r,e.y+t*r+n*i]}function zm(e,t,n,i){const r=yf(e),[s,o]=C2(e,t,n);return s<r.bb[0]||o<r.bb[1]||i<0||s>r.bb[3]||o>r.bb[4]||i>r.bb[5]?!1:A2(r,s,o,i)<0}const I2=[[0,0,0],[.5,.5,0],[.5,0,.5],[0,.5,.5]],hh=.4,L2=.2;function Ho(e,t,n,i,r){let s=Math.imul(e,2654435761)^Math.imul(t,2246822519)^Math.imul(n,3266489917)^Math.imul(i,668265263)^r;return s=Math.imul(s^s>>>15,739982445),s=Math.imul(s^s>>>12,695872825),(s^s>>>15)>>>0}const ll=e=>e/4294967296;function uc(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function fo(e,t,n,i,r){return Nm(e,t,n,i,r)}const To=4096,D2=To-1,Hr=new Int32Array(To*3),mp=new Uint32Array(To),gp=new Uint8Array(To),so=new Float64Array(To*12),Cu=new Float64Array(To*4);function U2(e,t,n,i){const r=Ho(e,t,n,16,i)&D2,s=r*3;if(gp[r]&&Hr[s]===e&&Hr[s+1]===t&&Hr[s+2]===n&&mp[r]===i)return r;gp[r]=1,Hr[s]=e,Hr[s+1]=t,Hr[s+2]=n,mp[r]=i;for(let o=0;o<4;o++){const a=Ho(e,t,n,o,i);if(ll(a)<L2){Cu[r*4+o]=-1;continue}const l=I2[o],c=r*12+o*3;Cu[r*4+o]=a,so[c]=e+l[0]+(ll(Ho(e,t,n,o+4,i))-.5)*hh,so[c+1]=t+l[1]+(ll(Ho(e,t,n,o+8,i))-.5)*hh,so[c+2]=n+l[2]+(ll(Ho(e,t,n,o+12,i))-.5)*hh}return r}function Nm(e,t,n,i,r,s){const o=e/i,a=t/i,l=n/i,c=Math.floor(o),h=Math.floor(a),u=Math.floor(l);let f=1/0,d=0;for(let g=-1;g<=1;g++)for(let x=-1;x<=1;x++)for(let m=-1;m<=1;m++){const p=U2(c+m,h+x,u+g,r);for(let M=0;M<4;M++){const y=Cu[p*4+M];if(y<0)continue;const v=p*12+M*3,_=so[v],b=so[v+1],E=so[v+2],T=(_-o)*(_-o)+(b-a)*(b-a)+(E-l)*(E-l);T<f&&(f=T,d=y,s&&(s[0]=_*i,s[1]=b*i,s[2]=E*i))}}return d}const wi=255;function Mf(e,t,n=0,i=0,r=e.nx-1,s=e.ny-1){n=Math.max(0,n),i=Math.max(0,i),r=Math.min(e.nx-1,r),s=Math.min(e.ny-1,s);const{nx:o,ny:a,nz:l,mat:c}=e,h=o*a,u=[],f=(d,g)=>{(u[d]??=[]).push(g)};for(let d=i;d<=s;d++)for(let g=n;g<=r;g++){let x=e.zb,m=!0;if(e.feet){let p=0;for(;p<l&&c[g+o*(d+a*p)]===Xt;)p++;p<l&&e.feet[g+o*(d+a*p)]?x=p:m=!1}for(let p=0;p<l;p++){const M=g+o*(d+a*p);if(c[M]===Xt){t[M]=wi,p>=x&&(m=!1);continue}if(p<x){t[M]=0;continue}m?(t[M]=0,f(0,M)):t[M]=wi}}for(let d=0;d<l;d++)for(let g=i;g<=s;g++)for(let x=n;x<=r;x++){const m=x+o*(g+a*d);if(c[m]===Xt||t[m]===0)continue;let p=wi;if(x===n&&x>0){const M=m-1;c[M]!==Xt&&(p=Math.min(p,t[M]+1))}if(x===r&&x<o-1){const M=m+1;c[M]!==Xt&&(p=Math.min(p,t[M]+1))}if(g===i&&g>0){const M=m-o;c[M]!==Xt&&(p=Math.min(p,t[M]+1))}if(g===s&&g<a-1){const M=m+o;c[M]!==Xt&&(p=Math.min(p,t[M]+1))}p<wi-1&&(t[m]=p,f(p,m))}for(let d=0;d<wi-1;d++){const g=u[d];if(g)for(let x=0;x<g.length;x++){const m=g[x];if(t[m]!==d)continue;const p=m%o,M=Math.floor(m/o)%a,y=Math.floor(m/h);if(y>0){const v=m-h;c[v]!==Xt&&t[v]>d&&(t[v]=d,g.push(v))}if(y<l-1){const v=m+h;c[v]!==Xt&&t[v]>d&&(t[v]=d,g.push(v))}if(!(d+1>=wi-1)){if(p>n){const v=m-1;c[v]!==Xt&&t[v]>d+1&&(t[v]=d+1,f(d+1,v))}if(p<r){const v=m+1;c[v]!==Xt&&t[v]>d+1&&(t[v]=d+1,f(d+1,v))}if(M>i){const v=m-o;c[v]!==Xt&&t[v]>d+1&&(t[v]=d+1,f(d+1,v))}if(M<s){const v=m+o;c[v]!==Xt&&t[v]>d+1&&(t[v]=d+1,f(d+1,v))}}}}}function z2(e){switch(e){case"gabled":case"saltbox":return"gable";case"hipped":return"hip";case"half_hipped":return"half";case"skillion":return"lean";case"mansard":return"mansard";case"gambrel":return"gambrel";default:return null}}const ke=(e,t,n,i)=>e*i-t*n,ui=(e,t,n)=>e+(t-e)*n,_f={mansard:.72,gambrel:.62},Jr=.5;function N2(e,t){return e==="lean"?Math.min(.2*t,4):e==="hip"?Math.min(.35*t,4+.1*t):e==="mansard"?Math.min(.45*t,3.5+.06*t):e==="gambrel"?Math.min(.48*t,4+.12*t):Math.min(.42*t,5+.12*t)}function F2(e){const t=z2(e.s),n=e.h-e.m;if(!t||!(n>.6))return null;const i=e.r.length>1&&e.r[0][0]===e.r[e.r.length-1][0]&&e.r[0][1]===e.r[e.r.length-1][1]?e.r.slice(0,-1):e.r;if(i.length<3||i.length>160)return null;let r=0,s=0,o=0;for(let _=0;_<i.length;_++){const b=i[_],E=i[(_+1)%i.length];r+=ke(b[0]-i[0][0],b[1]-i[0][1],E[0]-i[0][0],E[1]-i[0][1]),s+=b[0],o+=b[1]}if(r/=2,s/=i.length,o/=i.length,Math.abs(r)<1)return null;const a=i.length,l=r>0,c=[],h=[];for(let _=0;_<a;_++){const b=l?_:a-1-_,E=[i[b][0]-s,i[b][1]-o],T=c[c.length-1],S=l?b:(b+a-1)%a;if(T&&Math.hypot(E[0]-T[0],E[1]-T[1])<.02){h[h.length-1]=S;continue}c.push(E),h.push(S)}for(;c.length>3&&Math.hypot(c[0][0]-c[c.length-1][0],c[0][1]-c[c.length-1][1])<.02;)c.pop(),h.pop();if(c.length<3)return null;const u=t==="lean"?O2(c,e):k2(c,t,e,n)??G2(c,t,e,n);if(!u)return null;const{tris:f,rims:d,dir:g,how:x}=u,m=u.rise,p=e.h-m;let M=0;for(let _=0;_<f.length;_+=9){const b=ke(f[_+3]-f[_],f[_+4]-f[_+1],f[_+6]-f[_],f[_+7]-f[_+1])/2;if(!(b>-.001))return null;M+=b}if(!f.length||Math.abs(M-Math.abs(r))>.002*Math.abs(r)+.05)return null;const y=[];for(let _=0;_<f.length;_+=9)if(!(ke(f[_+3]-f[_],f[_+4]-f[_+1],f[_+6]-f[_],f[_+7]-f[_+1])/2<1e-5))for(let E=0;E<9;E+=3){const T=f[_+E+2];if(!(T>-.01&&T<1.01))return null;y.push(f[_+E]+s,f[_+E+1]+o,p+m*Math.min(1,Math.max(0,T)))}const v=Array.from({length:a},()=>[[0,p],[1,p]]);for(let _=0;_<c.length;_++){let b=d[_].map(([E,T])=>[E,p+m*Math.min(1,Math.max(0,T))]);l||(b=b.map(([E,T])=>[1-E,T]).reverse()),v[h[_]]=b}for(let _=0;_<a;_++)if(!h.includes(_)){const b=v[(_+1)%a][0][1];v[_]=[[0,b],[1,b]]}return{form:t,how:x,eaves:p,rise:m,tris:y,rim:v,dir:g}}function bf(e,t,n,i){const r=N2(e,i),s=t.rh&&t.rh>0?Math.min(t.rh,n):t.m>.5&&n<=1.6*r?n:Math.min(r,.45*n);return s>=.25?s:null}function O2(e,t){let n,i;if(t.rd!=null){const h=t.rd*Math.PI/180;n=Math.sin(h),i=Math.cos(h);let u=Math.cos(23*Math.PI/180),f=0;for(let d=0;d<e.length;d++){const g=e[d],x=e[(d+1)%e.length],m=x[0]-g[0],p=x[1]-g[1],M=Math.hypot(m,p);if(M<1)continue;if(Math.abs(p/M*Math.sin(h)-m/M*Math.cos(h))>=u&&M>f){f=M;const v=p/M*Math.sin(h)-m/M*Math.cos(h)>0?1:-1;n=p/M*v,i=-m/M*v}}u=0}else{const[h,u]=B2(e);n=u,i=-h,n+.37*i<0&&(n=-n,i=-i)}let r=1/0,s=-1/0;for(const[h,u]of e){const f=h*n+u*i;f<r&&(r=f),f>s&&(s=f)}const o=bf("lean",t,t.h-t.m,s-r);if(o==null||s-r<.5)return null;const a=h=>(s-(h[0]*n+h[1]*i))/(s-r),l=e.map((h,u)=>({x:h[0],y:h[1],z:a(h),k:u,s:0})),c=[];return kl(l,c)?{tris:c,rims:Om(l,e.length),rise:o,dir:Math.atan2(i,n),how:"plane"}:null}function B2(e){let t=1/0,n=[1,0];for(let i=0;i<e.length;i++){const r=e[i],s=e[(i+1)%e.length],o=Math.hypot(s[0]-r[0],s[1]-r[1]);if(o<.5)continue;const a=(s[0]-r[0])/o,l=(s[1]-r[1])/o;let c=1/0,h=-1/0,u=1/0,f=-1/0;for(const[g,x]of e){const m=g*a+x*l,p=-g*l+x*a;m<c&&(c=m),m>h&&(h=m),p<u&&(u=p),p>f&&(f=p)}const d=(h-c)*(f-u);d<t-1e-6&&(t=d,n=h-c>=f-u?[a,l]:[-l,a])}return n}function H2(e){const t=e.map((a,l)=>l);for(;t.length>4;){let a=-1,l=1/0;for(let c=0;c<t.length;c++){const h=e[t[(c+t.length-1)%t.length]],u=e[t[c]],f=e[t[(c+1)%t.length]],d=Math.abs(ke(u[0]-h[0],u[1]-h[1],f[0]-h[0],f[1]-h[1]));d<l&&(l=d,a=c)}t.splice(a,1)}if(t.length<4)return null;const n=t.map(a=>e[a]),i=[];let r=0;for(let a=0;a<4;a++){const l=n[(a+3)%4],c=n[a],h=n[(a+1)%4],u=Math.hypot(c[0]-l[0],c[1]-l[1]),f=Math.hypot(h[0]-c[0],h[1]-c[1]);if(!(ke(c[0]-l[0],c[1]-l[1],h[0]-c[0],h[1]-c[1])/(u*f)>.766))return null;i.push(f),r+=ke(c[0],c[1],h[0],h[1])/2}let s=0;for(let a=0;a<e.length;a++)s+=ke(e[a][0],e[a][1],e[(a+1)%e.length][0],e[(a+1)%e.length][1])/2;if(Math.abs(s/r-1)>.12)return null;const o=Math.max(.6,.12*Math.min((i[0]+i[2])/2,(i[1]+i[3])/2));for(let a=0;a<4;a++){const l=n[a],c=n[(a+1)%4],h=i[a];for(let u=(t[a]+1)%e.length;u!==t[(a+1)%4];u=(u+1)%e.length){const f=e[u],d=((f[0]-l[0])*(c[0]-l[0])+(f[1]-l[1])*(c[1]-l[1]))/(h*h);if(Math.abs(ke(c[0]-l[0],c[1]-l[1],f[0]-l[0],f[1]-l[1]))/h>o||d<-.02||d>1.02)return null}}return t}function k2(e,t,n,i){const r=H2(e);if(!r)return null;const s=V=>{const $=e[r[V%4]],Q=e[r[(V+1)%4]];return Math.hypot(Q[0]-$[0],Q[1]-$[1])};let o=s(0)+s(2)>=s(1)+s(3)?0:1;if(n.ro)o=1-o;else if(n.rd!=null&&t!=="hip"&&t!=="mansard"){const V=n.rd*Math.PI/180,$=Math.sin(V),Q=Math.cos(V),tt=Y=>{const rt=e[r[Y]],pt=e[r[Y+1]],O=Math.hypot(pt[0]-rt[0],pt[1]-rt[1]);return Math.abs(((pt[1]-rt[1])*$-(pt[0]-rt[0])*Q)/O)};o=tt(0)>=tt(1)?0:1}const a=[r[o],r[o+1],r[(o+2)%4],r[(o+3)%4]],l=V=>{const $=[];for(let Q=a[V];$.push({x:e[Q][0],y:e[Q][1],z:0,k:Q,s:0}),Q!==a[(V+1)%4];Q=(Q+1)%e.length);return $},c=l(0),h=l(1),u=l(2),f=l(3),d=(s(o+1)+s(o+3))/2;(s(o)+s(o+2))/2;const g=bf(t,n,i,d);if(g==null)return null;const x=t==="gable"||t==="half"||t==="gambrel",m=Fm(t,g,d/2),p=_f[t]??0,M=V=>{const $=Math.min(1,Math.max(0,1-Math.abs(2*V-1)));return t==="gambrel"?$<m?p*$/m:p+(1-p)*($-m)/(1-m):t==="half"?Math.min($,Jr):$},y=(V,$)=>{const Q=V[0],tt=V[V.length-1],Y=tt.x-Q.x,rt=tt.y-Q.y,pt=Y*Y+rt*rt,O=dt=>((dt.x-Q.x)*Y+(dt.y-Q.y)*rt)/pt,gt=[],_t=[];let yt=0;for(let dt=0;dt<V.length;dt++){const kt=V[dt],xt=O(kt);gt.push({...kt,z:x?M(xt):0});const Rt=V[dt+1];if(!Rt)break;const $t=O(Rt);for(;yt<$.length&&$[yt]<=$t+1e-9&&$t>xt;){const Wt=Math.min(1,Math.max(0,($[yt]-xt)/($t-xt))),k={x:ui(kt.x,Rt.x,Wt),y:ui(kt.y,Rt.y,Wt),z:x?M($[yt]):0,k:kt.k,s:Wt};gt.push(k),_t.push(k),yt++}}return{pts:gt,at:_t}},v=t==="gambrel"?[m/2,.5,1-m/2]:t==="half"?[Jr/2,.5,1-Jr/2]:[.5],_=y(h,v),b=y(f,v);if(_.at.length!==v.length||b.at.length!==v.length)return null;const E=(v.length-1)/2,T=_.at[E],S=b.at[E],w=Math.hypot(T.x-S.x,T.y-S.y);if(w<.5)return null;const A=V=>({x:ui(S.x,T.x,V),y:ui(S.y,T.y,V),z:1,k:-1,s:0}),C=t==="half"?1-Jr:1;let R=x&&t!=="half"?0:C*s(o+3)/2/w,I=x&&t!=="half"?0:C*s(o+1)/2/w;if(I+R>.98){const V=1/(I+R);I*=V,R*=V}const N=t==="hip"||t==="half"||t==="mansard",F=I+R>.9999,H=N?A(R):{...S,z:1},U=N?F?H:A(1-I):{...T,z:1},B=[],D=(...V)=>kl(V.flat(),B),G=(V,$,Q)=>{const tt=$<0?0:V.pts.indexOf(V.at[$]),Y=Q>8?V.pts.length-1:V.pts.indexOf(V.at[Q]);return V.pts.slice(tt,Y+1)},X=V=>V.slice(1,-1);let W=!0;if(t==="gable")W=D(X(c),G(_,-1,0),G(b,0,9))&&D(X(u),G(b,-1,0),G(_,0,9));else if(t==="half"){const V=F?[U]:[U,H],$=F?[U]:[H,U];W=D(X(c),G(_,-1,0),V,G(b,2,9))&&D(G(_,0,2),[U])&&D(X(u),G(b,-1,0),$,G(_,2,9))&&D(G(b,0,2),[H])}else if(t==="hip")W=D(c,F?[U]:[U,H])&&D(h,[U])&&D(u,F?[U]:[H,U])&&D(f,[H]);else if(t==="gambrel"){const V=(tt,Y)=>X(tt).map(rt=>{const pt=Math.min(1,Math.max(0,nt(rt,S,T))),O=A(pt);return{x:ui(rt.x,O.x,m),y:ui(rt.y,O.y,m),z:p,k:-1,s:Y?pt:1-pt}}),$=V(c,!0).reverse(),Q=V(u,!1).reverse();W=D(X(c),G(_,-1,0),$,G(b,2,9))&&D(X(u),G(b,-1,0),Q,G(_,2,9))&&D($.slice().reverse(),G(_,0,1),G(b,1,2))&&D(Q.slice().reverse(),G(b,0,1),G(_,1,2))}else{const V=(pt,O)=>({x:ui(pt.x,O.x,m),y:ui(pt.y,O.y,m),z:p,k:-1,s:0}),$=(pt,O,gt)=>pt.map((_t,yt)=>V(_t,A(yt===0?O:yt===pt.length-1?gt:Math.min(1-I,Math.max(R,nt(_t,S,T)))))),Q=$(c,R,1-I),tt=h.map(pt=>V(pt,U)),Y=$(u,1-I,R),rt=f.map(pt=>V(pt,H));for(const[pt,O]of[[c,Q],[h,tt],[u,Y],[f,rt]])for(let gt=0;gt+1<pt.length;gt++)W=D([pt[gt],pt[gt+1],O[gt+1],O[gt]])&&W;W=W&&D(Q,F?[U]:[U,H])&&D(tt,[U])&&D(Y,F?[U]:[H,U])&&D(rt,[H])}if(!W)return null;const Z=x?Om([...c.slice(0,-1),..._.pts.slice(0,-1),...u.slice(0,-1),...b.pts.slice(0,-1)],e.length):e.map(()=>[[0,0],[1,0]]);return{tris:B,rims:Z,rise:g,dir:F?null:Math.atan2(T.y-S.y,T.x-S.x),how:"four"};function nt(V,$,Q){const tt=Q.x-$.x,Y=Q.y-$.y;return((V.x-$.x)*tt+(V.y-$.y)*Y)/(tt*tt+Y*Y)}}function Fm(e,t,n){const i=_f[e];return i?Math.min(.45,Math.max(.04,i*t*(e==="mansard"?.325:.53)/Math.max(n,.1))):0}function Om(e,t){const n=Array.from({length:t},()=>[]);return e.forEach((i,r)=>{const s=n[i.k],o=e[(r+1)%e.length];(!s.length||i.s>s[s.length-1][0]+1e-6)&&s.push([i.s,i.z]),o.k!==i.k&&s.push([1,o.z])}),n}function kl(e,t){const n=e.filter((s,o)=>{const a=e[(o+1)%e.length];return Math.hypot(s.x-a.x,s.y-a.y)>1e-7}),i=n.map((s,o)=>o),r=(s,o,a)=>ke(o.x-s.x,o.y-s.y,a.x-s.x,a.y-s.y);for(;i.length>3;){let s=-1,o=1/0;for(let h=0;h<i.length;h++){const u=n[i[(h+i.length-1)%i.length]],f=n[i[h]],d=n[i[(h+1)%i.length]],g=r(u,f,d),x=Math.hypot(u.x-d.x,u.y-d.y);if(g<1e-9*(1+x)||x>=o)continue;let m=!0;for(const p of i){const M=n[p];if(!(M===u||M===f||M===d)&&r(u,f,M)>-1e-9&&r(f,d,M)>-1e-9&&r(d,u,M)>1e-9){m=!1;break}}m&&(s=h,o=x)}if(s<0){let h=0;for(let u=0;u<i.length;u++)h+=r(n[i[0]],n[i[u]],n[i[(u+1)%i.length]]);return Math.abs(h)<1e-4}const a=n[i[(s+i.length-1)%i.length]],l=n[i[s]],c=n[i[(s+1)%i.length]];t.push(a.x,a.y,a.z,l.x,l.y,l.z,c.x,c.y,c.z),i.splice(s,1)}if(i.length===3){const[s,o,a]=i.map(c=>n[c]),l=r(s,o,a);if(l<-1e-6)return!1;l>1e-9&&t.push(s.x,s.y,s.z,o.x,o.y,o.z,a.x,a.y,a.z)}return!0}const Zi=.02;function cl(e,t,n){const i=e.length,r=[],s=[];for(let x=0;x<i;x++){const m=e[x],p=e[(x+1)%i],M=Math.hypot(p[0]-m[0],p[1]-m[1]);r.push((p[0]-m[0])/M),s.push((p[1]-m[1])/M)}const o=[],a=e.map(()=>[]),l=e.map(()=>!1);let c=[e.map((x,m)=>({e:m,x:x[0],y:x[1],ax:x[0],ay:x[1],bx:e[(m+1)%i][0],by:e[(m+1)%i][1],t0:0,prev:(m+i-1)%i,next:(m+1)%i,fresh:!0}))],h=0,u=0,f=!0;const d=(x,m,p,M,y,v)=>{if(h-x.t0<1e-9)return;if(t(x.e,(x.t0+h)/2)===0){a[x.e].push([x.ax,x.ay,x.t0],[x.bx,x.by,x.t0],[m,p,h],[M,y,h]);return}const _=[{x:x.ax,y:x.ay,z:x.t0,k:0,s:0},{x:x.bx,y:x.by,z:x.t0,k:0,s:0},{x:M,y,z:h,k:0,s:0}];v&&_.push({x:v[0],y:v[1],z:h,k:0,s:0}),_.push({x:m,y:p,z:h,k:0,s:0});let b=0;for(let E=0;E<_.length;E++)b+=ke(_[E].x-m,_[E].y-p,_[(E+1)%_.length].x-m,_[(E+1)%_.length].y-p);b<1e-6||kl(_,o)||(f=!1)},g=(x,m)=>{const p=t(x,h+1e-7),M=t(m,h+1e-7),y=ke(r[x],s[x],r[m],s[m]),v=r[x]*r[m]+s[x]*s[m]>0;if(Math.abs(y)<(v?.02:1e-6)){if(!v||p!==M)return null;const _=-(s[x]+s[m])/2,b=(r[x]+r[m])/2;return[_*p,b*p]}return[(p*r[m]-M*r[x])/y,(p*s[m]-M*s[x])/y]};for(let x=0;c.length&&f;x++){if(x>6*i+20)return null;let m=1/0;for(const v of n)v>h+1e-7&&(m=Math.min(m,v-h));const p=[];for(const v of c){const _=[];for(let b=0;b<v.length;b++){const E=g(v[(b+v.length-1)%v.length].e,v[b].e);if(!E)return null;_.push(E)}p.push(_);for(let b=0;b<v.length;b++){const E=(b+1)%v.length,T=v[b],S=v[E],w=T.e,A=(S.x-T.x)*r[w]+(S.y-T.y)*s[w],C=(_[E][0]-_[b][0])*r[w]+(_[E][1]-_[b][1])*s[w];C<-1e-9&&(m=Math.min(m,Math.max(0,-A/C)));const R=v[(b+v.length-1)%v.length].e;if(!(ke(r[R],s[R],r[w],s[w])>-.02))for(let I=0;I<v.length;I++){if(I===b||I===(b+v.length-1)%v.length)continue;const N=v[I],F=v[(I+1)%v.length],H=N.e,U=-s[H],B=r[H],D=(T.x-N.x)*U+(T.y-N.y)*B,G=_[b][0]*U+_[b][1]*B-t(H,h+1e-7);if(D<-Zi||G>-1e-9)continue;const X=Math.max(0,-D/G);if(X>=m)continue;const W=T.x+_[b][0]*X,Z=T.y+_[b][1]*X,nt=_[I],V=_[(I+1)%v.length],$=(W-N.x-nt[0]*X)*r[H]+(Z-N.y-nt[1]*X)*s[H],Q=(F.x+V[0]*X-W)*r[H]+(F.y+V[1]*X-Z)*s[H];$>-Zi&&Q>-Zi&&(m=X)}}}if(!Number.isFinite(m))return null;h+=m;const M=[];c.forEach((v,_)=>v.forEach((b,E)=>{b.x+=p[_][E][0]*m,b.y+=p[_][E][1]*m}));const y=n.some(v=>Math.abs(v-h)<1e-7);for(const v of c){const _=(R,I)=>Math.hypot(R.x-I.x,R.y-I.y)<Zi;for(let R=0;R<v.length;R++)for(let I=R+1;I<v.length;I++)_(v[R],v[I])&&(v[I].x=v[R].x,v[I].y=v[R].y);const b=(R,I)=>R.x===I.x&&R.y===I.y,E=[];for(let R=0;R<v.length;R++){const I=v[R],N=v[(R+1)%v.length],F=(N.x-I.x)*r[I.e]+(N.y-I.y)*s[I.e];if(!(F<2*Zi))for(let H=0;H<v.length;H++){const U=v[H];if(b(U,I)||b(U,N))continue;const B=(U.x-I.x)*r[I.e]+(U.y-I.y)*s[I.e],D=Math.abs(ke(r[I.e],s[I.e],U.x-I.x,U.y-I.y));B>Zi&&B<F-Zi&&D<Zi&&!E.some(G=>G.q===R&&G.x===U.x&&G.y===U.y)&&E.push({q:R,x:U.x,y:U.y})}}const T=[];for(let R=0;R<v.length;R++){const I=v[R],N=v[(R+1)%v.length],F=E.filter(H=>H.q===R).sort((H,U)=>(H.x-U.x)*r[I.e]+(H.y-U.y)*s[I.e]);if(F.length>1){let H=I.x,U=I.y;const B=[{x:I.ax,y:I.ay,z:I.t0,k:0,s:0},{x:I.bx,y:I.by,z:I.t0,k:0,s:0},{x:N.x,y:N.y,z:h,k:0,s:0},...F.slice().reverse().map(D=>({x:D.x,y:D.y,z:h,k:0,s:0})),{x:H,y:U,z:h,k:0,s:0}];t(I.e,(I.t0+h)/2)===0?d(I,I.x,I.y,N.x,N.y):h-I.t0>1e-9&&!kl(B,o)&&(f=!1);for(const D of[...F,{x:N.x,y:N.y}])T.push({...uh(I,H,U,D.x,D.y,h),from:I}),H=D.x,U=D.y}else F.length?(d(I,I.x,I.y,N.x,N.y,[F[0].x,F[0].y]),T.push({...uh(I,I.x,I.y,F[0].x,F[0].y,h),from:I},{...uh(I,F[0].x,F[0].y,N.x,N.y,h),from:I})):T.push({...I,fresh:!1,from:I})}const S=[],w=[T];for(;w.length;){const R=w.pop();let I=!1;for(let N=0;N<R.length&&!I;N++)for(let F=N+1;F<R.length&&!I;F++)b(R[N],R[F])&&(w.push(R.slice(N,F),[...R.slice(F),...R.slice(0,N)]),I=!0);I||S.push(R)}const A=R=>{if(R.fresh)return[R.bx,R.by];const I=v[(v.indexOf(R.from)+1)%v.length];return[I.x,I.y]},C=R=>{if(!R.fresh){const[I,N]=A(R);d(R,R.x,R.y,I,N),b(R,{...R,x:I,y:N})&&R.t0===0&&R.ax===e[R.e][0]&&R.ay===e[R.e][1]&&R.bx===e[(R.e+1)%i][0]&&R.by===e[(R.e+1)%i][1]&&(l[R.e]=!0)}};for(const R of S){if(R.length<3){R.forEach(C),R.length&&(u=h);continue}let I=0,N=0;for(let H=0;H<R.length;H++){const U=R[H],B=R[(H+1)%R.length];I+=ke(U.x-R[0].x,U.y-R[0].y,B.x-R[0].x,B.y-R[0].y),N+=Math.hypot(B.x-U.x,B.y-U.y)}if(I/2<Zi*N){R.forEach(C),u=h;continue}const F=R.map((H,U)=>{const B=R[(U+R.length-1)%R.length].e,D=R[(U+1)%R.length].e,G=R[(U+1)%R.length];return!H.fresh&&!y&&H.prev===B&&H.next===D?{e:H.e,x:H.x,y:H.y,ax:H.ax,ay:H.ay,bx:H.bx,by:H.by,t0:H.t0,prev:B,next:D,fresh:!0}:(C(H),{e:H.e,x:H.x,y:H.y,ax:H.x,ay:H.y,bx:G.x,by:G.y,t0:h,prev:B,next:D,fresh:!0})});M.push(F)}}if(c=M,c.length>i)return null}return f&&u>0?{tris:o,T:u,still:a,ends:l}:null}function uh(e,t,n,i,r,s){return{e:e.e,x:t,y:n,ax:t,ay:n,bx:i,by:r,t0:s,prev:e.prev,next:e.next,fresh:!0}}function G2(e,t,n,i){const r=e,s=r.length;let o=cl(r,()=>1,[]);if(!o)return null;const a=t==="gable"||t==="half"||t==="gambrel",l=r.map(()=>!1);if(a){const p=r.map((v,_)=>Math.hypot(r[(_+1)%s][0]-v[0],r[(_+1)%s][1]-v[1])),M=v=>{const _=r[(v+s-1)%s],b=r[v],E=r[(v+1)%s];return Math.atan2(ke(b[0]-_[0],b[1]-_[1],E[0]-b[0],E[1]-b[1]),(b[0]-_[0])*(E[0]-b[0])+(b[1]-_[1])*(E[1]-b[1]))},y=r.map((v,_)=>_).filter(v=>o.ends[v]&&M(v)>1.2&&M(v)<1.95&&M((v+1)%s)>1.2&&M((v+1)%s)<1.95).sort((v,_)=>p[v]-p[_]||v-_);for(const v of y)!l[(v+1)%s]&&!l[(v+s-1)%s]&&(l[v]=!0);if(l.some(v=>v)){const v=cl(r,_=>l[_]?0:1,[]);if(!v)return null;o=v}}const c=o.T,h=bf(t,n,i,2*c);if(h==null)return null;const u=Fm(t,h,c),f=_f[t]??0;if(t==="half"&&l.some(p=>p)?o=cl(r,(p,M)=>l[p]&&M<Jr*c?0:1,[Jr*c]):f&&(o=cl(r,p=>l[p]?0:1,[u*c])),!o||Math.abs(o.T-c)>.35*c)return null;const d=o.T,g=p=>{const M=Math.min(1,p/d);return f?M<u*c/d?f*M*d/(u*c):f+(1-f)*(M*d-u*c)/(d-u*c):M},x=o.tris;for(let p=2;p<x.length;p+=3)x[p]=g(x[p]);const m=r.map((p,M)=>{const y=o.still[M],v=r[(M+1)%s];if(!y.length)return[[0,0],[1,0]];const _=v[0]-p[0],b=v[1]-p[1],E=_*_+b*b,T=y.map(([w,A,C])=>[((w-p[0])*_+(A-p[1])*b)/E,g(C)]).sort((w,A)=>w[0]-A[0]||w[1]-A[1]),S=[];for(const w of T){const A=S[S.length-1];A&&w[0]-A[0]<1e-4?w[1]>A[1]&&w[0]>1e-4&&w[0]<1-1e-4&&(A[1]=w[1]):S.push(w)}return S[0][0]>1e-4&&S.unshift([0,0]),S[0]=[0,S[0][1]],S[S.length-1][0]<1-.001&&S.push([1,0]),S[S.length-1]=[1,0],S});return{tris:x,rims:m,rise:h,dir:null,how:"front"}}function V2(e,t,n){const i=e.tris;let r=-1/0;for(let s=0;s<i.length;s+=9){const o=i[s],a=i[s+1],l=i[s+3],c=i[s+4],h=i[s+6],u=i[s+7],f=ke(l-o,c-a,h-o,u-a),d=ke(l-t,c-n,h-t,u-n)/f,g=ke(h-t,u-n,o-t,a-n)/f,x=1-d-g;if(d<-1e-6||g<-1e-6||x<-1e-6)continue;const m=d*i[s+2]+g*i[s+5]+x*i[s+8];m>r&&(r=m)}return r}function W2(e,t){if(!t)return e;const n=Math.cos(t),i=Math.sin(t),r=e.tris.slice();for(let s=0;s<r.length;s+=3){const o=r[s],a=r[s+1];r[s]=o*n+a*i,r[s+1]=-o*i+a*n}return{...e,tris:r,dir:e.dir==null?null:e.dir-t}}function q2(e,t,n,i,r,s){const o=new Float32Array(r*s).fill(-1/0),a=e.tris,l=i*.01;for(let c=0;c<a.length;c+=9){const h=Math.min(a[c],a[c+3],a[c+6]),u=Math.max(a[c],a[c+3],a[c+6]),f=Math.min(a[c+1],a[c+4],a[c+7]),d=Math.max(a[c+1],a[c+4],a[c+7]),g=Math.max(0,Math.floor((h-t)/i)),x=Math.min(r-1,Math.floor((u-t)/i)),m=Math.max(0,Math.floor((f-n)/i)),p=Math.min(s-1,Math.floor((d-n)/i)),M=[[a[c],a[c+1],a[c+2]],[a[c+3],a[c+4],a[c+5]],[a[c+6],a[c+7],a[c+8]]];for(let y=m;y<=p;y++){const v=hl(hl(M,1,n+y*i+l,!1),1,n+(y+1)*i-l,!0);if(!(v.length<3))for(let _=g;_<=x;_++){const b=hl(hl(v,0,t+_*i+l,!1),0,t+(_+1)*i-l,!0);if(b.length<3)continue;let E=-1/0;for(const S of b)S[2]>E&&(E=S[2]);const T=_+r*y;E>o[T]&&(o[T]=E)}}}return o}function hl(e,t,n,i){const r=[];for(let s=0;s<e.length;s++){const o=e[s],a=e[(s+1)%e.length],l=i?n-o[t]:o[t]-n,c=i?n-a[t]:a[t]-n;if(l>=0&&r.push(o),l>=0!=c>=0){const h=l/(l-c);r.push([ui(o[0],a[0],h),ui(o[1],a[1],h),ui(o[2],a[2],h)])}}return r}function cn(e,t,n){if(!e)return 0;e.parts&&(e=wf(e,t,n));const i=Math.min(e.nx-1.001,Math.max(0,(t-e.x0)/e.cell)),r=Math.min(e.ny-1.001,Math.max(0,(n-e.y0)/e.cell)),s=Math.floor(i),o=Math.floor(r),a=i-s,l=r-o,c=e.h,h=o*e.nx+s,u=c[h],f=c[h+1],d=c[h+e.nx],g=c[h+e.nx+1];return((u*(1-a)+f*a)*(1-l)+(d*(1-a)+g*a)*l)/10+(e.base??0)}function wf(e,t,n){const i=e.parts;let r=i[0],s=1/0;for(const o of i){const a=(o.pad??0)*o.cell,l=Math.max(o.x0+a-t,0,t-(o.x0+(o.nx-1)*o.cell-a)),c=Math.max(o.y0+a-n,0,n-(o.y0+(o.ny-1)*o.cell-a)),h=l*l+c*c;if(h===0)return o;h<s&&(s=h,r=o)}return r}function X2(e){return{...e[0],parts:e}}function fc(e,t){return t.lm?.base??$2(e,t.r,t.lm?j2:cn)}function $2(e,t,n=cn){if(!e)return 0;let i=1/0;for(const[r,s]of t)i=Math.min(i,n(e,r,s));return i}const ga=0;function Gl(e,t,n){if(e?.parts&&(e=wf(e,t,n)),!e)return-1/0;if(!e.lv)return cn(e,t,n)<ga?ga:-1/0;if(!e.lv.nx||!e.m)return-1/0;const i=Math.min(e.nx-2,Math.max(0,Math.floor((t-e.x0)/e.cell))),r=Math.min(e.ny-2,Math.max(0,Math.floor((n-e.y0)/e.cell)))*e.nx+i;if(e.m[r]!==2&&e.m[r+1]!==2&&e.m[r+e.nx]!==2&&e.m[r+e.nx+1]!==2)return-1/0;const s=Y2(e,t,n);return cn(e,t,n)<s?s:-1/0}function Y2(e,t,n){const i=e.lv,r=Math.min(i.nx-1.001,Math.max(0,(t-e.x0-i.ox)/i.cell)),s=Math.min(i.ny-1.001,Math.max(0,(n-e.y0-i.oy)/i.cell)),o=Math.floor(r),a=Math.floor(s),l=r-o,c=s-a,h=a*i.nx+o;return((i.l[h]*(1-l)+i.l[h+1]*l)*(1-c)+(i.l[h+i.nx]*(1-l)+i.l[h+i.nx+1]*l)*c)/10}function j2(e,t,n){return Math.max(cn(e,t,n),Gl(e,t,n))}const xp=18,vp=.12,yp=new WeakMap;function K2(e){let t=yp.get(e);if(t)return t;const{nx:n,ny:i,h:r,m:s}=e,o=e.water*10;t=new Float32Array(n*i);const a=1e9,l=e.cell,c=e.cell*Math.SQRT2;for(let h=0;h<n*i;h++)t[h]=(e.lv?s?.[h]===2:r[h]<=o)?a:0;for(let h=0;h<i;h++)for(let u=0;u<n;u++){const f=h*n+u;if(!t[f])continue;let d=t[f];u>0&&(d=Math.min(d,t[f-1]+l)),h>0&&(d=Math.min(d,t[f-n]+l),u>0&&(d=Math.min(d,t[f-n-1]+c)),u<n-1&&(d=Math.min(d,t[f-n+1]+c))),t[f]=d}for(let h=i-1;h>=0;h--)for(let u=n-1;u>=0;u--){const f=h*n+u;if(!t[f])continue;let d=t[f];u<n-1&&(d=Math.min(d,t[f+1]+l)),h<i-1&&(d=Math.min(d,t[f+n]+l),u<n-1&&(d=Math.min(d,t[f+n+1]+c)),u>0&&(d=Math.min(d,t[f+n-1]+c))),t[f]=d}for(let h=0;h<n*i;h++)t[h]>=a&&(t[h]=1e4);return yp.set(e,t),t}function Ao(e,t,n){if(e?.parts&&(e=wf(e,t,n)),!e)return 0;const i=cn(e,t,n),r=e.lv?Gl(e,t,n):ga;if(e.lv?r===-1/0:i>e.water+.5)return i;const s=K2(e),o=Math.min(e.nx-1.001,Math.max(0,(t-e.x0)/e.cell)),a=Math.min(e.ny-1.001,Math.max(0,(n-e.y0)/e.cell)),l=Math.floor(o),c=Math.floor(a),h=o-l,u=a-c,f=c*e.nx+l,d=(s[f]*(1-h)+s[f+1]*h)*(1-u)+(s[f+e.nx]*(1-h)+s[f+e.nx+1]*h)*u;return d<=0?i:e.lv?Math.min(i,r-Math.min(xp,Math.min(1.7,d*.35)+d*vp)):Math.min(i,ga-Math.min(xp,-(e.water-.3)+d*vp))}function Z2(e,t,n){n.pts+=ln[e.mat[t]]?.score??0,(n.mats??=[]).push(e.mat[t]),e.mat[t]=Xt,e.alive--,n.cells.push(t)}function xr(e){if(e.h!=null&&e.h>0)return e.h;const t=e.c??"";return/office|commercial|hotel|apartments/.test(t)?24:/shed|garage|parking|roof/.test(t)?4:/^(terminal|concourse|hangar|cargo)$/.test(t)?14:12}const Mp=new WeakMap;function J2(e){let t=Mp.get(e);return t===void 0&&Mp.set(e,t=m2(e)),t}function Pu(e,t,n){const i=e.c??"",r=n>40&&/office|commercial|hotel|apartments|^$/.test(i)&&!(i===""&&J2(e)),s=n<=16&&!/office|commercial|retail|hotel|industrial|warehouse|parking|school|church|civic|terminal|concourse|hangar|cargo|control_tower/.test(i);return t<4?n>60?Pm:s?hp:Qo:s?hp:t<12?r?Qo:cp:r?s2:n>30?Qo:cp}function _p(e,t,n,i){if(Ia(e,t,i))return!0;const r=n*.02,s=e-n+r,o=e+n-r,a=t-n+r,l=t+n-r;for(let c=0;c+1<i.length;c++){const[h,u]=i[c],[f,d]=i[c+1];let g=0,x=1;const m=f-h,p=d-u,M=(y,v)=>{if(y===0)return v>=0;const _=v/y;if(y<0){if(_>x)return!1;_>g&&(g=_)}else{if(_<g)return!1;_<x&&(x=_)}return!0};if(M(-m,h-s)&&M(m,o-h)&&M(-p,u-a)&&M(p,l-u)&&g<=x)return!0}return!1}function Ia(e,t,n){let i=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[o,a]=n[r],[l,c]=n[s];a>t!=c>t&&e<(l-o)*(t-a)/(c-a)+o&&(i=!i)}return i}function La(e){let t=1/0,n=1/0,i=-1/0,r=-1/0;for(const[s,o]of e)s<t&&(t=s),o<n&&(n=o),s>i&&(i=s),o>r&&(r=o);return[t,n,i,r]}function Q2(e){const[t,n,i,r]=La(e.r),s=(i-t)*(r-n)*xr(e);return Math.min(6,Math.max(2,Math.ceil(Math.cbrt(s/2e4))))}const tS=/^(pyramidal|dome|onion|round|cone)$/;function zi(e,t,n){const i=Math.cos(e),r=Math.sin(e);return[t*i+n*r,-t*r+n*i]}function po(e,t,n){const i=Math.cos(e),r=Math.sin(e);return[t*i-n*r,t*r+n*i]}function eS(e){if(e.lm)return e.lm.yaw;let t=0,n=0;const i=e.p&&e.p.length?e.p.map(s=>s.r):[e.r];for(const s of i)for(let o=0;o+1<s.length;o++){const a=s[o+1][0]-s[o][0],l=s[o+1][1]-s[o][1],c=Math.hypot(a,l),h=Math.atan2(l,a)*4;t+=c*Math.cos(h),n+=c*Math.sin(h)}if(Math.hypot(t,n)<1e-6)return 0;const r=Math.atan2(n,t)/4;return Math.abs(r)<.035?0:r}function Bm(e){return(e.p&&e.p.length?e.p:[{r:e.r,m:e.m,h:xr(e),s:e.s??null,...e.rh?{rh:e.rh}:{},...e.rd!=null?{rd:e.rd}:{},...e.ro?{ro:e.ro}:{}}]).map(n=>{const i=La(n.r);let r=0,s=0;const o=Math.max(1,n.r.length-1);for(let f=0;f<n.r.length-1;f++)r+=n.r[f][0],s+=n.r[f][1];const a=n.s??null,l=n.h-n.m;let c=0;for(let f=0;f+1<n.r.length;f++)c+=n.r[f][0]*n.r[f+1][1]-n.r[f+1][0]*n.r[f][1];const h=a&&tS.test(a)?Math.min(l,n.rh??(a==="pyramidal"||a==="cone"?l:Math.sqrt(Math.abs(c/2))/2)):0,u=F2(n);return{r:n.r,m:n.m,h:n.h,s:a,rh:u?u.rise:h,cx:r/o,cy:s/o,bb:i,roof:u}})}function nS(e,t){const n=Bm(e);return t?n.map(i=>{const r=i.r.map(([a,l])=>zi(t,a,l)),[s,o]=zi(t,i.cx,i.cy);return{...i,r,cx:s,cy:o,bb:La(r),roof:i.roof&&W2(i.roof,t)}}):n}function Hm(e,t){if(e.rh<=0||e.roof)return 1;const n=(t-(e.h-e.rh))/e.rh;return n<=0?1:e.s==="pyramidal"||e.s==="cone"?Math.max(.05,1-n):Math.max(.05,Math.sqrt(Math.max(0,1-n*n)))}function iS(e,t,n,i){for(const r of e){if(i<r.m||i>r.h||t<r.bb[0]||t>r.bb[2]||n<r.bb[1]||n>r.bb[3]||r.roof&&i>r.h-r.rh&&i>V2(r.roof,t,n))continue;const s=Hm(r,i);if(Ia(r.cx+(t-r.cx)/s,r.cy+(n-r.cy)/s,r.r))return!0}return!1}function sS(e){return Math.max(2,Math.round(7.5/e))}function km(e,t=null){if(e.lm)return rS(e,e.lm,t);const n=Q2(e),i=eS(e),r=D=>D.map(([G,X])=>zi(i,G,X)),s=i?{...e,r:r(e.r),...e.p?{p:e.p.map(D=>({...D,r:r(D.r)}))}:{}}:e,o=nS(e,i);let a=1/0,l=1/0,c=-1/0,h=-1/0,u=0,f=1/0;for(const D of o)a=Math.min(a,D.bb[0]),l=Math.min(l,D.bb[1]),c=Math.max(c,D.bb[2]),h=Math.max(h,D.bb[3]),u=Math.max(u,D.h),f=Math.min(f,D.m);const d=a,g=l,x=Math.max(1,Math.ceil((c-d)/n-.001)),m=Math.max(1,Math.ceil((h-g)/n-.001)),p=Math.max(1,Math.ceil(u/n)),M=new Uint8Array(x*m*p),y=new Uint8Array(x*m*p),v=Math.min(p-1,Math.floor(f/n)),_=fc(t,e);let b=0,E=0;for(let D=0;D<s.r.length-1;D++)b+=s.r[D][0],E+=s.r[D][1];b/=Math.max(1,s.r.length-1),E/=Math.max(1,s.r.length-1);const T=o.map(D=>{const G=new Uint8Array(x*m);for(let X=0;X<m;X++)for(let W=0;W<x;W++)G[W+x*X]=_p(d+(W+.5)*n,g+(X+.5)*n,n/2,D.r)?1:0;return G}),S=o.map(D=>D.roof?q2(D.roof,d,g,n,x,m):null),w=(D,G,X)=>{if(D<0||G<0||D>=x||G>=m||X<0)return!1;const W=(X+.5)*n;for(let Z=0;Z<o.length;Z++){const nt=o[Z];if(W<nt.m||W>=nt.h)continue;const V=S[Z];if(V&&W>=nt.h-nt.rh&&W>=V[D+x*G])continue;const $=Hm(nt,W);if($===1){if(T[Z][D+x*G]===1)return!0;continue}const Q=d+(D+.5)*n,tt=g+(G+.5)*n;if(_p(nt.cx+(Q-nt.cx)/$,nt.cy+(tt-nt.cy)/$,n/2/$,nt.r))return!0}return!1},A=S.some(D=>D),C=(D,G,X)=>A&&(!w(D-1,G,X+1)||!w(D+1,G,X+1)||!w(D,G-1,X+1)||!w(D,G+1,X+1)),R=sS(n),I=u>24?Math.max(c-a,h-l)>40?n:n*.5:-1,N=u>16?Qo:Pu(s,1,u),F=u>60?Pm:Qo;let H=0,U=0;for(let D=v;D<p;D++){const G=D>v&&(D-v)%R===0||D===p-1;for(let X=0;X<m;X++){const W=g+(X+.5)*n;for(let Z=0;Z<x;Z++){if(!w(Z,X,D))continue;const nt=d+(Z+.5)*n,V=!w(Z-1,X,D)||!w(Z+1,X,D)||!w(Z,X-1,D)||!w(Z,X+1,D),$=!w(Z,X,D+1),Q=D>v&&!w(Z,X,D-1),tt=G||$||Q||!V&&C(Z,X,D),Y=I>0&&Math.abs(nt-b)<=I+.01&&Math.abs(W-E)<=I+.01;if(!V&&!tt&&!Y&&p>1)continue;const rt=Z+x*(X+m*D);M[rt]=V?Pu(s,(D+.5)*n,u):Y&&!tt?F:N;let pt=0;w(Z+1,X,D)||(pt|=1),w(Z-1,X,D)||(pt|=2),w(Z,X+1,D)||(pt|=4),w(Z,X-1,D)||(pt|=8),$&&(pt|=16),Q&&(pt|=32),y[rt]=pt,H++,D===v&&U++}}}const B={cell:n,...i?{yaw:i}:{},ox:d,oy:g,oz:_,nx:x,ny:m,nz:p,mat:M,ext:y,zb:v,total:H,alive:H,base:U,lastBite:-1e9,heat:0,batX:0,batY:0,reach0:new Uint8Array(M.length),reach:new Uint8Array(0)};return Mf(B,B.reach0),B.reach=B.reach0.slice(),B}function rS(e,t,n){const i=t.cell,r=t.yaw,s=yf(t),[o,a]=zi(r,t.x,t.y),l=s.clip,c=s.whole??s.bb,h=l?l[0]:s.bb[0],u=l?l[1]:s.bb[1],f=o+h,d=a+u,g=Math.max(1,Math.ceil(((l?Math.min(c[3],l[2]):s.bb[3])-h)/i-.001)),x=Math.max(1,Math.ceil(((l?Math.min(c[4],l[3]):s.bb[4])-u)/i-.001)),m=Math.max(1,Math.ceil(Math.min(t.h,l?c[5]:s.bb[5])/i)),p=g*x*m,M=new Float32Array(p),y=13e-7*i,v=.9*i+y,_=-t.hollow*i-y,b=Math.max(v,-_)+i*.01,E=(U,B,D,G,X)=>{const W=Math.min(g,U+G),Z=Math.min(x,B+G),nt=Math.min(m,D+G);if(U>=W||B>=Z||D>=nt)return;const V=G>1?R2(X,h+U*i,u+B*i,D*i,h+W*i,u+Z*i,nt*i,b):X;if(!V){for(let $=D;$<nt;$++)for(let Q=B;Q<Z;Q++)for(let tt=U;tt<W;tt++)M[tt+g*(Q+x*$)]=1e9;return}if(G>1&&(V.exact||G>2)){const $=Math.hypot(W-U,Z-B,nt-D)*i/2,Q=V.exact?Yo(V,h+(U+W)/2*i,u+(B+Z)/2*i,(D+nt)/2*i):NaN,tt=Q-$>=v?Q-$:Q+$<_?Q+$:NaN;if(!Number.isNaN(tt)){for(let rt=D;rt<nt;rt++)for(let pt=B;pt<Z;pt++)for(let O=U;O<W;O++)M[O+g*(pt+x*rt)]=tt;return}const Y=G/2;for(const rt of[0,Y])for(const pt of[0,Y])for(const O of[0,Y])E(U+O,B+pt,D+rt,Y,V);return}for(let $=D;$<nt;$++)for(let Q=B;Q<Z;Q++)for(let tt=U;tt<W;tt++)M[tt+g*(Q+x*$)]=Yo(V,h+(tt+.5)*i,u+(Q+.5)*i,($+.5)*i)};for(let U=0;U<m;U+=8)for(let B=0;B<x;B+=8)for(let D=0;D<g;D+=8)E(D,B,U,8,s);const T=(U,B,D)=>{if(D<0||D>=m)return!1;if(U>=0&&B>=0&&U<g&&B<x)return M[U+g*(B+x*D)]<v;const G=s.clip,X=s.whole;if(!G||!X)return!1;const W=h+U*i,Z=u+B*i,nt=.001*i;return W<X[0]-nt||W>X[3]-nt||Z<X[1]-nt||Z>X[4]-nt?!1:Yo(s,W+i/2,Z+i/2,(D+.5)*i)<v},S=new Uint8Array(p),w=new Uint8Array(p);let A=0,C=0,R=m-1;for(let U=0;U<m;U++)for(let B=0;B<x;B++)for(let D=0;D<g;D++){const G=D+g*(B+x*U),X=M[G];if(X>=v||X<_)continue;S[G]=t.mat;let W=0;T(D+1,B,U)||(W|=1),T(D-1,B,U)||(W|=2),T(D,B+1,U)||(W|=4),T(D,B-1,U)||(W|=8),T(D,B,U+1)||(W|=16),U>0&&!T(D,B,U-1)&&(W|=32),w[G]=W,A++,U<R&&(R=U,C=0),U===R&&C++}const I=fc(n,e);let N=null;if(n){N=new Uint8Array(p);let U=0;const B=Math.cos(r),D=Math.sin(r);for(let G=0;G<x;G++)for(let X=0;X<g;X++){let W=0;for(;W<m&&!S[X+g*(G+x*W)];)W++;if(W>=m)continue;const Z=f+(X+.5)*i,nt=d+(G+.5)*i,V=cn(n,Z*B-nt*D,Z*D+nt*B)-I+.25;Yo(s,h+(X+.5)*i,u+(G+.5)*i,V)<.5*i&&(N[X+g*(G+x*W)]=1,U++)}U?C=U:N=null}let F=null;if(t.hung?.length){N=new Uint8Array(p),F={};let U=0;for(const B of t.hung){const D=Math.floor((B.at[0]-h)/i),G=Math.floor((B.at[1]-u)/i),X=Math.floor(B.at[2]/i);let W=-1,Z=1/0;for(let tt=-1;tt<=1;tt++)for(let Y=-1;Y<=1;Y++)for(let rt=-1;rt<=1;rt++){const pt=D+rt,O=G+Y,gt=X+tt;if(pt<0||O<0||gt<0||pt>=g||O>=x||gt>=m||!S[pt+g*(O+x*gt)])continue;const _t=rt*rt+Y*Y+tt*tt;_t<Z&&(Z=_t,W=pt+g*(O+x*gt))}if(W<0)continue;const nt=W%g,V=Math.floor(W/g)%x;let $=0;for(;!S[nt+g*(V+x*$)];)$++;const Q=nt+g*(V+x*$);N[Q]||(N[Q]=1,U++),F[B.key]=Q}C=Math.max(1,U)}const H={cell:i,...r?{yaw:r}:{},ox:f,oy:d,oz:I,nx:g,ny:x,nz:m,mat:S,ext:w,zb:R,total:A,alive:A,base:C,lastBite:-1e9,heat:0,batX:0,batY:0,reach0:new Uint8Array(p),reach:new Uint8Array(0),...N?{feet:N}:{},...t.stand?{stand:t.stand}:{},...t.drop?{drop:1}:{},...F?{hung:1,holds:F,...t.panel?{panel:t.panel}:{}}:{}};return Mf(H,H.reach0),H.reach=H.reach0.slice(),H}function Gm(e,t,n,i){const r=e.ox+(t+.5)*e.cell,s=e.oy+(n+.5)*e.cell;if(!e.yaw)return[r,s,e.oz+(i+.5)*e.cell];const[o,a]=po(e.yaw,r,s);return[o,a,e.oz+(i+.5)*e.cell]}function Sf(e,t){const n=t%e.nx,i=Math.floor(t/e.nx)%e.ny,r=Math.floor(t/(e.nx*e.ny));return Gm(e,n,i,r)}function Ef(e,t,n){return e.yaw?zi(e.yaw,t,n):[t,n]}function Vm(e,t,n,i,r,s,o){const a={cells:[],pts:0};[t,n]=Ef(e,t,n),i-=e.oz,s-=e.oz;const l=Math.max(0,Math.floor((t-r-e.ox)/e.cell)),c=Math.min(e.nx-1,Math.floor((t+r-e.ox)/e.cell)),h=Math.max(0,Math.floor((n-r-e.oy)/e.cell)),u=Math.min(e.ny-1,Math.floor((n+r-e.oy)/e.cell)),f=Math.min(e.nz-1,Math.floor(s/e.cell));if(f<0)return a;const d=r*r;for(let g=0;g<=f;g++){const x=(g+.5)*e.cell-i;for(let m=h;m<=u;m++){const p=e.oy+(m+.5)*e.cell-n;for(let M=l;M<=c;M++){const y=e.ox+(M+.5)*e.cell-t;if(y*y+p*p+(o?x*x:0)>d)continue;const _=M+e.nx*(m+e.ny*g);e.mat[_]!==Xt&&Z2(e,_,a)}}}return a}const oS=.85,aS=.9,lS=.1,cS=.7,hS=12;let bp=0,Un=new Int32Array(0),er=new Int32Array(0),nr=new Int32Array(0),Wr=new Int32Array(0),jo=new Float64Array(0),Ko=new Float64Array(0),Zo=new Float64Array(0),qr=new Float64Array(0),Xr=new Float64Array(0);function uS(e){e>bp&&(bp=e,Un=new Int32Array(e),er=new Int32Array(e),nr=new Int32Array(e),Wr=new Int32Array(e),jo=new Float64Array(e),Ko=new Float64Array(e),Zo=new Float64Array(e),qr=new Float64Array(e),Xr=new Float64Array(e)),Un.fill(-1,0,e)}function Wm(e,t,n){const{nx:i,ny:r,nz:s}=e,o=i*r,a=e.mat.length;uS(a);const l=h=>{let u=h;for(;Un[u]!==u;)u=Un[u];for(;Un[h]!==u;){const f=Un[h];Un[h]=u,h=f}return u},c=(h,u)=>{let f=l(h),d=l(u);if(f!==d){if(er[f]<er[d]){const g=f;f=d,d=g}Un[d]=f,er[f]+=er[d],jo[f]+=jo[d],Ko[f]+=Ko[d],Zo[f]+=Zo[d],Wr[f]+=Wr[d],qr[f]+=qr[d],Xr[f]+=Xr[d],nr[d]>nr[f]&&(nr[f]=nr[d])}};for(let h=s-1;h>e.zb;h--){const u=h*o;let f=!1;for(let g=0;g<r;g++)for(let x=0;x<i;x++){const m=u+x+i*g;if(!t(m))continue;f=!0;const p=ln[e.mat[m]]?.density||1;Un[m]=m,er[m]=1,Wr[m]=0,qr[m]=0,Xr[m]=0,jo[m]=p,Ko[m]=(x+.5)*p,Zo[m]=(g+.5)*p,nr[m]=h,e.feet&&e.feet[m]&&(Wr[m]=1,qr[m]=x+.5,Xr[m]=g+.5),h<s-1&&Un[m+o]>=0&&c(m,m+o),x>0&&Un[m-1]>=0&&c(m,m-1),g>0&&Un[m-i]>=0&&c(m,m-i)}if(!f)continue;const d=new Map;for(let g=0;g<r;g++)for(let x=0;x<i;x++){const m=u+x+i*g;if(Un[m]<0)continue;const p=l(m);let M=d.get(p);M||d.set(p,M={root:p,n:er[p],mass:jo[p],mx:Ko[p],my:Zo[p],hold:Wr[p],hx:qr[p],hy:Xr[p],top:nr[p],x0:x,x1:x,y0:g,y1:g}),x<M.x0&&(M.x0=x),x>M.x1&&(M.x1=x),g<M.y0&&(M.y0=g),g>M.y1&&(M.y1=g),t(m-o)&&(M.hold++,M.hx+=x+.5,M.hy+=g+.5)}n(h,d,l)}}const wp=new WeakMap;function fS(e){let t=wp.get(e);if(t)return t;const n=e.reach0,i=e.nx*e.ny;return t={need:new Float32Array(e.mat.length),sound:new Float32Array(e.mat.length)},Wm(e,r=>n[r]<wi,(r,s,o)=>{for(let a=r*i;a<(r+1)*i;a++){if(n[a]>=wi)continue;const l=s.get(o(a)),c=l.top+1-r,h=Math.min(l.x1-l.x0,l.y1-l.y0)+1,u=oS*(e.stand??Math.min(.6,.35+.25*Math.min(1,c/(2*h))));t.sound[a]=l.hold/l.n,t.need[a]=u*l.hold/l.n}}),wp.set(e,t),t}function dS(e,t,n){if(e.hung||e.drop||!e.reach0||e.reach0.length!==e.mat.length||e.nz-e.zb<3||e.total-e.alive<4)return null;const{nx:i,ny:r}=e,s=i*r,{need:o,sound:a}=fS(e);let l=0;if(e.feet)for(let M=0;M<e.mat.length;M++)e.feet[M]&&e.mat[M]!==Xt&&l++;else for(let M=e.zb*s;M<(e.zb+1)*s;M++)e.mat[M]!==Xt&&l++;const c=e.stand??Math.min(.6,.35+.25*Math.min(1,(e.nz-e.zb)/(2*Math.min(e.nx,e.ny)))),h=l/Math.max(1,e.base)/c;let u=Math.min(1,h*cS),f=null;const d=M=>e.mat[M]!==Xt;if(Wm(e,d,(M,y,v)=>{for(const _ of y.values()){if(_.n<hS||_.hold===0)continue;let b=-1;for(let G=_.y0;G<=_.y1&&b<0;G++)for(let X=_.x0;X<=_.x1;X++){const W=M*s+X+i*G;if(d(W)&&v(W)===_.root){b=W;break}}const E=o[b],T=a[b],S=_.hold/_.n;if(!(E>0)||S>=T*aS)continue;const w=_.hx/_.hold,A=_.hy/_.hold;let C=S/E,R=_.mx/_.mass-w,I=_.my/_.mass-A,N=Math.hypot(R,I);if(C>=1&&N<.5)continue;if(N<.3){R=(t-e.ox)/e.cell-w,I=(n-e.oy)/e.cell-A;const G=Math.hypot(R,I);G<.05?(R=1,I=0):(R/=G,I/=G),N=0}else R/=N,I/=N;let F=-1/0,H=0,U=0,B=0;const D=(G,X)=>{const W=(G+.5-w)*R+(X+.5-A)*I;W>F+.51&&(H=0,U=0,B=0),W>=F-.51&&(H+=G+.5,U+=X+.5,B++),W>F&&(F=W)};for(let G=_.y0;G<=_.y1;G++)for(let X=_.x0;X<=_.x1;X++){const W=M*s+X+i*G;d(W)&&d(W-s)&&v(W)===_.root&&D(X,G)}if(B){if(C>=1){if(N<=(F+.5)*(1-lS))continue;C=Math.min(C,.999)}C<u&&(u=C,f={z:M,dx:R,dy:I,px:e.ox+(H/B+R*.5)*e.cell,py:e.oy+(U/B+I*.5)*e.cell,cell:b})}}}),!f)return null;const g=f,x=new Uint8Array(e.mat.length),m=[g.cell],p=g.z*s;x[g.cell]=1;for(let M=0;M<m.length;M++){const y=m[M],v=y%i,_=Math.floor(y/i)%r,b=E=>{E>=p&&E<e.mat.length&&!x[E]&&e.mat[E]!==Xt&&(x[E]=1,m.push(E))};v>0&&b(y-1),v<i-1&&b(y+1),_>0&&b(y-i),_<r-1&&b(y+i),b(y-s),b(y+s)}return{z:g.z,cells:m,dx:g.dx,dy:g.dy,px:g.px,py:g.py}}const Sp=9.8,pS=12,mS=.995,gS=.9,xS=2,Ep=120,vS=.01;function yS(e,t){const n=e.lm;if(!n?.ropes?.length)return[];const i=fc(t,e),r=(s,o,a)=>{const[l,c]=P2(n,s,o);return[l,c,i+a]};return n.ropes.map((s,o)=>{const a=s.p.length/3,l=s.hang??[],c=new Float64Array((a+2*l.length)*3);for(let p=0;p<a;p++)c.set(r(s.p[p*3],s.p[p*3+1],s.p[p*3+2]),p*3);const h=[],u=[];for(let p=0;p+1<a;p++)h.push(p,p+1),u.push(s.r);const f=`${e.id}/${o}`,d=l.map((p,M)=>{const y=a+2*M,v=y+1,_=r(p.to[0],p.to[1],p.to[2]);for(let E=0;E<3;E++)c[y*3+E]=(c[p.at*3+E]+_[E])/2;c.set(_,v*3);const b=h.length/2;return h.push(p.at,y,y,v),u.push(p.r,p.r),{top:p.at,mid:y,bot:v,e0:b,e1:b+1,key:`${f}/${M}`,pin:{node:v,b:`lm:${p.deck}`,x:_[0],y:_[1],z:_[2]}}}),g=(p,M)=>M?{node:p,b:`lm:${M}`,x:c[p*3],y:c[p*3+1],z:c[p*3+2]}:null,x=new Float64Array(h.length/2);for(let p=0;p<x.length;p++){const M=h[p*2],y=h[p*2+1];x[p]=Math.hypot(c[y*3]-c[M*3],c[y*3+1]-c[M*3+1],c[y*3+2]-c[M*3+2])}const m=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let p=0;p<c.length/3;p++)for(let M=0;M<3;M++)m[M]=Math.min(m[M],c[p*3+M]),m[M+3]=Math.max(m[M+3],c[p*3+M]);return{key:f,owner:e.id,n:a,rest:c,edges:new Int32Array(h),len:x,rad:new Float64Array(u),look:s.look??0,ends:[g(0,s.ends[0]),g(a-1,s.ends[1])],hang:d,box:m}})}function MS(e){const t=Array.from(e.rest);return{pos:t,prev:t.slice(),cable:0,cut:[],loose:[],freed:[],dead:[],still:0}}function _S(e,t,n){if(n<e.n)return!!(!t.cable||n===0&&e.ends[0]&&!t.loose.includes(0)||n===e.n-1&&e.ends[1]&&!t.loose.includes(1));if((n-e.n)%2===1){const i=(n-e.n-1)/2;return!t.freed.includes(i)}return!1}function bS(e,t,n){if(!t)return!0;if(t.dead.includes(n)||t.freed.includes(n))return!1;const i=e.hang[n];return t.cut.includes(i.e0)||t.cut.includes(i.e1)?!1:!t.cable||t.pos[i.top*3+2]>=e.rest[i.top*3+2]-xS}function wS(e,t,n,i){if(t.still>=Ep)return 0;const r=t.pos.length/3,s=t.pos,o=t.prev,a=new Float64Array(r);let l=!1;for(let g=0;g<r;g++)_S(e,t,g)||(a[g]=1,l=!0);if(!l)return t.still=Ep,0;const c=new Uint8Array(e.len.length);for(const g of t.cut)c[g]=1;const h=Math.max(1,Math.round(n*60)),u=n/h,f=s.slice();for(let g=0;g<h;g++){for(let x=0;x<r;x++){if(!a[x]){o[x*3]=s[x*3],o[x*3+1]=s[x*3+1],o[x*3+2]=s[x*3+2];continue}const m=s[x*3+2]<ga,p=m?gS:mS,M=m?Sp*.3:Sp;for(let y=0;y<3;y++){const v=s[x*3+y],_=(v-o[x*3+y])*p;o[x*3+y]=v,s[x*3+y]=v+_-(y===2?M*u*u:0)}}for(let x=0;x<pS;x++)for(let m=0;m<e.len.length;m++){if(c[m])continue;const p=e.edges[m*2],M=e.edges[m*2+1],y=a[p],v=a[M];if(y+v===0)continue;const _=s[M*3]-s[p*3],b=s[M*3+1]-s[p*3+1],E=s[M*3+2]-s[p*3+2],T=Math.hypot(_,b,E);if(T<=e.len[m]||T<1e-9)continue;const S=(T-e.len[m])/(T*(y+v));s[p*3]=s[p*3]+_*S*y,s[p*3+1]=s[p*3+1]+b*S*y,s[p*3+2]=s[p*3+2]+E*S*y,s[M*3]=s[M*3]-_*S*v,s[M*3+1]=s[M*3+1]-b*S*v,s[M*3+2]=s[M*3+2]-E*S*v}for(let x=0;x<r;x++){if(!a[x])continue;const m=i.floor(s[x*3],s[x*3+1])+(x<e.n?e.rad[0]:.2);s[x*3+2]<m&&(s[x*3+2]=m,o[x*3]=s[x*3],o[x*3+1]=s[x*3+1],o[x*3+2]=m)}}for(let g=0;g<r;g++){if(!a[g])continue;const x=s[g*3],m=s[g*3+1],p=s[g*3+2],M=i.hull(x,m,p);if(M){s[g*3]=x+M[0]*M[3],s[g*3+1]=m+M[1]*M[3];continue}g<e.n&&i.solid(x,m,p)&&(s[g*3]=o[g*3],s[g*3+1]=o[g*3+1],s[g*3+2]=Math.max(p,o[g*3+2]),o[g*3+2]=s[g*3+2])}let d=0;for(let g=0;g<r;g++)d=Math.max(d,Math.hypot(s[g*3]-f[g*3],s[g*3+1]-f[g*3+1],s[g*3+2]-f[g*3+2]));return t.still=d<vS?t.still+1:0,d}function SS(e,t){if(!t||!t.cable&&!t.freed.length)return e.box;const n=t.pos,i=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let r=0;r<n.length/3;r++)for(let s=0;s<3;s++)i[s]=Math.min(i[s],n[r*3+s]),i[s+3]=Math.max(i[s+3],n[r*3+s]);return i}function ES(e,t,n,i){const r=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=[i[0]-n[0],i[1]-n[1],i[2]-n[2]],o=[e[0]-n[0],e[1]-n[1],e[2]-n[2]],a=r[0]*r[0]+r[1]*r[1]+r[2]*r[2],l=s[0]*s[0]+s[1]*s[1]+s[2]*s[2],c=s[0]*o[0]+s[1]*o[1]+s[2]*o[2];let h,u;if(a<1e-12&&l<1e-12)return o[0]*o[0]+o[1]*o[1]+o[2]*o[2];if(a<1e-12)h=0,u=Math.max(0,Math.min(1,c/l));else{const x=r[0]*o[0]+r[1]*o[1]+r[2]*o[2];if(l<1e-12)u=0,h=Math.max(0,Math.min(1,-x/a));else{const m=r[0]*s[0]+r[1]*s[1]+r[2]*s[2],p=a*l-m*m;h=p>1e-12?Math.max(0,Math.min(1,(m*c-x*l)/p)):0,u=(m*h+c)/l,u<0?(u=0,h=Math.max(0,Math.min(1,-x/a))):u>1&&(u=1,h=Math.max(0,Math.min(1,(m-x)/a)))}}const f=o[0]+r[0]*h-s[0]*u,d=o[1]+r[1]*h-s[1]*u,g=o[2]+r[2]*h-s[2]*u;return f*f+d*d+g*g}function TS(e,t,n,i,r){const s=[],o=t?t.pos:e.rest;for(let a=0;a<e.len.length;a++){if(t?.cut.includes(a))continue;const l=e.edges[a*2],c=e.edges[a*2+1],h=r+e.rad[a],u=[o[l*3],o[l*3+1],o[l*3+2]],f=[o[c*3],o[c*3+1],o[c*3+2]];ES(u,f,n,i)<h*h&&s.push(a)}return s}const AS={magma:2.4,chest:2.8,atomic:3,laser:3,lightning:3.2,eyes:3.4,swarm:3.2,missiles:3.8,boulder:4,howl:4,honk:4.4,glow:4.2,fire:4.4,yarn:4.6,darts:4.8,spit:5.5,trash:5.5},RS=.17,qm=45,CS=150,PS=.25,Tp={ranged:7,stomp:6},Vl=()=>({v:1,rest:0,spent:!1}),Ap=e=>!e.spent&&e.v>0;function Rp(e,t){t>0&&(e.v=Math.max(0,e.v-t),e.v<1e-6?(e.v=0,e.spent=!0,e.rest=CS):e.rest=qm)}function Cp(e,t,n){if(n&&!e.spent){e.v<1&&(e.rest=qm);return}if(e.rest>0){e.rest--;return}e.v<1&&(e.v=Math.min(1,e.v+1/(t*60))),e.spent&&e.v>=PS&&(e.spent=!1)}const IS=(e,t,n)=>n*t/(AS[e.ranged??"atomic"]*60),LS=(e,t)=>t*RS*e.stomp;let or=he,zn=1;const Tf=3;function Iu(e,t=e){or=e,zn=e/Math.min(t,Tf*he),Math.abs(zn-1)<1e-9&&(zn=1)}const Wl=6,Ro=2,Tl=96,Xm={wet:.2,keep:.5,pieces:1,dust:1.5,span:2,sphere:1,dry:4,flat:l2,sand:.07,tire:1},Ke={...Xm},Pp=.9,DS=3,ql=16,US=.2,zS=16,NS=.5,FS=.6,Da=16,xa=6,OS=40,Af=e=>Math.max(1,e/OS),ur={splitMin:Da,sand:0,rest:24},BS=3,HS=48,Ip=3,kS=8,GS=.6,VS=.45,Lp=1<<24,WS=.5,qS=24,XS=e=>Math.max(qS,WS*e),$S=(e,t)=>(t*e)**3,YS=8,jS=60,KS=.85,Zn=9.8,Dp=70,$m=.9,ZS=Math.cos(Math.atan($m)),Up=.5,JS=24,Lu=1440,zp=1.5,fh=180,QS=480,tE=1,eE=4,nE=1.45,iE=.8,sE=.6,rE=.2,Ym=.12,oE=.1,aE=.2;function lE(e){const t=(e.nz-e.zb)*e.cell,n=Math.min(e.nx,e.ny)*e.cell;return e.stand??Math.min(.6,.35+.25*Math.min(1,t/(2*n)))}function zs(e,t,n){const i=e.nx*e.ny,r=t%e.nx,s=Math.floor(t/e.nx)%e.ny,o=Math.floor(t/i);n[0]=r>0?t-1:-1,n[1]=r<e.nx-1?t+1:-1,n[2]=s>0?t-e.nx:-1,n[3]=s<e.ny-1?t+e.nx:-1,n[4]=o>0?t-i:-1,n[5]=o<e.nz-1?t+i:-1}function cE(e){const t=new Uint8Array(e.mat.length),n=[],i=e.nx*e.ny,r=i*e.zb;if(e.feet)for(let o=0;o<e.feet.length;o++)e.feet[o]&&e.mat[o]!==Xt&&(t[o]=1,n.push(o));else for(let o=0;o<i;o++)e.mat[r+o]!==Xt&&(t[r+o]=1,n.push(r+o));const s=[0,0,0,0,0,0];for(;n.length;){const o=n.pop();zs(e,o,s);for(const a of s)a>=0&&!t[a]&&e.mat[a]!==Xt&&(t[a]=1,n.push(a))}return t}function mo(e,t,n,i){const r=[],s=[0,0,0,0,0,0];for(let o=0;o<e.mat.length;o++){if(t[o]||e.mat[o]===Xt||n&&n[o]!==i)continue;const a=[],l=[o];for(t[o]=1;l.length;){const c=l.pop();a.push(c),zs(e,c,s);for(const h of s)h>=0&&!t[h]&&e.mat[h]!==Xt&&(!n||n[h]===i)&&(t[h]=1,l.push(h))}r.push(a)}return r}function hE(e,t){const n=[],i=[0,0,0,0,0,0],r=new Uint8Array(e.mat.length);for(let s=0;s<e.mat.length;s++){if(!t[s]||r[s])continue;const o=[],a=[s];for(r[s]=1;a.length;){const l=a.pop();o.push(l),zs(e,l,i);for(const c of i)c>=0&&t[c]&&!r[c]&&(r[c]=1,a.push(c))}n.push(o)}return n}function Co(e,t,n=0){if(t.length<4*Ro||n>=4)return[t];const i=e.nx*e.ny;let r=e.nx,s=e.ny,o=e.nz,a=-1,l=-1,c=-1;for(const b of t){const E=b%e.nx,T=Math.floor(b/e.nx)%e.ny,S=Math.floor(b/i);E<r&&(r=E),T<s&&(s=T),S<o&&(o=S),E>a&&(a=E),T>l&&(l=T),S>c&&(c=S)}const h=a-r+1,u=l-s+1,f=c-o+1,d=new Uint8Array(h*u),g=new Uint8Array(h*f),x=new Uint8Array(u*f);for(const b of t){const E=b%e.nx-r,T=Math.floor(b/e.nx)%e.ny-s,S=Math.floor(b/i)-o;d[E+h*T]=1,g[E+h*S]=1,x[T+u*S]=1}const m=b=>{let E=0;for(let T=0;T<b.length;T++)E+=b[T];return E/b.length};if(Math.min(m(d),m(g),m(x))>=KS)return[t];const p=h>=u&&h>=f?0:u>=f?1:2,M=p===0?r+h/2:p===1?s+u/2:o+f/2,y=[],v=[];for(const b of t)((p===0?b%e.nx:p===1?Math.floor(b/e.nx)%e.ny:Math.floor(b/i))+.5<M?y:v).push(b);const _=[];for(const b of[y,v])for(const E of jm(e,b))_.push(...Co(e,E,n+1));return _}function jm(e,t){const n=[],i=[0,0,0,0,0,0],r=new Set(t),s=new Set;for(const o of[...t].sort((a,l)=>a-l)){if(s.has(o))continue;const a=[],l=[o];for(s.add(o);l.length;){const c=l.pop();a.push(c),zs(e,c,i);for(const h of i)h>=0&&r.has(h)&&!s.has(h)&&(s.add(h),l.push(h))}n.push(a)}return n}function as(e,t,n,i,r){let s=t.nx,o=t.ny,a=t.nz,l=-1,c=-1,h=-1;const u=t.nx*t.ny;for(const D of i){const G=D%t.nx,X=Math.floor(D/t.nx)%t.ny,W=Math.floor(D/u);G<s&&(s=G),X<o&&(o=X),W<a&&(a=W),G>l&&(l=G),X>c&&(c=X),W>h&&(h=W)}const f=l-s+1,d=c-o+1,g=h-a+1,x=new Uint8Array(f*d*g),m=new Uint8Array(f*d*g),p=[0,0,0,0,0,0];let M=0,y=0,v=0,_=0;for(const D of i){const G=D%t.nx,X=Math.floor(D/t.nx)%t.ny,W=Math.floor(D/u),Z=t.mat[D],nt=G-s+f*(X-o+d*(W-a));x[nt]=Z,m[nt]=t.ext[D];const V=ln[Z]?.density??1,[$,Q,tt]=r(G,X,W);M+=V,y+=$*V,v+=Q*V,_+=tt*V,p[Z]+=1}const b=y/M,E=v/M,T=_/M,S=t.cell;let w=0,A=0,C=0;for(const D of i){const G=D%t.nx,X=Math.floor(D/t.nx)%t.ny,W=Math.floor(D/u),Z=ln[t.mat[D]]?.density??1,[nt,V,$]=r(G,X,W),Q=nt-b,tt=V-E,Y=$-T;w+=Z*(tt*tt+Y*Y),A+=Z*(Q*Q+Y*Y),C+=Z*(Q*Q+tt*tt)}const R=M*S*S/6,I=S*S*S,[N,F,H]=r(s,o,a);let U=1,B=-1;for(let D=1;D<p.length;D++)p[D]>B&&(B=p[D],U=D);return{id:e.nextChunkId++,bid:n,cell:S,nx:f,ny:d,nz:g,mat:x,ext:m,lx:N-S/2-b,ly:F-S/2-E,lz:H-S/2-T,x:b,y:E,z:T,bx:b,by:E,bz:T,n:i.length,n0:i.length,brittle:ln[U].brittle,gen:0,asleep:!1,scored:!1,impact:0,conflictTicks:0,hinge:null,vx:0,vy:0,vz:0,qx:0,qy:0,qz:0,qw:1,wx:0,wy:0,wz:0,mass:M*I,radius:.5*Math.hypot(f*S,d*S,g*S),ix:(w+R)*I,iy:(A+R)*I,iz:(C+R)*I,jolt:0,age:0,still:0,hits:0,onPiece:!1,ztop:NaN,byaw:0,grindCool:0,onto:t.onto??0}}const go=e=>(t,n,i)=>[e.ox+(t+.5)*e.cell,e.oy+(n+.5)*e.cell,e.oz+(i+.5)*e.cell];function xo(e,t){const n=t.yaw??0;if(!n)return e;const i=Math.cos(n),r=Math.sin(n),s=e.x*i-e.y*r,o=e.x*r+e.y*i;return e.x=s,e.y=o,e.bx=s,e.by=o,e.qx=0,e.qy=0,e.qz=Math.sin(n/2),e.qw=Math.cos(n/2),e.byaw=n,e}function ro(e,t,n,i){const r=e.byaw??0;if(!r)return[e.bx+t,e.by+n,e.bz+i];const s=Math.cos(r),o=Math.sin(r);return[e.bx+t*s-n*o,e.by+t*o+n*s,e.bz+i]}function Ns(e,t){for(const n of t)e.mat[n]=Xt,e.alive--}function Du(e,t,n,i,r){const s=cE(t),o=mo(t,s),a={cells:[],pts:0},l=[],c=[];for(const h of o)for(const u of(t.panel?uE(t,h):[h]).flatMap(f=>Co(t,f))){if(u.length<Wl){for(const M of u)a.pts+=ln[t.mat[M]]?.score??0,a.cells.push(M);Ns(t,u);continue}const f=xo(as(e,t,n,u,go(t)),t);Ns(t,u);for(const M of u)c.push(M);let d=i-f.x,g=r-f.y;const x=Math.hypot(d,g)||1;d/=x,g/=x;const m=f.nz*f.cell,p=.35*(Math.min(.9,.25+m/200)*Math.min(1,x/(m*.5+1))+.15);f.vx=d*.6,f.vy=g*.6,f.wx=-g*p,f.wy=d*p,l.push(f)}return{chunks:l,crumbs:a,left:c}}function uE(e,t){const n=new Map;for(const r of t){const s=Math.floor((r%e.nx+.5)*e.cell/e.panel);let o=n.get(s);o||n.set(s,o=[]),o.push(r)}const i=[];for(const r of n.values())for(const s of jm(e,r))i.push(s);return i}const fE=[0,1,4,3,6,2],ul=10,dE=5,pE=4,mE=12,Np=1.2;function gE(e,t,n,i,r,s,o,a=1){const l={cells:[],pts:0},c=[],h=[];if(!t.reach0||!t.reach||t.reach.length!==t.mat.length)return{chunks:c,crumbs:l,left:h};i=Math.max(0,i-ul),r=Math.max(0,r-ul),s=Math.min(t.nx-1,s+ul),o=Math.min(t.ny-1,o+ul),Mf(t,t.reach,i,r,s,o);const{nx:u,ny:f,nz:d}=t,g=u*f,x=uc(n),m=dE*t.cell*a,p=go(t),M=t.yaw??0,y=(A,C,R)=>{const[I,N,F]=p(A,C,R);if(!M)return[I,N,F];const H=Math.cos(M),U=Math.sin(M);return[I*H-N*U,I*U+N*H,F]},v=new Set;for(let A=0;A<d;A++)for(let C=r;C<=o;C++)for(let R=i;R<=s;R++){const I=R+u*(C+f*A),N=t.mat[I];if(N===Xt)continue;const F=t.reach[I],H=t.reach0[I];if(F>=wi||H>=wi||F<=H+(fE[N]??1)*Ke.span)continue;const[U,B,D]=y(R,C,A);v.add(fo(U,B,D,m,x))}if(!v.size)return{chunks:c,crumbs:l,left:h};const _=new Int32Array(t.mat.length).fill(-1),b=new Map;for(let A=0;A<d;A++)for(let C=r;C<=o;C++)for(let R=i;R<=s;R++){const I=R+u*(C+f*A);if(t.mat[I]===Xt||t.reach[I]===0||t.reach[I]<=t.reach0[I])continue;const[N,F,H]=y(R,C,A),U=fo(N,F,H,m,x);if(!v.has(U))continue;let B=b.get(U);B===void 0&&b.set(U,B=b.size),_[I]=B}const E=new Uint8Array(t.mat.length),T=[0,0,0,0,0,0],S=[];for(let A=0;A<b.size;A++)for(const C of mo(t,E,_,A))for(const R of Co(t,C))S.push({comp:R,want:A});const w=new Set(S.filter(A=>A.comp.length>=pE).sort((A,C)=>C.comp.length-A.comp.length).slice(0,mE));for(const A of S)if(!w.has(A)){for(const C of A.comp)l.pts+=ln[t.mat[C]]?.score??0,l.cells.push(C);Ns(t,A.comp)}for(const A of S){if(!w.has(A))continue;const{comp:C,want:R}=A;let I=0,N=0,F=0,H=0;for(const B of C){zs(t,B,T);for(const D of T)if(D>=0&&t.mat[D]!==Xt&&_[D]!==R){const[G,X,W]=p(D%u,Math.floor(D/u)%f,Math.floor(D/g));I+=G,N+=X,F+=W,H++}}const U=as(e,t,n,C,p);if(H){let B=U.x-I/H,D=U.y-N/H,G=U.z-F/H;const X=Math.hypot(B,D,G)||1;B/=X,D/=X,G/=X;const W=Math.hypot(B,D)||1;U.vx=B/W*Np,U.vy=D/W*Np,U.vz=0,U.wx=-D*.4,U.wy=B*.4}if(xo(U,t),M){const B=Math.cos(M),D=Math.sin(M),G=U.vx*B-U.vy*D,X=U.vx*D+U.vy*B;U.vx=G,U.vy=X;const W=U.wx*B-U.wy*D,Z=U.wx*D+U.wy*B;U.wx=W,U.wy=Z}Ns(t,C);for(const B of C)h.push(B);c.push(U)}return{chunks:c,crumbs:l,left:h}}const xE=3.5,vE=7,yE=1,dh=3,ME=2;function _E(e,t,n,i,r,s,o,a,l,c){const{keep:h,coarse:u=1,crush:f}=c,d={cells:[],pts:0},g=[],x=[],m=[],p={chunks:x,crumbs:d,left:m,crumbMats:g,crushed:0,small:0,over:0,spared:0},M=t.yaw??0,[y,v]=M?zi(M,i,r):[i,r],{nx:_,ny:b,nz:E,cell:T}=t,S=Math.max(vE,xE*T,c.spacing??0)*u,w=uc(n),A=go(t),C=Math.cos(M),R=Math.sin(M),I=[0,0,0],N=(Y,rt,pt,O)=>{const[gt,_t,yt]=A(Y,rt,pt);return Nm(gt*C-_t*R,gt*R+_t*C,yt,S,w,O)},F=Y=>Math.floor((Y-t.ox)/T),H=Y=>Math.floor((Y-t.oy)/T),U=Y=>Math.floor((Y-t.oz)/T),B=new Map,D=new Set;{const Y=Math.max(0,F(y-o)),rt=Math.min(_-1,F(y+o)),pt=Math.max(0,H(v-o)),O=Math.min(b-1,H(v+o)),gt=l?Math.max(0,U(s-o)):0,_t=Math.min(E-1,U(l?s+o:a));for(let yt=gt;yt<=_t;yt++)for(let dt=pt;dt<=O;dt++)for(let kt=Y;kt<=rt;kt++){const xt=kt+_*(dt+b*yt);if(t.mat[xt]===Xt)continue;const[Rt,$t,Wt]=A(kt,dt,yt),k=Rt-y,P=$t-v,J=l?Wt-s:0;if(k*k+P*P+J*J>o*o)continue;D.add(xt);const at=N(kt,dt,yt,I);B.has(at)||B.set(at,[I[0]*C+I[1]*R,-I[0]*R+I[1]*C,I[2]])}}if(!B.size)return p;const G=new Map,X=new Map,W=new Set,Z=yE*S;for(const[Y,rt,pt]of B.values()){const O=Math.max(0,F(Y-Z)),gt=Math.min(_-1,F(Y+Z)),_t=Math.max(0,H(rt-Z)),yt=Math.min(b-1,H(rt+Z)),dt=Math.max(0,U(pt-Z)),kt=Math.min(E-1,U(pt+Z));for(let xt=dt;xt<=kt;xt++)for(let Rt=_t;Rt<=yt;Rt++)for(let $t=O;$t<=gt;$t++){const Wt=$t+_*(Rt+b*xt);if(t.mat[Wt]===Xt||W.has(Wt))continue;W.add(Wt);const[k,P,J]=A($t,Rt,xt);if((k-Y)**2+(P-rt)**2+(J-pt)**2>Z*Z)continue;const at=N($t,Rt,xt);if(!B.has(at))continue;if(f&&f(k*C-P*R,k*R+P*C,J)){d.pts+=ln[t.mat[Wt]]?.score??0,d.cells.push(Wt),g.push(t.mat[Wt]),t.mat[Wt]=Xt,t.alive--,p.crushed++;continue}let ft=X.get(at);ft===void 0&&X.set(at,ft=X.size),G.set(Wt,ft)}}const nt=[],V=[0,0,0,0,0,0],$=new Set;for(const[Y,rt]of G){if($.has(Y))continue;const pt=[Y];$.add(Y);for(let O=0;O<pt.length;O++){zs(t,pt[O],V);for(const gt of V)gt>=0&&!$.has(gt)&&G.get(gt)===rt&&($.add(gt),pt.push(gt))}for(const O of Co(t,pt))nt.push(O)}const Q=Y=>Y.some(rt=>D.has(rt)),tt=new Set(nt.filter(Y=>Y.length>=dh).sort((Y,rt)=>(Q(rt)?1:0)-(Q(Y)?1:0)||rt.length-Y.length).slice(0,Math.max(0,h)));for(const Y of nt)if(!tt.has(Y)){if(!Q(Y)||l&&Y.length>=dh){p.spared+=Y.length;continue}Y.length<dh?p.small+=Y.length:p.over+=Y.length;for(const rt of Y)d.pts+=ln[t.mat[rt]]?.score??0,d.cells.push(rt),g.push(t.mat[rt]);Ns(t,Y)}for(const Y of nt){if(!tt.has(Y))continue;const rt=as(e,t,n,Y,A);let pt=rt.x-y,O=rt.y-v;const gt=Math.hypot(pt,O)||1;pt/=gt,O/=gt;const _t=ME*re(e,.6,1.2);if(rt.vx=pt*_t,rt.vy=O*_t,rt.vz=0,rt.wx=-O*.6+re(e,-.3,.3),rt.wy=pt*.6+re(e,-.3,.3),xo(rt,t),M){const yt=rt.vx*C-rt.vy*R,dt=rt.vx*R+rt.vy*C;rt.vx=yt,rt.vy=dt;const kt=rt.wx*C-rt.wy*R,xt=rt.wx*R+rt.wy*C;rt.wx=kt,rt.wy=xt}Ns(t,Y);for(const yt of Y)m.push(yt);x.push(rt)}return p}function bE(e,t,n){const i=e.yaw??0;i&&t!==void 0&&n!==void 0&&([t,n]=zi(i,t,n));const r=wE(e,t,n);if(!i)return r;const[s,o]=po(i,r.px,r.py),[a,l]=po(i,r.dx,r.dy);return{...r,px:s,py:o,dx:a,dy:l}}function wE(e,t,n){const i={unstable:!1,crush:!1,dx:0,dy:0,px:0,py:0},r=e.nx*e.ny,s=e.cell;let o=0,a=0,l=0,c=0,h=0,u=0;const f=[];for(let R=0;R<e.mat.length;R++){const I=e.mat[R];if(I===Xt)continue;const N=R%e.nx,F=Math.floor(R/e.nx)%e.ny,H=Math.floor(R/r),U=ln[I]?.density??1;o+=U,a+=(N+.5)*U,l+=(F+.5)*U,(e.feet?e.feet[R]:H===e.zb)&&(f.push(R),c++,h+=N+.5,u+=F+.5)}if(o===0)return i;if(e.hung)return c===0?{...i,crush:!0}:i;if(c===0||c<e.base*aE)return{...i,crush:!0};const d=a/o,g=l/o,x=h/c,m=u/c,p=c<e.base*lE(e);if(p&&e.drop)return{...i,crush:!0};let M=d-x,y=g-m,v=Math.hypot(M,y);const _=v>=.05;if(p)M=e.nx/2-x,y=e.ny/2-m,v=Math.hypot(M,y),v<.3&&t!==void 0&&n!==void 0&&(M=(t-e.ox)/s-x,y=(n-e.oy)/s-m,v=Math.hypot(M,y)),v<.05&&(M=_?d-x:1,y=_?g-m:0,v=Math.hypot(M,y));else if(!_)return i;M/=v,y/=v;const b=_?Math.hypot(d-x,g-m):0;let E=-1/0;for(const R of f){const I=R%e.nx,N=Math.floor(R/e.nx)%e.ny,F=(I+.5-x)*M+(N+.5-m)*y;F>E&&(E=F)}const T=E+.5,S=p||b>T*(1-oE);let w=0,A=0,C=0;for(const R of f){const I=R%e.nx,N=Math.floor(R/e.nx)%e.ny;(I+.5-x)*M+(N+.5-m)*y>=E-.51&&(w+=I+.5,A+=N+.5,C++)}return{unstable:S,crush:!1,dx:M,dy:y,px:e.ox+(w/C+M*.5)*s,py:e.oy+(A/C+y*.5)*s}}function SE(e,t,n,i){const r={chunks:[],crumbs:{cells:[],pts:0},left:[]};if(t.alive<Wl)return r;const s=t.oz+t.zb*t.cell,o=t.yaw??0,[a,l]=o?zi(o,i.dx,i.dy):[i.dx,i.dy],c=t.nx*t.ny,h=mo(t,new Uint8Array(t.mat.length));for(const f of h){if(f.length<Wl){for(const b of f)r.crumbs.pts+=ln[t.mat[b]]?.score??0,r.crumbs.cells.push(b);continue}let d=i.px,g=i.py;if(h.length>1){let b=-1/0,E=0,T=0,S=0;for(const w of f){if(!(t.feet?t.feet[w]:Math.floor(w/c)===t.zb))continue;const A=(w%t.nx+.5)*a+(Math.floor(w/t.nx)%t.ny+.5)*l;A>b+.51&&(b=A,E=0,T=0,S=0),A>=b-.51&&(E+=w%t.nx+.5,T+=Math.floor(w/t.nx)%t.ny+.5,S++,A>b&&(b=A))}if(S){const w=t.ox+(E/S+a*.5)*t.cell,A=t.oy+(T/S+l*.5)*t.cell;[d,g]=o?po(o,w,A):[w,A]}}const x=xo(as(e,t,n,f,go(t)),t),m=RE(t,f),p=m.length>1?m.map(b=>xo(as(e,t,n,b,go(t)),t)):[x],M=x,y=(M.x-d)*i.dx+(M.y-g)*i.dy,v=.03*Math.hypot(M.x-d,M.y-g,M.z-s);y<v&&(d+=(y-v)*i.dx,g+=(y-v)*i.dy);const _=p.length>1?EE(M,d,g,s):null;for(const b of p)b.hinge={px:d,py:g,pz:s,dx:i.dx,dy:i.dy,rx:b.x-d,ry:b.y-g,rz:b.z-s,theta:0,omega:Ym,back:0,load:_,joint:b!==p[0]?1:0},r.chunks.push(b)}const u=[];for(let f=0;f<t.mat.length;f++)t.mat[f]!==Xt&&u.push(f);return Ns(t,u),r}function Km(e,t){const n=e.nz*e.cell,i=Math.max(e.nx,e.ny)*e.cell;return t*t+(n*n+i*i)/12}function EE(e,t,n,i){const r=e.x-t,s=e.y-n,o=e.z-i;return{rx:r,ry:s,rz:o,inertia:Km(e,Math.hypot(r,s,o))}}const TE=.75,AE=2,Fp=40,Op=12;function RE(e,t){if(e.hung||e.drop||t.length<Fp+Op)return[t];const n=e.nx*e.ny,i=new Int32Array(e.nz+1),r=Array.from({length:e.nz},()=>[1e9,-1,1e9,-1]);for(const u of t){const f=Math.floor(u/n),d=u%e.nx,g=Math.floor(u/e.nx)%e.ny,x=r[f];i[f]++,d<x[0]&&(x[0]=d),d>x[1]&&(x[1]=d),g<x[2]&&(x[2]=g),g>x[3]&&(x[3]=g)}const s=r.map(u=>u[1]<0?0:(u[1]-u[0]+1)*(u[3]-u[2]+1)),o=s.slice();for(let u=e.nz-2;u>=0;u--)o[u]=Math.max(o[u],o[u+1]);const a=[];for(let u=1,f=0;u<e.nz;u++){if(f+=i[u-1],f<Fp||t.length-f<Op||!s[u-1])continue;const d=o[u]/s[u-1];d<TE&&a.push({z:u,by:(1-d)*Math.sqrt((t.length-f)/t.length)})}if(!a.length)return[t];const l=[],c=Math.max(4,e.nz/7);for(const u of a.sort((f,d)=>d.by-f.by||f.z-d.z))l.length<AE&&l.every(f=>Math.abs(f-u.z)>=c)&&l.push(u.z);l.sort((u,f)=>u-f);const h=Array.from({length:l.length+1},()=>[]);for(const u of t){const f=Math.floor(u/n);let d=0;for(;d<l.length&&f>=l[d];)d++;h[d].push(u)}return h.filter(u=>u.length)}function CE(e,t,n,i){const r=xo(as(e,t,n,i.cells,go(t)),t),s=t.yaw??0;r.onto=1;let[o,a]=s?po(s,i.px,i.py):[i.px,i.py];const[l,c]=s?po(s,i.dx,i.dy):[i.dx,i.dy],h=t.oz+i.z*t.cell,u=(r.x-o)*l+(r.y-a)*c,f=.03*Math.hypot(r.x-o,r.y-a,r.z-h);return u<f&&(o+=(u-f)*l,a+=(u-f)*c),r.hinge={px:o,py:a,pz:h,dx:l,dy:c,rx:r.x-o,ry:r.y-a,rz:r.z-h,theta:0,omega:Ym,back:0,load:null,joint:0},Ns(t,i.cells),{chunks:[r],crumbs:{cells:[],pts:0},left:i.cells}}function Zm(e,t,n,i,r,s,o){const a=2*(t*o-n*s),l=2*(n*r-e*o),c=2*(e*s-t*r);return[r+i*a+(t*c-n*l),s+i*l+(n*a-e*c),o+i*c+(e*l-t*a)]}function vo(e,t,n,i){return Zm(e.qx,e.qy,e.qz,e.qw,t,n,i)}function dc(e,t,n,i){return Zm(-e.qx,-e.qy,-e.qz,e.qw,t,n,i)}const fl=[0,0,0];function Bp(e,t,n,i,r,s,o,a){const l=2*(t*o-n*s),c=2*(n*r-e*o),h=2*(e*s-t*r);a[0]=r+i*l+(t*h-n*c),a[1]=s+i*c+(n*l-e*h),a[2]=o+i*h+(e*c-t*l)}function ta(e,t,n,i,r){const s=.4*e.mass*e.radius*e.radius;return Bp(-e.qx,-e.qy,-e.qz,e.qw,t,n,i,fl),Bp(e.qx,e.qy,e.qz,e.qw,fl[0]/(e.ix||s),fl[1]/(e.iy||s),fl[2]/(e.iz||s),r),r}const Uu=[0,0,0],Jm=[0,0,0];function Al(e,t,n,i,r,s,o){const a=Math.cos(i),l=Math.sin(i),c=e*r+t*s+n*o;return[r*a+(t*o-n*s)*l+e*c*(1-a),s*a+(n*r-e*o)*l+t*c*(1-a),o*a+(e*s-t*r)*l+n*c*(1-a)]}function PE(e,t){const{wx:n,wy:i,wz:r}=e,s=n*t*.5,o=i*t*.5,a=r*t*.5,{qx:l,qy:c,qz:h,qw:u}=e,f=u*s+c*a-h*o+l,d=u*o+h*s-l*a+c,g=u*a+l*o-c*s+h,x=u-(l*s+c*o+h*a),m=Math.hypot(f,d,g,x)||1;e.qx=f/m,e.qy=d/m,e.qz=g/m,e.qw=x/m}function Ni(e,t,n,i){const r=e.lx+(t+.5)*e.cell,s=e.ly+(n+.5)*e.cell,o=e.lz+(i+.5)*e.cell,[a,l,c]=vo(e,r,s,o);return[e.x+a,e.y+l,e.z+c]}const $r=[];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)(n||t||e)&&$r.push([n,t,e]);function Ua(e){if(e.cc)return e.cc;const t=[e.nx,e.ny,e.nz],n=e.nx>=e.ny&&e.nx>=e.nz?0:e.ny>=e.nz?1:2,i=t[n],r=Math.max(1,Math.min(...t.filter((u,f)=>f!==n))),s=Math.max(1,Math.min(6,Math.round(i/Math.max(3,r*1.5)))),o=new Float64Array(s*$r.length).fill(-1/0),a=new Int32Array(s*$r.length).fill(-1),l=[0,0,0];for(let u=0;u<e.mat.length;u++){if(e.mat[u]===Xt)continue;l[0]=u%e.nx,l[1]=Math.floor(u/e.nx)%e.ny,l[2]=Math.floor(u/(e.nx*e.ny));const f=Math.min(s-1,Math.floor(l[n]*s/i));for(let d=0;d<$r.length;d++){const g=$r[d],x=g[0]*l[0]+g[1]*l[1]+g[2]*l[2],m=f*$r.length+d;x>o[m]&&(o[m]=x,a[m]=u)}}const c=new Set,h=[];for(const u of a)u<0||c.has(u)||(c.add(u),h.push(u%e.nx,Math.floor(u/e.nx)%e.ny,Math.floor(u/(e.nx*e.ny))));return h.length===0&&h.push(0,0,0),e.cc=new Int32Array(h),e.cc}const IE=1.5;function Hp(e){return(6+(1-e.brittle)*10)*LE(e)}function LE(e){const t=1-2*(e.qx*e.qx+e.qy*e.qy),n=Math.min(1,Math.max(0,(1-t)/.5));return 1-(1-Ke.wet)*n*n*(3-2*n)}function DE(e,t,n){const i=e.hinge,r=-i.dy,s=i.dx,o=or,a=i.load??null,[l,c]=a?Al(r,s,0,i.theta,a.rx,a.ry,a.rz):Al(r,s,0,i.theta,i.rx,i.ry,i.rz),h=l*i.dx+c*i.dy,u=a?Math.hypot(a.rx,a.ry,a.rz):Math.hypot(i.rx,i.ry,i.rz),f=a?a.inertia:Km(e,u),d=Zn*Math.max(h,.03*u)/f;i.omega+=d*o,i.theta,i.theta+=i.omega*o;const g=-i.dy,x=i.dx,[m,p,M]=Al(g,x,0,i.theta,i.rx,i.ry,i.rz);e.x=i.px+m,e.y=i.py+p,e.z=i.pz+M,UE(e,g,x,i.theta),e.wx=g*i.omega,e.wy=x*i.omega,e.wz=0,e.vx=e.wy*M-e.wz*p,e.vy=e.wz*m-e.wx*M,e.vz=e.wx*p-e.wy*m;let y=!1;const v=Ua(e);ts.length=0;for(let _=0;_<v.length;_+=3){const b=v[_],E=v[_+1],T=v[_+2],[S,w,A]=Ni(e,b,E,T);if(i.theta>.25&&A<t(S,w)+e.cell*.5&&(i.theta>iE||Math.hypot(S-i.px,w-i.py,A-i.pz)>.5*e.nz*e.cell)&&(y=!0),i.theta*Math.hypot(S-i.px,w-i.py,A-i.pz)<e.cell)continue;const C=n.solidAt(S,w,A,e.onto?"":e.bid);C&&n.hit(C,S,w,A,e.cell*2.2,e.n,i.omega*Math.hypot(S-i.px,w-i.py,A-i.pz)),!e.grindCool&&(C||n.body(S,w,A))&&ts.push(S,w,A)}if(a&&i.theta>rE&&(i.load=null,i.joint)){e.hinge=null,e.hits=0,e.age=3;return}(i.theta>nE||y||e.onto&&i.theta>sE)&&(e.hinge=null,e.hits=0)}const ts=[];function UE(e,t,n,i){const r=Math.sin(i/2),s=Math.cos(i/2),o=t*r,a=n*r,l=(e.byaw??0)/2,c=Math.sin(l),h=Math.cos(l);e.qx=o*h+a*c,e.qy=a*h-o*c,e.qz=s*c,e.qw=s*h}const dl=[0,0,1];function zE(e,t,n,i){const r=(tt,Y)=>t.at(tt,Y),s=or,o=or/he;if(e.age+=o,e.impact=0,e.grindCool>0&&(e.grindCool=Math.max(0,e.grindCool-o)),e.hinge)return DE(e,r,n),{r:"flying",x:e.x,y:e.y,z:e.z,...ts.length&&!e.grindCool?{struck:ts.slice()}:{}};e.ztop!==e.ztop&&(e.ztop=e.z+(e.vx*e.vx+e.vy*e.vy+e.vz*e.vz)/(2*Zn)+e.cell*.5),e.vz-=Zn*s;const a=Math.hypot(e.vx,e.vy,e.vz);if(a>Dp){const tt=Dp/a;e.vx*=tt,e.vy*=tt,e.vz*=tt}e.x+=e.vx*s,e.y+=e.vy*s,e.z+=e.vz*s,e.ztop=Math.min(e.ztop,e.z+(e.vx*e.vx+e.vy*e.vy+e.vz*e.vz)/(2*Zn)+e.cell*.5),PE(e,s);const l=zn===1?.995:.995**zn,c=zn===1?.92:.92**zn,h=zn===1?.97:.97**zn,u=zn===1?0:Zn*(or-or/zn);e.wx*=l,e.wy*=l,e.wz*=l;const f=1/Math.max(1,e.mass);let d=0,g=!1,x=0,m=0,p=0,M=0,y=0,v=0,_=0,b=0,E=0,T=0,S=!1;const w=[];let A=0,C=0,R=0,I=0,N=0,F=0,H=!1,U=1,B=0,D=0;const G=n.bodyV?.[0]??0,X=n.bodyV?.[1]??0,W=!e.grindCool&&e.n>=zS&&e.radius>FS*(n.bodyR??0);ts.length=0;const Z=Ua(e);for(let tt=0;tt<Z.length;tt+=3){const Y=Z[tt],rt=Z[tt+1],pt=Z[tt+2],[O,gt,_t]=Ni(e,Y,rt,pt),yt=n.body(O,gt,_t);if(yt){if(!H){let q=0,ht=0;n.bodyAxis&&(q=e.x-n.bodyAxis[0],ht=e.y-n.bodyAxis[1]);let ut=Math.hypot(q,ht);ut<.2&&(q=yt[0],ht=yt[1],ut=Math.hypot(q,ht)),ut<1e-6&&(q=1,ht=0,ut=1),U=q/ut,B=ht/ut}const Lt=U,Mt=B,Ut=yt[3];H=!0,Ut>I&&(I=Ut,N=Lt,F=Mt);const Dt=O-e.x,mt=gt-e.y,At=_t-e.z,Gt=e.vx+(e.wy*At-e.wz*mt),zt=e.vy+(e.wz*Dt-e.wx*At),Et=Math.max(0,G*Lt+X*Mt)+(yt[2]>0?IE:0),Vt=Gt*Lt+zt*Mt;if(W&&Et-Vt>NS&&ts.length<30&&ts.push(O,gt,_t),Vt<Et){const q=-At*Mt,ht=At*Lt,ut=Dt*Mt-mt*Lt,wt=ta(e,q,ht,ut,Uu),ct=(Et-Vt)/(f+q*wt[0]+ht*wt[1]+ut*wt[2]);e.vx+=ct*Lt*f,e.vy+=ct*Mt*f,e.wx+=wt[0]*ct,e.wy+=wt[1]*ct,e.wz+=wt[2]*ct}continue}let dt=r(O,gt)+e.cell*.5-_t;if(dt>0&&t.bed){const Lt=t.bed(O,gt)+e.cell*.25-_t;Lt>D&&(D=Lt)}let kt=null,xt=0,Rt=0,$t=1;if(dt>0?(g=!0,M+=O,y+=gt,v++,t.normal(O,gt,dl),xt=dl[0],Rt=dl[1],$t=dl[2],$t>=ZS&&(_+=0,b+=0,E+=dt,T++,S=!0),dt*=$t):(kt=n.solidAt(O,gt,_t,e.onto?"":e.bid),kt&&(n.solidAt(O,gt,_t+e.cell,e.onto?"":e.bid)?(w.push(Y+e.nx*(rt+e.ny*pt)),A+=O,C+=gt,R+=_t):g=!0,dt=e.cell*.5)),dt<=0)continue;d++,x+=O,m+=gt,p+=_t,S?S=!1:(_+=xt*dt,b+=Rt*dt,E+=$t*dt,T++);const Wt=O-e.x,k=gt-e.y,P=_t-e.z,J=e.vx+(e.wy*P-e.wz*k),at=e.vy+(e.wz*Wt-e.wx*P),ft=e.vz+(e.wx*k-e.wy*Wt),ot=J*xt+at*Rt+ft*$t;if(ot<0){-ot-u>e.impact&&(e.impact=-ot-u);const Lt=k*$t-P*Rt,Mt=P*xt-Wt*$t,Ut=Wt*Rt-k*xt,Dt=ta(e,Lt,Mt,Ut,Uu),mt=-1.06*ot/(f+Lt*Dt[0]+Mt*Dt[1]+Ut*Dt[2]);e.vx+=mt*xt*f,e.vy+=mt*Rt*f,e.vz+=mt*$t*f,e.wx+=Dt[0]*mt,e.wy+=Dt[1]*mt,e.wz+=Dt[2]*mt;const At=J-ot*xt,Gt=at-ot*Rt,zt=ft-ot*$t,Et=Math.hypot(At,Gt,zt);if(Et>1e-4){const Vt=At/Et,q=Gt/Et,ht=zt/Et,ut=k*ht-P*q,wt=P*Vt-Wt*ht,ct=Wt*q-k*Vt,lt=ta(e,ut,wt,ct,Jm),Tt=Math.min(Et/(f+ut*lt[0]+wt*lt[1]+ct*lt[2]),$m*mt);e.vx-=Tt*Vt*f,e.vy-=Tt*q*f,e.vz-=Tt*ht*f,e.wx-=lt[0]*Tt,e.wy-=lt[1]*Tt,e.wz-=lt[2]*Tt}}kt&&(n.hit(kt,O,gt,_t,e.cell*1.5,e.n,Math.max(0,-ot)),e.hits++)}const nt=d?{x:x/d,y:m/d,z:p/d}:{x:e.x,y:e.y,z:e.z};if(d&&e.vz>0){const tt=e.ztop-e.z,Y=tt>0?Math.sqrt(2*Zn*tt):0;e.vz>Y&&(e.vz=Y)}if(I>0){const tt=Math.min(I*.8,e.cell*.35)*Math.min(1,ql/e.n);e.x+=N*tt,e.y+=F*tt}if(e.onPiece&&(g=!0,d++,e.onPiece=!1),d){if(T){let tt=_/T,Y=b/T,rt=E/T;const pt=Math.hypot(tt,Y,rt),O=e.cell*.25;pt>O&&(tt*=O/pt,Y*=O/pt,rt*=O/pt);const gt=rt>0?Math.min(rt,Math.max(0,e.ztop-e.z,D)):rt,_t=Math.min(1,ql/e.n);let yt=tt,dt=Y;const kt=rt-gt;if(kt>.001){const Rt=e.x-nt.x,$t=e.y-nt.y,Wt=Math.hypot(Rt,$t);Wt>.001&&(yt+=Rt/Wt*kt,dt+=$t/Wt*kt)}if(v&&e.n>=Da){const Rt=Math.max(1,.5*Math.max(e.nx,e.ny)*e.cell),$t=Math.min(1,Math.hypot(M/v-e.x,y/v-e.y)/Rt);e.jolt=(e.jolt||0)+US*(Math.hypot(yt,dt)/or+Math.hypot(e.vx,e.vy))*(1-_t)*$t}e.x+=yt*_t,e.y+=dt*_t,e.z+=gt;const xt=Math.hypot(tt,Y,rt);if(xt>1e-6){const Rt=(e.vx*tt+e.vy*Y+e.vz*rt)/xt;Rt<0&&(e.vx-=Rt*tt/xt,e.vy-=Rt*Y/xt,e.vz-=Rt*rt/xt)}}e.vx*=c,e.vy*=c,e.wx*=h,e.wy*=h,e.wz*=h}const V=e.gen<xa&&e.n>=ur.splitMin;if(e.conflictTicks=w.length?e.conflictTicks+1:0,w.length>=2||w.length&&e.conflictTicks>=2){const tt=w.length,Y={x:A/tt,y:C/tt,z:R/tt,inside:w};return e.n>=2*Ro?{r:"split",...Y}:{r:"crumble",...Y}}if(e.jolt=(e.jolt||0)*(zn===1?Pp:Pp**zn)+(d?e.impact:0),V&&d&&(e.impact>Hp(e)||e.jolt>DS*Hp(e)||e.hits>=eE))return{r:"split",...nt};const $=e.age<=fh||Ke.dry<=1?0:Math.min(1,(e.age-fh)/(QS-fh)),Q=Math.hypot(e.vx,e.vy,e.vz)<Up+(zp-Up)*$&&Math.hypot(e.wx,e.wy,e.wz)<.25+(tE-.25)*$;return e.still=d&&Q&&g&&!H?e.still+o:0,e.age>=Lu&&!(d&&g)?{r:"crumble",...nt}:e.still>=JS||e.age>=Lu&&d&&g&&Math.hypot(e.vx,e.vy,e.vz)<zp?(i.push({type:"chunkLanded",id:e.id,...nt}),{r:"sleep",...nt}):{r:"flying",...nt,...ts.length?{struck:ts.slice()}:{}}}function NE(e,t,n,i,r,s,o,a=1,l=0){const c=t.cell,[h,u,f]=dc(t,n-t.x,i-t.y,r-t.z),d=l>0?l:Math.max(1,Ke.pieces*Math.min(24,2+s*.4)/Math.max(1,a)/(1+t.gen)),g=uc(t.bid);let x=c*Math.max(1.2,Math.min(3,3-s*.1-t.gen*.4),Math.cbrt(3.2*t.n/d));const m=new Uint8Array(t.mat.length);if(o){const B=[0,0,0,0,0,0];for(const D of o){m[D]=1,zs(t,D,B);for(const G of B)G>=0&&(m[G]=1)}}const p=l>0?0:c*(.3+t.brittle*.9)*Ke.dust,M=new Int32Array(t.mat.length),y=[];let v=0,_=0;const b=[],E=B=>{const D=B%t.nx,G=Math.floor(B/t.nx)%t.ny,X=Math.floor(B/(t.nx*t.ny)),[W,Z,nt]=Ni(t,D,G,X);y.push(W,Z,nt,t.mat[B]),v+=ln[t.mat[B]]?.score??0,_++},T=Math.max(2,Math.ceil(d*1.5)),S=!o&&t.n>=HS,w=[t.nx,t.ny,t.nz].sort((B,D)=>B-D)[1]*c,A=Math.min(x,w),C=Math.max(1.5*c,VS*A),R=GS*A;let I=[],N=[],F=[];for(let B=0;B<4;B++,x*=1.6){M.fill(-2);const D=new Map,G=new Map;for(let W=0;W<t.mat.length;W++){if(t.mat[W]===Xt)continue;const nt=W%t.nx,V=Math.floor(W/t.nx)%t.ny,$=Math.floor(W/(t.nx*t.ny)),Q=t.lx+(nt+.5)*c,tt=t.ly+(V+.5)*c,Y=t.lz+($+.5)*c,rt=Math.hypot(Q-h,tt-u,Y-f);if(m[W]||rt<p){M[W]=-1;continue}const[pt,O,gt]=ro(t,Q,tt,Y);if(S&&rt<R){const dt=fo(pt,O,gt,C,g);let kt=G.get(dt);kt===void 0&&G.set(dt,kt=G.size),M[W]=Lp+kt;continue}const _t=fo(pt,O,gt,x,g);let yt=D.get(_t);yt===void 0&&D.set(_t,yt=D.size),M[W]=yt}const X=new Uint8Array(t.mat.length);I=[],N=[],F=[];for(let W=0;W<D.size;W++)for(const Z of mo(t,X,M,W))for(const nt of Co(t,Z,BS)){if(nt.length<Ro){for(const V of nt)N.push(V);continue}I.push(nt)}for(let W=0;W<G.size;W++)for(const Z of mo(t,X,M,Lp+W))F.push(Z);if(I.length<=T)break}for(let B=0;B<t.mat.length;B++)M[B]===-1&&E(B);for(const B of N)E(B);const H=B=>{const D=new Int32Array(t.mat.length).fill(-1);I.forEach((W,Z)=>{for(const nt of W)D[nt]=Z});const G=[0,0,0,0,0,0];let X=B;for(let W=0,Z=-1;X.length&&X.length!==Z;W++){Z=X.length;const nt=[];for(const V of X){let $=-1;for(const Q of V){zs(t,Q,G);for(const tt of G)if(tt>=0&&D[tt]>=0){$=D[tt];break}if($>=0)break}if($<0){nt.push(V);continue}for(const Q of V)I[$].push(Q),D[Q]=$}X=nt}for(const W of X)for(const Z of W)E(Z)};if(I.length>T){I.sort((D,G)=>G.length-D.length);const B=I.findIndex((D,G)=>G>=T&&D.length<Da);B>=0&&H(I.splice(B))}const U=Math.min(kS,Math.max(2,Math.round(d*.6)));F.sort((B,D)=>D.length-B.length);for(const B of F.filter((D,G)=>G<U&&D.length>=Ip))I.push(B);H(F.filter((B,D)=>!(D<U&&B.length>=Ip)));for(const B of I){const D=as(e,t,t.bid,B,(_t,yt,dt)=>[t.lx+(_t+.5)*c,t.ly+(yt+.5)*c,t.lz+(dt+.5)*c]),G=D.x,X=D.y,W=D.z;[D.bx,D.by,D.bz]=ro(t,G,X,W),D.byaw=t.byaw;const[Z,nt,V]=vo(t,G,X,W);D.x=t.x+Z,D.y=t.y+nt,D.z=t.z+V,D.qx=t.qx,D.qy=t.qy,D.qz=t.qz,D.qw=t.qw;const[$,Q]=vo(t,G-h,X-u,W-f),tt=Math.hypot($,Q),Y=tt>.001?0:re(e,0,Math.PI*2),rt=tt>.001?$/tt:Math.cos(Y),pt=tt>.001?Q/tt:Math.sin(Y),O=re(e,1,3)*(.5+t.brittle),gt=Ke.keep;D.vx=gt*(t.vx+(t.wy*V-t.wz*nt))+rt*O,D.vy=gt*(t.vy+(t.wz*Z-t.wx*V))+pt*O,D.vz=gt*(t.vz+(t.wx*nt-t.wy*Z)),D.wx=gt*t.wx+re(e,-.8,.8)*t.brittle,D.wy=gt*t.wy+re(e,-.8,.8)*t.brittle,D.wz=gt*t.wz+re(e,-.8,.8)*t.brittle,D.gen=B.length*2>t.n?t.gen:t.gen+1,D.scored=t.scored,b.push(D)}return{pieces:b,crumbs:y,pts:v,cells:_}}function FE(e,t,n,i,r=3){const s=t.cell,o=uc(t.bid),a=new Set;for(let g=0;g<n.length&&a.size<r;g+=3){const[x,m,p]=dc(t,n[g]-t.x,n[g+1]-t.y,n[g+2]-t.z),[M,y,v]=ro(t,x,m,p);a.add(fo(M,y,v,i,o))}const l=new Uint8Array(t.mat.length);let c=0;for(let g=0;g<t.mat.length;g++){if(t.mat[g]===Xt)continue;const x=g%t.nx,m=Math.floor(g/t.nx)%t.ny,p=Math.floor(g/(t.nx*t.ny)),[M,y,v]=ro(t,t.lx+(x+.5)*s,t.ly+(m+.5)*s,t.lz+(p+.5)*s);a.has(fo(M,y,v,i,o))&&(l[g]=1,c++)}const h=[],u=[];let f=0,d=0;if(!c||c>=t.n)return{pieces:h,crumbs:u,pts:f,cells:d};for(const g of hE(t,l))for(const x of Co(t,g)){if(x.length<Da)for(const m of x){const[p,M,y]=Ni(t,m%t.nx,Math.floor(m/t.nx)%t.ny,Math.floor(m/(t.nx*t.ny)));u.push(p,M,y,t.mat[m]),f+=ln[t.mat[m]]?.score??0,d++}else{const m=as(e,t,t.bid,x,(E,T,S)=>[t.lx+(E+.5)*s,t.ly+(T+.5)*s,t.lz+(S+.5)*s]),p=m.x,M=m.y,y=m.z;[m.bx,m.by,m.bz]=ro(t,p,M,y),m.byaw=t.byaw;const[v,_,b]=vo(t,p,M,y);m.x=t.x+v,m.y=t.y+_,m.z=t.z+b,m.qx=t.qx,m.qy=t.qy,m.qz=t.qz,m.qw=t.qw,m.vx=t.vx+(t.wy*b-t.wz*_),m.vy=t.vy+(t.wz*v-t.wx*b),m.vz=t.vz+(t.wx*_-t.wy*v),m.wx=t.wx,m.wy=t.wy,m.wz=t.wz,m.gen=t.gen+1,m.scored=t.scored,h.push(m)}for(const m of x)t.mat[m]=Xt,t.n--}return t.cc=void 0,{pieces:h,crumbs:u,pts:f,cells:d}}function Hs(e,t,n,i,r){e.asleep=!1,e.still=0,e.age=0,e.hits=0,e.hinge=null,e.conflictTicks=0,e.vx+=t,e.vy+=n,e.vz+=i;const s=e.z+e.cell*.5;e.ztop=(e.ztop===e.ztop?Math.min(e.ztop,s):s)+Math.max(0,e.vz)**2/(2*Zn),e.wx+=r,e.wy-=r*.7}const Dn=new Float64Array(24);function pl(e,t,n,i=!1){{const[ut,wt,ct]=dc(t,e.x-t.x,e.y-t.y,e.z-t.z),lt=t.cell,Tt=Math.max(t.lx-ut,0,ut-(t.lx+t.nx*lt)),Bt=Math.max(t.ly-wt,0,wt-(t.ly+t.ny*lt)),Zt=Math.max(t.lz-ct,0,ct-(t.lz+t.nz*lt));if(Tt*Tt+Bt*Bt+Zt*Zt>=e.radius*e.radius)return null}const r=Ua(e);let s=0,o=0,a=0,l=0,c=0,h=0,u=0,f=0;Dn.fill(0);const{qx:d,qy:g,qz:x,qw:m,cell:p}=e,M=-t.qx,y=-t.qy,v=-t.qz,_=t.qw,b=t.cell,E=p*.45,T=t.lx-E,S=t.lx+t.nx*b+E,w=t.ly-E,A=t.ly+t.ny*b+E,C=t.lz-E,R=t.lz+t.nz*b+E;let I,N,F;{const ut=e.vx-t.vx,wt=e.vy-t.vy,ct=e.vz-t.vz,lt=-t.qx,Tt=-t.qy,Bt=-t.qz,Zt=t.qw,ee=2*(Tt*ct-Bt*wt),Ze=2*(Bt*ut-lt*ct),qe=2*(lt*wt-Tt*ut);I=ut+Zt*ee+(Tt*qe-Bt*Ze),N=wt+Zt*Ze+(Bt*ee-lt*qe),F=ct+Zt*qe+(lt*Ze-Tt*ee)}const H=1/Math.max(.5,I),U=1/Math.max(.5,-I),B=1/Math.max(.5,N),D=1/Math.max(.5,-N),G=1/Math.max(.5,F),X=1/Math.max(.5,-F);for(let ut=0;ut<r.length;ut+=3){const wt=e.lx+(r[ut]+.5)*p,ct=e.ly+(r[ut+1]+.5)*p,lt=e.lz+(r[ut+2]+.5)*p;let Tt=2*(g*lt-x*ct),Bt=2*(x*wt-d*lt),Zt=2*(d*ct-g*wt);const ee=e.x+wt+m*Tt+(g*Zt-x*Bt),Ze=e.y+ct+m*Bt+(x*Tt-d*Zt),qe=e.z+lt+m*Zt+(d*Bt-g*Tt),wr=ee-t.x,si=Ze-t.y,Vs=qe-t.z;Tt=2*(y*Vs-v*si),Bt=2*(v*wr-M*Vs),Zt=2*(M*si-y*wr);const Ws=wr+_*Tt+(y*Zt-v*Bt),qs=si+_*Bt+(v*Tt-M*Zt),Hi=Vs+_*Zt+(M*Bt-y*Tt);if(Ws<=T||Ws>=S||qs<=w||qs>=A||Hi<=C||Hi>=R)continue;let hn=Ws-T,ri=-1,ki=0,Gi=0,Vi=0,Wn=hn*H,Je=S-Ws,Qe=Je*U;Qe<Wn&&(Wn=Qe,hn=Je,ri=1,ki=0,Gi=0,Vi=1),Je=qs-w,Qe=Je*B,Qe<Wn&&(Wn=Qe,hn=Je,ri=0,ki=-1,Gi=0,Vi=2),Je=A-qs,Qe=Je*D,Qe<Wn&&(Wn=Qe,hn=Je,ri=0,ki=1,Gi=0,Vi=3),Je=Hi-C,Qe=Je*G,Qe<Wn&&(Wn=Qe,hn=Je,ri=0,ki=0,Gi=-1,Vi=4),Je=R-Hi,Qe=Je*X,Qe<Wn&&(Wn=Qe,hn=Je,ri=0,ki=0,Gi=1,Vi=5);const vi=Vi*4;Dn[vi]=Dn[vi]+ee*hn,Dn[vi+1]=Dn[vi+1]+Ze*hn,Dn[vi+2]=Dn[vi+2]+qe*hn,Dn[vi+3]=Dn[vi+3]+hn,hn>s&&(s=hn,o=ri,a=ki,l=Gi,f=Vi)}if(s<=0)return null;{const ut=f*4,wt=Dn[ut+3];c=Dn[ut]/wt,h=Dn[ut+1]/wt,u=Dn[ut+2]/wt}const[W,Z,nt]=vo(t,o,a,l),V=c-e.x,$=h-e.y,Q=u-e.z,tt=c-t.x,Y=h-t.y,rt=u-t.z,pt=(e.vx+(e.wy*Q-e.wz*$)-(t.vx+(t.wy*rt-t.wz*Y)))*W+(e.vy+(e.wz*V-e.wx*Q)-(t.vy+(t.wz*tt-t.wx*rt)))*Z+(e.vz+(e.wx*$-e.wy*V)-(t.vz+(t.wx*Y-t.wy*tt)))*nt;if(i)return{speed:Math.max(0,-pt),x:c,y:h,z:u,nz:nt};const O=1/Math.max(1,e.mass),gt=n?0:1/Math.max(1,t.mass),_t=n?1:t.mass/(e.mass+t.mass),yt=Math.min(s,e.cell*.35);let dt=nt*yt*_t;dt>0&&e.ztop===e.ztop&&(dt=Math.min(dt,Math.max(0,e.ztop-e.z)));const kt=Math.min(1,ql/e.n);if(e.x+=W*yt*_t*kt,e.y+=Z*yt*_t*kt,e.z+=dt,!n){const ut=1-_t,wt=Math.min(1,ql/t.n);let ct=-nt*yt*ut;ct>0&&t.ztop===t.ztop&&(ct=Math.min(ct,Math.max(0,t.ztop-t.z))),t.x-=W*yt*ut*wt,t.y-=Z*yt*ut*wt,t.z+=ct}n&&nt>.5&&t.asleep&&(e.onPiece=!0);const xt=c-e.x,Rt=h-e.y,$t=u-e.z,Wt=c-t.x,k=h-t.y,P=u-t.z,J=e.vx+(e.wy*$t-e.wz*Rt),at=e.vy+(e.wz*xt-e.wx*$t),ft=e.vz+(e.wx*Rt-e.wy*xt),ot=t.vx+(t.wy*P-t.wz*k),Lt=t.vy+(t.wz*Wt-t.wx*P),Mt=t.vz+(t.wx*k-t.wy*Wt),Ut=(J-ot)*W+(at-Lt)*Z+(ft-Mt)*nt;if(Ut>=0)return{speed:0,x:c,y:h,z:u,nz:nt};const Dt=Rt*nt-$t*Z,mt=$t*W-xt*nt,At=xt*Z-Rt*W,Gt=k*nt-P*Z,zt=P*W-Wt*nt,Et=Wt*Z-k*W,Vt=ta(e,Dt,mt,At,Uu),q=ta(t,Gt,zt,Et,Jm),ht=-1.06*Ut/(O+gt+Dt*Vt[0]+mt*Vt[1]+At*Vt[2]+(n?0:Gt*q[0]+zt*q[1]+Et*q[2])+1e-9);return e.vx+=ht*W*O,e.vy+=ht*Z*O,e.vz+=ht*nt*O,e.wx+=Vt[0]*ht,e.wy+=Vt[1]*ht,e.wz+=Vt[2]*ht,n||(t.vx-=ht*W*gt,t.vy-=ht*Z*gt,t.vz-=ht*nt*gt,t.wx-=q[0]*ht,t.wy-=q[1]*ht,t.wz-=q[2]*ht),e.vx*=.97,e.vy*=.97,e.wx*=.95,e.wy*=.95,e.wz*=.95,{speed:-Ut,x:c,y:h,z:u,nz:nt}}function Qm(e,t,n,i,r){const s=[],o=[],a=r*r;for(let l=0;l<e.mat.length;l++){const c=e.mat[l];if(c===Xt)continue;const[h,u,f]=Ni(e,l%e.nx,Math.floor(l/e.nx)%e.ny,Math.floor(l/(e.nx*e.ny))),d=h-t,g=u-n,x=f-i;d*d+g*g+x*x>a||(s.push(h,u,f,c),o.push(l),e.mat[l]=Xt,e.n--)}return o.length&&(e.cc=void 0),{crumbs:s,cells:o}}function OE(e,t,n,i){const r=t-e.x,s=n-e.y,o=i-e.z;if(r*r+s*s+o*o>e.radius*e.radius)return!1;const[a,l,c]=dc(e,r,s,o),h=e.cell,u=Math.floor((a-e.lx)/h),f=Math.floor((l-e.ly)/h),d=Math.floor((c-e.lz)/h);return u<0||f<0||d<0||u>=e.nx||f>=e.ny||d>=e.nz?!1:e.mat[u+e.nx*(f+e.ny*d)]!==Xt}function BE(e,t){const n=new Uint8Array(t.mat.length),i=mo(t,n);if(i.length<=1)return[];const r=t.cell,s=[];for(const o of i){if(o.length<Ro)continue;const a=as(e,t,t.bid,o,(g,x,m)=>[t.lx+(g+.5)*r,t.ly+(x+.5)*r,t.lz+(m+.5)*r]),l=a.x,c=a.y,h=a.z;[a.bx,a.by,a.bz]=ro(t,l,c,h),a.byaw=t.byaw;const[u,f,d]=vo(t,l,c,h);if(a.x=t.x+u,a.y=t.y+f,a.z=t.z+d,a.qx=t.qx,a.qy=t.qy,a.qz=t.qz,a.qw=t.qw,a.vx=t.vx+(t.wy*d-t.wz*f),a.vy=t.vy+(t.wz*u-t.wx*d),a.vz=t.vz+(t.wx*f-t.wy*u),a.wx=t.wx,a.wy=t.wy,a.wz=t.wz,a.gen=t.gen,a.scored=t.scored,t.hinge){const g=t.hinge;let x=1/0;for(let m=0;m<a.mat.length;m++)a.mat[m]&&(x=Math.min(x,Ni(a,m%a.nx,Math.floor(m/a.nx)%a.ny,Math.floor(m/(a.nx*a.ny)))[2]));if(x-g.pz<1.5*r){const[m,p,M]=Al(-g.dy,g.dx,0,-g.theta,a.x-g.px,a.y-g.py,a.z-g.pz);a.hinge={px:g.px,py:g.py,pz:g.pz,dx:g.dx,dy:g.dy,rx:m,ry:p,rz:M,theta:g.theta,omega:g.omega,back:g.back,load:g.load??null,joint:g.joint??0}}}s.push(a)}return s}function HE(e,t){const n=[],i=[],r=(s,o,a)=>{a&&(s.bid===o.bid&&Math.min(s.age,o.age)<jS||(a.speed>6&&(o.mass>.3*s.mass&&s.hits++,s.mass>.3*o.mass&&o.hits++),a.speed>s.impact&&(s.impact=a.speed),a.speed>o.impact&&(o.impact=a.speed),a.speed>YS&&i.push({a:s,b:o,x:a.x,y:a.y,z:a.z,speed:a.speed})))};for(let s=0;s<e.length;s++){const o=e[s];for(let a=s+1;a<e.length;a++){const l=e[a],c=l.x-o.x,h=l.y-o.y,u=l.z-o.z,f=o.radius+l.radius;if(!(c*c+h*h+u*u>=f*f)&&!(o.hinge&&l.hinge&&o.bid===l.bid)){if(o.hinge&&l.hinge){r(o,l,pl(o,l,!0,!0));continue}o.hinge||r(o,l,pl(o,l,!!l.hinge)),l.hinge||r(l,o,pl(l,o,!!o.hinge))}}if(!o.hinge)for(const a of t(o)){if(!a.asleep)continue;const l=o.x-a.x,c=o.y-a.y,h=o.z-a.z,u=o.radius+a.radius;if(l*l+c*c+h*h>=u*u)continue;const f=pl(o,a,!0);f&&(f.speed>3&&a.mass<o.mass*3&&(a.asleep=!1,a.vx=o.vx*.3,a.vy=o.vy*.3,a.vz=0,a.ztop=a.z+a.cell*.5+a.vz*a.vz/(2*Zn),a.still=0,a.age=0,a.hits=0,n.push(a)),r(o,a,f))}}return{woke:n,grinds:i}}function pc(e){let t=0,n=0;for(let i=0;i<e.mat.length;i++){const r=e.mat[i];r!==Xt&&(t++,n+=ln[r]?.score??0)}return{cells:t,pts:n}}const Qr=2;function kE(){return{cols:new Map,dirty:!1}}const tg=(e,t)=>(e+1048576)*2097152+(t+1048576);function eg(e,t){GE(t,(n,i)=>{const r=e.cols.get(n);(r===void 0||i>r)&&e.cols.set(n,i)})}function GE(e,t){const n=e.cell*.5-.01,{qx:i,qy:r,qz:s,qw:o,cell:a}=e,l=e.nx*e.ny;for(let c=0;c<e.mat.length;c++){if(e.mat[c]===Xt)continue;const h=c%e.nx,u=Math.floor(c/e.nx)%e.ny,f=Math.floor(c/l),d=e.lx+(h+.5)*a,g=e.ly+(u+.5)*a,x=e.lz+(f+.5)*a,m=2*(r*x-s*g),p=2*(s*d-i*x),M=2*(i*g-r*d),y=e.x+d+o*m+(r*M-s*p),v=e.y+g+o*p+(s*m-i*M),b=e.z+x+o*M+(i*p-r*m)+a*.5;for(let E=Math.floor((v-n)/Qr);E<=Math.floor((v+n)/Qr);E++)for(let T=Math.floor((y-n)/Qr);T<=Math.floor((y+n)/Qr);T++)t(tg(T,E),b)}}function VE(e,t){e.cols.clear();for(const n of t)n.asleep&&eg(e,n);e.dirty=!1}function WE(e,t,n){return e.cols.get(tg(Math.floor(t/Qr),Math.floor(n/Qr)))??-1/0}const Ci=Math.tan(38*Math.PI/180),Xl=.25,kp=.8,qE=.5,oo=.04,XE=.25,$E=1200,YE=24e3,vr=2,va=6e3,jE=6e3,ea=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,Math.SQRT2],[1,-1,Math.SQRT2],[-1,1,Math.SQRT2],[-1,-1,Math.SQRT2]],$l=Be*Be;function KE(){return{chunks:{},active:[],head:0,drops:[]}}function ng(e,t,n){const i={terrain:t,recs:new Map,last:null,dirty:new Set,blocked:n,lost:0,looked:0};for(const[r,s]of Object.entries(e.chunks)){const[o,a]=r.split(",").map(Number);rg(i,o,a).c=s}e.head??=0;for(let r=e.head;r<e.active.length;r++){const s=e.active[r],o=ig(s),a=sg(s);cs(i,o,a).q[ls(o,a)]=1}return i}const ZE=(e,t)=>(e+8388608)*16777216+(t+8388608),ig=e=>Math.floor(e/16777216)-8388608,sg=e=>e%16777216-8388608,ls=(e,t)=>(t&Be-1)*Be+(e&Be-1);function rg(e,t,n){const i=(t+1048576)*2097152+(n+1048576);let r=e.recs.get(i);if(!r){const s=new Float32Array($l);for(let o=0;o<Be;o++)for(let a=0;a<Be;a++)s[o*Be+a]=Ao(e.terrain,(t*Be+a+.5)*Ft,(n*Be+o+.5)*Ft);r={ci:t,cj:n,key:`${t},${n}`,c:null,bed:s,q:new Uint8Array($l)},e.recs.set(i,r)}return r}function cs(e,t,n){const i=t>>5,r=n>>5,s=e.last;return s&&s.ci===i&&s.cj===r?s:e.last=rg(e,i,r)}function Rf(e,t,n,i){const r=cs(t,n,i);return r.c?r.c.h[ls(n,i)]:0}function Jn(e,t,n){const i=cs(e,t,n),r=ls(t,n);return i.bed[r]+(i.c?i.c.h[r]:0)}function is(e,t,n,i){const r=cs(t,n,i),s=ls(n,i);r.q[s]||(r.q[s]=1,e.active.push(ZE(n,i)))}function JE(e,t,n,i){const r=Jn(t,n,i);for(let s=0;s<8;s++){const[o,a,l]=ea[s];Rf(e,t,n+o,i+a)>0&&Jn(t,n+o,i+a)-r>Ci*l*Ft+oo&&is(e,t,n+o,i+a)}}function Cf(e,t,n,i,r,s){const o=cs(t,n,i),a=ls(n,i);o.c||(o.c={h:new Float32Array($l),mat:new Uint8Array($l)},e.chunks[o.key]=o.c);const l=o.c.h[a];o.c.h[a]=l+r,s&&(l<.05||r>.2*l)&&(o.c.mat[a]=s),t.dirty.add(o.key)}function Yl(e,t,n,i,r,s){if(r<=0)return 0;const o=Math.max(.5*Ft,Math.cbrt(3*r/(Math.PI*Ci))),a=Math.min(QE,1.5*o+2*Ft),l=Math.floor((n-a)/Ft),c=Math.floor((n+a)/Ft),h=Math.floor((i-a)/Ft),u=Math.floor((i+a)/Ft),f=c-l+1,d=f*(u-h+1);xs.length<d&&(xs=new Float64Array(d*2),ko=new Float64Array(d*2));let g=1/0,x=0;for(let y=h;y<=u;y++)for(let v=l;v<=c;v++,x++){const _=Jn(t,v,y);xs[x]=_,g=Math.min(g,ko[x]=_+Ci*Math.hypot((v+.5)*Ft-n,(y+.5)*Ft-i))}const m=r/(Ft*Ft);let p=g+o*Ci;for(let y=0;y<24;y++){let v=0,_=0;for(let E=0;E<d;E++){const T=p-ko[E];T>0&&(v+=T,_++)}if(!_){p=g+m;continue}const b=p+(m-v)/_;if(Math.abs(b-p)<1e-7){p=b;break}p=b}let M=0;x=0;for(let y=h;y<=u;y++)for(let v=l;v<=c;v++,x++){const _=p-ko[x];_<=0||t.blocked((v+.5)*Ft,(y+.5)*Ft,xs[x]+.3)||(Cf(e,t,v,y,_,s),xs[x]=xs[x]+_,M+=_)}x=0,Xe.length=0;for(let y=h;y<=u;y++)for(let v=l;v<=c;v++,x++){if(p-ko[x]<=0)continue;const _=xs[x];let b=v===l||v===c||y===h||y===u?oo:0;if(!b)for(let E=0;E<8;E++){const[T,S,w]=ea[E];b=Math.max(b,_-xs[x+T+S*f]-Ci*w*Ft)}b<oo||(is(e,t,v,y),b>vr&&Xe.push(v,y))}return Xe.length&&mc(e,t,va),t.lost+=r-M*Ft*Ft,M*Ft*Ft}const QE=48;let xs=new Float64Array(1024),ko=new Float64Array(1024);function tT(e,t,n,i,r,s,o,a){const l=Math.max(0,s-Jn(t,Math.floor(i/Ft),Math.floor(r/Ft)));e.drops.push({tick:n+Math.round(Math.sqrt(2*l/9.81)*60),x:i,y:r,v:o,mat:a})}function og(e,t,n,i,r){const s=cs(t,n,i),o=ls(n,i),a=s.c;if(!a)return 0;const l=a.h[o];if(l<=1e-4)return 0;const c=s.bed[o]+l;let h=0,u=0,f=0;for(let y=0;y<8;y++){const[v,_,b]=ea[y],E=n+v,T=i+_,S=Jn(t,E,T);Gp[y]=S;const w=c-S-Ci*b*Ft,A=w>oo&&t.blocked((E+.5)*Ft,(T+.5)*Ft,c-Ci*b*Ft);na[y]=E,ia[y]=T,_i[y]=w>oo&&!A?w:0,h+=_i[y]*.5*kp,_i[y]>0&&f++,_i[y]>u&&(u=_i[y])}if(t.looked++,h<=0)return 0;const d=u>vr;if(!d&&!r)return-1;const g=d?2*h/(f+1):Math.max(qE,XE*u),x=Math.min(1,l/h,g/h),m=a.mat[o];let p=l;for(let y=0;y<8;y++){if(!_i[y])continue;const v=_i[y]*.5*kp*x;p-=v,Cf(e,t,na[y],ia[y],v,m),is(e,t,na[y],ia[y])}a.h[o]=p<1e-4?0:p,t.dirty.add(s.key),is(e,t,n,i);const M=s.bed[o]+a.h[o];for(let y=0;y<8;y++){if(_i[y]||Gp[y]-M<=Ci*ea[y][2]*Ft+oo)continue;const[v,_]=ea[y];Rf(e,t,n+v,i+_)>0&&is(e,t,n+v,i+_)}return u}function eT(e,t,n){if(e.drops.length){const a=[];for(const l of e.drops)l.tick<=n?Yl(e,t,l.x,l.y,l.v,l.mat):a.push(l);e.drops=a}if(n&1)return;const i=Math.min(e.active.length,e.head+YE);let r=0,s=0,o=0;for(;e.head<i&&o<jE&&s<va;e.head++){const a=e.active[e.head],l=ig(a),c=sg(a);cs(t,l,c).q[ls(l,c)]=0;const h=r<$E;h||o++;const u=og(e,t,l,c,h);if(u<0){is(e,t,l,c);continue}if(u<=vr){u>0&&r++;continue}Xe.length=0,Xe.push(l,c);for(let f=0;f<8;f++)_i[f]&&Xe.push(na[f],ia[f]);s=1+mc(e,t,va-s-1)+s}e.head>4096&&e.head*2>e.active.length&&(e.active=e.active.slice(e.head),e.head=0)}const Xe=[];function mc(e,t,n){let i=0;for(;Xe.length&&i<n;){const r=Xe.pop(),s=Xe.pop();if(!(og(e,t,s,r,!1)<=vr)){i++,Xe.push(s,r);for(let o=0;o<8;o++)_i[o]&&Xe.push(na[o],ia[o])}}return Xe.length=0,i}const _i=[0,0,0,0,0,0,0,0],Gp=[0,0,0,0,0,0,0,0],na=[0,0,0,0,0,0,0,0],ia=[0,0,0,0,0,0,0,0];function to(e,t,n,i){const r=n/Ft-.5,s=i/Ft-.5,o=Math.floor(r),a=Math.floor(s),l=r-o,c=s-a,h=(u,f)=>Jn(t,u,f);return(h(o,a)*(1-l)+h(o+1,a)*l)*(1-c)+(h(o,a+1)*(1-l)+h(o+1,a+1)*l)*c}function nT(e,t,n,i,r){const s=Ft,o=(to(e,t,n+s,i)-to(e,t,n-s,i))/(2*s),a=(to(e,t,n,i+s)-to(e,t,n,i-s))/(2*s),l=Math.hypot(o,a,1);return r[0]=-o/l,r[1]=-a/l,r[2]=1/l,r}const Vp=64;let vs=new Float64Array(64),Go=new Float64Array(64),ml=new Uint8Array(64),gl=new Float64Array(64),xl=new Float64Array(64);const Ji=[],kr=[],Vo=[];function Pf(e,t,n,i,r,s,o){const a=Math.max(8,Math.ceil(2*Math.PI*r/Ft));vs.length<a&&(vs=new Float64Array(a),Go=new Float64Array(a),ml=new Uint8Array(a),gl=new Float64Array(a),xl=new Float64Array(a)),Xe.length=0,vs.fill(0,0,a),Go.fill(-1/0,0,a),ml.fill(0,0,a),gl.fill(0,0,a),xl.fill(0,0,a);const l=Math.floor((n-r)/Ft),c=Math.floor((n+r)/Ft),h=Math.floor((i-r)/Ft),u=Math.floor((i+r)/Ft),f=(m,p)=>{const M=Math.atan2((p+.5)*Ft-i,(m+.5)*Ft-n);return Math.min(a-1,Math.floor((M+Math.PI)/(2*Math.PI)*a))};let d=!1;for(let m=h;m<=u;m++)for(let p=l;p<=c;p++){const M=(p+.5)*Ft,y=(m+.5)*Ft;if(Math.hypot(M-n,y-i)>r)continue;const v=cs(t,p,m),_=v.c;if(!_)continue;const b=ls(p,m),E=_.h[b];if(E<=s)continue;const T=(E-s)*o,S=f(p,m);vs[S]=vs[S]+T,d=!0,Go[S]=Math.max(Go[S],v.bed[b]+E),T>gl[S]&&(gl[S]=T,ml[S]=_.mat[b])}if(!d)return 0;const g=Ci*Ft;for(let m=0;m<a;m++){const p=vs[m];if(p<=1e-6)continue;const M=-Math.PI+(m+.5)/a*2*Math.PI,y=Math.cos(M),v=Math.sin(M);Ji.length=0,kr.length=0,Vo.length=0;for(let A=0,C=r+.5*Ft;Ji.length<Vp&&A<4*Vp;A++,C+=.5*Ft){const R=Math.floor((n+y*C)/Ft),I=Math.floor((i+v*C)/Ft),N=Ji.length;if(N&&Ji[N-1]===R&&kr[N-1]===I||Math.hypot((R+.5)*Ft-n,(I+.5)*Ft-i)<=r)continue;const F=Jn(t,R,I);if(t.blocked((R+.5)*Ft,(I+.5)*Ft,F+.3))break;Ji.push(R),kr.push(I),Vo.push(F)}const _=Ji.length;if(!_)continue;const b=A=>{let C=0;for(let R=0;R<_;R++){const I=A-R*g-Vo[R];if(I<=0)break;C+=I}return C};let E=Vo[0],T=Go[m]+g;if(T<=E)continue;let S=T;if(b(T)>p){for(let A=0;A<30;A++){const C=.5*(E+T);b(C)>p?T=C:E=C}S=E}let w=0;for(let A=0;A<_;A++){const C=S-A*g-Vo[A];if(C<=0)break;Cf(e,t,Ji[A],kr[A],C,ml[m]),is(e,t,Ji[A],kr[A]),C>vr&&Xe.push(Ji[A],kr[A]),w+=C}xl[m]=w}let x=0;for(let m=h;m<=u;m++)for(let p=l;p<=c;p++){const M=(p+.5)*Ft,y=(m+.5)*Ft;if(Math.hypot(M-n,y-i)>r)continue;const v=cs(t,p,m),_=v.c;if(!_)continue;const b=ls(p,m),E=_.h[b];if(E<=s)continue;const T=f(p,m),S=vs[T]>0?xl[T]/vs[T]:0;if(S<=0)continue;const w=(E-s)*o*Math.min(1,S);_.h[b]=E-w,t.dirty.add(v.key),is(e,t,p,m),JE(e,t,p,m),w>vr&&Xe.push(p,m),x+=w}return mc(e,t,4*va),x*Ft*Ft}function zu(e,t,n,i,r,s){Xe.length=0;for(let o=Math.floor(i/Ft)-1;o<=Math.floor(s/Ft)+1;o++)for(let a=Math.floor(n/Ft)-1;a<=Math.floor(r/Ft)+1;a++){if(Rf(e,t,a,o)<=0)continue;is(e,t,a,o);const l=Jn(t,a,o)-vr-Ci*Ft;(l>Jn(t,a+1,o)||l>Jn(t,a-1,o)||l>Jn(t,a,o+1)||l>Jn(t,a,o-1))&&Xe.push(a,o)}mc(e,t,va)}function iT(e){let t=0;for(const n of Object.values(e.chunks))for(let i=0;i<n.h.length;i++)t+=n.h[i];t*=Ft*Ft;for(const n of e.drops)t+=n.v;return t}const sT=300,gc={id:"classic",start:20,max:120,speed:1,breath:1,stomp:1,special:"pulse",ranged:"atomic"},Gr=[.36,.78],ph=[.08,.85],mh=[.16,.69],gh=[.05,.8],ag={atomic:{engine:"beam",range:1,radius:1,spread:.035,sweep:1,every:2,pierce:0,from:Gr},eyes:{engine:"beam",range:1.3,radius:.45,spread:.004,sweep:.9,every:4,pierce:1,from:[.35,.79]},fire:{engine:"beam",range:.55,radius:1.5,spread:.12,sweep:1.6,every:1,pierce:0,from:Gr},laser:{engine:"beam",range:1.6,radius:.55,spread:.004,sweep:.5,every:2,pierce:2,from:ph},lightning:{engine:"beam",range:1.35,radius:.7,spread:.01,sweep:2.5,every:2,pierce:3,from:ph},magma:{engine:"beam",range:.85,radius:1.7,spread:.05,sweep:.8,every:3,pierce:0,from:Gr},glow:{engine:"beam",range:1.1,radius:1.2,spread:.06,sweep:1.2,every:2,pierce:0,from:ph},chest:{engine:"beam",range:1.3,radius:1.5,spread:.02,sweep:.6,every:2,pierce:1,from:mh},missiles:{engine:"volley",every:9,count:2,spread:.25,speed:70,range:4,bite:.14,lob:!1,homing:3.5,pierce:0,k:2,from:gh},swarm:{engine:"volley",every:4,count:3,spread:.6,speed:85,range:4.5,bite:.08,lob:!1,homing:4.5,pierce:0,k:2,from:gh},darts:{engine:"volley",every:3,count:2,spread:.08,speed:120,range:3.5,bite:.06,lob:!1,homing:0,pierce:1,k:4,from:mh},spit:{engine:"volley",every:10,count:1,spread:.05,speed:45,range:2.5,bite:.16,lob:!0,homing:0,pierce:0,k:3,from:Gr},trash:{engine:"volley",every:12,count:1,spread:.1,speed:40,range:3,bite:.18,lob:!0,homing:0,pierce:0,k:3,from:mh},boulder:{engine:"volley",every:30,count:1,spread:0,speed:38,range:3.5,bite:.32,lob:!0,homing:0,pierce:0,k:3,from:gh},yarn:{engine:"volley",every:26,count:1,spread:.06,speed:40,range:3.2,bite:.2,lob:!0,homing:0,pierce:3,k:5,from:[.34,.32],arc:.08,bounce:4},howl:{engine:"cone",every:10,reach:2.4,half:.35,bite:.14,push:6,from:Gr},honk:{engine:"cone",every:14,reach:1.6,half:.7,bite:.16,push:9,from:Gr}},vl={office:9e3,commercial:6500,retail:6e3,hotel:9500,entertainment:7500,apartments:7e3,residential:7e3,house:5500,detached:5500,semidetached_house:5500,terrace:5500,hospital:13e3,medical:12e3,education:8500,school:8500,university:9e3,library:8500,civic:9e3,government:9e3,public:8e3,fire_station:8e3,religious:8e3,church:8e3,chapel:8e3,cathedral:9e3,transportation:9e3,train_station:9e3,terminal:9e3,concourse:9e3,control_tower:12e3,hangar:3500,cargo:3e3,industrial:3500,warehouse:3e3,service:3500,parking:2500,garage:2500,carport:1e3,roof:1500,shed:1e3,pavilion:2e3,toilets:3e3},Nu=30,rT=3.5,oT=7;function Wp(e){let t=0;for(let n=0,i=e.length-1;n<e.length;i=n++)t+=e[i][0]*e[n][1]-e[n][0]*e[i][1];return Math.abs(t)/2}const qp=e=>Math.max(1,Math.round(e/rT)),Wo={business:35.6/10.6,other:2,home:1.5,landmark:5},aT=/^(residential|house|detached|semidetached_house|terrace|shed|garage|carport|roof|pavilion|toilets)$/,lT=/^(office|commercial|retail|hotel|entertainment)$/,cT=e=>1+Math.min(.5,Math.max(0,e-Nu)/400),hT={wide:33e7,narrow:11e7,regional:45e6,biz:25e6,prop:4e5,quad:4e8,double:44e7,tri:6e7,cargo:35e7,mil:25e7,narrowcargo:6e7,tee:4e7,slim:45e6,turbo:27e6,high:4e5,low:4e5,twin:9e5,heli:5e6},uT={car:45e3,police:8e4,ambulance:3e5,bus:8e5,cable:2e6,streetcar:4e6,tree:5e3,lamp:1e4,signal:8e4,sign:500,bench:2e3,bin:1e3,hydrant:8e3,bus_stop:3e3,shelter:3e4,bollard:1e3,post_box:1e3,statue:25e4,bike_rack:500,jet_bridge:12e5,wild_tree:500,wild_cactus:200,wild_bush:50,tug:3e5,tractor:45e3,dolly:6e3,uld:12e3,belt:6e4,fuel:25e4,catering:18e4,stairs:9e4,abus:55e4,deicer:45e4,follow:45e3,fire:9e5,gpu:6e4,cone:40,chock:80,mast:12e4,papi:4e4,approach_light:8e3,ils:5e5,windsock:8e3,beacon:15e4,radar:6e6,blast_fence:6e4,fence:3e3,airfield_sign:5e3},fT=e=>hT[e]??uT[e]??0;function dT(e){if(e.lm)return Math.round(e.lm.value*(e.c==="structure"?Wo.other:Wo.landmark));const t=e.h??oT,n=e.c&&vl[e.c]||(t>=Nu?vl.office:vl.residential);let i=0;if(e.p?.length)for(const s of e.p)i+=Wp(s.r)*qp(s.h-s.m);else i=Wp(e.r)*qp(t-e.m);const r=e.c&&vl[e.c]?e.c:t>=Nu?"office":"residential";return Math.round(i*n*cT(t)*(aT.test(r)?Wo.home:lT.test(r)?Wo.business:Wo.other))}const pT=3,mT=.12,Xp=2,gT=1.6,xT=.6,vT=.5,$p=2.5,yT=.8,MT=3,_T=4,bT=300,sa={dash:{cool:3,rush:.5,pace:3},roll:{cool:4,rush:.8,pace:2.5,trample:!0},charge:{cool:6,rush:1.2,pace:2},swoop:{cool:4,rush:.7,pace:3.5,land:!0,trample:!0},kick:{cool:5,rush:.6,pace:4,land:!0},quake:{cool:6},pulse:{cool:8},fist:{cool:2.5},spear:{cool:3.5},gust:{cool:5},blade:{cool:4},slam:{cool:5},lunge:{cool:3.5,rush:.45,pace:3.5,slash:!0},flop:{cool:5,rush:.55,pace:2.2,land:!0,landScale:1.8,trample:!0},bomb:{cool:7,rush:1.4,pace:4,air:!0},swat:{cool:1.1}},Yp=7,wT=1,ST=1.5,ET=.9,jp=.55,TT=.45,AT=8,RT=1.5,CT=96,PT=.25,Kp=7,Zp=.9,IT=.85,LT=.42,DT=.28,lg=2.6,UT=.55,Jp=.85,zT=2.2,Qp=1.3,NT=90,FT=14,OT=.3,BT=.9,HT=.6,kT=140,GT=24,VT=.18,WT=3,t0=4,qT=2.6,XT=.6,$T=1.6,YT=30,Fu=60,jT=.3,ya=1,xi=1.5,KT=4,ZT=36,Ge=64,JT=3,QT=8,tA=8,eA=3,nA=40,iA=.12,sA=1.5,cg=24,e0=.45,rA=12e4,oA=30,As=24,aA=8,xc=160,lA=2,cA=1,n0=3,hA=4,xh=4*Tl,jl=.8,uA=2/he,fA=6/he;function dA(e,t,n,i,r){if(e.hinge||Ke.dry<=1)return 1;const s=Math.hypot(e.x-t,e.y-n);if(s<=i)return 1;const o=Math.max(Math.min(1,(s-i)/i),Math.min(1,Math.max(0,(e.age-uA)/fA)));let a=1+(Ke.dry-1)*o;const l=Math.hypot(e.vx,e.vy,e.vz)+Math.hypot(e.wx,e.wy,e.wz)*e.radius;return l*r*a>jl*e.cell&&(a=jl*e.cell/(l*r)),a>1.05?a:1}function pA(e,t){const n=Tf*he;if(t<=n+1e-9)return 1;const i=Math.hypot(e.vx,e.vy,e.vz)+Math.hypot(e.wx,e.wy,e.wz)*e.radius;return i*t<=jl*e.cell?1:Math.max(n/t,jl*e.cell/(i*t))}const mA=240,gA=8,xA=180,vA=3,vc=2,yA=15,MA=8,_A=4,bA=2.6,Kl=.12,ra=-.12,wA=.035,SA=.07,EA=.5,i0=.5,TA=1.6,If=1.5,ks=(e,t)=>(e+1048576)*2097152+(t+1048576);function AA(e,t,n,i=gc){const r=new Map,s=new Map,o=new Map;for(const x of e.buildings){r.set(x.id,x);const m=La(x.r);if(s.set(x.id,m),!x.lm?.keep)for(let p=Math.floor(m[0]/Ge);p<=Math.floor(m[2]/Ge);p++)for(let M=Math.floor(m[1]/Ge);M<=Math.floor(m[3]/Ge);M++){const y=ks(p,M);let v=o.get(y);v||o.set(y,v=[]),v.push(x.id)}}const[a,l,c,h]=e.bbox,u=n?.x??(a+c)/2,f=n?.y??(l+h)/2,d={tick:0,physTick:0,physTime:0,dust:{},rngState:t|0,kaiju:{...i},monster:{x:u,y:f,z:0,heading:Math.PI/2,size:i.start,stompCooldown:0,aimYaw:0,aimPitch:0,vx:0,vy:0,fly:0,specialCool:0,rush:0,aim:Math.PI/2,faceT:0,power:{ranged:Vl(),stomp:Vl()},paws:0},score:{score:0,cells:0,buildings:0,chain:0,lastHitTick:-1e9,claims:{}},distance:0,grids:{},gone:[],chunks:[],nextChunkId:1,rubble:KE(),tiles:[]};d.monster.z=Ao(e.terrain,u,f);const g={world:e,state:d,byId:r,bounds:s,hash:o,goneSet:new Set,ropes:new Map,slack:new Set,value:new Map,paper:new Map,pile:kE(),rubble:null,dirty:new Map,held:new Map,shredded:new Set,sleepIndex:new Map,firstReal:!!(e.buildings.length||e.roads.length||e.terrain),firstBox:[...e.bbox],tileOwn:new Map,ownerOf:new Map,stats:{solidAt:0,contacts:0,settles:0,splits:0,pileRebuilds:0,rubble:0,lost:{grind:0,shed:0,split:0,conflict:0,budget:0,small:0,breath:0,dust:0},dustParks:0,dry:0,dryRate:1,capped:0,capRate:1,melted:0,flat:0,razed:0,touched:{kaiju:0,piece:0,breath:0},carved:{kaiju:0,piece:0,breath:0},far:{hits:0,ids:new Set,sizes:[],cells:0},born:{detach:0,cornice:0,crush:0,fell:0,waist:0,split:0,conflict:0,fracture:0,shed:0,shatter:0},contact:{pieces:0,crushed:0,small:0,over:0,spared:0}},bodyV:[0,0],crowd:1,shatterCredit:cg};g.rubble=ng(d.rubble,e.terrain,(x,m,p)=>Io(g,x,m,p,"")!==null);for(const x of e.buildings)hg(g,x);return g}const RA=.55,CA=4;function PA(e,t){t!==void 0&&t>0&&(e.sizeTo=Math.min(sT,Math.max(CA,t)));const n=e.sizeTo;if(n===void 0)return;const i=Math.exp(RA*he);e.size=e.size<n?Math.min(n,e.size*i):Math.max(n,e.size/i),e.size===n&&delete e.sizeTo}const IA=4;function s0(e,t){if(!(Ke.flat>0)||u2(t))return!1;const n=e.bounds.get(t.id);return!!n&&h2(xr(t),Math.hypot(n[2]-n[0],n[3]-n[1]),e.state.monster.size,Ke.flat)}function r0(e,t,n,i){const r=e.state,s=t.id,o=xr(t);r.gone.push(s),e.goneSet.add(s),e.paper.delete(s),r.score.buildings++,e.stats.touched[i]++,e.stats.flat++,Mn(e,s,0,n,!0,DA);const a=t.r.length-1;let l=0,c=0,h=0,u=0;for(let p=0;p<a;p++)l+=t.r[p][0],c+=t.r[p][1],h+=Math.hypot(t.r[p+1][0]-t.r[p][0],t.r[p+1][1]-t.r[p][1]);l/=a,c/=a;for(let p=0;p<a;p++)u=Math.max(u,Math.hypot(t.r[p][0]-l,t.r[p][1]-c));const f=Ou(t.r),d=Xl*Math.min(f*o,h*2*o+f*2),g=Pu(t,2,o),x=Math.max(1,Math.ceil(a/8)),m=Math.ceil(a/x)+1;Yl(r.rubble,e.rubble,l,c,d/m,g);for(let p=0;p<a;p+=x)Yl(r.rubble,e.rubble,(l+t.r[p][0])/2,(c+t.r[p][1])/2,d/m,g);zf(r,l,c,d/(8*Xl));for(const p of yc(e,l,c,u,!0).slice())!p.asleep||!Ia(p.x,p.y,t.r)||(Hs(p,0,0,0,0),n.push({type:"chunkWake",id:p.id}),e.pile.dirty=!0);n.push({type:"flattened",id:s,x:l,y:c,z:cn(e.world.terrain,l,c),h:o,r:u,mat:g})}function LA(e,t,n,i){const r=[],s=[];for(let o=0;o<n.mat.length;o++){const a=n.mat[o];if(a===Xt)continue;const[l,c,h]=Sf(n,o);r.push(o),s.push(l,c,h,a),n.mat[o]=Xt}n.alive=0,e.stats.razed++,r.length&&(i.push({type:"cells",id:t,cells:r,fell:!1}),Fs(e,s,n.cell)),bc(e,t,i),e.dirty.delete(t),e.held.delete(t)}const DA={total:1};function hg(e,t){for(const[n,i]of e.ropes)i.owner===t.id&&e.ropes.delete(n);for(const n of yS(t,e.world.terrain))e.ropes.set(n.key,n)}function o0(e,t){e.byId.set(t.id,t);const n=La(t.r);if(e.bounds.set(t.id,n),!t.lm?.keep)for(let i=Math.floor(n[0]/Ge);i<=Math.floor(n[2]/Ge);i++)for(let r=Math.floor(n[1]/Ge);r<=Math.floor(n[3]/Ge);r++){const s=ks(i,r);let o=e.hash.get(s);o||e.hash.set(s,o=[]),o.includes(t.id)||o.push(t.id)}}function Ou(e){let t=0;for(let n=0;n+1<e.length;n++)t+=e[n][0]*e[n+1][1]-e[n+1][0]*e[n][1];return Math.abs(t)/2}function UA(e,t,n,i){const r=e.world,s=[],o=[],a=new Map;r.buildings.forEach((l,c)=>a.set(l.id,c));for(const l of n.buildings){const c=a.get(l.id);if(c===void 0){a.set(l.id,r.buildings.length),r.buildings.push(l),o0(e,l),s.push(l),e.ownerOf.set(l.id,t);continue}const h=r.buildings[c];e.state.grids[l.id]||e.goneSet.has(l.id)||Ou(l.r)<=Ou(h.r)*1.001||(r.buildings[c]=l,o0(e,l),o.push(l),e.ownerOf.set(l.id,t))}for(const l of n.roads)r.roads.push(l);if(n.terrain&&(r.terrain=r.terrain?X2([...r.terrain.parts??[r.terrain],n.terrain]):n.terrain),n.terrain){const l=e.rubble.dirty;e.rubble=ng(e.state.rubble,r.terrain,e.rubble.blocked);for(const c of l)e.rubble.dirty.add(c)}n.terrain&&e.state.tick===0&&(e.state.monster.z=Ao(r.terrain,e.state.monster.x,e.state.monster.y)),e.tileOwn.set(t,{roads:n.roads,terrain:n.terrain,bbox:n.bbox}),zA(e);for(const l of[...s,...o])hg(e,l);return e.state.tiles.push(t),{added:s,replaced:o}}function zA(e){let[t,n,i,r]=e.firstBox;for(const s of e.tileOwn.values())t=Math.min(t,s.bbox[0]),n=Math.min(n,s.bbox[1]),i=Math.max(i,s.bbox[2]),r=Math.max(r,s.bbox[3]);e.world.bbox=[t,n,i,r]}const NA=25;function FA(e,t){let n=1/0,i=t.x,r=t.y,s=0;const o=a=>{const l=Math.max(a[0],Math.min(a[2],t.x)),c=Math.max(a[1],Math.min(a[3],t.y)),h=Math.hypot(l-t.x,c-t.y);h<=NA&&s++,h<n&&(n=h,i=l,r=c)};if((e.firstReal||!e.tileOwn.size)&&o(e.firstBox),n>0){for(const a of e.tileOwn.values())if(o(a.bbox),n===0)break}n>0&&s<2&&(t.x=i,t.y=r)}function ug(e,t){eg(e.pile,t),fg(e,t)}function fg(e,t){const n=t.radius,i=e.sleepIndex;for(let r=Math.floor((t.x-n)/As);r<=Math.floor((t.x+n)/As);r++)for(let s=Math.floor((t.y-n)/As);s<=Math.floor((t.y+n)/As);s++){const o=ks(r,s);let a=i.get(o);a||i.set(o,a=[]),a.push(t)}}function a0(e){e.sleepIndex.clear();for(const t of e.state.chunks)t.asleep&&fg(e,t)}const vh=[];let Vr=new Int32Array(16384),OA=0;function yc(e,t,n,i,r){vh.length=0;const s=++OA;for(let o=Math.floor((t-i)/As);o<=Math.floor((t+i)/As);o++)for(let a=Math.floor((n-i)/As);a<=Math.floor((n+i)/As);a++){const l=e.sleepIndex.get(ks(o,a));if(l){for(const c of l)if(!(!c.asleep||r&&c.n<=2)){if(c.id>=Vr.length){const h=new Int32Array(Math.max(c.id+1,Vr.length*2));h.set(Vr),Vr=h}Vr[c.id]!==s&&(Vr[c.id]=s,vh.push(c))}}}return vh}function Mc(e,t,n){return Math.max(to(e.state.rubble,e.rubble,t,n),WE(e.pile,t,n))}function BA(e){return{at:(t,n)=>to(e.state.rubble,e.rubble,t,n),normal:(t,n,i)=>nT(e.state.rubble,e.rubble,t,n,i),bed:(t,n)=>Ao(e.world.terrain,t,n)}}function Rs(e){return e*.28}function _c(e,t=gc){return(pT+mT*e)*t.speed}const sn=e=>e.kaiju??gc;function Bi(e,t,n,i){const r=[],s=new Set;for(let o=Math.floor((t-i)/Ge);o<=Math.floor((t+i)/Ge);o++)for(let a=Math.floor((n-i)/Ge);a<=Math.floor((n+i)/Ge);a++){const l=e.hash.get(ks(o,a));if(l)for(const c of l){if(s.has(c))continue;s.add(c);const h=e.bounds.get(c);h[0]-i>t||h[2]+i<t||h[1]-i>n||h[3]+i<n||r.push(c)}}return r}function Mn(e,t,n,i,r=!1,s=e.state.grids[t]){const o=e.state;if(!s||!n&&!r)return;let a=e.value.get(t);if(a===void 0){const f=e.byId.get(t);a=f?dT(f):0,e.value.set(t,a)}const l=o.score,c=l.claims??={},h=c[t]??0,u=Math.round(Math.max(0,r?a-h:Math.min(a-h,n*a/Math.max(1,s.total))));l.cells+=n,u&&(c[t]=h+u,l.score+=u,l.lastHitTick=o.tick,i.push({type:"score",delta:u,chain:0}))}function HA(e,t,n){const i=e.score,r=i.claims??={};let s=0;for(const o of t){const a=fT(o.what)*(o.n??1),l=o.key&&`air:${o.key}`;if(l){if(r[l])continue;r[l]=a}s+=a}s&&(i.score+=s,i.lastHitTick=e.tick,n.push({type:"score",delta:s,chain:0}))}function cr(e,t,n,i,r){e.stats.born[r]+=t.length;for(const s of t)e.state.chunks.push(s),i.push({type:"chunkBorn",id:s.id,bid:n})}function An(e,t,n,i,r,s,o,a,l,c,h=0,u=1/0){const f=e.state;let d=f.grids[t];if(!d&&c==="piece"&&!Po(e,n,i)){u>=l0&&c0(e,t,n,i,r,s,o,l,h);return}if(!d){const _=e.byId.get(t);if(!_||e.goneSet.has(t))return;if(s0(e,_)){c!=="piece"?Jl(n,i,_.r)<s&&r0(e,_,l,c):u>=l0&&(h>=IA?r0(e,_,l,c):c0(e,t,n,i,r,s,o,l,h));return}if(d=Lf(e,t,_),d.total===0)return;f.grids[t]=d,f.score.buildings++,e.stats.touched[c]++,l.push({type:"voxelised",id:t}),gg(e,t,d)}if(d.alive===0)return;if(c==="kaiju"&&Ke.flat>0){const _=e.byId.get(t);if(_&&s0(e,_)&&Jl(n,i,_.r)<s){LA(e,t,d,l);return}}let g;const x=[];if(c==="kaiju"){const _=f.monster.size,b=Af(_),E=Math.min(Math.floor(e.shatterCredit),Math.max(eA,Math.round(tA/b/Math.sqrt(e.crowd)))),T=_E(f,d,t,n,i,r,s,o,a,{keep:E,spacing:iA*_,coarse:e.crowd>1?vc:1,crush:a?(w,A,C)=>XA(e,w,A,C):void 0});if(!T.crumbs.cells.length&&!T.left.length)return;e.stats.carved[c]+=T.crumbs.cells.length+T.left.length;const S=e.stats.contact;S.pieces+=T.left.length,S.crushed+=T.crushed,S.small+=T.small,S.over+=T.over,S.spared+=T.spared,T.crumbs.cells.length&&(l.push({type:"cells",id:t,cells:T.crumbs.cells,fell:!1}),Mn(e,t,T.crumbs.cells.length,l)),T.left.length&&l.push({type:"cells",id:t,cells:T.left,fell:!1,quiet:!0}),cr(e,T.chunks,t,l,"shatter"),e.shatterCredit-=T.chunks.length,Hu(e,d,T.chunks),g={cells:[...T.crumbs.cells,...T.left],mats:T.crumbMats};for(const w of T.chunks)for(let A=0;A<w.mat.length;A+=7)w.mat[A]&&x.push(w.mat[A])}else{const _=Vm(d,n,i,r,s,o,a);if(!_.cells.length)return;e.stats.carved[c]+=_.cells.length,l.push({type:"cells",id:t,cells:_.cells,fell:!1}),Mn(e,t,_.cells.length,l),g=_}{let _=1/0,b=1/0,E=-1/0,T=-1/0,S=0,w=0,A=0;const C=[],R=g.mats?.length??g.cells.length;for(let N=0;N<g.cells.length;N++){const[F,H,U]=Sf(d,g.cells[N]);F<_&&(_=F),F>E&&(E=F),H<b&&(b=H),H>T&&(T=H),S+=F,w+=H,A+=U,N<R&&C.push(F,H,U,g.mats?.[N]??2)}zu(f.rubble,e.rubble,_-d.cell,b-d.cell,E+d.cell,T+d.cell),C.length&&Fs(e,C,d.cell);const I=g.cells.length;if(c==="kaiju"&&I){const N=new Map;for(const U of g.mats??[])N.set(U,(N.get(U)??0)+1);for(const U of x)N.set(U,(N.get(U)??0)+1);let F=2,H=0;for(const[U,B]of N)B>H&&(H=B,F=U);l.push({type:"contact",x:S/I,y:w/I,z:A/I,r:Math.max(d.cell,.5*Math.hypot(E-_,T-b)),n:I,mat:F})}}if(d.alive===0){bc(e,t,l),e.dirty.delete(t);return}let m=1/0,p=1/0,M=-1/0,y=-1/0;for(const _ of g.cells){const b=_%d.nx,E=Math.floor(_/d.nx)%d.ny;b<m&&(m=b),b>M&&(M=b),E<p&&(p=E),E>y&&(y=E)}const v=e.dirty.get(t);v&&(m=Math.min(m,v.gx0),p=Math.min(p,v.gy0),M=Math.max(M,v.gx1),y=Math.max(y,v.gy1)),e.dirty.set(t,{x:n,y:i,gx0:m,gy0:p,gx1:M,gy1:y})}function Lf(e,t,n){const i=e.paper.get(t);return i?(e.paper.delete(t),i):km(n,e.world.terrain)}const l0=2;function c0(e,t,n,i,r,s,o,a,l){const c=e.stats.far;c.hits++,c.ids.add(t),c.sizes.push(l);let h=e.paper.get(t);if(!h){const f=e.byId.get(t);if(!f||e.goneSet.has(t)||(h=km(f,e.world.terrain),h.total===0))return;e.paper.set(t,h)}const u=Vm(h,n,i,r,s,o,!0);u.cells.length&&(c.cells+=u.cells.length,Mn(e,t,u.cells.length,a,!1,h))}function dg(e,t,n,i,r,s,o,a){const l=e.state;let c=0,h=0;const u=gE(l,t,n,s.gx0,s.gy0,s.gx1,s.gy1,o);if(u.chunks.length||u.crumbs.cells.length){u.crumbs.cells.length&&(a.push({type:"cells",id:n,cells:u.crumbs.cells,fell:!0}),c+=u.crumbs.cells.length,h+=u.crumbs.pts),u.left.length&&a.push({type:"cells",id:n,cells:u.left,fell:!0,quiet:!0}),cr(e,u.chunks,n,a,"cornice");const f=Du(l,t,n,i,r);f.crumbs.cells.length&&(a.push({type:"cells",id:n,cells:f.crumbs.cells,fell:!0}),c+=f.crumbs.cells.length,h+=f.crumbs.pts),f.left.length&&a.push({type:"cells",id:n,cells:f.left,fell:!0,quiet:!0}),cr(e,f.chunks,n,a,"detach"),Hu(e,t,u.chunks),Hu(e,t,f.chunks)}return{chunks:u.chunks,crumbs:u.crumbs,count:c,pts:h}}function Bu(e,t,n,i){const r=e.state,s=r.monster;i.push({type:"stomp",x:s.x,y:s.y,r:t});for(const o of Bi(e,s.x,s.y,t))Fi(e,o,ya),An(e,o,s.x,s.y,s.z,t,s.z+t,!0,i,"kaiju"),Fi(e,o,ya);wg(e,t,i),Pf(r.rubble,e.rubble,s.x,s.y,n*1.2,.2,.7),i.push({type:"puff",x:s.x,y:s.y,z:s.z,amount:.4})}function kA(e,t,n,i){const r=e.state,s=r.monster,o=sn(r).special??"pulse",a=sa[o];s.specialCool=Math.round(a.cool/he),a.rush?(s.aim=s.heading,s.faceT=0,n=s.heading):(s.aim=n,s.faceT=Math.round(HT/he));const l=s.z+s.size*.55;if(a.rush)s.rush=Math.round(a.rush/he);else if(o==="blade")vg(e,n,ST*s.size,s.z+s.size*.5,i);else if(o==="slam"){const h=Math.cos(n),u=Math.sin(n),f=TT*s.size;for(const d of[-1,1])yg(e,s.x+h*jp*s.size-u*d*f*.6,s.y+u*jp*s.size+h*d*f*.6,f,i)}else if(o==="quake")Bu(e,t*2.2*sn(r).stomp*zT,t,i);else if(o==="pulse"){const h=Qp*s.size;for(const u of Bi(e,s.x,s.y,h)){const f=r.grids[u];f&&(f.heat=xi,f.lastBite=r.tick,f.batX=f.batY=0),An(e,u,s.x,s.y,l,h,l+h,!0,i,"kaiju");const d=r.grids[u];d&&(d.heat=xi,d.lastBite=r.tick,d.batX=d.batY=0)}wg(e,h,i),i.push({type:"stomp",x:s.x,y:s.y,r:h})}else if(o==="fist"){const h=Math.cos(n),u=Math.sin(n),f=NT*Math.sqrt(Math.max(1,s.size/20));(r.shots??=[]).push({x:s.x+h*t,y:s.y+u*t,z:l,vx:h*f,vy:u*f,left:FT*s.size,r:Math.max(4,OT*s.size),k:0,pierce:0,last:"",vz:0,g:0,tx:0,ty:0,tz:0,turn:0,b:0})}else if(o==="spear"){const h=Math.cos(n),u=Math.sin(n),f=kT*Math.sqrt(Math.max(1,s.size/20));(r.shots??=[]).push({x:s.x+h*t,y:s.y+u*t,z:s.z+s.size*.7,vx:h*f,vy:u*f,left:GT*s.size,r:Math.max(3,VT*s.size),k:1,pierce:WT,last:"",vz:0,g:0,tx:0,ty:0,tz:0,turn:0,b:0})}else o==="gust"&&VA(e,l,n,i);const c=o==="swat"?r3(e,n,i):0;i.push({type:"special",kind:o,x:s.x,y:s.y,z:l,r:o==="pulse"?Qp*s.size:t,aim:n,...c?{side:c}:{}})}function GA(e,t){const n=e.state,i=n.shots;for(let r=i.length-1;r>=0;r--){const s=i[r],o=s.g??0,a=s.turn??0;if(a>0){const d=Math.hypot(s.vx,s.vy,s.vz??0)||1,g=s.tx-s.x,x=s.ty-s.y,m=s.tz-s.z,p=Math.hypot(g,x,m)||1,M=Math.min(1,a*he);let y=s.vx/d+(g/p-s.vx/d)*M,v=s.vy/d+(x/p-s.vy/d)*M,_=(s.vz??0)/d+(m/p-(s.vz??0)/d)*M;const b=Math.hypot(y,v,_)||1;y/=b,v/=b,_/=b,s.vx=y*d,s.vy=v*d,s.vz=_*d}o&&(s.vz=(s.vz??0)-o*he);const l=Math.hypot(s.vx,s.vy,s.vz??0)*he,c=Math.max(1,Math.ceil(l/1.5));let h=null,u=!1;for(let d=0;d<c&&!h;d++){s.x+=s.vx*he/c,s.y+=s.vy*he/c,s.z+=(s.vz??0)*he/c,h=Io(e,s.x,s.y,s.z,s.last);const g=h?0:cn(e.world.terrain,s.x,s.y);if(!h&&s.z<g){if((s.b??0)>0&&(s.vz??0)<0){s.z=g,s.vz=-(s.vz??0)*UT,s.vx*=Jp,s.vy*=Jp,s.b--,t.push({type:"bounce",x:s.x,y:s.y,z:g,r:s.r});continue}u=!0;break}}s.left-=l;const f=s.k>=2&&s.k!==5;if(u&&s.k===5&&t.push({type:"bounce",x:s.x,y:s.y,z:s.z,r:s.r,end:!0}),h){An(e,h,s.x,s.y,s.z,s.r,s.z+s.r,!0,t,"kaiju");const d=n.grids[h];d&&(d.heat=xi,d.lastBite=n.tick,d.batX=d.batY=0),t.push(f?{type:"blast",k:s.k,x:s.x,y:s.y,z:s.z,r:s.r}:{type:"puff",x:s.x,y:s.y,z:s.z,amount:1,r:s.r}),s.pierce>0&&(s.pierce--,s.last=h,h=null)}else if(u&&f){const d=cn(e.world.terrain,s.x,s.y);for(const g of Bi(e,s.x,s.y,s.r))An(e,g,s.x,s.y,d,s.r,d+s.r,!0,t,"kaiju"),Fi(e,g,ya);t.push({type:"blast",k:s.k,x:s.x,y:s.y,z:d,r:s.r})}(h||u||s.left<=0)&&i.splice(r,1)}}function VA(e,t,n,i){const r=e.state,s=r.monster,o=Math.cos(n),a=Math.sin(n),l=qT*s.size;for(let u=1;u<=t0;u++){const f=u/t0,d=s.x+o*l*f,g=s.y+a*l*f,x=Math.max(s.z+2,t-s.size*.3*f),m=s.size*(.25+.3*f);for(const p of Bi(e,d,g,m)){An(e,p,d,g,x,m,x+m,!0,i,"kaiju");const M=r.grids[p];M&&(M.heat=xi,M.lastBite=r.tick,M.batX=M.batY=0)}}const c=8*Math.sqrt(Math.max(1,s.size/20));let h=0;for(const u of r.chunks){if(!u.asleep||h>=xc)continue;const f=u.x-s.x,d=u.y-s.y,g=Math.hypot(f,d);g>l||g<1||(f*o+d*a)/g<Math.cos(XT)||(Hs(u,0,0,0,0),i.push({type:"chunkWake",id:u.id}),Oi(e,u,i),u.vx=o*c,u.vy=a*c,u.vz=c*.35,u.wx=re(r,-.5,.5),u.wy=re(r,-.5,.5),u.ztop=u.z+u.cell*.5+(u.vx*u.vx+u.vy*u.vy+u.vz*u.vz)/(2*Zn),h++)}h&&(e.pile.dirty=!0)}function Fi(e,t,n,i=0,r=0){const s=e.state.grids[t];s&&(s.heat=n,s.lastBite=e.state.tick,s.batX=i,s.batY=r)}function Hu(e,t,n){const i=e.state,r=i.monster,s=t.heat??0;if(!n.length||s<=0||i.tick-t.lastBite>YT)return;const o=_c(r.size,sn(i)),a=t.batX??0,l=t.batY??0;if(a||l){for(const c of n){const h=c.x-r.x,u=c.y-r.y,f=Math.hypot(h,u)||1,d=lg*o*Math.min(1,Math.sqrt(Fu/c.n))*re(i,.8,1.2);c.vx=(a+.4*h/f)*d,c.vy=(l+.4*u/f)*d,c.vz=.5*d*re(i,.7,1.1),c.wx=re(i,-1.5,1.5),c.wy=re(i,-1.5,1.5)}return}for(const c of n){const h=c.x-r.x,u=c.y-r.y,f=Math.hypot(h,u)||1,d=$T*s*o*Math.min(1,Math.sqrt(Fu/c.n))*re(i,.7,1.3);c.vx+=h/f*d,c.vy+=u/f*d,c.vz+=d*re(i,.4,.9),c.wx+=re(i,-1,1)*s,c.wy+=re(i,-1,1)*s}}function WA(e,t){if(!e.held.size)return;const n=e.state,i=n.physTick??n.tick,r=e.crowd>1;for(const[s,o]of e.held){if(r&&i-o.since<xA)break;e.held.delete(s);const a=n.grids[s];if(!a||a.alive===0)continue;const l=dg(e,a,s,o.x,o.y,o,r||!Po(e,o.x,o.y)?vc:1,t);if(Mn(e,s,l.count,t),a.alive===0){bc(e,s,t);continue}if(e.dirty.has(s)||e.dirty.set(s,{x:o.x,y:o.y,gx0:o.gx0,gy0:o.gy0,gx1:o.gx1,gy1:o.gy1,snap:!1}),r)break}}function Po(e,t,n){const i=e.state.monster,r=Lm(i.size,Ke.sphere),s=r*r;if((t-i.x)**2+(n-i.y)**2<=s)return!0;const o=e.state.trail;if(o){for(let a=0;a+1<o.length;a+=2)if((t-o[a])**2+(n-o[a+1])**2<=s)return!0}return!1}const qA=2;function h0(e,t){if(!e.dirty.size)return;const n=e.state;for(const[i,r]of e.dirty){const s=n.grids[i];if(!s||s.alive===0)continue;e.stats.settles++;const o=r.x,a=r.y;let l=0,c=0;const h=re(n,-.5,.5)*s.cell,u=Du(n,s,i,o+h,a-h);u.crumbs.cells.length&&(t.push({type:"cells",id:i,cells:u.crumbs.cells,fell:!0}),c+=u.crumbs.cells.length,l+=u.crumbs.pts),u.left.length&&t.push({type:"cells",id:i,cells:u.left,fell:!0,quiet:!0}),cr(e,u.chunks,i,t,"detach");let f={chunks:[],crumbs:{cells:[]}};if(r.snap!==!1){const d=e.held.get(i);if(e.crowd>1||d)d?(d.gx0=Math.min(d.gx0,r.gx0),d.gy0=Math.min(d.gy0,r.gy0),d.gx1=Math.max(d.gx1,r.gx1),d.gy1=Math.max(d.gy1,r.gy1),d.x=o,d.y=a):e.held.set(i,{x:o,y:a,gx0:r.gx0,gy0:r.gy0,gx1:r.gx1,gy1:r.gy1,since:n.physTick??n.tick});else{const g=dg(e,s,i,o,a,r,Po(e,o,a)?1:vc,t);f=g,c+=g.count,l+=g.pts}}if(u.chunks.length||u.crumbs.cells.length||f.chunks.length||f.crumbs.cells.length){const d=e.bounds.get(i);d&&zu(n.rubble,e.rubble,d[0]-s.cell,d[1]-s.cell,d[2]+s.cell,d[3]+s.cell)}if(s.alive>=Wl){const d=bE(s,o,a),[g,x]=s.yaw?zi(s.yaw,o,a):[o,a];if(d.crush){const m=s.nx*s.ny,p=m*s.zb,M=[];for(let v=0;v<m;v++)s.mat[p+v]!==Xt&&(M.push(p+v),l+=ln[s.mat[p+v]]?.score??0,s.mat[p+v]=Xt,s.alive--);if(s.feet)for(let v=0;v<s.feet.length;v++)s.feet[v]&&s.mat[v]!==Xt&&(M.push(v),l+=ln[s.mat[v]]?.score??0,s.mat[v]=Xt,s.alive--);M.length&&(t.push({type:"cells",id:i,cells:M,fell:!0}),c+=M.length);const y=Du(n,s,i,o,a);y.crumbs.cells.length&&(t.push({type:"cells",id:i,cells:y.crumbs.cells,fell:!0}),c+=y.crumbs.cells.length,l+=y.crumbs.pts),y.left.length&&t.push({type:"cells",id:i,cells:y.left,fell:!0,quiet:!0});for(const v of y.chunks)v.wx=0,v.wy=0,v.vx=0,v.vy=0;cr(e,y.chunks,i,t,"crush")}else if(d.unstable){const m=SE(n,s,i,d),p=e.bounds.get(i);p&&zu(n.rubble,e.rubble,p[0],p[1],p[2],p[3]),m.crumbs.cells.length&&(t.push({type:"cells",id:i,cells:m.crumbs.cells,fell:!0}),c+=m.crumbs.cells.length,l+=m.crumbs.pts),cr(e,m.chunks,i,t,"fell")}else for(let m=0;m<qA;m++){const p=dS(s,g,x);if(!p)break;const M=CE(n,s,i,p);t.push({type:"cells",id:i,cells:M.left,fell:!0,quiet:!0}),cr(e,M.chunks,i,t,"waist")}}Mn(e,i,c,t),s.alive===0&&bc(e,i,t)}e.dirty.clear()}function Io(e,t,n,i,r){e.stats.solidAt++;const s=Math.floor((t-.5)/Ge),o=Math.floor((t+.5)/Ge),a=Math.floor((n-.5)/Ge),l=Math.floor((n+.5)/Ge);for(let c=s;c<=o;c++)for(let h=a;h<=l;h++){const u=e.hash.get(ks(c,h));if(u)for(let f=0;f<u.length;f++){const d=u[f];if(d===r||e.goneSet.has(d))continue;const g=e.bounds.get(d);if(g[0]>t||g[2]<t||g[1]>n||g[3]<n)continue;const x=e.state.grids[d];if(x){const[M,y]=Ef(x,t,n),v=Math.floor((M-x.ox)/x.cell),_=Math.floor((y-x.oy)/x.cell),b=Math.floor((i-x.oz)/x.cell);if(v<0||_<0||b<0||v>=x.nx||_>=x.ny||b>=x.nz)continue;if(x.mat[v+x.nx*(_+x.ny*b)]!==Xt)return d;continue}const m=e.byId.get(d),p=ZA(e,m);if(m.lm?zm(m.lm,t,n,i-p.base):iS(p.vols,t,n,i-p.base))return d}}return null}function XA(e,t,n,i){const r=e.state.monster,s=Rs(r.size)*1.05,o=r.z+r.size,a=o-s;if(i<r.z||i>o)return!1;const l=i>a?Math.sqrt(Math.max(0,s*s-(i-a)*(i-a))):s;return(t-r.x)**2+(n-r.y)**2<l*l}function Df(e,t){return{solidAt:(n,i,r,s)=>Io(e,n,i,r,s),hit(n,i,r,s,o,a,l){An(e,n,i,r,s,o,s+o,!0,t,"piece",a,l)},body:(n,i,r)=>pg(e,n,i,r),bodyV:e.bodyV,bodyAxis:[e.state.monster.x,e.state.monster.y],bodyR:Rs(e.state.monster.size)}}function pg(e,t,n,i){const r=e.state.monster,s=Rs(r.size)*1.05,o=r.z,a=r.z+r.size,l=a-s;if(i<o||i>a)return null;const c=t-r.x,h=n-r.y,u=c*c+h*h,f=i>l?Math.sqrt(Math.max(0,s*s-(i-l)*(i-l))):s;if(u>=f*f)return null;const d=Math.sqrt(u),g=i>l?1:0;return d<.001?[Math.cos(r.heading),Math.sin(r.heading),g,f]:[c/d,h/d,g,f-d]}function u0(e,t,n,i,r){if(e.goneSet.has(t))return!1;const s=e.state.grids[t];if(!s)return!0;if(s.alive===0)return!1;const[o,a]=s.yaw?zi(s.yaw,n,i):[n,i],l=Math.floor((o-s.ox)/s.cell),c=Math.floor((a-s.oy)/s.cell),h=Math.floor((r-s.oz)/s.cell);for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++)for(let d=-1;d<=1;d++){const g=l+d,x=c+f,m=h+u;if(!(g<0||x<0||m<0||g>=s.nx||x>=s.ny||m>=s.nz)&&s.mat[g+s.nx*(x+s.ny*m)]!==Xt)return!0}return!1}function ku(e,t){const n=e.state.ropes??={};return n[t.key]??=MS(t)}function $A(e,t,n,i){if(!n.length)return;const r=ku(e,t),s=r.pos;for(const o of n){if(r.cut.includes(o))continue;r.cut.push(o),o<t.n-1&&(r.cable=1);const a=t.edges[o*2],l=t.edges[o*2+1];i.push({type:"rope",what:"snap",x:(s[a*3]+s[l*3])/2,y:(s[a*3+1]+s[l*3+1])/2,z:(s[a*3+2]+s[l*3+2])/2})}r.still=0}function mg(e,t,n,i,r){const s=[Math.min(t[0],n[0])-i,Math.min(t[1],n[1])-i,Math.min(t[2],n[2])-i],o=[Math.max(t[0],n[0])+i,Math.max(t[1],n[1])+i,Math.max(t[2],n[2])+i];for(const a of e.ropes.values()){const l=e.state.ropes?.[a.key],c=SS(a,l);o[0]<c[0]||s[0]>c[3]||o[1]<c[1]||s[1]>c[4]||o[2]<c[2]||s[2]>c[5]||$A(e,a,TS(a,l,t,n,i),r)}}function YA(e,t){if(!e.ropes.size)return;const n=e.state.monster,i=Rs(n.size);mg(e,[n.x,n.y,n.z+i],[n.x,n.y,n.z+n.size-i],i,t)}function jA(e,t,n){if(!e.ropes.size)return;const i=e.state,r={floor:(o,a)=>Ao(e.world.terrain,o,a),solid:(o,a,l)=>Io(e,o,a,l,"")!==null,hull:(o,a,l)=>pg(e,o,a,l)},s=new Set;for(const o of e.ropes.values()){let a=i.ropes?.[o.key];for(let l=0;l<2;l++){const c=o.ends[l];!c||a?.loose.includes(l)||u0(e,c.b,c.x,c.y,c.z)||(a??=ku(e,o),a.loose.push(l),a.cable=1,a.still=0,n.push({type:"rope",what:"free",x:c.x,y:c.y,z:c.z}))}for(let l=0;l<o.hang.length;l++){const c=o.hang[l].pin;a?.freed.includes(l)||!i.grids[c.b]&&!e.goneSet.has(c.b)||u0(e,c.b,c.x,c.y,c.z)||(a??=ku(e,o),a.freed.push(l),a.still=0)}if(a){wS(o,a,t,r);for(let l=0;l<o.hang.length;l++){if(a.dead.includes(l)||bS(o,a,l))continue;a.dead.push(l);const c=o.hang[l];e.slack.has(c.key)||(e.slack.add(c.key),(i.slack??=[]).push(c.key),s.add(c.pin.b))}}}for(const o of s)KA(e,o,n)}function KA(e,t,n){const i=e.state;let r=i.grids[t];if(!r){if(e.goneSet.has(t))return;const s=e.byId.get(t);if(!s||(r=Lf(e,t,s),r.total===0))return;i.grids[t]=r,i.score.buildings++,n.push({type:"voxelised",id:t})}gg(e,t,r)}function gg(e,t,n){if(!n.holds||!n.feet||!e.slack.size)return;let i=1/0,r=1/0,s=-1/0,o=-1/0,a=null;for(const[c,h]of Object.entries(n.holds)){if(!e.slack.has(c)||!n.feet[h])continue;n.feet[h]=0;const u=h%n.nx,f=Math.floor(h/n.nx)%n.ny;i=Math.min(i,u),r=Math.min(r,f),s=Math.max(s,u),o=Math.max(o,f),a??=Sf(n,h)}if(!a)return;const l=e.dirty.get(t);l&&(i=Math.min(i,l.gx0),r=Math.min(r,l.gy0),s=Math.max(s,l.gx1),o=Math.max(o,l.gy1)),e.dirty.set(t,{x:a[0],y:a[1],gx0:i,gy0:r,gx1:s,gy1:o})}const f0=new WeakMap;function ZA(e,t){let n=f0.get(t);return n||f0.set(t,n={vols:Bm(t),base:fc(e.world.terrain,t)}),n}function bc(e,t,n){e.state.grids[t],!e.goneSet.has(t)&&(e.state.gone.push(t),e.goneSet.add(t),Mn(e,t,0,n,!0),n.push({type:"collapsed",id:t}))}function JA(e,t){const{state:n}=e,i=[],r=t.physics!==!1;n.physTick===void 0&&(n.physTick=n.tick),Object.assign(Ke,Xm,n.tune),t.struck?.length&&HA(n,t.struck,i);const s=n.monster;PA(s,t.size),ur.splitMin=Da*Af(s.size),ur.sand=$S(s.size,Ke.sand),ur.rest=XS(s.size);const o=(s.fly??0)>0;s.fly=Math.max(0,Math.min(1,(s.fly??0)+(t.flying?1:-1)*he/MT));const a=s.fly>0,l=o&&!a,c=Math.min(1,Math.max(0,(Gl(e.world.terrain,s.x,s.y)-s.z)/(s.size*.5))),h=_c(s.size,sn(n))*(t.speedScale??1)*(1-.45*c);let u=0,f=0;if(t.target){const E=t.target.x-s.x,T=t.target.y-s.y,S=Math.hypot(E,T);if(S>((s.vx??0)!==0||(s.vy??0)!==0?.01:.25)){const w=Math.min(a?h+(bT-h)*s.fly:h,S/he);u=E/S*w,f=T/S*w}}else{const E=h*Xp,T=Math.hypot(t.moveX,t.moveY);let S=0,w=0;if(T>.05){const U=Math.min(1,T)/T;S=t.moveX*U*E,w=t.moveY*U*E}const A=s.vx??0,C=s.vy??0,R=S-A,I=w-C,N=Math.hypot(R,I),F=S*A+w*C>=0&&Math.hypot(S,w)>=Math.hypot(A,C),H=E/(F?gT:xT)*he;N<=H?(u=S,f=w):(u=A+R/N*H,f=C+I/N*H)}if((s.rush??0)>0&&!a){const E=h*Xp*(sa[sn(n).special??"pulse"].pace??1),T=s.aim??s.heading;u=Math.cos(T)*E,f=Math.sin(T)*E,s.rush=s.rush-1;const S=sa[sn(n).special??"pulse"];s.rush===0&&S.land&&Bu(e,Rs(s.size)*2.2*sn(n).stomp*(S.landScale??1),Rs(s.size),i),s.rush===0&&S.slash&&vg(e,T,ET*s.size,s.z+s.size*.4,i),S.air&&s.rush%AT===0&&yg(e,s.x,s.y,Rs(s.size)*RT,i)}s.vx=u,s.vy=f;const d=u!==0||f!==0,g=n.distance;e.bodyV[0]=u,e.bodyV[1]=f;const x=(s.rush??0)>0||(s.faceT??0)>0;if((s.faceT??0)>0&&s.faceT--,d||x){const E=!t.target&&Math.hypot(t.moveX,t.moveY)>.05;let S=(x&&s.aim!==void 0?s.aim:E?Math.atan2(t.moveY,t.moveX):Math.atan2(f,u))-s.heading;for(;S>Math.PI;)S-=2*Math.PI;for(;S<-Math.PI;)S+=2*Math.PI;const w=KT*he*(x?2:1);s.heading+=Math.max(-w,Math.min(w,S))}d&&(s.x+=u*he,s.y+=f*he,n.distance+=Math.hypot(u,f)*he),FA(e,s),s.z=Ao(e.world.terrain,s.x,s.y),a&&(s.z=Math.max(s.z,Gl(e.world.terrain,s.x,s.y))+s.fly*s.fly*(3-2*s.fly)*_T*s.size);const m=Rs(s.size),p=(s.rush??0)>0&&!!sa[sn(n).special??"pulse"].air;(d||l)&&!a&&!p&&(T3(e,m,i),r&&E3(e,m,i),S3(e,g)),a||YA(e,i),s.stompCooldown>0&&s.stompCooldown--;const M=s.power??={ranged:Vl(),stomp:Vl()},y=sn(n),v=y.id===gc.id?0:Ke.tire;l||t.stomp&&s.stompCooldown===0&&!a&&Ap(M.stomp)?(s.stompCooldown=ZT,Bu(e,m*2.2*y.stomp,m,i),l||Rp(M.stomp,LS(y,v))):Cp(M.stomp,Tp.stomp,!!t.stomp&&!a),(s.specialCool??0)>0&&s.specialCool--,t.special&&!a&&!(s.specialCool??0)&&kA(e,m,t.aim??s.heading,i),n.shots?.length&&GA(e,i);const _=!!t.breath&&!a&&Ap(M.ranged),b=_?t3(e,i):0;if(b>0&&v>0?Rp(M.ranged,IS(y,b,v)):Cp(M.ranged,Tp.ranged,_),!_&&(s.aimYaw||s.aimPitch)&&Mg(s,0,0),r){const E=he*Math.max(1,Math.min(QT,t.physDt??1));Iu(E);const T=Math.sqrt(Math.max(1,n.monster.size/nA));e.shatterCredit=Math.min(cg*T,e.shatterCredit+sA*T*(E/he)),n.physTime=(n.physTime??(n.physTick??0)*he)+E,h0(e,i),w3(e,i,E),h0(e,i),WA(e,i),jA(e,Math.min(E,Tf*he),i),eT(n.rubble,e.rubble,n.physTick),e.stats.rubble=n.physTick%60?e.stats.rubble:iT(n.rubble),n.physTick%600===0&&g3(n),n.physTick++}if(n.tick%mA===0){const E=n.trail??=[];E.push(s.x,s.y),E.length>gA*2&&E.splice(0,2)}return e.rubble.dirty.size&&(i.push({type:"rubble",chunks:[...e.rubble.dirty]}),e.rubble.dirty.clear()),n.tick++,i}function QA(e,t,n="atomic",i=ag.atomic){const r=e.state.monster,s=r.size,o=sn(e.state).breath,a=s*bA*i.range*Math.sqrt(o),l=Df(e,t);Uf(e,a);const c=r.aimYaw??0,h=r.aimPitch??0,u=r.heading+c*.5,f=r.x+Math.cos(u)*s*i.from[0],d=r.y+Math.sin(u)*s*i.from[0],g=r.z+s*i.from[1],x=SA*i.sweep,m=i.spread,p=e.state.tick,M=r.heading+c+x*Math.sin(p*.11)+re(e.state,-.02,.02),y=Math.cos(M),v=Math.sin(M),_=Math.tan(Math.atan(ra)+h)+x*.8*Math.sin(p*.07+1.3)+re(e.state,-.02,.02),b=1/Math.hypot(1,_),E=y*b,T=v*b,S=_*b,w=Math.max(1.2,s*wA*i.radius*o),A=e.state.tick%i.every===0;let C=!1,R=f,I=d,N=g,F="",H=i.pierce;const U=Math.min(s*Kl,If);let B=s*.4;for(let D=s*.4;D<a;D+=U){if(R=f+E*D,I=d+T*D,N=g+S*D,N<Mc(e,R,I)){C=!0;break}const G=l.solidAt(R,I,N,F),X=w+D*m;if(G){if(A&&re(e.state,0,1)<(w/X)**2){const Z=Math.max(X,(e.state.grids[G]?.cell??2)*.9);An(e,G,R,I,N,Z,N+Z,!0,t,"breath")}if(H>0){H--,F=G;continue}C=!0;break}if(D<B)continue;B+=s*Kl;let W=null;for(const Z of e.state.chunks)if(Z.n>2&&OE(Z,R,I,N)){W=Z;break}if(W){const Z=A?Qm(W,R,I,N,Math.max(w,W.cell*.9)):{crumbs:[],cells:[]};Z.cells.length&&(e.stats.lost.breath+=Z.cells.length,W.asleep&&(Hs(W,0,0,0,0),t.push({type:"chunkWake",id:W.id}),e.pile.dirty=!0),e.shredded.add(W),t.push({type:"crumbs",pieces:Z.crumbs}),Fs(e,Z.crumbs,W.cell),W.scored||Mn(e,W.bid,Z.cells.length,t)),C=!0;break}}A&&mg(e,[f,d,g],[R,I,N],w,t),t.push({type:"breath",x:f,y:d,z:g,ex:R,ey:I,ez:N,hit:C,spread:m,kind:n,r:w})}function t3(e,t){const n=sn(e.state).ranged??"atomic",i=ag[n];return i.engine==="beam"?(QA(e,t,n,i),1):(i.engine==="volley"?n3(e,n,i,t):i3(e,n,i,t))?i.every:0}function xg(e,t){const n=e.heading+(e.aimYaw??0)*.5,i=e.size;return[e.x+Math.cos(n)*i*t[0],e.y+Math.sin(n)*i*t[0],e.z+i*t[1]]}function e3(e,t,n,i,r){const s=e.state.monster,o=s.heading+(s.aimYaw??0),a=Math.tan(Math.atan(ra)+(s.aimPitch??0)),l=1/Math.hypot(1,a),c=Math.cos(o)*l,h=Math.sin(o)*l,u=a*l,f=Math.min(s.size*Kl,If*2);for(let x=s.size*.4;x<r;x+=f){const m=t+c*x,p=n+h*x,M=i+u*x,y=cn(e.world.terrain,m,p);if(M<y||Io(e,m,p,M,""))return[m,p,Math.max(M,y)]}const d=t+Math.cos(o)*r,g=n+Math.sin(o)*r;return[d,g,cn(e.world.terrain,d,g)]}function n3(e,t,n,i){const r=e.state,s=r.monster,o=s.size,a=o*n.range*Math.sqrt(sn(r).breath);if(Uf(e,a),r.tick%n.every!==0||(r.shots?.length??0)>=CT)return!1;const[l,c,h]=xg(s,n.from),[u,f,d]=e3(e,l,c,h,a),g=n.speed*Math.sqrt(Math.max(1,o/20)),x=9.8*Math.sqrt(Math.max(1,o/20)),m=Math.atan2(f-c,u-l),p=-Math.sin(s.heading),M=Math.cos(s.heading);for(let y=0;y<n.count;y++){const v=(n.count>1?(y/(n.count-1)-.5)*n.spread:0)+re(r,-.03,.03),_=(n.count>1?y%2?1:-1:0)*o*.14,b=l+p*_,E=c+M*_,T=m+v,S=Math.hypot(u-b,f-E);let w,A,C;if(n.lob){const R=Math.max(.8,2*Math.sqrt(2*(n.arc??PT)*S/x));w=Math.cos(T)*S/R,A=Math.sin(T)*S/R,C=(d-h)/R+.5*x*R}else if(n.homing>0)w=Math.cos(T+v)*g*.8,A=Math.sin(T+v)*g*.8,C=g*.6;else{const R=Math.hypot(S,d-h)||1;w=Math.cos(T)*g*S/R,A=Math.sin(T)*g*S/R,C=g*(d-h)/R}(r.shots??=[]).push({x:b,y:E,z:h,vx:w,vy:A,left:a*(n.bounce?3:1.6),r:Math.max(2,n.bite*o),k:n.k,pierce:n.pierce,last:"",vz:C,g:n.lob?x:0,tx:u,ty:f,tz:d,turn:n.homing,b:n.bounce??0})}return i.push({type:"launch",kind:t,x:l,y:c,z:h,n:n.count}),!0}function i3(e,t,n,i){const r=e.state,s=r.monster,o=s.size,a=o*n.reach*Math.sqrt(sn(r).breath);if(Uf(e,a),r.tick%n.every!==0)return!1;const l=s.heading+(s.aimYaw??0),[c,h,u]=xg(s,n.from);for(let f=1;f<=4;f++){const d=f/4,g=Math.max(2,n.bite*o*(.7+.6*d));for(const x of[-.7,0,.7]){const m=l+x*n.half,p=c+Math.cos(m)*a*d,M=h+Math.sin(m)*a*d,y=Math.max(cn(e.world.terrain,p,M)+2,u-o*.35*d);for(const v of Bi(e,p,M,g))An(e,v,p,M,y,g,y+g,!0,i,"kaiju"),Fi(e,v,xi)}}return s3(e,l,a,n.half,n.push,i),i.push({type:"cone",kind:t,x:c,y:h,z:u,aim:l,reach:a,half:n.half}),!0}function s3(e,t,n,i,r,s){const o=e.state,a=o.monster,l=Math.cos(t),c=Math.sin(t),h=r*Math.sqrt(Math.max(1,a.size/20));let u=0;for(const f of o.chunks){if(!f.asleep||u>=xc)continue;const d=f.x-a.x,g=f.y-a.y,x=Math.hypot(d,g);x>n||x<1||(d*l+g*c)/x<Math.cos(i)||(Hs(f,0,0,0,0),s.push({type:"chunkWake",id:f.id}),Oi(e,f,s),f.vx=d/x*h,f.vy=g/x*h,f.vz=h*.35,f.wx=re(o,-.5,.5),f.wy=re(o,-.5,.5),f.ztop=f.z+f.cell*.5+(f.vx*f.vx+f.vy*f.vy+f.vz*f.vz)/(2*Zn),u++)}u&&(e.pile.dirty=!0)}function vg(e,t,n,i,r){const s=e.state.monster,o=Math.max(3,n*.22);for(let a=0;a<Yp;a++){const l=t+(a/(Yp-1)-.5)*2*wT,c=s.x+Math.cos(l)*n*.75,h=s.y+Math.sin(l)*n*.75;for(const u of Bi(e,c,h,o))Fi(e,u,xi),An(e,u,c,h,i,o,i+o,!0,r,"kaiju"),Fi(e,u,xi)}r.push({type:"stomp",x:s.x+Math.cos(t)*n*.6,y:s.y+Math.sin(t)*n*.6,r:n*.6})}function r3(e,t,n){const i=e.state,r=i.monster,s=(r.paws??0)%2===0?-1:1;r.paws=(r.paws??0)+1;const o=IT*r.size,a=r.z+LT*r.size,l=Math.max(3,DT*r.size),c=lg*_c(r.size,sn(i)),h=(g,x)=>{const m=c*Math.min(1,Math.sqrt(Fu/Math.max(1,g.n)))*re(i,.8,1.2),p=s*Math.sin(x),M=-s*Math.cos(x);g.vx=(p+.4*Math.cos(x))*m,g.vy=(M+.4*Math.sin(x))*m,g.vz=.5*m*re(i,.7,1.1),g.wx=re(i,-1.5,1.5),g.wy=re(i,-1.5,1.5)};for(let g=0;g<Kp;g++){const x=t-s*(g/(Kp-1)-.5)*2*Zp,m=r.x+Math.cos(x)*o,p=r.y+Math.sin(x)*o,M=s*Math.sin(x),y=-s*Math.cos(x);for(const v of Bi(e,m,p,l)){Fi(e,v,xi,M,y);const _=i.chunks,b=_.length;if(An(e,v,m,p,a,l,a+l,!0,n,"kaiju"),Fi(e,v,xi,M,y),i.chunks===_)for(let E=b;E<_.length;E++)h(_[E],x)}}const u=Math.cos(t),f=Math.sin(t);let d=0;for(const g of i.chunks){if(!g.asleep||d>=xc)continue;const x=g.x-r.x,m=g.y-r.y,p=Math.hypot(x,m);p>o+l||p<o*.3||g.z>a+l||(x*u+m*f)/p<Math.cos(Zp+.2)||(Hs(g,0,0,0,0),n.push({type:"chunkWake",id:g.id}),Oi(e,g,n),h(g,Math.atan2(m,x)),g.ztop=g.z+g.cell*.5+(g.vx*g.vx+g.vy*g.vy+g.vz*g.vz)/(2*Zn),d++)}return d&&(e.pile.dirty=!0),s}function yg(e,t,n,i,r){const s=cn(e.world.terrain,t,n);r.push({type:"stomp",x:t,y:n,r:i});for(const o of Bi(e,t,n,i))Fi(e,o,ya),An(e,o,t,n,s,i,s+i,!0,r,"kaiju"),Fi(e,o,ya);Pf(e.state.rubble,e.rubble,t,n,i*.5,.2,.7),r.push({type:"puff",x:t,y:n,z:s,amount:.6,r:i})}function Uf(e,t){const n=e.state.monster,i=n.size,r=n.x+Math.cos(n.heading)*i*.36,s=n.y+Math.sin(n.heading)*i*.36,o=n.z+i*.78,a=1/Math.hypot(1,ra),l=Math.cos(n.heading)*a,c=Math.sin(n.heading)*a,h=ra*a;let u=!1;for(let g=i*.4;g<t&&!u;g+=Math.min(i*Kl,If*2)){const x=r+l*g,m=s+c*g,p=o+h*g;if(p<Mc(e,x,m))break;const M=e.hash.get(ks(Math.floor(x/Ge),Math.floor(m/Ge)));if(M)for(const y of M){if(e.goneSet.has(y))continue;const v=e.bounds.get(y);if(v[0]>x||v[2]<x||v[1]>m||v[3]<m)continue;const _=e.byId.get(y);if(p<cn(e.world.terrain,x,m)+xr(_)&&Ia(x,m,_.r)){u=!0;break}}}let f=0,d=0;if(!u){let g=-1;for(const x of Bi(e,n.x,n.y,t)){if(e.goneSet.has(x))continue;const m=e.bounds.get(x),p=e.byId.get(x),M=(m[0]+m[2])/2,y=(m[1]+m[3])/2,v=Math.hypot(M-r,y-s);if(v>t||v<i*.5||v<=g)continue;let _=Math.atan2(y-s,M-r)-n.heading;for(;_>Math.PI;)_-=2*Math.PI;for(;_<-Math.PI;)_+=2*Math.PI;if(Math.abs(_)>EA)continue;const b=cn(e.world.terrain,M,y)+xr(p)/2;g=v,f=_,d=Math.max(-i0,Math.min(i0,Math.atan2(b-o,v)-Math.atan(ra)))}}Mg(n,f,d)}function Mg(e,t,n){const i=TA*he,r=e.aimYaw??0,s=e.aimPitch??0;e.aimYaw=r+Math.max(-i,Math.min(i,t-r)),e.aimPitch=s+Math.max(-i,Math.min(i,n-s))}function Zl(e,t,n,i=!1){const r=Ua(t);let s=1/0,o=1/0;for(let l=0;l<r.length;l+=3){const[c,h,u]=Ni(t,r[l],r[l+1],r[l+2]);if(u<o&&(o=u),Io(e,c,h,u-t.cell,t.onto?"":t.bid)){s=Math.min(s,0);continue}s=Math.min(s,u-t.cell*.5-Mc(e,c,h))}if(s>t.cell||!i&&(Math.hypot(t.vx,t.vy,t.vz)>cA||Math.hypot(t.wx,t.wy,t.wz)>.5)||t.z-o>.5*Math.min(t.nx,t.ny,t.nz)*t.cell+t.cell)return!1;const a=Df(e,n);for(let l=0;l<r.length;l+=3){const[c,h,u]=Ni(t,r[l],r[l+1],r[l+2]);if(a.body(c,h,u))return!1}return s!==1/0&&s>0&&(t.z-=s),t.asleep=!0,t.hinge=null,t.vx=t.vy=t.vz=0,t.wx=t.wy=t.wz=0,t.scored||(t.scored=!0,Mn(e,t.bid,pc(t).cells,n)),n.push({type:"chunkLanded",id:t.id,x:t.x,y:t.y,z:t.z}),ug(e,t),!0}function o3(e,t){if(!e.shredded.size)return;const n=e.state,i=new Set,r=[];for(const s of e.shredded){if(s.n<Ro){t.push({type:"chunkGone",id:s.id}),i.add(s);continue}s.hinge&&s.n<.5*s.n0&&(s.hinge=null,s.hits=0);const o=BE(n,s);if(o.length){t.push({type:"chunkGone",id:s.id}),i.add(s);for(const l of o)r.push(l),t.push({type:"chunkBorn",id:l.id,bid:s.bid});e.stats.splits++;continue}const a=[];for(let l=0;l<s.mat.length;l++)s.mat[l]===Xt&&a.push(l);t.push({type:"chunkCells",id:s.id,cells:a})}e.shredded.clear(),i.size&&(n.chunks=n.chunks.filter(s=>!i.has(s))),e.stats.born.fracture+=r.length;for(const s of r)n.chunks.push(s)}function a3(e,t,n,i,r){t.grindCool=MA;const s=FE(e.state,t,n,t.cell*_A*(Po(e,t.x,t.y)?1:vc),4);if(!(!s.pieces.length&&!s.cells)){for(const o of s.pieces)r.push(o),i.push({type:"chunkBorn",id:o.id,bid:t.bid});e.stats.born.shed+=s.pieces.length,s.cells&&(e.stats.lost.shed+=s.cells,i.push({type:"crumbs",pieces:s.crumbs}),Fs(e,s.crumbs,t.cell),t.scored||Mn(e,t.bid,s.cells,i)),i.push({type:"puff",x:n[0],y:n[1],z:n[2],amount:.4}),e.shredded.add(t)}}function Rl(e,t,n,i=!1){const r=[],s=[],o=Math.max(1,Math.floor(t.n/24));for(let a=0,l=0;a<t.mat.length;a++){if(t.mat[a]===Xt)continue;const c=l++%o===0;if(!c&&!i)continue;const[h,u,f]=Ni(t,a%t.nx,Math.floor(a/t.nx)%t.ny,Math.floor(a/(t.nx*t.ny)));c&&r.push(h,u,f,t.mat[a]),i&&s.push(h,u,f,t.mat[a])}t.scored||(t.scored=!0,Mn(e,t.bid,pc(t).cells,n)),n.push({type:"chunkGone",id:t.id,melt:!0},{type:"crumbs",pieces:r}),t.asleep?(e.pile.dirty=!0,Oi(e,t,n),i&&Fs(e,s,t.cell)):Fs(e,r,t.cell)}function _g(e,t){return`${Math.floor(e/up)},${Math.floor(t/up)}`}function bg(e,t,n){const i=e.dust?.[_g(t,n)];return i?i[0]*.5**(((e.physTick??e.tick)-i[1])/Im):0}function zf(e,t,n,i){e.dust||(e.dust={}),e.dust[_g(t,n)]=[bg(e,t,n)+i,e.physTick??e.tick]}const l3=40,c3=60,h3=12,u3=48,f3=6,d3=3;function p3(e,t){const n=e.state;if((n.physTick??n.tick)%d3)return;let i=null;for(const r of n.chunks)if(!(r.asleep||r.hinge||r.n>u3||r.age<c3||bg(n,r.x,r.y)<l3)&&m3(e,r)){if(r.n<=h3)e.stats.lost.dust+=r.n,Rl(e,r,t),(i??=new Set).add(r);else if(Math.hypot(r.vx,r.vy,r.vz)<f3&&Zl(e,r,t,!0))e.stats.dustParks++;else continue;t.push({type:"puff",x:r.x,y:r.y,z:r.z,amount:Math.min(1,.2+r.n/80),r:r.radius})}i&&(n.chunks=n.chunks.filter(r=>!i.has(r)))}function m3(e,t){const n=Ua(t);for(let i=0;i<n.length;i+=3){const[r,s,o]=Ni(t,n[i],n[i+1],n[i+2]);if(o-t.cell*.5-Mc(e,r,s)<=t.cell)return!0}return!1}function g3(e){const t=e.physTick??e.tick;for(const[n,i]of Object.entries(e.dust??{}))i[0]*.5**((t-i[1])/Im)<.5&&delete e.dust[n]}function Fs(e,t,n){const i=t.length/4;if(!i)return;const r=new Map;for(let o=0;o<i;o++){const a=t[o*4],l=t[o*4+1],c=t[o*4+2],h=ks(Math.floor(a/n0),Math.floor(l/n0))*128+(Math.floor(c/hA)&127),u=r.get(h);u?(u.x+=a,u.y+=l,u.z+=c,u.c++):r.set(h,{x:a,y:l,z:c,c:1,mat:t[o*4+3]})}const s=n*n*n*Xl;for(const o of r.values())zf(e.state,o.x/o.c,o.y/o.c,o.c);for(const o of r.values())tT(e.state.rubble,e.rubble,e.state.physTick??e.state.tick,o.x/o.c,o.y/o.c,o.z/o.c,o.c*s,o.mat)}const x3=e=>e.gen<xa&&e.n>=ur.splitMin&&Math.max(e.nx,e.ny,e.nz)*e.cell>ur.rest,v3=4,y3=10;function M3(e,t,n){const i=[];if(Nf(e,t,t.x,t.y,t.z,y3,n,i,void 0,Math.max(2,Math.round(v3*Ke.pieces))),!i.includes(t)){e.stats.splits++,n.push({type:"puff",x:t.x,y:t.y,z:t.z-t.radius*.4,amount:Math.min(.6,.15+t.n/800),r:t.radius*.6}),t.asleep=!1,e.pile.dirty=!0,Oi(e,t,n),e.state.chunks=e.state.chunks.filter(r=>r!==t);for(const r of i)e.state.chunks.push(r)}}const d0=e=>e.n<=lA||e.n*e.cell*e.cell*e.cell<=ur.sand;function _3(e,t,n){let i=0;for(let r=0;r<t.mat.length&&!i;r++)i=t.mat[r];t.scored||(t.scored=!0,Mn(e,t.bid,pc(t).cells,n)),Yl(e.state.rubble,e.rubble,t.x,t.y,t.n*t.cell*t.cell*t.cell*Xl,i),zf(e.state,t.x,t.y,t.n),t.asleep=!1,e.pile.dirty=!0,n.push({type:"chunkGone",id:t.id,melt:!0})}function Oi(e,t,n,i=0){if(!(i>6||t.n<=2))for(const r of yc(e,t.x,t.y,t.radius,!0).slice())!r.asleep||r===t||r.z<=t.z+.5||Math.hypot(r.x-t.x,r.y-t.y)>(r.radius+t.radius)*.6||(Hs(r,0,0,0,0),n.push({type:"chunkWake",id:r.id}),e.pile.dirty=!0,Oi(e,r,n,i+1))}function Nf(e,t,n,i,r,s,o,a,l,c=0){const h=e.state,u=NE(h,t,n,i,r,s,l,(Po(e,n,i)?e.crowd:e.crowd*vA)*Math.sqrt(Af(h.monster.size)),c);if(!u.pieces.length&&!u.cells){t.gen=xa,Zl(e,t,o),a.push(t);return}if(c){let f=0;for(const d of u.pieces)f=Math.max(f,d.n);if(u.pieces.length<2||f*10>t.n*9){t.gen=xa,a.push(t);return}}o.push({type:"chunkGone",id:t.id}),e.stats.born[l?"conflict":"split"]+=u.pieces.length;for(const f of u.pieces)a.push(f),o.push({type:"chunkBorn",id:f.id,bid:t.bid});u.cells&&(e.stats.lost[l?"conflict":"split"]+=u.cells,o.push({type:"crumbs",pieces:u.crumbs}),t.scored||Mn(e,t.bid,u.cells,o),Fs(e,u.crumbs,t.cell))}function b3(e,t,n,i,r,s,o){if(t.impact<4)return;const a=t.onto?"":t.bid,l=s.solidAt(n,i,r-t.cell,a)??s.solidAt(n,i,r,a);l&&An(e,l,n,i,r,t.cell*2,r+t.cell*2,!0,o,"piece",t.n,t.impact),o.push({type:"puff",x:n,y:i,z:r,amount:Math.min(1,t.n*.01)})}function w3(e,t,n=he){const i=e.state,r=[];for(const d of i.chunks)d.asleep||r.push(d);e.crowd=Math.max(1,r.length/Tl);const s=new Set,o=[];if(r.length){const{woke:d,grinds:g}=HE(r,T=>yc(e,T.x,T.y,T.radius,!0));for(const T of d)t.push({type:"chunkWake",id:T.id}),e.pile.dirty=!0,Oi(e,T,t);for(const T of g){for(const S of[T.a,T.b]){if(S.grindCool>0)continue;const w=S===T.a?T.b:T.a,A=Math.min(1,2*w.mass/(S.mass+w.mass));if(A<.15)continue;S.grindCool=yA;const C=S.cell*(.45+Math.min(1.2,T.speed/12)*(.5+S.brittle))*A,R=Qm(S,T.x,T.y,T.z,C);R.cells.length&&(e.stats.lost.grind+=R.cells.length,e.shredded.add(S),t.push({type:"crumbs",pieces:R.crumbs}),Fs(e,R.crumbs,S.cell),S.scored||Mn(e,S.bid,R.cells.length,t))}t.push({type:"puff",x:T.x,y:T.y,z:T.z,amount:.3})}const x=Df(e,t),m=BA(e),p=[],M=i.monster,y=Lm(M.size,Ke.sphere);let v=0,_=0,b=0,E=0;for(const T of r){if(T.asleep)continue;let S=pA(T,n);S<1?(b++,E+=S):(S=dA(T,M.x,M.y,y,n),S>1&&(v++,_+=S)),S!==1&&Iu(n*S,n);const w=zE(T,m,x,t);if(S!==1&&Iu(n),w.r==="flying"){w.struck&&a3(e,T,w.struck,t,o);continue}if(w.r==="crumble"){w.inside?(e.stats.lost.conflict+=T.n,Rl(e,T,t),s.add(T)):Zl(e,T,t)||(T.age=Lu-60);continue}if(b3(e,T,w.x,w.y,w.z,x,t),w.r==="split"){e.stats.splits++,p.length=0,Nf(e,T,w.x,w.y,w.z,Math.max(T.impact,w.inside?10:0),t,p,w.inside);for(const A of p)A!==T&&o.push(A);p.includes(T)||s.add(T);continue}T.asleep=!0,T.scored||(T.scored=!0,Mn(e,T.bid,pc(T).cells,t)),ug(e,T)}e.stats.dry=v,e.stats.dryRate=v?_/v:1,e.stats.capped=b,e.stats.capRate=b?E/b:1}else e.stats.dry=0,e.stats.capped=0;s.size&&(i.chunks=i.chunks.filter(d=>!s.has(d)));for(const d of o)i.chunks.push(d);o3(e,t),p3(e,t);let a=0,l=0,c=0,h=null;for(const d of i.chunks)d.asleep?(l+=d.n,d0(d)?c++:!h&&x3(d)&&(h=d)):a++;if(c){const d=[],g=[];for(const x of i.chunks)x.asleep&&d0(x)?(l-=x.n,e.stats.lost.small+=x.n,g.push(x)):d.push(x);i.chunks=d;for(const x of g)_3(e,x,t),Oi(e,x,t)}if(h&&a<xh&&(l-=h.n,M3(e,h,t),h.asleep&&(l+=h.n)),a>Tl){const d=m=>Math.hypot(m.vx,m.vy,m.vz),g=i.chunks.filter(m=>!m.asleep&&!m.hinge).sort((m,p)=>d(m)-d(p)||m.n-p.n);let x=a-Tl;for(const m of g){if(x<=0)break;Math.hypot(m.wx,m.wy,m.wz)>.5||Zl(e,m,t)&&(l+=m.n,x--)}if(x>xh){const m=new Set;for(const p of g){if(x<=xh)break;p.asleep||p.gen>0||p.age>2||p.n>=20||(e.stats.lost.budget+=p.n,Rl(e,p,t),m.add(p),x--)}m.size&&(i.chunks=i.chunks.filter(p=>!m.has(p)))}}const u=e.restCells??rA;if(l>u){const d=new Set;for(const g of[!0,!1])for(const x of i.chunks)!x.asleep||d.has(x)||l<=u*.9||g&&Po(e,x.x,x.y)||(l-=x.n,e.stats.lost.budget+=x.n,e.stats.melted+=x.n,Rl(e,x,t,!0),d.add(x));d.size&&(i.chunks=i.chunks.filter(g=>!d.has(g)))}const f=i.physTick??i.tick;e.pile.dirty&&f%oA===0?(VE(e.pile,i.chunks),a0(e),e.stats.pileRebuilds++):f%600===0&&a0(e)}function S3(e,t){const n=e.state,i=n.monster,r=Math.max(4,.45*i.size)/2,s=Math.floor(n.distance/r);if(s===Math.floor(t/r))return;const o=s%2?1:-1,a=Math.cos(i.heading),l=Math.sin(i.heading),c=i.x+a*.1*i.size-l*o*.115*i.size,h=i.y+l*.1*i.size+a*o*.115*i.size;Pf(n.rubble,e.rubble,c,h,.1*i.size,.3,.6)}function E3(e,t,n){const i=e.state.monster;if((e.state.physTick??e.state.tick)%3)return;const r=Math.cos(i.heading),s=Math.sin(i.heading),o=i.z+i.size;let a=0;for(const l of yc(e,i.x,i.y,t*1.3+10,!1).slice()){if(a>=aA)break;if(!l.asleep)continue;const c=l.x-i.x,h=l.y-i.y,u=Math.hypot(c,h);if(u>t+l.radius*.8||l.z-l.radius>o||c*r+h*s<-.2*u)continue;a++;const f=u>.001?c/u:r,d=u>.001?h/u:s,g=Math.max(0,e.bodyV[0]*f+e.bodyV[1]*d)+1.5;Hs(l,f*g,d*g,0,re(e.state,-.5,.5)),n.push({type:"chunkWake",id:l.id}),e.pile.dirty=!0,Oi(e,l,n)}}function wg(e,t,n){const i=e.state,r=i.monster,s=[];for(const c of i.chunks){if(!c.asleep)continue;const h=Math.hypot(c.x-r.x,c.y-r.y);h<=t+c.radius*.5&&s.push({k:c,d:h})}if(!s.length)return;s.sort((c,h)=>c.d-h.d||c.k.id-h.k.id);const o=new Set(s.slice(0,xc).map(c=>c.k)),a=[];let l=!1;for(const c of i.chunks){if(!o.has(c)){a.push(c);continue}if(l=!0,Hs(c,0,0,0,0),n.push({type:"chunkWake",id:c.id}),Oi(e,c,n),c.gen<xa&&c.n>=2*Ro){const h=c.x-r.x,u=c.y-r.y,f=Math.hypot(h,u)||1;Nf(e,c,c.x-h/f*c.radius*.5,c.y-u/f*c.radius*.5,c.z,12,n,a)}else{const h=c.x-r.x,u=c.y-r.y,f=Math.hypot(h,u)||1,d=(3+re(i,0,3))*Math.sqrt(Math.max(1,r.size/20));c.vz=d*re(i,.4,.8),c.vx=h/f*d,c.vy=u/f*d,c.ztop=c.z+c.cell*.5+(c.vx*c.vx+c.vy*c.vy+c.vz*c.vz)/(2*Zn),c.wx=re(i,-1,1),c.wy=re(i,-1,1),a.push(c)}}l&&(i.chunks=a,e.pile.dirty=!0)}function T3(e,t,n){const i=e.state.monster,r=i.z,s=i.z+i.size*.9;for(const o of Bi(e,i.x,i.y,t)){if(e.goneSet.has(o))continue;const a=e.byId.get(o),l=xr(a),c=(i.rush??0)>0&&!!sa[sn(e.state).special??"pulse"].trample;if(l<=i.size*(c?BT:e0)){if(An(e,o,i.x,i.y,i.z,t,s,!1,n,"kaiju"),!e.goneSet.has(o)&&Jl(i.x,i.y,a.r)<t){const B=Math.max(0,1-yT*he*(l/(i.size*e0)));i.vx=(i.vx??0)*B,i.vy=(i.vy??0)*B}continue}let h=e.state.grids[o];if(!h){if(Jl(i.x,i.y,a.r)>t||(h=Lf(e,o,a),h.total===0))continue;e.state.grids[o]=h,e.state.score.buildings++,e.stats.touched.kaiju++,n.push({type:"voxelised",id:o})}const u=t+h.cell,[f,d]=Ef(h,i.x,i.y),g=Math.max(0,Math.floor((f-u-h.ox)/h.cell)),x=Math.min(h.nx-1,Math.floor((f+u-h.ox)/h.cell)),m=Math.max(0,Math.floor((d-u-h.oy)/h.cell)),p=Math.min(h.ny-1,Math.floor((d+u-h.oy)/h.cell)),M=Math.max(0,Math.floor((r-h.oz)/h.cell)),y=Math.min(h.nz-1,Math.floor((s-h.oz)/h.cell));let v=1/0,_=0,b=0,E=0;for(let B=M;B<=y;B++)for(let D=m;D<=p;D++)for(let G=g;G<=x;G++){if(h.mat[G+h.nx*(D+h.ny*B)]===Xt)continue;const X=h.ox+(G+.5)*h.cell,W=h.oy+(D+.5)*h.cell,Z=Math.hypot(X-f,W-d);Z<v&&(v=Z,_=G,b=D,E=B)}const T=t+h.cell*.5-v;if(T<=0)continue;const[S,w,A]=Gm(h,_,b,E);let C=i.x-S,R=i.y-w;const I=Math.hypot(C,R);I<.001?(C=-Math.cos(i.heading),R=-Math.sin(i.heading)):(C/=I,R/=I),i.x+=C*T*.85,i.y+=R*T*.85;const N=-((i.vx??0)*C+(i.vy??0)*R),F=_c(i.size,sn(e.state));N>0&&(i.vx=(i.vx??0)+N*C,i.vy=(i.vy??0)+N*R);const H=(i.rush??0)>0&&N>0,U=H||N>vT*F;if(U||e.state.tick-h.lastBite>=JT){h.lastBite=e.state.tick,h.heat=H?xi:U?Math.min(xi,N/F):jT,h.batX=h.batY=0;const B=Math.max(h.cell*1.3,t*.6)*(H?$p:U?Math.min($p,1+N/F):1),D=U?S-C*B*.3:S,G=U?w-R*B*.3:w,X=U?Math.max(A,i.z+i.size*.3):A;An(e,o,D,G,X,B,X+B,!0,n,"kaiju"),U&&n.push({type:"puff",x:D,y:G,z:X,amount:Math.min(1,N/F)})}}}function Jl(e,t,n){if(Ia(e,t,n))return 0;let i=1/0;for(let r=0;r+1<n.length;r++){const[s,o]=n[r],[a,l]=n[r+1],c=a-s,h=l-o,u=Math.max(0,Math.min(1,((e-s)*c+(t-o)*h)/(c*c+h*h||1))),f=Math.hypot(e-(s+u*c),t-(o+u*h));f<i&&(i=f)}return i}const ys=300,A3=2600,R3=30,p0=70,C3=.3,P3={moveX:0,moveY:0,stomp:!1,flying:!0};class I3{constructor(t){this.site=t}sim=null;mx=0;my=0;k=1;origin={lon:0,lat:0,alt:0};patches=new Set;blows=[];here(t){return[Ui(Ye(t.lon)-this.mx)*this.k,-(je(t.lat)-this.my)*this.k,t.alt]}get busy(){const t=this.sim;return!!t&&(t.state.chunks.some(n=>!n.asleep)||(t.state.shots?.length??0)>0||t.dirty.size>0||t.held.size>0||t.state.rubble.active.length>t.state.rubble.head||t.state.rubble.drops.length>0)}left(t){if(!this.sim)return!1;const n=this.here(t);return Math.hypot(n[0],n[1])>A3}drop(){this.sim=null,this.patches.clear()}hit(t){if(!this.sim){this.origin={...t.at},this.mx=Ye(t.at.lon),this.my=je(t.at.lat),this.k=br(t.at.lat);const g={name:"here",origin:{lon:t.at.lon,lat:t.at.lat},bbox:[0,0,0,0],release:"",attribution:"",buildings:[],roads:[],terrain:null};this.sim=AA(g,1,{x:0,y:0}),this.sim.state.monster.size=R3,this.sim.state.monster.fly=1,this.sim.state.tune={flat:0}}const n=this.sim,[i,r,s]=this.here(t.at),o=n.state.monster,a=Math.hypot(...t.v)||1,l=Math.hypot(t.v[0],t.v[2]),c=Math.floor(i/ys),h=Math.floor(r/ys);for(let g=h-1;g<=h+1;g++)for(let x=c-1;x<=c+1;x++)this.patch(x,g);l>1?(o.x=i-t.v[0]/l*p0,o.y=r+t.v[2]/l*p0):(o.x=i+1,o.y=r+1),this.blows.push(t),this.blows.length>40&&this.blows.shift();const u=[t.v[0]/a,t.v[1]/a,t.v[2]/a],f=240,d=3;(n.state.shots??=[]).push({x:i-u[0]*d,y:r+u[2]*d,z:s-u[1]*d,vx:u[0]*f,vy:-u[2]*f,vz:u[1]*f,left:14,r:t.r,k:2,pierce:0,last:"",g:0,tx:0,ty:0,tz:0,turn:0,b:0})}step(t=1){const n=this.sim;if(!n)return[];const i=JA(n,{...P3,physDt:t});for(const r of i)if(r.type==="blast"){const s=l=>{const c=this.here(l.at);return Math.hypot(c[0]-r.x,c[1]-r.y,c[2]-r.z)},o=this.blows.reduce((l,c)=>!l||s(c)<s(l)?c:l,null);if(!o||s(o)>30)continue;this.blows=this.blows.filter(l=>l!==o);const a=new Set(i.flatMap(l=>l.type==="chunkBorn"?[l.id]:[]));for(const l of n.state.chunks)if(a.has(l.id)&&Math.hypot(l.x-r.x,l.y-r.y,l.z-r.z)<r.r*2.5){const c=C3*Math.min(1,Math.sqrt(12/l.n))*(.6+.8*(l.id*.618034%1));l.vx+=o.v[0]*c,l.vy-=o.v[2]*c,l.vz+=Math.max(0,o.v[1])*c+4*(l.id*.7548777%1),l.ztop=Math.max(l.ztop,l.z+l.vz*l.vz/19.6+l.cell/2)}}return i}solid(t){const n=this.sim;if(!n)return null;const[i,r,s]=this.here(t);for(const o in n.state.grids){const a=n.state.grids[o],l=n.bounds.get(o);if(i<l[0]-a.cell||i>l[2]+a.cell||r<l[1]-a.cell||r>l[3]+a.cell||s<a.oz)continue;const c=Math.cos(a.yaw??0),h=Math.sin(a.yaw??0),u=Math.floor((i*c+r*h-a.ox)/a.cell),f=Math.floor((-i*h+r*c-a.oy)/a.cell),d=Math.floor((s-a.oz)/a.cell);if(u>=0&&f>=0&&u<a.nx&&f<a.ny&&d<a.nz&&a.mat[u+a.nx*(f+a.ny*d)])return o}return null}*tops(){const t=this.sim;if(t){for(const n in t.state.grids){const i=t.state.grids[n],r=i.nx*i.ny;let s=i.nz-1,o=0;const a=Math.max(1,i.total/Math.max(1,i.nz)*.25);for(;s>=0;s--){o=0;for(let l=0;l<r;l++)i.mat[s*r+l]&&o++;if(o>=a)break}yield[n,i.oz+(s+1)*i.cell]}for(const n of t.state.gone)if(!t.state.grids[n]){const i=t.byId.get(n);i&&(yield[n,this.site.ground(this.mx+i.r[0][0]/this.k,this.my-i.r[0][1]/this.k)])}}}patch(t,n){const i=`${t}_${n}`,r=this.sim;if(this.patches.has(i))return;this.patches.add(i);const s=t*ys,o=n*ys,a=s+ys,l=o+ys,c=M=>this.mx+M/this.k,h=M=>this.my-M/this.k,u=31,f=ys/(u-1),d=[];for(let M=0;M<u;M++)for(let y=0;y<u;y++)d.push(this.site.ground(c(s+y*f),h(o+M*f)));const g=Math.min(...d),x=Math.floor(g),m={file:i,cell:f,nx:u,ny:u,x0:s,y0:o,min:g,max:Math.max(...d),water:-9999,source:"",h:Int16Array.from(d,M=>Math.round((M-x)*10)),base:x,lv:{cell:ys,nx:0,ny:0,ox:0,oy:0,l:[]}},p=[];for(const M of this.site.blocks(c(s),h(l),c(a),h(o))){const y=E=>{const T=E.map(([S,w])=>[Ui(S-this.mx)*this.k,-(w-this.my)*this.k]);return T.push([...T[0]]),T},v=Math.min(M.ground,...M.parts.flatMap(E=>E.ring.map(([T,S])=>this.site.ground(T,S)))),_=M.parts.map(E=>({r:y(E.ring),m:E.foot<=M.ground+.5?0:E.foot-v,h:Math.max(2,E.top-v)})),b=_.reduce((E,T)=>m0(T.r)>m0(E.r)?T:E);p.push({id:M.id,h:Math.max(..._.map(E=>E.h)),m:Math.min(..._.map(E=>E.m)),c:null,s:"flat",n:null,r:_.length>1?L3(_.map(E=>E.r)):b.r,..._.length>1?{p:_.map(E=>({...E,s:"flat"}))}:{}})}UA(r,i,{origin:r.world.origin,bbox:[s,o,a,l],buildings:p,roads:[],terrain:m})}}const m0=e=>{const t=e.map(i=>i[0]),n=e.map(i=>i[1]);return Math.hypot(Math.max(...t)-Math.min(...t),Math.max(...n)-Math.min(...n))};function L3(e){const t=e.flat(),n=Math.min(...t.map(o=>o[0])),i=Math.max(...t.map(o=>o[0])),r=Math.min(...t.map(o=>o[1])),s=Math.max(...t.map(o=>o[1]));return[[n,r],[i,r],[i,s],[n,s],[n,r]]}const D3=900,U3=500,z3=Se+`uniform mat4 viewMatrix, projectionMatrix; in vec3 position; in vec4 at; in vec3 how; out vec2 vQ; out float vA, vSeed; out vec3 vP;
void main() { vec4 v = viewMatrix * vec4(at.xyz, 1.0); float a = how.y * 6.28 + how.z, c = cos(a), s = sin(a); vQ = position.xy; vec2 q = mat2(c, s, -s, c) * position.xy; v.xy += q * at.w; vA = how.x; vSeed = how.y; vP = at.xyz; gl_Position = projectionMatrix * v; }`,N3=Se+Vn+`in vec2 vQ; in float vA, vSeed; in vec3 vP; out vec4 o;
void main() { float r = length(vQ), n = noise(vQ * 2.2 + vSeed * 50.0) * 0.6 + noise(vQ * 5.0 + vSeed * 90.0) * 0.4, a = smoothstep(1.0, 0.25, r + (n - 0.5) * 0.7) * vA;
  if (a < 0.01) discard; vec3 c = mix(vec3(0.42, 0.37, 0.32), vec3(0.66, 0.61, 0.54), n) * (0.85 + 0.5 * vQ.y * 0.4 + 0.45); o = film(air(c, vP)); o.a = a * smoothstep(2.0, 14.0, length(vP)); }`,F3=Se+`uniform mat4 viewMatrix, projectionMatrix; in vec3 position, normal; in vec4 at; in vec3 how; out vec3 vN, vP; out float vS;
void main() { float a = how.y * 6.28 + how.z, c = cos(a), s = sin(a); mat3 r = mat3(c, s, 0, -s, c, 0, 0, 0, 1) * mat3(1, 0, 0, 0, c, s, 0, -s, c); vec3 k = vec3(1.0, 0.35 + how.y, 0.5 + 0.5 * fract(how.y * 7.0)); vN = r * normal; vP = at.xyz + r * (position * k) * at.w * how.x; vS = how.y; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,O3=Se+Vn+"in vec3 vN, vP; in float vS; out vec4 o; void main() { vec3 n = normalize(vN); vec3 c = mix(vec3(0.5, 0.46, 0.42), vec3(0.45, 0.25, 0.19), step(0.6, vS)); if (vS > 0.85) c = vec3(0.5, 0.62, 0.68); o = film(air(c * light(n), vP)); }";class g0{constructor(t,n,i){this.most=t,this.g=new rf,this.g.index=n.index;for(const r of["position","normal"])n.getAttribute(r)&&this.g.setAttribute(r,n.getAttribute(r));this.a=new Dl(new Float32Array(t*4),4),this.h=new Dl(new Float32Array(t*3),3),this.a.setUsage(nd),this.h.setUsage(nd),this.g.setAttribute("at",this.a),this.g.setAttribute("how",this.h),this.g.instanceCount=0,this.mesh=new Re(this.g,i),this.mesh.frustumCulled=!1}mesh;bits=[];a;h;g;add(t){this.bits.length>=this.most&&this.bits.splice(0,1),this.bits.push(t)}put(t,n,i){const r=this.bits.map(s=>({b:s,p:t.see(s.at)}));i&&r.sort((s,o)=>Math.hypot(...o.p)-Math.hypot(...s.p)),r.forEach(({b:s,p:o},a)=>{this.a.setXYZW(a,o[0],o[1],o[2],s.r),this.h.setXYZ(a,n(s),s.seed,s.spin*s.age)}),this.g.instanceCount=r.length,this.a.needsUpdate=this.h.needsUpdate=!0,this.mesh.visible=r.length>0}}class B3{constructor(t){this.ground=t,this.motes.mesh.renderOrder=7,this.group.add(this.motes.mesh,this.chips.mesh)}group=new xn;motes=new g0(D3,new Ta(2,2),new Gn({glslVersion:vn,vertexShader:z3,fragmentShader:N3,transparent:!0,depthWrite:!1,uniforms:{...yn}}));chips=new g0(U3,new _r(1,1,1),new Gn({glslVersion:vn,vertexShader:F3,fragmentShader:O3,uniforms:{...yn}}));burst(t){const n=Math.random,i=s=>(n()-.5)*2*s,r=t.kind==="chips"?9:Math.max(1,Math.min(7,Math.round(t.r/3.5)));for(let s=0;s<r;s++)this.motes.add({at:we(t.at,i(t.r*.6),i(t.r*.4),i(t.r*.6)),v:[t.v[0]+i(5),t.v[1]+1.5+n()*2.5,t.v[2]+i(5)],r:t.r*(.5+n()*.4),grow:t.r*(.35+n()*.35),age:0,life:3.5+n()*4+t.r*.22,seed:n(),spin:i(.25),a:.8});if(t.kind==="chips")for(let s=0;s<46;s++)this.chips.add({at:we(t.at,i(t.r*.6),i(t.r*.6),i(t.r*.6)),v:[t.v[0]*.4+i(16),t.v[1]*.3+i(10)+6,t.v[2]*.4+i(16)],r:.25+n()*n()*1.5,grow:0,age:0,life:5+n()*4,seed:n(),spin:3+n()*9,a:1})}update(t,n){n=Math.min(n,.1);for(const i of[this.motes,this.chips])i.bits=i.bits.filter(r=>(r.age+=n)<r.life);for(const i of this.motes.bits){const r=Math.exp(-n*1.4);i.v=[i.v[0]*r+.4*n,i.v[1]*r,i.v[2]*r],i.at=we(i.at,i.v[0]*n,i.v[1]*n,i.v[2]*n),i.r+=i.grow*n*Math.exp(-i.age*.5)}for(const i of this.chips.bits){if(!i.spin)continue;i.v[1]-=9.81*n,i.at=we(i.at,i.v[0]*n,i.v[1]*n,i.v[2]*n);const r=this.ground(i.at.lon,i.at.lat);i.at.alt<r+.2&&(i.at.alt=r+.2,i.v=[i.v[0]*.5,-i.v[1]*.25,i.v[2]*.5],Math.hypot(...i.v)<1&&(i.spin=0))}this.motes.put(t,i=>i.a*Math.min(1,i.age*8)*(1-i.age/i.life)**1.3,!0),this.chips.put(t,i=>Math.min(1,(i.life-i.age)*1.5),!1)}}const H3=Se+`in vec3 position; uniform mat4 projectionMatrix, viewMatrix; out vec3 vD;
void main() { gl_Position = vec4(position.xy, 1.0, 1.0); vec4 v = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0); vD = transpose(mat3(viewMatrix)) * (v.xyz / v.w); }`,k3=Se+Vn+`in vec3 vD; out vec4 o; uniform vec2 uDrift;
float cloud(vec2 p) { float a = 0.0, s = 0.5; for (int i = 0; i < 5; i++) { a += s * noise(p); p = p * 2.07 + vec2(1.7, 9.2); s *= 0.5; } return a; }
void main() {
  vec3 d = normalize(vD); vec3 c = skyAt(vec3(d.x, max(d.y, 0.0), d.z));
  // cirrus at nine kilometres, laid on the world and not on the eye
  float up = (9000.0 - uEye) / max(d.y, 1e-3);
  if (d.y > 0.02 && uEye < 8800.0) {
    vec2 p = (uDrift + d.xz * up) / 5200.0; float t = uTime * 0.0015;
    float n = cloud(vec2(p.x * 0.45 + t, p.y * 1.5 + 0.6 * noise(p * 0.7))), a = smoothstep(0.50, 0.86, n) * smoothstep(0.03, 0.20, d.y) * 0.55;
    float s = pow(max(dot(d, uSun), 0.0), 8.0);
    c = mix(c, vec3(1.02, 1.0, 0.98) * (1.0 + 0.8 * s), a);
  }
  c += vec3(1.0, 0.92, 0.78) * 14.0 * smoothstep(0.99985, 0.99995, dot(d, uSun));
  o = film(c);
}`;function G3(){const e=new De;e.setAttribute("position",new ce([-1,-1,0,3,-1,0,-1,3,0],3));const t=new Re(e,new Gn({glslVersion:vn,vertexShader:H3,fragmentShader:k3,depthWrite:!1,depthFunc:fr,uniforms:{...yn,uDrift:{value:new ne}}}));return t.frustumCulled=!1,t.renderOrder=1,t}const Ff=`
// the share of a pixel that lies in the window [a, b] of a pattern repeating every 1.0, for a pixel w wide
float band(float x, float a, float b, float w) {
  w = clamp(w, 0.001, 1.0); float f = fract(x), m = b - a;
  float c = clamp((min(f + w * 0.5, b) - max(f - w * 0.5, a)) / w, 0.0, 1.0);
  return mix(c, m, smoothstep(0.45, 1.0, w));
}
// p: metres (east, up from the ground, south) where it stood; n the way the wall faced; v from the eye to the point, unit
vec3 facade(vec3 p, vec3 n, vec3 look, vec3 v, vec3 paint, float kindSeed, float px) {
  float kind = floor(kindSeed), seed = fract(kindSeed);
  if (n.y > 0.5) { // a roof: gravel, membrane, tile
    float g = noise(p.xz * 0.35 + seed * 40.0) * 0.5 + noise(p.xz * 1.9) * 0.5 * (1.0 - smoothstep(0.2, 1.0, px));
    vec3 r = kind < 1.0 ? mix(vec3(0.42, 0.24, 0.17), vec3(0.34, 0.33, 0.33), step(0.45, seed)) : mix(vec3(0.20, 0.195, 0.19), vec3(0.47, 0.45, 0.42), seed * seed);
    return r * (0.8 + 0.4 * g) * light(look);
  }
  float along = dot(p.xz, normalize(vec2(-n.z, n.x) + 1e-5)), h = p.y;
  float floorH = kind < 1.0 ? 2.9 : kind < 2.0 ? 3.5 : 3.9, bay = kind < 1.0 ? 3.3 : kind < 2.0 ? 2.7 + seed * 1.1 : 1.6;
  vec2 q = vec2(along / bay, h / floorH), w = vec2(px / bay, px / floorH);
  float win = kind < 1.0 ? band(q.x, 0.33, 0.67, w.x) * band(q.y, 0.34, 0.78, w.y)
    : kind < 2.0 ? band(q.x, 0.2, 0.8, w.x) * band(q.y, 0.27, 0.8, w.y)
    : band(q.x, 0.04, 0.96, w.x) * band(q.y, 0.18 - 0.1 * seed, 0.97, w.y);
  // each pane its own: a blind drawn, a lamp on; gone before it could shimmer
  float near = 1.0 - smoothstep(0.25, 0.8, max(w.x, w.y)), r = mix(0.5, h21(floor(q) + seed * 91.0), near);
  vec3 wall = paint * paint * (0.92 + 0.16 * noise(vec2(along, h) * 0.6) * near);
  wall *= 1.0 - 0.18 * band(q.y, 0.0, 0.06, w.y) * step(1.0, kind);
  // the street is a canyon: less sky reaches the foot of its walls
  float open_ = mix(0.5, 1.0, smoothstep(0.0, kind < 1.0 ? 5.0 : 26.0, h));
  vec3 lit = wall * light(look) * open_;
  vec3 b = reflect(v, look); b.y = abs(b.y) + 0.02;
  float f = kind > 1.5 ? 0.42 + 0.5 * pow(1.0 - abs(dot(v, look)), 4.0) : 0.16 + 0.6 * pow(1.0 - abs(dot(v, look)), 4.0);
  vec3 room = mix(vec3(0.025, 0.03, 0.035), vec3(0.16, 0.14, 0.11), r * r) * (kind > 1.5 ? mix(vec3(1.0), paint * 1.6, 0.6) : vec3(1.0));
  vec3 glass = room + skyAt(normalize(b)) * f * (kind > 1.5 ? mix(vec3(1.0), paint * 1.5, 0.45) : vec3(1.0)) + SUNLIGHT * 2.0 * pow(max(dot(normalize(b), uSun), 0.0), 350.0) * f;
  return mix(lit, glass * mix(0.6, 1.0, open_), win);
}
// what a wall was hiding: slabs, studs, dust
vec3 inside(vec3 p, vec3 look) {
  // a floor's edge every 3.5 m, and between them rooms: dark, some with a wall of their own colour
  float f = fract(p.y / 3.5), slab = step(f, 0.13), n = noise(p.xz * 1.3 + p.y) * 0.6 + noise(p.zy * 4.1) * 0.4;
  vec2 room = floor(vec2(p.x + p.z, p.y) / vec2(4.2, 3.5));
  float h = fract(sin(dot(room, vec2(12.99, 78.23))) * 437.5);
  vec3 wall = mix(vec3(0.085, 0.08, 0.078), h < 0.33 ? vec3(0.24, 0.20, 0.15) : vec3(0.16, 0.165, 0.17), step(0.45, h) + step(h, 0.33));
  return mix(wall * (0.45 + 0.8 * f), vec3(0.36, 0.35, 0.335), slab) * (0.6 + 0.6 * n) * light(look);
}
`;function hr(e,t){this.x=e,this.y=t}hr.prototype={clone(){return new hr(this.x,this.y)},add(e){return this.clone()._add(e)},sub(e){return this.clone()._sub(e)},multByPoint(e){return this.clone()._multByPoint(e)},divByPoint(e){return this.clone()._divByPoint(e)},mult(e){return this.clone()._mult(e)},div(e){return this.clone()._div(e)},rotate(e){return this.clone()._rotate(e)},rotateAround(e,t){return this.clone()._rotateAround(e,t)},matMult(e){return this.clone()._matMult(e)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(e){return this.x===e.x&&this.y===e.y},dist(e){return Math.sqrt(this.distSqr(e))},distSqr(e){const t=e.x-this.x,n=e.y-this.y;return t*t+n*n},angle(){return Math.atan2(this.y,this.x)},angleTo(e){return Math.atan2(this.y-e.y,this.x-e.x)},angleWith(e){return this.angleWithSep(e.x,e.y)},angleWithSep(e,t){return Math.atan2(this.x*t-this.y*e,this.x*e+this.y*t)},_matMult(e){const t=e[0]*this.x+e[1]*this.y,n=e[2]*this.x+e[3]*this.y;return this.x=t,this.y=n,this},_add(e){return this.x+=e.x,this.y+=e.y,this},_sub(e){return this.x-=e.x,this.y-=e.y,this},_mult(e){return this.x*=e,this.y*=e,this},_div(e){return this.x/=e,this.y/=e,this},_multByPoint(e){return this.x*=e.x,this.y*=e.y,this},_divByPoint(e){return this.x/=e.x,this.y/=e.y,this},_unit(){return this._div(this.mag()),this},_perp(){const e=this.y;return this.y=this.x,this.x=-e,this},_rotate(e){const t=Math.cos(e),n=Math.sin(e),i=t*this.x-n*this.y,r=n*this.x+t*this.y;return this.x=i,this.y=r,this},_rotateAround(e,t){const n=Math.cos(e),i=Math.sin(e),r=t.x+n*(this.x-t.x)-i*(this.y-t.y),s=t.y+i*(this.x-t.x)+n*(this.y-t.y);return this.x=r,this.y=s,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:hr};hr.convert=function(e){if(e instanceof hr)return e;if(Array.isArray(e))return new hr(+e[0],+e[1]);if(e.x!==void 0&&e.y!==void 0)return new hr(+e.x,+e.y);throw new Error("Expected [x, y] or {x, y} point format")};typeof TextDecoder>"u"||new TextDecoder("utf-8");const V3=14,Ms=16384,hi=8;class _s{constructor(t){this.city=t;const{ring:n,corner:i}=t;for(let r=0;r+1<n.length;r++){let s=1/0,o=-1/0,a=1/0,l=-1/0;for(let c=n[r];c<n[r+1];c++){const h=i[c*2],u=i[c*2+1];s=Math.min(s,h),o=Math.max(o,h),a=Math.min(a,u),l=Math.max(l,u)}for(let c=Math.floor(a/_s.B);c<=Math.floor(l/_s.B);c++)for(let h=Math.floor(s/_s.B);h<=Math.floor(o/_s.B);h++){const u=(c+64)*256+h+64;let f=this.bins.get(u);f||this.bins.set(u,f=[]),f.push(r)}}}bins=new Map;static B=Ms/64;ringOf(t){const{ring:n,corner:i}=this.city,r=[];for(let s=n[t];s<n[t+1];s++)r.push([i[s*2],i[s*2+1]]);return r}at(t,n,i){for(const r of this.bins.get((Math.floor(n/_s.B)+64)*256+Math.floor(t/_s.B)+64)??[]){if(i>this.city.rows[r*hi+1]||i<this.city.rows[r*hi])continue;const{ring:s,corner:o}=this.city;let a=!1;for(let l=s[r],c=s[r+1]-1;l<s[r+1];c=l++){const h=o[l*2],u=o[l*2+1],f=o[c*2],d=o[c*2+1];u>n!=d>n&&t<(f-h)*(n-u)/(d-u)+h&&(a=!a)}if(a)return r}return-1}}const Jt=2**V3,oa=256,Sg=1500,Eg=260,W3=e=>Sg+Eg*e,q3=Se+Bs+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform sampler2D uRows; uniform float uUnit, uFar, uUp;
in vec4 vert; out vec3 vP; out vec3 vW; flat out vec3 vCol; flat out float vKind;
void main() {
  int b = int(vert.w) * 2; ivec2 at = ivec2(b % ${oa}, b / ${oa});
  vec4 r0 = texelFetch(uRows, at, 0), r1 = texelFetch(uRows, at + ivec2(1, 0), 0);
  float h = r0.y - r0.x;
  // it goes down into the ground with distance before it is dropped, and comes up out of it when its tile arrives
  vec3 mid = (modelMatrix * vec4(r0.z * uUnit, 0.0, r0.w * uUnit, 1.0)).xyz;
  float d = length(mid.xz), up = uUp * (1.0 - smoothstep(0.82, 1.0, d / min(uFar, ${Sg.toFixed(1)} + ${Eg.toFixed(1)} * h)));
  float y = vert.z > 0.5 ? mix(r0.x, r0.y, up) : r0.x;
  vW = vec3(vert.x * uUnit, y - r1.y, vert.y * uUnit);
  vec3 p = (modelMatrix * vec4(vW.x, y, vW.z, 1.0)).xyz;
  p = bend(p); vP = p; vCol = mod(floor(r1.x / vec3(65536.0, 256.0, 1.0)), 256.0) / 255.0; vKind = r1.w;
  gl_Position = up > 0.004 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,X3=Se+Vn+Ff+`
in vec3 vP; in vec3 vW; flat in vec3 vCol; flat in float vKind; out vec4 o;
void main() {
  vec3 dx = dFdx(vP), dy = dFdy(vP), n = normalize(cross(dx, dy)); if (dot(n, vP) > 0.0) n = -n;
  if (n.y > 0.7) n = vec3(0.0, 1.0, 0.0); else n = normalize(vec3(n.x, 0.0, n.z) + 1e-6);
  float px = length(vP) * 0.0011 + 0.5 * max(length(dx), length(dy)) * 0.5;
  o = film(air(facade(vW, n, n, normalize(vP), vCol, vKind, px), vP));
}`;class $3{constructor(t,n,i=5600){this.jobs=t,this.regions=n,this.far=i}group=new xn;tiles=new Map;asking=0;wanting=0;buildings=0;triangles=0;bytes=0;onTile=()=>{};update(t,n,i){this.wanting=0,this.triangles=0;const r=[];for(const[s,o]of[[t.at,this.far],[i,this.far*.7]]){const a=Ye(s.lon),l=je(s.lat),c=o/t.k;for(let h=Math.max(0,Math.floor((l-c)*Jt));h<=Math.min(Jt-1,Math.floor((l+c)*Jt));h++)for(let u=Math.floor((a-c)*Jt);u<=Math.floor((a+c)*Jt);u++){const f=(u%Jt+Jt)%Jt,d=`${f}/${h}`;let g=this.tiles.get(d);const x=Ul*Math.cos(gr((h+.5)/Jt)*Math.PI/180)/Jt;g??={x:f,y:h,key:d,city:null,plans:null,mesh:null,rows:null,own:new Map,first:null,reach:new Float32Array(0),born:0,unit:x/Ms,width:x,failed:0,asked:!1,dist:0,hidden:new Set},g.dist=this.distance(g,t),!(g.dist>this.far&&s===t.at)&&(this.tiles.set(d,g),g.city||(this.wanting++,!g.asked&&n>g.failed&&!r.includes(g)&&r.push(g)))}}r.sort((s,o)=>s.dist-o.dist);for(const s of r){if(this.asking>=4)break;this.load(s,n)}for(const s of this.tiles.values()){if(s.dist=this.distance(s,t),!s.asked&&s.dist>this.far+s.width*1.6){this.drop(s);continue}const o=s.mesh;if(!o||!s.city)continue;s.born||(s.born=n);let a=0,l=s.reach.length;for(;a<l;){const f=a+l>>1;s.reach[f]>s.dist?a=f+1:l=f}const c=a?s.city.ends[a-1]:0;if(o.visible=c>0&&s.dist<this.far,!o.visible)continue;o.geometry.setDrawRange(0,c),this.triangles+=c/3,t.place(o,{mx:s.x/Jt,my:s.y/Jt,alt:0,k:s.width*Jt});const h=o.material.uniforms,u=Math.min(1,(n-s.born)/1.4);h.uFar.value=this.far,h.uUp.value=u*u*(3-2*u)}}distance(t,n){const i=n.k/Jt,r=Ui((t.x+.5)/Jt-n.mx)*n.k,s=((t.y+.5)/Jt-n.my)*n.k;return Math.hypot(Math.max(0,Math.abs(r)-i/2),Math.max(0,Math.abs(s)-i/2))}async load(t,n){t.asked=!0,this.asking++;try{const i=await this.regions(t.x/Jt,t.y/Jt,(t.x+1)/Jt,(t.y+1)/Jt),r=(await this.jobs.ask({do:"city",x:t.x,y:t.y,regions:i})).city;if(t.city=r,t.plans=new _s(r),t.first=r.rows.slice(),r.own.forEach((s,o)=>{const a=t.own.get(s);a?a.push(o):t.own.set(s,[o])}),t.reach=Float32Array.from(r.ids,(s,o)=>W3(r.rows[o*hi+1]-r.rows[o*hi])),r.ids.length){const s=new De,o=Math.max(1,Math.ceil(r.ids.length*2/oa)),a=new Float32Array(oa*o*4);a.set(r.rows),r.rows=a,s.setAttribute("vert",new Ae(r.vert,4)),s.setIndex(new Ae(r.idx,1));let l=1/0,c=-1/0;for(let h=0;h<r.ids.length;h++)l=Math.min(l,r.rows[h*hi]),c=Math.max(c,r.rows[h*hi+1]);s.boundingSphere=new Ea(new et(t.width/2,(l+c)/2,t.width/2),Math.hypot(t.width*.8,(c-l)/2+20)),t.rows=new $0(a,oa,o,Qn,Ai),t.rows.needsUpdate=!0,t.mesh=new Re(s,new Gn({glslVersion:vn,vertexShader:q3,fragmentShader:X3,uniforms:{...yn,uRows:{value:t.rows},uUnit:{value:t.unit},uFar:{value:this.far},uUp:{value:0}}})),t.mesh.visible=!1,this.group.add(t.mesh),this.buildings+=r.ids.length,this.bytes+=r.vert.byteLength+r.idx.byteLength+a.byteLength}this.onTile(t.key)}catch(i){t.failed=n+5,console.warn(`city ${t.key}:`,i.message)}finally{t.asked=!1,this.asking--}}drop(t){t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),t.rows.dispose(),this.buildings-=t.city.ids.length,this.bytes-=t.city.vert.byteLength+t.city.idx.byteLength+t.city.rows.byteLength),this.tiles.delete(t.key)}ready(t){return!!this.tiles.get(this.keyOf(t))?.city}keyOf(t){return`${Math.floor(Ye(t.lon)*Jt)}/${Math.floor(je(t.lat)*Jt)}`}at(t){const n=Ye(t.lon)*Jt,i=je(t.lat)*Jt,r=Math.floor(n),s=Math.floor(i),o=n-r,a=i-s,l=.06;for(const c of a<l?[0,-1]:a>1-l?[0,1]:[0])for(const h of o<l?[0,-1]:o>1-l?[0,1]:[0]){const u=this.tiles.get(`${((r+h)%Jt+Jt)%Jt}/${s+c}`),f=u?.plans?.at((o-h)*Ms,(a-c)*Ms,t.alt)??-1;if(f>=0)return{tile:u.key,id:u.city.own[f]}}return null}blocks(t,n,i,r){const s=[];for(let o=Math.floor(n*Jt);o<=Math.floor(r*Jt);o++)for(let a=Math.floor(t*Jt);a<=Math.floor(i*Jt);a++){const l=this.tiles.get(`${(a%Jt+Jt)%Jt}/${o}`),c=l?.city;if(!(!l||!c))for(const[h,u]of l.own){const f=u[0]*hi,d=(l.x+c.rows[f+2]/Ms)/Jt,g=(l.y+c.rows[f+3]/Ms)/Jt;if(d<t||d>=i||g<n||g>=r)continue;const x=Math.min(...u.map(p=>c.base[p])),m=u.map(p=>({ring:l.plans.ringOf(p).map(([M,y])=>[(l.x+M/Ms)/Jt,(l.y+y/Ms)/Jt]),foot:c.rows[p*hi],top:c.rows[p*hi+1]})).filter(p=>p.top>x+1&&p.top>p.foot);m.length&&s.push({id:`${l.key}#${h}`,parts:m,ground:x})}}return s}paint(t,n){const i=this.tiles.get(t),r=i?.own.get(n)?.[0];if(!i?.city||r===void 0)return null;const s=i.city.rows,o=r*hi,a=s[o+4];return{col:[(a>>16)/255,(a>>8&255)/255,(a&255)/255],kind:s[o+7],x:i.x/Jt,y:i.y/Jt,unit:i.width*Jt,base:s[o+5]}}write(t,n,i){const r=t.city;for(const s of t.own.get(n)??[]){const o=s*hi,[a,l]=i(t.first[o],t.first[o+1],r.base[s]);r.rows[o]=a,r.rows[o+1]=l}t.rows&&(t.rows.needsUpdate=!0)}hide(t,n){const i=this.tiles.get(t);i?.city&&(i.hidden.add(n),this.write(i,n,(r,s,o)=>[o-40,o-40]))}cut(t,n,i){const r=this.tiles.get(t);r?.city&&(r.hidden.delete(n),this.write(r,n,(s,o,a)=>i<a+1||i<=s?[a-40,a-40]:[s,Math.min(o,i)]))}isHidden(t,n){return!!this.tiles.get(t)?.hidden.has(n)}static geo(t,n,i){return{lon:rc(t),lat:gr(n),alt:i}}}const Tg="Imagery: USGS The National Map; Sentinel-2 cloudless 2016 by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016 & 2017), CC BY 4.0",x0=[{name:"usgs",most:16,url:(e,t,n)=>`https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/${e}/${n}/${t}`},{name:"s2",most:14,url:(e,t,n)=>`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/${e}/${n}/${t}.jpg`}],Y3=[[-125,24.4,-66.8,49.5],[-170,52,-130,71.5],[-160.5,18.8,-154.7,22.3],[-67.4,17.8,-65.1,18.6]];function j3(e,t,n){const i=2**e,r=rc((t+.5)/i),s=gr((n+.5)/i);return e>=8&&Y3.some(([o,a,l,c])=>r>o&&r<l&&s>a&&s<c)}class K3{constructor(t){this.renderer=t;const n=new $0(new Uint8Array([92,98,86,255]),1,1);n.colorSpace=Sn,n.needsUpdate=!0,this.grey={key:"grey",tex:n,users:1,z:0,x:0,y:0,at:()=>[0,0,1]}}had=new Map;grey;async get(t,n,i){for(const r of j3(t,n,i)?x0:x0.slice(1)){const s=Math.max(0,t-r.most),o=await this.one(r,t-s,n>>s,i>>s);if(o)return o.users++,o}return this.grey}one(t,n,i,r){const s=`${t.name}/${n}/${i}/${r}`;let o=this.had.get(s);return o||this.had.set(s,o=(async()=>{for(let a=0;a<3;a++)try{const l=await fetch(t.url(n,i,r));if(l.status===404||l.status===400)return null;if(!l.ok)throw new Error(String(l.status));const c=await createImageBitmap(await l.blob()),h=new on(c);return h.flipY=!1,h.colorSpace=Sn,h.wrapS=h.wrapT=ws,h.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),h.minFilter=Ss,h.needsUpdate=!0,{key:s,tex:h,users:0,z:n,x:i,y:r,at:(u,f,d)=>{const g=2**(u-n);return[f/g-i,d/g-r,1/g]}}}catch{await new Promise(l=>setTimeout(l,500*(a+1)))}return null})()),o}release(t){t===this.grey||--t.users>0||(t.tex.dispose(),t.tex.image?.close?.(),this.had.delete(t.key))}}const mn=32;function Z3(){const e=mn+1,t=[];for(let n=0;n<mn;n++)t.push(n);for(let n=0;n<mn;n++)t.push(n*e+mn);for(let n=mn;n>0;n--)t.push(mn*e+n);for(let n=mn;n>0;n--)t.push(n*e);return t}function J3(){const e=mn+1,t=[],n=Z3();for(let i=0;i<mn;i++)for(let r=0;r<mn;r++){const s=i*e+r,o=s+1,a=s+e,l=a+1;t.push(s,a,o,o,a,l)}return n.forEach((i,r)=>{const s=n[(r+1)%n.length],o=e*e+r,a=e*e+(r+1)%n.length;t.push(i,s,o,s,a,o)}),Uint16Array.from(t)}function v0(e,t,n){const i=mn+1,r=Math.max(0,Math.min(mn-1e-6,t*mn)),s=Math.max(0,Math.min(mn-1e-6,n*mn)),o=Math.floor(r),a=Math.floor(s),l=r-o,c=s-a,h=a*i+o;return l+c<=1?e[h]+(e[h+1]-e[h])*l+(e[h+i]-e[h])*c:e[h+i+1]+(e[h+i]-e[h+i+1])*(1-l)+(e[h+1]-e[h+i+1])*(1-c)}const yh=6,y0=16,M0=1.9,Q3=Se+Bs+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uWidth, uEyeSplit, uFresh;
in vec4 vert; in vec2 slope; out vec3 vP; out vec2 vUv; out vec2 vSlope; out float vMorph; out float vH;
void main() {
  vec3 p = (modelMatrix * vec4(vert.x * uWidth, 0.0, vert.y * uWidth, 1.0)).xyz;
  float d = length(vec3(p.x, p.y + vert.z, p.z));
  vMorph = max(smoothstep(0.72, 0.98, d / uEyeSplit), uFresh);
  vH = mix(vert.z, vert.w, vMorph); p.y += vH;
  p = bend(p); vP = p; vUv = vert.xy; vSlope = slope;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,tR=Se+Vn+`
uniform sampler2D uMap, uUp; uniform vec4 uMapAt, uUpAt; uniform vec2 uCorner; uniform float uWidth;
in vec3 vP; in vec2 vUv; in vec2 vSlope; in float vMorph; in float vH; out vec4 o;
void main() {
  vec3 c = mix(texture(uMap, uMapAt.xy + vUv * uMapAt.zw).rgb, texture(uUp, uUpAt.xy + vUv * uUpAt.zw).rgb, vMorph);
  vec3 n = normalize(vec3(-vSlope.x, 1.0, -vSlope.y)); float d = length(vP);
  // near the ground a pixel of the photograph is a metre or ten: grain of about its own size, gone before it could shimmer
  vec2 w = uCorner + vUv * uWidth; float near = 1.0 - smoothstep(150.0, 1400.0, d), close = 1.0 - smoothstep(30.0, 260.0, d);
  c *= 1.0 + near * 0.24 * (noise(w * 0.22) - 0.5) + close * 0.28 * (noise(w * 1.7) - 0.5);
  // the photograph has its own sun in it: ours is laid on lightly
  float sun = max(dot(n, uSun), 0.0) / max(uSun.y, 0.05);
  vec3 lit = c * mix(vec3(0.62, 0.68, 0.80), vec3(1.62, 1.48, 1.26), clamp(sun * 0.72, 0.0, 1.25));
  // the sea, and what lies at its level and is darker than any beach
  float wet = (1.0 - smoothstep(0.2, 1.2, vH)) * (1.0 - smoothstep(0.10, 0.26, max(c.r, c.g * 0.8)));
  if (wet > 0.01) {
    vec2 q = w * 0.045; float t = uTime * 0.6, far = 1.0 - smoothstep(600.0, 9000.0, d);
    vec2 r = vec2(noise(q + t * 0.31) - noise(q + 7.7 - t * 0.23), noise(q.yx + 3.1 + t * 0.27) - noise(q.yx - t * 0.19)) * (0.05 + 0.20 * far);
    vec3 m = normalize(vec3(r.x, 1.0, r.y)), v = normalize(vP), b = reflect(v, m); b.y = abs(b.y);
    float f = 0.03 + 0.97 * pow(1.0 - max(dot(-v, m), 0.0), 5.0);
    vec3 sea = mix(vec3(0.012, 0.05, 0.075), c * 0.8, 0.35) + skyAt(b) * min(f, 0.75) + SUNLIGHT * 1.6 * pow(max(dot(b, uSun), 0.0), 240.0);
    lit = mix(lit, sea, wet);
  }
  o = film(air(lit, vP));
}`;class eR{constructor(t,n,i=11e4){this.jobs=t,this.renderer=n,this.far=i,this.images=new K3(n)}group=new xn;tiles=new Map;index=new Ae(J3(),1);images;lately=null;frame=0;asking=0;drawn=0;wanting=0;tile(t,n,i,r){const s=`${t}/${n}/${i}`;let o=this.tiles.get(s);return o||this.tiles.set(s,o={z:t,x:n,y:i,key:s,parent:r,kids:null,mesh:null,data:null,image:null,state:"new",failed:0,used:0,born:0,width:Ul*Math.cos(gr((i+.5)/2**t)*Math.PI/180)/2**t,dist:0}),o.used=this.frame,o}update(t,n){this.frame++,this.drawn=0,this.wanting=0;const i=[],r=[],s=2**yh,o=c=>{const h=2**c.z,u=t.k/h,f=Ui((c.x+.5)/h-t.mx)*t.k,d=((c.y+.5)/h-t.my)*t.k,g=c.data?Math.max(0,c.data.min-t.alt,t.alt-c.data.max):0;return Math.hypot(Math.max(0,Math.abs(f)-u/2),g,Math.max(0,Math.abs(d)-u/2))},a=c=>{if(c.dist=o(c),c.state!=="here"){c.state==="new"&&n>c.failed&&i.push(c),this.wanting++;return}if(c.z<y0&&c.dist<c.width*M0){c.kids=[0,1,2,3].map(u=>this.tile(c.z+1,c.x*2+(u&1),c.y*2+(u>>1),c));const h=c.kids.every(u=>u.state==="here");for(const u of c.kids)h?a(u):(u.dist=o(u),u.state==="new"&&n>u.failed&&i.push(u),u.state!=="here"&&this.wanting++);if(h)return}r.push(c)},l=this.far/t.k;for(let c=Math.max(0,Math.floor((t.my-l)*s));c<=Math.min(s-1,Math.floor((t.my+l)*s));c++)for(let h=Math.floor((t.mx-l)*s);h<=Math.floor((t.mx+l)*s);h++)a(this.tile(yh,(h%s+s)%s,c,null));i.sort((c,h)=>c.z-h.z||c.dist-h.dist);for(const c of i){if(this.asking>=10)break;this.load(c,n)}for(const c of this.tiles.values())c.mesh&&(c.mesh.visible=!1);for(const c of r){const h=c.mesh,u=h.material.uniforms;h.visible=!0,this.drawn++,c.born||(c.born=n),t.place(h,{mx:c.x/2**c.z,my:c.y/2**c.z,alt:0,k:Ul*Math.cos(gr((c.y+.5)/2**c.z)*Math.PI/180)}),u.uEyeSplit.value=c.parent?c.parent.width*M0:1e9,u.uFresh.value=c.parent?Math.max(0,1-(n-c.born)/.7):0}if(this.frame%60===0)for(const c of this.tiles.values())c.used<this.frame-400&&c.state!=="asked"&&this.drop(c)}async load(t,n){t.state="asked",this.asking++;try{const[i,r]=await Promise.all([this.jobs.ask({do:"ground",z:t.z,x:t.x,y:t.y}),this.images.get(t.z,t.x,t.y)]);t.data=i.ground,t.image=r;const s=new De;s.setAttribute("vert",new Ae(t.data.vert,4)),s.setAttribute("slope",new Ae(t.data.slope,2)),s.setIndex(this.index),s.boundingSphere=new Ea(new et(t.width/2,(t.data.min+t.data.max)/2-300,t.width/2),Math.hypot(t.width*.75,(t.data.max-t.data.min)/2+400));const o=t.parent?.image??r,a=t.parent?[(t.x&1)/2,(t.y&1)/2,.5]:[0,0,1],l=r.at(t.z,t.x,t.y),c=t.parent?o.at(t.parent.z,t.parent.x,t.parent.y):l,h=new Gn({glslVersion:vn,vertexShader:Q3,fragmentShader:tR,uniforms:{...yn,uWidth:{value:t.width},uEyeSplit:{value:1e9},uFresh:{value:1},uCorner:{value:new ne(t.x%64*t.width,t.y%64*t.width)},uMap:{value:r.tex},uUp:{value:o.tex},uMapAt:{value:new _e(l[0],l[1],l[2],l[2])},uUpAt:{value:new _e(c[0]+a[0]*c[2],c[1]+a[1]*c[2],c[2]*a[2],c[2]*a[2])}}});t.mesh=new Re(s,h),t.mesh.visible=!1,t.mesh.renderOrder=-1,this.group.add(t.mesh),t.state="here",t.born=0}catch(i){t.state="new",t.failed=n+4,console.warn(`ground ${t.key}:`,i.message)}finally{this.asking--}}drop(t){for(const n of t.kids??[])if(this.tiles.has(n.key))return;t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose()),t.image&&this.images.release(t.image),this.tiles.delete(t.key)}heightAt(t,n){const i=Ye(t),r=je(n),s=this.lately;if(s&&s.frame===this.frame){const o=2**s.t.z,a=i*o-s.t.x,l=r*o-s.t.y;if(a>=0&&l>=0&&a<1&&l<1)return v0(s.t.data.h,a,l)}for(let o=y0;o>=yh;o--){const a=2**o,l=Math.floor(i*a),c=Math.floor(r*a),h=this.tiles.get(`${o}/${l}/${c}`);if(h?.data)return this.lately={t:h,frame:this.frame},v0(h.data.h,i*a-l,r*a-c)}return-1/0}ready(t,n,i=14){const r=2**i;return!!this.tiles.get(`${i}/${Math.floor(Ye(t)*r)}/${Math.floor(je(n)*r)}`)?.data}}class nR{n=0;open=new Map;w;constructor(){this.w=[0,1].map(()=>{const t=new Worker(new URL(""+new URL("worker-BmqalSQn.js",import.meta.url).href,import.meta.url),{type:"module"});return t.onmessage=n=>{const i=this.open.get(n.data.n);this.open.delete(n.data.n),n.data.error?i?.no(new Error(n.data.error)):i?.ok(n.data)},t.onerror=n=>console.error("worker:",n.message),t})}ask(t){const n=++this.n;return new Promise((i,r)=>{this.open.set(n,{ok:i,no:r}),this.w[t.do==="ground"?0:1].postMessage({...t,n})})}}const iR=e=>({...e,x:0,y:0,yaw:e.yaw*Math.PI/180}),sR=[...["localhost","127.0.0.1"].includes(globalThis.location?.hostname??"")?["/landmarks/"]:[],"https://chaboud.github.io/pewpew-play/strollzilla/landmarks/"],Mh=9e3,rR=Se+Bs+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uUp, uTall; in vec3 position; in vec3 normal; in vec4 color; out vec3 vP, vN, vW; out vec4 vC;
void main() { vec3 q = position; vec4 p = modelMatrix * vec4(q.x, q.y - (1.0 - uUp) * uTall, q.z, 1.0); vP = bend(p.xyz); vN = normal; vW = position; vC = color; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,oR=Se+Vn+Ff+`
in vec3 vP, vN, vW; in vec4 vC; out vec4 o;
void main() {
  vec3 n = normalize(vN), v = normalize(vP), c; float px = length(vP) * 0.0014;
  if (vC.a > 0.1 && vC.a < 0.3) { // iron: posts, crossed braces and a girder every 12 m, and the sky between them
    if (dot(n, v) > 0.0) n = -n;
    vec3 side = abs(n.x) + abs(n.z) > 0.01 ? normalize(vec3(-n.z, 0.0, n.x)) : vec3(1.0, 0.0, 0.0);
    vec2 q = vec2(dot(vW, side), vW.y);
    // the great members at 12 m and between them the fine work at 4 m, each its average once it is under a pixel; a deck is solid
    float w = px / 4.0, W = px / 12.0; vec2 b = q / 4.0, B = q / 12.0;
    float bar = max(max(band(b.x, 0.0, 0.14, w), band(b.y, 0.0, 0.1, w)), max(band(b.x + b.y, 0.0, 0.13, w * 1.4), band(b.x - b.y, 0.0, 0.13, w * 1.4)));
    float big = max(max(band(B.x, 0.0, 0.15, W), band(B.y, 0.0, 0.15, W)), max(band(B.x + B.y, 0.0, 0.15, W * 1.4), band(B.x - B.y, 0.0, 0.15, W * 1.4)));
    float open_ = 1.0 - smoothstep(0.35, 0.8, w);
    bar = abs(n.y) > 0.72 ? 1.0 : max(bar, big);
    if (bar < 0.5 * open_) discard;
    c = vC.rgb * vC.rgb * light(n) * mix(0.72, 1.0, max(bar, open_));
  }
  else if (vC.a > 0.9) { vec3 b = reflect(v, n); b.y = abs(b.y) + 0.02; float f = 0.45 + 0.5 * pow(1.0 - abs(dot(v, n)), 4.0); c = vC.rgb * vC.rgb * 0.35 * light(n) + skyAt(normalize(b)) * f * mix(vec3(1.0), vC.rgb * 1.4, 0.4); }
  else if (vC.a > 0.3 && abs(n.y) < 0.5) c = facade(vW, normalize(vec3(n.x, 0.0, n.z) + 1e-6), n, v, vC.rgb, 1.35, px);
  else c = vC.rgb * vC.rgb * light(n) * (0.94 + 0.12 * noise(vW.xz * 0.7 + vW.y * 0.4));
  o = film(air(c, vP));
}`;class aR{constructor(t,n){this.jobs=t,this.heightAt=n}group=new xn;cells=new Map;stands=new Map;mat=()=>new Gn({glslVersion:vn,vertexShader:rR,fragmentShader:oR,side:rn,uniforms:{...yn,uUp:{value:0},uTall:{value:0}}});near=[];nearKey="";asking=0;async read(t){for(const n of sR)try{const i=await fetch(n+t);if(i.ok&&i.headers.get("content-type")?.includes("json"))return await i.json()}catch{}return null}cell(t,n){const i=`${t}_${n}`;let r=this.cells.get(i);return r||this.cells.set(i,r=this.read(`near/${i}.json`).then(s=>s??[])),r}around(t,n,i){const r=[];for(let s=Math.floor((n-i)/2);s<=Math.floor((n+i)/2);s++)for(let o=Math.floor((t-i)/2);o<=Math.floor((t+i)/2);o++)r.push(this.cell(o,s));return r}async regions(t,n,i,r){const s=(await Promise.all(this.around(rc((t+i)/2),gr((n+r)/2),.05))).flat(),o=[];for(const a of s){const l=a.region?.map(([c,h])=>[Ye(c),je(h)]);l?.some(([c,h])=>c>t-2e-5&&c<i+2e-5&&h>n-2e-5&&h<r+2e-5)&&o.push(l)}return o}update(t,n,i){const r=`${Math.floor(t.at.lon*20)}/${Math.floor(t.at.lat*20)}`;r!==this.nearKey&&(this.nearKey=r,Promise.all(this.around(t.at.lon,t.at.lat,.15)).then(o=>{this.near=o.flat()}));for(const o of this.near){if(this.stands.has(o.id))continue;Math.hypot(Ui(Ye(o.lon)-t.mx),je(o.lat)-t.my)*t.k<Mh&&this.stands.set(o.id,{e:o,def:null,lm:null,mesh:null,anchor:Fl({lon:o.lon,lat:o.lat,alt:0}),based:!1,reach:0,base:0,asked:!1,failed:0})}const s=[...this.stands.values()].map(o=>({s:o,d:Math.hypot(Ui(o.anchor.mx-t.mx),o.anchor.my-t.my)*t.k})).sort((o,a)=>o.d-a.d);for(const{s:o,d:a}of s){if(!o.mesh){a>Mh*1.3?this.stands.delete(o.e.id):!o.asked&&n>o.failed&&this.asking<3&&this.load(o,n);continue}if(a>Mh*1.3){this.group.remove(o.mesh),o.mesh.geometry.dispose(),o.mesh.material.dispose(),this.stands.delete(o.e.id);continue}const l=o.mesh.material.uniforms;if(!o.based){const c=this.heightAt(o.e.lon,o.e.lat);c>-1/0&&(o.base=o.base?o.base+(c-o.base)*Math.min(1,i*3):c,o.anchor.alt=o.base)}l.uUp.value=Math.min(1,l.uUp.value+i/1.2),o.mesh.visible=!0,t.place(o.mesh,o.anchor)}}async load(t,n){t.asked=!0,this.asking++;try{const i=await this.read(`${t.e.id}.json`);if(!i)throw new Error("not in the store");const r=(await this.jobs.ask({do:"landmark",def:i})).landmark,s=new De,o=this.mat();s.setAttribute("position",new Ae(r.pos,3)),s.setAttribute("normal",new Ae(r.nrm,3,!0)),s.setAttribute("color",new Ae(r.col,4,!0)),s.setIndex(new Ae(r.idx,1)),s.computeBoundingSphere(),o.uniforms.uTall.value=i.h,t.def=i,t.based=r.based,t.reach=r.reach,t.base=i.base??0,t.lm=iR(i),yf(t.lm),t.mesh=new Re(s,o),t.mesh.visible=!1,this.group.add(t.mesh)}catch(i){t.failed=n+20,console.warn(`landmark ${t.e.id}:`,i.message)}finally{t.asked=!1,this.asking--}}at(t){for(const n of this.stands.values()){if(!n.lm||!n.def)continue;const i=an({lon:n.e.lon,lat:n.e.lat,alt:n.base},t);if(!(Math.hypot(...i)>n.reach+5)&&zm(n.lm,i[0],-i[2],i[1]))return{id:n.def.id,name:n.def.name}}return null}get count(){let t=0;for(const n of this.stands.values())n.mesh&&t++;return t}get waiting(){let t=0;for(const n of this.stands.values())n.asked&&t++;return t}}const _0=Se+Bs+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position; in vec3 normal; in vec4 wall; in vec4 paint;
out vec3 vP, vN, vW, vF; out float vOut; flat out vec4 vPaint;
void main() { vec4 p = modelMatrix * vec4(position, 1.0); vP = bend(p.xyz); vN = mat3(modelMatrix) * normal; vF = normal; vW = wall.xyz; vOut = wall.w; vPaint = paint; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,lR=Se+Vn+Ff+`
in vec3 vP, vN, vW, vF; in float vOut; flat in vec4 vPaint; uniform float uBirth; out vec4 o;
void main() {
  vec3 n = normalize(vN), f = normalize(vF); float px = length(vP) * 0.0011 + 0.25 * max(length(dFdx(vP)), length(dFdy(vP)));
  vec3 c = vOut > 0.5 ? facade(vW, f, n, normalize(vP), vPaint.rgb, vPaint.w, px) : inside(vW, n);
  o = film(air(c, vP));
}`,cR=Se+Vn+`
in vec3 vP, vN, vW, vF; in float vOut; flat in vec4 vPaint; out vec4 o;
void main() {
  if (vOut < 0.12) discard;
  vec3 n = normalize(vN); float a = noise(vW.xz * 1.1), b = noise(vW.xz * 3.7 + 9.0);
  n = normalize(n + 0.5 * vec3(noise(vW.xz * 2.3) - 0.5, 0.0, noise(vW.zx * 2.3 + 5.0) - 0.5));
  o = film(air(mix(vec3(0.30, 0.27, 0.24), vec3(0.52, 0.47, 0.41), a) * (0.6 + 0.7 * b) * light(n), vP));
}`,hR=[[1,0,0,[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]],[-1,0,0,[[0,1,0],[0,0,0],[0,0,1],[0,1,1]]],[0,1,0,[[1,1,0],[0,1,0],[0,1,1],[1,1,1]]],[0,-1,0,[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]],[0,0,1,[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]],[0,0,-1,[[0,1,0],[1,1,0],[1,0,0],[0,0,0]]]];class uR{constructor(t,n,i){this.engine=t,this.cities=n,this.ground=i,this.group.matrixAutoUpdate=!0}group=new xn;mat=new Gn({glslVersion:vn,vertexShader:_0,fragmentShader:lR,uniforms:{...yn}});heap=new Gn({glslVersion:vn,vertexShader:_0,fragmentShader:cR,uniforms:{...yn}});grids=new Map;pieces=new Map;heaps=new Map;stale=new Set;heapStale=new Set;bursts=[];paintOf(t){const n=t.indexOf("#");return this.cities.paint(t.slice(0,n),t.slice(n+1))}geo(t,n,i){const r=this.engine;return this.cities.constructor.geo(r.mx+t/r.k,r.my-n/r.k,i)}build(t,n,i,r,s){const o=[],a=[],l=[],c=[],h=[],{nx:u,ny:f,nz:d,cell:g,mat:x,ext:m}=t,p=this.engine,M=Math.cos(i),y=Math.sin(i),v=n??{col:[.7,.68,.64],kind:1.5,x:p.mx,y:p.my,unit:p.k,base:0},_=(p.mx-v.x)*v.unit,b=(p.my-v.y)*v.unit,E=v.unit/p.k;for(let S=0;S<d;S++)for(let w=0;w<f;w++)for(let A=0;A<u;A++){const C=A+u*(w+f*S);if(x[C])for(let R=0;R<6;R++){const[I,N,F,H]=hR[R],U=A+I,B=w+N,D=S+F;if(U>=0&&B>=0&&D>=0&&U<u&&B<f&&D<d&&x[U+u*(B+f*D)])continue;const G=o.length/3,X=m[C]&1<<R?1:0,W=I*M-N*y,Z=I*y+N*M;for(const nt of H){const V=(A+nt[0])*g,$=(w+nt[1])*g,Q=(S+nt[2])*g,tt=r(V,$,Q),Y=s(V,$,Q);o.push(tt[0],tt[2],-tt[1]),a.push(W,F,-Z),l.push(_+Y[0]*E,Y[2]-v.base,b-Y[1]*E,X),c.push(v.col[0],v.col[1],v.col[2],v.kind)}h.push(G,G+1,G+2,G,G+2,G+3)}}if(!h.length)return null;const T=new De;return T.setAttribute("position",new ce(o,3)),T.setAttribute("normal",new ce(a,3)),T.setAttribute("wall",new ce(l,4)),T.setAttribute("paint",new ce(c,4)),T.setIndex(h),T.computeBoundingSphere(),T}put(t,n,i,r=this.mat){const s=t.get(n);if(s)return s.geometry.dispose(),i?(s.geometry=i,s):(this.group.remove(s),t.delete(n),null);if(!i)return null;const o=new Re(i,r);return this.group.add(o),t.set(n,o),o}grid(t,n){const i=n.yaw??0,r=Math.cos(i),s=Math.sin(i),o=(a,l,c)=>{const h=n.ox+a,u=n.oy+l;return[h*r-u*s,h*s+u*r,n.oz+c]};this.put(this.grids,t,this.build(n,this.paintOf(t),i,o,o))}piece(t){const n=t.byaw??0,i=Math.cos(n),r=Math.sin(n);this.put(this.pieces,t.id,this.build(t,this.paintOf(t.bid),0,(s,o,a)=>[t.lx+s,t.ly+o,t.lz+a],(s,o,a)=>{const l=t.lx+s,c=t.ly+o;return[t.bx+l*i-c*r,t.by+l*r+c*i,t.bz+t.lz+a]}))}rubble(t){const n=this.engine.sim.state.rubble,[i,r]=t.split(",").map(Number),s=this.engine,o=Be+1,a=new Float32Array((o+2)*(o+2)),l=(m,p)=>{const M=Math.floor(m/Be),y=Math.floor(p/Be);return n.chunks[`${i+M},${r+y}`]?.h[(p-y*Be)*Be+m-M*Be]??0};let c=0;for(let m=0;m<o+2;m++)for(let p=0;p<o+2;p++)c=Math.max(c,a[m*(o+2)+p]=l(p-1,m-1));if(c<.1){this.put(this.heaps,t,null);return}const h=[],u=[],f=[],d=[],g=[];for(let m=0;m<o;m++)for(let p=0;p<o;p++){const M=(i*Be+p+.5)*Ft,y=(r*Be+m+.5)*Ft,v=(T,S)=>a[(m+1+S)*(o+2)+p+1+T],_=(v(-1,0)-v(1,0))/(2*Ft),b=(v(0,-1)-v(0,1))/(2*Ft),E=Math.hypot(_,b,1);if(h.push(M,this.ground(s.mx+M/s.k,s.my-y/s.k)+v(0,0),-y),u.push(_/E,1/E,-b/E),f.push(M,0,-y,v(0,0)),d.push(0,0,0,0),p<o-1&&m<o-1){const T=m*o+p;g.push(T,T+1,T+o+1,T,T+o+1,T+o)}}const x=new De;x.setAttribute("position",new ce(h,3)),x.setAttribute("normal",new ce(u,3)),x.setAttribute("wall",new ce(f,4)),x.setAttribute("paint",new ce(d,4)),x.setIndex(g),x.computeBoundingSphere(),this.put(this.heaps,t,x,this.heap)}take(t){const n=this.engine.sim;if(!n)return;const i=n.state;for(const r of t)if(r.type==="voxelised"){const s=r.id.indexOf("#");this.cities.hide(r.id.slice(0,s),r.id.slice(s+1)),this.stale.add(r.id)}else if(r.type==="cells"){this.stale.add(r.id);const s=i.grids[r.id];if(s&&!r.quiet)for(let o=Math.min(6,r.cells.length),a=0;a<o;a++){const l=r.cells[Math.floor(a/o*r.cells.length)],c=s.ox+(l%s.nx+.5)*s.cell,h=s.oy+(Math.floor(l/s.nx)%s.ny+.5)*s.cell,u=Math.cos(s.yaw??0),f=Math.sin(s.yaw??0);this.bursts.push({at:this.geo(c*u-h*f,c*f+h*u,s.oz+(Math.floor(l/(s.nx*s.ny))+.5)*s.cell),r:s.cell*1.4,v:[0,0,0],kind:"dust"})}}else if(r.type==="collapsed")this.stale.add(r.id);else if(r.type==="chunkBorn"){const s=i.chunks.find(o=>o.id===r.id);s&&this.piece(s)}else if(r.type==="chunkCells"){const s=i.chunks.find(o=>o.id===r.id);s&&this.piece(s)}else if(r.type==="chunkGone"){const s=this.pieces.get(r.id);s&&r.melt&&this.bursts.push({at:this.geo(s.position.x,-s.position.z,s.position.y),r:5,v:[0,0,0],kind:"dust"}),this.put(this.pieces,r.id,null)}else if(r.type==="chunkLanded"){const s=i.chunks.find(o=>o.id===r.id);this.bursts.push({at:this.geo(r.x,r.y,r.z),r:Math.min(38,(s?.radius??4)*1.5),v:[0,0,0],kind:"dust"})}else if(r.type==="blast")this.bursts.push({at:this.geo(r.x,r.y,r.z),r:r.r,v:[0,0,0],kind:"chips"});else if(r.type==="rubble")for(const s of r.chunks)this.heapStale.add(s);else r.type==="puff"&&this.bursts.push({at:this.geo(r.x,r.y,r.z),r:r.r??4,v:[0,0,0],kind:"dust"})}update(t,n){const i=this.engine,r=i.sim;if(this.group.visible=!!r,!r)return;t.place(this.group,{mx:i.mx,my:i.my,alt:0,k:i.k});let s=3;for(const o of this.stale){if(s--<=0)break;this.stale.delete(o);const a=r.state.grids[o];a?this.grid(o,a):this.put(this.grids,o,null)}s=3;for(const o of this.heapStale){if(s--<=0)break;this.heapStale.delete(o),this.rubble(o)}for(const o of r.state.chunks){const a=this.pieces.get(o.id);if(!a){this.piece(o);continue}if(o.asleep&&a.userData.still)continue;const l=a.userData.seen?1-Math.exp(-n*22):1;a.position.x+=(o.x-a.position.x)*l,a.position.y+=(o.z-a.position.y)*l,a.position.z+=(-o.y-a.position.z)*l,b0.set(o.qx,o.qz,-o.qy,o.qw),a.quaternion.slerp(b0,l),a.userData.seen=!0,a.userData.still=o.asleep&&a.position.distanceToSquared(fR.set(o.x,o.z,-o.y))<1e-4,!o.asleep&&o.n>20&&Math.hypot(o.vx,o.vy,o.vz)>6&&Math.random()<n*5&&this.bursts.push({at:this.geo(o.x,o.y,o.z),r:Math.min(26,o.radius*1.1),v:[o.vx*.25,o.vz*.2,-o.vy*.25],kind:"dust"})}}clear(){for(const t of[this.grids,this.pieces,this.heaps]){for(const n of t.values())this.group.remove(n),n.geometry.dispose();t.clear()}this.stale.clear(),this.heapStale.clear()}get counts(){return{grids:this.grids.size,pieces:this.pieces.size,heaps:this.heaps.size}}}const b0=new wo,fR=new et;class dR{scene=new R1;eye=new Xb;jobs=new nR;ground_;marks;cities;engine;wreck;dust;scars=new Xw;sky=G3();changed=new Set;recall=async()=>{};ms=0;last=null;odd=!1;since=0;constructor(t){this.ground_=new eR(this.jobs,t),this.marks=new aR(this.jobs,(i,r)=>this.ground_.heightAt(i,r)),this.cities=new $3(this.jobs,(i,r,s,o)=>this.marks.regions(i,r,s,o));const n=(i,r)=>{const s=this.ground_.heightAt(rc(i),gr(r));return s>-1/0?s:0};this.engine=new I3({blocks:(i,r,s,o)=>this.cities.blocks(i,r,s,o),ground:n}),this.wreck=new uR(this.engine,this.cities,n),this.dust=new B3((i,r)=>Math.max(-50,this.ground_.heightAt(i,r))),this.cities.onTile=i=>{this.recall(i).then(()=>this.wear(i))},this.scene.add(this.ground_.group,this.cities.group,this.marks.group,this.wreck.group,this.sky,this.dust.group)}wear(t){for(const[n,i]of this.scars.tiles.get(t)??[])this.cities.isHidden(t,n)||this.cities.cut(t,n,i/10)}ground(t,n){const i=this.ground_.heightAt(t,n);return i>-1/0?Math.max(i,0):i}meets(t){const n=this.marks.at(t);if(n)return{kind:"landmark",id:n.id,name:n.name};const i=this.engine.solid(t);if(i)return{kind:"building",id:i};const r=this.cities.at(t);return r?{kind:"building",id:`${r.tile}#${r.id}`}:null}craft=Ra;turn=0;feel(){const t=this.craft,n=[[0,0]],i=Math.ceil(t.wing/6),r=t.nose>6?Math.ceil(t.nose/8):0,s=t.tail>7?Math.ceil(t.tail/9):0;for(let o=1;o<=i;o++)for(const a of[-1,1])n.push([-t.tail*.3*o/i*(t.wing>10?1:0),a*t.wing*o/i]);for(let o=1;o<=r;o++)n.push([t.nose*o/r,0]);for(let o=1;o<=s;o++)n.push([-t.tail*o/s,0]);return n}touches(t,n,i){return this.feel().some(([r,s])=>this.meets(we(t,n[0]*s+i[0]*r,n[1]*s+i[1]*r,n[2]*s+i[2]*r))!==null)}strike(t,n,i){const r=this.feel();this.turn++;for(let s=0;s<r.length;s++){const[o,a]=r[r.length>5?(s+this.turn)%r.length:s],l=o||a?we(t,n[0]*a+i[0]*o,n[1]*a+i[1]*o,n[2]*a+i[2]*o):t,c=this.meets(l);if(c)return c.kind==="landmark"?c:this.last&&Math.hypot(...an(this.last,t))<5?null:(this.last={...t},r.length>5?{...c,at:l}:c)}return null}hit(t,n,i){this.engine.left(t)&&this.settle(!0),this.engine.hit({at:t,v:n,r:i})}settle(t=!1){for(const[n,i]of this.engine.tops()){const r=n.indexOf("#"),s=n.slice(0,r),o=n.slice(r+1);this.scars.cut(s,o,i)&&this.changed.add(s),t&&this.cities.cut(s,o,this.scars.topOf(s,o)??i)}t&&(this.engine.drop(),this.wreck.clear())}mend(){this.engine.drop(),this.wreck.clear();for(const[t,n]of this.scars.tiles){this.changed.add(t);for(const i of n.keys())this.cities.cut(t,i,1/0)}for(const t of this.cities.tiles.values())for(const n of[...t.hidden])this.cities.cut(t.key,n,1/0);this.scars.clear()}tick(){if(!this.engine.sim||!this.engine.busy&&++this.since>30)return[];this.engine.busy&&(this.since=0);const t=this.ms>5;if(this.odd=!this.odd,t&&this.odd)return[];const n=performance.now(),i=this.engine.step(t?2:1);return this.ms+=(performance.now()-n-this.ms)*.05,this.wreck.take(i),i}draw(t,n,i,r){this.eye.set(t),yn.uEye.value=Math.max(0,t.alt),yn.uTime.value=n%3600;const s=this.sky.material.uniforms.uDrift.value,o=br(t.lat);s.set(Ye(t.lon)*o%52e5,0),this.ground_.update(this.eye,n),this.cities.update(this.eye,n,r),this.marks.update(this.eye,n,i),this.wreck.update(this.eye,i);for(const a of this.wreck.bursts.splice(0))this.dust.burst(a);this.dust.update(this.eye,i)}}const Ag="Terrain: Mapterhorn (mapterhorn.com/attribution)";var pR=Object.defineProperty,mR=Math.pow,ge=(e,t)=>pR(e,"name",{value:t,configurable:!0}),He=(e,t,n)=>new Promise((i,r)=>{var s=l=>{try{a(n.next(l))}catch(c){r(c)}},o=l=>{try{a(n.throw(l))}catch(c){r(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(s,o);a((n=n.apply(e,t)).next())});ge((e,t)=>{let n=!1,i="",r=L.GridLayer.extend({createTile:ge((s,o)=>{let a=document.createElement("img"),l=new AbortController,c=l.signal;return a.cancel=()=>{l.abort()},n||(e.getHeader().then(h=>{h.tileType===1||h.tileType===6?console.error("Error: archive contains vector tiles, but leafletRasterLayer is for displaying raster tiles. See https://github.com/protomaps/PMTiles/tree/main/js for details."):h.tileType===2?i="image/png":h.tileType===3?i="image/jpeg":h.tileType===4?i="image/webp":h.tileType===5&&(i="image/avif")}),n=!0),e.getZxy(s.z,s.x,s.y,c).then(h=>{if(h){let u=new Blob([h.data],{type:i}),f=window.URL.createObjectURL(u);a.src=f}else a.style.display="none";a.cancel=void 0,o(void 0,a)}).catch(h=>{if(h.name!=="AbortError")throw h}),a},"createTile"),_removeTile:ge(function(s){let o=this._tiles[s];o&&(o.el.cancel&&o.el.cancel(),o.el.src&&window.URL.revokeObjectURL(o.el.src),o.el.width=0,o.el.height=0,o.el.deleted=!0,L.DomUtil.remove(o.el),delete this._tiles[s],this.fire("tileunload",{tile:o.el,coords:this._keyToTileCoords(s)}))},"_removeTile")});return new r(t)},"leafletRasterLayer");var gR=ge(e=>(t,n)=>{if(n instanceof AbortController)return e(t,n);let i=new AbortController;return e(t,i).then(r=>n(void 0,r.data,r.cacheControl||"",r.expires||""),r=>n(r)).catch(r=>n(r)),{cancel:ge(()=>i.abort(),"cancel")}},"v3compat"),xR=class{constructor(t){this.tilev4=ge((n,i)=>He(this,null,function*(){if(n.type==="json"){let d=n.url.substr(10),g=this.tiles.get(d);if(g||(g=new w0(d),this.tiles.set(d,g)),this.metadata){let m=yield g.getTileJson(n.url);return i.signal.throwIfAborted(),{data:m}}let x=yield g.getHeader();return i.signal.throwIfAborted(),(x.minLon>=x.maxLon||x.minLat>=x.maxLat)&&console.error(`Bounds of PMTiles archive ${x.minLon},${x.minLat},${x.maxLon},${x.maxLat} are not valid.`),{data:{tiles:[`${n.url}/{z}/{x}/{y}`],minzoom:x.minZoom,maxzoom:x.maxZoom,bounds:[x.minLon,x.minLat,x.maxLon,x.maxLat]}}}let r=new RegExp(/pmtiles:\/\/(.+)\/(\d+)\/(\d+)\/(\d+)/),s=n.url.match(r);if(!s)throw new Error("Invalid PMTiles protocol URL");let o=s[1],a=this.tiles.get(o);a||(a=new w0(o),this.tiles.set(o,a));let l=s[2],c=s[3],h=s[4],u=yield a?.getZxy(+l,+c,+h,i.signal);if(i.signal.throwIfAborted(),u)return{data:new Uint8Array(u.data),cacheControl:u.cacheControl,expires:u.expires};let f=yield a.getHeader();if(f.tileType===1||f.tileType===6){if(this.errorOnMissingTile)throw new Error("Tile not found.");return{data:new Uint8Array}}return{data:null}}),"tilev4"),this.tile=gR(this.tilev4),this.tiles=new Map,this.metadata=t?.metadata||!1,this.errorOnMissingTile=t?.errorOnMissingTile||!1}add(t){this.tiles.set(t.source.getKey(),t)}get(t){return this.tiles.get(t)}};ge(xR,"Protocol");function Rg(e,t){return(t>>>0)*4294967296+(e>>>0)}ge(Rg,"toNum");function Cg(e,t){let n=t.buf,i=n[t.pos++],r=(i&112)>>4;if(i<128||(i=n[t.pos++],r|=(i&127)<<3,i<128)||(i=n[t.pos++],r|=(i&127)<<10,i<128)||(i=n[t.pos++],r|=(i&127)<<17,i<128)||(i=n[t.pos++],r|=(i&127)<<24,i<128)||(i=n[t.pos++],r|=(i&1)<<31,i<128))return Rg(e,r);throw new Error("Expected varint not more than 10 bytes")}ge(Cg,"readVarintRemainder");function Yr(e){let t=e.buf,n=t[e.pos++],i=n&127;return n<128||(n=t[e.pos++],i|=(n&127)<<7,n<128)||(n=t[e.pos++],i|=(n&127)<<14,n<128)||(n=t[e.pos++],i|=(n&127)<<21,n<128)?i:(n=t[e.pos],i|=(n&15)<<28,Cg(i,e))}ge(Yr,"readVarint");function Of(e,t,n,i,r){return r===0?i!==0?[e-1-n,e-1-t]:[n,t]:[t,n]}ge(Of,"rotate");function Pg(e,t,n){if(e>26)throw new Error("Tile zoom level exceeds max safe number limit (26)");if(t>=1<<e||n>=1<<e)throw new Error("tile x/y outside zoom level bounds");let i=((1<<e)*(1<<e)-1)/3,r=e-1,[s,o]=[t,n];for(let a=1<<r;a>0;a>>=1){let l=s&a,c=o&a;i+=(3*l^c)*(1<<r),[s,o]=Of(a,s,o,l,c),r--}return i}ge(Pg,"zxyToTileId");function Ig(e){let t=3*e+1;return t<4294967296?31-Math.clz32(t):63-Math.clz32(t/4294967296)}ge(Ig,"tileIdToZ");function vR(e){let t=Ig(e)>>1;if(t>26)throw new Error("Tile zoom level exceeds max safe number limit (26)");let n=((1<<t)*(1<<t)-1)/3,i=e-n,r=0,s=0,o=1<<t;for(let a=1;a<o;a<<=1){let l=a&i/2,c=a&(i^l);[r,s]=Of(a,r,s,l,c),i=i/2,r+=l,s+=c}return[t,r,s]}ge(vR,"tileIdToZxy");var yR=(e=>(e[e.Unknown=0]="Unknown",e[e.None=1]="None",e[e.Gzip=2]="Gzip",e[e.Brotli=3]="Brotli",e[e.Zstd=4]="Zstd",e))(yR||{});function wc(e,t){return He(this,null,function*(){if(t===1||t===0)return e;if(t===2){if(typeof globalThis.DecompressionStream>"u")return Nw(new Uint8Array(e));let n=new Response(e).body;if(!n)throw new Error("Failed to read response stream");let i=n.pipeThrough(new globalThis.DecompressionStream("gzip"));return new Response(i).arrayBuffer()}throw new Error("Compression method not supported")})}ge(wc,"defaultDecompress");var MR=(e=>(e[e.Unknown=0]="Unknown",e[e.Mvt=1]="Mvt",e[e.Png=2]="Png",e[e.Jpeg=3]="Jpeg",e[e.Webp=4]="Webp",e[e.Avif=5]="Avif",e[e.Mlt=6]="Mlt",e))(MR||{});function Lg(e){return e===1?".mvt":e===2?".png":e===3?".jpg":e===4?".webp":e===5?".avif":e===6?".mlt":""}ge(Lg,"tileTypeExt");var _R=127;function Dg(e,t){let n=0,i=e.length-1;for(;n<=i;){let r=i+n>>1,s=t-e[r].tileId;if(s>0)n=r+1;else if(s<0)i=r-1;else return e[r]}return i>=0&&(e[i].runLength===0||t-e[i].tileId<e[i].runLength)?e[i]:null}ge(Dg,"findTile");var bR=class{constructor(t){this.file=t}getKey(){return this.file.name}getBytes(t,n){return He(this,null,function*(){return{data:yield this.file.slice(t,t+n).arrayBuffer()}})}};ge(bR,"FileSource");var Ug=class{constructor(t,n=new Headers,i=void 0){var r,s;this.url=t,this.customHeaders=n,this.credentials=i,this.mustReload=!1;let o="";"navigator"in globalThis&&(o=(s=(r=globalThis.navigator)==null?void 0:r.userAgent)!=null?s:"");let a=o.indexOf("Windows")>-1,l=/Chrome|Chromium|Edg|OPR|Brave/.test(o);this.chromeWindowsNoCache=!1,a&&l&&(this.chromeWindowsNoCache=!0)}getKey(){return this.url}setHeaders(t){this.customHeaders=t}getBytes(t,n,i,r){return He(this,null,function*(){let s,o;i?o=i:(s=new AbortController,o=s.signal);let a=new Headers(this.customHeaders);a.set("range",`bytes=${t}-${t+n-1}`);let l;this.mustReload?l="reload":this.chromeWindowsNoCache&&(l="no-store");let c=yield fetch(this.url,{signal:o,cache:l,headers:a,credentials:this.credentials});if(t===0&&c.status===416){let f=c.headers.get("Content-Range");if(!f||!f.startsWith("bytes */"))throw new Error("Missing content-length on 416 response");let d=+f.substr(8);a.set("range",`bytes=0-${d-1}`),c=yield fetch(this.url,{signal:o,cache:"reload",headers:a,credentials:this.credentials})}let h=c.headers.get("Etag");if(h!=null&&h.startsWith("W/")&&(h=null),c.status===416||r&&h&&h!==r)throw this.mustReload=!0,new Gu(`Server returned non-matching ETag ${r} after one retry. Check browser extensions and servers for issues that may affect correct ETag headers.`);if(c.status>=300)throw new Error(`Bad response code: ${c.status}`);let u=c.headers.get("Content-Length");if(c.status===200&&(!u||+u>n))throw s&&s.abort(),new Error("Server returned no content-length header or content-length exceeding request. Check that your storage backend supports HTTP Byte Serving.");return{data:yield c.arrayBuffer(),etag:h||void 0,cacheControl:c.headers.get("Cache-Control")||void 0,expires:c.headers.get("Expires")||void 0}})}};ge(Ug,"FetchSource");var wR=Ug;function Yn(e,t){let n=e.getUint32(t+4,!0),i=e.getUint32(t+0,!0);return n*mR(2,32)+i}ge(Yn,"getUint64");function zg(e,t){let n=new DataView(e),i=n.getUint8(7);if(i>3)throw new Error(`Archive is spec version ${i} but this library supports up to spec version 3`);return{specVersion:i,rootDirectoryOffset:Yn(n,8),rootDirectoryLength:Yn(n,16),jsonMetadataOffset:Yn(n,24),jsonMetadataLength:Yn(n,32),leafDirectoryOffset:Yn(n,40),leafDirectoryLength:Yn(n,48),tileDataOffset:Yn(n,56),tileDataLength:Yn(n,64),numAddressedTiles:Yn(n,72),numTileEntries:Yn(n,80),numTileContents:Yn(n,88),clustered:n.getUint8(96)===1,internalCompression:n.getUint8(97),tileCompression:n.getUint8(98),tileType:n.getUint8(99),minZoom:n.getUint8(100),maxZoom:n.getUint8(101),minLon:n.getInt32(102,!0)/1e7,minLat:n.getInt32(106,!0)/1e7,maxLon:n.getInt32(110,!0)/1e7,maxLat:n.getInt32(114,!0)/1e7,centerZoom:n.getUint8(118),centerLon:n.getInt32(119,!0)/1e7,centerLat:n.getInt32(123,!0)/1e7,etag:t}}ge(zg,"bytesToHeader");function Bf(e){let t={buf:new Uint8Array(e),pos:0},n=Yr(t),i=[],r=0;for(let s=0;s<n;s++){let o=Yr(t);i.push({tileId:r+o,offset:0,length:0,runLength:1}),r+=o}for(let s=0;s<n;s++)i[s].runLength=Yr(t);for(let s=0;s<n;s++)i[s].length=Yr(t);for(let s=0;s<n;s++){let o=Yr(t);o===0&&s>0?i[s].offset=i[s-1].offset+i[s-1].length:i[s].offset=o-1}return i}ge(Bf,"deserializeIndex");var Ng=class extends Error{};ge(Ng,"EtagMismatch");var Gu=Ng;function Hf(e,t){return He(this,null,function*(){let n=yield e.getBytes(0,16384);if(new DataView(n.data).getUint16(0,!0)!==19792)throw new Error("Wrong magic number for PMTiles archive");let i=n.data.slice(0,_R),r=zg(i,n.etag),s=n.data.slice(r.rootDirectoryOffset,r.rootDirectoryOffset+r.rootDirectoryLength),o=`${e.getKey()}|${r.etag||""}|${r.rootDirectoryOffset}|${r.rootDirectoryLength}`,a=Bf(yield t(s,r.internalCompression));return[r,[o,a.length,a]]})}ge(Hf,"getHeaderAndRoot");function kf(e,t,n,i,r,s){return He(this,null,function*(){let o=yield e.getBytes(n,i,s,r.etag),a=yield t(o.data,r.internalCompression),l=Bf(a);if(l.length===0)throw new Error("Empty directory is invalid");return l})}ge(kf,"getDirectory");var SR=class{constructor(t=100,n=!0,i=wc){this.cache=new Map,this.maxCacheEntries=t,this.counter=1,this.decompress=i}getHeader(t){return He(this,null,function*(){let n=t.getKey(),i=this.cache.get(n);if(i)return i.lastUsed=this.counter++,i.data;let r=yield Hf(t,this.decompress);return r[1]&&this.cache.set(r[1][0],{lastUsed:this.counter++,data:r[1][2]}),this.cache.set(n,{lastUsed:this.counter++,data:r[0]}),this.prune(),r[0]})}getDirectory(t,n,i,r,s){return He(this,null,function*(){let o=`${t.getKey()}|${r.etag||""}|${n}|${i}`,a=this.cache.get(o);if(a)return a.lastUsed=this.counter++,a.data;let l=yield kf(t,this.decompress,n,i,r,s);return this.cache.set(o,{lastUsed:this.counter++,data:l}),this.prune(),l})}prune(){if(this.cache.size>this.maxCacheEntries){let t=1/0,n;this.cache.forEach((i,r)=>{i.lastUsed<t&&(t=i.lastUsed,n=r)}),n&&this.cache.delete(n)}}invalidate(t){return He(this,null,function*(){this.cache.delete(t.getKey())})}};ge(SR,"ResolvedValueCache");var Fg=class{constructor(t=100,n=!0,i=wc){this.cache=new Map,this.invalidations=new Map,this.pendingFetches=new Map,this.maxCacheEntries=t,this.counter=1,this.decompress=i}getHeader(t){return He(this,null,function*(){let n=t.getKey(),i=this.cache.get(n);if(i)return i.lastUsed=this.counter++,yield i.data;let r=new Promise((s,o)=>{Hf(t,this.decompress).then(a=>{a[1]&&this.cache.set(a[1][0],{lastUsed:this.counter++,data:Promise.resolve(a[1][2])}),s(a[0]),this.prune()}).catch(a=>{o(a)})});return this.cache.set(n,{lastUsed:this.counter++,data:r}),r})}trackSignal(t,n,i){n.refs++,i.addEventListener("abort",()=>{--n.refs<=0&&this.pendingFetches.get(t)===n&&(n.controller.abort(),this.cache.delete(t),this.pendingFetches.delete(t))},{once:!0})}getDirectory(t,n,i,r,s){return He(this,null,function*(){let o=`${t.getKey()}|${r.etag||""}|${n}|${i}`,a=this.cache.get(o);if(a){a.lastUsed=this.counter++;let u=this.pendingFetches.get(o);return u&&this.trackSignal(o,u,s??new AbortController().signal),yield a.data}let l=new AbortController,c={controller:l,refs:0};this.trackSignal(o,c,s??new AbortController().signal),this.pendingFetches.set(o,c);let h=new Promise((u,f)=>{kf(t,this.decompress,n,i,r,l.signal).then(d=>{this.pendingFetches.delete(o),u(d),this.prune()}).catch(d=>{f(d)})});return this.cache.set(o,{lastUsed:this.counter++,data:h}),h})}prune(){if(this.cache.size>=this.maxCacheEntries){let t=1/0,n;this.cache.forEach((i,r)=>{i.lastUsed<t&&(t=i.lastUsed,n=r)}),n&&this.cache.delete(n)}}invalidate(t){return He(this,null,function*(){let n=t.getKey();if(this.invalidations.get(n))return yield this.invalidations.get(n);this.cache.delete(t.getKey());let i=new Promise((r,s)=>{this.getHeader(t).then(o=>{r(),this.invalidations.delete(n)}).catch(o=>{s(o)})});this.invalidations.set(n,i)})}};ge(Fg,"SharedPromiseCache");var ER=Fg,Og=class{constructor(t,n,i){typeof t=="string"?this.source=new wR(t):this.source=t,i?this.decompress=i:this.decompress=wc,n?this.cache=n:this.cache=new ER}getHeader(){return He(this,null,function*(){return yield this.cache.getHeader(this.source)})}getZxyAttempt(t,n,i,r){return He(this,null,function*(){let s=Pg(t,n,i),o=yield this.cache.getHeader(this.source);if(r?.throwIfAborted(),t<o.minZoom||t>o.maxZoom)return;let a=o.rootDirectoryOffset,l=o.rootDirectoryLength;for(let c=0;c<=3;c++){let h=yield this.cache.getDirectory(this.source,a,l,o,r);r?.throwIfAborted();let u=Dg(h,s);if(u){if(u.runLength>0){let f=yield this.source.getBytes(o.tileDataOffset+u.offset,u.length,r,o.etag);return{data:yield this.decompress(f.data,o.tileCompression),cacheControl:f.cacheControl,expires:f.expires}}a=o.leafDirectoryOffset+u.offset,l=u.length}else return}throw new Error("Maximum directory depth exceeded")})}getZxy(t,n,i,r){return He(this,null,function*(){try{return yield this.getZxyAttempt(t,n,i,r)}catch(s){if(s instanceof Gu)return this.cache.invalidate(this.source),yield this.getZxyAttempt(t,n,i,r);throw s}})}getMetadataAttempt(){return He(this,null,function*(){let t=yield this.cache.getHeader(this.source),n=yield this.source.getBytes(t.jsonMetadataOffset,t.jsonMetadataLength,void 0,t.etag),i=yield this.decompress(n.data,t.internalCompression),r=new TextDecoder("utf-8");return JSON.parse(r.decode(i))})}getMetadata(){return He(this,null,function*(){try{return yield this.getMetadataAttempt()}catch(t){if(t instanceof Gu)return this.cache.invalidate(this.source),yield this.getMetadataAttempt();throw t}})}getTileJson(t){return He(this,null,function*(){let n=yield this.getHeader(),i=yield this.getMetadata(),r=Lg(n.tileType);return{tilejson:"3.0.0",scheme:"xyz",tiles:[`${t}/{z}/{x}/{y}${r}`],vector_layers:i.vector_layers,attribution:i.attribution,description:i.description,name:i.name,version:i.version,bounds:[n.minLon,n.minLat,n.maxLon,n.maxLat],center:[n.centerLon,n.centerLat,n.centerZoom],minzoom:n.minZoom,maxzoom:n.maxZoom}})}};ge(Og,"PMTiles");var w0=Og;const Bg="Buildings: © OpenStreetMap contributors, Overture Maps Foundation (ODbL)",vt=e=>document.querySelector(e),ve=e=>e.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),za=new URLSearchParams(location.search),yr=e=>`${Math.floor(e/60)}:${(e%60).toFixed(1).padStart(4,"0")}`,Di=new vb({canvas:vt("#view"),antialias:!0,powerPreference:"high-performance"});Di.outputColorSpace=pr;Di.setClearColor(10466502);Di.setPixelRatio(Math.min(devicePixelRatio,Number(za.get("dpr"))||2));const jn=new Kn(62,1,1.5,16e4),Hg=()=>{Di.setSize(innerWidth,innerHeight,!1),jn.aspect=innerWidth/innerHeight,jn.updateProjectionMatrix()};addEventListener("resize",Hg);Hg();const Pt=new dR(Di),gn=new qw(document.body),Gs=new vu,Ie=new Pb(10);gn.pull=We.get("pull","1")==="1";let Ht=Eo(za.get("craft")??We.get("craft","stunt")),Me=(za.get("real")??We.get("real","0"))==="1";const Ue=new da(Ht.id),Is=new da("stunt",1,.55),kn=new Pa(Number(We.get("dye","0")));Is.visible=!1;Pt.scene.add(Ue,Is,kn.group);const kg=new iw,Gg=new vw,Vg=new Mw(vt("#guide"));Pt.scene.add(kg.group,Gg.group);let eo=null,fe="cover",bt=nm({lon:-122.4935,lat:37.8105,alt:130},ti(62)),Pi=0,dn={at:bt.at,q:bt.q,fov:62},Wg=0,Ql=0,Mr=0,_h=0,ar=We.get("scars","1")==="1";const ao=[],TR=new _r(.35,.35,9),AR=new fa({color:16771488}),ni=new Map;let tc=new Map;function yo(e,t){try{const n=Hw(e),i=ni.get(n.id);if(i)return i.mine||=t,i;const r={post:n,bytes:e,mine:t,ribbon:null,course:n.flight&&n.kind!=="note"?new _u(n.flight,n.kind,n.limits):null,mark:null,found:!1};return ni.set(n.id,r),r}catch(n){return console.warn("a post that will not open:",n.message),null}}async function RR(){try{const e=await fetch("ribbons/index.json");if(!e.ok)return;for(const t of await e.json()){const n=await fetch(`ribbons/${t}`);n.ok&&yo(new Uint8Array(await n.arrayBuffer()),!1)}}catch{}}const CR=e=>`${location.origin}${location.pathname}#r=${Gw(e.bytes)}`,qg=()=>Math.floor(Date.now()/864e5);let Xg=0;function ii(e,t=3){const n=vt("#say");n.innerHTML=e,n.classList.add("on"),Xg=Pi+t}let ue=null,Ma=null;function PR(e){ue={k:e,a:new hw(e.course,ze)},Is.become(e.post.plane),Ma=e.post.id,ii(`<b>${ve(e.post.name)}</b><small>by ${ve(e.post.by||"someone")}${qf(e)} · ${e.post.kind==="race"?`beat ${yr(e.course.par)}`:"stay on the line"}</small>${IR(e.course.limits)}`,4)}function IR(e){const t=e.over==="ground"?"above the ground":"above the sea",n=[e.rings.length?`${e.rings.length} rings`:"",e.ceiling!==null?`under ${Math.round(e.ceiling)} m${e.deck===null?` ${t}`:""}`:"",e.deck!==null?`over ${Math.round(e.deck)} m ${t}`:"",e.line!==null?`within ${Math.round(e.line)} m of the line`:""].filter(Boolean);return n.length?`<small>${n.join(" · ")}</small>`:""}function _a(){ue?.k.ribbon&&(ue.k.ribbon.mat.uniforms.uDone.value=-1),ue=null,Is.visible=!1,vt("#run").hidden=!0}function LR(){for(const e of ni.values())if(!(!e.course||ue)){if(Ma===e.post.id){Math.hypot(...an(e.post.at,bt.at))>300&&(Ma=null);continue}e.course.begins(bt.at,bt.q)&&PR(e)}for(const e of ni.values())e.post.kind==="note"&&!e.found&&Math.hypot(...an(e.post.at,bt.at))<70&&(e.found=!0,ii(`<q>${ve(e.post.message)}</q><small>${ve(e.post.by||"someone")}${e.post.name?`, ${ve(e.post.name)}`:""}</small>`,7))}function DR(){if(!ue)return;const{k:e,a:t}=ue,n=t.passed.length,i=t.step(bt.at,Pt.ground(bt.at.lon,bt.at.lat));if(t.passed.length>n){const r=t.passed.at(-1);Vg.ring(r),r||ii(`Missed a ring<small>${e.course.kind==="race"?`+${Hl.race} s`:`+${Hl.trace} m`}</small>`,1.6)}if(i){const r=t.done,s=e.course,o=tc.get(e.post.id),a=s.medal(r),l=`${r.off.toFixed(1)} m off the line${r.missed===void 0?"":` · ${s.rings.length-r.missed} of ${s.rings.length} rings`}`;(!o||s.better(r,o))&&(tc.set(e.post.id,r),Li.keepBest(e.post.id,r)),ii(`<b>${a==="done"?"Flown":a[0].toUpperCase()+a.slice(1)}</b> ${yr(r.seconds)} · ${l}${e.post.message?`<q>${ve(e.post.message)}</q>`:""}<small>${ve(e.post.by||"someone")} flew it in ${yr(s.par)}</small>`,9),e.found=!0,_a();return}t.lost&&(ii(`${t.why==="ceiling"?"Through the ceiling.":t.why==="deck"?"Below the hard deck.":"Off the ribbon."} Fly back to its start to try again.`),_a())}function Mo(e,t,n,i=!1){if(!Me)return nm(e,t,Math.max(Ht.arcade.slow,n??Ht.arcade.cruise));const r=Math.max(Ht.start*.75,Math.min(Ht.start*1.5,n??Ht.start));i&&(t=Fn(t,En([1,0,0],-om(Ht,e.alt,r).aoa)));const s=am(Ht,e,t,r);return gn.lever=s.real.power,s}function $g(){We.set("craft",Ht.id),We.set("real",Me?"1":"0"),We.set("side",_o?"1":"0"),gn.real=Me,Pt.craft=Ht,Ue.become(Ht.id),kn.half=ff(Ht.wing),Gs.suit(Ht.nose+Ht.tail,Me?Ht.start:Ht.arcade.cruise,Me?Ht.start*2:Ht.arcade.boost),document.body.classList.toggle("real",Me),document.body.classList.toggle("mirror",_o),vt("#pads [data-hold=brake]").hidden=Me&&!Ht.aero.brake,vt("#pads [data-hold=brake]").textContent=Me?"BRAKE":"SLOW"}let _o=We.get("side","0")==="1";function Cl(e){const t=!!bt.real,n=e.craft!==void 0||e.real!==void 0;if(Ht=Eo(e.craft??Ht.id),Me=e.real??Me,_o=e.lefty??_o,n){const i=Ca(bt);bt=Mo(bt.at,bt.q,i,t),ue&&_a()}$g(),Gs.reset()}function Na(e,t=bt.q,n){bt=Mo(e,t,n),Ie.clear(),kn.clear(),Gs.reset(),ao.splice(0).forEach(i=>Pt.scene.remove(i.mesh)),Ma=null,ae=null,_a()}function Yg(e=Me?6:3){const t=Math.max(0,Ie.n-1-Math.round(e*Ie.hz)),n=Ie.n?Ie.pose(t):{at:we(bt.at,0,200,0),q:bt.q},i=t>0?Math.hypot(...an(Ie.pose(t-1).at,n.at))*Ie.hz:void 0;Ie.cut(t+1),bt=Mo(n.at,n.q,Me?i:void 0,!0),kn.clear();for(let r=Math.max(0,Ie.n-600);r<Ie.n;r++)kn.push(Ie.pose(r),Ie.hz);Gs.reset(),Ue.visible=!0,fe="fly",ue&&(ii("Rewound. The course begins again at its start."),_a())}function jg(e){fe="down",Wg=1.5,Ue.visible=!1,Pt.dust.burst({at:bt.at,r:5+Ht.wing*.45,v:[bt.v[0]*.2,6,bt.v[2]*.2],kind:"chips"}),ii(e)}function UR(){const e=Ve(bt.q),t=Ca(bt)+420,n=new Re(TR,AR);n.quaternion.set(...bt.q),n.frustumCulled=!1,Pt.scene.add(n),ao.push({at:we(bt.at,e[0]*(Ht.nose+4),e[1]*(Ht.nose+4),e[2]*(Ht.nose+4)),v:[e[0]*t,e[1]*t,e[2]*t],left:2.6,mesh:n})}function zR(){for(let e=ao.length-1;e>=0;e--){const t=ao[e],n=5;t.left-=1/ze;let i=t.left<=0;for(let r=0;r<n&&!i;r++){if(t.at=we(t.at,t.v[0]/ze/n,t.v[1]/ze/n,t.v[2]/ze/n),ae&&pm(ae,t.at)){Pt.dust.burst({at:t.at,r:11,v:[0,2,0],kind:"chips"}),i=!0;break}const s=Pt.meets(t.at),o=Pt.ground(t.at.lon,t.at.lat);s?.kind==="building"?(Pt.hit(t.at,[t.v[0]*.3,t.v[1]*.3,t.v[2]*.3],7.5),i=!0):(s||t.at.alt<o)&&(Pt.dust.burst({at:t.at,r:4,v:[0,4,0],kind:"chips"}),i=!0)}i&&(Pt.scene.remove(t.mesh),ao.splice(e,1))}}let ae=null,Gf=0,S0=0;function Vf(e=1,t=0){const n=Ve(bt.q),i=Math.hypot(n[0],n[2])||1,r=we(bt.at,n[0]/i*1100,0,n[2]/i*1100),s=Math.max(0,Pt.ground(r.lon,r.lat)),o=700/Pt.eye.k,a=(r.lon+180)/360,l=je(r.lat),c=Pt.cities.blocks(a-o,l-o,a+o,l+o).map(u=>Math.max(...u.parts.map(f=>f.top))).sort((u,f)=>f-u),h=c[Math.min(5,c.length-1)]??s+30;e===1&&(Gf=Mr),ae=Qb({...r,alt:Math.max(s+260,h+170)},Math.max(s+60,h*.6+s*.4),Math.floor(bt.at.lon*1e5),e,t),ii(`<b>Wave ${e}</b><small>They are over the city. ${matchMedia("(pointer:coarse)").matches?"FIRE":"Space"} shoots.</small>`,4)}function NR(){if(!ae)return;if(ae.state!=="on"){Pi>S0&&(ae.state==="cleared"?Vf(ae.wave+1,ae.score):ae=null);return}tw(ae);for(let t=ae.bombs.length-1;t>=0;t--){const n=ae.bombs[t],i=Pt.meets(n.at),r=Pt.ground(n.at.lon,n.at.lat);if(i?.kind==="building")Pt.hit(n.at,[0,-30,0],13);else if(i||n.at.alt<r)Pt.dust.burst({at:n.at,r:9,v:[0,6,0],kind:"chips"});else if(n.age<1500)continue;ae.bombs.splice(t,1)}fe==="fly"&&pm(ae,bt.at,13.5+Ht.wing)&&(Pt.dust.burst({at:bt.at,r:12,v:[0,0,0],kind:"chips"}),jg("Into a saucer"));const e=ae.state;if(e!=="on"){S0=Pi+6;const t=Mr-Gf;ii(e==="cleared"?`<b>Wave ${ae.wave} is gone</b><small>${ae.score.toLocaleString()} points · ${t} building${t===1?"":"s"} lost</small>`:`<b>They have landed</b><small>${ae.score.toLocaleString()} points, wave ${ae.wave} · ${t} building${t===1?"":"s"} lost</small>`,6)}}let ec=null,Kg=null;const FR=e=>Me?Rb(bt,e,Pt,Ht):Tb(bt,e,Pt,Ht);function OR(){const e=ec?ec(bt):gn.read(1/ze);if(Kg=e,fe==="fly"){for(const t of FR(e))t.type==="crash"?jg(t.into==="ground"?"Into the ground":t.into==="building"?"Into a building":`Into ${ve(t.name??"a landmark")}`):t.type==="smash"&&(t.strike.id!=="piece"&&Ql++,Pt.hit(t.strike.at??bt.at,[...bt.v],Math.max(6.5,4+Ht.wing*.35)));bt.tick%(ze/Ie.hz)===0&&!bt.down&&(Ie.push(bt.at,bt.q),kn.push({at:bt.at,q:bt.q},Ie.hz),Ie.n>9e3&&Ie.drop(3e3)),_h-=1/ze,gn.fire&&_h<=0&&(UR(),_h=.16),bt.tick%6===0&&LR(),DR()}zR(),NR();for(const t of Pt.tick())t.type==="collapsed"&&Mr++}let pn=null;function Wf(e,t,n=t?.post.dye??0,i="fly"){const r=Eo(t?.post.plane??Ht.id);Ue.become(r.id),pn={f:e,t:0,cam:new Nb(e,(s,o)=>Math.max(0,Pt.ground(s,o)),Math.max(1,(r.nose+r.tail)/14)),k:t,back:i},fe="watch",gi(!1),vt("#stopwatch").hidden=!1,vt("#tools").hidden=vt("#dials").hidden=!0,t&&ii(`<b>${ve(t.post.name)}</b><small>by ${ve(t.post.by||"someone")}${qf(t)}</small>`,4)}function qf(e){return e.post.plane==="stunt"&&!e.post.real?"":`, in the ${Eo(e.post.plane).name}${e.post.real?", for real":""}`}function Zg(){const e=pn;if(pn=null,Ue.become(Ht.id),vt("#stopwatch").hidden=!0,vt("#tools").hidden=vt("#dials").hidden=!1,Is.visible=!1,Ue.visible=!0,fe="fly",Gs.reset(),e&&Math.hypot(...an(bt.at,ei(e.f,e.t).at))>8e3){const t=ei(e.f,0);Jg(t.at,t.q)}}vt("#stopwatch").onclick=Zg;function Jg(e,t){const n=Ve(t),i=Math.hypot(n[0],n[2])||1,r=420*Math.max(1,(Me?Ht.start:Ht.arcade.cruise)/95),s=we(e,-n[0]/i*r,12,-n[2]/i*r);Na({...s,alt:Math.max(s.alt,Pt.ground(s.lon,s.lat)+30)},ti(oc(t)))}function BR(e,t){const n=420*Math.max(1,(Me?Ht.start:Ht.arcade.cruise)/95),i=Ve(ti(t)),r=Ht.wing+6,s=Os(ti(t)),o=(l,c)=>{for(let h=0;h<=l+20;h+=12)for(const u of[-r,0,r]){const f=we(e,-i[0]*h+s[0]*u,h*c,-i[2]*h+s[2]*u);if(h>40&&Pt.ground(f.lon,f.lat)+Ht.belly+6>f.alt||Pt.meets(f))return!1}return!0};for(const l of[1,.75,.55,.4,.28])for(const c of[.03,.12,.25]){const h=n*l;if(o(h,c)){const u=we(e,-i[0]*h,h*c,-i[2]*h);bt=Mo(u,ti(t,-Math.atan(c)*57.3));return}}let a=e.alt;for(let l=-n;l<=n*1.5;l+=25)for(const c of[-r,0,r]){const h=we(e,i[0]*l+s[0]*c,0,i[2]*l+s[2]*c),u=Pt.ground(h.lon,h.lat);u>a&&(a=u)}bt=Mo({...we(e,-i[0]*n,0,-i[2]*n),alt:a+Ht.belly+60},ti(t))}const fi=vt("#sheet");function Fa(e){fi.innerHTML=e,vt("#panel").hidden=!1,fe==="fly"&&(fe="paused")}let Si=null,Ls=null;function gi(e=!0){vt("#panel").hidden=!0,Si&&(Pt.scene.remove(Si.group),Si.dispose(),Si=null),Ls=null,eo=null,kn.group.visible=!0,e&&fe==="paused"&&(fe="fly")}const HR=e=>`<div class="row">${Ol.map((t,n)=>`<button class="dye" data-dye="${n}" aria-label="${t.name}" aria-pressed="${n===e}" style="background:linear-gradient(90deg,${t.bands.map((i,r)=>`#${i.toString(16).padStart(6,"0")} ${r*100/7}% ${(r+1)*100/7}%`).join(",")})"></button>`).join("")}</div>`;function Qg(){if(Ie.seconds<3){ii("Fly a little first.");return}const e=Ie.flight(),t=e.n-1;let n=Math.max(0,t-60*e.hz),i=t,r=kn.dye;Fa(`<h2>Keep this ribbon</h2><div class="two"><div><label for="ra">From <span id="la"></span></label><input id="ra" type="range" min="0" max="${t}" value="${n}"></div><div><label for="rb">To <span id="lb"></span></label><input id="rb" type="range" min="0" max="${t}" value="${i}"></div>
  <div><label for="rn">Name</label><input id="rn" type="text" maxlength="${mi.name}" placeholder="Under the bridge and up"></div><div><label for="rw">Signed</label><input id="rw" type="text" maxlength="${mi.by}" value="${ve(We.get("by",""))}"></div></div><label for="rm">Whoever flies it to the end gets to read</label><textarea id="rm" maxlength="${mi.message}"></textarea>
  <div class="row"><button data-kind="race" aria-pressed="true">Race: beat my time</button><button data-kind="trace" aria-pressed="false">Trace: stay on my line</button></div>
  <details id="rules"><summary>Rings, ceiling, deck</summary><div class="two">
  <div><label for="gr">Rings <span id="lgr"></span></label><input id="gr" type="range" min="0" max="24" value="0"></div><div><label for="gs">Ring size <span id="lgs"></span></label><input id="gs" type="range" min="8" max="120" step="2" value="${Math.round(Math.max(18,Ht.wing*1.9)/2)*2}"></div>
  <div><label for="gc">Hard ceiling <span id="lgc"></span></label><input id="gc" type="range" min="0" max="40" value="40"></div><div><label for="gd">Hard deck <span id="lgd"></span></label><input id="gd" type="range" min="0" max="40" value="0"></div>
  <div><label for="gl">Off the line by at most <span id="lgl"></span></label><input id="gl" type="range" min="2" max="21" value="21"></div><div><label>Heights are above</label><div class="row" style="margin-top:0"><button data-over="sea" aria-pressed="true">the sea</button><button data-over="ground" aria-pressed="false">the ground</button></div></div></div>
  <p style="font-size:13px;margin:6px 0 0">They are set round the way you flew it, so nobody is asked for what has not been done.</p></details>${HR(r)}
  <div class="row end"><button class="main" id="keep">Keep it</button><button id="see">Watch it</button><button id="no">Keep flying</button></div>`);let s="race",o="sea",a=mm;const l=f=>Number(vt(f).value),c=()=>{const f=ol(e,n,i);let d=-1/0,g=1/0;for(let b=0;b<f.n;b+=2){const E=ei(f,b/f.hz).at,T=o==="ground"?Pt.ground(E.lon,E.lat):0;T>-1/0&&(d=Math.max(d,E.alt-T),g=Math.min(g,E.alt-T))}const x=b=>5+b*3+b*b*.4,m=l("#gc"),p=l("#gd"),M=l("#gl"),y=Ht.belly+2;a={rings:rw(new _u(f,s).along,l("#gr")),ring:l("#gs"),ceiling:m===40||d===-1/0?null:Math.ceil(d+x(m)),deck:p===0||g===1/0?null:Math.floor(Math.max(o==="ground"?y:-400,g-x(40-p))),over:o,line:M===21?null:M*5},eo=new _u(f,s,a);const v=(b,E)=>{vt(b).textContent=E},_=a.over==="ground"?"above ground":"above sea";v("#lgr",a.rings.length?String(a.rings.length):"none"),v("#lgs",`${a.ring} m`),v("#lgc",a.ceiling===null?"none":`${a.ceiling} m ${_}`),v("#lgd",a.deck===null?"none":`${a.deck} m ${_}`),v("#lgl",a.line===null?"not set":`${a.line} m`)},h=f=>{if(fi.classList.toggle("peek",f),f){const d=(n+(i-n)*.3)/e.hz,g=ei(e,d),x=new vu;x.suit(Ht.nose+Ht.tail,95,250),Ls=x.see(g.at,g.q,95,0),Ue.userData.at=g}};for(const f of["#gr","#gs","#gc","#gd","#gl"]){const d=vt(f);d.oninput=c,d.onpointerdown=()=>h(!0),d.onpointerup=d.onpointercancel=d.onblur=()=>h(!1),d.onkeydown=g=>{/^Arrow/.test(g.key)&&h(!0)},d.onkeyup=()=>h(!1)}for(const f of fi.querySelectorAll("[data-over]"))f.onclick=()=>{o=f.dataset.over,fi.querySelectorAll("[data-over]").forEach(d=>d.setAttribute("aria-pressed",String(d===f))),c()};const u=f=>{i-n<20&&(f===n?n=Math.max(0,i-20):i=Math.min(t,n+20)),vt("#say").classList.remove("on"),vt("#la").textContent=`${((t-n)/e.hz).toFixed(0)} s ago`,vt("#lb").textContent=i===t?"now":`${((t-i)/e.hz).toFixed(0)} s ago`,Si&&(Pt.scene.remove(Si.group),Si.dispose()),Si=Pa.of(ol(e,n,i),r,ff(Ht.wing)),Pt.scene.add(Si.group),kn.group.visible=!1;const d=ei(e,f/e.hz),g=new vu;g.suit(Ht.nose+Ht.tail,95,250),Ls=g.see(d.at,d.q,95,0),Ue.userData.at=d,c()};vt("#ra").oninput=f=>{n=Number(f.target.value),u(n)},vt("#rb").oninput=f=>{i=Number(f.target.value),u(i)};for(const f of fi.querySelectorAll("[data-kind]"))f.onclick=()=>{s=f.dataset.kind,fi.querySelectorAll("[data-kind]").forEach(d=>d.setAttribute("aria-pressed",String(d===f))),c()};for(const f of fi.querySelectorAll("[data-dye]"))f.onclick=()=>{r=Number(f.dataset.dye),We.set("dye",String(r)),kn.paint(r),fi.querySelectorAll("[data-dye]").forEach(d=>d.setAttribute("aria-pressed",String(d===f))),u(i)};vt("#no").onclick=()=>gi(),vt("#see").onclick=()=>Wf(ol(e,n,i),null,r),vt("#keep").onclick=()=>{const f=vt("#rw").value;We.set("by",f);const d=ol(e,n,i),g=yo(xf({kind:s,name:vt("#rn").value.trim()||"A ribbon",by:f,message:vt("#rm").value,dye:r,day:qg(),at:ei(d,0).at,flight:d,plane:Ht.id,real:Me,limits:a}),!0);Li.keepPost(g.post.id,g.bytes).catch(()=>ii("This browser would not store it. Copy its link to keep it.",5)),Ma=g.post.id,Xf(g,"Kept")},u(i)}function Xf(e,t){const n=CR(e);Fa(`<h2>${ve(t)}: ${ve(e.post.name||"a note")}</h2><p>The whole ${e.post.flight?"flight":"note"} is in its link (${(n.length/1e3).toFixed(1)} thousand letters). Whoever opens it can ${e.post.flight?"fly it":"find it"}; nothing is stored anywhere else.</p><div class="row"><button class="main" id="copy">Copy the link</button>${"share"in navigator?'<button id="send">Send it</button>':""}<button id="no">Keep flying</button></div>`),vt("#copy").onclick=async()=>{try{await navigator.clipboard.writeText(n),vt("#copy").textContent="Copied"}catch{vt("#copy").textContent="Could not copy"}};const i=fi.querySelector("#send");i&&(i.onclick=()=>void navigator.share({title:"Air Con See Yell",text:e.post.name,url:n}).catch(()=>{})),vt("#no").onclick=()=>gi()}function tx(){const e={...bt.at};Fa(`<h2>Yell here</h2><p>It hangs in the air at ${Math.round(e.alt)} m, for whoever flies within 70 m of it.</p><label for="ym">Message</label><textarea id="ym" maxlength="${mi.message}"></textarea><label for="yw">Signed</label><input id="yw" type="text" maxlength="${mi.by}" value="${ve(We.get("by",""))}"><div class="row"><button class="main" id="keep">Leave it here</button><button id="no">Keep flying</button></div>`),vt("#ym").focus(),vt("#no").onclick=()=>gi(),vt("#keep").onclick=()=>{const t=vt("#ym").value.trim(),n=vt("#yw").value;if(We.set("by",n),!t){vt("#ym").focus();return}const i=yo(xf({kind:"note",name:"",by:n,message:t,dye:kn.dye,day:qg(),at:e,flight:null,plane:Ht.id,real:Me}),!0);i.found=!0,Li.keepPost(i.post.id,i.bytes).catch(()=>{}),Xf(i,"Left here")}}function $f(){const e=[...ni.values()].map(n=>({k:n,d:Math.hypot(...an(bt.at,n.post.at))})).sort((n,i)=>n.d-i.d).slice(0,60);Fa(`<h2>Ribbons and yells</h2>${e.length?`<ul>${e.map(({k:n,d:i})=>{const r=tc.get(n.post.id);return`<li><b>${ve(n.post.name||(n.found?n.post.message:"A note, not found yet"))}</b><p>${ve(n.post.by||"someone")}${qf(n)} · ${i>2e3?`${Math.round(i/1e3).toLocaleString()} km`:`${Math.round(i)} m`} away${n.course?` · ${yr(n.course.par)} · ${n.post.kind}`:""}${r?` · your best ${yr(r.seconds)}, ${r.off.toFixed(1)} m off`:""}</p><button data-go="${n.post.id}">${n.course?"Fly it":"Go there"}</button>${n.course?`<button data-watch="${n.post.id}">Watch</button>`:""}<button data-share="${n.post.id}">Share</button>${n.mine?`<button data-drop="${n.post.id}">Delete</button>`:""}</li>`}).join("")}</ul>`:"<p>None yet. Fly something, then press CON to keep it.</p>"}<div class="row"><button id="no">Keep flying</button></div>`),vt("#no").onclick=()=>gi();const t=(n,i)=>fi.querySelectorAll(`[data-${n}]`).forEach(r=>{r.onclick=()=>i(ni.get(r.dataset[n]))});t("go",n=>{gi(),Yf(n)}),t("watch",n=>Wf(n.post.flight,n)),t("share",n=>Xf(n,"Share")),t("drop",n=>{ni.delete(n.post.id),ox(n),Li.dropPost(n.post.id),$f()})}function Yf(e){const t=e.post.flight?ei(e.post.flight,0):{at:e.post.at,q:bt.q};Jg(t.at,t.q),Oa({to:t.at,deg:oc(t.q)})}function ex(){Fa(`<h2>Air Con See Yell</h2>${Sc()}<div class="row"><button id="else">Fly somewhere else</button><button id="pull" aria-pressed="${gn.pull}">Pull back to climb</button><button id="raid">${ae?"Call off the invasion":"Invade this city"}</button><button id="scars" aria-pressed="${ar}">Broken stays broken</button></div><p>${Ql?`You have struck ${Ql} times and brought down ${Mr} building${Mr===1?"":"s"}. `:""}${Pt.scars.count?`${Pt.scars.count} building${Pt.scars.count===1?" is":"s are"} kept broken here.`:""}</p><div class="row"><button id="mend">Mend everything</button><button class="main" id="no">Keep flying</button></div><p style="font-size:12px">${ve(Ag)}. ${ve(Bg)}. ${ve(Tg)}. ${ve(Cm)}. Build ${ve("06481c7 · 2026-12-28 01:12Z")}</p>`),Ec(fi),vt("#no").onclick=()=>gi(),vt("#else").onclick=()=>{gi(!1),sx()},vt("#raid").onclick=()=>{gi(),ae?ae=null:Vf()},vt("#pull").onclick=e=>{gn.pull=!gn.pull,We.set("pull",gn.pull?"1":"0"),e.target.setAttribute("aria-pressed",String(gn.pull))},vt("#scars").onclick=e=>{ar=!ar,We.set("scars",ar?"1":"0"),e.target.setAttribute("aria-pressed",String(ar))},vt("#mend").onclick=()=>{Pt.mend(),Li.dropScars(),vt("#mend").textContent="Mended"}}function Sc(){const e=(t,n,i,r,s="")=>`<button data-${t}="${n}" aria-pressed="${i}">${r}${s?`<small>${s}</small>`:""}</button>`;return`<div class="choices"><div class="planes" role="group" aria-label="Aeroplane">${lf.map(t=>e("craft",t.id,t===Ht,t.name,t.what)).join("")}</div>
  <div class="halves"><div role="group" aria-label="How it flies">${e("real","0",!Me,"Arcade")}${e("real","1",Me,"Real")}</div><div role="group" aria-label="Which side the stick is on">${e("side","0",!_o,"Left stick")}${e("side","1",_o,"Right stick")}</div></div>
  <p class="how">${Me?"The air decides. Pull too hard or go too slow and the wing lets go; a building ends the flight. Rudder and throttle are yours.":"It goes where you point it, levels itself, and comes out the far side of a building."}</p></div>`}function Ec(e){const t=e.querySelector(".choices"),n=(i,r)=>t.querySelectorAll(`[data-${i}]`).forEach(s=>{s.onclick=()=>{r(s.dataset[i]);const o=document.createElement("div");o.innerHTML=Sc(),t.replaceWith(o.firstElementChild),Ec(e),nx(),e.querySelector(`[data-${i}="${s.dataset[i]}"]`)?.focus({preventScroll:!0})}});n("craft",i=>Cl({craft:i})),n("real",i=>Cl({real:i==="1"})),n("side",i=>Cl({lefty:i==="1"}))}function nx(){vt(".keys").textContent=Me?"Arrows or WASD stick · Z C rudder · Shift X throttle · B air brake · Space fire · K keep ribbon · Y leave a note":"Arrows or WASD steer · Q E roll · Shift boost · X slow · Space fire · K keep ribbon · Y leave a note"}const ix={con:Qg,see:$f,yell:tx,menu:ex};for(const e of document.querySelectorAll("#tools [data-do]"))e.onclick=()=>{fe==="fly"&&ix[e.dataset.do]()};gn.onKey=e=>{if(e==="Escape"){pn?Zg():vt("#panel").hidden?fe==="fly"&&ex():gi();return}fe==="fly"&&(e==="KeyK"?Qg():e==="KeyO"?$f():e==="KeyY"?tx():e==="KeyR"&&Yg())};function sx(){fe="cover",vt("#setup").innerHTML=Sc(),Ec(vt("#setup")),vt("#cover").hidden=!1,vt("#hud").hidden=!0,vt("#marks").hidden=!0,vt("#wait").textContent=""}let Ei=null;function rx(){vt("#places").innerHTML=(Ei?`<button class="go" data-link="1">${ve(Ei.post.name||"A note")}<small>${Ei.post.kind==="note"?"left":"flown"} by ${ve(Ei.post.by||"someone")}, sent to you</small></button>`:"")+lp.map((e,t)=>`<button data-i="${t}">${e.name}<small>${e.what}</small></button>`).join("");for(const e of document.querySelectorAll("#places button"))e.onclick=()=>{if(e.dataset.link)Yf(Ei);else{const t=lp[Number(e.dataset.i)].at;Na({lon:t[0],lat:t[1],alt:t[2]+Ht.room},ti(t[3])),Oa()}}}function Tc(e){if(Math.abs(e.lat)>Qw){vt("#wait").textContent="The map ends short of the poles. Try somewhere below 84 degrees.";return}i2(e),jf(vf());const t=Math.max(900,Math.min(5e3,e.wide*.7))*Math.max(1,(Me?Ht.start:Ht.arcade.cruise)/95),n={lon:e.lon,lat:e.lat,alt:400};Na(we(n,0,0,t),ti(0)),Oa({to:n,up:220+Ht.room*.6})}function jf(e){vt("#found").innerHTML=e.map((t,n)=>{const[i,...r]=t.label.split(", ");return`<button type="button" data-f="${n}"><b>${ve(/^-?\d/.test(t.label)&&r.length===1?t.label:i)}</b>${r.length>1?` ${ve(r.slice(-3).join(", "))}`:""}</button>`}).join(""),vt("#found").querySelectorAll("[data-f]").forEach(t=>{t.onclick=()=>Tc(e[Number(t.dataset.f)])})}vt("#seek").onsubmit=async e=>{e.preventDefault();const t=vt("#where").value.trim(),n=vt("#seek button");if(!(!t||n.disabled)){n.disabled=!0,vt("#wait").textContent="Looking for it";try{const i=await n2(t);vt("#wait").textContent=i.length?i.length>1?"Which one?":"":`Nothing on the map is called ${t}. Try adding a city or a country.`,i.length===1?Tc(i[0]):i.length&&(jf(i),vt("#found button").focus({preventScroll:!0}))}catch(i){vt("#wait").textContent=`The place search did not answer (${i.message}). Coordinates like 36.1, -112.1 work without it.`}finally{n.disabled=!1}}};async function Oa(e=null){sx(),vt("#cover").classList.add("fly");const t=performance.now(),n=()=>Pt.ground_.ready(bt.at.lon,bt.at.lat,13),i=()=>n()&&Pt.cities.ready(bt.at)&&Pt.cities.wanting<6&&Pt.ground_.wanting<12&&Pt.marks.waiting===0;for(;!i();){const r=(performance.now()-t)/1e3;if(vt("#wait").textContent=`${n()?"Ground is here. Buildings coming":"Fetching the ground"} · ${r.toFixed(0)} s`,r>20&&n()||r>60)break;await new Promise(s=>setTimeout(s,120))}if(e&&"deg"in e)BR(e.to,e.deg);else if(e){const r=s=>Math.max(0,Pt.ground(s.lon,s.lat));bt.at.alt=Math.max(r(bt.at),r(e.to))+e.up}for(;Pt.ground(bt.at.lon,bt.at.lat)+25+Ht.belly>bt.at.alt||Pt.touches(bt.at,Os(bt.q),Ve(bt.q));)bt.at.alt+=25;vt("#cover").hidden=!0,vt("#hud").hidden=!1,vt("#marks").hidden=!1,Gs.reset(),fe="fly",ec=null}const Vu=new Le,yi=new _e;function kR(){for(const e of ni.values()){const t=an(dn.at,e.post.at),n=Math.hypot(...t),i=n<3e4&&fe!=="cover";if(e.post.flight&&(n<6e4&&!e.ribbon?(e.ribbon=Pa.of(e.post.flight,e.post.dye,ff(Eo(e.post.plane).wing)),Pt.scene.add(e.ribbon.group)):n>9e4&&e.ribbon&&ox(e)),yi.set(t[0],t[1]-(t[0]**2+t[2]**2)/12756274+9,t[2],1).applyMatrix4(Vu),!(i&&yi.w>0&&Math.abs(yi.x)<yi.w&&Math.abs(yi.y)<yi.w&&ue?.k!==e)){e.mark&&(e.mark.hidden=!0);continue}e.mark||(e.mark=document.createElement("div"),e.mark.className="mark",e.mark.style.setProperty("--c",`#${Ol[e.post.dye]?.bands[2]?.toString(16).padStart(6,"0")??"fff"}`),vt("#marks").append(e.mark)),e.mark.hidden=!1;const s=`<b>${ve(e.post.kind==="note"?e.found?e.post.message.slice(0,40):"A yell":e.post.name)}</b>${n>1e3?`${(n/1e3).toFixed(1)} km`:`${Math.round(n/10)*10} m`}`;e.mark.dataset.t!==s&&(e.mark.dataset.t=s,e.mark.innerHTML=s),e.mark.style.transform=`translate(${(yi.x/yi.w+1)/2*innerWidth}px,${(1-yi.y/yi.w)/2*innerHeight}px)`,e.mark.style.opacity=String(Math.max(.35,1-n/4e4))}}function ox(e){e.ribbon&&(Pt.scene.remove(e.ribbon.group),e.ribbon.dispose(),e.ribbon=null),ni.has(e.post.id)||(e.mark?.remove(),e.mark=null)}let Wu=0,qo=0,qu=60,ax=!1,lx=!1,yl=0;const Ml=(e,t,n)=>{const i=Pt.eye.see(t);e.position.set(...i),e.quaternion.set(...n)};function cx(e){if(requestAnimationFrame(cx),ax)return;const t=Math.min(.25,Math.max(.001,(e-Wu)/1e3));Wu=e,hx(t)}let bh={at:bt.at,q:bt.q};function hx(e){if(Pi+=e,qu+=(1/e-qu)*.05,fe==="fly"||fe==="down"||fe==="watch")for(qo=Math.min(qo+e*ze,8);qo>=1;)bh={at:{...bt.at},q:[...bt.q]},OR(),qo--;fe==="down"&&(Wg-=e)<=0&&Yg();const t=Math.min(1,qo),n=an(bh.at,bt.at),i=Math.hypot(...n)<30?we(bh.at,n[0]*t,n[1]*t,n[2]*t):bt.at,r=bt.q;if(fe==="watch"&&pn){pn.t+=e;const s=ei(pn.f,pn.t);dn=pn.cam.see(Math.min(pn.t,Nl(pn.f)),e),pn.t>Nl(pn.f)+1.5&&(pn.t=0),wh(e,s.at),Ml(Ue,s.at,s.q),Ue.visible=!0,Is.visible=!1}else if(fe==="cover"){yl+=e*.05;const s=700;dn={at:{...we(bt.at,Math.sin(yl)*s,0,Math.cos(yl)*s),alt:Math.max(bt.at.alt+160,Pt.ground(bt.at.lon,bt.at.lat)+260)},q:ti(-yl*180/Math.PI,-14),fov:60},wh(e,bt.at),Ue.visible=!1}else{Ls?dn=Ls:fe!=="down"&&(dn=Gs.see(i,r,Ca(bt),e)),Ue.engine(Me&&Ht.aero.wet>Ht.aero.dry?Math.max(0,(bt.real?.power??0)-lr)/(1-lr):!Me&&Kg?.boost?1:0,e,Pi);const s=Pt.ground(dn.at.lon,dn.at.lat);dn.at.alt<s+2&&(dn={...dn,at:{...dn.at,alt:s+2}});const o=bt.v;wh(e,we(bt.at,o[0]*14,0,o[2]*14));const a=Ls?Ue.userData.at:{at:i,q:r};if(Ml(Ue,a.at,a.q),Ue.visible=fe!=="down",ue){const l=ei(ue.k.post.flight,ue.a.ticks/ze);if(Ml(Is,l.at,l.q),Is.visible=ue.a.ticks/ze<ue.k.course.par,ue.k.ribbon){const c=ue.k.course;let h=0;for(;h<c.along.length-1&&c.along[h]<ue.a.along;)h++;ue.k.ribbon.mat.uniforms.uDone.value=h/ue.k.post.flight.hz,ue.k.ribbon.mat.uniforms.uGlow.value=.8}}}for(const s of ao)Ml(s.mesh,s.at,[s.mesh.quaternion.x,s.mesh.quaternion.y,s.mesh.quaternion.z,s.mesh.quaternion.w]);kR(),lx||Di.render(Pt.scene,jn),GR(e)}function wh(e,t){jn.quaternion.set(...dn.q),Math.abs(jn.fov-dn.fov)>.01&&(jn.fov=dn.fov*(jn.aspect<.8?1.12:1),jn.updateProjectionMatrix()),jn.updateMatrixWorld(),Pt.draw(dn.at,Pi,e,t),Vu.multiplyMatrices(jn.projectionMatrix,jn.matrixWorldInverse);const n=2*Math.tan(jn.fov*Math.PI/360)/Di.domElement.height,i=!ue&&!eo&&fe==="fly"?[...ni.values()].find(o=>o.post.limits&&Math.hypot(...an(bt.at,o.post.at))<2500):null,r=eo??ue?.k.course??i?.course??null,s=eo&&Ls?Ue.userData.at.at:bt.at;Gg.update(Pt.eye,fe==="watch"?pn?.k?.course??null:r,eo?null:ue?.a??null,s,(o,a)=>Pt.ground(o,a),Pi,e,n),Vg.update(fe==="fly"?ue:null,bt,Pt.ground(bt.at.lon,bt.at.lat),Vu,Pt.eye,Pi,e),kg.update(ae,Pt.eye,Pi),kn.update(Pt.eye,n),Si?.update(Pt.eye,n);for(const o of ni.values())o.ribbon?.update(Pt.eye,n)}let E0=0;function GR(e){if(Pi>Xg&&vt("#say").classList.remove("on"),(E0-=e)>0)return;E0=.1,vt("#speed").textContent=String(Math.round(Ca(bt)*3.6)),vt("#height").textContent=Math.round(bt.at.alt).toLocaleString(),vt("#course").textContent=String(Math.round(oc(bt.q))%360).padStart(3,"0"),gn.show();const t=bt.real;if(t&&(vt("#power").textContent=String(Math.round(gn.lever*100)),vt("#gee").textContent=t.g.toFixed(1),vt("#aoa").textContent=String(Math.round(t.aoa*180/Math.PI)),vt("#lever").classList.toggle("burn",Ht.aero.wet>Ht.aero.dry&&gn.lever>lr)),vt("#stall").hidden=!(t&&fe==="fly"&&(t.stalled>.35||t.aoa>Ht.aero.stall*.88)),vt("#run").hidden=!ue&&!ae,ae&&!ue&&(vt("#runname").textContent=`Wave ${ae.wave} · ${ae.score.toLocaleString()}`,vt("#bar i").style.width=`${Bl(ae)/ae.saucers.length*100}%`,vt("#run").classList.remove("off"),vt("#runline").textContent=`${Bl(ae)} saucers · ${Mr-Gf} buildings lost`),ue){const{a:n,k:i}=ue;vt("#runname").textContent=i.post.name,vt("#bar i").style.width=`${n.share*100}%`,vt("#run").classList.toggle("off",!n.on),vt("#runline").textContent=n.on?`${yr(n.ticks/ze)} of ${yr(i.course.par)} · ${n.off.toFixed(0)} m off`:`Off the ribbon by ${n.off.toFixed(0)} m`}}Pt.recall=async e=>{if(!ar)return;const t=await Li.scars(e).catch(()=>null);t&&Pt.scars.merge(e,t)};async function Kf(){if(ar){Pt.settle();for(const e of[...Pt.changed]){Pt.changed.delete(e);const t=Pt.scars.tiles.get(e);t&&await Li.keepScars(e,t).catch(()=>{})}}}setInterval(()=>void Kf(),8e3);document.addEventListener("visibilitychange",()=>{document.hidden&&Kf()});vt("#credit").textContent=`${Ag} · ${Bg} · ${Tg} · ${Cm}`;async function VR(){const e=/[#&]r=([\w-]+)/.exec(location.hash);if(e)try{Ei=yo(Vw(e[1]),!1),Ei||(vt("#wait").textContent="That link does not hold a ribbon this game can read.")}catch{vt("#wait").textContent="That link is damaged."}Ei&&Li.keepPost(Ei.post.id,Ei.bytes).catch(()=>{}),await Promise.all([RR(),Li.posts().then(n=>n.forEach(i=>yo(i,!0))).catch(()=>{}),Li.best().then(n=>{tc=n}).catch(()=>{})]),rx();const t=za.get("at")?.split(",").map(Number);t&&t.length>=2&&t.every(Number.isFinite)&&(t.length===2?Tc({label:`${t[0]}, ${t[1]}`,lat:t[0],lon:t[1],wide:0}):(Na({lat:t[0],lon:t[1],alt:t[2]??300},ti(t[3]??0)),Oa()))}$g();bt=Mo(bt.at,bt.q);vt("#setup").innerHTML=Sc();Ec(vt("#setup"));nx();jf(vf());rx();VR();requestAnimationFrame(e=>{Wu=e,cx(e)});za.get("test")&&Object.assign(window,{__acsy:{get plane(){return bt},get mode(){return fe},get fps(){return qu},earth:Pt,known:ni,renderer:Di,hands:gn,rec:Ie,trail:kn,place:(e,t,n,i,r=0)=>(Na({lat:e,lon:t,alt:n},ti(i,r)),Oa()),pause:e=>{ax=e},blind:e=>{lx=e},advance:hx,setMode:e=>{fe=e},setAuto:e=>{ec=e},change:Cl,get craft(){return Ht},get real(){return Me},jet:Ue,chase:Gs,goTo:Tc,acts:ix,closePanel:gi,watch:Wf,toPost:Yf,setView:e=>{Ls=e,e&&(Ue.userData.at={at:bt.at,q:bt.q})},heading:ti,kAt:br,offset:an,moved:we,noseOf:Ve,compass:oc,pack:xf,known_:yo,run:()=>ue,raid:()=>ae,invade:Vf,placeOf:pa,saveScars:Kf,stats:()=>({broken:Ql,felled:Mr,...Pt.wreck.counts,ms:Pt.ms,buildings:Pt.cities.buildings,cityMB:Pt.cities.bytes/1e6,triangles:Di.info.render.triangles,calls:Di.info.render.calls,ground:Pt.ground_.drawn,marks:Pt.marks.count})}});
