(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fh="180",Kp=0,Hu=1,jp=2,Vd=1,Zp=2,Gi=3,Ci=0,Dn=1,Oe=2,_s=0,Lr=1,yc=2,Gu=3,Vu=4,Jp=5,ks=100,Qp=101,tm=102,em=103,nm=104,im=200,sm=201,rm=202,am=203,bc=204,wc=205,om=206,lm=207,cm=208,hm=209,um=210,fm=211,dm=212,pm=213,mm=214,Sc=0,Ec=1,Tc=2,$s=3,Ac=4,Rc=5,Cc=6,Pc=7,Wd=0,gm=1,vm=2,Ms=0,xm=1,_m=2,Mm=3,ym=4,bm=5,wm=6,Sm=7,$d=300,Ur=301,kr=302,Lc=303,Dc=304,el=306,Ic=1e3,ms=1001,Uc=1002,Vn=1003,Em=1004,Ya=1005,ui=1006,_l=1007,$i=1008,Ji=1009,qd=1010,Xd=1011,ba=1012,Oh=1013,qs=1014,yi=1015,Ua=1016,zh=1017,Bh=1018,wa=1020,Yd=35902,Kd=35899,jd=1021,Zd=1022,ei=1023,Sa=1026,Ea=1027,Jd=1028,Hh=1029,Qd=1030,Gh=1031,Vh=1033,Eo=33776,To=33777,Ao=33778,Ro=33779,kc=35840,Nc=35841,Fc=35842,Oc=35843,zc=36196,Bc=37492,Hc=37496,Gc=37808,Vc=37809,Wc=37810,$c=37811,qc=37812,Xc=37813,Yc=37814,Kc=37815,jc=37816,Zc=37817,Jc=37818,Qc=37819,th=37820,eh=37821,nh=36492,ih=36494,sh=36495,rh=36283,ah=36284,oh=36285,lh=36286,Tm=3200,Am=3201,Rm=0,Cm=1,ps="",An="srgb",Xs="srgb-linear",ko="linear",me="srgb",nr=7680,Wu=519,Pm=512,Lm=513,Dm=514,t0=515,Im=516,Um=517,km=518,Nm=519,$u=35044,Nr=35048,Xe="300 es",bi=2e3,No=2001;class Xr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ml=Math.PI/180,ch=180/Math.PI;function ka(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function Fm(i,t){return(i%t+t)%t}function yl(i,t,e){return(1-e)*i+e*t}function Qr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class qt{constructor(t=0,e=0){qt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==f||l!==p||h!==g){let m=1-o;const d=c*f+l*p+h*g+u*v,y=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const w=Math.sqrt(x),S=Math.atan2(w,d*y);m=Math.sin(m*S)/w,o=Math.sin(o*S)/w}const _=o*y;if(c=c*m+f*_,l=l*m+p*_,h=h*m+g*_,u=u*m+v*_,m===1-o){const w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*p-l*f,t[e+1]=c*g+h*f+l*u-o*p,t[e+2]=l*g+h*p+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(t=0,e=0,n=0){V.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bl.copy(this).projectOnVector(t),this.sub(bl)}reflect(t){return this.sub(bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const bl=new V,qu=new Yr;class Xt{constructor(t,e,n,s,r,a,o,c,l){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],d=s[6],y=s[1],x=s[4],_=s[7],w=s[2],S=s[5],T=s[8];return r[0]=a*v+o*y+c*w,r[3]=a*m+o*x+c*S,r[6]=a*d+o*_+c*T,r[1]=l*v+h*y+u*w,r[4]=l*m+h*x+u*S,r[7]=l*d+h*_+u*T,r[2]=f*v+p*y+g*w,r[5]=f*m+p*x+g*S,r[8]=f*d+p*_+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,p=l*r-a*c,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(wl.makeScale(t,e)),this}rotate(t){return this.premultiply(wl.makeRotation(-t)),this}translate(t,e){return this.premultiply(wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const wl=new Xt;function e0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Om(){const i=Fo("canvas");return i.style.display="block",i}const Xu={};function Ta(i){i in Xu||(Xu[i]=!0,console.warn(i))}function zm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Yu=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bm(){const i={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ta("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ta("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xs]:{primaries:t,whitePoint:n,transfer:ko,toXYZ:Yu,fromXYZ:Ku,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Yu,fromXYZ:Ku,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),i}const oe=Bm();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ir;class Hm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ir===void 0&&(ir=Fo("canvas")),ir.width=t.width,ir.height=t.height;const s=ir.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ir}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ki(e[n]/255)*255):e[n]=Ki(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gm=0;class Wh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=ka(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sl(s[a].image)):r.push(Sl(s[a]))}else r=Sl(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vm=0;const El=new V;class gn extends Xr{constructor(t=gn.DEFAULT_IMAGE,e=gn.DEFAULT_MAPPING,n=ms,s=ms,r=ui,a=$i,o=ei,c=Ji,l=gn.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=ka(),this.name="",this.source=new Wh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(El).x}get height(){return this.source.getSize(El).y}get depth(){return this.source.getSize(El).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$d)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ic:t.x=t.x-Math.floor(t.x);break;case ms:t.x=t.x<0?0:1;break;case Uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ic:t.y=t.y-Math.floor(t.y);break;case ms:t.y=t.y<0?0:1;break;case Uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=$d;gn.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,n=0,s=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(p+1)/2,w=(d+1)/2,S=(h+f)/4,T=(u+v)/4,A=(g+m)/4;return x>_&&x>w?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=T/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=A/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=T/r,s=A/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wm extends Xr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new gn(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Wh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ys extends Wm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class n0 extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $m extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Na{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(t.matrixWorld),this.union(Ka)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ta),ja.subVectors(this.max,ta),sr.subVectors(t.a,ta),rr.subVectors(t.b,ta),ar.subVectors(t.c,ta),is.subVectors(rr,sr),ss.subVectors(ar,rr),As.subVectors(sr,ar);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-As.z,As.y,is.z,0,-is.x,ss.z,0,-ss.x,As.z,0,-As.x,-is.y,is.x,0,-ss.y,ss.x,0,-As.y,As.x,0];return!Tl(e,sr,rr,ar,ja)||(e=[1,0,0,0,1,0,0,0,1],!Tl(e,sr,rr,ar,ja))?!1:(Za.crossVectors(is,ss),e=[Za.x,Za.y,Za.z],Tl(e,sr,rr,ar,ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ii=[new V,new V,new V,new V,new V,new V,new V,new V],ri=new V,Ka=new Na,sr=new V,rr=new V,ar=new V,is=new V,ss=new V,As=new V,ta=new V,ja=new V,Za=new V,Rs=new V;function Tl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Rs.fromArray(i,r);const o=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),c=t.dot(Rs),l=e.dot(Rs),h=n.dot(Rs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const qm=new Na,ea=new V,Al=new V;class Js{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):qm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ea.subVectors(t,this.center);const e=ea.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ea,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Al.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ea.copy(t.center).add(Al)),this.expandByPoint(ea.copy(t.center).sub(Al))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Ui=new V,Rl=new V,Ja=new V,rs=new V,Cl=new V,Qa=new V,Pl=new V;class Xm{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rl.copy(t).add(e).multiplyScalar(.5),Ja.copy(e).sub(t).normalize(),rs.copy(this.origin).sub(Rl);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ja),o=rs.dot(this.direction),c=-rs.dot(Ja),l=rs.lengthSq(),h=Math.abs(1-a*a);let u,f,p,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rl).addScaledVector(Ja,f),p}intersectSphere(t,e){Ui.subVectors(t.center,this.origin);const n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,s,r){Cl.subVectors(e,t),Qa.subVectors(n,t),Pl.crossVectors(Cl,Qa);let a=this.direction.dot(Pl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;rs.subVectors(this.origin,t);const c=o*this.direction.dot(Qa.crossVectors(rs,Qa));if(c<0)return null;const l=o*this.direction.dot(Cl.cross(rs));if(l<0||c+l>a)return null;const h=-o*rs.dot(Pl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class He{constructor(t,e,n,s,r,a,o,c,l,h,u,f,p,g,v,m){He.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,p,g,v,m)}set(t,e,n,s,r,a,o,c,l,h,u,f,p,g,v,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new He().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),a=1/or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,p=a*u,g=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,p=c*u,g=l*h,v=l*u;e[0]=f+v*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,p=c*u,g=l*h,v=l*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,p=a*u,g=o*h,v=o*u;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,p=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*c,p=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ym,t,Km)}lookAt(t,e,n){const s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),as.crossVectors(n,Nn),as.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),as.crossVectors(n,Nn)),as.normalize(),to.crossVectors(Nn,as),s[0]=as.x,s[4]=to.x,s[8]=Nn.x,s[1]=as.y,s[5]=to.y,s[9]=Nn.y,s[2]=as.z,s[6]=to.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],y=n[3],x=n[7],_=n[11],w=n[15],S=s[0],T=s[4],A=s[8],b=s[12],M=s[1],C=s[5],P=s[9],I=s[13],F=s[2],B=s[6],N=s[10],z=s[14],k=s[3],W=s[7],q=s[11],J=s[15];return r[0]=a*S+o*M+c*F+l*k,r[4]=a*T+o*C+c*B+l*W,r[8]=a*A+o*P+c*N+l*q,r[12]=a*b+o*I+c*z+l*J,r[1]=h*S+u*M+f*F+p*k,r[5]=h*T+u*C+f*B+p*W,r[9]=h*A+u*P+f*N+p*q,r[13]=h*b+u*I+f*z+p*J,r[2]=g*S+v*M+m*F+d*k,r[6]=g*T+v*C+m*B+d*W,r[10]=g*A+v*P+m*N+d*q,r[14]=g*b+v*I+m*z+d*J,r[3]=y*S+x*M+_*F+w*k,r[7]=y*T+x*C+_*B+w*W,r[11]=y*A+x*P+_*N+w*q,r[15]=y*b+x*I+_*z+w*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*p-n*c*p)+v*(+e*c*p-e*l*f+r*a*f-s*a*p+s*l*h-r*c*h)+m*(+e*l*u-e*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+d*(-s*o*h-e*c*u+e*o*f+s*a*u-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],v=t[13],m=t[14],d=t[15],y=u*m*l-v*f*l+v*c*p-o*m*p-u*c*d+o*f*d,x=g*f*l-h*m*l-g*c*p+a*m*p+h*c*d-a*f*d,_=h*v*l-g*u*l+g*o*p-a*v*p-h*o*d+a*u*d,w=g*u*c-h*v*c-g*o*f+a*v*f+h*o*m-a*u*m,S=e*y+n*x+s*_+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return t[0]=y*T,t[1]=(v*f*r-u*m*r-v*s*p+n*m*p+u*s*d-n*f*d)*T,t[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*d+n*c*d)*T,t[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*p-n*c*p)*T,t[4]=x*T,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*T,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*d-e*c*d)*T,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*p+e*c*p)*T,t[8]=_*T,t[9]=(g*u*r-h*v*r-g*n*p+e*v*p+h*n*d-e*u*d)*T,t[10]=(a*v*r-g*o*r+g*n*l-e*v*l-a*n*d+e*o*d)*T,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*p-e*o*p)*T,t[12]=w*T,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*T,t[14]=(g*o*s-a*v*s-g*n*c+e*v*c+a*n*m-e*o*m)*T,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*f+e*o*f)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,p=r*h,g=r*u,v=a*h,m=a*u,d=o*u,y=c*l,x=c*h,_=c*u,w=n.x,S=n.y,T=n.z;return s[0]=(1-(v+d))*w,s[1]=(p+_)*w,s[2]=(g-x)*w,s[3]=0,s[4]=(p-_)*S,s[5]=(1-(f+d))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+x)*T,s[9]=(m-y)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=or.set(s[0],s[1],s[2]).length();const a=or.set(s[4],s[5],s[6]).length(),o=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ai.copy(this);const l=1/r,h=1/a,u=1/o;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,e.setFromRotationMatrix(ai),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=bi,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s);let g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===bi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===No)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=bi,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s);let g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===bi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===No)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const or=new V,ai=new He,Ym=new V(0,0,0),Km=new V(1,1,1),as=new V,to=new V,Nn=new V,ju=new He,Zu=new Yr;class Qi{constructor(t=0,e=0,n=0,s=Qi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ju,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qi.DEFAULT_ORDER="XYZ";class i0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let jm=0;const Ju=new V,lr=new Yr,ki=new He,eo=new V,na=new V,Zm=new V,Jm=new Yr,Qu=new V(1,0,0),tf=new V(0,1,0),ef=new V(0,0,1),nf={type:"added"},Qm={type:"removed"},cr={type:"childadded",child:null},Ll={type:"childremoved",child:null};class Wn extends Xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=ka(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wn.DEFAULT_UP.clone();const t=new V,e=new Qi,n=new Yr,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new Xt}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=Wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new i0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(Qu,t)}rotateY(t){return this.rotateOnAxis(tf,t)}rotateZ(t){return this.rotateOnAxis(ef,t)}translateOnAxis(t,e){return Ju.copy(t).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qu,t)}translateY(t){return this.translateOnAxis(tf,t)}translateZ(t){return this.translateOnAxis(ef,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?eo.copy(t):eo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(na,eo,this.up):ki.lookAt(eo,na,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(ki),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nf),cr.child=t,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qm),Ll.child=t,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nf),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,t,Zm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,Jm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Wn.DEFAULT_UP=new V(0,1,0);Wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const oi=new V,Ni=new V,Dl=new V,Fi=new V,hr=new V,ur=new V,sf=new V,Il=new V,Ul=new V,kl=new V,Nl=new le,Fl=new le,Ol=new le;class hi{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),oi.subVectors(t,e),s.cross(oi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){oi.subVectors(s,e),Ni.subVectors(n,e),Dl.subVectors(t,e);const a=oi.dot(oi),o=oi.dot(Ni),c=oi.dot(Dl),l=Ni.dot(Ni),h=Ni.dot(Dl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(a,Fi.y),c.addScaledVector(o,Fi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Nl.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Nl.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,n),Ol.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Nl,r.x),a.addScaledVector(Fl,r.y),a.addScaledVector(Ol,r.z),a}static isFrontFacing(t,e,n,s){return oi.subVectors(n,e),Ni.subVectors(t,e),oi.cross(Ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),oi.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return hi.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return hi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;hr.subVectors(s,n),ur.subVectors(r,n),Il.subVectors(t,n);const c=hr.dot(Il),l=ur.dot(Il);if(c<=0&&l<=0)return e.copy(n);Ul.subVectors(t,s);const h=hr.dot(Ul),u=ur.dot(Ul);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(hr,a);kl.subVectors(t,r);const p=hr.dot(kl),g=ur.dot(kl);if(g>=0&&p<=g)return e.copy(r);const v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(ur,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return sf.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(sf,o);const d=1/(m+v+f);return a=v*d,o=f*d,e.copy(n).addScaledVector(hr,a).addScaledVector(ur,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const s0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},no={h:0,s:0,l:0};function zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ue{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Fm(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=zl(a,r,t+1/3),this.g=zl(a,r,t),this.b=zl(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=An){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){const n=s0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return oe.workingToColorSpace(hn.copy(this),t),Math.round(Jt(hn.r*255,0,255))*65536+Math.round(Jt(hn.g*255,0,255))*256+Math.round(Jt(hn.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(hn.copy(this),e);const n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=An){oe.workingToColorSpace(hn.copy(this),t);const e=hn.r,n=hn.g,s=hn.b;return t!==An?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(os),this.setHSL(os.h+t,os.s+e,os.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(os),t.getHSL(no);const n=yl(os.h,no.h,e),s=yl(os.s,no.s,e),r=yl(os.l,no.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new ue;ue.NAMES=s0;let tg=0;class nl extends Xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=ka(),this.name="",this.type="Material",this.blending=Lr,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=wc,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bc&&(n.blendSrc=this.blendSrc),this.blendDst!==wc&&(n.blendDst=this.blendDst),this.blendEquation!==ks&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Oo extends nl{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ze=new V,io=new qt;let eg=0;class ee{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$u,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array),s=Tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array),s=Tn(s,this.array),r=Tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$u&&(t.usage=this.usage),t}}class r0 extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class a0 extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ng=0;const Zn=new He,Bl=new Wn,fr=new V,Fn=new Na,ia=new Na,je=new V;class be extends Xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=ka(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(e0(t)?a0:r0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return Bl.lookAt(t),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Na);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Js);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){const n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ia.setFromBufferAttribute(o),this.morphTargetsRelative?(je.addVectors(Fn.min,ia.min),Fn.expandByPoint(je),je.addVectors(Fn.max,ia.max),Fn.expandByPoint(je)):(Fn.expandByPoint(ia.min),Fn.expandByPoint(ia.max))}Fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)je.fromBufferAttribute(o,l),c&&(fr.fromBufferAttribute(t,l),je.add(fr)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ee(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<n.count;A++)o[A]=new V,c[A]=new V;const l=new V,h=new V,u=new V,f=new qt,p=new qt,g=new qt,v=new V,m=new V;function d(A,b,M){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(f),g.sub(f);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[A].add(v),o[b].add(v),o[M].add(v),c[A].add(m),c[b].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,b=y.length;A<b;++A){const M=y[A],C=M.start,P=M.count;for(let I=C,F=C+P;I<F;I+=3)d(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const x=new V,_=new V,w=new V,S=new V;function T(A){w.fromBufferAttribute(s,A),S.copy(w);const b=o[A];x.copy(b),x.sub(w.multiplyScalar(w.dot(b))).normalize(),_.crossVectors(S,b);const C=_.dot(c[A])<0?-1:1;a.setXYZW(A,x.x,x.y,x.z,C)}for(let A=0,b=y.length;A<b;++A){const M=y[A],C=M.start,P=M.count;for(let I=C,F=C+P;I<F;I+=3)T(t.getX(I+0)),T(t.getX(I+1)),T(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,h=new V,u=new V;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let p=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new ee(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rf=new He,Cs=new Xm,so=new Js,af=new V,ro=new V,ao=new V,oo=new V,Hl=new V,lo=new V,of=new V,co=new V;class jt extends Wn{constructor(t=new be,e=new Oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){lo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Hl.fromBufferAttribute(u,t),a?lo.addScaledVector(Hl,h):lo.addScaledVector(Hl.sub(e),h))}e.add(lo)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(so.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(so,af)===null||Cs.origin.distanceToSquared(af)>(t.far-t.near)**2))&&(rf.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(rf),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],d=a[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,w=x;_<w;_+=3){const S=o.getX(_),T=o.getX(_+1),A=o.getX(_+2);s=ho(this,d,t,n,l,h,u,S,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const y=o.getX(m),x=o.getX(m+1),_=o.getX(m+2);s=ho(this,a,t,n,l,h,u,y,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],d=a[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,w=x;_<w;_+=3){const S=_,T=_+1,A=_+2;s=ho(this,d,t,n,l,h,u,S,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const y=m,x=m+1,_=m+2;s=ho(this,a,t,n,l,h,u,y,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ig(i,t,e,n,s,r,a,o){let c;if(t.side===Dn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ci,o),c===null)return null;co.copy(o),co.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(co);return l<e.near||l>e.far?null:{distance:l,point:co.clone(),object:i}}function ho(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ro),i.getVertexPosition(c,ao),i.getVertexPosition(l,oo);const h=ig(i,t,e,n,ro,ao,oo,of);if(h){const u=new V;hi.getBarycoord(of,ro,ao,oo,u),s&&(h.uv=hi.getInterpolatedAttribute(s,o,c,l,u,new qt)),r&&(h.uv1=hi.getInterpolatedAttribute(r,o,c,l,u,new qt)),a&&(h.normal=hi.getInterpolatedAttribute(a,o,c,l,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new V,materialIndex:0};hi.getNormal(ro,ao,oo,f.normal),h.face=f,h.barycoord=u}return h}class Kr extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function g(v,m,d,y,x,_,w,S,T,A,b){const M=_/T,C=w/A,P=_/2,I=w/2,F=S/2,B=T+1,N=A+1;let z=0,k=0;const W=new V;for(let q=0;q<N;q++){const J=q*C-I;for(let ut=0;ut<B;ut++){const ht=ut*M-P;W[v]=ht*y,W[m]=J*x,W[d]=F,l.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[d]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(ut/T),u.push(1-q/A),z+=1}}for(let q=0;q<A;q++)for(let J=0;J<T;J++){const ut=f+J+B*q,ht=f+J+B*(q+1),Pt=f+(J+1)+B*(q+1),_t=f+(J+1)+B*q;c.push(ut,ht,_t),c.push(ht,Pt,_t),k+=6}o.addGroup(p,k,b),p+=k,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Fr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Mn(i){const t={};for(let e=0;e<i.length;e++){const n=Fr(i[e]);for(const s in n)t[s]=n[s]}return t}function sg(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function o0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const rg={clone:Fr,merge:Mn};var ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ts extends nl{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ag,this.fragmentShader=og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fr(t.uniforms),this.uniformsGroups=sg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class l0 extends Wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ls=new V,lf=new qt,cf=new qt;class Hn extends l0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ch*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ch*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,lf,cf),e.subVectors(cf,lf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ml*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const dr=-90,pr=1;class lg extends Wn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Hn(dr,pr,t,e);s.layers=this.layers,this.add(s);const r=new Hn(dr,pr,t,e);r.layers=this.layers,this.add(r);const a=new Hn(dr,pr,t,e);a.layers=this.layers,this.add(a);const o=new Hn(dr,pr,t,e);o.layers=this.layers,this.add(o);const c=new Hn(dr,pr,t,e);c.layers=this.layers,this.add(c);const l=new Hn(dr,pr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===No)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class c0 extends gn{constructor(t=[],e=Ur,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cg extends Ys{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new c0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kr(5,5,5),r=new ts({name:"CubemapFromEquirect",uniforms:Fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:_s});r.uniforms.tEquirect.value=e;const a=new jt(s,r),o=e.minFilter;return e.minFilter===$i&&(e.minFilter=ui),new lg(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class mn extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hg={type:"move"};class Gl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class hh extends Wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ga extends gn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Vn,h=Vn,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rn extends ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Vl=new V,ug=new V,fg=new Xt;class Is{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Vl.subVectors(n,e).cross(ug.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Vl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||fg.getNormalMatrix(t),s=this.coplanarPoint(Vl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ps=new Js,dg=new qt(.5,.5),uo=new V;class h0{constructor(t=new Is,e=new Is,n=new Is,s=new Is,r=new Is,a=new Is){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bi,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],v=r[9],m=r[10],d=r[11],y=r[12],x=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-a,p-h,d-g,w-y).normalize(),s[1].setComponents(l+a,p+h,d+g,w+y).normalize(),s[2].setComponents(l+o,p+u,d+v,w+x).normalize(),s[3].setComponents(l-o,p-u,d-v,w-x).normalize(),n)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,p-f,d-m,w-_).normalize();else if(s[4].setComponents(l-c,p-f,d-m,w-_).normalize(),e===bi)s[5].setComponents(l+c,p+f,d+m,w+_).normalize();else if(e===No)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);const e=dg.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(uo.x=s.normal.x>0?t.max.x:t.min.x,uo.y=s.normal.y>0?t.max.y:t.min.y,uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class u0 extends gn{constructor(t,e,n=qs,s,r,a,o=Vn,c=Vn,l,h=Sa,u=1){if(h!==Sa&&h!==Ea)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class f0 extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class $h extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new V,h=new qt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $h(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qh extends be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],p=[];let g=0;const v=[],m=n/2;let d=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(p,2));function y(){const _=new V,w=new V;let S=0;const T=(e-t)/n;for(let A=0;A<=r;A++){const b=[],M=A/r,C=M*(e-t)+t;for(let P=0;P<=s;P++){const I=P/s,F=I*c+o,B=Math.sin(F),N=Math.cos(F);w.x=C*B,w.y=-M*n+m,w.z=C*N,u.push(w.x,w.y,w.z),_.set(B,T,N).normalize(),f.push(_.x,_.y,_.z),p.push(I,1-M),b.push(g++)}v.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){const M=v[b][A],C=v[b+1][A],P=v[b+1][A+1],I=v[b][A+1];(t>0||b!==0)&&(h.push(M,C,I),S+=3),(e>0||b!==r-1)&&(h.push(C,P,I),S+=3)}l.addGroup(d,S,0),d+=S}function x(_){const w=g,S=new qt,T=new V;let A=0;const b=_===!0?t:e,M=_===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;const C=g;for(let P=0;P<=s;P++){const F=P/s*c+o,B=Math.cos(F),N=Math.sin(F);T.x=b*N,T.y=m*M,T.z=b*B,u.push(T.x,T.y,T.z),f.push(0,M,0),S.x=B*.5+.5,S.y=N*.5*M+.5,p.push(S.x,S.y),g++}for(let P=0;P<s;P++){const I=w+P,F=C+P;_===!0?h.push(F,F+1,I):h.push(F+1,F,I),A+=3}l.addGroup(d,A,_===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qh(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xh extends qh{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Xh(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yh extends be{constructor(t=[new qt(0,-.5),new qt(.5,0),new qt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Jt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new V,f=new qt,p=new V,g=new V,v=new V;let m=0,d=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,p.x=d*1,p.y=-m,p.z=d*0,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(g)}for(let y=0;y<=e;y++){const x=n+y*h*s,_=Math.sin(x),w=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*_,u.y=t[S].y,u.z=t[S].x*w,a.push(u.x,u.y,u.z),f.x=y/e,f.y=S/(t.length-1),o.push(f.x,f.y);const T=c[3*S+0]*_,A=c[3*S+1],b=c[3*S+0]*w;l.push(T,A,b)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const _=x+y*t.length,w=_,S=_+t.length,T=_+t.length+1,A=_+1;r.push(w,S,A),r.push(T,A,S)}this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("uv",new de(o,2)),this.setAttribute("normal",new de(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yh(t.points,t.segments,t.phiStart,t.phiLength)}}class jr extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){const y=d*f-a;for(let x=0;x<l;x++){const _=x*u-r;g.push(_,-y,0),v.push(0,0,1),m.push(x/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<o;y++){const x=y+l*d,_=y+l*(d+1),w=y+1+l*(d+1),S=y+1+l*d;p.push(x,_,S),p.push(_,w,S)}this.setIndex(p),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jr(t.width,t.height,t.widthSegments,t.heightSegments)}}class on extends ts{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pg extends nl{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class mg extends nl{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class gg extends l0{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ks extends be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class vg extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function hf(i,t,e,n){const s=xg(n);switch(e){case jd:return i*t;case Jd:return i*t/s.components*s.byteLength;case Hh:return i*t/s.components*s.byteLength;case Qd:return i*t*2/s.components*s.byteLength;case Gh:return i*t*2/s.components*s.byteLength;case Zd:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case Vh:return i*t*4/s.components*s.byteLength;case Eo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ao:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:case Oc:return Math.max(i,16)*Math.max(t,8)/4;case kc:case Fc:return Math.max(i,8)*Math.max(t,8)/2;case zc:case Bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case th:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case eh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nh:case ih:case sh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rh:case ah:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oh:case lh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xg(i){switch(i){case Ji:case qd:return{byteLength:1,components:1};case ba:case Xd:case Ua:return{byteLength:2,components:1};case zh:case Bh:return{byteLength:2,components:4};case qs:case Oh:case yi:return{byteLength:4,components:1};case Yd:case Kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function d0(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _g(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yg=`#ifdef USE_ALPHAHASH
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
#endif`,bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tg=`#ifdef USE_AOMAP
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
#endif`,Ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rg=`#ifdef USE_BATCHING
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
#endif`,Cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ig=`#ifdef USE_IRIDESCENCE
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
#endif`,Ug=`#ifdef USE_BUMPMAP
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vg=`#define PI 3.141592653589793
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
} // validated`,Wg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$g=`vec3 transformedNormal = objectNormal;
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
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o1=`#ifdef USE_GRADIENTMAP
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
}`,l1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u1=`uniform bool receiveShadow;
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
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,d1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v1=`PhysicalMaterial material;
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
#endif`,x1=`struct PhysicalMaterial {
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
}`,_1=`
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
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
#endif`,y1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C1=`#if defined( USE_POINTS_UV )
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
#endif`,P1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k1=`#ifdef USE_MORPHTARGETS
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
#endif`,N1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,G1=`#ifdef USE_NORMALMAP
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
#endif`,V1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sv=`float getShadowMask() {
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
}`,rv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,av=`#ifdef USE_SKINNING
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
#endif`,ov=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dv=`#ifdef USE_TRANSMISSION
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
#endif`,pv=`#ifdef USE_TRANSMISSION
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _v=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mv=`uniform sampler2D t2D;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`#include <common>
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
}`,Tv=`#if DEPTH_PACKING == 3200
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
}`,Av=`#define DISTANCE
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
}`,Rv=`#define DISTANCE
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`uniform float scale;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,Iv=`#include <common>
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
}`,Uv=`uniform vec3 diffuse;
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
}`,kv=`#define LAMBERT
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
}`,Nv=`#define LAMBERT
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
}`,Fv=`#define MATCAP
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
}`,Ov=`#define MATCAP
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
}`,zv=`#define NORMAL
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
}`,Bv=`#define NORMAL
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
}`,Hv=`#define PHONG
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
}`,Gv=`#define PHONG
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
}`,Vv=`#define STANDARD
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
}`,Wv=`#define STANDARD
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
}`,$v=`#define TOON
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
}`,qv=`#define TOON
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
}`,Xv=`uniform float size;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,Kv=`#include <common>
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
}`,jv=`uniform vec3 color;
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
}`,Zv=`uniform float rotation;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Mg,alphahash_pars_fragment:yg,alphamap_fragment:bg,alphamap_pars_fragment:wg,alphatest_fragment:Sg,alphatest_pars_fragment:Eg,aomap_fragment:Tg,aomap_pars_fragment:Ag,batching_pars_vertex:Rg,batching_vertex:Cg,begin_vertex:Pg,beginnormal_vertex:Lg,bsdfs:Dg,iridescence_fragment:Ig,bumpmap_pars_fragment:Ug,clipping_planes_fragment:kg,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:Fg,clipping_planes_vertex:Og,color_fragment:zg,color_pars_fragment:Bg,color_pars_vertex:Hg,color_vertex:Gg,common:Vg,cube_uv_reflection_fragment:Wg,defaultnormal_vertex:$g,displacementmap_pars_vertex:qg,displacementmap_vertex:Xg,emissivemap_fragment:Yg,emissivemap_pars_fragment:Kg,colorspace_fragment:jg,colorspace_pars_fragment:Zg,envmap_fragment:Jg,envmap_common_pars_fragment:Qg,envmap_pars_fragment:t1,envmap_pars_vertex:e1,envmap_physical_pars_fragment:f1,envmap_vertex:n1,fog_vertex:i1,fog_pars_vertex:s1,fog_fragment:r1,fog_pars_fragment:a1,gradientmap_pars_fragment:o1,lightmap_pars_fragment:l1,lights_lambert_fragment:c1,lights_lambert_pars_fragment:h1,lights_pars_begin:u1,lights_toon_fragment:d1,lights_toon_pars_fragment:p1,lights_phong_fragment:m1,lights_phong_pars_fragment:g1,lights_physical_fragment:v1,lights_physical_pars_fragment:x1,lights_fragment_begin:_1,lights_fragment_maps:M1,lights_fragment_end:y1,logdepthbuf_fragment:b1,logdepthbuf_pars_fragment:w1,logdepthbuf_pars_vertex:S1,logdepthbuf_vertex:E1,map_fragment:T1,map_pars_fragment:A1,map_particle_fragment:R1,map_particle_pars_fragment:C1,metalnessmap_fragment:P1,metalnessmap_pars_fragment:L1,morphinstance_vertex:D1,morphcolor_vertex:I1,morphnormal_vertex:U1,morphtarget_pars_vertex:k1,morphtarget_vertex:N1,normal_fragment_begin:F1,normal_fragment_maps:O1,normal_pars_fragment:z1,normal_pars_vertex:B1,normal_vertex:H1,normalmap_pars_fragment:G1,clearcoat_normal_fragment_begin:V1,clearcoat_normal_fragment_maps:W1,clearcoat_pars_fragment:$1,iridescence_pars_fragment:q1,opaque_fragment:X1,packing:Y1,premultiplied_alpha_fragment:K1,project_vertex:j1,dithering_fragment:Z1,dithering_pars_fragment:J1,roughnessmap_fragment:Q1,roughnessmap_pars_fragment:tv,shadowmap_pars_fragment:ev,shadowmap_pars_vertex:nv,shadowmap_vertex:iv,shadowmask_pars_fragment:sv,skinbase_vertex:rv,skinning_pars_vertex:av,skinning_vertex:ov,skinnormal_vertex:lv,specularmap_fragment:cv,specularmap_pars_fragment:hv,tonemapping_fragment:uv,tonemapping_pars_fragment:fv,transmission_fragment:dv,transmission_pars_fragment:pv,uv_pars_fragment:mv,uv_pars_vertex:gv,uv_vertex:vv,worldpos_vertex:xv,background_vert:_v,background_frag:Mv,backgroundCube_vert:yv,backgroundCube_frag:bv,cube_vert:wv,cube_frag:Sv,depth_vert:Ev,depth_frag:Tv,distanceRGBA_vert:Av,distanceRGBA_frag:Rv,equirect_vert:Cv,equirect_frag:Pv,linedashed_vert:Lv,linedashed_frag:Dv,meshbasic_vert:Iv,meshbasic_frag:Uv,meshlambert_vert:kv,meshlambert_frag:Nv,meshmatcap_vert:Fv,meshmatcap_frag:Ov,meshnormal_vert:zv,meshnormal_frag:Bv,meshphong_vert:Hv,meshphong_frag:Gv,meshphysical_vert:Vv,meshphysical_frag:Wv,meshtoon_vert:$v,meshtoon_frag:qv,points_vert:Xv,points_frag:Yv,shadow_vert:Kv,shadow_frag:jv,sprite_vert:Zv,sprite_frag:Jv},gt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},vi={basic:{uniforms:Mn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Mn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ue(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Mn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Mn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Mn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new ue(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Mn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Mn([gt.points,gt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Mn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Mn([gt.common,gt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Mn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Mn([gt.sprite,gt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Mn([gt.common,gt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Mn([gt.lights,gt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};vi.physical={uniforms:Mn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const fo={r:0,b:0,g:0},Ls=new Qi,Qv=new He;function tx(i,t,e,n,s,r,a){const o=new ue(0);let c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const w=g(x);w===null?d(o,c):w&&w.isColor&&(d(w,1),_=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){const w=g(_);w&&(w.isCubeTexture||w.mapping===el)?(h===void 0&&(h=new jt(new Kr(1,1,1),new ts({name:"BackgroundCubeMaterial",uniforms:Fr(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ls.copy(_.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(Ls)),h.material.toneMapped=oe.getTransfer(w.colorSpace)!==me,(u!==w||f!==w.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,p=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new jt(new jr(2,2),new ts({name:"BackgroundMaterial",uniforms:Fr(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=oe.getTransfer(w.colorSpace)!==me,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,p=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,_){x.getRGB(fo,o0(i)),n.buffers.color.setClear(fo.r,fo.g,fo.b,_,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),c=_,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(o,c)},render:v,addToRenderList:m,dispose:y}}function ex(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(M,C,P,I,F){let B=!1;const N=u(I,P,C);r!==N&&(r=N,l(r.object)),B=p(M,I,P,F),B&&g(M,I,P,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(M,C,P,I),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,C,P){const I=P.wireframe===!0;let F=n[M.id];F===void 0&&(F={},n[M.id]=F);let B=F[C.id];B===void 0&&(B={},F[C.id]=B);let N=B[I];return N===void 0&&(N=f(c()),B[I]=N),N}function f(M){const C=[],P=[],I=[];for(let F=0;F<e;F++)C[F]=0,P[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:I,object:M,attributes:{},index:null}}function p(M,C,P,I){const F=r.attributes,B=C.attributes;let N=0;const z=P.getAttributes();for(const k in z)if(z[k].location>=0){const q=F[k];let J=B[k];if(J===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),q===void 0||q.attribute!==J||J&&q.data!==J.data)return!0;N++}return r.attributesNum!==N||r.index!==I}function g(M,C,P,I){const F={},B=C.attributes;let N=0;const z=P.getAttributes();for(const k in z)if(z[k].location>=0){let q=B[k];q===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(q=M.instanceColor));const J={};J.attribute=q,q&&q.data&&(J.data=q.data),F[k]=J,N++}r.attributes=F,r.attributesNum=N,r.index=I}function v(){const M=r.newAttributes;for(let C=0,P=M.length;C<P;C++)M[C]=0}function m(M){d(M,0)}function d(M,C){const P=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;P[M]=1,I[M]===0&&(i.enableVertexAttribArray(M),I[M]=1),F[M]!==C&&(i.vertexAttribDivisor(M,C),F[M]=C)}function y(){const M=r.newAttributes,C=r.enabledAttributes;for(let P=0,I=C.length;P<I;P++)C[P]!==M[P]&&(i.disableVertexAttribArray(P),C[P]=0)}function x(M,C,P,I,F,B,N){N===!0?i.vertexAttribIPointer(M,C,P,F,B):i.vertexAttribPointer(M,C,P,I,F,B)}function _(M,C,P,I){v();const F=I.attributes,B=P.getAttributes(),N=C.defaultAttributeValues;for(const z in B){const k=B[z];if(k.location>=0){let W=F[z];if(W===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){const q=W.normalized,J=W.itemSize,ut=t.get(W);if(ut===void 0)continue;const ht=ut.buffer,Pt=ut.type,_t=ut.bytesPerElement,Y=Pt===i.INT||Pt===i.UNSIGNED_INT||W.gpuType===Oh;if(W.isInterleavedBufferAttribute){const Q=W.data,dt=Q.stride,Tt=W.offset;if(Q.isInstancedInterleavedBuffer){for(let mt=0;mt<k.locationSize;mt++)d(k.location+mt,Q.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<k.locationSize;mt++)m(k.location+mt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let mt=0;mt<k.locationSize;mt++)x(k.location+mt,J/k.locationSize,Pt,q,dt*_t,(Tt+J/k.locationSize*mt)*_t,Y)}else{if(W.isInstancedBufferAttribute){for(let Q=0;Q<k.locationSize;Q++)d(k.location+Q,W.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Q=0;Q<k.locationSize;Q++)m(k.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Q=0;Q<k.locationSize;Q++)x(k.location+Q,J/k.locationSize,Pt,q,J*_t,J/k.locationSize*Q*_t,Y)}}else if(N!==void 0){const q=N[z];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(k.location,q);break;case 3:i.vertexAttrib3fv(k.location,q);break;case 4:i.vertexAttrib4fv(k.location,q);break;default:i.vertexAttrib1fv(k.location,q)}}}}y()}function w(){A();for(const M in n){const C=n[M];for(const P in C){const I=C[P];for(const F in I)h(I[F].object),delete I[F];delete C[P]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const P in C){const I=C[P];for(const F in I)h(I[F].object),delete I[F];delete C[P]}delete n[M.id]}function T(M){for(const C in n){const P=n[C];if(P[M.id]===void 0)continue;const I=P[M.id];for(const F in I)h(I[F].object),delete I[F];delete P[M.id]}}function A(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function nx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ix(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==ei&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const A=T===Ua&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ji&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==yi&&!A)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:w,maxSamples:S}}function sx(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Is,o=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const y=r?0:n,x=y*4;let _=d.clippingState||null;c.value=_,_=h(g,f,x,p);for(let w=0;w!==x;++w)_[w]=e[w];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const d=p+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,_=p;x!==v;++x,_+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function rx(i){let t=new WeakMap;function e(a,o){return o===Lc?a.mapping=Ur:o===Dc&&(a.mapping=kr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Lc||o===Dc)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new cg(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const br=4,uf=[.125,.215,.35,.446,.526,.582],Ns=20,Wl=new gg,ff=new ue;let $l=null,ql=0,Xl=0,Yl=!1;const Us=(1+Math.sqrt(5))/2,mr=1/Us,df=[new V(-Us,mr,0),new V(Us,mr,0),new V(-mr,0,Us),new V(mr,0,Us),new V(0,Us,-mr),new V(0,Us,mr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],ax=new V;class pf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=ax}=r;$l=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($l,ql,Xl),this._renderer.xr.enabled=Yl,t.scissorTest=!1,po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ur||t.mapping===kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$l=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Ua,format:ei,colorSpace:Xs,depthBuffer:!1},s=mf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mf(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ox(r)),this._blurMaterial=lx(r,t,e)}return s}_compileMaterial(t){const e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,Wl)}_sceneToCubeUV(t,e,n,s,r){const c=new Hn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(ff),u.toneMapping=Ms,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new Oo({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),m=new jt(new Kr,v);let d=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,d=!0):(v.color.copy(ff),d=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));const w=this._cubeSize;po(s,_*w,x>2?w:0,w,w),u.setRenderTarget(s),d&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ur||t.mapping===kr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gf());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;po(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Wl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=df[(s-r-1)%df.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new jt(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ns-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ns;m>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ns}`);const d=[];let y=0;for(let T=0;T<Ns;++T){const A=T/v,b=Math.exp(-A*A/2);d.push(b),T===0?y+=b:T<m&&(y+=2*b)}for(let T=0;T<d.length;T++)d[T]=d[T]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const _=this._sizeLods[s],w=3*_*(s>x-br?s-x+br:0),S=4*(this._cubeSize-_);po(e,w,S,3*_,2*_),c.setRenderTarget(e),c.render(u,Wl)}}function ox(i){const t=[],e=[],n=[];let s=i;const r=i-br+1+uf.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-br?c=uf[a-i+br-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,d=1,y=new Float32Array(v*g*p),x=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let S=0;S<p;S++){const T=S%3*2/3-1,A=S>2?0:-1,b=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];y.set(b,v*g*S),x.set(f,m*g*S);const M=[S,S,S,S,S,S];_.set(M,d*g*S)}const w=new be;w.setAttribute("position",new ee(y,v)),w.setAttribute("uv",new ee(x,m)),w.setAttribute("faceIndex",new ee(_,d)),t.push(w),s>br&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mf(i,t,e){const n=new Ys(i,t,e);return n.texture.mapping=el,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function po(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function lx(i,t,e){const n=new Float32Array(Ns),s=new V(0,1,0);return new ts({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kh(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function gf(){return new ts({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kh(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function vf(){return new ts({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Kh(){return`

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
	`}function cx(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Lc||c===Dc,h=c===Ur||c===kr;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new pf(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new pf(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function hx(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ta("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ux(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)t.update(f[p],i.ARRAY_BUFFER)}function l(u){const f=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const y=p.array;v=p.version;for(let x=0,_=y.length;x<_;x+=3){const w=y[x+0],S=y[x+1],T=y[x+2];f.push(w,S,S,T,T,w)}}else if(g!==void 0){const y=g.array;v=g.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const w=x+0,S=x+1,T=x+2;f.push(w,S,S,T,T,w)}}else return;const m=new(e0(f)?a0:r0)(f,1);m.version=v;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function fx(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let d=0;for(let y=0;y<g;y++)d+=p[y]*v[y];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function px(i,t,e){const n=new WeakMap,s=new le;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let b=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;p===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let _=o.attributes.position.count*x,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const S=new Float32Array(_*w*4*u),T=new n0(S,_,w,u);T.type=yi,T.needsUpdate=!0;const A=x*4;for(let M=0;M<u;M++){const C=m[M],P=d[M],I=y[M],F=_*w*4*M;for(let B=0;B<C.count;B++){const N=B*A;p===!0&&(s.fromBufferAttribute(C,B),S[F+N+0]=s.x,S[F+N+1]=s.y,S[F+N+2]=s.z,S[F+N+3]=0),g===!0&&(s.fromBufferAttribute(P,B),S[F+N+4]=s.x,S[F+N+5]=s.y,S[F+N+6]=s.z,S[F+N+7]=0),v===!0&&(s.fromBufferAttribute(I,B),S[F+N+8]=s.x,S[F+N+9]=s.y,S[F+N+10]=s.z,S[F+N+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new qt(_,w)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];const g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function mx(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const p0=new gn,xf=new u0(1,1),m0=new n0,g0=new $m,v0=new c0,_f=[],Mf=[],yf=new Float32Array(16),bf=new Float32Array(9),wf=new Float32Array(4);function Zr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=_f[s];if(r===void 0&&(r=new Float32Array(s),_f[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function il(i,t){let e=Mf[t];e===void 0&&(e=new Int32Array(t),Mf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function xx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function _x(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function Mx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Ye(e,n))return;wf.set(n),i.uniformMatrix2fv(this.addr,!1,wf),Ke(e,n)}}function yx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Ye(e,n))return;bf.set(n),i.uniformMatrix3fv(this.addr,!1,bf),Ke(e,n)}}function bx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Ye(e,n))return;yf.set(n),i.uniformMatrix4fv(this.addr,!1,yf),Ke(e,n)}}function wx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function Ex(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function Tx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function Ax(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Rx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function Cx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function Px(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function Lx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xf.compareFunction=t0,r=xf):r=p0,e.setTexture2D(t||r,s)}function Dx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||g0,s)}function Ix(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||v0,s)}function Ux(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||m0,s)}function kx(i){switch(i){case 5126:return gx;case 35664:return vx;case 35665:return xx;case 35666:return _x;case 35674:return Mx;case 35675:return yx;case 35676:return bx;case 5124:case 35670:return wx;case 35667:case 35671:return Sx;case 35668:case 35672:return Ex;case 35669:case 35673:return Tx;case 5125:return Ax;case 36294:return Rx;case 36295:return Cx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Ux}}function Nx(i,t){i.uniform1fv(this.addr,t)}function Fx(i,t){const e=Zr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ox(i,t){const e=Zr(t,this.size,3);i.uniform3fv(this.addr,e)}function zx(i,t){const e=Zr(t,this.size,4);i.uniform4fv(this.addr,e)}function Bx(i,t){const e=Zr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hx(i,t){const e=Zr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gx(i,t){const e=Zr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vx(i,t){i.uniform1iv(this.addr,t)}function Wx(i,t){i.uniform2iv(this.addr,t)}function $x(i,t){i.uniform3iv(this.addr,t)}function qx(i,t){i.uniform4iv(this.addr,t)}function Xx(i,t){i.uniform1uiv(this.addr,t)}function Yx(i,t){i.uniform2uiv(this.addr,t)}function Kx(i,t){i.uniform3uiv(this.addr,t)}function jx(i,t){i.uniform4uiv(this.addr,t)}function Zx(i,t,e){const n=this.cache,s=t.length,r=il(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||p0,r[a])}function Jx(i,t,e){const n=this.cache,s=t.length,r=il(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||g0,r[a])}function Qx(i,t,e){const n=this.cache,s=t.length,r=il(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||v0,r[a])}function t_(i,t,e){const n=this.cache,s=t.length,r=il(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||m0,r[a])}function e_(i){switch(i){case 5126:return Nx;case 35664:return Fx;case 35665:return Ox;case 35666:return zx;case 35674:return Bx;case 35675:return Hx;case 35676:return Gx;case 5124:case 35670:return Vx;case 35667:case 35671:return Wx;case 35668:case 35672:return $x;case 35669:case 35673:return qx;case 5125:return Xx;case 36294:return Yx;case 36295:return Kx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return t_}}class n_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kx(e.type)}}class i_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e_(e.type)}}class s_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Kl=/(\w+)(\])?(\[|\.)?/g;function Sf(i,t){i.seq.push(t),i.map[t.id]=t}function r_(i,t,e){const n=i.name,s=n.length;for(Kl.lastIndex=0;;){const r=Kl.exec(n),a=Kl.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Sf(e,l===void 0?new n_(o,i,t):new i_(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new s_(o),Sf(e,u)),e=u}}}class Co{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);r_(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Ef(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const a_=37297;let o_=0;function l_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Tf=new Xt;function c_(i){oe._getMatrix(Tf,oe.workingColorSpace,i);const t=`mat3( ${Tf.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case ko:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Af(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+l_(i.getShaderSource(t),o)}else return r}function h_(i,t){const e=c_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function u_(i,t){let e;switch(t){case xm:e="Linear";break;case _m:e="Reinhard";break;case Mm:e="Cineon";break;case ym:e="ACESFilmic";break;case wm:e="AgX";break;case Sm:e="Neutral";break;case bm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const mo=new V;function f_(){oe.getLuminanceCoefficients(mo);const i=mo.x.toFixed(4),t=mo.y.toFixed(4),e=mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function p_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function m_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ua(i){return i!==""}function Rf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const g_=/^[ \t]*#include +<([\w\d./]+)>/gm;function uh(i){return i.replace(g_,x_)}const v_=new Map;function x_(i,t){let e=Yt[t];if(e===void 0){const n=v_.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return uh(e)}const __=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(i){return i.replace(__,M_)}function M_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function y_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gi&&(t="SHADOWMAP_TYPE_VSM"),t}function b_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ur:case kr:t="ENVMAP_TYPE_CUBE";break;case el:t="ENVMAP_TYPE_CUBE_UV";break}return t}function w_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case kr:t="ENVMAP_MODE_REFRACTION";break}return t}function S_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wd:t="ENVMAP_BLENDING_MULTIPLY";break;case gm:t="ENVMAP_BLENDING_MIX";break;case vm:t="ENVMAP_BLENDING_ADD";break}return t}function E_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function T_(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=y_(e),l=b_(e),h=w_(e),u=S_(e),f=E_(e),p=d_(e),g=p_(r),v=s.createProgram();let m,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ua).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ua).join(`
`),d.length>0&&(d+=`
`)):(m=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),d=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ms?"#define TONE_MAPPING":"",e.toneMapping!==Ms?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Ms?u_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,h_("linearToOutputTexel",e.outputColorSpace),f_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ua).join(`
`)),a=uh(a),a=Rf(a,e),a=Cf(a,e),o=uh(o),o=Rf(o,e),o=Cf(o,e),a=Pf(a),o=Pf(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Xe?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xe?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=y+m+a,_=y+d+o,w=Ef(s,s.VERTEX_SHADER,x),S=Ef(s,s.FRAGMENT_SHADER,_);s.attachShader(v,w),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(C){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(v)||"",I=s.getShaderInfoLog(w)||"",F=s.getShaderInfoLog(S)||"",B=P.trim(),N=I.trim(),z=F.trim();let k=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,S);else{const q=Af(s,w,"vertex"),J=Af(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+q+`
`+J)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(N===""||z==="")&&(W=!1);W&&(C.diagnostics={runnable:k,programLog:B,vertexShader:{log:N,prefix:m},fragmentShader:{log:z,prefix:d}})}s.deleteShader(w),s.deleteShader(S),A=new Co(s,v),b=m_(s,v)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,a_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=S,this}let A_=0;class R_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new C_(t),e.set(t,n)),n}}class C_{constructor(t){this.id=A_++,this.code=t,this.usedTimes=0}}function P_(i,t,e,n,s,r,a){const o=new i0,c=new R_,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,C,P,I){const F=P.fog,B=I.geometry,N=b.isMeshStandardMaterial?P.environment:null,z=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),k=z&&z.mapping===el?z.image.height:null,W=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,J=q!==void 0?q.length:0;let ut=0;B.morphAttributes.position!==void 0&&(ut=1),B.morphAttributes.normal!==void 0&&(ut=2),B.morphAttributes.color!==void 0&&(ut=3);let ht,Pt,_t,Y;if(W){const ce=vi[W];ht=ce.vertexShader,Pt=ce.fragmentShader}else ht=b.vertexShader,Pt=b.fragmentShader,c.update(b),_t=c.getVertexShaderID(b),Y=c.getFragmentShaderID(b);const Q=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Tt=I.isInstancedMesh===!0,mt=I.isBatchedMesh===!0,Gt=!!b.map,ne=!!b.matcap,U=!!z,ie=!!b.aoMap,Nt=!!b.lightMap,Ft=!!b.bumpMap,wt=!!b.normalMap,fe=!!b.displacementMap,Et=!!b.emissiveMap,Wt=!!b.metalnessMap,Ue=!!b.roughnessMap,Ae=b.anisotropy>0,D=b.clearcoat>0,E=b.dispersion>0,$=b.iridescence>0,et=b.sheen>0,st=b.transmission>0,tt=Ae&&!!b.anisotropyMap,Dt=D&&!!b.clearcoatMap,ft=D&&!!b.clearcoatNormalMap,At=D&&!!b.clearcoatRoughnessMap,Ct=$&&!!b.iridescenceMap,ot=$&&!!b.iridescenceThicknessMap,vt=et&&!!b.sheenColorMap,zt=et&&!!b.sheenRoughnessMap,Lt=!!b.specularMap,it=!!b.specularColorMap,It=!!b.specularIntensityMap,O=st&&!!b.transmissionMap,rt=st&&!!b.thicknessMap,pt=!!b.gradientMap,yt=!!b.alphaMap,at=b.alphaTest>0,nt=!!b.alphaHash,Mt=!!b.extensions;let Vt=Ms;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Vt=i.toneMapping);const Me={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:ht,fragmentShader:Pt,defines:b.defines,customVertexShaderID:_t,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:mt,batchingColor:mt&&I._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&I.instanceColor!==null,instancingMorph:Tt&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Xs,alphaToCoverage:!!b.alphaToCoverage,map:Gt,matcap:ne,envMap:U,envMapMode:U&&z.mapping,envMapCubeUVHeight:k,aoMap:ie,lightMap:Nt,bumpMap:Ft,normalMap:wt,displacementMap:f&&fe,emissiveMap:Et,normalMapObjectSpace:wt&&b.normalMapType===Cm,normalMapTangentSpace:wt&&b.normalMapType===Rm,metalnessMap:Wt,roughnessMap:Ue,anisotropy:Ae,anisotropyMap:tt,clearcoat:D,clearcoatMap:Dt,clearcoatNormalMap:ft,clearcoatRoughnessMap:At,dispersion:E,iridescence:$,iridescenceMap:Ct,iridescenceThicknessMap:ot,sheen:et,sheenColorMap:vt,sheenRoughnessMap:zt,specularMap:Lt,specularColorMap:it,specularIntensityMap:It,transmission:st,transmissionMap:O,thicknessMap:rt,gradientMap:pt,opaque:b.transparent===!1&&b.blending===Lr&&b.alphaToCoverage===!1,alphaMap:yt,alphaTest:at,alphaHash:nt,combine:b.combine,mapUv:Gt&&v(b.map.channel),aoMapUv:ie&&v(b.aoMap.channel),lightMapUv:Nt&&v(b.lightMap.channel),bumpMapUv:Ft&&v(b.bumpMap.channel),normalMapUv:wt&&v(b.normalMap.channel),displacementMapUv:fe&&v(b.displacementMap.channel),emissiveMapUv:Et&&v(b.emissiveMap.channel),metalnessMapUv:Wt&&v(b.metalnessMap.channel),roughnessMapUv:Ue&&v(b.roughnessMap.channel),anisotropyMapUv:tt&&v(b.anisotropyMap.channel),clearcoatMapUv:Dt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ft&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:zt&&v(b.sheenRoughnessMap.channel),specularMapUv:Lt&&v(b.specularMap.channel),specularColorMapUv:it&&v(b.specularColorMap.channel),specularIntensityMapUv:It&&v(b.specularIntensityMap.channel),transmissionMapUv:O&&v(b.transmissionMap.channel),thicknessMapUv:rt&&v(b.thicknessMap.channel),alphaMapUv:yt&&v(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(wt||Ae),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(Gt||yt),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ut,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Gt&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===me,decodeVideoTextureEmissive:Et&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Oe,flipSided:b.side===Dn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Mt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&b.extensions.multiDraw===!0||mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function d(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(y(M,b),x(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){const M=g[b.type];let C;if(M){const P=vi[M];C=rg.clone(P.uniforms)}else C=b.uniforms;return C}function w(b,M){let C;for(let P=0,I=h.length;P<I;P++){const F=h[P];if(F.cacheKey===M){C=F,++C.usedTimes;break}}return C===void 0&&(C=new T_(i,M,b,r),h.push(C)),C}function S(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function T(b){c.remove(b)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:A}}function L_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function D_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Df(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function If(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,p,g,v,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),t++,d}function o(u,f,p,g,v,m){const d=a(u,f,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(u,f,p,g,v,m){const d=a(u,f,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||D_),n.length>1&&n.sort(f||Df),s.length>1&&s.sort(f||Df)}function h(){for(let u=t,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function I_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new If,i.set(n,[a])):s>=r.length?(a=new If,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function U_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new ue};break;case"SpotLight":e={position:new V,direction:new V,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function k_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let N_=0;function F_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function O_(i){const t=new U_,e=k_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);const s=new V,r=new He,a=new He;function o(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,y=0,x=0,_=0,w=0,S=0,T=0;l.sort(F_);for(let b=0,M=l.length;b<M;b++){const C=l[b],P=C.color,I=C.intensity,F=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*I,u+=P.g*I,f+=P.b*I;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],I);T++}else if(C.isDirectionalLight){const N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const z=C.shadow,k=e.get(C);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=C.shadow.matrix,y++}n.directional[p]=N,p++}else if(C.isSpotLight){const N=t.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(P).multiplyScalar(I),N.distance=F,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[v]=N;const z=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,z.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[v]=z.matrix,C.castShadow){const k=e.get(C);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=B,_++}v++}else if(C.isRectAreaLight){const N=t.get(C);N.color.copy(P).multiplyScalar(I),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=N,m++}else if(C.isPointLight){const N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){const z=C.shadow,k=e.get(C);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,k.shadowCameraNear=z.camera.near,k.shadowCameraFar=z.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=C.shadow.matrix,x++}n.point[g]=N,g++}else if(C.isHemisphereLight){const N=t.get(C);N.skyColor.copy(C.color).multiplyScalar(I),N.groundColor.copy(C.groundColor).multiplyScalar(I),n.hemi[d]=N,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==d||A.numDirectionalShadows!==y||A.numPointShadows!==x||A.numSpotShadows!==_||A.numSpotMaps!==w||A.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,A.directionalLength=p,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=d,A.numDirectionalShadows=y,A.numPointShadows=x,A.numSpotShadows=_,A.numSpotMaps=w,A.numLightProbes=T,n.version=N_++)}function c(l,h){let u=0,f=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){const x=l[d];if(x.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(x.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function Uf(i){const t=new O_(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function z_(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Uf(i),t.set(s,[o])):r>=a.length?(o=new Uf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const B_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`;function G_(i,t,e){let n=new h0;const s=new qt,r=new qt,a=new le,o=new pg({depthPacking:Am}),c=new mg,l={},h=e.maxTextureSize,u={[Ci]:Dn,[Dn]:Ci,[Oe]:Oe},f=new ts({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:B_,fragmentShader:H_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new be;g.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new jt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vd;let d=this.type;this.render=function(S,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const b=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(_s),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const I=d!==Gi&&this.type===Gi,F=d===Gi&&this.type!==Gi;for(let B=0,N=S.length;B<N;B++){const z=S[B],k=z.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const W=k.getFrameExtents();if(s.multiply(W),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,k.mapSize.y=r.y)),k.map===null||I===!0||F===!0){const J=this.type!==Gi?{minFilter:Vn,magFilter:Vn}:{};k.map!==null&&k.map.dispose(),k.map=new Ys(s.x,s.y,J),k.map.texture.name=z.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const q=k.getViewportCount();for(let J=0;J<q;J++){const ut=k.getViewport(J);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),P.viewport(a),k.updateMatrices(z,J),n=k.getFrustum(),_(T,A,k.camera,z,this.type)}k.isPointLightShadow!==!0&&this.type===Gi&&y(k,A),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,C)};function y(S,T){const A=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ys(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,A,f,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,A,p,v,null)}function x(S,T,A,b){let M=null;const C=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)M=C;else if(M=A.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const P=M.uuid,I=T.uuid;let F=l[P];F===void 0&&(F={},l[P]=F);let B=F[I];B===void 0&&(B=M.clone(),F[I]=B,T.addEventListener("dispose",w)),M=B}if(M.visible=T.visible,M.wireframe=T.wireframe,b===Gi?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const P=i.properties.get(M);P.light=A}return M}function _(S,T,A,b,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Gi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);const I=t.update(S),F=S.material;if(Array.isArray(F)){const B=I.groups;for(let N=0,z=B.length;N<z;N++){const k=B[N],W=F[k.materialIndex];if(W&&W.visible){const q=x(S,W,b,M);S.onBeforeShadow(i,S,T,A,I,q,k),i.renderBufferDirect(A,null,I,q,S,k),S.onAfterShadow(i,S,T,A,I,q,k)}}}else if(F.visible){const B=x(S,F,b,M);S.onBeforeShadow(i,S,T,A,I,B,null),i.renderBufferDirect(A,null,I,B,S,null),S.onAfterShadow(i,S,T,A,I,B,null)}}const P=S.children;for(let I=0,F=P.length;I<F;I++)_(P[I],T,A,b,M)}function w(S){S.target.removeEventListener("dispose",w);for(const A in l){const b=l[A],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const V_={[Sc]:Ec,[Tc]:Cc,[Ac]:Pc,[$s]:Rc,[Ec]:Sc,[Cc]:Tc,[Pc]:Ac,[Rc]:$s};function W_(i,t){function e(){let O=!1;const rt=new le;let pt=null;const yt=new le(0,0,0,0);return{setMask:function(at){pt!==at&&!O&&(i.colorMask(at,at,at,at),pt=at)},setLocked:function(at){O=at},setClear:function(at,nt,Mt,Vt,Me){Me===!0&&(at*=Vt,nt*=Vt,Mt*=Vt),rt.set(at,nt,Mt,Vt),yt.equals(rt)===!1&&(i.clearColor(at,nt,Mt,Vt),yt.copy(rt))},reset:function(){O=!1,pt=null,yt.set(-1,0,0,0)}}}function n(){let O=!1,rt=!1,pt=null,yt=null,at=null;return{setReversed:function(nt){if(rt!==nt){const Mt=t.get("EXT_clip_control");nt?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),rt=nt;const Vt=at;at=null,this.setClear(Vt)}},getReversed:function(){return rt},setTest:function(nt){nt?Q(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(nt){pt!==nt&&!O&&(i.depthMask(nt),pt=nt)},setFunc:function(nt){if(rt&&(nt=V_[nt]),yt!==nt){switch(nt){case Sc:i.depthFunc(i.NEVER);break;case Ec:i.depthFunc(i.ALWAYS);break;case Tc:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case Ac:i.depthFunc(i.EQUAL);break;case Rc:i.depthFunc(i.GEQUAL);break;case Cc:i.depthFunc(i.GREATER);break;case Pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=nt}},setLocked:function(nt){O=nt},setClear:function(nt){at!==nt&&(rt&&(nt=1-nt),i.clearDepth(nt),at=nt)},reset:function(){O=!1,pt=null,yt=null,at=null,rt=!1}}}function s(){let O=!1,rt=null,pt=null,yt=null,at=null,nt=null,Mt=null,Vt=null,Me=null;return{setTest:function(ce){O||(ce?Q(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(ce){rt!==ce&&!O&&(i.stencilMask(ce),rt=ce)},setFunc:function(ce,Di,pi){(pt!==ce||yt!==Di||at!==pi)&&(i.stencilFunc(ce,Di,pi),pt=ce,yt=Di,at=pi)},setOp:function(ce,Di,pi){(nt!==ce||Mt!==Di||Vt!==pi)&&(i.stencilOp(ce,Di,pi),nt=ce,Mt=Di,Vt=pi)},setLocked:function(ce){O=ce},setClear:function(ce){Me!==ce&&(i.clearStencil(ce),Me=ce)},reset:function(){O=!1,rt=null,pt=null,yt=null,at=null,nt=null,Mt=null,Vt=null,Me=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,y=null,x=null,_=null,w=null,S=null,T=new ue(0,0,0),A=0,b=!1,M=null,C=null,P=null,I=null,F=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,z=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=z>=1):k.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=z>=2);let W=null,q={};const J=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),ht=new le().fromArray(J),Pt=new le().fromArray(ut);function _t(O,rt,pt,yt){const at=new Uint8Array(4),nt=i.createTexture();i.bindTexture(O,nt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<pt;Mt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(rt+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return nt}const Y={};Y[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc($s),Ft(!1),wt(Hu),Q(i.CULL_FACE),ie(_s);function Q(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function dt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Tt(O,rt){return u[O]!==rt?(i.bindFramebuffer(O,rt),u[O]=rt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function mt(O,rt){let pt=p,yt=!1;if(O){pt=f.get(rt),pt===void 0&&(pt=[],f.set(rt,pt));const at=O.textures;if(pt.length!==at.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,Mt=at.length;nt<Mt;nt++)pt[nt]=i.COLOR_ATTACHMENT0+nt;pt.length=at.length,yt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(pt)}function Gt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const ne={[ks]:i.FUNC_ADD,[Qp]:i.FUNC_SUBTRACT,[tm]:i.FUNC_REVERSE_SUBTRACT};ne[em]=i.MIN,ne[nm]=i.MAX;const U={[im]:i.ZERO,[sm]:i.ONE,[rm]:i.SRC_COLOR,[bc]:i.SRC_ALPHA,[um]:i.SRC_ALPHA_SATURATE,[cm]:i.DST_COLOR,[om]:i.DST_ALPHA,[am]:i.ONE_MINUS_SRC_COLOR,[wc]:i.ONE_MINUS_SRC_ALPHA,[hm]:i.ONE_MINUS_DST_COLOR,[lm]:i.ONE_MINUS_DST_ALPHA,[fm]:i.CONSTANT_COLOR,[dm]:i.ONE_MINUS_CONSTANT_COLOR,[pm]:i.CONSTANT_ALPHA,[mm]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(O,rt,pt,yt,at,nt,Mt,Vt,Me,ce){if(O===_s){v===!0&&(dt(i.BLEND),v=!1);return}if(v===!1&&(Q(i.BLEND),v=!0),O!==Jp){if(O!==m||ce!==b){if((d!==ks||_!==ks)&&(i.blendEquation(i.FUNC_ADD),d=ks,_=ks),ce)switch(O){case Lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yc:i.blendFunc(i.ONE,i.ONE);break;case Gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,x=null,w=null,S=null,T.set(0,0,0),A=0,m=O,b=ce}return}at=at||rt,nt=nt||pt,Mt=Mt||yt,(rt!==d||at!==_)&&(i.blendEquationSeparate(ne[rt],ne[at]),d=rt,_=at),(pt!==y||yt!==x||nt!==w||Mt!==S)&&(i.blendFuncSeparate(U[pt],U[yt],U[nt],U[Mt]),y=pt,x=yt,w=nt,S=Mt),(Vt.equals(T)===!1||Me!==A)&&(i.blendColor(Vt.r,Vt.g,Vt.b,Me),T.copy(Vt),A=Me),m=O,b=!1}function Nt(O,rt){O.side===Oe?dt(i.CULL_FACE):Q(i.CULL_FACE);let pt=O.side===Dn;rt&&(pt=!pt),Ft(pt),O.blending===Lr&&O.transparent===!1?ie(_s):ie(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const yt=O.stencilWrite;o.setTest(yt),yt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Et(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function wt(O){O!==Kp?(Q(i.CULL_FACE),O!==C&&(O===Hu?i.cullFace(i.BACK):O===jp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),C=O}function fe(O){O!==P&&(N&&i.lineWidth(O),P=O)}function Et(O,rt,pt){O?(Q(i.POLYGON_OFFSET_FILL),(I!==rt||F!==pt)&&(i.polygonOffset(rt,pt),I=rt,F=pt)):dt(i.POLYGON_OFFSET_FILL)}function Wt(O){O?Q(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function Ue(O){O===void 0&&(O=i.TEXTURE0+B-1),W!==O&&(i.activeTexture(O),W=O)}function Ae(O,rt,pt){pt===void 0&&(W===null?pt=i.TEXTURE0+B-1:pt=W);let yt=q[pt];yt===void 0&&(yt={type:void 0,texture:void 0},q[pt]=yt),(yt.type!==O||yt.texture!==rt)&&(W!==pt&&(i.activeTexture(pt),W=pt),i.bindTexture(O,rt||Y[O]),yt.type=O,yt.texture=rt)}function D(){const O=q[W];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(O){ht.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ht.copy(O))}function zt(O){Pt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Pt.copy(O))}function Lt(O,rt){let pt=l.get(rt);pt===void 0&&(pt=new WeakMap,l.set(rt,pt));let yt=pt.get(O);yt===void 0&&(yt=i.getUniformBlockIndex(rt,O.name),pt.set(O,yt))}function it(O,rt){const yt=l.get(rt).get(O);c.get(rt)!==yt&&(i.uniformBlockBinding(rt,yt,O.__bindingPointIndex),c.set(rt,yt))}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,q={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,y=null,x=null,_=null,w=null,S=null,T=new ue(0,0,0),A=0,b=!1,M=null,C=null,P=null,I=null,F=null,ht.set(0,0,i.canvas.width,i.canvas.height),Pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:dt,bindFramebuffer:Tt,drawBuffers:mt,useProgram:Gt,setBlending:ie,setMaterial:Nt,setFlipSided:Ft,setCullFace:wt,setLineWidth:fe,setPolygonOffset:Et,setScissorTest:Wt,activeTexture:Ue,bindTexture:Ae,unbindTexture:D,compressedTexImage2D:E,compressedTexImage3D:$,texImage2D:Ct,texImage3D:ot,updateUBOMapping:Lt,uniformBlockBinding:it,texStorage2D:ft,texStorage3D:At,texSubImage2D:et,texSubImage3D:st,compressedTexSubImage2D:tt,compressedTexSubImage3D:Dt,scissor:vt,viewport:zt,reset:It}}function $_(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,E){return p?new OffscreenCanvas(D,E):Fo("canvas")}function v(D,E,$){let et=1;const st=Ae(D);if((st.width>$||st.height>$)&&(et=$/Math.max(st.width,st.height)),et<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const tt=Math.floor(et*st.width),Dt=Math.floor(et*st.height);u===void 0&&(u=g(tt,Dt));const ft=E?g(tt,Dt):u;return ft.width=tt,ft.height=Dt,ft.getContext("2d").drawImage(D,0,0,tt,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+tt+"x"+Dt+")."),ft}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),D;return D}function m(D){return D.generateMipmaps}function d(D){i.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(D,E,$,et,st=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let tt=E;if(E===i.RED&&($===i.FLOAT&&(tt=i.R32F),$===i.HALF_FLOAT&&(tt=i.R16F),$===i.UNSIGNED_BYTE&&(tt=i.R8)),E===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(tt=i.R8UI),$===i.UNSIGNED_SHORT&&(tt=i.R16UI),$===i.UNSIGNED_INT&&(tt=i.R32UI),$===i.BYTE&&(tt=i.R8I),$===i.SHORT&&(tt=i.R16I),$===i.INT&&(tt=i.R32I)),E===i.RG&&($===i.FLOAT&&(tt=i.RG32F),$===i.HALF_FLOAT&&(tt=i.RG16F),$===i.UNSIGNED_BYTE&&(tt=i.RG8)),E===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(tt=i.RG8UI),$===i.UNSIGNED_SHORT&&(tt=i.RG16UI),$===i.UNSIGNED_INT&&(tt=i.RG32UI),$===i.BYTE&&(tt=i.RG8I),$===i.SHORT&&(tt=i.RG16I),$===i.INT&&(tt=i.RG32I)),E===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),$===i.UNSIGNED_INT&&(tt=i.RGB32UI),$===i.BYTE&&(tt=i.RGB8I),$===i.SHORT&&(tt=i.RGB16I),$===i.INT&&(tt=i.RGB32I)),E===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),$===i.UNSIGNED_INT&&(tt=i.RGBA32UI),$===i.BYTE&&(tt=i.RGBA8I),$===i.SHORT&&(tt=i.RGBA16I),$===i.INT&&(tt=i.RGBA32I)),E===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),E===i.RGBA){const Dt=st?ko:oe.getTransfer(et);$===i.FLOAT&&(tt=i.RGBA32F),$===i.HALF_FLOAT&&(tt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(tt=Dt===me?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(D,E){let $;return D?E===null||E===qs||E===wa?$=i.DEPTH24_STENCIL8:E===yi?$=i.DEPTH32F_STENCIL8:E===ba&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===qs||E===wa?$=i.DEPTH_COMPONENT24:E===yi?$=i.DEPTH_COMPONENT32F:E===ba&&($=i.DEPTH_COMPONENT16),$}function w(D,E){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Vn&&D.minFilter!==ui?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function S(D){const E=D.target;E.removeEventListener("dispose",S),A(E),E.isVideoTexture&&h.delete(E)}function T(D){const E=D.target;E.removeEventListener("dispose",T),M(E)}function A(D){const E=n.get(D);if(E.__webglInit===void 0)return;const $=D.source,et=f.get($);if(et){const st=et[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&b(D),Object.keys(et).length===0&&f.delete($)}n.remove(D)}function b(D){const E=n.get(D);i.deleteTexture(E.__webglTexture);const $=D.source,et=f.get($);delete et[E.__cacheKey],a.memory.textures--}function M(D){const E=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let st=0;st<E.__webglFramebuffer[et].length;st++)i.deleteFramebuffer(E.__webglFramebuffer[et][st]);else i.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)i.deleteFramebuffer(E.__webglFramebuffer[et]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const $=D.textures;for(let et=0,st=$.length;et<st;et++){const tt=n.get($[et]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove($[et])}n.remove(D)}let C=0;function P(){C=0}function I(){const D=C;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function F(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function B(D,E){const $=n.get(D);if(D.isVideoTexture&&Wt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){const et=D.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y($,D,E);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+E)}function N(D,E){const $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){Y($,D,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+E)}function z(D,E){const $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){Y($,D,E);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+E)}function k(D,E){const $=n.get(D);if(D.version>0&&$.__version!==D.version){Q($,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+E)}const W={[Ic]:i.REPEAT,[ms]:i.CLAMP_TO_EDGE,[Uc]:i.MIRRORED_REPEAT},q={[Vn]:i.NEAREST,[Em]:i.NEAREST_MIPMAP_NEAREST,[Ya]:i.NEAREST_MIPMAP_LINEAR,[ui]:i.LINEAR,[_l]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},J={[Pm]:i.NEVER,[Nm]:i.ALWAYS,[Lm]:i.LESS,[t0]:i.LEQUAL,[Dm]:i.EQUAL,[km]:i.GEQUAL,[Im]:i.GREATER,[Um]:i.NOTEQUAL};function ut(D,E){if(E.type===yi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ui||E.magFilter===_l||E.magFilter===Ya||E.magFilter===$i||E.minFilter===ui||E.minFilter===_l||E.minFilter===Ya||E.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,W[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,W[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,W[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,q[E.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,q[E.minFilter]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,J[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Vn||E.minFilter!==Ya&&E.minFilter!==$i||E.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ht(D,E){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",S));const et=E.source;let st=f.get(et);st===void 0&&(st={},f.set(et,st));const tt=F(E);if(tt!==D.__cacheKey){st[tt]===void 0&&(st[tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),st[tt].usedTimes++;const Dt=st[D.__cacheKey];Dt!==void 0&&(st[D.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(E)),D.__cacheKey=tt,D.__webglTexture=st[tt].texture}return $}function Pt(D,E,$){return Math.floor(Math.floor(D/$)/E)}function _t(D,E,$,et){const tt=D.updateRanges;if(tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,$,et,E.data);else{tt.sort((ot,vt)=>ot.start-vt.start);let Dt=0;for(let ot=1;ot<tt.length;ot++){const vt=tt[Dt],zt=tt[ot],Lt=vt.start+vt.count,it=Pt(zt.start,E.width,4),It=Pt(vt.start,E.width,4);zt.start<=Lt+1&&it===It&&Pt(zt.start+zt.count-1,E.width,4)===it?vt.count=Math.max(vt.count,zt.start+zt.count-vt.start):(++Dt,tt[Dt]=zt)}tt.length=Dt+1;const ft=i.getParameter(i.UNPACK_ROW_LENGTH),At=i.getParameter(i.UNPACK_SKIP_PIXELS),Ct=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let ot=0,vt=tt.length;ot<vt;ot++){const zt=tt[ot],Lt=Math.floor(zt.start/4),it=Math.ceil(zt.count/4),It=Lt%E.width,O=Math.floor(Lt/E.width),rt=it,pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,It),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,It,O,rt,pt,$,et,E.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ft),i.pixelStorei(i.UNPACK_SKIP_PIXELS,At),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function Y(D,E,$){let et=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=i.TEXTURE_3D);const st=ht(D,E),tt=E.source;e.bindTexture(et,D.__webglTexture,i.TEXTURE0+$);const Dt=n.get(tt);if(tt.version!==Dt.__version||st===!0){e.activeTexture(i.TEXTURE0+$);const ft=oe.getPrimaries(oe.workingColorSpace),At=E.colorSpace===ps?null:oe.getPrimaries(E.colorSpace),Ct=E.colorSpace===ps||ft===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let ot=v(E.image,!1,s.maxTextureSize);ot=Ue(E,ot);const vt=r.convert(E.format,E.colorSpace),zt=r.convert(E.type);let Lt=x(E.internalFormat,vt,zt,E.colorSpace,E.isVideoTexture);ut(et,E);let it;const It=E.mipmaps,O=E.isVideoTexture!==!0,rt=Dt.__version===void 0||st===!0,pt=tt.dataReady,yt=w(E,ot);if(E.isDepthTexture)Lt=_(E.format===Ea,E.type),rt&&(O?e.texStorage2D(i.TEXTURE_2D,1,Lt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Lt,ot.width,ot.height,0,vt,zt,null));else if(E.isDataTexture)if(It.length>0){O&&rt&&e.texStorage2D(i.TEXTURE_2D,yt,Lt,It[0].width,It[0].height);for(let at=0,nt=It.length;at<nt;at++)it=It[at],O?pt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,it.width,it.height,vt,zt,it.data):e.texImage2D(i.TEXTURE_2D,at,Lt,it.width,it.height,0,vt,zt,it.data);E.generateMipmaps=!1}else O?(rt&&e.texStorage2D(i.TEXTURE_2D,yt,Lt,ot.width,ot.height),pt&&_t(E,ot,vt,zt)):e.texImage2D(i.TEXTURE_2D,0,Lt,ot.width,ot.height,0,vt,zt,ot.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){O&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Lt,It[0].width,It[0].height,ot.depth);for(let at=0,nt=It.length;at<nt;at++)if(it=It[at],E.format!==ei)if(vt!==null)if(O){if(pt)if(E.layerUpdates.size>0){const Mt=hf(it.width,it.height,E.format,E.type);for(const Vt of E.layerUpdates){const Me=it.data.subarray(Vt*Mt/it.data.BYTES_PER_ELEMENT,(Vt+1)*Mt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Vt,it.width,it.height,1,vt,Me)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,it.width,it.height,ot.depth,vt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,Lt,it.width,it.height,ot.depth,0,it.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,it.width,it.height,ot.depth,vt,zt,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,Lt,it.width,it.height,ot.depth,0,vt,zt,it.data)}else{O&&rt&&e.texStorage2D(i.TEXTURE_2D,yt,Lt,It[0].width,It[0].height);for(let at=0,nt=It.length;at<nt;at++)it=It[at],E.format!==ei?vt!==null?O?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,it.width,it.height,vt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,at,Lt,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?pt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,it.width,it.height,vt,zt,it.data):e.texImage2D(i.TEXTURE_2D,at,Lt,it.width,it.height,0,vt,zt,it.data)}else if(E.isDataArrayTexture)if(O){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Lt,ot.width,ot.height,ot.depth),pt)if(E.layerUpdates.size>0){const at=hf(ot.width,ot.height,E.format,E.type);for(const nt of E.layerUpdates){const Mt=ot.data.subarray(nt*at/ot.data.BYTES_PER_ELEMENT,(nt+1)*at/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ot.width,ot.height,1,vt,zt,Mt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,vt,zt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,ot.width,ot.height,ot.depth,0,vt,zt,ot.data);else if(E.isData3DTexture)O?(rt&&e.texStorage3D(i.TEXTURE_3D,yt,Lt,ot.width,ot.height,ot.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,vt,zt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,ot.width,ot.height,ot.depth,0,vt,zt,ot.data);else if(E.isFramebufferTexture){if(rt)if(O)e.texStorage2D(i.TEXTURE_2D,yt,Lt,ot.width,ot.height);else{let at=ot.width,nt=ot.height;for(let Mt=0;Mt<yt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Lt,at,nt,0,vt,zt,null),at>>=1,nt>>=1}}else if(It.length>0){if(O&&rt){const at=Ae(It[0]);e.texStorage2D(i.TEXTURE_2D,yt,Lt,at.width,at.height)}for(let at=0,nt=It.length;at<nt;at++)it=It[at],O?pt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,vt,zt,it):e.texImage2D(i.TEXTURE_2D,at,Lt,vt,zt,it);E.generateMipmaps=!1}else if(O){if(rt){const at=Ae(ot);e.texStorage2D(i.TEXTURE_2D,yt,Lt,at.width,at.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,zt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Lt,vt,zt,ot);m(E)&&d(et),Dt.__version=tt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Q(D,E,$){if(E.image.length!==6)return;const et=ht(D,E),st=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+$);const tt=n.get(st);if(st.version!==tt.__version||et===!0){e.activeTexture(i.TEXTURE0+$);const Dt=oe.getPrimaries(oe.workingColorSpace),ft=E.colorSpace===ps?null:oe.getPrimaries(E.colorSpace),At=E.colorSpace===ps||Dt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Ct=E.isCompressedTexture||E.image[0].isCompressedTexture,ot=E.image[0]&&E.image[0].isDataTexture,vt=[];for(let nt=0;nt<6;nt++)!Ct&&!ot?vt[nt]=v(E.image[nt],!0,s.maxCubemapSize):vt[nt]=ot?E.image[nt].image:E.image[nt],vt[nt]=Ue(E,vt[nt]);const zt=vt[0],Lt=r.convert(E.format,E.colorSpace),it=r.convert(E.type),It=x(E.internalFormat,Lt,it,E.colorSpace),O=E.isVideoTexture!==!0,rt=tt.__version===void 0||et===!0,pt=st.dataReady;let yt=w(E,zt);ut(i.TEXTURE_CUBE_MAP,E);let at;if(Ct){O&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,It,zt.width,zt.height);for(let nt=0;nt<6;nt++){at=vt[nt].mipmaps;for(let Mt=0;Mt<at.length;Mt++){const Vt=at[Mt];E.format!==ei?Lt!==null?O?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,0,0,Vt.width,Vt.height,Lt,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,It,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,0,0,Vt.width,Vt.height,Lt,it,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,It,Vt.width,Vt.height,0,Lt,it,Vt.data)}}}else{if(at=E.mipmaps,O&&rt){at.length>0&&yt++;const nt=Ae(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,It,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ot){O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,vt[nt].width,vt[nt].height,Lt,it,vt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,It,vt[nt].width,vt[nt].height,0,Lt,it,vt[nt].data);for(let Mt=0;Mt<at.length;Mt++){const Me=at[Mt].image[nt].image;O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,0,0,Me.width,Me.height,Lt,it,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,It,Me.width,Me.height,0,Lt,it,Me.data)}}else{O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Lt,it,vt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,It,Lt,it,vt[nt]);for(let Mt=0;Mt<at.length;Mt++){const Vt=at[Mt];O?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,0,0,Lt,it,Vt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,It,Lt,it,Vt.image[nt])}}}m(E)&&d(i.TEXTURE_CUBE_MAP),tt.__version=st.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function dt(D,E,$,et,st,tt){const Dt=r.convert($.format,$.colorSpace),ft=r.convert($.type),At=x($.internalFormat,Dt,ft,$.colorSpace),Ct=n.get(E),ot=n.get($);if(ot.__renderTarget=E,!Ct.__hasExternalTextures){const vt=Math.max(1,E.width>>tt),zt=Math.max(1,E.height>>tt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,tt,At,vt,zt,E.depth,0,Dt,ft,null):e.texImage2D(st,tt,At,vt,zt,0,Dt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Et(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,st,ot.__webglTexture,0,fe(E)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,st,ot.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(D,E,$){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){const et=E.depthTexture,st=et&&et.isDepthTexture?et.type:null,tt=_(E.stencilBuffer,st),Dt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=fe(E);Et(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,tt,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,tt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,tt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,D)}else{const et=E.textures;for(let st=0;st<et.length;st++){const tt=et[st],Dt=r.convert(tt.format,tt.colorSpace),ft=r.convert(tt.type),At=x(tt.internalFormat,Dt,ft,tt.colorSpace),Ct=fe(E);$&&Et(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,At,E.width,E.height):Et(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,At,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,At,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(E.depthTexture);et.__renderTarget=E,(!et.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);const st=et.__webglTexture,tt=fe(E);if(E.depthTexture.format===Sa)Et(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(E.depthTexture.format===Ea)Et(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Gt(D){const E=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const et=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){const st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",st)};et.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=et}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const et=D.texture.mipmaps;et&&et.length>0?mt(E.__webglFramebuffer[0],D):mt(E.__webglFramebuffer,D)}else if($){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=i.createRenderbuffer(),Tt(E.__webglDepthbuffer[et],D,!1);else{const st=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=E.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,tt)}}else{const et=D.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Tt(E.__webglDepthbuffer,D,!1);else{const st=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(D,E,$){const et=n.get(D);E!==void 0&&dt(et.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Gt(D)}function U(D){const E=D.texture,$=n.get(D),et=n.get(E);D.addEventListener("dispose",T);const st=D.textures,tt=D.isWebGLCubeRenderTarget===!0,Dt=st.length>1;if(Dt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=E.version,a.memory.textures++),tt){$.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[ft]=[];for(let At=0;At<E.mipmaps.length;At++)$.__webglFramebuffer[ft][At]=i.createFramebuffer()}else $.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let ft=0;ft<E.mipmaps.length;ft++)$.__webglFramebuffer[ft]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let ft=0,At=st.length;ft<At;ft++){const Ct=n.get(st[ft]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Et(D)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ft=0;ft<st.length;ft++){const At=st[ft];$.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ft]);const Ct=r.convert(At.format,At.colorSpace),ot=r.convert(At.type),vt=x(At.internalFormat,Ct,ot,At.colorSpace,D.isXRRenderTarget===!0),zt=fe(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,vt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,$.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt($.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),ut(i.TEXTURE_CUBE_MAP,E);for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0)for(let At=0;At<E.mipmaps.length;At++)dt($.__webglFramebuffer[ft][At],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At);else dt($.__webglFramebuffer[ft],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(E)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let ft=0,At=st.length;ft<At;ft++){const Ct=st[ft],ot=n.get(Ct);let vt=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(vt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,ot.__webglTexture),ut(vt,Ct),dt($.__webglFramebuffer,D,Ct,i.COLOR_ATTACHMENT0+ft,vt,0),m(Ct)&&d(vt)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ft=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,et.__webglTexture),ut(ft,E),E.mipmaps&&E.mipmaps.length>0)for(let At=0;At<E.mipmaps.length;At++)dt($.__webglFramebuffer[At],D,E,i.COLOR_ATTACHMENT0,ft,At);else dt($.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,ft,0);m(E)&&d(ft),e.unbindTexture()}D.depthBuffer&&Gt(D)}function ie(D){const E=D.textures;for(let $=0,et=E.length;$<et;$++){const st=E[$];if(m(st)){const tt=y(D),Dt=n.get(st).__webglTexture;e.bindTexture(tt,Dt),d(tt),e.unbindTexture()}}}const Nt=[],Ft=[];function wt(D){if(D.samples>0){if(Et(D)===!1){const E=D.textures,$=D.width,et=D.height;let st=i.COLOR_BUFFER_BIT;const tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(D),ft=E.length>1;if(ft)for(let Ct=0;Ct<E.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const At=D.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ct=0;Ct<E.length;Ct++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const ot=n.get(E[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,$,et,0,0,$,et,st,i.NEAREST),c===!0&&(Nt.length=0,Ft.length=0,Nt.push(i.COLOR_ATTACHMENT0+Ct),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Nt.push(tt),Ft.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ft)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Ct=0;Ct<E.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const ot=n.get(E[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function fe(D){return Math.min(s.maxSamples,D.samples)}function Et(D){const E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Wt(D){const E=a.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Ue(D,E){const $=D.colorSpace,et=D.format,st=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==Xs&&$!==ps&&(oe.getTransfer($)===me?(et!==ei||st!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function Ae(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=P,this.setTexture2D=B,this.setTexture2DArray=N,this.setTexture3D=z,this.setTextureCube=k,this.rebindTextures=ne,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Et}function q_(i,t){function e(n,s=ps){let r;const a=oe.getTransfer(s);if(n===Ji)return i.UNSIGNED_BYTE;if(n===zh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qd)return i.BYTE;if(n===Xd)return i.SHORT;if(n===ba)return i.UNSIGNED_SHORT;if(n===Oh)return i.INT;if(n===qs)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===Ua)return i.HALF_FLOAT;if(n===jd)return i.ALPHA;if(n===Zd)return i.RGB;if(n===ei)return i.RGBA;if(n===Sa)return i.DEPTH_COMPONENT;if(n===Ea)return i.DEPTH_STENCIL;if(n===Jd)return i.RED;if(n===Hh)return i.RED_INTEGER;if(n===Qd)return i.RG;if(n===Gh)return i.RG_INTEGER;if(n===Vh)return i.RGBA_INTEGER;if(n===Eo||n===To||n===Ao||n===Ro)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kc||n===Nc||n===Fc||n===Oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===Bc||n===Hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zc||n===Bc)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Gc||n===Vc||n===Wc||n===$c||n===qc||n===Xc||n===Yc||n===Kc||n===jc||n===Zc||n===Jc||n===Qc||n===th||n===eh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$c)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===th)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eh)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nh||n===ih||n===sh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===nh)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rh||n===ah||n===oh||n===lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const X_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y_=`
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

}`;class K_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new f0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ts({vertexShader:X_,fragmentShader:Y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new jr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class j_ extends Xr{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",m=new K_,d={},y=e.getContextAttributes();let x=null,_=null;const w=[],S=[],T=new qt;let A=null;const b=new Hn;b.viewport=new le;const M=new Hn;M.viewport=new le;const C=[b,M],P=new vg;let I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=w[Y];return Q===void 0&&(Q=new Gl,w[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=w[Y];return Q===void 0&&(Q=new Gl,w[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=w[Y];return Q===void 0&&(Q=new Gl,w[Y]=Q),Q.getHandSpace()};function B(Y){const Q=S.indexOf(Y.inputSource);if(Q===-1)return;const dt=w[Q];dt!==void 0&&(dt.update(Y.inputSource,Y.frame,l||a),dt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<w.length;Y++){const Q=S[Y];Q!==null&&(S[Y]=null,w[Y].disconnect(Q))}I=null,F=null,m.reset();for(const Y in d)delete d[Y];t.setRenderTarget(x),p=null,f=null,u=null,s=null,_=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",N),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Tt=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=y.stencil?Ea:Sa,Tt=y.stencil?wa:qs);const Gt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ys(f.textureWidth,f.textureHeight,{format:ei,type:Ji,depthTexture:new u0(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const dt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Ys(p.framebufferWidth,p.framebufferHeight,{format:ei,type:Ji,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(Y){for(let Q=0;Q<Y.removed.length;Q++){const dt=Y.removed[Q],Tt=S.indexOf(dt);Tt>=0&&(S[Tt]=null,w[Tt].disconnect(dt))}for(let Q=0;Q<Y.added.length;Q++){const dt=Y.added[Q];let Tt=S.indexOf(dt);if(Tt===-1){for(let Gt=0;Gt<w.length;Gt++)if(Gt>=S.length){S.push(dt),Tt=Gt;break}else if(S[Gt]===null){S[Gt]=dt,Tt=Gt;break}if(Tt===-1)break}const mt=w[Tt];mt&&mt.connect(dt)}}const k=new V,W=new V;function q(Y,Q,dt){k.setFromMatrixPosition(Q.matrixWorld),W.setFromMatrixPosition(dt.matrixWorld);const Tt=k.distanceTo(W),mt=Q.projectionMatrix.elements,Gt=dt.projectionMatrix.elements,ne=mt[14]/(mt[10]-1),U=mt[14]/(mt[10]+1),ie=(mt[9]+1)/mt[5],Nt=(mt[9]-1)/mt[5],Ft=(mt[8]-1)/mt[0],wt=(Gt[8]+1)/Gt[0],fe=ne*Ft,Et=ne*wt,Wt=Tt/(-Ft+wt),Ue=Wt*-Ft;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ue),Y.translateZ(Wt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),mt[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ae=ne+Wt,D=U+Wt,E=fe-Ue,$=Et+(Tt-Ue),et=ie*U/D*Ae,st=Nt*U/D*Ae;Y.projectionMatrix.makePerspective(E,$,et,st,Ae,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Q=Y.near,dt=Y.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),P.near=M.near=b.near=Q,P.far=M.far=b.far=dt,(I!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),I=P.near,F=P.far),P.layers.mask=Y.layers.mask|6,b.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;const Tt=Y.parent,mt=P.cameras;J(P,Tt);for(let Gt=0;Gt<mt.length;Gt++)J(mt[Gt],Tt);mt.length===2?q(P,b,M):P.projectionMatrix.copy(b.projectionMatrix),ut(Y,P,Tt)};function ut(Y,Q,dt){dt===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(dt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ch*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Y){return d[Y]};let ht=null;function Pt(Y,Q){if(h=Q.getViewerPose(l||a),g=Q,h!==null){const dt=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Tt=!1;dt.length!==P.cameras.length&&(P.cameras.length=0,Tt=!0);for(let U=0;U<dt.length;U++){const ie=dt[U];let Nt=null;if(p!==null)Nt=p.getViewport(ie);else{const wt=u.getViewSubImage(f,ie);Nt=wt.viewport,U===0&&(t.setRenderTargetTextures(_,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(_))}let Ft=C[U];Ft===void 0&&(Ft=new Hn,Ft.layers.enable(U),Ft.viewport=new le,C[U]=Ft),Ft.matrix.fromArray(ie.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(ie.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),U===0&&(P.matrix.copy(Ft.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Tt===!0&&P.cameras.push(Ft)}const mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const U=u.getDepthInformation(dt[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<dt.length;U++){const ie=dt[U].camera;if(ie){let Nt=d[ie];Nt||(Nt=new f0,d[ie]=Nt);const Ft=u.getCameraImage(ie);Nt.sourceTexture=Ft}}}}for(let dt=0;dt<w.length;dt++){const Tt=S[dt],mt=w[dt];Tt!==null&&mt!==void 0&&mt.update(Tt,Q,l||a)}ht&&ht(Y,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const _t=new d0;_t.setAnimationLoop(Pt),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}}const Ds=new Qi,Z_=new He;function J_(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,o0(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,x,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,y,x):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Dn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Dn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const y=t.get(d),x=y.envMap,_=y.envMapRotation;x&&(m.envMap.value=x,Ds.copy(_),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),m.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(Ds)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,y,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=x*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Dn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q_(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function l(y,x){let _=s[y.id];_===void 0&&(g(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));const w=x.program;n.updateUBOMapping(y,w);const S=t.render.frame;r[y.id]!==S&&(f(y),r[y.id]=S)}function h(y){const x=u();y.__bindingPointIndex=x;const _=i.createBuffer(),w=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const x=s[y.id],_=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,T=_.length;S<T;S++){const A=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,M=A.length;b<M;b++){const C=A[b];if(p(C,S,b,w)===!0){const P=C.__offset,I=Array.isArray(C.value)?C.value:[C.value];let F=0;for(let B=0;B<I.length;B++){const N=I[B],z=v(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,P+F,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,F),F+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,x,_,w){const S=y.value,T=x+"_"+_;if(w[T]===void 0)return typeof S=="number"||typeof S=="boolean"?w[T]=S:w[T]=S.clone(),!0;{const A=w[T];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return w[T]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(y){const x=y.uniforms;let _=0;const w=16;for(let T=0,A=x.length;T<A;T++){const b=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,C=b.length;M<C;M++){const P=b[M],I=Array.isArray(P.value)?P.value:[P.value];for(let F=0,B=I.length;F<B;F++){const N=I[F],z=v(N),k=_%w,W=k%z.boundary,q=k+W;_+=W,q!==0&&w-q<z.storage&&(_+=w-q),P.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=z.storage}}}const S=_%w;return S>0&&(_+=w-S),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}class tM{constructor(t={}){const{canvas:e=Om(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,d=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let w=!1;this._outputColorSpace=An;let S=0,T=0,A=null,b=-1,M=null;const C=new le,P=new le;let I=null;const F=new ue(0);let B=0,N=e.width,z=e.height,k=1,W=null,q=null;const J=new le(0,0,N,z),ut=new le(0,0,N,z);let ht=!1;const Pt=new h0;let _t=!1,Y=!1;const Q=new He,dt=new V,Tt=new le,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function ne(){return A===null?k:1}let U=n;function ie(R,H){return e.getContext(R,H)}try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fh}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",at,!1),U===null){const H="webgl2";if(U=ie(H,R),U===null)throw ie(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Nt,Ft,wt,fe,Et,Wt,Ue,Ae,D,E,$,et,st,tt,Dt,ft,At,Ct,ot,vt,zt,Lt,it,It;function O(){Nt=new hx(U),Nt.init(),Lt=new q_(U,Nt),Ft=new ix(U,Nt,t,Lt),wt=new W_(U,Nt),Ft.reversedDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),fe=new dx(U),Et=new L_,Wt=new $_(U,Nt,wt,Et,Ft,Lt,fe),Ue=new rx(_),Ae=new cx(_),D=new _g(U),it=new ex(U,D),E=new ux(U,D,fe,it),$=new mx(U,E,D,fe),ot=new px(U,Ft,Wt),ft=new sx(Et),et=new P_(_,Ue,Ae,Nt,Ft,it,ft),st=new J_(_,Et),tt=new I_,Dt=new z_(Nt),Ct=new tx(_,Ue,Ae,wt,$,p,c),At=new G_(_,$,Ft),It=new Q_(U,fe,Ft,wt),vt=new nx(U,Nt,fe),zt=new fx(U,Nt,fe),fe.programs=et.programs,_.capabilities=Ft,_.extensions=Nt,_.properties=Et,_.renderLists=tt,_.shadowMap=At,_.state=wt,_.info=fe}O();const rt=new j_(_,U);this.xr=rt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=Nt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Nt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(N,z,!1))},this.getSize=function(R){return R.set(N,z)},this.setSize=function(R,H,K=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,z=H,e.width=Math.floor(R*k),e.height=Math.floor(H*k),K===!0&&(e.style.width=R+"px",e.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(N*k,z*k).floor()},this.setDrawingBufferSize=function(R,H,K){N=R,z=H,k=K,e.width=Math.floor(R*K),e.height=Math.floor(H*K),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(J)},this.setViewport=function(R,H,K,j){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,H,K,j),wt.viewport(C.copy(J).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(ut)},this.setScissor=function(R,H,K,j){R.isVector4?ut.set(R.x,R.y,R.z,R.w):ut.set(R,H,K,j),wt.scissor(P.copy(ut).multiplyScalar(k).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(R){wt.setScissorTest(ht=R)},this.setOpaqueSort=function(R){W=R},this.setTransparentSort=function(R){q=R},this.getClearColor=function(R){return R.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,K=!0){let j=0;if(R){let G=!1;if(A!==null){const lt=A.texture.format;G=lt===Vh||lt===Gh||lt===Hh}if(G){const lt=A.texture.type,xt=lt===Ji||lt===qs||lt===ba||lt===wa||lt===zh||lt===Bh,Rt=Ct.getClearColor(),bt=Ct.getClearAlpha(),Bt=Rt.r,Ht=Rt.g,kt=Rt.b;xt?(g[0]=Bt,g[1]=Ht,g[2]=kt,g[3]=bt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Bt,v[1]=Ht,v[2]=kt,v[3]=bt,U.clearBufferiv(U.COLOR,0,v))}else j|=U.COLOR_BUFFER_BIT}H&&(j|=U.DEPTH_BUFFER_BIT),K&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Ct.dispose(),tt.dispose(),Dt.dispose(),Et.dispose(),Ue.dispose(),Ae.dispose(),$.dispose(),it.dispose(),It.dispose(),et.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",pi),rt.removeEventListener("sessionend",ku),Es.stop()};function pt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const R=fe.autoReset,H=At.enabled,K=At.autoUpdate,j=At.needsUpdate,G=At.type;O(),fe.autoReset=R,At.enabled=H,At.autoUpdate=K,At.needsUpdate=j,At.type=G}function at(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function nt(R){const H=R.target;H.removeEventListener("dispose",nt),Mt(H)}function Mt(R){Vt(R),Et.remove(R)}function Vt(R){const H=Et.get(R).programs;H!==void 0&&(H.forEach(function(K){et.releaseProgram(K)}),R.isShaderMaterial&&et.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,K,j,G,lt){H===null&&(H=mt);const xt=G.isMesh&&G.matrixWorld.determinant()<0,Rt=Vp(R,H,K,j,G);wt.setMaterial(j,xt);let bt=K.index,Bt=1;if(j.wireframe===!0){if(bt=E.getWireframeAttribute(K),bt===void 0)return;Bt=2}const Ht=K.drawRange,kt=K.attributes.position;let Zt=Ht.start*Bt,pe=(Ht.start+Ht.count)*Bt;lt!==null&&(Zt=Math.max(Zt,lt.start*Bt),pe=Math.min(pe,(lt.start+lt.count)*Bt)),bt!==null?(Zt=Math.max(Zt,0),pe=Math.min(pe,bt.count)):kt!=null&&(Zt=Math.max(Zt,0),pe=Math.min(pe,kt.count));const ke=pe-Zt;if(ke<0||ke===1/0)return;it.setup(G,j,Rt,K,bt);let we,ve=vt;if(bt!==null&&(we=D.get(bt),ve=zt,ve.setIndex(we)),G.isMesh)j.wireframe===!0?(wt.setLineWidth(j.wireframeLinewidth*ne()),ve.setMode(U.LINES)):ve.setMode(U.TRIANGLES);else if(G.isLine){let Ot=j.linewidth;Ot===void 0&&(Ot=1),wt.setLineWidth(Ot*ne()),G.isLineSegments?ve.setMode(U.LINES):G.isLineLoop?ve.setMode(U.LINE_LOOP):ve.setMode(U.LINE_STRIP)}else G.isPoints?ve.setMode(U.POINTS):G.isSprite&&ve.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Ta("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))ve.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ot=G._multiDrawStarts,Re=G._multiDrawCounts,ae=G._multiDrawCount,Un=bt?D.get(bt).bytesPerElement:1,er=Et.get(j).currentProgram.getUniforms();for(let kn=0;kn<ae;kn++)er.setValue(U,"_gl_DrawID",kn),ve.render(Ot[kn]/Un,Re[kn])}else if(G.isInstancedMesh)ve.renderInstances(Zt,ke,G.count);else if(K.isInstancedBufferGeometry){const Ot=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Re=Math.min(K.instanceCount,Ot);ve.renderInstances(Zt,ke,Re)}else ve.render(Zt,ke)};function Me(R,H,K){R.transparent===!0&&R.side===Oe&&R.forceSinglePass===!1?(R.side=Dn,R.needsUpdate=!0,Xa(R,H,K),R.side=Ci,R.needsUpdate=!0,Xa(R,H,K),R.side=Oe):Xa(R,H,K)}this.compile=function(R,H,K=null){K===null&&(K=R),d=Dt.get(K),d.init(H),x.push(d),K.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),R!==K&&R.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),d.setupLights();const j=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const lt=G.material;if(lt)if(Array.isArray(lt))for(let xt=0;xt<lt.length;xt++){const Rt=lt[xt];Me(Rt,K,G),j.add(Rt)}else Me(lt,K,G),j.add(lt)}),d=x.pop(),j},this.compileAsync=function(R,H,K=null){const j=this.compile(R,H,K);return new Promise(G=>{function lt(){if(j.forEach(function(xt){Et.get(xt).currentProgram.isReady()&&j.delete(xt)}),j.size===0){G(R);return}setTimeout(lt,10)}Nt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let ce=null;function Di(R){ce&&ce(R)}function pi(){Es.stop()}function ku(){Es.start()}const Es=new d0;Es.setAnimationLoop(Di),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(R){ce=R,rt.setAnimationLoop(R),R===null?Es.stop():Es.start()},rt.addEventListener("sessionstart",pi),rt.addEventListener("sessionend",ku),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(H),H=rt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,H,A),d=Dt.get(R,x.length),d.init(H),x.push(d),Q.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Pt.setFromProjectionMatrix(Q,bi,H.reversedDepth),Y=this.localClippingEnabled,_t=ft.init(this.clippingPlanes,Y),m=tt.get(R,y.length),m.init(),y.push(m),rt.enabled===!0&&rt.isPresenting===!0){const lt=_.xr.getDepthSensingMesh();lt!==null&&vl(lt,H,-1/0,_.sortObjects)}vl(R,H,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(W,q),Gt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Gt&&Ct.addToRenderList(m,R),this.info.render.frame++,_t===!0&&ft.beginShadows();const K=d.state.shadowsArray;At.render(K,R,H),_t===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,G=m.transmissive;if(d.setupLights(),H.isArrayCamera){const lt=H.cameras;if(G.length>0)for(let xt=0,Rt=lt.length;xt<Rt;xt++){const bt=lt[xt];Fu(j,G,R,bt)}Gt&&Ct.render(R);for(let xt=0,Rt=lt.length;xt<Rt;xt++){const bt=lt[xt];Nu(m,R,bt,bt.viewport)}}else G.length>0&&Fu(j,G,R,H),Gt&&Ct.render(R),Nu(m,R,H);A!==null&&T===0&&(Wt.updateMultisampleRenderTarget(A),Wt.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(_,R,H),it.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(d=x[x.length-1],_t===!0&&ft.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function vl(R,H,K,j){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Pt.intersectsSprite(R)){j&&Tt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Q);const xt=$.update(R),Rt=R.material;Rt.visible&&m.push(R,xt,Rt,K,Tt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Pt.intersectsObject(R))){const xt=$.update(R),Rt=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Tt.copy(R.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Tt.copy(xt.boundingSphere.center)),Tt.applyMatrix4(R.matrixWorld).applyMatrix4(Q)),Array.isArray(Rt)){const bt=xt.groups;for(let Bt=0,Ht=bt.length;Bt<Ht;Bt++){const kt=bt[Bt],Zt=Rt[kt.materialIndex];Zt&&Zt.visible&&m.push(R,xt,Zt,K,Tt.z,kt)}}else Rt.visible&&m.push(R,xt,Rt,K,Tt.z,null)}}const lt=R.children;for(let xt=0,Rt=lt.length;xt<Rt;xt++)vl(lt[xt],H,K,j)}function Nu(R,H,K,j){const G=R.opaque,lt=R.transmissive,xt=R.transparent;d.setupLightsView(K),_t===!0&&ft.setGlobalState(_.clippingPlanes,K),j&&wt.viewport(C.copy(j)),G.length>0&&qa(G,H,K),lt.length>0&&qa(lt,H,K),xt.length>0&&qa(xt,H,K),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Fu(R,H,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[j.id]===void 0&&(d.state.transmissionRenderTarget[j.id]=new Ys(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?Ua:Ji,minFilter:$i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const lt=d.state.transmissionRenderTarget[j.id],xt=j.viewport||C;lt.setSize(xt.z*_.transmissionResolutionScale,xt.w*_.transmissionResolutionScale);const Rt=_.getRenderTarget(),bt=_.getActiveCubeFace(),Bt=_.getActiveMipmapLevel();_.setRenderTarget(lt),_.getClearColor(F),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),Gt&&Ct.render(K);const Ht=_.toneMapping;_.toneMapping=Ms;const kt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),d.setupLightsView(j),_t===!0&&ft.setGlobalState(_.clippingPlanes,j),qa(R,K,j),Wt.updateMultisampleRenderTarget(lt),Wt.updateRenderTargetMipmap(lt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let pe=0,ke=H.length;pe<ke;pe++){const we=H[pe],ve=we.object,Ot=we.geometry,Re=we.material,ae=we.group;if(Re.side===Oe&&ve.layers.test(j.layers)){const Un=Re.side;Re.side=Dn,Re.needsUpdate=!0,Ou(ve,K,j,Ot,Re,ae),Re.side=Un,Re.needsUpdate=!0,Zt=!0}}Zt===!0&&(Wt.updateMultisampleRenderTarget(lt),Wt.updateRenderTargetMipmap(lt))}_.setRenderTarget(Rt,bt,Bt),_.setClearColor(F,B),kt!==void 0&&(j.viewport=kt),_.toneMapping=Ht}function qa(R,H,K){const j=H.isScene===!0?H.overrideMaterial:null;for(let G=0,lt=R.length;G<lt;G++){const xt=R[G],Rt=xt.object,bt=xt.geometry,Bt=xt.group;let Ht=xt.material;Ht.allowOverride===!0&&j!==null&&(Ht=j),Rt.layers.test(K.layers)&&Ou(Rt,H,K,bt,Ht,Bt)}}function Ou(R,H,K,j,G,lt){R.onBeforeRender(_,H,K,j,G,lt),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(_,H,K,j,R,lt),G.transparent===!0&&G.side===Oe&&G.forceSinglePass===!1?(G.side=Dn,G.needsUpdate=!0,_.renderBufferDirect(K,H,j,G,R,lt),G.side=Ci,G.needsUpdate=!0,_.renderBufferDirect(K,H,j,G,R,lt),G.side=Oe):_.renderBufferDirect(K,H,j,G,R,lt),R.onAfterRender(_,H,K,j,G,lt)}function Xa(R,H,K){H.isScene!==!0&&(H=mt);const j=Et.get(R),G=d.state.lights,lt=d.state.shadowsArray,xt=G.state.version,Rt=et.getParameters(R,G.state,lt,H,K),bt=et.getProgramCacheKey(Rt);let Bt=j.programs;j.environment=R.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(R.isMeshStandardMaterial?Ae:Ue).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Bt===void 0&&(R.addEventListener("dispose",nt),Bt=new Map,j.programs=Bt);let Ht=Bt.get(bt);if(Ht!==void 0){if(j.currentProgram===Ht&&j.lightsStateVersion===xt)return Bu(R,Rt),Ht}else Rt.uniforms=et.getUniforms(R),R.onBeforeCompile(Rt,_),Ht=et.acquireProgram(Rt,bt),Bt.set(bt,Ht),j.uniforms=Rt.uniforms;const kt=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=ft.uniform),Bu(R,Rt),j.needsLights=$p(R),j.lightsStateVersion=xt,j.needsLights&&(kt.ambientLightColor.value=G.state.ambient,kt.lightProbe.value=G.state.probe,kt.directionalLights.value=G.state.directional,kt.directionalLightShadows.value=G.state.directionalShadow,kt.spotLights.value=G.state.spot,kt.spotLightShadows.value=G.state.spotShadow,kt.rectAreaLights.value=G.state.rectArea,kt.ltc_1.value=G.state.rectAreaLTC1,kt.ltc_2.value=G.state.rectAreaLTC2,kt.pointLights.value=G.state.point,kt.pointLightShadows.value=G.state.pointShadow,kt.hemisphereLights.value=G.state.hemi,kt.directionalShadowMap.value=G.state.directionalShadowMap,kt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,kt.spotShadowMap.value=G.state.spotShadowMap,kt.spotLightMatrix.value=G.state.spotLightMatrix,kt.spotLightMap.value=G.state.spotLightMap,kt.pointShadowMap.value=G.state.pointShadowMap,kt.pointShadowMatrix.value=G.state.pointShadowMatrix),j.currentProgram=Ht,j.uniformsList=null,Ht}function zu(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=Co.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Bu(R,H){const K=Et.get(R);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function Vp(R,H,K,j,G){H.isScene!==!0&&(H=mt),Wt.resetTextureUnits();const lt=H.fog,xt=j.isMeshStandardMaterial?H.environment:null,Rt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Xs,bt=(j.isMeshStandardMaterial?Ae:Ue).get(j.envMap||xt),Bt=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ht=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),kt=!!K.morphAttributes.position,Zt=!!K.morphAttributes.normal,pe=!!K.morphAttributes.color;let ke=Ms;j.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ke=_.toneMapping);const we=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ve=we!==void 0?we.length:0,Ot=Et.get(j),Re=d.state.lights;if(_t===!0&&(Y===!0||R!==M)){const _n=R===M&&j.id===b;ft.setState(j,R,_n)}let ae=!1;j.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Re.state.version||Ot.outputColorSpace!==Rt||G.isBatchedMesh&&Ot.batching===!1||!G.isBatchedMesh&&Ot.batching===!0||G.isBatchedMesh&&Ot.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ot.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ot.instancing===!1||!G.isInstancedMesh&&Ot.instancing===!0||G.isSkinnedMesh&&Ot.skinning===!1||!G.isSkinnedMesh&&Ot.skinning===!0||G.isInstancedMesh&&Ot.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ot.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ot.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ot.instancingMorph===!1&&G.morphTexture!==null||Ot.envMap!==bt||j.fog===!0&&Ot.fog!==lt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ft.numPlanes||Ot.numIntersection!==ft.numIntersection)||Ot.vertexAlphas!==Bt||Ot.vertexTangents!==Ht||Ot.morphTargets!==kt||Ot.morphNormals!==Zt||Ot.morphColors!==pe||Ot.toneMapping!==ke||Ot.morphTargetsCount!==ve)&&(ae=!0):(ae=!0,Ot.__version=j.version);let Un=Ot.currentProgram;ae===!0&&(Un=Xa(j,H,G));let er=!1,kn=!1,Jr=!1;const Ce=Un.getUniforms(),Kn=Ot.uniforms;if(wt.useProgram(Un.program)&&(er=!0,kn=!0,Jr=!0),j.id!==b&&(b=j.id,kn=!0),er||M!==R){wt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ce.setValue(U,"projectionMatrix",R.projectionMatrix),Ce.setValue(U,"viewMatrix",R.matrixWorldInverse);const En=Ce.map.cameraPosition;En!==void 0&&En.setValue(U,dt.setFromMatrixPosition(R.matrixWorld)),Ft.logarithmicDepthBuffer&&Ce.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ce.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,kn=!0,Jr=!0)}if(G.isSkinnedMesh){Ce.setOptional(U,G,"bindMatrix"),Ce.setOptional(U,G,"bindMatrixInverse");const _n=G.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Ce.setValue(U,"boneTexture",_n.boneTexture,Wt))}G.isBatchedMesh&&(Ce.setOptional(U,G,"batchingTexture"),Ce.setValue(U,"batchingTexture",G._matricesTexture,Wt),Ce.setOptional(U,G,"batchingIdTexture"),Ce.setValue(U,"batchingIdTexture",G._indirectTexture,Wt),Ce.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Ce.setValue(U,"batchingColorTexture",G._colorsTexture,Wt));const jn=K.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&ot.update(G,K,Un),(kn||Ot.receiveShadow!==G.receiveShadow)&&(Ot.receiveShadow=G.receiveShadow,Ce.setValue(U,"receiveShadow",G.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Kn.envMap.value=bt,Kn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(Kn.envMapIntensity.value=H.environmentIntensity),kn&&(Ce.setValue(U,"toneMappingExposure",_.toneMappingExposure),Ot.needsLights&&Wp(Kn,Jr),lt&&j.fog===!0&&st.refreshFogUniforms(Kn,lt),st.refreshMaterialUniforms(Kn,j,k,z,d.state.transmissionRenderTarget[R.id]),Co.upload(U,zu(Ot),Kn,Wt)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Co.upload(U,zu(Ot),Kn,Wt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ce.setValue(U,"center",G.center),Ce.setValue(U,"modelViewMatrix",G.modelViewMatrix),Ce.setValue(U,"normalMatrix",G.normalMatrix),Ce.setValue(U,"modelMatrix",G.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const _n=j.uniformsGroups;for(let En=0,xl=_n.length;En<xl;En++){const Ts=_n[En];It.update(Ts,Un),It.bind(Ts,Un)}}return Un}function Wp(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function $p(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,H,K){const j=Et.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Et.get(R.texture).__webglTexture=H,Et.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){const K=Et.get(R);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0};const qp=U.createFramebuffer();this.setRenderTarget=function(R,H=0,K=0){A=R,S=H,T=K;let j=!0,G=null,lt=!1,xt=!1;if(R){const bt=Et.get(R);if(bt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(bt.__webglFramebuffer===void 0)Wt.setupRenderTarget(R);else if(bt.__hasExternalTextures)Wt.rebindTextures(R,Et.get(R.texture).__webglTexture,Et.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const kt=R.depthTexture;if(bt.__boundDepthTexture!==kt){if(kt!==null&&Et.has(kt)&&(R.width!==kt.image.width||R.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(R)}}const Bt=R.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(xt=!0);const Ht=Et.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[H])?G=Ht[H][K]:G=Ht[H],lt=!0):R.samples>0&&Wt.useMultisampledRTT(R)===!1?G=Et.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?G=Ht[K]:G=Ht,C.copy(R.viewport),P.copy(R.scissor),I=R.scissorTest}else C.copy(J).multiplyScalar(k).floor(),P.copy(ut).multiplyScalar(k).floor(),I=ht;if(K!==0&&(G=qp),wt.bindFramebuffer(U.FRAMEBUFFER,G)&&j&&wt.drawBuffers(R,G),wt.viewport(C),wt.scissor(P),wt.setScissorTest(I),lt){const bt=Et.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,bt.__webglTexture,K)}else if(xt){const bt=H;for(let Bt=0;Bt<R.textures.length;Bt++){const Ht=Et.get(R.textures[Bt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Bt,Ht.__webglTexture,K,bt)}}else if(R!==null&&K!==0){const bt=Et.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,bt.__webglTexture,K)}b=-1},this.readRenderTargetPixels=function(R,H,K,j,G,lt,xt,Rt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Et.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&xt!==void 0&&(bt=bt[xt]),bt){wt.bindFramebuffer(U.FRAMEBUFFER,bt);try{const Bt=R.textures[Rt],Ht=Bt.format,kt=Bt.type;if(!Ft.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-j&&K>=0&&K<=R.height-G&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Rt),U.readPixels(H,K,j,G,Lt.convert(Ht),Lt.convert(kt),lt))}finally{const Bt=A!==null?Et.get(A).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(R,H,K,j,G,lt,xt,Rt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Et.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&xt!==void 0&&(bt=bt[xt]),bt)if(H>=0&&H<=R.width-j&&K>=0&&K<=R.height-G){wt.bindFramebuffer(U.FRAMEBUFFER,bt);const Bt=R.textures[Rt],Ht=Bt.format,kt=Bt.type;if(!Ft.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Zt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Zt),U.bufferData(U.PIXEL_PACK_BUFFER,lt.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Rt),U.readPixels(H,K,j,G,Lt.convert(Ht),Lt.convert(kt),0);const pe=A!==null?Et.get(A).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,pe);const ke=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await zm(U,ke,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Zt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,lt),U.deleteBuffer(Zt),U.deleteSync(ke),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,K=0){const j=Math.pow(2,-K),G=Math.floor(R.image.width*j),lt=Math.floor(R.image.height*j),xt=H!==null?H.x:0,Rt=H!==null?H.y:0;Wt.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,xt,Rt,G,lt),wt.unbindTexture()};const Xp=U.createFramebuffer(),Yp=U.createFramebuffer();this.copyTextureToTexture=function(R,H,K=null,j=null,G=0,lt=null){lt===null&&(G!==0?(Ta("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=G,G=0):lt=0);let xt,Rt,bt,Bt,Ht,kt,Zt,pe,ke;const we=R.isCompressedTexture?R.mipmaps[lt]:R.image;if(K!==null)xt=K.max.x-K.min.x,Rt=K.max.y-K.min.y,bt=K.isBox3?K.max.z-K.min.z:1,Bt=K.min.x,Ht=K.min.y,kt=K.isBox3?K.min.z:0;else{const jn=Math.pow(2,-G);xt=Math.floor(we.width*jn),Rt=Math.floor(we.height*jn),R.isDataArrayTexture?bt=we.depth:R.isData3DTexture?bt=Math.floor(we.depth*jn):bt=1,Bt=0,Ht=0,kt=0}j!==null?(Zt=j.x,pe=j.y,ke=j.z):(Zt=0,pe=0,ke=0);const ve=Lt.convert(H.format),Ot=Lt.convert(H.type);let Re;H.isData3DTexture?(Wt.setTexture3D(H,0),Re=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Wt.setTexture2DArray(H,0),Re=U.TEXTURE_2D_ARRAY):(Wt.setTexture2D(H,0),Re=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);const ae=U.getParameter(U.UNPACK_ROW_LENGTH),Un=U.getParameter(U.UNPACK_IMAGE_HEIGHT),er=U.getParameter(U.UNPACK_SKIP_PIXELS),kn=U.getParameter(U.UNPACK_SKIP_ROWS),Jr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,we.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,we.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Bt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ht),U.pixelStorei(U.UNPACK_SKIP_IMAGES,kt);const Ce=R.isDataArrayTexture||R.isData3DTexture,Kn=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){const jn=Et.get(R),_n=Et.get(H),En=Et.get(jn.__renderTarget),xl=Et.get(_n.__renderTarget);wt.bindFramebuffer(U.READ_FRAMEBUFFER,En.__webglFramebuffer),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,xl.__webglFramebuffer);for(let Ts=0;Ts<bt;Ts++)Ce&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.get(R).__webglTexture,G,kt+Ts),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.get(H).__webglTexture,lt,ke+Ts)),U.blitFramebuffer(Bt,Ht,xt,Rt,Zt,pe,xt,Rt,U.DEPTH_BUFFER_BIT,U.NEAREST);wt.bindFramebuffer(U.READ_FRAMEBUFFER,null),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||Et.has(R)){const jn=Et.get(R),_n=Et.get(H);wt.bindFramebuffer(U.READ_FRAMEBUFFER,Xp),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Yp);for(let En=0;En<bt;En++)Ce?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,jn.__webglTexture,G,kt+En):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,jn.__webglTexture,G),Kn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_n.__webglTexture,lt,ke+En):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_n.__webglTexture,lt),G!==0?U.blitFramebuffer(Bt,Ht,xt,Rt,Zt,pe,xt,Rt,U.COLOR_BUFFER_BIT,U.NEAREST):Kn?U.copyTexSubImage3D(Re,lt,Zt,pe,ke+En,Bt,Ht,xt,Rt):U.copyTexSubImage2D(Re,lt,Zt,pe,Bt,Ht,xt,Rt);wt.bindFramebuffer(U.READ_FRAMEBUFFER,null),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Kn?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Re,lt,Zt,pe,ke,xt,Rt,bt,ve,Ot,we.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Re,lt,Zt,pe,ke,xt,Rt,bt,ve,we.data):U.texSubImage3D(Re,lt,Zt,pe,ke,xt,Rt,bt,ve,Ot,we):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,lt,Zt,pe,xt,Rt,ve,Ot,we.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,lt,Zt,pe,we.width,we.height,ve,we.data):U.texSubImage2D(U.TEXTURE_2D,lt,Zt,pe,xt,Rt,ve,Ot,we);U.pixelStorei(U.UNPACK_ROW_LENGTH,ae),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Un),U.pixelStorei(U.UNPACK_SKIP_PIXELS,er),U.pixelStorei(U.UNPACK_SKIP_ROWS,kn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Jr),lt===0&&H.generateMipmaps&&U.generateMipmap(Re),wt.unbindTexture()},this.initRenderTarget=function(R){Et.get(R).__webglFramebuffer===void 0&&Wt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Wt.setTextureCube(R,0):R.isData3DTexture?Wt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Wt.setTexture2DArray(R,0):Wt.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){S=0,T=0,A=null,wt.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const ye=6378137,Aa=2*Math.PI*ye,ji=Math.PI/180,Ge=i=>(i+180)/360,Ve=i=>(1-Math.asinh(Math.tan(i*ji))/Math.PI)/2,qi=i=>i*360-180,$n=i=>Math.atan(Math.sinh(Math.PI*(1-2*i)))/ji,Qs=i=>Aa*Math.cos(i*ji),ni=i=>i-Math.round(i);function De(i,t){const e=Qs(i.lat);return[ni(Ge(t.lon)-Ge(i.lon))*e,t.alt-i.alt,(Ve(t.lat)-Ve(i.lat))*e]}function re(i,t,e,n){let s=i.lon+t/(ye*Math.cos(i.lat*ji))/ji;return s>180?s-=360:s<-180&&(s+=360),{lon:s,lat:Math.max(-85,Math.min(85,i.lat-n/ye/ji)),alt:i.alt+e}}const zo=(i,t)=>Math.hypot(...De(i,t)),Be=(i,t)=>[i[3]*t[0]+i[0]*t[3]+i[1]*t[2]-i[2]*t[1],i[3]*t[1]-i[0]*t[2]+i[1]*t[3]+i[2]*t[0],i[3]*t[2]+i[0]*t[1]-i[1]*t[0]+i[2]*t[3],i[3]*t[3]-i[0]*t[0]-i[1]*t[1]-i[2]*t[2]],qe=(i,t)=>{const e=Math.sin(t/2);return[i[0]*e,i[1]*e,i[2]*e,Math.cos(t/2)]},Or=i=>{const t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t,i[3]/t]};function Hs(i,t){const[e,n,s,r]=i,a=2*(n*t[2]-s*t[1]),o=2*(s*t[0]-e*t[2]),c=2*(e*t[1]-n*t[0]);return[t[0]+r*a+n*c-s*o,t[1]+r*o+s*a-e*c,t[2]+r*c+e*o-n*a]}const Ie=i=>Hs(i,[0,0,-1]),Xn=i=>Hs(i,[1,0,0]),ns=i=>Hs(i,[0,1,0]),Cn=(i,t=0)=>Be(qe([0,1,0],-i*ji),qe([1,0,0],t*ji)),tr=i=>{const t=Ie(i);return(Math.atan2(t[0],-t[2])/ji+360)%360};function jh(i,t,e){const n=i[0]*t[0]+i[1]*t[1]+i[2]*t[2]+i[3]*t[3]<0?-1:1;return Or([i[0]+(t[0]*n-i[0])*e,i[1]+(t[1]*n-i[1])*e,i[2]+(t[2]*n-i[2])*e,i[3]+(t[3]*n-i[3])*e])}const Zh=[{id:"stunt",name:"Stunt plane",what:"rolls in a second, turns in a street",wing:4.5,nose:4.3,tail:4.1,belly:1.6,room:0,high:2500,start:78,arcade:{stall:28,slow:36,cruise:95,full:130,boost:250,pitch:1.25,roll:3.4,turn:.6},aero:{mass:870,area:10.7,span:8,chord:1.37,ix:950,iy:1250,iz:2050,cl0:.02,cla:5.1,stall:.35,soft:.04,cd0:.028,e:.75,mdd:.7,cdw:.05,brake:0,cma:-.55,cmq:-9,most:.4,gMax:9,gMin:-8,clb:-.02,clp:-.42,clr:.08,helix:.36,pMax:6.6,spin:1.25,cnb:.07,cnr:-.12,cnp:-.02,adverse:-.006,slip:.4,prop:.05,cyb:-.6,wire:!1,damper:!1,watts:224e3*.8,still:4600,lag:.35,fade:1,rated:0}},{id:"cessna",name:"Cessna 172",what:"slow, kind, sees everything",wing:5.5,nose:2.6,tail:5.6,belly:1.4,room:0,high:2500,start:58,arcade:{stall:20,slow:26,cruise:62,full:78,boost:120,pitch:.95,roll:1.9,turn:.55},aero:{mass:1043,area:16.2,span:10.9,chord:1.49,ix:1285,iy:1825,iz:2667,cl0:.31,cla:5.1,stall:.295,soft:.035,cd0:.031,e:.77,mdd:.6,cdw:.05,brake:0,cma:-.89,cmq:-12.4,most:.34,gMax:3.8,gMin:-1.5,clb:-.089,clp:-.47,clr:.096,helix:.105,pMax:1.6,spin:1.1,cnb:.065,cnr:-.099,cnp:-.03,adverse:-.012,slip:.22,prop:.035,cyb:-.31,wire:!1,damper:!1,watts:119300*.78,still:2500,lag:.4,fade:1.1,rated:0}},{id:"triplane",name:"Fokker triplane",what:"1917, three wings, turns on a coin",wing:3.6,nose:1.9,tail:3.9,belly:1.6,room:0,high:2500,start:44,arcade:{stall:16,slow:22,cruise:50,full:66,boost:100,pitch:1.35,roll:2.8,turn:.75},aero:{mass:586,area:18.7,span:7.2,chord:1,ix:520,iy:640,iz:950,cl0:.25,cla:4.2,stall:.3,soft:.05,cd0:.036,e:.72,mdd:.5,cdw:.05,brake:0,cma:-.45,cmq:-9,most:.34,gMax:6,gMin:-3,clb:-.03,clp:-.4,clr:.1,helix:.26,pMax:2.8,spin:1.3,cnb:.045,cnr:-.09,cnp:-.03,adverse:-.018,slip:.4,prop:.06,cyb:-.4,wire:!1,damper:!1,watts:82e3*.74,still:2100,lag:.3,fade:1.1,rated:0}},{id:"spitfire",name:"Spitfire",what:"1942, and the wing everyone knows",wing:5.6,nose:3.3,tail:6.2,belly:1.7,room:0,high:7e3,start:105,arcade:{stall:38,slow:48,cruise:115,full:150,boost:230,pitch:1.1,roll:2.6,turn:.6},aero:{mass:3400,area:22.5,span:11.2,chord:2,ix:9500,iy:11500,iz:18500,cl0:.15,cla:4.9,stall:.32,soft:.04,cd0:.0215,e:.85,mdd:.72,cdw:.06,brake:0,cma:-.45,cmq:-10,most:.36,gMax:8,gMin:-4,clb:-.06,clp:-.4,clr:.13,helix:.135,pMax:1.9,spin:1.2,cnb:.1,cnr:-.15,cnp:-.03,adverse:-.006,slip:.25,prop:.05,cyb:-.7,wire:!1,damper:!1,watts:1178e3*.8,still:15500,lag:.5,fade:.9,rated:2500}},{id:"warthog",name:"A-10 Warthog",what:"slow, low, and built round a gun",wing:8.8,nose:8.3,tail:8,belly:2.2,room:30,high:4e3,start:140,arcade:{stall:38,slow:50,cruise:115,full:155,boost:215,pitch:1.1,roll:2.2,turn:.6},aero:{mass:14500,area:47,span:17.5,chord:2.7,ix:11e4,iy:13e4,iz:225e3,cl0:.25,cla:4.9,stall:.33,soft:.04,cd0:.038,e:.8,mdd:.58,cdw:.07,brake:.09,cma:-.7,cmq:-14,most:.36,gMax:7.3,gMin:-3,clb:-.07,clp:-.45,clr:.14,helix:.11,pMax:2.2,spin:1,cnb:.11,cnr:-.2,cnp:-.03,adverse:0,slip:.18,prop:0,cyb:-.8,wire:!1,damper:!0,dry:80600,wet:80600,lag:2.2,fade:.95,rated:0}},{id:"hornet",name:"F/A-18 Hornet",what:"two engines, afterburners, no manners",wing:5.7,nose:9.2,tail:7.9,belly:1.9,room:90,high:12200,start:190,arcade:{stall:45,slow:62,cruise:170,full:280,boost:520,pitch:1.2,roll:3.6,turn:.6},aero:{mass:15e3,area:37.2,span:11.4,chord:3.51,ix:3e4,iy:195e3,iz:218e3,cl0:.05,cla:3.6,stall:.6,soft:.07,cd0:.0205,e:.8,mdd:.9,cdw:.0235,brake:.09,cma:-.7,cmq:-7,most:.56,gMax:10,gMin:-3,clb:-.05,clp:-.36,clr:.1,helix:.13,pMax:3.9,spin:.7,cnb:.14,cnr:-.35,cnp:-.02,adverse:0,slip:.16,prop:0,cyb:-.95,wire:!0,damper:!0,dry:97900,wet:157e3,lag:1.1,fade:.77,rated:0}},{id:"blackbird",name:"SR-71 Blackbird",what:"three times the speed of sound, sixteen miles up",wing:8.5,nose:19,tail:13.7,belly:2.3,room:900,high:24400,start:240,arcade:{stall:70,slow:110,cruise:330,full:560,boost:1e3,pitch:.75,roll:1.9,turn:.38},aero:{mass:5e4,area:167,span:16.9,chord:11.5,ix:33e4,iy:22e5,iz:245e4,cl0:.02,cla:2.5,stall:.42,soft:.06,cd0:.0105,e:.85,mdd:.93,cdw:.02,sleek:.95,brake:0,cma:-.32,cmq:-2.6,most:.33,gMax:3.5,gMin:-1,clb:-.05,clp:-.24,clr:.08,helix:.055,pMax:1.5,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!0,damper:!0,dry:212e3,wet:302e3,ram:.36,swallow:3.2,lag:1.6,fade:.85,rated:0}},{id:"concorde",name:"Concorde",what:"lunch over the Atlantic at Mach 2",wing:12.8,nose:33,tail:28.6,belly:4.4,room:600,high:16500,start:200,arcade:{stall:72,slow:95,cruise:220,full:360,boost:650,pitch:.55,roll:1,turn:.33},aero:{mass:12e4,area:358,span:25.6,chord:18,ix:19e5,iy:135e5,iz:15e6,cl0:0,cla:2.3,stall:.42,soft:.06,cd0:.0105,e:.8,mdd:.94,cdw:.0165,sleek:1.5,brake:0,cma:-.3,cmq:-2.4,most:.34,gMax:2.5,gMin:-.5,clb:-.05,clp:-.22,clr:.08,helix:.05,pMax:.8,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!1,damper:!0,dry:557e3,wet:677e3,ram:.26,swallow:2.05,lag:2,fade:.85,rated:0}},{id:"jumbo",name:"Boeing 747",what:"250 tonnes. Think well ahead",wing:32.2,nose:33,tail:37,belly:4.6,room:420,high:10700,start:135,arcade:{stall:52,slow:70,cruise:130,full:190,boost:260,pitch:.5,roll:.85,turn:.32},aero:{mass:25e4,area:525,span:64.4,chord:8.32,ix:23e6,iy:42e6,iz:63e6,cl0:.21,cla:4.6,stall:.33,soft:.035,cd0:.0175,e:.8,mdd:.86,cdw:.05,brake:.04,cma:-1,cmq:-21,most:.35,gMax:2.5,gMin:-.5,clb:-.13,clp:-.4,clr:.13,helix:.085,pMax:.42,spin:.9,cnb:.15,cnr:-.25,cnp:-.03,adverse:0,slip:.14,prop:0,cyb:-.95,wire:!1,damper:!0,dry:1104e3,wet:1104e3,lag:2.8,fade:.8,rated:0}},{id:"paper",name:"Paper plane",what:"one sheet, five folds, somebody very large",wing:4,nose:5.2,tail:4.8,belly:1.2,room:0,high:3e3,start:34,arcade:{stall:12,slow:17,cruise:46,full:64,boost:120,pitch:1.25,roll:3,turn:.72},aero:{mass:200,area:27,span:8,chord:6,ix:170,iy:520,iz:650,cl0:.02,cla:2.5,stall:.5,soft:.09,cd0:.02,e:.75,mdd:.6,cdw:.1,brake:0,cma:-.2,cmq:-2.2,most:.5,gMax:5,gMin:-3,clb:-.05,clp:-.24,clr:.08,helix:.3,pMax:3.4,spin:.9,cnb:.07,cnr:-.14,cnp:-.02,adverse:0,slip:.3,prop:0,cyb:-.5,wire:!1,damper:!1,dry:640,wet:640,lag:.4,fade:.9,rated:0}}],Fa=Zh[0],Ss=i=>Zh.find(t=>t.id===i)??Fa,Fe=60,yn=1/Fe,eM=9.81,nM={pitch:0,roll:0,yaw:0,throttle:.6,boost:!1,brake:!1},iM=Fa.arcade,sM=.5,rM=1.25,kf=.93,aM=.6,Nf=15,oM=5,x0=(i,t,e=iM.cruise)=>{const n=Ie(t);return{at:{...i},q:[...t],v:[n[0]*e,n[1]*e,n[2]*e],w:[0,0,0],down:!1,tick:0}},Oa=i=>Math.hypot(...i.v);function lM(i,t,e,n=Fa){const s=n.arcade,r=n.arcade.pitch,a=n.arcade.roll,o=n.arcade.turn;if(i.tick++,i.down)return[];const c=[];let l=Oa(i),h=Ie(i.q);const u=ns(i.q),f=Xn(i.q),p=Math.max(.15,Math.min(1,(l-s.slow/3)/(s.slow*(2/3)))),g=Math.atan2(-f[1],u[1]);let v;const m=Math.abs(t.roll)>((i.spin??0)>.5?aM:kf);m?v=Math.sign(t.roll)*a:Math.abs(g)<2&&Math.abs(h[1])<.94?v=Math.max(-a*.7647,Math.min(a*.7647,(t.roll*rM/kf*(1-(i.spin??0))-g)*(t.roll?3.2:2.6))):v=t.roll*a;const d=[t.pitch*r,v,t.yaw*sM],y=1-Math.exp(-yn*9);for(let T=0;T<3;T++)i.w[T]+=(d[T]*p-i.w[T])*y;if(i.q=Be(i.q,Be(Be(qe([1,0,0],i.w[0]*yn),qe([0,0,1],-i.w[1]*yn)),qe([0,1,0],-i.w[2]*yn))),i.spin=(i.spin??0)+((m?1:0)-(i.spin??0))*(m?.35:1-Math.exp(-yn*2)),i.q=Or(Be(qe([0,1,0],f[1]*o*(1-i.spin)*p*yn*Math.sqrt(Math.max(0,1-h[1]*h[1]))),i.q)),l<s.stall){h=Ie(i.q);const T=Math.hypot(h[0],h[2]);T>.05&&(i.q=Or(Be(qe([h[2]/T,0,-h[0]/T],(s.stall-l)/s.stall*1.4*yn*T),i.q)))}h=Ie(i.q);const x=t.brake?s.stall*.93:t.boost?s.boost:s.slow+(s.full-s.slow)*t.throttle;l=Math.max(4,l+((x-l)*(t.brake?.9:t.boost?.55:.32)-eM*h[1])*yn);const _=1-Math.exp(-yn*5*p);let w=[i.v[0]/l,i.v[1]/l,i.v[2]/l];w=[w[0]+(h[0]-w[0])*_,w[1]+(h[1]-w[1])*_,w[2]+(h[2]-w[2])*_];const S=Math.hypot(...w)||1;return i.v=[w[0]/S*l,w[1]/S*l,w[2]/S*l],_0(i,re(i.at,i.v[0]*yn,i.v[1]*yn,i.v[2]*yn),e,n,c,!1)||M0(i,e,n,c,!1),c}function _0(i,t,e,n,s,r){const a=e.ground(i.at.lon,i.at.lat),o=e.ground(t.lon,t.lat),c=Ie(i.q);if(i.at=t,!(o>-1/0&&t.alt<o+n.belly))return!1;const l=a>-1/0?(o-a)/yn:0,h=l-i.v[1],u=Math.hypot(c[0],c[2])||1,f=Xn(i.q),p=ns(i.q);return h>(r?oM:Nf)||r&&(p[1]<.8||l>12)?(i.down=!0,i.at.alt=Math.max(t.alt,o),s.push({type:"crash",into:"ground"}),!0):(i.at.alt=o+n.belly,i.v[1]=Math.max(i.v[1],Math.min(l,Nf)),r?(i.v[0]*=.9996,i.v[2]*=.9996,i.w[1]=-Math.atan2(-f[1],p[1])*4,c[1]<0&&(i.w[0]=Math.max(i.w[0],0),i.q=Or(Be(qe([-c[2]/u,0,c[0]/u],Math.min(1.2*yn,-c[1])),i.q)))):(i.v[0]*=.998,i.v[2]*=.998,c[1]<.02&&(i.q=Or(Be(qe([-c[2]/u,0,c[0]/u],1.2*yn),i.q)))),s.push({type:"skim"}),!1)}function M0(i,t,e,n,s){const r=t.strike?.(i.at,Xn(i.q),Ie(i.q));if(r){if(r.kind==="landmark"){i.down=!0,n.push({type:"crash",into:"landmark",name:r.name});return}if(n.push({type:"smash",strike:r}),s){i.down=!0,n.push({type:"crash",into:"building"});return}for(let a=0;a<3;a++)i.v[a]*=.93;i.w[1]+=(i.tick&1?1:-1)*e.arcade.roll*(.7/3.4)}}const Wi=9.81,fh=4,Ze=1/Fe/fh;function es(i){const t=Math.max(-500,Math.min(6e4,i)),e=Math.min(t,11e3),n=288.15-.0065*e;let s=n,r=101325*(n/288.15)**5.2559;if(t>11e3&&(r*=Math.exp(-Wi*(Math.min(t,2e4)-11e3)/(287.05*n))),t>2e4){const a=Math.min(t,32e3);s=n+.001*(a-2e4),r*=(s/n)**-34.163,t>32e3&&(r*=Math.exp(-Wi*(t-32e3)/(287.05*s)))}return{rho:r/(287.05*s),sound:Math.sqrt(1.4*287.05*s)}}const tn=(i,t,e)=>Math.max(t,Math.min(e,i)),Jh=(i,t)=>1/(1+Math.exp((i.stall-Math.abs(t))/i.soft*2.2)),cM=(i,t)=>{const e=Jh(i,t);return(1-e)*(i.cl0+i.cla*t)+e*1.8*Math.sin(t)*Math.cos(t)};function Qh(i,t,e=0){const n=Jh(i,t),s=i.cl0+i.cla*t,r=1/(Math.PI*i.e*(i.span*i.span/i.area)),a=tn((e-i.mdd)/.16,0,1);return i.cd0+(1-n)*r*s*s+n*1.8*Math.sin(t)**2+i.cdw*a*a*(3-2*a)*(e>1.2?(1.2/e)**(i.sleek??1):1)}const wi=.8;function Bo(i,t,e,n,s){const r=Math.min(1,n/es(i.rated).rho)**i.fade;if(i.watts){const u=i.watts/i.still;return t*r*i.watts/(Math.max(0,e)**4+u**4)**.25}const a=e/s,o=i.dry,c=i.wet,l=c>o,h=l?t<=wi?t/wi*o:o+(t-wi)/(1-wi)*(c-o):t*o;return i.ram?h*r*(1+i.ram*Math.min(a,i.swallow)**2)*(1-tn((a-i.swallow)/.25,0,.9)):h*r*(l?(1-.25*a+.22*a*a)*(1-tn((a-1.7)/.5,0,.9)):Math.max(.35,1-.75*a+.25*a*a))}function y0(i,t,e){const n=i.aero,{rho:s,sound:r}=es(t),a=.5*s*e*e*n.area,o=tn((n.mass*Wi/a-n.cl0)/n.cla,-.1,n.stall*.85),c=a*Qh(n,o,e/r);let l=0,h=1;for(let u=0;u<24;u++){const f=(l+h)/2;Bo(n,f,e,s,r)<c?l=f:h=f}return{aoa:o,throttle:h}}function Ho(i,t){const e=i.aero,{rho:n,sound:s}=es(t);let r=0;for(let a=20;a<1400;a+=1){const o=.5*n*a*a*e.area,c=(e.mass*Wi/o-e.cl0)/e.cla;c<e.stall*.9&&Bo(e,1,a,n,s)>=o*Qh(e,c,a/s)&&(r=a)}return r}const hM=(i,t)=>t<2e3?i.start:Math.max(i.start*.9,Math.min(Ho(i,t)*.93,i.start*Math.sqrt(es(0).rho/es(t).rho)));function b0(i,t,e,n=i.start){const s=Ie(e),r=y0(i,t.alt,n);return{at:{...t},q:Be(e,qe([1,0,0],r.aoa)),v:[s[0]*n,s[1]*n,s[2]*n],w:[0,0,0],down:!1,tick:0,real:{power:r.throttle,trim:r.aoa,feet:0,s:[0,0,0],g:1,aoa:r.aoa,slip:0,mach:n/es(t.alt).sound,stalled:0}}}const uM=.12,fM=2;function dM(i,t,e,n=Fa){if(i.tick++,i.down)return[];const s=n.aero,r=i.real??=b0(n,i.at,i.q).real,a=s.mass*Wi,o=tn(t.throttle,0,1);r.power+=(o-r.power)*(1-Math.exp(-1/Fe/s.lag));const c=1-Math.exp(-1/Fe/.09);r.s[0]+=(tn(t.pitch,-1,1)-r.s[0])*c,r.s[1]+=(tn(t.roll,-1,1)-r.s[1])*c,r.s[2]+=(tn(t.yaw,-1,1)-r.s[2])*c;const{rho:l,sound:h}=es(i.at.alt),u=s.span/2;let f=0;const p=t.pitch===0,g=Math.abs(t.pitch)<=.02;s.prop&&!r.feet&&(r.feet=Bo(s,r.power,Math.hypot(...i.v),l,h)/(.5*l*Math.max(400,i.v[0]**2+i.v[1]**2+i.v[2]**2)*s.area));for(let d=0;d<fh;d++){const y=Ie(i.q),x=Xn(i.q),_=ns(i.q),w=it=>i.v[0]*it[0]+i.v[1]*it[1]+i.v[2]*it[2],S=w(y),T=w(x),A=-w(_),b=Math.max(6,Math.hypot(...i.v)),M=Math.atan2(A,S),C=Math.asin(tn(T/b,-1,1)),P=.5*l*b*b,I=P*s.area,F=Jh(s,M),[B,N,z]=i.w,k=u/b,W=tn(Math.abs(N)/(.35*Math.min(s.pMax,s.helix/k)),0,1),q=x[1]*x[1]+_[1]*_[1],J=_[1]/(Math.sqrt(q)||1),ut=tn((J-.3)/.25,0,1),ht=_[1]+(1-W)*(J>.3?ut*x[1]*x[1]/_[1]:0);r.trim+=(tn((ht*a/I-s.cl0)/s.cla,-s.stall*.7,s.stall*.85)-r.trim)*(1-Math.exp(-Ze/.07));const Pt=Math.max(r.trim+.02,Math.min(s.most,(s.gMax*a/I-s.cl0)/s.cla)),_t=Math.min(r.trim-.02,Math.max(-s.stall*.8,(s.gMin*a/I-s.cl0)/s.cla));let Y=p?r.trim:r.s[0]>0?r.trim+(Pt-r.trim)*r.s[0]:r.trim+(r.trim-_t)*r.s[0];const Q=[i.v[0]/b,i.v[1]/b,i.v[2]/b],dt=p?1:1-Math.min(1,Math.abs(r.s[0])*25);let Tt=0;if(!r.to||!g){r.go=B;const it=Math.cos(r.trim),It=Math.sin(r.trim);r.to=[y[0]*it-_[0]*It,y[1]*it-_[1]*It,y[2]*it-_[2]*It]}else{const it=(r.go??0)*Ze,It=r.to;r.go=p?(r.go??0)*Math.exp(-Ze/uM):0;const O=It;if(Math.abs(it)>1e-7){const at=It[0]*y[0]+It[1]*y[1]+It[2]*y[2],nt=It[0]*_[0]+It[1]*_[1]+It[2]*_[2];r.to=[It[0]+(_[0]*at-y[0]*nt)*it,It[1]+(_[1]*at-y[1]*nt)*it,It[2]+(_[2]*at-y[2]*nt)*it];const Mt=Math.hypot(...r.to);r.to=[r.to[0]/Mt,r.to[1]/Mt,r.to[2]/Mt]}const rt=r.to,pt=Math.hypot(rt[0],rt[2]),yt=Math.hypot(Q[0],Q[2]);if(pt>.03&&yt>.03){const at=Math.atan2(rt[2]*Q[0]-rt[0]*Q[2],rt[0]*Q[0]+rt[2]*Q[2])*(1-W)*(1-Math.exp(-Ze*12)),nt=Math.cos(at),Mt=Math.sin(at);r.to=[rt[0]*nt+rt[2]*Mt,rt[1],rt[2]*nt-rt[0]*Mt]}p&&(Tt=fM*(B-((r.to[0]-O[0])*_[0]+(r.to[1]-O[1])*_[1]+(r.to[2]-O[2])*_[2])/Ze)/Math.sqrt(-s.cma*I*s.chord/s.iy))}const mt=(r.to[0]-Q[0])*_[0]+(r.to[1]-Q[1])*_[1]+(r.to[2]-Q[2])*_[2]-Tt,Gt=tn(Y+mt*dt,Math.max(_t,-s.stall*.8),Math.min(Pt,s.stall*.9));if(dt>0){if(dt===1&&Math.abs(Y+mt-Gt)>.01){const it=1-Math.exp(-Ze*.25);r.to=[r.to[0]+(Q[0]-r.to[0])*it,r.to[1]+(Q[1]-r.to[1])*it,r.to[2]+(Q[2]-r.to[2])*it]}Y=Gt}p&&(r.s[0]=tn(Y>r.trim?(Y-r.trim)/(Pt-r.trim):(Y-r.trim)/(r.trim-_t),-1,1));const ne=(s.cl0+s.cla*Y)*I/a-1,U=s.cmq*s.chord/(2*b)*ne*Wi/b/s.cma,ie=cM(s,M),Nt=Qh(s,M,b/h)+(t.brake?s.brake:0)+.6*Math.sin(C)**2,Ft=Bo(s,r.power,S,l,h);r.feet+=(Ft/I-r.feet)*(1-Math.exp(-Ze/2.5));const wt=Math.cos(M),fe=Math.sin(M),Et=I*(ie*fe-Nt*wt)+Ft,Wt=I*s.cyb*Math.sin(C),Ue=I*(ie*wt+Nt*fe);f+=Ue/a/fh;for(let it=0;it<3;it++)i.v[it]+=(Et*y[it]+Wt*x[it]+Ue*_[it])/s.mass*Ze;i.v[1]-=Wi*Ze;const Ae=s.chord/(2*b),D=1-.75*F,E=Math.min(s.helix,s.pMax*k),$=.7*Math.sqrt(-s.cma*I*s.chord*s.iy)*(1-F),et=I*s.chord*s.cma*(Math.sin(M)-Math.sin(Y+(M>s.stall?0:U)))+$*((Ue*wt+Et*fe)/s.mass-Wi*(_[1]*wt+y[1]*fe))/b,st=-I*s.chord*s.cmq*Ae+$,tt=I*s.span*(s.clb*C-s.clp*E*r.s[1]*D+s.clr*k*z),Dt=-I*s.span*s.clp*k*(1-s.spin*F),ft=Math.hypot(x[1],_[1])||1,At=Wi*-x[1]/ft/b*(Math.abs(y[1])<.9?1-W:0)+N*Math.sin(tn(M,-.3,.3)),Ct=1.5*Math.sqrt(s.cnb*I*s.span*s.iz)*(1-F*Math.min(1,3*Math.max(p?0:Math.abs(r.s[0]),Math.abs(r.s[2])))),ot=.15+.85*F,vt=Math.min(1,(n.start*1.2)**2/(b*b)),zt=I*s.span*(s.cnb*(Math.sin(C)+s.slip*r.s[2]*vt)+(s.cnp*k*N+s.adverse*r.s[1]*D)*ot-s.cnr*k*At)+Ct*At-I*s.span*s.prop*ot*tn(Ft/I-r.feet,-.15,.35),Lt=-I*s.span*s.cnr*k+Ct;i.w=[(B+(et+(s.iz-s.ix)*N*z)/s.iy*Ze)/(1+st/s.iy*Ze),(N+(tt+(s.iy-s.iz)*B*z)/s.ix*Ze)/(1+Dt/s.ix*Ze),(z+(zt+(s.ix-s.iy)*N*B)/s.iz*Ze)/(1+Lt/s.iz*Ze)];for(let it=0;it<3;it++)i.w[it]=tn(i.w[it],-9,9);i.q=Or(Be(i.q,Be(Be(qe([1,0,0],i.w[0]*Ze),qe([0,0,1],-i.w[1]*Ze)),qe([0,1,0],-i.w[2]*Ze)))),r.aoa=M,r.slip=C,r.stalled=F,r.mach=b/h}r.g=f;const v=[],m=re(i.at,i.v[0]/Fe,i.v[1]/Fe,i.v[2]/Fe);return _0(i,m,e,n,v,!0)||M0(i,e,n,v,!0),v}const gr=(i,t,e,n=1300)=>({name:"a pair of 20 mm cannon it never had",rpm:n,spin:0,speed:860,drag:6e-4,spread:4,bite:.42,kick:0,at:[[i,t,e],[-i,t,e]],meet:350}),Ff={hornet:{name:"M61 Vulcan, 20 mm",rpm:6e3,spin:.3,speed:1050,drag:45e-5,spread:4,bite:.32,kick:17e3,at:[[0,.45,-8.3]]},warthog:{name:"GAU-8 Avenger, 30 mm",rpm:3900,spin:.55,speed:1010,drag:18e-5,spread:5,bite:1,kick:45e3,at:[[-.1,-.5,-8.6]]},spitfire:{name:"two Hispano 20 mm cannon",rpm:1300,spin:0,speed:860,drag:6e-4,spread:4,bite:.32,kick:0,at:[[2.35,-.2,-1.6],[-2.35,-.2,-1.6]],meet:230},triplane:{name:"two LMG 08/15 machine guns, 7.92 mm",rpm:900,spin:0,speed:820,drag:.0011,spread:6,bite:.12,kick:0,at:[[.13,.5,-1.4],[-.13,.5,-1.4]]},stunt:gr(1.6,-.35,-1.6),cessna:gr(2.2,.75,-.8),jumbo:gr(6,-3,-14),concorde:gr(3,-1.4,-12),blackbird:gr(1.6,-.3,-14),paper:gr(.8,.1,-3)},tu=i=>Ff[i]??Ff.stunt,Of=9.81,pM=4;class mM{constructor(t){this.gun=t}turning=0;owed=0;turn=0;rng=625341585;suit(t){this.gun=t,this.turning=this.owed=0}draw(){this.rng=this.rng+1831565813|0;let t=Math.imul(this.rng^this.rng>>>15,1|this.rng);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}pull(t,e,n,s,r){const a=this.gun,o=this.turning;if(this.turning=t?a.spin?Math.min(1,o+e/a.spin):1:a.spin?Math.max(0,o-e/(a.spin*2)):0,!t)return this.owed=0,[];!o&&!a.spin&&(this.owed=1);const c=a.rpm/60*(o+this.turning)*.5;this.owed+=c*e;const l=Ie(s),h=Xn(s),u=ns(s),f=[];for(;this.owed>=1;this.owed--){const p=a.at[this.turn++%a.at.length],g=Math.min(e,(this.owed-1)/Math.max(1,c)),v=this.draw()*Math.PI*2,m=a.spread/1794*Math.sqrt(-2*Math.log(1-this.draw()*.9999)),d=Math.cos(v)*m-(a.meet?p[0]/a.meet:0),y=Math.sin(v)*m,x=[0,0,0],_=[0,0,0];for(let w=0;w<3;w++)x[w]=r[w]+a.speed*(l[w]+h[w]*d+u[w]*y),_[w]=h[w]*p[0]+u[w]*p[1]-l[w]*p[2]+(x[w]-r[w])*g;f.push({at:re(n,..._),v:x,age:g,bite:a.bite})}return f}}function dh(i,t,e,n=1){const s=Math.hypot(...i.v),r=1/(1+e*n*s*t);i.at=re(i.at,i.v[0]*t,i.v[1]*t-Of*t*t/2,i.v[2]*t),i.v=[i.v[0]*r,(i.v[1]-Of*t)*r,i.v[2]*r],i.age+=t}function gM(i,t,e,n,s,r=1){const a=Ie(e),o={at:re(t,a[0]*12,a[1]*12,a[2]*12),v:[n[0]+a[0]*i.speed,n[1]+a[1]*i.speed,n[2]+a[2]*i.speed],age:0};let c=null;for(;o.age<3;){if(dh(o,1/90,i.drag,r),s(o.at))return{at:o.at,hit:!0};!c&&o.age>1.5&&(c=o.at)}return{at:c,hit:!1}}class vM{constructor(t){this.apart=t}open=[];since=0;add(t){for(const e of this.open)if(this.apart(e.at,t.at)<7){e.n++,e.bite+=t.bite;const n=1/e.n;e.at={lon:e.at.lon+(t.at.lon-e.at.lon)*n,lat:e.at.lat+(t.at.lat-e.at.lat)*n,alt:e.at.alt+(t.at.alt-e.at.alt)*n};return}this.open.push({at:{...t.at},v:[...t.v],bite:t.bite,n:1})}take(t){if((this.since+=t)<.1)return[];this.since=0;const e=[];for(let n=this.open.length-1;n>=0;n--){const s=this.open[n];if(s.bite<.8&&s.n<9){this.open.length>40&&this.open.splice(n,1);continue}this.open.splice(n,1),e.push({at:s.at,v:s.v,r:xM(s.bite)})}return e}clear(){this.open.length=0}}const xM=i=>Math.max(4.5,Math.min(10,4.8*Math.cbrt(i))),fa=1.943844,wr=3.28084,zr=1852,_M=i=>i*fa,w0=i=>i*wr,S0=i=>Math.round(i).toLocaleString("en"),Qe=(i,t=1)=>`${S0(Math.round(w0(i)/t)*t)} ft`,Po=i=>i<900?Qe(i,i<60?1:10):i<18e3?`${(i/zr).toFixed(1)} nm`:`${S0(i/zr)} nm`,gs=255,MM=5e3;function yM(i){const t=[];for(const e of i)t.length&&t.at(-1).from===e.from&&t.pop(),t.at(-1)?.dye!==e.dye&&t.push({...e});return t[0]&&(t[0].from=0),t.length>1||t[0]?.dye===gs?t:void 0}function bM(i,t,e){let n=e;for(const s of i.ink??[]){if(s.from>t)break;n=s.dye}return n}const zf=2,wM=864e3,Go=1e7,E0=20,T0=1e3;class SM{constructor(t=10){this.hz=t}s=[];ink=[];dye=0;get n(){return this.s.length/7}get seconds(){return Math.max(0,this.n-1)/this.hz}push(t,e){this.ink.at(-1)?.dye!==this.dye&&this.ink.push({from:this.n,dye:this.dye}),this.s.push(t.lon,t.lat,t.alt,...e)}cut(t){this.s.length=Math.max(0,Math.min(this.n,t))*7,this.ink=this.ink.filter(e=>e.from<this.n)}drop(t){this.s.splice(0,Math.max(0,t)*7),this.ink=A0(this.ink,t)}inkOf(t){let e=this.dye;for(const n of this.ink){if(n.from>t)break;e=n.dye}return e}clear(){this.s.length=0,this.ink=[]}pose(t){const e=t*7,n=this.s;return{at:{lon:n[e],lat:n[e+1],alt:n[e+2]},q:[n[e+3],n[e+4],n[e+5],n[e+6]]}}flight(){return EM(Array.from({length:this.n},(t,e)=>this.pose(e)),this.hz,this.ink)}}const A0=(i,t)=>{const e=[];for(const n of i)n.from<=t?(e.length=0,e.push({from:0,dye:n.dye})):e.push({from:n.from-t,dye:n.dye});return e};function EM(i,t,e=[]){const n=i.length,s={hz:t,n,lon:new Float64Array(n),lat:new Float64Array(n),alt:new Float64Array(n),q:new Float64Array(n*4)};return i.forEach((r,a)=>{s.lon[a]=r.at.lon,s.lat[a]=r.at.lat,s.alt[a]=r.at.alt,s.q.set(r.q,a*4)}),e.length&&(s.ink=e.map(r=>({...r}))),s}const va=i=>Math.max(0,i.n-1)/i.hz,qn=(i,t)=>({at:{lon:i.lon[t],lat:i.lat[t],alt:i.alt[t]},q:[i.q[t*4],i.q[t*4+1],i.q[t*4+2],i.q[t*4+3]]});function jl(i,t,e){t=Math.max(0,Math.min(i.n-1,Math.round(t))),e=Math.max(t,Math.min(i.n-1,Math.round(e)));const n=i.ink&&A0(i.ink,t).filter(s=>s.from<=e-t);return{...n?{ink:n}:{},hz:i.hz,n:e-t+1,lon:i.lon.slice(t,e+1),lat:i.lat.slice(t,e+1),alt:i.alt.slice(t,e+1),q:i.q.slice(t*4,(e+1)*4)}}const eu=(i,t)=>i-360*Math.round((i-t)/360);function Sn(i,t){const e=Math.max(0,Math.min(i.n-1,t*i.hz)),n=Math.min(i.n-2,Math.floor(e));if(i.n<2)return qn(i,0);const s=e-n,r=l=>{const h=l(n),u=l(n+1);return a(n?l(n-1):2*h-u,h,u,n+2<i.n?l(n+2):2*u-h)},a=(l,h,u,f)=>h+.5*s*(u-l+s*(2*l-5*h+4*u-f+s*(3*(h-u)+f-l))),o=i.lon[n],c=r(l=>eu(i.lon[l],o));return{at:{lon:c>180?c-360:c<-180?c+360:c,lat:r(l=>i.lat[l]),alt:r(l=>i.alt[l])},q:jh(qn(i,n).q,qn(i,n+1).q,s)}}function TM(i){let t=0;for(let e=1;e<i.n;e++)t+=zo(qn(i,e-1).at,qn(i,e).at);return t}class AM{b=[];int(t){let e=t<0?-t*2-1:t*2;for(;e>=128;)this.b.push(e%128|128),e=Math.floor(e/128);this.b.push(e)}}class RM{constructor(t,e=0){this.b=t,this.at=e}int(){let t=0,e=1;for(let n=0;n<8;n++){const s=this.b[this.at++];if(s===void 0)throw new Error("flight: ends too soon");if(t+=(s&127)*e,s<128)return t%2?-(t+1)/2:t/2;e*=128}throw new Error("flight: a number too long")}}function CM(i){const t=new AM,e=yM(i.ink??[]);if(t.b.push(65,67,83,89,e?2:1),t.int(i.hz),t.int(i.n),e){t.int(e.length);let a=0;for(const o of e)t.int(o.from-a),t.int(o.dye),a=o.from}const n=(a,o)=>{let c=0,l=0;for(let h=0;h<i.n;h++){const u=Math.round(a[h]*o),f=u-c;t.int(h>1?f-l:f),c=u,l=f}},s=Float64Array.from(i.lon);for(let a=1;a<i.n;a++)s[a]=eu(s[a],s[a-1]);n(s,Go),n(i.lat,Go),n(i.alt,E0);const r=Float64Array.from(i.q);for(let a=1;a<i.n;a++){let o=0;for(let c=0;c<4;c++)o+=r[a*4+c]*r[a*4-4+c];if(o<0)for(let c=0;c<4;c++)r[a*4+c]*=-1}for(let a=0;a<4;a++){let o=0;for(let c=0;c<i.n;c++){const l=Math.round(r[c*4+a]*T0);t.int(l-o),o=l}}return Uint8Array.from(t.b)}function PM(i){if(i[0]!==65||i[1]!==67||i[2]!==83||i[3]!==89)throw new Error("flight: not one");if(i[4]!==1&&i[4]!==zf)throw new Error(`flight: version ${i[4]}, this game reads ${zf}`);const t=new RM(i,5),e=t.int(),n=t.int();if(e<1||e>60||n<2||n>wM||n*7>i.length)throw new Error("flight: rate or count");let s;if(i[4]===2){const h=t.int();if(h<1||h>MM||h>n)throw new Error("flight: its ink");s=[];let u=0;for(let f=0;f<h;f++){const p=t.int(),g=t.int();if(u+=p,(f?p<1:p!==0)||u>=n||g<0||g>255)throw new Error("flight: its ink");s.push({from:u,dye:g})}}const r=h=>{const u=new Float64Array(n);let f=0,p=0;for(let g=0;g<n;g++){const v=g>1?t.int()+p:t.int();f+=v,p=v,u[g]=f/h}return u},a=r(Go),o=r(Go),c=r(E0),l=new Float64Array(n*4);for(let h=0;h<4;h++){let u=0;for(let f=0;f<n;f++)u+=t.int(),l[f*4+h]=u/T0}for(let h=0;h<n;h++){a[h]=eu(a[h],0);const u=Math.hypot(l[h*4],l[h*4+1],l[h*4+2],l[h*4+3]);if(!(Math.abs(o[h])<=85.1)||!(c[h]>-1e3&&c[h]<1e5)||!(u>.5&&u<2))throw new Error("flight: leaves the world");for(let f=0;f<4;f++)l[h*4+f]/=u}return{hz:e,n,lon:a,lat:o,alt:c,q:l,...s?{ink:s}:{}}}const sa=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Vi=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],ti=i=>{const t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]};function Vo(i,t){i=ti(i);let e=Vi(i,t);Math.hypot(...e)<1e-4&&(e=Vi(i,[1,0,0])),e=ti(e),t=Vi(e,i);const n=[e[0],t[0],-i[0],e[1],t[1],-i[1],e[2],t[2],-i[2]],s=n[0]+n[4]+n[8];if(s>0){const a=Math.sqrt(s+1)*2;return[(n[7]-n[5])/a,(n[2]-n[6])/a,(n[3]-n[1])/a,a/4]}if(n[0]>n[4]&&n[0]>n[8]){const a=Math.sqrt(1+n[0]-n[4]-n[8])*2;return[a/4,(n[1]+n[3])/a,(n[2]+n[6])/a,(n[7]-n[5])/a]}if(n[4]>n[8]){const a=Math.sqrt(1+n[4]-n[0]-n[8])*2;return[(n[1]+n[3])/a,a/4,(n[5]+n[7])/a,(n[2]-n[6])/a]}const r=Math.sqrt(1+n[8]-n[0]-n[4])*2;return[(n[2]+n[6])/r,(n[5]+n[7])/r,r/4,(n[3]-n[1])/r]}const Lo=["chase","far","nose","wing","back","ground"],LM={chase:"Behind",far:"Far behind",nose:"Nose",wing:"Wing tip",back:"Looking back",ground:"Watched go by"},DM={yaw:0,pitch:0};class ph{f=[0,0,-1];u=[0,1,0];fast=0;fresh=!0;was=null;lean=0;calm=1;right=1;size=1;cruise=95;top=250;suit(t,e,n){this.size=Math.max(.95,(t/8.4)**.85),this.cruise=e,this.top=n}reset(){this.fresh=!0}see(t,e,n,s,r=1,a=DM,o){const c=Ie(e),l=ns(e),h=o&&n>8?ti(o):c,u=z=>this.fresh?1:1-Math.exp(-s*z),f=z=>{const k=Math.max(0,Math.min(1,z));return k*k*(3-2*k)},p=.6*f((Math.acos(Math.max(-1,Math.min(1,sa(c,h))))-.07)/.25),g=ti([0,1,2].map(z=>h[z]+(c[z]-h[z])*p));let v=0,m=0;if(this.was&&s>0&&!this.fresh){const z=Be([-this.was[0],-this.was[1],-this.was[2],this.was[3]],e),k=z[3]<0?-2:2;m=z[0]*k/s,v=-z[2]*k/s}this.was=[...e];const d=u(5.5);this.f=ti([0,1,2].map(z=>this.f[z]+(g[z]-this.f[z])*d));const y=this.f,x=ti(Vi(y,this.u));this.u=Vi(x,y);const _=Math.hypot(y[0],y[2]),w=_>.001?[-y[2]/_,0,y[0]/_]:x,S=Vi(w,y),T=Math.atan2(sa(l,w),sa(l,S));this.calm+=(1-f((Math.abs(v)-.5)/.9)-this.calm)*u(Math.abs(v)>.9?12:3),this.lean+=(Math.max(-1.2,Math.min(1.2,T))*.36*(1-f((Math.abs(T)-1.35)/.6))*this.calm-this.lean)*u(3.2);const A=Math.atan2(sa(this.u,w),sa(this.u,S)),b=Math.abs(A)>1.4&&Math.abs(m)>.15;this.right+=((b?0:1)-this.right)*u(b?20:1.6);const M=Math.atan2(Math.sin(this.lean-A),Math.cos(this.lean-A))*u(4.5*this.right*f((_-.2)/.4)),C=this.fresh?9:2.6*s;this.fresh&&_<.2?this.u=l:this.u=Hs(qe(y,Math.max(-C,Math.min(C,M))),this.u),this.fast+=(Math.max(0,Math.min(1,(n-this.cruise+5)/(this.top-this.cruise+5)))-this.fast)*(this.fresh?1:1-Math.exp(-s*1.5)),this.fresh=!1;let P=this.f,I=ti(Vi(Vi(this.f,this.u),this.f));if(a.yaw||a.pitch){const z=Be(qe(I,-a.yaw),qe(ti(Vi(P,I)),a.pitch));P=Hs(z,P),I=Hs(z,I)}const F=(19+5*this.fast)*this.size*r,B=5.2*this.size*r;return{at:re(t,-P[0]*F+I[0]*B,-P[1]*F+I[1]*B,-P[2]*F+I[2]*B),q:Vo([P[0]-I[0]*.1,P[1]-I[1]*.1,P[2]-I[2]*.1],I),fov:62+16*this.fast}}}class IM{chase=new ph;cam_="chase";from=null;t=1;last=null;spot=null;side=1;held=0;swing={yaw:0,pitch:0};want={yaw:0,pitch:0};shape=[4.5,4.3,4.1];get cam(){return this.cam_}set cam(t){t!==this.cam_&&(this.last&&(this.from={off:De(this.last.at,this.last.v.at),q:this.last.v.q,fov:this.last.v.fov},this.t=0),this.cam_=t,this.spot=null,this.ahead())}get away(){return Math.abs(this.want.yaw)+Math.abs(this.want.pitch)>.01}look(t,e){this.want.yaw+=t,this.want.pitch=Math.max(-1.3,Math.min(1.3,this.want.pitch+e))}ahead(){this.want.pitch=0,this.want.yaw=0;const t=Math.PI*2;this.swing.yaw-=Math.round(this.swing.yaw/t)*t}reset(){this.chase.reset(),this.spot=null,this.last=null,this.t=1}get inside(){return this.cam_==="nose"?this.t>.7:!!this.from&&this.t<.3&&Math.hypot(...this.from.off)<this.shape[1]*1.5}turned(t){const e=1-Math.exp(-t*14);return this.swing.yaw+=(this.want.yaw-this.swing.yaw)*e,this.swing.pitch+=(this.want.pitch-this.swing.pitch)*e,this.swing}see(t,e,n,s,r){this.turned(s);const a=Math.hypot(...n),o=this.swing,c=this.cam_,[l,h,u]=this.shape,f=(v,m,d)=>{const y=Hs(e,[v,m,d]);return re(t,y[0],y[1],y[2])};let p=this.chase.see(t,e,a,s,c==="far"?2.3:1,c==="back"?{yaw:o.yaw+Math.PI,pitch:o.pitch}:o,n);const g=Be(qe([0,1,0],-o.yaw),qe([1,0,0],o.pitch));if(c==="nose")p={at:f(0,h*.12+.3,-h*.75),q:Be(e,g),fov:74};else if(c==="wing"){const v=[l*1.35+3,1.2+l*.2,u+l*1.1],m=ti([-v[0]*.8,-v[1]*.5,-v[2]-h*1.1]);p={at:f(...v),q:Be(Be(e,Vo(m,[0,1,0])),g),fov:66}}else if(c==="ground"){if(this.held+=s,!this.spot||zo(this.spot,t)>Math.max(500,a*4.2)+h*12||this.held>9){const y=Math.hypot(n[0],n[2])||1,x=Math.max(90,a*2.3),_=(14+h*3)*(this.side=-this.side);this.spot=re(t,n[0]/y*x+-n[2]/y*_,n[1]*2.3-4,n[2]/y*x+n[0]/y*_),this.held=0}const v=r(this.spot.lon,this.spot.lat);this.spot.alt<v+3&&(this.spot.alt=v+3);const m=De(this.spot,t),d=Math.hypot(...m);p={at:this.spot,q:Be(Vo(ti(m),[0,1,0]),g),fov:Math.max(14,Math.min(62,Math.atan((26+h*4)/d)*360/Math.PI))}}if(this.from&&this.t<1){this.t=Math.min(1,this.t+s/.55);const v=this.t*this.t*(3-2*this.t),m=De(t,p.at),d=this.from.off;p={at:re(t,d[0]+(m[0]-d[0])*v,d[1]+(m[1]-d[1])*v,d[2]+(m[2]-d[2])*v),q:jh(this.from.q,p.q,v),fov:this.from.fov+(p.fov-this.from.fov)*v}}return this.last={v:p,at:{...t}},p}}class UM{constructor(t,e,n=1){this.f=t,this.floor=e,this.size=n}spot=null;left=0;side=1;n=0;aim=[0,0,-1];see(t,e){const n=Sn(this.f,t),s=va(this.f);if(this.left-=e,!this.spot||this.left<=0||zo(this.spot,n.at)>900*this.size){this.n++,this.side=-this.side,this.left=3.6;const c=Sn(this.f,Math.min(s,t+1.7)),l=Ie(c.q),h=Math.hypot(l[0],l[2])||1,u=[26,60,34,110][this.n%4]*this.size,f=[4,22,-5,40][this.n%4]*this.size;this.spot=re(c.at,-l[2]/h*u*this.side,f,l[0]/h*u*this.side),this.spot.alt=Math.max(this.spot.alt,this.floor(this.spot.lon,this.spot.lat)+3),this.aim=[0,0,0]}const r=Math.cos(this.spot.lat*Math.PI/180)*111319.49,a=ti([((n.at.lon-this.spot.lon+540)%360-180)*r,n.at.alt-this.spot.alt,-(n.at.lat-this.spot.lat)*111319.49]);this.aim=Math.hypot(...this.aim)<.5?a:ti([0,1,2].map(c=>this.aim[c]+(a[c]-this.aim[c])*(1-Math.exp(-e*14))));const o=zo(this.spot,n.at);return{at:this.spot,q:Vo(this.aim,[0,1,0]),fov:Math.max(16,Math.min(60,Math.atan(34*this.size/o)*360/Math.PI))}}}const ln={uSun:{value:new V(-.55,.42,.45).normalize()},uEye:{value:0},uTime:{value:0}},Kt=`precision highp float; precision highp int;
`,Yn=`
vec3 bend(vec3 p) { p.y -= dot(p.xz, p.xz) / 12756274.0; return p; }
`,xn=`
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
// chance by whole numbers. A hash of fractions is not the same number twice: a phone's compiler folds h(i) and h(i + 1) differently, two
// squares of noise then disagree about the corner they share, and the clouds came out in tiles (an Android phone, 2026-12-28)
float h21(vec2 p) { ivec2 i = ivec2(floor(p)); uint n = uint(i.x) * 1597334677u ^ uint(i.y) * 3812015801u; n = (n ^ (n >> 15u)) * 2246822519u; n ^= n >> 13u; n *= 3266489917u; return float(n >> 8u) / 16777216.0; }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
vec4 film(vec3 c) {
  c *= 0.62;
  c = clamp((c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0);
  return vec4(mix(12.92 * c, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)), 1.0);
}
`,kM=Kt+Yn+`uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal, color; out vec3 vP, vN, vC;
void main() { vec4 p = modelMatrix * vec4(position, 1.0); vP = bend(p.xyz); vN = mat3(modelMatrix) * normal; vC = color; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,NM=Kt+xn+`uniform float uGhost; in vec3 vP, vN, vC; out vec4 o;
void main() {
  vec3 n = normalize(vN), v = normalize(vP), b = reflect(v, n); if (dot(n, v) > 0.0) n = -n;
  float f = 0.05 + 0.55 * pow(1.0 - max(dot(-v, n), 0.0), 4.0);
  vec3 c = vC * light(n) + skyAt(normalize(vec3(b.x, abs(b.y), b.z))) * f + SUNLIGHT * 1.5 * pow(max(dot(b, uSun), 0.0), 60.0) * 0.35;
  if (uGhost > 0.0) { c = vC * 0.6 + skyAt(vec3(0, 1, 0)) * 0.8 + vec3(0.6, 0.9, 1.2) * pow(1.0 - max(dot(-v, n), 0.0), 2.0); o = film(c); o.a = uGhost * smoothstep(3.0, 12.0, length(vP)); return; }
  o = film(air(c, vP));
}`,Bf=[{body:16052714,trim:15021355,belly:2832981},{body:2060241,trim:16765503,belly:16052714},{body:16761902,trim:1842210,belly:1842210},{body:2792815,trim:16052714,belly:1456172}],Wo=(i,t,e)=>i+(t-i)*e;class FM{pos=[];col=[];c=new ue;tri(t,e,n,s){this.c.set(s),this.pos.push(...t,...e,...n);for(let r=0;r<3;r++)this.col.push(this.c.r,this.c.g,this.c.b)}quad(t,e,n,s,r){this.tri(t,e,n,r),this.tri(t,n,s,r)}body(t,e,n=20,s=2){const r=(a,o)=>{const c=o/n*Math.PI*2,l=Math.sin(c),h=Math.cos(c),u=2/s;return[(a[5]??0)+Math.sign(l)*Math.abs(l)**u*a[1],a[4]+Math.sign(h)*Math.abs(h)**u*(h>0?a[2]:a[3]),a[0]]};for(let a=0;a+1<t.length;a++)for(let o=0;o<n;o++){const c=Math.cos((o+.5)/n*Math.PI*2),l=typeof e=="number"?e:e(a,c,o<n/2?1:-1);this.quad(r(t[a],o),r(t[a+1],o),r(t[a+1],o+1),r(t[a],o+1),l)}}wing(t,e,n,s=4){const r=[[0,0],[.04,.55],[.14,.88],[.35,1],[.7,.55],[1,.03]],a=(t.length-1)*s,o=(c,l,h)=>{const u=Math.min(t.length-2,Math.floor(c/s)),f=c/s-u,p=t[u],g=t[u+1],v=y=>Wo(p[y],g[y],f),m=r[l],d=m[1]*v(3)*v(4)*h/2;return[v(0)+e[0]*d,v(1)+e[1]*d,v(2)+m[0]*v(3)+e[2]*d]};for(let c=0;c<a;c++)for(let l=0;l+1<r.length;l++)for(const h of[1,-1])this.quad(o(c,l,h),o(c,l+1,h),o(c+1,l+1,h),o(c+1,l,h),typeof n=="number"?n:n((c+.5)/a,(r[l][0]+r[l+1][0])/2,h));for(let c=0;c+1<r.length;c++)this.quad(o(a,c,1),o(a,c+1,1),o(a,c+1,-1),o(a,c,-1),typeof n=="number"?n:n(1,.5,1))}rod(t,e,n,s,r=n,a=8){const o=new V(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),c=new V(0,1,0).cross(o);c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize();const l=c.clone().cross(o),h=(u,f,p)=>{const g=f/a*Math.PI*2,v=Math.cos(g)*p,m=Math.sin(g)*p;return[u[0]+c.x*v+l.x*m,u[1]+c.y*v+l.y*m,u[2]+c.z*v+l.z*m]};for(let u=0;u<a;u++)this.quad(h(t,u,n),h(e,u,r),h(e,u+1,r),h(t,u+1,n),s),this.tri(t,h(t,u,n),h(t,u+1,n),s),this.tri(e,h(e,u+1,r),h(e,u,r),s)}wheel(t,e,n,s,r){this.rod([t-r/2,e,n],[t+r/2,e,n],s,1513756,s,14),this.rod([t-r*.53,e,n],[t+r*.53,e,n],s*.5,12172996,s*.5,10)}target(t,e,n,s,r){s.forEach(([o,c],l)=>{const h=f=>{const p=f/24*Math.PI*2,g=Math.cos(p)*o,v=Math.sin(p)*o,m=l+1;return[t[0]+e[0]*g+n[0]*v+r[0]*m,t[1]+e[1]*g+n[1]*v+r[1]*m,t[2]+e[2]*g+n[2]*v+r[2]*m]},u=[t[0]+r[0]*(l+1),t[1]+r[1]*(l+1),t[2]+r[2]*(l+1)];for(let f=0;f<24;f++)this.tri(u,h(f),h(f+1),c)})}mesh(){const t=new be,e=this.pos,n=Array.from({length:e.length/3},(o,c)=>c);t.setAttribute("position",new de(e,3)),t.setAttribute("color",new de(this.col,3)),t.setIndex(n),t.computeVertexNormals();const s=t.getAttribute("normal"),r=new Map;for(let o=0;o<e.length/3;o++){const c=`${e[o*3].toFixed(3)},${e[o*3+1].toFixed(3)},${e[o*3+2].toFixed(3)}`,l=r.get(c);l?l.push(o):r.set(c,[o])}const a=Float32Array.from(s.array);for(const o of r.values())for(const c of o){let l=0,h=0,u=0;for(const p of o)a[c*3]*a[p*3]+a[c*3+1]*a[p*3+1]+a[c*3+2]*a[p*3+2]>.6&&(l+=a[p*3],h+=a[p*3+1],u+=a[p*3+2]);const f=Math.hypot(l,h,u)||1;s.setXYZ(c,l/f,h/f,u/f)}return t}}const nu=1054752,iu=10133672,R0=[16726832,16749824,16766474,3458905,689407,6184166,12540658];function C0(i,t){const{body:e,trim:n,belly:s}=t;i.body([[-4.3,.05,.05,.05,0],[-4.05,.42,.42,.42,0],[-3.4,.62,.64,.64,0],[-2.2,.66,.74,.74,.02],[-.6,.6,.74,.74,.05],[1.2,.44,.56,.56,.12],[3,.24,.34,.34,.22],[4.1,.08,.16,.16,.3]],(r,a)=>r<2?n:a<-.35?s:Math.abs(a)<.28&&r>2?n:e),i.body([[-1.7,.05,.05,.05,.7],[-1.2,.34,.36,.36,.72],[-.4,.38,.5,.5,.72],[.5,.3,.36,.36,.66],[1.3,.05,.05,.05,.6]],nu);for(const r of[-1,1])i.wing([[.4*r,-.25,-1.7,1.75,.14],[4.5*r,.05,-1.35,.95,.14]],[0,1,0],(a,o,c)=>a>.66||c<0?n:e,6),i.wing([[.1*r,.3,3,1.05,.1],[1.7*r,.34,3.35,.6,.1]],[0,1,0],(a,o,c)=>c<0?n:e),i.rod([.55*r,-.5,-1.2],[1.05*r,-1.25,-1.35],.05,e),i.wheel(1.05*r,-1.3,-1.35,.24,.16);return i.wing([[0,.35,2.7,1.3,.09],[0,1.75,3.6,.62,.09]],[1,0,0],n),{props:[[0,0,-4.12,1]]}}function OM(i,t){const{body:e,trim:n}=t,s=1780280;i.body([[-2.45,.1,.1,.1,0],[-2.4,.42,.3,.36,-.02],[-2.1,.5,.38,.46,-.02],[-1.15,.53,.46,.6,-.02],[-.45,.55,.95,.66,0],[.75,.56,1,.66,0],[1.7,.47,.72,.52,.06],[3.2,.27,.4,.3,.2],[5.1,.09,.22,.14,.32]],(r,a)=>r===3&&a>.25||(r===4||r===5)&&a>.28&&a<.93?s:Math.abs(a+.12)<.16?n:e,24,2.7);for(const r of[-1,1])i.wing([[0,.98,-.52,1.63,.13],[2.6*r,1.03,-.52,1.63,.13],[5.5*r,1.12,-.3,1.12,.1]],[0,1,0],(a,o)=>a>.86?n:o>.8?14868440:e,5),i.rod([.5*r,-.42,.05],[2.55*r,.94,.05],.055,e),i.rod([.42*r,-.55,.3],[1.22*r,-1.12,.36],.055,e),i.wheel(1.27*r,-1.17,.36,.22,.16),i.body([[-.1,.03,.03,.03,-1.12,1.27*r],[.12,.13,.14,.16,-1.1,1.27*r],[.5,.12,.13,.15,-1.1,1.27*r],[.95,.02,.02,.02,-1.06,1.27*r]],n,10),i.wing([[.05*r,.34,4.05,1.2,.09],[1.72*r,.34,4.35,.8,.09]],[0,1,0],e);return i.wing([[0,.45,2.7,.3,.1],[0,.6,3.6,1.75,.08],[0,1.68,4.55,.88,.09]],[1,0,0],r=>r>.75?n:e),i.rod([0,-.4,-1.95],[0,-1.1,-2],.045,iu),i.wheel(0,-1.18,-2,.19,.14),i.body([[-2.75,.02,.02,.02,0],[-2.6,.12,.12,.12,0],[-2.42,.17,.17,.17,0]],n,12),{props:[[0,0,-2.58,.95]]}}function zM(i){const s=(l,h)=>Math.sin(l*1.15+h*.7)+Math.sin(h*1.5-l*.55+1.3)>.1?5069370:7034424,r=[-2.75,-2.2,-1.4,-.5,.35,1.2,2.2,3.2,4.3,5.4,6.1],a=[.3,.4,.43,.44,.43,.41,.35,.27,.18,.09,.03],o=[.32,.42,.47,.52,.58,.62,.52,.42,.32,.22,.08],c=[.36,.5,.62,.68,.68,.6,.48,.36,.25,.15,.06];i.body(r.map((l,h)=>[l,a[h],o[h],c[h],.02+h*.012]),(l,h,u)=>h<-.45?11122868:l===8?13226692:s(u*2+h,r[l]+.4),22,2.2),i.body([[-3.3,.02,.02,.02,0],[-3.05,.19,.19,.19,0],[-2.75,.29,.29,.31,0]],13226692,16),i.body([[.05,.05,.05,.05,.56],[.4,.25,.32,.3,.6],[.9,.28,.38,.3,.62],[1.4,.25,.3,.3,.6],[1.9,.14,.1,.2,.55]],nu,16);for(const l of[-1,1]){const h=[0,.15,.3,.45,.6,.72,.82,.9,.96,.995].map(f=>{const p=2.55*Math.sqrt(1-f*f);return[5.6*f*l,-.42+.56*f,-.72+(2.55-p)*.33,Math.max(.12,p),.13-.05*f]});i.wing(h,[0,1,0],(f,p,g)=>g<0?11122868:s(f*5.6*l,p*2.4),2),i.target([3.95*l,.075,.27],[1,.1*l,0],[0,0,1],[[.62,2308715],[.24,11023148]],[0,.012,0]),i.target([4*l,-.135,.27],[1,.1*l,0],[0,0,1],[[.6,2308715],[.44,15328986],[.22,11023148]],[0,-.012,0]),i.target([.345*l,.1,2.75],[0,1,0],[-.09*l,0,1],[[.36,14266940],[.31,2308715],[.2,15328986],[.12,11023148]],[.008*l,0,0]),i.body([[.05,.3,.12,.2,-.44,1.55*l],[.9,.3,.1,.22,-.42,1.55*l],[1.4,.26,.05,.05,-.36,1.55*l]],11122868,12,4),i.rod([2.35*l,-.2,-1.35],[2.35*l,-.2,-.4],.05,iu,.06);for(let f=0;f<6;f++)i.rod([.38*l,.2,-2.1+f*.24],[.5*l,.17,-1.98+f*.24],.045,5917248,.045,6);const u=[0,.4,.7,.9,.99].map(f=>{const p=1.25*Math.sqrt(1-f*f);return[1.6*f*l,.28,4.35+(1.25-p)*.35,Math.max(.08,p),.09]});i.wing(u,[0,1,0],(f,p,g)=>g<0?11122868:s(f*2*l,5+p),2)}return i.wing([[0,.25,4.5,1.5,.08],[0,.8,4.75,1.35,.08],[0,1.3,5.02,.98,.08],[0,1.58,5.3,.5,.08],[0,1.66,5.5,.12,.08]],[1,0,0],(l,h)=>s(1+l*1.5,5+h),3),{props:[[0,0,-2.95,1.64]]}}function BM(i,t){const{trim:a}=t,o=(c,l)=>l>.45?8226963:l<-.3?11844803:10003115;i.body([[-9.2,.03,.03,.03,-.12],[-8.6,.2,.2,.2,-.1],[-7.7,.38,.38,.36,-.06],[-6.6,.5,.5,.48,0],[-5.4,.56,.58,.55,.03],[-3.6,.62,.72,.6,.05],[-1.6,.7,.78,.62,.05],[1.2,.72,.66,.6,.05],[4.2,.6,.42,.5,.02],[5.9,.35,.22,.3,0]],(c,l)=>c<2?9081755:o(c,l),20,2.3),i.body([[-6.7,.05,.03,.05,.46],[-6.1,.33,.36,.2,.5],[-5.2,.4,.58,.2,.52],[-4.2,.4,.56,.2,.56],[-3.2,.3,.32,.2,.66],[-2.4,.1,.1,.1,.74]],2828834,18);for(const c of[-1,1])i.wing([[.55*c,.32,-5.6,7.2,.012],[.95*c,.31,-4.5,6.1,.014],[1.3*c,.3,-2.7,4.3,.022],[1.6*c,.28,-.9,2.6,.04]],[0,1,0],(h,u,f)=>f>0?8226963:11844803,3),i.wing([[1.25*c,.26,-.5,4.1,.05],[5.65*c,.1,1.2,1.9,.04]],[0,1,0],(h,u,f)=>f<0?11844803:u>.82?7371654:h>.97?a:8226963,6),i.body([[-2.1,.4,.42,.5,-.38,.98*c],[-.6,.5,.5,.55,-.34,.98*c],[2.2,.62,.56,.6,-.22,.86*c],[4.8,.6,.56,.56,-.08,.74*c],[6.1,.52,.5,.5,-.02,.64*c]],o,18,3),i.quad([.62*c,.02,-2.115],[1.34*c,.02,-2.115],[1.34*c,-.84,-2.115],[.62*c,-.84,-2.115],1316634),i.body([[6.1,.5,.5,.5,-.02,.64*c],[6.65,.44,.44,.44,0,.62*c],[7.2,.35,.35,.35,.02,.6*c]],h=>h?4867651:3883336,16),i.body([[7.19,.34,.34,.34,.02,.6*c],[6.65,.02,.02,.02,.02,.6*c]],1380623,14),i.wing([[1.15*c,.35,2.55,3,.05],[(1.15+2.75*.36)*c,3,4.85,1.35,.045]],[Math.cos(.35),-Math.sin(.35)*c,0],(h,u)=>h>.82?a:u>.75?7371654:10003115,5),i.wing([[1.05*c,-.02,4.4,2.5,.045],[3.35*c,-.08,6.75,1.12,.04]],[0,1,0],(h,u,f)=>f>0?8226963:11844803,4),i.body([[-.6,.02,.02,.02,.1,5.74*c],[-.35,.065,.065,.065,.1,5.74*c],[2.2,.065,.065,.065,.1,5.74*c],[2.3,.02,.02,.02,.1,5.74*c]],14277855,8),i.wing([[5.7*c,.1,1.8,.5,.05],[5.98*c,.1,2,.3,.05]],[0,1,0],14277855,1);return{burners:[[.6,.02,7.05,.32,5.5],[-.6,.02,7.05,.32,5.5]]}}function HM(i){const r=[[-33.2,.1,.1,.1,-.75],[-32.6,1.05,1,.9,-.7],[-31.2,1.95,1.9,1.7,-.5],[-29,2.7,2.65,2.5,-.25],[-26,3.15,3.1,3.1,-.05],[-22,3.25,3.25,3.35,0],[-10,3.25,3.25,3.4,0],[6,3.25,3.25,3.4,0],[14,3.2,3.25,3.1,.05],[22,2.75,2.95,2.3,.35],[29,1.9,2.2,1.45,.85],[34,1,1.25,.85,1.35],[37.2,.28,.35,.3,1.75]];i.body(r,(a,o)=>o<-.45?12172996:o<-.2&&o>-.35?2060241:16053230,36),i.body([[-32.2,.3,.2,.2,-.1],[-31,1.25,1.25,1,.55],[-29.4,1.85,2,1,1.35],[-27.4,2.2,2.55,1,1.85],[-24,2.35,2.75,1,2],[-12,2.35,2.7,1,2],[-8,2.1,2.1,1,1.75],[-3,1.5,1.3,1,1.7],[2,.6,.5,.5,2.4]],16053230,28);for(const a of[-1,1]){for(let o=0;o<3;o++){const c=[[.05,2.7,-30.15],[.78,2.6,-29.95],[1.42,2.4,-29.3],[1.78,2.35,-28.4]][o],l=[[.05,2.7,-30.15],[.78,2.6,-29.95],[1.42,2.4,-29.3],[1.78,2.35,-28.4]][o+1],h=.62,u=.62;i.quad([c[0]*a,c[1]-.05,c[2]-.14],[l[0]*a-.04*a,l[1]-.05,l[2]-.14],[(l[0]-.1)*a,l[1]+h,l[2]+u-.22],[c[0]*a,c[1]+h,c[2]+u-.22],1845043)}for(let o=-26;o<25;o+=1.02)if(Math.abs(o+11)>.9&&Math.abs(o-9)>.9){const c=o>14?Wo(3.2,2.62,(o-14)/11):3.25,l=.62+(o>14?(o-14)*.03:0);i.quad([(c+0)*a,l,o],[(c+0)*a,l,o+.4],[(c-.05)*a,l+.52,o+.4],[(c-.05)*a,l+.52,o],1845043)}for(let o=-26.5;o<-9.5;o+=1.02)i.quad([2.37*a,2.35,o],[2.37*a,2.35,o+.4],[2.3*a,2.85,o+.4],[2.3*a,2.85,o],1845043);i.wing([[2.2*a,-2.3,-12.6,16.6,.13],[11.8*a,-1.35,-4.4,10.4,.1],[31.6*a,.95,13.2,4,.08]],[0,1,0],(o,c,l)=>l<0?10923187:c>.8?10133929:12172996,6),i.wing([[31.6*a,.95,13.4,3.6,.06],[32.2*a,2.75,16.2,1.3,.06]],[1,-.3*a,0],2060241,2);for(const[o,c,l]of[[11.7,-3.55,-9.7],[21.2,-2.45,-.9]])i.body([[l,1.2,1.2,1.2,c,o*a],[l+.35,1.36,1.36,1.36,c,o*a],[l+2.6,1.38,1.38,1.38,c,o*a],[l+4.4,1.05,1.05,1.05,c,o*a]],h=>h?16053230:iu,22),i.body([[l+.12,1.16,1.16,1.16,c,o*a],[l+.7,.35,.35,.35,c,o*a],[l+.25,.02,.02,.02,c,o*a]],2369581,22),i.body([[l+4.3,.78,.78,.78,c,o*a],[l+5.9,.42,.42,.42,c,o*a],[l+6.8,.06,.06,.06,c,o*a]],7169887,16),i.wing([[o*a,c+1.2,l+1.2,6.4,.06],[o*a,c+2.35,l+4.2,6.2,.06]],[1,0,0],12172996,1);i.wing([[.6*a,1.3,25.4,9.2,.09],[11.1*a,2.6,33.6,2.7,.08]],[0,1,0],12172996,5)}return i.wing([[0,2.9,20.6,13.6,.07],[0,4.6,24.2,10.6,.08],[0,14.6,32.3,4.7,.08]],[1,0,0],a=>a<.28?16053230:R0[6-Math.min(6,Math.floor((a-.28)/.72*7))],14),{}}function GM(i){i.body([[-1.75,.3,.3,.3,0],[-1.68,.44,.44,.44,0],[-1.05,.46,.46,.46,0],[-1,.42,.44,.46,0],[0,.38,.42,.45,0],[1.2,.3,.3,.36,.02],[2.6,.17,.17,.2,.08],[3.75,.03,.08,.08,.12]],s=>s<2?9212054:11736603,18,2.8),i.body([[-.1,.02,.02,.02,.42],[.1,.2,.06,.02,.42],[.6,.2,.06,.02,.4],[.8,.02,.02,.02,.38]],nu,12),i.body([[.35,.02,.02,.02,.55],[.45,.12,.14,.1,.58],[.6,.02,.02,.02,.56]],7031343,10);for(const s of[-1,1]){for(const[r,a,o]of[[-.55,2.85,-.75],[.32,3.1,-1.05],[1.28,3.6,-1.35]])i.wing([[0,r,o,1,.13],[a*.94*s,r,o,1,.13],[a*s,r,o+.25,.6,.1]],[0,1,0],(c,l,h)=>h<0?10466493:l>.8?9245719:11736603,3);i.rod([2.35*s,-.55,-.3],[2.35*s,1.28,-.95],.045,14272928);for(const r of[-.9,-.4])i.rod([.38*s,.35,r],[.62*s,1.26,r-.25],.03,9212054);i.rod([.3*s,-.42,-.6],[.78*s,-1.25,-.85],.035,9212054),i.rod([.3*s,-.42,-1],[.78*s,-1.25,-.85],.035,9212054),i.wheel(.84*s,-1.25,-.85,.36,.12),i.rod([.13*s,.5,-1],[.13*s,.5,.05],.045,2237994),i.wing([[.04*s,.16,2.35,1.35,.06],[1.05*s,.16,2.85,.85,.06],[1.4*s,.16,3.2,.4,.05]],[0,1,0],(r,a,o)=>o<0?10466493:11736603,3)}return i.wing([[-.8,-1.25,-1.15,.6,.12],[.8,-1.25,-1.15,.6,.12]],[0,1,0],11736603,2),i.wing([[0,.05,3.3,.55,.06],[0,.5,3.12,.85,.06],[0,.92,3.25,.55,.06],[0,1.04,3.42,.2,.05]],[1,0,0],15789280,3),i.rod([0,-.05,3.3],[0,-.42,3.7],.03,9212054),{props:[[0,0,-1.85,1.3]]}}function VM(i){const s=(o,c)=>c>.2?6845306:9410975;i.body([[-7.75,.12,.1,.16,-.12],[-7.45,.36,.34,.42,-.1],[-6.9,.54,.52,.6,-.06],[-6.2,.62,.62,.7,-.02],[-5.2,.66,.72,.76,0],[-3.2,.68,.8,.8,0],[.5,.66,.76,.76,.02],[3.4,.5,.56,.56,.12],[6,.3,.34,.34,.24],[8,.08,.12,.12,.32]],(o,c)=>o>0&&o<3&&c<-.2&&c>-.62?8264218:s(o,c),26,2.4);const r=-.1,a=-.5;for(let o=0;o<7;o++){const c=o/7*6.283;i.rod([r+Math.cos(c)*.13,a+Math.sin(c)*.13,-8.3],[r+Math.cos(c)*.13,a+Math.sin(c)*.13,-7.1],.035,2764595,.035,6)}i.rod([r,a,-8.05],[r,a,-7.9],.2,2764595,.2,14),i.rod([r,a,-7.5],[r,a,-7],.27,2764595,.3,14);for(const o of[-1,1])for(let c=0;c<6;c++){const l=-7.35+c*.2,h=(.4+Math.min(.24,(l+7.4)*.22))*o,u=(.42+Math.min(.24,(l+7.3)*.22))*o;i.tri([h,-.17,l],[u,-.17,l+.17],[(h+u)/2,-.3,l+.085],15921126),i.tri([h*.97,-.52,l],[u*.97,-.52,l+.17],[(h+u)/2*1.01,-.4,l+.085],15921126)}i.body([[-6.35,.03,.03,.03,.55],[-5.7,.36,.42,.2,.56],[-4.9,.42,.66,.2,.58],[-4.1,.38,.58,.2,.62],[-3.1,.1,.14,.1,.78]],1779248,18);for(const o of[-1,1]){i.wing([[.55*o,-.42,-1.6,3.05,.16],[3.1*o,-.42,-1.6,3.05,.16],[8.3*o,.22,-1.25,2,.13]],[0,1,0],(c,l,h)=>h<0?9410975:l>.78?5989740:6845306,5),i.wing([[8.3*o,.22,-1.25,2,.13],[8.8*o,-.12,-.9,1.4,.1]],[0,1,0],6845306,2);for(const c of[1.5,3.6,4.7,5.9])i.rod([c*o,-.75,-1.5],[c*o,-.75,.7],.08,9410975),c<5&&c>3&&i.body([[-2.2,.02,.02,.02,-1,c*o],[-1.7,.17,.17,.17,-1,c*o],[.4,.17,.17,.17,-1,c*o],[.9,.06,.06,.06,-1,c*o]],5134917,10);i.body([[-2.6,.05,.05,.05,-.85,2.65*o],[-2,.32,.3,.38,-.8,2.65*o],[.4,.32,.3,.38,-.76,2.65*o],[1.6,.05,.05,.05,-.55,2.65*o]],9410975,12),i.wheel(2.65*o,-1.05,-1.3,.36,.22),i.body([[1.35,.72,.72,.72,1.35,1.62*o],[1.7,.82,.82,.82,1.35,1.62*o],[3.4,.82,.82,.82,1.38,1.62*o],[4.5,.68,.68,.68,1.44,1.62*o]],s,22),i.body([[1.45,.7,.7,.7,1.35,1.62*o],[2,.24,.24,.24,1.35,1.62*o],[1.6,.02,.02,.02,1.35,1.62*o]],1382427,20),i.body([[4.4,.52,.52,.52,1.44,1.62*o],[5.2,.4,.4,.4,1.47,1.62*o],[5,.05,.05,.05,1.47,1.62*o]],3815994,16),i.wing([[.4*o,.6,2,2.4,.12],[1.2*o,1,2,2.2,.12]],[0,1,0],6845306,2),i.wing([[0,.26,5.75,2.05,.1],[2.9*o,.26,5.9,1.9,.1]],[0,1,0],(c,l,h)=>h<0?9410975:6845306,3),i.wing([[2.95*o,-.55,5.9,1.9,.09],[2.95*o,.4,5.65,2.2,.09],[2.95*o,2,6.25,1.45,.08]],[1,0,0],c=>c>.85?14201402:6845306,3)}return{}}function WM(i){i.body([[-19,.03,.03,.03,0],[-17.8,.2,.22,.12,.02],[-15.5,.48,.52,.32,.05],[-13,.68,.78,.5,.05],[-10,.78,.86,.64,.03],[-4,.82,.8,.7,0],[5,.82,.74,.7,0],[10,.6,.52,.5,0],[13.7,.05,.05,.05,0]],(s,r)=>r>0?1908774:1382172,22);for(const s of[-1,1]){i.wing([[.05*s,-.02,-18.8,25,.004],[.55*s,-.02,-17.2,23.2,.008],[1.15*s,-.02,-14.2,20.2,.012],[1.6*s,-.02,-9.5,15.5,.014],[1.85*s,-.02,-3.5,10,.02]],[0,1,0],(a,o,c)=>c>0?1908774:1382172,3),i.wing([[1.3*s,0,-2.6,13.6,.035],[6.6*s,-.04,6.4,4.8,.035],[8.2*s,-.1,9.3,1.9,.03],[8.5*s,-.12,10.1,1,.03]],[0,1,0],(a,o,c)=>c>0&&o>.72&&o<.76&&a<.5?10692138:c>0?1908774:1382172,4);const r=4.65*s;i.body([[-2.3,.78,.78,.78,0,r],[-1.2,.9,.9,.9,0,r],[2,.98,.98,.98,0,r],[8.5,.98,.98,.98,0,r],[11.2,.88,.88,.88,0,r],[12.3,.74,.74,.74,0,r]],(a,o)=>o>0?1908774:1382172,24),i.rod([r,0,-4.35],[r,0,-1.9],.02,2303532,.56,20),i.body([[-2.25,.77,.77,.77,0,r],[-1.4,.55,.55,.55,0,r]],723982,20),i.body([[12.2,.72,.72,.72,0,r],[11.4,.02,.02,.02,0,r]],4012084,18),i.wing([[r,.8,6,4.6,.06],[r-.72*s,3.4,8.3,2.2,.05]],[.96,.26*s,0],(a,o)=>a>.55&&a<.6&&o<.9?10692138:1908774,5),i.quad([.12*s,.86,-13.6],[.44*s,.7,-13.2],[.42*s,.9,-12.4],[.1*s,1,-12.6],3360858),i.quad([.56*s,.66,-13],[.66*s,.42,-12.9],[.68*s,.6,-11.9],[.56*s,.82,-11.9],3360858)}return i.body([[-14.2,.02,.02,.02,.5],[-13.2,.34,.3,.1,.55],[-12,.4,.4,.1,.55],[-9,.3,.32,.1,.6],[-4,.06,.06,.06,.74]],1908774,16),{burners:[[4.65,0,12.2,.66,11],[-4.65,0,12.2,.66,11]]}}function $M(i){i.body([[-33,.04,.04,.04,-.75],[-31.6,.3,.26,.26,-.68],[-29,.7,.66,.62,-.5],[-26.5,1.02,1.05,.95,-.28],[-23.5,1.28,1.34,1.3,-.1],[-20,1.42,1.5,1.5,0],[10,1.42,1.5,1.5,0],[17,1.25,1.3,1.2,.1],[23,.75,.8,.7,.35],[28.6,.06,.08,.08,.6]],15987695,30);for(const s of[-1,1]){i.quad([.04*s,.62,-26.9],[.62*s,.42,-26.7],[.66*s,.86,-25.3],[.04*s,1.08,-25.4],1845043),i.quad([.66*s,.4,-26.6],[.98*s,.05,-26.1],[1.02*s,.4,-25],[.7*s,.82,-25.2],1845043);for(let a=-19.5;a<14;a+=.95)i.quad([1.425*s,.36,a],[1.425*s,.36,a+.24],[1.4*s,.62,a+.24],[1.4*s,.62,a],1845043);i.wing([[1.1*s,-1,-15.2,29.5,.022],[2.2*s,-1,-10.6,25.2,.024],[3.6*s,-.98,-6.6,21.4,.026],[6.2*s,-.94,-1.2,16,.028],[9.4*s,-.9,5.3,9.4,.03],[11.6*s,-.86,9.8,4.7,.03],[12.6*s,-.84,12.6,1.8,.03],[12.8*s,-.84,13.7,.7,.03]],[0,1,0],(a,o,c)=>c<0?13094097:o>.88?14343388:15987695,3);const r=5.4*s;i.body([[4.6,1.35,.5,.75,-1.65,r],[5.2,1.42,.6,.85,-1.65,r],[14,1.42,.65,.8,-1.6,r],[16.4,1.3,.55,.6,-1.5,r]],13094097,20,7),i.quad([r-1.25,-1.2,4.58],[r+1.25,-1.2,4.58],[r+1.25,-2.3,4.58],[r-1.25,-2.3,4.58],1316634);for(const a of[-.65,.65])i.body([[16.2,.55,.55,.55,-1.5,r+a],[17.3,.46,.46,.46,-1.45,r+a],[16.4,.02,.02,.02,-1.45,r+a]],5722443,14)}return i.wing([[0,1.1,11.5,13.2,.03],[0,3.6,16.6,8.6,.035],[0,7.2,20.9,4.6,.035],[0,8.6,23.2,2.4,.035]],[1,0,0],(s,r)=>r>.72||s<.2?15987695:R0[6-Math.min(6,Math.floor((s-.2)/.8*7))],7),{burners:[[4.75,-1.45,17.1,.4,4.5],[6.05,-1.45,17.1,.4,4.5],[-4.75,-1.45,17.1,.4,4.5],[-6.05,-1.45,17.1,.4,4.5]]}}function qM(i){for(const o of[-1,1]){for(let c=0;c<60;c++){const l=c/60,h=(c+1)/60,u=Wo(-5.2,4.8,l),f=Wo(-5.2,4.8,h),p=c%5===4?9418461:16513002,g=(v,m,d)=>[(.05+.18*v+(3.95-.18)*v*m)*o,.05*v+.75*v*m,d];for(const[v,m,d]of[[0,.1,p],[.1,.12,14250618],[.12,1,p]])i.quad(g(l,v,u),g(h,v,f),g(h,m,f),g(l,m,u),d);i.quad([(.05+.18*l)*o,.05*l,u],[(.05+.18*h)*o,.05*h,f],[.02*o,-1.25*h,f],[.02*o,-1.25*l,u],c%5===4?9418461:15657174)}i.tri([.12*o,.03,-5.2+1.4],[.3*o,.12,2.6],[2.3*o,.62,2.9],15657174)}return{}}const XM={stunt:C0,cessna:OM,spitfire:i=>zM(i),hornet:BM,jumbo:i=>HM(i),triplane:i=>GM(i),warthog:i=>VM(i),blackbird:i=>WM(i),concorde:i=>$M(i),paper:i=>qM(i)},Hf=new Map;function Gf(i,t){const e=`${i} ${t}`;let n=Hf.get(e);if(!n){const s=new FM,r=(XM[i]??C0)(s,Bf[t]??Bf[0]);Hf.set(e,n={props:[],burners:[],...r,g:s.mesh()})}return n}class Ra extends mn{constructor(t,e=0,n=0){super(),this.paint=e,this.mesh=new jt(Gf("stunt",e).g,new on({glslVersion:Xe,vertexShader:kM,fragmentShader:NM,side:Oe,transparent:n>0,depthWrite:n===0,uniforms:{...ln,uGhost:{value:n}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n?6:2,this.blur=new Oo({color:5857900,transparent:!0,opacity:n?.06:.16,depthWrite:!1,side:Oe}),this.add(this.mesh,this.spin,this.fire),this.become(t)}craft="";mesh;spin=new mn;fire=new mn;burn=0;static disc=new $h(1,40);static flame=new Xh(1,1,16,1,!0).rotateX(Math.PI/2).translate(0,0,.5);blur;hot=[16742954,16763024,10470655].map((t,e)=>new Oo({color:t,transparent:!0,opacity:[.3,.5,.75][e],blending:yc,depthWrite:!1,side:Oe}));become(t){if(t=Ss(t).id,t===this.craft)return;this.craft=t;const e=Gf(t,this.paint);this.mesh.geometry=e.g,this.spin.clear(),this.fire.clear();for(const[n,s,r,a]of e.props){const o=new jt(Ra.disc,this.blur);o.position.set(n,s,r),o.scale.setScalar(a),o.renderOrder=7,o.frustumCulled=!1,this.spin.add(o)}for(const[n,s,r,a,o]of e.burners)[1,.72,.45].forEach((c,l)=>{const h=new jt(Ra.flame,this.hot[l]);h.position.set(n,s,r),h.scale.set(a*c,a*c,o*c),h.userData.l=o*c,h.renderOrder=7,h.frustumCulled=!1,this.fire.add(h)})}engine(t,e,n){this.burn+=(t-this.burn)*(1-Math.exp(-e*5)),this.fire.visible=this.burn>.02,this.fire.visible&&this.fire.children.forEach((s,r)=>{s.scale.z=s.userData.l*this.burn*(1+.08*Math.sin(n*61+r*2))})}}const Sr=i=>({mx:Ge(i.lon),my:Ve(i.lat),alt:i.alt,k:Qs(i.lat)});class YM{mx=0;my=0;alt=0;k=1;at={lon:0,lat:0,alt:0};set(t){this.at=t,this.mx=Ge(t.lon),this.my=Ve(t.lat),this.alt=t.alt,this.k=Qs(t.lat)}see(t){return[ni(Ge(t.lon)-this.mx)*this.k,t.alt-this.alt,(Ve(t.lat)-this.my)*this.k]}place(t,e){const n=this.k/e.k;t.position.set(ni(e.mx-this.mx)*this.k,e.alt-this.alt,(e.my-this.my)*this.k),t.scale.set(n,1,n)}}const pn=[{name:"Rainbow",bands:[16726832,16749824,16766474,3458905,689407,6184166,12540658]},{name:"Sunset",bands:[16769162,16757847,16742989,15877994,10893964,5910415,2827366]},{name:"Sea",bands:[15400949,11071712,6084310,2861529,2061513,1787550,1452646]},{name:"Smoke",bands:[16777215,16053494,15329774,16777215,15329774,16053494,16777215]},{name:"Candy",bands:[16736162,16777215,16736162,16777215,16736162,16777215,16736162]},{name:"Wasp",bands:[16766474,1710618,16766474,1710618,16766474,1710618,16766474]},{name:"Forest",bands:[15333288,11918683,7126858,3119440,1733458,1200191,799532]},{name:"Red",bands:[12785180,14492198,15740976,16071736,15740976,14492198,12785180]},{name:"Orange",bands:[14244864,15757320,16745490,16748576,16745490,15757320,14244864]},{name:"Yellow",bands:[14723072,15908362,16765466,16768060,16765466,15908362,14723072]},{name:"Green",bands:[1542716,2139722,2932826,3985e3,2932826,2139722,1542716]},{name:"Blue",bands:[677304,944854,1736944,3182842,1736944,944854,677304]},{name:"Violet",bands:[5909160,7354566,9063648,10117356,9063648,7354566,5909160]},{name:"Pink",bands:[13904512,15484054,16409260,16742584,16409260,15484054,13904512]},{name:"White",bands:[14212324,15527924,16777215,16777215,16777215,15527924,14212324]},{name:"Ember",bands:[3803652,11017734,16734730,16760896,16734730,11017734,3803652],does:1},{name:"Neon",bands:[16716947,3149884,3149884,58879,3149884,3149884,16716947],does:2},{name:"Aurora",bands:[736604,1212522,3135114,10354608,4638920,5921488,8007582],does:3},{name:"Finish flag",bands:[16777215,16777215,16777215,16777215,16777215,16777215,16777215],does:4},{name:"Gold dust",bands:[9067018,13142552,15250480,16767072,15250480,13142552,9067018],does:5},{name:"Shock wave",bands:[10474751,13166847,15792895,16777215,15792895,13166847,10474751],does:6}],mh=3.2,Vf=48,Wf=96,su=i=>Math.max(mh,i*.5),KM=Kt+Yn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uPixel, uNow, uFade, uHalf; uniform vec2 uNear;
in vec3 position; in vec3 wing; in vec2 at; out vec3 vP; out float vX; out float vA; out float vT;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float d = length(p);
  // never thinner than a few pixels, however far: the sky is meant to be read from a distance
  float half_ = max(uHalf, d * uPixel * 1.6);
  p += wing * at.x * half_; p = bend(p); vP = p; vX = at.x * 0.5 + 0.5; vT = at.y;
  vA = smoothstep(uNear.x, uNear.y, d) * (1.0 - smoothstep(60000.0, 110000.0, d)) * uFade;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,jM=Kt+xn+`
uniform vec3 uBands[7]; uniform float uDone, uGlow, uDoes; in vec3 vP; in float vX; in float vA; in float vT; out vec4 o;
void main() {
  // patterns are laid by the seconds it was flown in; each goes to its own mean before it is finer than a pixel
  float shift = uDoes == 3.0 ? 1.6 * sin(vT * 0.9 + uTime * 0.7) + 0.8 * sin(vT * 2.3 - uTime * 0.4) : 0.0, fine = 1.0 - smoothstep(0.25, 0.8, fwidth(vT * 10.0));
  float x = clamp(vX * 7.0 + shift, 0.0, 6.999), w = max(fwidth(x), 0.02), i = floor(x), e = clamp((fract(x) - 1.0 + w * 0.5) / w + 0.5, 0.0, 1.0);
  int a = int(clamp(i, 0.0, 6.0)), b = min(a + 1, 6);
  vec3 c = mix(uBands[a], uBands[b], fract(x) > 0.5 ? e : 0.0);
  if (uDoes == 3.0) c = mix(uBands[a], uBands[b], fract(x)) * 1.25;
  if (uDoes == 1.0) c *= 1.2 + 1.3 * mix(0.5, noise(vec2(vX * 5.0, vT * 6.0 - uTime * 3.0)), fine);
  if (uDoes == 2.0) c *= 1.5 + 2.2 * smoothstep(0.75, 1.0, 1.0 - abs(fract(vT * 0.5 + uTime * 0.8) * 2.0 - 1.0));
  if (uDoes == 4.0) { float k = mod(floor(vX * 4.0) + floor(vT * 14.0), 2.0); c = mix(vec3(0.38), vec3(k < 0.5 ? 0.02 : 1.0), fine); }
  if (uDoes == 5.0) { vec2 g = vec2(vX * 9.0, vT * 24.0), n = floor(g); float s = h21(n + 3.0), on_ = pow(max(0.0, sin(uTime * (3.0 + s * 5.0) + s * 40.0)), 8.0); c += vec3(3.0, 2.5, 1.6) * on_ * step(0.6, s) * smoothstep(0.5, 0.1, length(fract(g) - 0.5)) * fine; }
  if (uDoes == 6.0) c = mix(c * 0.55, c * 1.9, smoothstep(0.55, 0.9, 1.0 - abs(fract(vT * 2.0 - uTime * 1.5) * 2.0 - 1.0)));
  // the part already flown burns, the rest waits
  float lit = vT < uDone ? 1.0 : 0.0; c *= 1.15 + uGlow * lit; c += vec3(0.5) * lit * uGlow * 0.4;
  float edge = smoothstep(0.0, 0.03 + fwidth(vX), vX) * smoothstep(0.0, 0.03 + fwidth(vX), 1.0 - vX);
  o = film(air(c, vP)); o.a = 0.9 * vA * edge;
}`,$f=i=>(pn[i]??pn[0]).bands.map(t=>{const e=new ue(t);return new V(e.r,e.g,e.b)});class za{constructor(t=0,e=mh){this.dye=t,this.mat=new on({glslVersion:Xe,vertexShader:KM,fragmentShader:jM,transparent:!0,depthWrite:!1,side:Oe,uniforms:{...ln,uPixel:{value:.001},uNow:{value:0},uFade:{value:1},uHalf:{value:e},uNear:{value:new qt(4,26)},uDone:{value:-1},uGlow:{value:0},uDoes:{value:0},uBands:{value:[]}}}),this.mat.uniforms.uDoes.value=pn[t]?.does??0,this.mat.uniforms.uBands.value=$f(t),this.mats.set(t,this.mat)}group=new mn;mat;lengths=[];mats=new Map;static of(t,e,n=mh){const s=new za(e,n),r=[],a=3;for(let c=0;c<t.n-1;c++)for(let l=0;l<a;l++)r.push(l?Sn(t,(c+l/a)/t.hz):qn(t,c));r.push(qn(t,t.n-1));const o=t.ink??[{from:0,dye:e}];return o.forEach((c,l)=>{const h=Math.min(r.length-1,(o[l+1]?.from??1/0)*a);if(c.dye!==gs)for(let u=c.from*a;u<h;u+=Vf)s.length(r.slice(u,Math.min(u+Vf,h)+1),u/a/t.hz,1/a/t.hz,c.dye)}),s}set half(t){this.mat.uniforms.uHalf.value=t}ink(t){let e=this.mats.get(t);return e||(e=this.mat.clone(),e.uniforms={...this.mat.uniforms,uDoes:{value:pn[t]?.does??0},uBands:{value:$f(t)}},this.mats.set(t,e)),e}paint(t){if(t===this.dye)return;this.dye=t;const e=this.open;e&&(e.l.mesh.geometry.setDrawRange(0,(e.n-1)*6),this.open=null),this.joined=t!==gs&&!!this.last&&!!e}joined=!1;length(t,e,n,s){const r=Sr(t[0].at),a=[],o=[],c=[],l=[],h=new be;t.forEach((f,p)=>{const g=((f.at.lon-t[0].at.lon+540)%360-180)/360*r.k,v=(Sr(f.at).my-r.my)*r.k,m=f.at.alt-r.alt,d=Xn(f.q);for(const y of[-1,1])a.push(g,m,v),o.push(...d),c.push(y,e+p*n);if(p){const y=p*2;l.push(y-2,y-1,y,y,y-1,y+1)}}),h.setAttribute("position",new de(a,3)),h.setAttribute("wing",new de(o,3)),h.setAttribute("at",new de(c,2)),h.setIndex(l),h.computeBoundingSphere(),h.boundingSphere.radius+=200;const u={mesh:new jt(h,this.ink(s)),anchor:r};return u.mesh.renderOrder=5,u.mesh.frustumCulled=!0,this.group.add(u.mesh),this.lengths.push(u),u}push(t,e){if(this.dye===gs){this.t+=1/e,this.last=null;return}this.joined&&this.last&&(this.joined=!1,this.lay(this.last,this.t)),this.lay(t,this.t+1/e)}follow(t,e){if(this.dye===gs){this.t+=e,this.since=0,this.last=null;return}this.since+=e,this.joined&&this.last&&(this.joined=!1,this.lay(this.last,this.t)),!this.open||this.since>=.1?this.lay(t,this.t+(this.open?this.since:0)):this.end(t,this.t+this.since)}open=null;t=0;since=0;last=null;lay(t,e){if(this.open&&this.open.n>=Wf){const{l:n,n:s}=this.open;n.mesh.geometry.setDrawRange(0,(s-1)*6),this.open=null,this.last&&this.lay(this.last,this.t)}if(!this.open){const n=new be,s=(Wf+1)*2,r=[],a=l=>new ee(new Float32Array(s*l),l).setUsage(Nr);for(let l=2;l<s;l+=2)r.push(l-2,l-1,l,l,l-1,l+1);n.setAttribute("position",a(3)),n.setAttribute("wing",a(3)),n.setAttribute("at",a(2)),n.setIndex(r);const o=new jt(n,this.ink(this.dye));o.renderOrder=5,o.frustumCulled=!1,this.group.add(o);const c={mesh:o,anchor:Sr(t.at)};this.lengths.push(c),this.open={l:c,first:{...t.at},n:0}}this.open.n++,this.put(this.open.n-1,t,e),this.end(t,e),this.t=e,this.since=0,this.last={at:{...t.at},q:[...t.q]}}end(t,e){const n=this.open;this.put(n.n,t,e),n.l.mesh.geometry.setDrawRange(0,n.n*6)}put(t,e,n){const{l:s,first:r}=this.open,a=s.anchor,o=s.mesh.geometry,c=Xn(e.q),l=Ie(e.q),h=this.behind?re(e.at,-l[0]*this.behind,-l[1]*this.behind,-l[2]*this.behind):e.at,u=((h.lon-r.lon+540)%360-180)/360*a.k,f=h.alt-a.alt,p=(Sr(h).my-a.my)*a.k,g=o.getAttribute("position"),v=o.getAttribute("wing"),m=o.getAttribute("at");for(const d of[0,1])g.setXYZ(t*2+d,u,f,p),v.setXYZ(t*2+d,...c),m.setXY(t*2+d,d*2-1,n);for(const d of[g,v,m])d.addUpdateRange(t*2*d.itemSize,2*d.itemSize),d.needsUpdate=!0}clearOf(t){this.mat.uniforms.uNear.value.set(t*.3,t*.95)}behind=0;get tip(){if(!this.open)return null;const{l:t,n:e}=this.open,n=t.mesh.geometry.getAttribute("position"),s=e*2;return re({lon:(t.anchor.mx??0)*360-180,lat:$n(t.anchor.my),alt:t.anchor.alt},n.getX(s),n.getY(s),n.getZ(s))}clear(){for(const t of this.lengths)this.group.remove(t.mesh),t.mesh.geometry.dispose();this.lengths.length=0,this.open=null,this.last=null,this.joined=!1,this.t=this.since=0}update(t,e){this.mat.uniforms.uPixel.value=e;for(const n of this.lengths)t.place(n.mesh,n.anchor)}dispose(){this.clear();for(const t of this.mats.values())t.dispose();this.mats.clear()}}const Er=8,sl=4,gh=62,ZM=38,JM=230,QM=16,t2=15,Zl=60,qf=i=>{i.rng=i.rng+1831565813|0;let t=Math.imul(i.rng^i.rng>>>15,1|i.rng);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function e2(i,t,e,n=1,s=0){const r=[];for(let a=0;a<sl;a++)for(let o=0;o<Er;o++)r.push({row:a,col:o,alive:!0});return{over:i,floor:t,wave:n,saucers:r,x:0,way:1,down:0,bombs:[],next:60,rng:e|0,score:s,state:"on",tick:0}}const Ca=(i,t)=>re(i.over,(t.col-(Er-1)/2)*gh+i.x,(sl-1-t.row)*ZM-i.down,0),$o=i=>i.saucers.reduce((t,e)=>t+(e.alive?1:0),0);function n2(i){if(i.state!=="on")return;i.tick++;const t=$o(i);if(!t){i.state="cleared";return}const e=(16+8*i.wave)*(1+2.6*(1-t/(Er*sl))**2);i.x+=i.way*e/Zl;let n=0,s=1/0;for(const r of i.saucers)r.alive&&(n=Math.max(n,i.way*((r.col-(Er-1)/2)*gh+i.x)),s=Math.min(s,Ca(i,r).alt));if(n>JM+(Er-1)/2*gh&&(i.way=i.way>0?-1:1,i.down+=QM),s<i.floor){i.state="landed";return}if(--i.next<=0){const r=Math.floor(qf(i)*Er),a=i.saucers.filter(o=>o.alive&&o.col===r).sort((o,c)=>c.row-o.row)[0];if(a){const o=Ca(i,a);i.bombs.push({at:{...o,alt:o.alt-6},v:30,age:0})}i.next=Math.round((40+qf(i)*60)/(1+.25*i.wave))}for(const r of i.bombs)r.v=Math.min(110,r.v+9.81/Zl),r.at={...r.at,alt:r.at.alt-r.v/Zl},r.age++}function P0(i,t,e=t2){for(const n of i.saucers){if(!n.alive)continue;const s=De(Ca(i,n),t);if(Math.hypot(s[0],s[1]*1.6,s[2])<e)return n.alive=!1,i.score+=10*(sl-n.row)*i.wave,n}return null}const i2=Kt+"uniform mat4 viewMatrix, projectionMatrix; in vec3 position, normal, color; in vec4 at; out vec3 vN, vP, vC, vQ; void main() { vQ = position; vN = normal; vC = color; vP = position * at.w + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",s2=Kt+xn+`in vec3 vN, vP, vC, vQ; out vec4 o; void main() { vec3 n = normalize(vN), v = normalize(vP), b = reflect(v, n); b.y = abs(b.y) + 0.05;
  vec3 c = vC * light(n) * 0.7 + skyAt(normalize(b)) * 0.3; float a = atan(vQ.z, vQ.x) * 1.9099, r = length(vQ.xz);
  float lamp = smoothstep(0.16, 0.08, length(vec2(fract(a) - 0.5, (r - 11.0) * 0.35))) * step(vQ.y, 0.2); c += lamp * mix(vec3(0.1, 1.6, 0.5), vec3(1.8, 1.2, 0.1), step(0.5, fract(floor(a) * 0.5 + uTime * 1.5)));
  o = film(air(c, vP)); }`;function Xf(i,t){const e=new Yh(i.map(([r,a])=>new qt(r,a)),t),n=e.getAttribute("position").count,s=new Float32Array(n*3);for(let r=0;r<n;r++){const a=i[r%i.length][2];s[r*3]=(a>>16&255)/255,s[r*3+1]=(a>>8&255)/255,s[r*3+2]=(a&255)/255}return e.setAttribute("color",new ee(s,3)),e.deleteAttribute("uv"),e}class r2{group=new mn;hulls=this.many(Xf([[.01,-3.2,5922920],[6,-2.8,5922920],[12.5,-.7,9080984],[14,0,12896460],[12.5,.8,11580858],[6.5,2.5,11580858],[6,2.7,10217471],[4.6,5.2,8048880],[.01,6.4,8048880]],28),32);bombs=this.many(Xf([[.01,-2.4,16734768],[1.3,-1,16734768],[1.3,1,3159098],[.6,2,3159098],[1.6,3,3159098],[.01,3,3159098]],10),64);constructor(){this.group.visible=!1,this.group.add(this.hulls,this.bombs)}many(t,e){const n=new Ks;n.index=t.index;for(const r of["position","normal","color"])n.setAttribute(r,t.getAttribute(r));n.setAttribute("at",new Rn(new Float32Array(e*4),4)),n.instanceCount=0;const s=new jt(n,new on({glslVersion:Xe,vertexShader:i2,fragmentShader:s2,uniforms:{...ln}}));return s.frustumCulled=!1,s}warm(){return[this.hulls,this.bombs].map(t=>{const e=t.geometry.clone();return e.instanceCount=1,new jt(e,t.material)})}update(t,e,n){if(this.group.visible=!!t&&($o(t)>0||t.bombs.length>0),!t)return;const s=(r,a)=>{const o=r.geometry.getAttribute("at"),c=Math.min(a.length,o.count);for(let l=0;l<c;l++){const h=e.see(a[l].at);o.setXYZW(l,h[0],h[1],h[2],a[l].s)}o.needsUpdate=!0,r.geometry.instanceCount=c};s(this.hulls,t.saucers.filter(r=>r.alive).map(r=>{const a=Ca(t,r);return a.alt+=Math.sin(n*2+r.col*.9+r.row)*1.6,{at:a,s:1}})),s(this.bombs,t.bombs.map(r=>({at:r.at,s:1.3})))}}const Jl=640,a2=Kt+Yn+`
uniform mat4 viewMatrix, projectionMatrix; uniform float uPixel; uniform float uWide; in vec3 position; in vec4 at; in vec3 back; out vec2 vC; out float vLong; out float vHot; out float vFar;
void main() {
  // most are seen from behind, end on: so a capsule on the glass, from where it is to where it was, and never smaller than can be seen
  vec4 a = viewMatrix * vec4(bend(at.xyz), 1.0), b = viewMatrix * vec4(bend(at.xyz + back), 1.0); float z = -1.5;
  if (a.z > z && b.z > z) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  if (a.z > z) a = mix(b, a, (z - b.z) / (a.z - b.z)); if (b.z > z) b = mix(a, b, (z - a.z) / (b.z - a.z));
  vec4 pa = projectionMatrix * a, pb = projectionMatrix * b; vec2 k = vec2(uWide, 1.0), sa = pa.xy / pa.w * k, sb = pb.xy / pb.w * k, d = sb - sa; float l = length(d); vec2 f = l > 1e-6 ? d / l : vec2(0.0, -1.0), s = vec2(-f.y, f.x);
  vec4 p = position.y > 0.5 ? pb : pa; float far = p.w, t = uPixel; // half a screen's height is one: a pixel is that much of it
  float r = max((at.w > 1.5 ? 0.9 : 0.12) / max(1.5, p.w) * projectionMatrix[1][1], t * mix(3.0, 5.5, min(at.w, 1.0))); vec2 o = s * position.x * r + f * (position.y > 0.5 ? r : -r);
  vC = vec2(position.x, position.y > 0.5 ? l / r + 1.0 : -1.0); vLong = l / r; vHot = min(at.w, 1.0); vFar = at.w > 1.5 ? 99.0 : far; gl_Position = vec4((p.xy / p.w + o / k) * p.w, p.zw);
}`,o2=Kt+`in vec2 vC; in float vLong, vHot, vFar; out vec4 o;
void main() { float along = clamp(vC.y, 0.0, vLong), d = length(vec2(vC.x, vC.y - along)), core = smoothstep(0.5, 0.15, d), glow = max(0.0, 1.0 - d); glow *= glow; float tail = 1.0 - 0.75 * along / max(vLong, 1.0);
  vec3 c = mix(mix(vec3(1.0, 0.82, 0.5), vec3(1.0, 0.36, 0.08), vHot), vec3(1.0, 0.95, 0.8), core * mix(0.5, 0.9, vHot)); o = vec4(c, min(1.0, core + glow * 0.9) * tail * mix(0.6, 1.0, vHot) * smoothstep(3.0, 14.0, vFar) * exp(-vFar / 9000.0)); }`;class l2{mesh;at=new Rn(new Float32Array(Jl*4),4);back=new Rn(new Float32Array(Jl*3),3);g=new Ks;m;constructor(){this.g.setAttribute("position",new de([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),this.g.setIndex([0,1,2,0,2,3]);for(const t of[this.at,this.back])t.setUsage(Nr);this.g.setAttribute("at",this.at),this.g.setAttribute("back",this.back),this.g.instanceCount=0,this.m=new on({glslVersion:Xe,vertexShader:a2,fragmentShader:o2,transparent:!0,depthWrite:!1,side:Oe,uniforms:{...ln,uPixel:{value:.002},uWide:{value:1}}}),this.mesh=new jt(this.g,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}update(t,e,n,s,r){let a=Math.min(Jl-1,t.length);const o=t.length-a,c=this.at.array,l=this.back.array;this.m.uniforms.uPixel.value=2/innerHeight,this.m.uniforms.uWide.value=innerWidth/innerHeight;for(let h=0;h<a;h++){const{r:u,hot:f}=t[o+h],p=e.see(u.at),g=Math.min(.016,u.age);c[h*4]=p[0]+u.v[0]*n,c[h*4+1]=p[1]+u.v[1]*n,c[h*4+2]=p[2]+u.v[2]*n,c[h*4+3]=f?1:0;for(let v=0;v<3;v++)l[h*3+v]=-(u.v[v]-s[v])*g-.01}if(r){const h=e.see(r.at),u=.8+Math.random()*2.4;c.set([h[0]+r.f[0]*u,h[1]+r.f[1]*u,h[2]+r.f[2]*u,2],a*4),l.set([-r.f[0]*u,-r.f[1]*u,-r.f[2]*u],a*3),a++}if(this.g.instanceCount=a,this.mesh.visible=a>0,!!a)for(const h of[this.at,this.back])h.clearUpdateRanges(),h.addUpdateRange(0,a*h.itemSize),h.needsUpdate=!0}}const L0={rings:[],ring:20,ceiling:null,deck:null,over:"sea",line:null},D0=i=>!i.rings.length&&i.ceiling===null&&i.deck===null&&i.line===null,qo={race:5,trace:4},c2=2,I0=64;function h2(i,t){const e=i.length,n=[];let s=0;for(let r=1;r<=Math.min(t,I0);r++){const a=i[e-1]*r/t;for(;s<e-1&&i[s]<a;)s++;n.at(-1)!==s&&n.push(s)}return n}function u2(i){return!i||D0(i)?0:[Math.round(i.ring),i.rings.map((t,e)=>t-(i.rings[e-1]??0)),i.ceiling===null?null:Math.round(i.ceiling),i.deck===null?null:Math.round(i.deck),i.over==="ground"?1:0,i.line===null?null:Math.round(i.line)]}function f2(i,t){if(i===0||i===null||i===void 0)return null;const e=()=>{throw new Error("post: limits that are not")};if(!Array.isArray(i)||!t||!Array.isArray(i[1])||i[1].length>I0)return e();const n=(c,l,h)=>typeof c=="number"&&c>=l&&c<=h?c:e(),s=(c,l,h)=>c===null?null:n(c,l,h);let r=0;const a=i[1].map(c=>(r+=n(c,1,t.n),Number.isInteger(r)&&r<t.n?r:e())),o={ring:n(i[0],4,400),rings:a,ceiling:s(i[2],-500,4e4),deck:s(i[3],-500,4e4),over:i[4]===1?"ground":"sea",line:s(i[5],4,1e3)};return o.ceiling!==null&&o.deck!==null&&o.ceiling-o.deck<5?e():D0(o)?null:o}const Yf={race:60,trace:45},d2=250,p2=220,Kf=5;class vh{constructor(t,e,n=null){this.flight=t,this.kind=e,this.limits=n??L0,this.tolerance=this.limits.line??(this.limits.rings.length?d2:Yf[e]);const s=t.n,r=qn(t,0).at;this.mx=Ge(r.lon),this.my=Ve(r.lat),this.k=Qs(r.lat),this.x=new Float64Array(s),this.y=new Float64Array(s),this.z=new Float64Array(s),this.along=new Float64Array(s);for(let a=0;a<s;a++)[this.x[a],this.y[a],this.z[a]]=this.here(qn(t,a).at),a&&(this.along[a]=this.along[a-1]+Math.hypot(this.x[a]-this.x[a-1],this.y[a]-this.y[a-1],this.z[a]-this.z[a-1]));this.length=this.along[s-1],this.par=va(t);for(const a of this.limits.rings){const o=Math.max(0,a-5),c=Math.min(s-1,a+5),l=[this.x[c]-this.x[o],this.y[c]-this.y[o],this.z[c]-this.z[o]],h=Math.hypot(...l)||1;this.rings.push({i:a,along:this.along[a],at:[this.x[a],this.y[a],this.z[a]],way:[l[0]/h,l[1]/h,l[2]/h]})}}x;y;z;along;length;par;mx;my;k;tolerance;rings=[];limits;here(t){return[ni(Ge(t.lon)-this.mx)*this.k,t.alt,(Ve(t.lat)-this.my)*this.k]}placeAt(t){const e=this.along;let n=0,s=e.length-1;for(;n<s-1;){const a=n+s>>1;e[a]<=t?n=a:s=a}const r=Math.max(0,Math.min(1,(t-e[n])/(e[s]-e[n]||1)));return[this.x[n]+(this.x[s]-this.x[n])*r,this.y[n]+(this.y[s]-this.y[n])*r,this.z[n]+(this.z[s]-this.z[n])*r]}nearest(t,e,n){const[s,r,a]=this.here(t),o=this.along;let c=0,l=o.length-1;for(;c<l-1;){const u=c+l>>1;o[u]<=e?c=u:l=u}let h={along:e,off:1/0};for(let u=c;u<o.length-1&&o[u]<=n;u++){const f=this.x[u],p=this.y[u],g=this.z[u],v=this.x[u+1]-f,m=this.y[u+1]-p,d=this.z[u+1]-g,y=v*v+m*m+d*d,x=o[u+1]-o[u],_=x?Math.max(0,(e-o[u])/x):0,w=x?Math.min(1,(n-o[u])/x):0,S=Math.max(_,Math.min(w,y?((s-f)*v+(r-p)*m+(a-g)*d)/y:0)),T=Math.hypot(f+v*S-s,p+m*S-r,g+d*S-a);T<h.off&&(h={along:o[u]+x*S,off:T})}return h}begins(t,e){const[n,s,r]=this.here(t);if(Math.hypot(n-this.x[0],s-this.y[0],r-this.z[0])>Yf[this.kind])return!1;const a=Ie(e),o=Math.min(this.flight.n-1,5),c=[this.x[o]-this.x[0],this.y[o]-this.y[0],this.z[o]-this.z[0]],l=Math.hypot(...c)||1;return(a[0]*c[0]+a[1]*c[1]+a[2]*c[2])/l>.5}medal(t){return this.kind==="race"?t.seconds<this.par?"gold":t.seconds<this.par*1.1?"silver":t.seconds<this.par*1.3?"bronze":"done":t.off<6?"gold":t.off<12?"silver":t.off<22?"bronze":"done"}better(t,e){return this.kind==="race"?t.seconds<e.seconds:t.off<e.off}}class m2{constructor(t,e){this.course=t,this.hz=e}along=0;off=0;on=!0;ticks=0;done=null;lost=!1;next=0;passed=[];breach=null;left=0;why=null;over=0;was=null;sum=0;away=0;get share(){return this.along/this.course.length}get missed(){return this.passed.filter(t=>!t).length}thread(t){const e=this.course.rings[this.next],n=this.was;if(this.was=t,!e||!n)return;const s=o=>(o[0]-e.at[0])*e.way[0]+(o[1]-e.at[1])*e.way[1]+(o[2]-e.at[2])*e.way[2],r=s(n),a=s(t);if(r<0&&a>=0){const o=r/(r-a),c=Math.hypot(n[0]+(t[0]-n[0])*o-e.at[0],n[1]+(t[1]-n[1])*o-e.at[1],n[2]+(t[2]-n[2])*o-e.at[2]),l=this.course.limits.ring;if(c<=l){this.passed.push(!0),this.next++;return}if(c<l*3+60){this.passed.push(!1),this.next++;return}}this.along>e.along+60&&(this.passed.push(!1),this.next++)}level(t,e){const n=this.course.limits,s=n.over==="ground"?t.alt-e:t.alt;return n.over==="ground"&&!(e>-1/0)?null:n.ceiling!==null&&s>n.ceiling?"ceiling":n.deck!==null&&s<n.deck?"deck":null}step(t,e=0){if(this.done||this.lost)return!1;this.ticks++;const n=this.level(t,e);if(this.over=n?this.over+1:0,this.breach=n,this.left=c2-this.over/this.hz,this.left<=0)return this.lost=!0,this.why=n,!1;this.thread(this.course.here(t));const s=this.course,r=s.nearest(t,this.along,Math.min(s.length,this.along+p2+this.away/this.hz*(s.length/Math.max(1,s.par))));if(this.off=r.off,this.on=r.off<=s.tolerance,this.away=this.on?0:this.away+1,!this.on)return this.breach||(this.breach="line",this.left=Kf-this.away/this.hz),this.lost=this.away>Kf*this.hz,this.lost&&(this.why="line"),!1;if(this.sum+=r.off*(r.along-this.along),this.along=r.along,this.along<s.length-Math.min(8,s.length*.02))return!1;if(this.next<s.rings.length&&this.was){const c=s.rings[this.next],l=this.was;if((l[0]-c.at[0])*c.way[0]+(l[1]-c.at[1])*c.way[1]+(l[2]-c.at[2])*c.way[2]<0)return!1}for(;this.passed.length<s.rings.length;)this.passed.push(!1);const a=this.missed,o=s.kind==="race";return this.done={seconds:this.ticks/this.hz+(o?a*qo.race:0),off:this.sum/Math.max(1,this.along)+(o?0:a*qo.trace),...s.rings.length?{missed:a}:{}},!0}}const g2=Kt+Yn+`uniform mat4 viewMatrix, projectionMatrix; uniform float uPixel;
in vec3 position; in vec4 at; in vec4 way; in vec4 dye; out vec3 vP, vN; out vec4 vDye; out float vA;
void main() {
  // round the hoop by one angle, round its tube by the other; never thinner than a few pixels, so that it is seen from far off
  vec3 f = way.xyz, r = normalize(cross(f, abs(f.y) > 0.99 ? vec3(1, 0, 0) : vec3(0, 1, 0))), u = cross(r, f);
  float d = length(at.xyz), tube = max(way.w, d * uPixel * 1.7), a = position.x, b = position.y;
  vec3 out_ = r * cos(a) + u * sin(a); vN = out_ * cos(b) + f * sin(b);
  vec3 p = bend(at.xyz + out_ * at.w + vN * tube); vP = p; vDye = dye; vA = a; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,v2=Kt+xn+`in vec3 vP, vN; in vec4 vDye; in float vA; out vec4 o;
void main() { vec3 n = normalize(vN), v = normalize(vP); float rim = pow(1.0 - abs(dot(n, v)), 2.0); vec3 c = vDye.rgb * (0.55 + 0.5 * max(dot(n, uSun), 0.0) + 0.9 * rim); o = film(air(c, vP)); o.a = vDye.a; }`,x2=Kt+Yn+"uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position; in vec2 where; out vec3 vP; out vec2 vW; void main() { vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; vP = p; vW = where; gl_Position = projectionMatrix * viewMatrix * vec4(bend(p), 1.0); }",_2=Kt+xn+`uniform vec3 uDye; uniform float uNear, uOut, uReach; uniform vec3 uPlane; in vec3 vP; in vec2 vW; out vec4 o;
float line_(vec2 p, float w) { vec2 g = abs(fract(p - 0.5) - 0.5), f = fwidth(p); vec2 l = 1.0 - smoothstep(vec2(w), vec2(w) + f * 1.3, g); return max(l.x, l.y) * clamp(0.6 / max(f.x, f.y), 0.0, 1.0); }
void main() {
  float d = length(vP.xz - uPlane.xz), away = 1.0 - smoothstep(uReach * 0.45, uReach, d), close = 1.0 - smoothstep(0.0, 260.0, d);
  float a = 0.035 + 0.05 * uNear + (0.16 + 0.55 * uNear) * line_(vW / 40.0, 0.012) + 0.4 * uNear * close * line_(vW / 10.0, 0.02);
  // a ring of light where the plane is about to touch it
  float gap = abs(vP.y - uPlane.y); a += uNear * 0.6 * smoothstep(3.0, 0.0, abs(d - gap - 8.0));
  if (uOut > 0.5) a += 0.14 + 0.10 * sin(uTime * 14.0);
  o = film(air(uDye * 1.25, vP)); o.a = clamp(a * away, 0.0, 0.85);
}`,M2=[1,.72,.1],y2=[.85,.93,1],b2=[.2,.95,.45],xh=[1,.2,.14],U0=[.35,.85,1],k0=[1,.62,.1],un=45,vr=40,jf=96;class Zf{mesh;anchor=null;from=null;wait=0;shown=0;constructor(){const t=new be,e=[];for(let n=0;n<un-1;n++)for(let s=0;s<un-1;s++){const r=n*un+s;e.push(r,r+1,r+un,r+1,r+un+1,r+un)}t.setAttribute("position",new ee(new Float32Array(un*un*3),3)),t.setAttribute("where",new ee(new Float32Array(un*un*2),2)),t.setIndex(e),this.mesh=new jt(t,new on({glslVersion:Xe,vertexShader:x2,fragmentShader:_2,transparent:!0,depthWrite:!1,side:Oe,uniforms:{...ln,uDye:{value:new V},uNear:{value:0},uOut:{value:0},uReach:{value:un*vr/2},uPlane:{value:new V}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.visible=!1}update(t,e,n,s,r,a){if(this.shown+=((n===null?0:1)-this.shown)*(1-Math.exp(-a*4)),this.mesh.visible=this.shown>.02&&this.anchor!==null||n!==null,n!==null){this.wait-=a;const o=this.from?De(this.from,e):null;(!o||Math.hypot(o[0],o[2])>vr*4||s&&this.wait<0)&&this.lay(e,n,s);const c=s?s(e.lon,e.lat)+n:n,l=Math.abs(e.alt-c),h=this.mesh.material.uniforms;h.uNear.value+=(Math.max(0,1-l/90)-h.uNear.value)*(1-Math.exp(-a*6)),h.uOut.value=r?1:0,h.uDye.value.set(...r?xh:l<20?k0:U0),h.uPlane.value.set(...t.see(e)),h.uReach.value=(un-9)*vr/2}this.anchor&&t.place(this.mesh,this.anchor),n===null&&this.shown<.02&&(this.from=null)}lay(t,e,n){const s=vr/111319.49,r=s/Math.max(.05,Math.cos(Math.round(t.lat)*Math.PI/180)),a=Math.round(t.lon/r),o=Math.round(t.lat/s),c={lon:a*r,lat:o*s,alt:0},l=this.mesh.geometry,h=l.getAttribute("position"),u=l.getAttribute("where"),f=(un-1)/2,p=De(c,{...c,lon:c.lon+r}),g=De(c,{...c,lat:c.lat+s});let v=e+(n?Math.max(0,t.alt-e):0);for(let m=0;m<un;m++)for(let d=0;d<un;d++){const y=m*un+d,x=d-f,_=m-f,w=n?n(c.lon+x*r,c.lat+_*s):0;w>-1/0&&(v=w+e),h.setXYZ(y,x*p[0],v,_*g[2]),u.setXY(y,(a+x)%4e3*vr,(o+_)%4e3*vr)}h.needsUpdate=u.needsUpdate=!0,this.anchor=Sr(c),this.from={...t},this.wait=1.2}}class w2{group=new mn;rings;ceiling=new Zf;deck=new Zf;of=null;places=[];went=[];hoops=0;constructor(){const t=new Ks,e=72,n=8,s=[],r=[];for(let a=0;a<=e;a++)for(let o=0;o<=n;o++)s.push(a/e*Math.PI*2,o/n*Math.PI*2,0);for(let a=0;a<e;a++)for(let o=0;o<n;o++){const c=a*(n+1)+o;r.push(c,c+n+1,c+1,c+1,c+n+1,c+n+2)}t.setAttribute("position",new de(s,3)),t.setIndex(r);for(const a of["at","way","dye"])t.setAttribute(a,new Rn(new Float32Array(jf*4),4));t.instanceCount=0,this.rings=new jt(t,new on({glslVersion:Xe,vertexShader:g2,fragmentShader:v2,transparent:!0,depthWrite:!1,side:Oe,uniforms:{...ln,uPixel:{value:.001}}})),this.rings.frustumCulled=!1,this.rings.renderOrder=6,this.group.add(this.ceiling.mesh,this.deck.mesh,this.rings)}update(t,e,n,s,r,a,o,c){e!==this.of&&(this.of=e,this.went=[],this.places=e?e.rings.map(d=>qn(e.flight,d.i).at):[]);const l=e?.limits,h=l?.over==="ground"?r:null;this.ceiling.update(t,s,l?.ceiling??null,h,n?.breach==="ceiling",o),this.deck.update(t,s,l?.deck??null,h,n?.breach==="deck",o);const u=this.rings.geometry,f=u.getAttribute("at"),p=u.getAttribute("way"),g=u.getAttribute("dye");let v=0;const m=(d,y,x,_,w,S)=>{v>=jf||S<.01||(f.setXYZW(v,d[0],d[1],d[2],y),p.setXYZW(v,x[0],x[1],x[2],_),g.setXYZW(v,w[0],w[1],w[2],S),v++)};if(e&&l){e.rings.forEach((x,_)=>{const w=t.see(this.places[_]),S=n?n.passed[_]:void 0,T=!n||_===n.next,A=l.ring,b=A*.05;if(S===void 0){const M=_-(n?.next??0);m(w,A,x.way,T&&n?b*(1.45+.35*Math.sin(a*6)):b,T&&n?M2:y2,T?1:Math.max(.3,.85-M*.12))}else{const M=Math.min(1,(this.went[_]=(this.went[_]??0)+o)/.8);M<1&&m(w,S?A*(1+M*.6):A*(1-M*.5),x.way,b*(1.6-M),S?b2:xh,1-M)}});const d=n?n.off/e.tolerance:0,y=l.line!==null?.35+.6*Math.min(1,d):l.rings.length?0:Math.max(0,Math.min(1,(d-.55)*2.5));if(this.hoops+=(y-this.hoops)*(1-Math.exp(-o*5)),this.hoops>.02){const x=Math.max(45,e.tolerance*1.5),_=Math.ceil((n?.along??0)/x)*x,w=t.see(qn(e.flight,0).at),S=d>1?xh:d>.7?k0:U0;for(let T=_;T<_+x*14&&T<e.length;T+=x){const A=e.placeAt(T),b=e.placeAt(Math.min(e.length,T+4)),M=e.placeAt(0),C=[b[0]-A[0],b[1]-A[1],b[2]-A[2]],P=Math.hypot(...C)||1,I=(T-(n?.along??0))/(x*14);m([w[0]+A[0]-M[0],w[1]+A[1]-M[1],w[2]+A[2]-M[2]],e.tolerance,C.map(F=>F/P),.25,S,this.hoops*(1-I)*Math.min(1,(T-(n?.along??0))/20+.1))}}}f.needsUpdate=p.needsUpdate=g.needsUpdate=!0,u.instanceCount=v,this.rings.visible=v>0,this.rings.material.uniforms.uPixel.value=c}}const S2=60;class E2{constructor(t){this.root=t,t.innerHTML='<div id="scope" title="where the ribbon is from you"><i class="x"></i><i class="y"></i><b id="dot"></b></div><div id="tape"><b class="c"></b><b class="d"></b><i></i></div><div id="pips"></div><div id="warn"></div><div id="point"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M12 2l8 18-8-4-8 4z" fill="#ffc42e" stroke="#0d1b33" stroke-width="1.2"/></svg><span></span></div><div id="edge"></div>',this.q=e=>t.querySelector(e)}q;pips="";flash=0;v=new le;ring(t){this.flash=t?.45:-.45}update(t,e,n,s,r,a,o){if(this.root.hidden=!t,!t){document.body.classList.remove("warned");return}const{a:c}=t,l=c.course,h=l.limits,u=(W,q,J)=>W.classList.toggle(q,J),f=l.here(e.at),p=l.nearest(e.at,c.along,Math.min(l.length,c.along+60)),g=l.placeAt(p.along),v=Xn(e.q),m=ns(e.q),d=[g[0]-f[0],g[1]-f[1],g[2]-f[2]],y=(d[0]*v[0]+d[1]*v[1]+d[2]*v[2])/l.tolerance,x=(d[0]*m[0]+d[1]*m[1]+d[2]*m[2])/l.tolerance,_=Math.max(1,Math.hypot(y,x)),w=this.q("#dot"),S=this.q("#scope");w.style.transform=`translate(${y/_*31}px,${-x/_*31}px)`,u(S,"near",c.off>l.tolerance*.7),u(S,"out",c.off>l.tolerance);const T=h.over==="ground"&&n>-1/0?e.at.alt-n:e.at.alt,A=this.q("#tape");if(A.hidden=h.ceiling===null&&h.deck===null,!A.hidden){const W=this.q("#tape .c"),q=this.q("#tape .d"),J=ut=>`${50-Math.max(-1,Math.min(1,ut/S2))*50}%`;W.hidden=h.ceiling===null,q.hidden=h.deck===null,h.ceiling!==null&&(W.style.height=J(h.ceiling-T),u(W,"near",h.ceiling-T<20)),h.deck!==null&&(q.style.height=J(T-h.deck),u(q,"near",T-h.deck<20))}const b=l.rings.map((W,q)=>c.passed[q]===void 0?q===c.next?"n":"":c.passed[q]?"y":"x").join(",");b!==this.pips&&(this.pips=b,this.q("#pips").innerHTML=l.rings.map((W,q)=>`<i class="${b.split(",")[q]}"></i>`).join(""));const M=this.q("#point"),C=l.rings[c.next];let P=!1;if(C){const W=r.see(qn(l.flight,C.i).at),q=this.v.set(W[0],W[1],W[2],1).applyMatrix4(s),J=q.w<=0;let ut=q.x/Math.abs(q.w),ht=q.y/Math.abs(q.w);if(J||Math.abs(ut)>.92||Math.abs(ht)>.88){P=!0,J&&Math.abs(ut)<.3&&Math.abs(ht)<.3&&(ht=-1);const Pt=Math.max(Math.abs(ut)/.84,ht>0?ht/.22:-ht/.34,.001);ut/=Pt,ht/=Pt,M.style.transform=`translate(${(ut+1)/2*innerWidth}px,${(1-ht)/2*innerHeight}px)`,this.q("#point svg").style.transform=`rotate(${Math.atan2(ut*innerWidth,ht*innerHeight)*180/Math.PI}deg)`,this.q("#point span").textContent=`${Math.round(Math.hypot(...W)/10)*10} m`}}M.hidden=!P;const I=this.q("#warn"),F=Math.max(0,c.left).toFixed(1),B=h.ceiling===null?1/0:h.ceiling-T,N=h.deck===null?1/0:T-h.deck,z=c.breach==="ceiling"?`TOO HIGH · ${F}`:c.breach==="deck"?`TOO LOW · ${F}`:c.breach==="line"?`OFF THE LINE · ${F}`:B<20?`CEILING ${Qe(Math.max(0,B),5)}`:N<20?`DECK ${Qe(Math.max(0,N),5)}`:"";I.textContent!==z&&(I.textContent=z),document.body.classList.toggle("warned",!!z),u(I,"out",!!c.breach),this.flash-=Math.sign(this.flash)*Math.min(Math.abs(this.flash),o);const k=this.q("#edge");u(k,"good",this.flash>0),k.style.opacity=String(c.breach?.65+.35*Math.sin(a*12):Math.min(1,Math.abs(this.flash)*2.5))}}const T2=()=>({far:0,low:0,high:0,upside:0,mach:0,polar:0,pull:0,ribbons:0,medals:0,golds:0,racegold:0,rings:0,kept:0,left:0,read:0,saucers:0,waves:0,felled:0}),A2=new Set(["high","mach","polar","pull","ribbons","medals","golds","racegold"]),Xo=7,us=i=>String(Math.floor(i)),Jf=i=>`${Math.floor(i)} s`,_h=i=>`${(i/zr).toFixed(i<18520?1:0)} nm`,ru=[{dye:8,feat:"far",need:5*zr,how:"Fly 5 nautical miles",so:_h},{dye:9,feat:"ribbons",need:1,how:"Fly a ribbon to its end"},{dye:10,feat:"kept",need:1,how:"Keep a ribbon of your own"},{dye:11,feat:"high",need:9e3/3.28084,how:"Climb to 9,000 ft",so:i=>`${Math.floor(w0(i)).toLocaleString("en")} ft`},{dye:12,feat:"left",need:1,how:"Leave a yell"},{dye:13,feat:"medals",need:1,how:"Win any medal"},{dye:14,feat:"pull",need:9,how:"Pull 9 g, flying for real",so:i=>`${i.toFixed(1)} g`},{dye:1,feat:"ribbons",need:3,how:"Fly three ribbons to their ends",so:us},{dye:2,feat:"far",need:50*zr,how:"Fly 50 nautical miles",so:_h},{dye:3,feat:"upside",need:20,how:"Fly upside down for 20 seconds in all",so:Jf},{dye:4,feat:"read",need:3,how:"Read three messages",so:us},{dye:5,feat:"saucers",need:25,how:"Shoot down 25 saucers",so:us},{dye:6,feat:"low",need:60,how:"Fly within 100 ft of the ground for a minute in all",so:Jf},{dye:0,feat:"golds",need:3,how:"Win gold on three ribbons",so:us},{dye:15,feat:"felled",need:10,how:"Bring down ten buildings",so:us},{dye:16,feat:"waves",need:3,how:"See off three waves",so:us},{dye:17,feat:"polar",need:1,how:"Fly inside a polar circle"},{dye:18,feat:"racegold",need:1,how:"Win gold in a race"},{dye:19,feat:"rings",need:25,how:"Go through 25 rings",so:us},{dye:20,feat:"mach",need:1,how:"Fly faster than sound",so:i=>`Mach ${i.toFixed(2)}`}],Yo=[{gear:"pen",name:"The pen",what:"stop and start your ribbon, to write in the sky",feat:"far",need:20*zr,how:"Fly 20 nautical miles",so:_h},{gear:"guns",name:"Guns",what:"each plane has its own",feat:"ribbons",need:2,how:"Fly two ribbons to their ends",so:us},{gear:"raid",name:"Invasions",what:"saucers over any city you like",feat:"felled",need:1,how:"Bring down a building, with guns to defend the rest"}],au=i=>Yo.find(t=>t.gear===i),Br=(i,t)=>{const e=au(t);return i[e.feat]>=e.need&&(t!=="raid"||Br(i,"guns"))},Ql=[Xo,...ru.map(i=>i.dye)],N0=i=>ru.find(t=>t.dye===i)??null,ou=(i,t)=>{const e=N0(t);return t===Xo||!!e&&i[e.feat]>=e.need};function R2(i,t,e=1){if(!(e>0))return[];const n=i[t],s=Yo.filter(r=>Br(i,r.gear));return i[t]=A2.has(t)?Math.max(n,e):n+e,[...ru.filter(r=>r.feat===t&&n<r.need&&i[t]>=r.need).map(r=>r.dye),...Yo.filter(r=>!s.includes(r)&&Br(i,r.gear)).map(r=>r.gear)]}function C2(i){const t=T2();let e=null;try{e=JSON.parse(i)}catch{}if(e&&typeof e=="object")for(const n of Object.keys(t)){const s=e[n];typeof s=="number"&&Number.isFinite(s)&&s>0&&(t[n]=s)}return t}var sn=Uint8Array,Gn=Uint16Array,lu=Int32Array,rl=new sn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),al=new sn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Mh=new sn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),F0=function(i,t){for(var e=new Gn(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new lu(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},O0=F0(rl,2),z0=O0.b,yh=O0.r;z0[28]=258,yh[258]=28;var B0=F0(al,0),P2=B0.b,Qf=B0.r,bh=new Gn(32768);for(var Se=0;Se<32768;++Se){var cs=(Se&43690)>>1|(Se&21845)<<1;cs=(cs&52428)>>2|(cs&13107)<<2,cs=(cs&61680)>>4|(cs&3855)<<4,bh[Se]=((cs&65280)>>8|(cs&255)<<8)>>1}var Ti=(function(i,t,e){for(var n=i.length,s=0,r=new Gn(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new Gn(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Gn(1<<t);var c=15-t;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=t-i[s],u=a[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[bh[u]>>c]=l}else for(o=new Gn(n),s=0;s<n;++s)i[s]&&(o[s]=bh[a[i[s]-1]++]>>15-i[s]);return o}),bs=new sn(288);for(var Se=0;Se<144;++Se)bs[Se]=8;for(var Se=144;Se<256;++Se)bs[Se]=9;for(var Se=256;Se<280;++Se)bs[Se]=7;for(var Se=280;Se<288;++Se)bs[Se]=8;var Pa=new sn(32);for(var Se=0;Se<32;++Se)Pa[Se]=5;var L2=Ti(bs,9,0),D2=Ti(bs,9,1),I2=Ti(Pa,5,0),U2=Ti(Pa,5,1),tc=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},li=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},ec=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},cu=function(i){return(i+7)/8|0},H0=function(i,t,e){return(e==null||e>i.length)&&(e=i.length),new sn(i.subarray(t,e))},k2=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Bn=function(i,t,e){var n=new Error(t||k2[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Bn),!e)throw n;return n},hu=function(i,t,e,n){var s=i.length,r=n?n.length:0,a=s*8,o=!e,c=t.i,l=o||c!=2,h=t.f||0,u=t.p||0,f=t.b||0,p=t.l,g=t.d,v=t.m,m=t.n;if(!s||h&&!p)return o?new sn(0):e.subarray(0,t.b||0);o&&(e=new sn(s*3));var d=function(Gt){var ne=e.length;if(Gt>ne){var U=new sn(Math.max(ne*2,Gt));U.set(e),e=U}};do{if(!p){h=li(i,u,1);var y=li(i,u+1,3);if(u+=3,y)if(y==1)p=D2,g=U2,v=9,m=5;else if(y==2){var S=li(i,u,31)+257,T=li(i,u+10,15)+4,A=S+li(i,u+5,31)+1;u+=14;for(var b=new sn(A),M=new sn(19),C=0;C<T;++C)M[Mh[C]]=li(i,u+C*3,7);u+=T*3;for(var P=tc(M),I=(1<<P)-1,F=Ti(M,P,1),C=0;C<A;){var B=F[li(i,u,I)];u+=B&15;var x=B>>4;if(x<16)b[C++]=x;else{var N=0,z=0;for(x==16?(z=3+li(i,u,3),u+=2,N=b[C-1]):x==17?(z=3+li(i,u,7),u+=3):x==18&&(z=11+li(i,u,127),u+=7);z--;)b[C++]=N}}var k=b.subarray(0,S),W=b.subarray(S);v=tc(k),m=tc(W),p=Ti(k,v,1),g=Ti(W,m,1)}else Bn(1);else{var x=cu(u)+4,_=i[x-4]|i[x-3]<<8,w=x+_;if(w>s){c&&Bn(0);break}l&&d(f+_),e.set(i.subarray(x,Math.min(w,x+e.length-f)),f),t.b=f+=_,t.p=u=w*8,t.f=h;continue}if(u>a){c&&Bn(0);break}}l&&d(f+131072);for(var q=(1<<v)-1,J=(1<<m)-1,ut=u;;ut=u){var N=p[ec(i,u)&q],ht=N>>4;if(u+=N&15,u>a){c&&Bn(0);break}if(N||Bn(2),ht<256)e[f++]=ht;else if(ht==256){ut=u,p=null;break}else{var Pt=ht-254;if(ht>264){var C=ht-257,_t=rl[C];Pt=li(i,u,(1<<_t)-1)+z0[C],u+=_t}var Y=g[ec(i,u)&J],Q=Y>>4;Y||Bn(3),u+=Y&15;var W=P2[Q];if(Q>3){var _t=al[Q];W+=ec(i,u)&(1<<_t)-1,u+=_t}if(u>a){c&&Bn(0);break}l&&d(f+131072);var dt=f+Pt;if(f<W){var Tt=r-W,mt=Math.min(W,dt);for(Tt+f<0&&Bn(3);f<mt;++f)e[f]=n[Tt+f]}for(;f<dt;++f)e[f]=e[f-W]}}t.l=p,t.p=ut,t.b=f,t.f=h,p&&(h=1,t.m=v,t.d=g,t.n=m)}while(!h&&(l||f<e.length));return f!=e.length&&o?H0(e,0,f):e.subarray(0,f)},Oi=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8},ra=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8,i[n+2]|=e>>16},nc=function(i,t){for(var e=[],n=0;n<i.length;++n)i[n]&&e.push({s:n,f:i[n]});var s=e.length,r=e.slice();if(s<=1){var a=s&&e[0].s,o=new sn(a+1);return o[a]=1,{t:o,l:1}}e.sort(function(S,T){return S.f-T.f}),e.push({s:-1,f:25001});var c=e[0],l=e[1],h=0,u=1,f=2;for(e[0]={s:-1,f:c.f+l.f,l:c,r:l};u!=s-1;)c=e[e[h].f<e[f].f?h++:f++],l=e[h!=u&&e[h].f<e[f].f?h++:f++],e[u++]={s:-1,f:c.f+l.f,l:c,r:l};for(var p=r[0].s,n=1;n<s;++n)r[n].s>p&&(p=r[n].s);var g=new Gn(p+1),v=wh(e[u-1],g,0);if(v>t){var n=0,m=0,d=v-t,y=1<<d;for(r.sort(function(T,A){return g[A.s]-g[T.s]||T.f-A.f});n<s;++n){var x=r[n].s;if(g[x]>t)m+=y-(1<<v-g[x]),g[x]=t;else break}for(m>>=d;m>0;){var _=r[n].s;g[_]<t?m-=1<<t-g[_]++-1:++n}for(;n>=0&&m;--n){var w=r[n].s;g[w]==t&&(--g[w],++m)}v=t}return{t:new sn(g),l:v}},wh=function(i,t,e){return i.s==-1?Math.max(wh(i.l,t,e+1),wh(i.r,t,e+1)):t[i.s]=e},td=function(i){for(var t=i.length;t&&!i[--t];);for(var e=new Gn(++t),n=0,s=i[0],r=1,a=function(c){e[n++]=c},o=1;o<=t;++o)if(i[o]==s&&o!=t)++r;else{if(!s&&r>2){for(;r>138;r-=138)a(32754);r>2&&(a(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(a(s),--r;r>6;r-=6)a(8304);r>2&&(a(r-3<<5|8208),r=0)}for(;r--;)a(s);r=1,s=i[o]}return{c:e.subarray(0,n),n:t}},aa=function(i,t){for(var e=0,n=0;n<t.length;++n)e+=i[n]*t[n];return e},G0=function(i,t,e){var n=e.length,s=cu(t+2);i[s]=n,i[s+1]=n>>8,i[s+2]=i[s]^255,i[s+3]=i[s+1]^255;for(var r=0;r<n;++r)i[s+r+4]=e[r];return(s+4+n)*8},ed=function(i,t,e,n,s,r,a,o,c,l,h){Oi(t,h++,e),++s[256];for(var u=nc(s,15),f=u.t,p=u.l,g=nc(r,15),v=g.t,m=g.l,d=td(f),y=d.c,x=d.n,_=td(v),w=_.c,S=_.n,T=new Gn(19),A=0;A<y.length;++A)++T[y[A]&31];for(var A=0;A<w.length;++A)++T[w[A]&31];for(var b=nc(T,7),M=b.t,C=b.l,P=19;P>4&&!M[Mh[P-1]];--P);var I=l+5<<3,F=aa(s,bs)+aa(r,Pa)+a,B=aa(s,f)+aa(r,v)+a+14+3*P+aa(T,M)+2*T[16]+3*T[17]+7*T[18];if(c>=0&&I<=F&&I<=B)return G0(t,h,i.subarray(c,c+l));var N,z,k,W;if(Oi(t,h,1+(B<F)),h+=2,B<F){N=Ti(f,p,0),z=f,k=Ti(v,m,0),W=v;var q=Ti(M,C,0);Oi(t,h,x-257),Oi(t,h+5,S-1),Oi(t,h+10,P-4),h+=14;for(var A=0;A<P;++A)Oi(t,h+3*A,M[Mh[A]]);h+=3*P;for(var J=[y,w],ut=0;ut<2;++ut)for(var ht=J[ut],A=0;A<ht.length;++A){var Pt=ht[A]&31;Oi(t,h,q[Pt]),h+=M[Pt],Pt>15&&(Oi(t,h,ht[A]>>5&127),h+=ht[A]>>12)}}else N=L2,z=bs,k=I2,W=Pa;for(var A=0;A<o;++A){var _t=n[A];if(_t>255){var Pt=_t>>18&31;ra(t,h,N[Pt+257]),h+=z[Pt+257],Pt>7&&(Oi(t,h,_t>>23&31),h+=rl[Pt]);var Y=_t&31;ra(t,h,k[Y]),h+=W[Y],Y>3&&(ra(t,h,_t>>5&8191),h+=al[Y])}else ra(t,h,N[_t]),h+=z[_t]}return ra(t,h,N[256]),h+z[256]},N2=new lu([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),F2=new sn(0),O2=function(i,t,e,n,s,r){var a=r.z==null?i.length:r.z,o=new sn(n+a+5*(1+Math.ceil(a/7e3))+s),c=o.subarray(n,o.length-s),l=r.l,h=(r.r||0)&7,u=r.w||0;if(t){h&&(c[0]=r.r>>3);for(var f=N2[t-1],p=f>>13,g=f&8191,v=(1<<e)-1,m=r.p||new Gn(32768),d=r.h||new Gn(v+1),y=Math.ceil(e/3),x=2*y,_=function(Nt){return(i[Nt]^i[Nt+1]<<y^i[Nt+2]<<x)&v},w=new lu(25e3),S=new Gn(288),T=new Gn(32),A=0,b=0,M=r.i||0,C=0,P=u;M+2<a;++M){var I=_(M),F=M&32767,B=d[I];if(m[F]=B,d[I]=F,u<=M){var N=a-M;if((A>7e3||C>24576)&&(N>423||!l)){h=ed(i,c,0,w,S,T,b,C,P,M-P,h),C=A=b=0,P=M;for(var z=0;z<286;++z)S[z]=0;for(var z=0;z<30;++z)T[z]=0}var k=2,W=0,q=g,J=F-B&32767;if(N>2&&I==_(M-J))for(var ut=Math.min(p,N)-1,ht=Math.min(32767,M),Pt=Math.min(258,N);J<=ht&&--q&&F!=B;){if(i[M+k]==i[M+k-J]){for(var _t=0;_t<Pt&&i[M+_t]==i[M+_t-J];++_t);if(_t>k){if(k=_t,W=J,_t>ut)break;for(var Y=Math.min(J,_t-2),Q=0,z=0;z<Y;++z){var dt=M-J+z&32767,Tt=m[dt],mt=dt-Tt&32767;mt>Q&&(Q=mt,B=dt)}}}F=B,B=m[F],J+=F-B&32767}if(W){w[C++]=268435456|yh[k]<<18|Qf[W];var Gt=yh[k]&31,ne=Qf[W]&31;b+=rl[Gt]+al[ne],++S[257+Gt],++T[ne],u=M+k,++A}else w[C++]=i[M],++S[i[M]]}}for(M=Math.max(M,u);M<a;++M)w[C++]=i[M],++S[i[M]];h=ed(i,c,l,w,S,T,b,C,P,M-P,h),l||(r.r=h&7|c[h/8|0]<<3,h-=7,r.h=d,r.p=m,r.i=M)}else{for(var U=Math.max(a,u+l),M=u;M<U;M+=65535){var ie=M+65535;ie>=a&&(c[h/8|0]=l,ie=a),h=G0(c,h+1,i.subarray(M,ie))}r.i=a}return H0(o,0,n+cu(h)+s)},z2=function(i,t,e,n,s){if(!s&&(s={l:1},t.dictionary)){var r=t.dictionary.subarray(-32768),a=new sn(r.length+i.length);a.set(r),a.set(i,r.length),i=a,s.w=r.length}return O2(i,t.level==null?6:t.level,t.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+t.mem,e,n,s)},B2=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Bn(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},H2=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0},G2=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&Bn(6,"invalid zlib data"),(i[1]>>5&1)==1&&Bn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function V0(i,t){return z2(i,t||{},0,0)}function uu(i,t){return hu(i,{i:2},t&&t.out,t&&t.dictionary)}function V2(i,t){var e=B2(i),n=i.length-e-8,s=H2(i);return(n<0||s>n*1032)&&Bn(6,"invalid gzip data"),hu(i.subarray(e,-8),{i:2},new sn(s),t)}function W2(i,t){return hu(i.subarray(G2(i),-4),{i:2},t,t)}function $2(i,t){return i[0]==31&&i[1]==139&&i[2]==8?V2(i,t):(i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31?uu(i,t):W2(i,t)}var q2=typeof TextDecoder<"u"&&new TextDecoder,X2=0;try{q2.decode(F2,{stream:!0}),X2=1}catch{}class Y2{tiles=new Map;cut(t,e,n){let s=this.tiles.get(t);s||this.tiles.set(t,s=new Map);const r=Math.round(n*10),a=s.get(e);return a!==void 0&&a<=r?!1:(s.set(e,r),!0)}topOf(t,e){const n=this.tiles.get(t)?.get(e);return n===void 0?void 0:n/10}merge(t,e){for(const[n,s]of e)this.cut(t,n,s/10)}get count(){let t=0;for(const e of this.tiles.values())t+=e.size;return t}clear(){this.tiles.clear()}}const K2=i=>V0(new TextEncoder().encode([...i].sort((t,e)=>t[0]<e[0]?-1:1).map(([t,e])=>`${t} ${e}`).join(`
`)));function j2(i){const t=new Map;for(const e of new TextDecoder().decode(uu(i,{out:new Uint8Array(4<<20)})).split(`
`)){const n=/^([0-9a-zA-Z-]{1,64}) (-?\d{1,6})$/.exec(e);n&&t.set(n[1],Math.min(t.get(n[1])??1/0,Number(n[2])))}return t}const Z2="airconseeyell",J2=["posts","best","scars"];let Q2=null;const ty=()=>Q2??=new Promise((i,t)=>{const e=indexedDB.open(Z2,1);e.onupgradeneeded=()=>{for(const n of J2)e.result.createObjectStore(n)},e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)}),zi=async(i,t,e)=>{const n=await ty();return new Promise((s,r)=>{const a=e(n.transaction(i,t).objectStore(i));a.onsuccess=()=>s(a.result),a.onerror=()=>r(a.error)})},Ai={posts:async()=>await zi("posts","readonly",i=>i.getAll()),keepPost:(i,t)=>zi("posts","readwrite",e=>e.put(t,i)),dropPost:i=>zi("posts","readwrite",t=>t.delete(i)),best:async()=>{const[i,t]=[await zi("best","readonly",e=>e.getAllKeys()),await zi("best","readonly",e=>e.getAll())];return new Map(i.map((e,n)=>[String(e),t[n]]))},keepBest:(i,t)=>zi("best","readwrite",e=>e.put(t,i)),scars:async i=>{const t=await zi("scars","readonly",e=>e.get(i));return t?j2(t):null},keepScars:(i,t)=>zi("scars","readwrite",e=>e.put(K2(t),i)),dropScars:()=>zi("scars","readwrite",i=>i.clear())},nd="acsy.",Qt={get:(i,t)=>{try{return localStorage.getItem(nd+i)??t}catch{return t}},set:(i,t)=>{try{localStorage.setItem(nd+i,t)}catch{}}},Pi=C2(Qt.get("tally",""));let Xi=Qt.get("luggage","0")==="1",Sh=!1;const Do=i=>Xi||ou(Pi,i),rn=i=>Xi||Br(Pi,i),fu=i=>{const t=au(i);return Br(Pi,i)?`${t.how}: done.`:`${t.how}.${t.so?` So far: ${t.so(Pi[t.feat])}.`:""}`},id=()=>`<ul class="kit">${Yo.map(i=>`<li${rn(i.gear)?"":' class="no"'}><b>${i.name}</b> ${i.what}.<br><small>${fu(i.gear)}${Xi&&!Br(Pi,i.gear)?" Out of the luggage for now.":""}</small></li>`).join("")}</ul>`,du=()=>{const i=Number(Qt.get("dye",String(Xo)));return pn[i]&&Do(i)?i:Xo},ey=i=>Qt.set("dye",String(i));function ny(i,t=1){const e=R2(Pi,i,t);return Sh=!0,e.length&&pu(),e}function pu(){Sh&&(Sh=!1,Qt.set("tally",JSON.stringify(Pi)))}const ol=i=>pn[i].does===4?"repeating-conic-gradient(#111 0 25%, #fff 0 50%) 0 0/22px 22px":`linear-gradient(90deg,${pn[i].bands.map((e,n)=>`#${e.toString(16).padStart(6,"0")} ${n*100/7}% ${(n+1)*100/7}%`).join(",")})`,iy=i=>{const t=N0(i),e=`<b>${pn[i].name}</b>`;return t?ou(Pi,i)?`${e}. ${t.how}: done.`:`${e}. ${t.how}${t.so?`. So far: ${t.so(Pi[t.feat])}`:""}.${Xi?" Out of the luggage for now.":""}`:`${e}. Everyone starts with it.`};function sy(i,t,e){const n=Ql.filter(r=>ou(Pi,r)).length;i.innerHTML=`<div class="trails">${Ql.map(r=>`<button class="dye" data-dye="${r}" aria-label="${pn[r].name}${Do(r)?"":", not earned yet"}" aria-pressed="${r===t}" ${Do(r)?"":"data-shut"} style="background:${ol(r)}"></button>`).join("")}</div><p class="earn" role="status">${n} of ${Ql.length} trails earned. Tap one to see how.</p>`;const s=i.querySelector(".earn");for(const r of i.querySelectorAll("[data-dye]"))r.onclick=()=>{const a=Number(r.dataset.dye);s.innerHTML=iy(a),Do(a)&&(ey(a),i.querySelectorAll("[data-dye]").forEach(o=>o.setAttribute("aria-pressed",String(o===r))),e(a))}}const ry=()=>{Xi=!0};function ay(i,t){const e=(n="")=>{i.innerHTML=Xi?`<div class="row"><b>Presidential luggage</b><button type="button">Shut it</button></div><p role="status">${n||"Open: every trail, the pen, the guns and the invasions."}</p>`:`<form class="row"><label for="combo">Presidential luggage</label><input id="combo" type="text" inputmode="numeric" maxlength="9" autocomplete="off" placeholder="combination"><button>Open</button></form><p role="status">${n}</p>`,Xi?i.querySelector("button").onclick=()=>{Xi=!1,Qt.set("luggage","0"),t(),e()}:i.querySelector("form").onsubmit=s=>{s.preventDefault();const r=i.querySelector("input");if(!r.value.trim()){r.focus();return}if(r.value.replace(/[\s\-.,]/g,"")!=="12345"){i.querySelector("p").textContent="It stays shut.",r.select();return}r.blur(),Xi=!0,Qt.set("luggage","1"),t(),e("1, 2, 3, 4, 5? Amazing. Every trail and every toy is yours to try. Now go and change the combination on your own.")}};e()}function oy(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function mu(i,t,e,n,s,r,a,o=.002){const c=2*Math.PI*Math.min(n,e*.45)/e,l=Math.exp(-1/(s*e/6.9)),h=2*l*Math.cos(c),u=-l*l,f=(1-l)*2,p=Math.max(1,Math.round(o*e)),g=Math.min(i.length-t,Math.round(s*e)+p);let v=0,m=0;for(let d=0;d<g;d++){const y=d<p?(a()*2-1)*(1-d/p):0,x=f*y+h*v+u*m;m=v,v=x,i[t+d]+=x*r}}function Zi(i,t,e,n,s,r,a,o=0){const c=Math.min(i.length-t,Math.round(n*e)),l=Math.max(1,Math.round(2e-4*e)),h=1-Math.exp(-2*Math.PI*Math.min(r,e*.45)/e),u=o>0?Math.exp(-2*Math.PI*o/e):0,f=Math.exp(-6.9/Math.max(1,n*e));let p=0,g=0,v=0,m=s;for(let d=0;d<c;d++){p+=h*(a()*2-1-p);let y=p;u&&(v=u*(v+y-g),g=y,y=v),i[t+d]+=y*m*(d<l?d/l:1),m*=f}}function Eh(i,t,e,n,s,r,a,o){const c=Math.min(i.length-t,Math.round(r*1.6*e));for(let l=0;l<s.length;l++){const h=n*s[l];if(h>e*.45)continue;const u=2*Math.PI*h/e,f=o()*6.28,p=r/(1+l*.7),g=a/(1+l*.9),v=Math.exp(-1/(p*e)),m=2*v*Math.cos(u),d=v*v;let y=g*Math.sin(f),x=g*v*Math.sin(u+f);c>0&&(i[t]+=y),c>1&&(i[t+1]+=x);for(let _=2;_<c;_++){const w=m*x-d*y;y=x,x=w,i[t+_]+=w}}}function ll(i,t=.9){let e=0;for(let s=0;s<i.length;s++)e=Math.max(e,Math.abs(i[s]));if(e>0)for(let s=0;s<i.length;s++)i[s]*=t/e;const n=Math.min(i.length>>2,96);for(let s=0;s<n;s++)i[s]*=s/n,i[i.length-1-s]*=s/n;return i}const Pn=(i,t,e)=>t*Math.pow(e/t,i());function*go(i,t,e,n,s,r,a,o=!1){const c=new Float32Array(Math.round(i*t));let l=0,h=0;for(;l<t;){++h%60===0&&(yield);const u=o?e:e*Math.exp(-l/n);if(l+=-Math.log(1-a()*.999)/Math.max(u,2),l>=t)break;const f=a(),p=f*f*f,g=Math.round(l*i);a()<.16?mu(c,g,i,Pn(a,s,Math.min(r,3e3)),.004+.006*a(),.3+.5*p,a,8e-4):Zi(c,g,i,.003+.012*a()+.03*p,.15+.85*p,Pn(a,s,r)*(1-.5*p),a,150),p>.4&&Zi(c,g,i,.03+.03*a(),.6*p,Pn(a,250,600),a)}if(!o)for(let u=0;u<3+Math.floor(a()*4);u++)Zi(c,Math.round(a()*.1*i),i,.04+.04*a(),1,Pn(a,300,900),a);return ll(c)}function ly(i,t){const e=new Float32Array(Math.round(i*.3)),n=1+Math.floor(t()*3);for(let s=0;s<n;s++){const r=Math.round(t()*.02*i);Zi(e,r,i,.002+.002*t(),1,14e3,t,300);for(let a=0;a<3+Math.floor(t()*3);a++)Zi(e,r+Math.round(t()*.006*i),i,.004+.01*t(),.5+.4*t(),Pn(t,2e3,12e3),t,200);mu(e,r,i,Pn(t,160,420),.015,.5,t,.001)}for(let s=0;s<30;s++)Zi(e,Math.round((.01+t()*.15)*i),i,.002+.004*t(),.25*t(),Pn(t,3e3,14e3),t,500);return ll(e)}function*cy(i,t){const e=new Float32Array(Math.round(i*.9));for(let r=0;r<2;r++)Zi(e,Math.round(t()*.01*i),i,.05+.03*t(),.25,Pn(t,300,700),t);for(let r=0;r<320;r++){r%40===0&&(yield);const a=.08*Math.pow(t(),1.5);Zi(e,Math.round(a*i),i,.002+.008*t(),(.2+.8*t()**2)*(1-a*6),Pn(t,2e3,16e3),t,600)}let n=.04,s=0;for(;n<.85&&(++s%40===0&&(yield),n+=-Math.log(1-t()*.999)/(300*Math.exp(-n/.2)+15),!(n>=.85));)t()<.07?Eh(e,Math.round(n*i),i,Pn(t,2500,9e3),[1,2.32],.006+.01*t(),.1+.15*t(),t):Zi(e,Math.round(n*i),i,.002+.01*t(),.1+.5*t()**2,Pn(t,1500,14e3),t,400);return ll(e)}function hy(i,t){const e=new Float32Array(Math.round(i*.9)),n=Pn(t,160,340),s=.25+.3*t();return Eh(e,0,i,n,[1,2.76,5.4,8.93],s,1,t),Eh(e,0,i,n*1.007,[1,2.76,5.4],s*.8,.5,t),mu(e,0,i,Pn(t,1500,3e3),.02,.8,t,.001),ll(e)}function*uy(i,t){const n=Math.round(i*2.2),s=[new Float32Array(n),new Float32Array(n)],r=Math.exp(-6.9/2/i),a=Math.pow(.1,32/i/2.2);for(const o of s){let c=0,l=1,h=6e3,u=0;for(let g=0;g<n;g++)(g&31)===0&&(u=1-Math.exp(-2*Math.PI*h/i),h*=a,(g&16383)===0&&(yield)),c+=u*(t()*2-1-c),l*=r,o[g]=c*l*Math.min(1,g/(i*.012));for(let g=0;g<7;g++){const v=Math.round(Pn(t,.04,.48)*i);v<n&&(o[v]+=(.25+.35*t())*Math.exp(-v/i/.5)*(t()<.5?-1:1))}let f=0;for(let g=0;g<n;g++)f+=o[g]*o[g];const p=1/Math.sqrt(f||1);for(let g=0;g<n;g++)o[g]*=p}return s}function*fy(i,t=1){const e=oy(t),n=function*(p,g){const v=[];for(let m=0;m<p;m++){const d=g();v.push(d instanceof Float32Array?d:yield*d),yield}return v},s=yield*uy(i,e),r=yield*n(6,()=>go(i,.7,180,.15,1200,12e3,e)),a=yield*n(8,()=>ly(i,e)),o=yield*n(6,()=>go(i,1.3,240,.3,400,7e3,e)),c=yield*n(4,()=>cy(i,e)),l=yield*n(3,()=>hy(i,e)),h=[yield*go(i,3.7,45,1,200,3e3,e,!0),yield*go(i,5.3,35,1,150,2400,e,!0)],u={rubble:o,gravel:r,crack:a,glass:c,metal:l,trickle:h,reverb:s};let f=0;for(const p of Object.values(u))for(const g of p)f+=g.byteLength;return{...u,bytes:f}}const ic={stunt:{kind:"piston",cylinders:6,blades:3,turns:45,prop:45,loud:1,bright:2600},cessna:{kind:"piston",cylinders:4,blades:2,turns:42,prop:42,loud:.8,bright:1500},spitfire:{kind:"piston",cylinders:12,blades:4,turns:50,prop:24,loud:1.15,bright:3200},hornet:{kind:"jet",shaft:230,whine:2900,loud:1.1},jumbo:{kind:"fan",shaft:55,whine:2050,loud:1},triplane:{kind:"piston",cylinders:9,blades:2,turns:20,prop:20,loud:.95,bright:2100},warthog:{kind:"fan",shaft:118,whine:3300,loud:.9},blackbird:{kind:"jet",shaft:165,whine:2300,loud:1.2},concorde:{kind:"jet",shaft:150,whine:2500,loud:1.2},paper:{kind:"piston",cylinders:1,blades:1,turns:3,prop:3,loud:0,bright:100}},sc=340,dy=26,vo=i=>1-i+2*i*Math.random();class Os{constructor(t){this.ctx=t;const e=t,n=e.sampleRate,s=e.createDynamicsCompressor();s.threshold.value=-11,s.knee.value=8,s.ratio.value=12,s.attack.value=.003,s.release.value=.18,this.bus=e.createGain(),this.volume=this.volume_,this.bus.connect(s),s.connect(e.destination),this.fx=e.createGain(),this.fx.connect(this.bus),this.verb=e.createConvolver(),this.verb.normalize=!1,this.wet=e.createGain(),this.wet.gain.value=.55,this.wet.connect(this.verb),this.verb.connect(this.bus);const r=(d,y)=>{const x=e.createBuffer(1,Math.round(n*d),n);return y(x.getChannelData(0)),x};this.white=r(2.7,d=>{for(let y=0;y<d.length;y++)d[y]=Math.random()*2-1}),this.brown=r(4.1,d=>{let y=0,x=0;for(let w=0;w<d.length;w++)y=y*.998+(Math.random()*2-1)*.06,d[w]=y;const _=d[d.length-1]-d[0];for(let w=0;w<d.length;w++)d[w]-=_*w/d.length,x=Math.max(x,Math.abs(d[w]));for(let w=0;w<d.length;w++)d[w]/=x}),this.spit=r(3.3,d=>{let y=0;for(;y<d.length;){y+=Math.round(-Math.log(1-Math.random()*.999)*n*(Math.random()<.7?.004:.03));const x=Math.random()**2.2,_=Math.round(n*(.0012+.003*Math.random()));for(let w=0;w<_&&y+w<d.length;w++)d[y+w]+=x*(1-1.7*w/_)}}),this.curve=new Float32Array(1025);for(let d=0;d<1025;d++){const y=(d/512-1)*3;this.curve[d]=Math.tanh(y+.25)-Math.tanh(.25)}this.hull=e.createGain(),this.mouth=e.createBiquadFilter(),this.mouth.type="lowpass",this.mouth.Q.value=.3,this.side=e.createStereoPanner(),this.hull.gain.value=0,this.hull.connect(this.mouth).connect(this.side).connect(this.bus);const a=(d,y,x,_)=>{const w=this.loop(d),S=e.createBiquadFilter(),T=e.createGain();return S.type=y,S.frequency.value=x,S.Q.value=_,T.gain.value=0,w.connect(S).connect(T).connect(this.bus),{f:S,g:T}},o=a(this.white,"bandpass",500,.5),c=a(this.white,"highpass",3e3,.4);this.wind={...o,hiss:c.f,hg:c.g};const l=a(this.brown,"bandpass",230,.8),h=e.createGain(),u=e.createOscillator(),f=e.createGain();l.g.disconnect(),h.gain.value=.5,f.gain.value=.5,u.frequency.value=12,u.connect(f).connect(h.gain),u.start(),l.g.connect(this.bent(1)).connect(h).connect(this.bus),this.shake={g:l.g,lfo:u};const p=e.createOscillator(),g=e.createOscillator(),v=e.createBiquadFilter(),m=e.createGain();p.type=g.type="sawtooth",v.type="bandpass",v.Q.value=2,m.gain.value=0,p.connect(v),g.connect(v),v.connect(m).connect(this.bus),p.start(),g.start(),this.horn={a:p,b:g,g:m,f:v},this.steps=Os.made?null:fy(n),Os.made&&this.took(Os.made)}bus;fx;verb;wet;white;brown;spit;curve;static made=null;steps;bank=null;mouth;hull;side;engine=null;wind;shake;horn;gun=null;firing=0;ends=[];spool=0;beeped=0;hornAt=0;mach=0;volume_=.7;get volume(){return this.volume_}set volume(t){this.volume_=t,this.bus.gain.setTargetAtTime(t*t*1.45,this.ctx.currentTime,.03)}loop(t){const e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(0,Math.random()*t.duration),e}bent(t){const e=this.ctx.createGain(),n=this.ctx.createWaveShaper(),s=this.ctx.createGain();return e.gain.value=t,n.curve=this.curve,s.gain.value=.6,e.connect(n).connect(s),Object.assign(e,{connect:r=>s.connect(r)})}build(t){const e=this.ctx,n=ic[t]??ic.stunt,s=e.createGain(),r=[];s.gain.value=0,s.connect(this.hull);const a=(k=0)=>{const W=e.createGain();return W.gain.value=k,W},o=(k,W,q=.5)=>{const J=e.createBiquadFilter();return J.type=k,J.frequency.value=W,J.Q.value=q,J},c=(k,W)=>{const q=new Float32Array(k+1),J=new Float32Array(k+1);for(let ht=1;ht<=k;ht++){const Pt=W(ht),_t=Math.random()*6.283;q[ht]=Pt*Math.cos(_t),J[ht]=Pt*Math.sin(_t)}const ut=e.createOscillator();return ut.setPeriodicWave(e.createPeriodicWave(q,J)),ut.start(),r.push(ut),ut},l=k=>{const W=this.loop(k);return r.push(W),W},h=e.currentTime,u=(k,W,q,J=.06)=>k.setTargetAtTime(W,q,q<=h?5e-4:J);if(n.kind==="piston"){const k=n.cylinders,W=c(k*9,mt=>mt%k===0?(mt/k)**-.75:.2*Math.random()*(mt/k+.4)**-.6),q=c(k*9,mt=>mt%k===0?.6*(mt/k)**-.8:.16*Math.random()),J=o("lowpass",900),ut=this.bent(1.5),ht=a(.5);W.connect(ut),q.connect(ut),ut.connect(J),J.connect(ht).connect(s);const Pt=c(14,mt=>mt**-.6),_t=a(),Y=a(.35),Q=l(this.white),dt=o("bandpass",700),Tt=a();return Pt.connect(_t).connect(s),Pt.connect(a(.6)).connect(Y.gain),Q.connect(dt).connect(Y).connect(Tt).connect(s),{craft:t,out:s,stop:()=>r.forEach(mt=>mt.stop()),set:(mt,Gt,ne)=>{const U=(.62+.3*this.spool+.08*Math.min(1.5,mt.brisk))*Gt,ie=n.turns/2*U,Nt=n.prop*n.blades*U;u(W.frequency,ie,ne),u(q.frequency,ie*1.006,ne),u(Pt.frequency,Nt,ne),u(J.frequency,350+n.bright*this.spool**1.3,ne),u(ht.gain,.2+.42*this.spool,ne),u(_t.gain,.12+.2*this.spool,ne),u(dt.frequency,500+700*this.spool,ne),u(Tt.gain,.1+.3*this.spool,ne),u(s.gain,.3*n.loud,ne)}}}const f=n.kind==="jet",p=l(this.white),g=o("lowpass",500,.3),v=a(),m=l(this.brown),d=this.bent(2),y=a(),x=l(this.white),_=o("bandpass",2600,.6),w=a();p.connect(g).connect(v).connect(s),m.connect(d),d.connect(y),y.connect(s),x.connect(_).connect(w).connect(s);const S=c(48,k=>(.3+Math.random())*k**(f?-.9:-.45)),T=o("lowpass",f?1400:1100),A=a();S.connect(T).connect(A).connect(s);const b=e.createOscillator(),M=e.createOscillator(),C=a();b.connect(C),M.connect(C),C.connect(s),b.start(),M.start(),r.push(b,M);const P=l(this.brown),I=this.bent(3.2),F=a(),B=l(this.spit),N=o("bandpass",900,.35),z=a();return P.connect(I),I.connect(F),F.connect(s),B.connect(N).connect(z).connect(s),{craft:t,out:s,stop:()=>r.forEach(k=>k.stop()),set:(k,W,q)=>{const J=this.spool,ut=(.55+.45*J)*W;u(g.frequency,(f?420+1500*J*J:260+800*J*J)*W,q),u(v.gain,.08+.55*J*J,q),u(y.gain,.1+.26*J,q),u(_.frequency,2600*W,q),u(w.gain,.02+(f?.12:.05)*J,q),u(S.frequency,n.shaft*ut,q),u(A.gain,f?.035+.03*J:.12+.2*J*J,q),u(b.frequency,n.whine*ut,q),u(M.frequency,n.whine*1.013*ut,q),u(C.gain,(f?.014:.01)*(.5+J),q),u(F.gain,.42*k.burn,q,.12),u(z.gain,2.6*k.burn,q,.12);for(const ht of[p,m,P,B])u(ht.playbackRate,Math.max(.4,Math.min(2.4,W)),q);u(s.gain,.3*n.loud,q)}}}frame(t,e){const n=this.ctx,s=n.currentTime,r=(p,g,v=.06)=>p.setTargetAtTime(g,s,v);if(this.steps){const p=performance.now();do{const g=this.steps.next();if(g.done){this.steps=null,Os.made=g.value,this.took(g.value);break}}while(performance.now()-p<3)}if(this.engine?.craft!==t.craft){const p=this.engine;p&&(p.out.gain.setTargetAtTime(0,s,.08),setTimeout(()=>{p.stop(),p.out.disconnect()},700)),this.engine=this.build(t.craft),this.spool=t.power,this.mach=t.mach}this.spool+=(t.power-this.spool)*(1-Math.exp(-e/.35));const a=Math.max(.55,Math.min(2,sc/(sc-Math.max(-260,Math.min(165,t.closing))))),o=Math.max(1,t.far/Math.max(1,t.near)),c=t.still?0:1;this.engine.set(t,a,s),r(this.hull.gain,c*(t.inside?.7:1.15/(.15+o**1.15*.85)),t.still?.12:.05),r(this.mouth.frequency,t.inside?1100:Math.max(300,17e3/(1+(t.far-t.near)/500*(t.far>t.near?1:0))),.1),r(this.side.pan,Math.max(-.8,Math.min(.8,t.pan)),.05);const l=Math.min(2,t.brisk),h=o<4?1/o:.1;r(this.wind.f.frequency,260+t.speed*3.6),r(this.wind.g.gain,c*h*(t.inside?.24:.13)*l**1.8),r(this.wind.hiss.frequency,2500+t.speed*6),r(this.wind.hg.gain,c*h*.035*l**2.4);const u=Math.max(0,Math.min(1,(t.edge-.72)/.28)),f=Math.max(0,Math.min(1,(Math.abs(t.g)-3)/6));if(r(this.shake.g.gain,c*h*(.34*u+.24*f)),r(this.shake.lfo.frequency,9+7*u),this.warnings(t,u,c,s),this.shooting(t,c*h,s),c&&this.mach&&(t.mach-1)*(this.mach-1)<0&&Math.abs(t.mach-this.mach)<.2)for(const p of[0,.11])this.thump(s+p,70,26,.5,.9);this.mach=t.mach}shooting(t,e,n){const s=this.ctx,r=t.gun?t.fire??0:0,a=t.gun;if(!r&&!this.gun)return;if(a&&r&&this.gun?.rpm!==a.rpm){this.gun?.s.stop();const c=s.sampleRate,l=Math.max(2,Math.round(a.rpm/60)),h=Math.round(l/(a.rpm/60)*c),u=s.createBuffer(1,h,c),f=u.getChannelData(0),p=Math.cbrt(a.bite);let g=0;for(let _=0;_<l;_++){const w=Math.round((_+(Math.random()-.5)*.06)*h/l),S=vo(.16),T=150/(.6+p)*vo(.06),A=Math.round(c*(.03+.05*p));let b=0;for(let M=0;M<A;M++){const C=M/c;b+=(Math.random()*2-1-b)*(.95-.45*p),f[(w+M+h)%h]+=S*Math.min(1,M/12)*(b*Math.exp(-C/(.005+.008*p))+.22*Math.sin(6.283*T*C*(1-C*3))*Math.exp(-C/(.01+.014*p)))}}for(const _ of f)g=Math.max(g,Math.abs(_));for(let _=0;_<h;_++)f[_]/=g;const v=s.createBufferSource(),m=this.bent(1.6),d=s.createBiquadFilter(),y=s.createGain(),x=s.createGain();v.buffer=u,v.loop=!0,d.type="lowpass",y.gain.value=0,x.gain.value=.35,v.connect(m),m.connect(d),d.connect(y).connect(this.fx),y.connect(x).connect(this.wet),v.start(),this.gun={rpm:a.rpm,s:v,g:y,f:d}}const o=this.gun;o.s.playbackRate.setTargetAtTime(Math.max(.3,r),n,.02),o.f.frequency.setTargetAtTime(t.inside?2600:9e3,n,.05),o.g.gain.setTargetAtTime(r*e*.95,n,r?.008:.012),this.firing=r?n:this.firing,!r&&n>this.firing+2&&(o.s.stop(),this.gun=null)}warnings(t,e,n,s){const r=ic[t.craft]?.kind??"piston",a=this.horn,o=(l,h,u)=>{a.a.frequency.setTargetAtTime(l,s,.03),a.b.frequency.setTargetAtTime(h,s,.03),a.f.frequency.setTargetAtTime(u,s,.03)},c=n&&e>.45;if(r==="piston")o(415*(1+.05*e),421,900),a.g.gain.setTargetAtTime(c?.12*e:0,s,.05);else{const l=r==="fan"?.045:.2-.1*e;o(r==="fan"?95:820,r==="fan"?141:826,r==="fan"?700:1300),c&&s>this.hornAt?(this.hornAt=s+l,a.g.gain.cancelScheduledValues(s),a.g.gain.setValueAtTime(r==="fan"?.3:.1,s),a.g.gain.setValueAtTime(0,s+l*.5)):c||a.g.gain.setTargetAtTime(0,s,.02)}n&&t.warn&&s>this.beeped&&(this.beeped=s+(t.warn>1?.24:.8),this.tone(s,t.warn>1?1180:780,.09,t.warn>1?.13:.08,"square"),t.warn===1&&this.tone(s+.13,780,.09,.08,"square"))}took(t){const e=this.ctx,n=r=>{const a=e.createBuffer(1,r.length,e.sampleRate);return a.copyToChannel(r,0),a};this.bank={rubble:t.rubble.map(n),gravel:t.gravel.map(n),crack:t.crack.map(n),glass:t.glass.map(n),metal:t.metal.map(n)};const s=e.createBuffer(2,t.reverb[0].length,e.sampleRate);t.reverb.forEach((r,a)=>s.copyToChannel(r,a)),this.verb.buffer=s}tone(t,e,n,s,r="sine",a=e,o=this.bus){const c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=r,c.frequency.setValueAtTime(e,t),a!==e&&c.frequency.exponentialRampToValueAtTime(a,t+n),l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(s,t+.004),l.gain.exponentialRampToValueAtTime(s*.001,t+n),c.connect(l).connect(o),c.start(t),c.stop(t+n+.02)}thump(t,e,n,s,r,a=this.fx){const o=this.ctx.createOscillator(),c=this.ctx.createGain(),l=this.bent(1.6);o.frequency.setValueAtTime(e,t),o.frequency.exponentialRampToValueAtTime(n,t+s),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(r,t+.006),c.gain.exponentialRampToValueAtTime(r*.001,t+s),o.connect(c).connect(l),l.connect(a),o.start(t),o.stop(t+s+.02)}gust(t,e,n,s,r,a){const o=this.ctx.createBufferSource(),c=this.ctx.createBiquadFilter(),l=this.ctx.createGain();o.buffer=this.white,o.loop=!0,c.type="lowpass",c.frequency.setValueAtTime(e,t),c.frequency.exponentialRampToValueAtTime(n,t+s),l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(r,t+Math.min(.02,s*.1)),l.gain.exponentialRampToValueAtTime(r*.001,t+s),o.connect(c).connect(l).connect(a),o.start(t,Math.random()*2),o.stop(t+s+.02)}play(t,e,n,s,r){const a=this.bank?.[t];if(!a)return;const o=this.ctx.createBufferSource(),c=this.ctx.createGain();o.buffer=a[Math.floor(Math.random()*a.length)],o.playbackRate.value=s*vo(.18),c.gain.value=n,o.connect(c).connect(r),o.start(e)}place(t,e,n,s){const r=this.ctx,a=r.currentTime;if(this.ends=this.ends.filter(p=>p>a),this.ends.length>=dy||t>5e3)return null;const o=a+Math.min(4,t/sc),c=r.createGain(),l=r.createBiquadFilter(),h=r.createStereoPanner(),u=r.createGain(),f=1/(1+t/220);return this.ends.push(o+n),l.type="lowpass",l.frequency.value=Math.max(350,15e3*f**1.3),h.pan.value=Math.max(-.85,Math.min(.85,e)),c.gain.value=s*f,u.gain.value=Math.min(.9,.25+t/900),c.connect(l).connect(h).connect(this.fx),h.connect(u).connect(this.wet),{out:c,t:o}}hit(t,e,n){const s=Math.min(1.6,n/8),r=this.place(t,e,1.3,.55+.4*s);r&&(this.thump(r.t,120/(.7+s*.5),32,.35+.25*s,.42,r.out),this.gust(r.t,6e3,500,.3+.3*s,.8,r.out),this.play("crack",r.t,1.2,.9,r.out),this.play("glass",r.t+.02,1,.95,r.out),this.play("rubble",r.t+.05,1.5,1/(.8+s*.3),r.out))}land(t,e,n){const s=Math.min(2,n/14),r=this.place(t,e,.9,.3+.4*s);r&&(this.thump(r.t,85/(.8+s*.4),30,.3+.3*s,.4,r.out),this.play(Math.random()<.6?"rubble":"gravel",r.t,1.3,.95/(.8+.4*s),r.out))}fall(t,e){const n=this.place(t,e,5,1.3);if(n){this.tone(n.t,74,1.5,.16,"sawtooth",41,n.out),this.gust(n.t+.5,2600,260,4.4,1,n.out);for(let s=0;s<9;s++){const r=n.t+.3+s*.34*vo(.4);this.play("rubble",r,1.5,.76,n.out),s%3===0&&this.thump(r,80,30,.7,.45,n.out),s%4===1&&this.play("metal",r,.35,.6,n.out)}}}crash(){const t=this.ctx.currentTime,e=this.place(0,0,2,1.25);e&&(this.thump(t,160,30,.9,.6,e.out),this.gust(t,9e3,160,1.5,.9,e.out),this.play("metal",t,.8,.75,e.out),this.play("glass",t+.03,.7,.9,e.out),this.play("metal",t+.16,.5,1.1,e.out),this.play("rubble",t+.1,.9,.8,e.out))}pop(t,e){const n=this.place(t,e,.7,.9);n&&(this.tone(n.t,900,.5,.35,"square",90,n.out),this.gust(n.t,7e3,400,.45,.6,n.out),this.thump(n.t,130,40,.4,.8,n.out))}ring(t){const e=this.ctx.currentTime;if(t)for(const[n,s,r]of[[1046.5,.16,0],[2093,.06,0],[1568,.15,.07],[3136,.05,.07]])this.tone(e+r,n,.55,s);else this.tone(e,220,.35,.22,"triangle",140)}finish(t){const e=this.ctx.currentTime,n={gold:5,silver:4,bronze:3}[t]??2;[523.3,659.3,784,1046.5,1318.5].slice(0,n).forEach((s,r)=>{this.tone(e+r*.12,s,.9,.16,"triangle"),this.tone(e+r*.12,s*2,.6,.05)})}begin(){const t=this.ctx.currentTime;this.tone(t,523.3,.25,.14,"triangle"),this.tone(t+.11,784,.45,.14,"triangle")}earned(){const t=this.ctx.currentTime;[784,987.8,1174.7,1568,1975.5].forEach((e,n)=>this.tone(t+n*.06,e,.8,.09))}}class cl{constructor(t,e){this.volume=t,this.loud=e;const n=()=>{if(!this.ctx){try{this.ctx=new AudioContext({latencyHint:"interactive"}),this.sound=new Os(this.ctx),this.sound.volume=this.volume}catch{return}this.session()}this.ctx.state!=="running"&&!document.hidden&&this.ctx.resume().catch(()=>{})};for(const s of["pointerup","touchend","click","keydown"])window.addEventListener(s,n,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend().catch(()=>{}):this.ctx.resume().catch(()=>{}))})}sound=null;ctx=null;static hasSwitch=typeof navigator<"u"&&"audioSession"in navigator;session(){if(cl.hasSwitch)try{navigator.audioSession.type=this.loud?"playback":"ambient"}catch{}}set(t,e=this.loud){this.volume=t,this.loud=e,this.sound&&(this.sound.volume=t),this.session()}get state(){return this.ctx?.state??"none"}}const fi={name:60,by:24,message:280},Th=2,W0=["race","trace","note"],py=1<<20,vs=(i,t)=>[...String(i??"").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g," ").trim()].slice(0,t).join("");function gu(i){const t=new TextEncoder().encode(JSON.stringify([W0.indexOf(i.kind),vs(i.name,fi.name),vs(i.by,fi.by),vs(i.message,fi.message),i.dye,i.day,vs(i.plane??"stunt",16),i.real?1:0,i.flight?u2(i.limits):0,...i.flight?[]:[i.at.lon,i.at.lat,i.at.alt]])),e=i.flight?CM(i.flight):new Uint8Array(0),n=new Uint8Array(3+t.length+e.length);return n[0]=Th,n[1]=t.length&255,n[2]=t.length>>8,n.set(t,3),n.set(e,3+t.length),V0(n,{level:9})}function my(i){const t=uu(i,{out:new Uint8Array(py)}),e=t[0];if(e!==1&&e!==Th)throw new Error(`post: version ${e}, this game reads ${Th}`);const n=t[1]|t[2]<<8,s=JSON.parse(new TextDecoder().decode(t.subarray(3,3+n))),r=W0[s[0]],a=e===1?6:9;if(!Array.isArray(s)||!r)throw new Error("post: not one");const o=r==="note"?null:PM(t.slice(3+n)),c=(h,u,f)=>{if(typeof h!="number"||!(h>=u&&h<=f))throw new Error("post: a number out of range");return h},l=o?qn(o,0).at:{lon:c(s[a],-180,180),lat:c(s[a+1],-85,85),alt:c(s[a+2],-1e3,1e5)};return{id:gy(i),kind:r,name:vs(s[1],fi.name),by:vs(s[2],fi.by),message:vs(s[3],fi.message),dye:c(s[4],0,255),day:c(s[5],0,1e6),at:l,flight:o,plane:e===1?"stunt":vs(s[6],16)||"stunt",real:e!==1&&s[7]===1,limits:e===1?null:f2(s[8],o)}}function gy(i){let t=0xcbf29ce484222325n;for(const e of i)t=(t^BigInt(e))*0x100000001b3n&0xffffffffffffffffn;return t.toString(36).padStart(13,"0")}const $0="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function vy(i){let t="";for(let e=0;e<i.length;e+=3){const n=i[e]<<16|(i[e+1]??0)<<8|(i[e+2]??0),s=Math.min(3,i.length-e);for(let r=0;r<=s;r++)t+=$0[n>>18-6*r&63]}return t}function xy(i){const t=new Uint8Array(Math.floor(i.length*3/4));let e=0,n=0,s=0;for(const r of i){const a=$0.indexOf(r);if(a<0)throw new Error("link: a letter that is not ours");e=(e<<6|a)&16777215,n+=6,n>=8&&(n-=8,t[s++]=e>>n&255)}return t}const q0="Imagery: USGS The National Map; Sentinel-2 cloudless 2016 by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016 & 2017), CC BY 4.0",sd=[{name:"usgs",most:16,url:(i,t,e)=>`https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/${i}/${e}/${t}`},{name:"s2",most:14,url:(i,t,e)=>`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/${i}/${e}/${t}.jpg`}],_y=[[-125,24.4,-66.8,49.5],[-170,52,-130,71.5],[-160.5,18.8,-154.7,22.3],[-67.4,17.8,-65.1,18.6]];function My(i,t,e){const n=2**i,s=qi((t+.5)/n),r=$n((e+.5)/n);return i>=8&&_y.some(([a,o,c,l])=>s>a&&s<c&&r>o&&r<l)}class X0{constructor(t,e=0){this.renderer=t,this.from=e;const n=new ga(new Uint8Array([92,98,86,255]),1,1);n.colorSpace=An,n.needsUpdate=!0,this.grey={key:"grey",tex:n,users:1,z:0,x:0,y:0,at:()=>[0,0,1]}}had=new Map;grey;async get(t,e,n){for(const s of t>=this.from&&My(t,e,n)?sd:sd.slice(1)){const r=Math.max(0,t-s.most),a=await this.one(s,t-r,e>>r,n>>r);if(a)return a.users++,a}return this.grey}one(t,e,n,s){const r=`${t.name}/${e}/${n}/${s}`;let a=this.had.get(r);return a||this.had.set(r,a=(async()=>{for(let o=0;o<3;o++)try{const c=await fetch(t.url(e,n,s));if(c.status===404||c.status===400)return null;if(!c.ok)throw new Error(String(c.status));const l=await createImageBitmap(await c.blob()),h=new gn(l);return h.flipY=!1,h.colorSpace=An,h.wrapS=h.wrapT=ms,h.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),h.minFilter=$i,h.needsUpdate=!0,{key:r,tex:h,users:0,z:e,x:n,y:s,at:(u,f,p)=>{const g=2**(u-e);return[f/g-n,p/g-s,1/g]}}}catch{await new Promise(c=>setTimeout(c,500*(o+1)))}return null})()),a}release(t){t===this.grey||--t.users>0||(t.tex.dispose(),t.tex.image?.close?.(),this.had.delete(t.key))}}const Si=Math.PI/180,Ei=(i,t)=>{const e=Math.cos(t*Si);return[e*Math.sin(i*Si),Math.sin(t*Si),e*Math.cos(i*Si)]},xa=i=>({lon:Math.atan2(i[0],i[2])/Si,lat:Math.atan2(i[1],Math.hypot(i[0],i[2]))/Si}),xs=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Gs=i=>{const t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},en=(i,t)=>2*Math.asin(Math.min(1,Math.hypot(i[0]-t[0],i[1]-t[1],i[2]-t[2])/2)),Ah=i=>((i+180)%360+360)%360-180,rd=1200;class yy{lon=0;lat=0;h=2e7;w=1;tall=1;cx=.5;cy=.5;freeW=1;freeH=1;f=1;east=[1,0,0];north=[0,1,0];up=[0,0,1];size(t,e,n){this.w=t,this.tall=e,this.cx=n.x+n.w/2,this.cy=n.y+n.h/2,this.freeW=n.w,this.freeH=n.h,this.f=Math.max(t,e)*1.15}set(t){this.lon=Ah(t.lon),this.lat=Math.max(-86,Math.min(86,t.lat)),this.h=Math.max(rd,Math.min(this.whole*1.15,t.h));const e=this.lon*Si,n=this.lat*Si;this.up=Ei(this.lon,this.lat),this.east=[Math.cos(e),0,-Math.sin(e)],this.north=[-Math.sin(n)*Math.sin(e),Math.cos(n),-Math.sin(n)*Math.cos(e)]}get spot(){return{lon:this.lon,lat:this.lat,h:this.h}}get whole(){const t=.45*Math.min(this.freeW,this.freeH);return ye/(t/Math.hypot(t,this.f))-ye}get scale(){return this.h/this.f}see(t){const e=this.h/ye,n=[t[0]-this.up[0],t[1]-this.up[1],t[2]-this.up[2]],s=e-xs(n,this.up),r=xs(t,this.up)>1/(1+e);return{x:this.cx+this.f*xs(n,this.east)/s,y:this.cy-this.f*xs(n,this.north)/s,front:r}}under(t,e){const n=(t-this.cx)/this.f,s=-(e-this.cy)/this.f,r=this.h/ye,a=1+n*n+s*s,o=1+r,c=o*o-a*r*(2+r);if(c<0)return null;const l=r*(2+r)/(o+Math.sqrt(c)),h=r-l;return Gs([0,1,2].map(u=>this.up[u]+this.up[u]*h+l*(n*this.east[u]+s*this.north[u])))}drag(t,e){const n=this.scale/ye/Si,s=Math.max(.15,Math.cos(this.lat*Si));this.set({lon:this.lon-(e[0]-t[0])*n/s,lat:this.lat+(e[1]-t[1])*n,h:this.h})}zoom(t,e=this.cx,n=this.cy){const s=this.under(e,n);if(this.set({...this.spot,h:this.h*t}),!!s)for(let r=0;r<2;r++){const a=this.see(s);a.front&&Math.hypot(a.x-e,a.y-n)<this.freeW&&this.drag([a.x,a.y],[e,n])}}fit(t,e=rd*2){const n=t.reduce((c,l)=>[c[0]+l[0],c[1]+l[1],c[2]+l[2]],[0,0,0]);if(!t.length||Math.hypot(...n)<1e-6)return{...this.spot,h:this.whole};let s=Gs(n);for(let c=0;c<24;c++){const l=t.reduce((h,u)=>en(s,u)>en(s,h)?u:h);s=Gs([s[0]+(l[0]-s[0])/(c+2),s[1]+(l[1]-s[1])/(c+2),s[2]+(l[2]-s[2])/(c+2)])}const r=Math.min(1.2,Math.max(...t.map(c=>en(s,c)))),a=.36*Math.min(this.freeW,this.freeH);return{...xa(s),h:Math.max(e,Math.min(this.whole,ye*(this.f*Math.sin(r)/a-(1-Math.cos(r)))))}}}function by(i,t,e){const s=Ei(i.lon,i.lat),r=Ei(t.lon,t.lat),a=en(s,r),o=a*ye,c=i.h,l=t.h,h=m=>{if(a<1e-9)return{lon:t.lon,lat:t.lat};if(a>3.1){const _=Ah(t.lon-i.lon);return{lon:Ah(i.lon+_*m),lat:i.lat+(t.lat-i.lat)*m}}const d=Math.sin(a),y=Math.sin((1-m)*a)/d,x=Math.sin(m*a)/d;return xa(Gs([s[0]*y+r[0]*x,s[1]*y+r[1]*x,s[2]*y+r[2]*x]))},u=m=>m*m*(3-2*m),f=(m,d)=>({secs:Math.max(.45,Math.min(2.4,m*.42)),at:y=>{if(y>=1)return{...t};const[x,_]=d(u(Math.max(0,y))*m);return{...h(x),h:Math.min(Math.max(e,c,l),_)}}});if(o<Math.min(c,l)*.02){const m=Math.abs(Math.log(l/c))/1.4,d=l<c?-1:1;return f(m,y=>[m?y/m:1,c*Math.exp(d*1.4*y)])}const p=1.4**4*o*o,g=-Math.asinh((l*l-c*c+p)/(2*c*1.4*1.4*o)),v=-Math.asinh((l*l-c*c-p)/(2*l*1.4*1.4*o));return f((v-g)/1.4,m=>[Math.max(0,Math.min(1,c/(1.4*1.4)*(Math.cosh(g)*Math.tanh(1.4*m+g)-Math.sinh(g))/o)),c*Math.cosh(g)/Math.cosh(1.4*m+g)])}function wy(i,t){const e=new Int32Array(i.length),n=new Map,s=Math.max(t,1e-9),r=(a,o,c)=>`${a},${o},${c}`;return i.forEach((a,o)=>{const[c,l,h]=a.map(p=>Math.floor(p/s));let u=-1,f=t;for(let p=-1;p<=1;p++)for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++)for(const m of n.get(r(c+p,l+g,h+v))??[]){const d=en(a,i[m]);d<f&&(f=d,u=m)}if(e[o]=u<0?o:u,u<0){const p=r(c,l,h),g=n.get(p);g?g.push(o):n.set(p,[o])}}),e}function Sy(i,t,e){let n=1/0;for(let s=2;s<e.length;s+=2){const r=e[s-2],a=e[s-1],o=e[s]-r,c=e[s+1]-a,l=Math.max(0,Math.min(1,((i-r)*o+(t-a)*c)/(o*o+c*c||1)));n=Math.min(n,Math.hypot(i-r-o*l,t-a-c*l))}return n}const ad=150,Ey=10,Ty=16,od=[.065,.122,.23],Ay=[1,1,1],Ry=Kt+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal; in vec2 uv; out vec2 vU; out vec3 vN;
void main() { vU = uv; vN = normal; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }`,Cy=Kt+`
uniform sampler2D uMap; uniform vec3 uPart, uFlat, uUp; uniform float uA, uHas, uHigh; in vec2 vU; in vec3 vN; out vec4 o;
void main() {
  vec3 c = uFlat; if (uHas > 0.5) { c = texture(uMap, clamp(uPart.xy + vU * uPart.z, 0.002, 0.998)).rgb; c = mix(12.92 * c, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
  c = pow(c, vec3(0.88)); c *= 1.0 - 0.14 * c * c; vec3 n = normalize(vN), v = normalize(uUp * (1.0 + uHigh) - n); float rim = 1.0 - max(dot(n, v), 0.0);
  c = mix(c, vec3(0.42, 0.66, 0.95), (0.06 + 0.6 * pow(rim, 3.0)) * smoothstep(0.02, 0.6, uHigh));
  o = vec4(c, uA);
}`,Py=Kt+`
uniform vec3 uUp, uEast, uNorth; uniform vec4 uLens; uniform float uHigh; out vec4 o;
float h31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
void main() {
  vec2 a = vec2(gl_FragCoord.x - uLens.x, gl_FragCoord.y - uLens.y) / uLens.z; vec3 d = normalize(a.x * uEast + a.y * uNorth - uUp);
  float off = length(cross(uUp * (1.0 + uHigh), d)); vec3 c = mix(vec3(0.02, 0.035, 0.08), vec3(0.05, 0.1, 0.2), exp(-max(off - 1.0, 0.0) * 2.5));
  c += vec3(0.32, 0.6, 1.0) * 0.75 * exp(-max(off - 1.0, 0.0) * 42.0);
  vec3 g = d * 90.0, n = floor(g); float s = h31(n + 200.0); c += step(0.988, s) * smoothstep(0.22, 0.0, length(fract(g) - 0.5)) * (0.35 + 0.65 * h31(n + 71.0));
  o = vec4(c, 1.0);
}`;class Ly{scene=new hh;camera=new Hn;images;pieces=new Map;under=[];sky;asking=0;tick=0;gone=!1;slack=1;busy=!0;constructor(t){this.images=new X0(t,13),this.camera.matrixAutoUpdate=!1,this.sky=new on({glslVersion:Xe,vertexShader:Kt+"in vec3 position; void main() { gl_Position = vec4(position.xy, 0.5, 1.0); }",fragmentShader:Py,depthTest:!1,depthWrite:!1,uniforms:{uUp:{value:new V},uEast:{value:new V},uNorth:{value:new V},uLens:{value:new le},uHigh:{value:1}}});const e=new jt(new jr(2,2),this.sky);e.renderOrder=-10,e.frustumCulled=!1,this.scene.add(e);for(const[n,s,r]of[[-90,-84.9,Ay],[-85.1,90,od]]){const a=ld(-180,180,c=>n+(s-n)*c,64,48,[0,0,0]),o=new jt(a,this.material(r));o.renderOrder=-5,o.frustumCulled=!1,this.under.push(o),this.scene.add(o)}}material(t,e,n=0,s=0,r=0){return new on({glslVersion:Xe,vertexShader:Ry,fragmentShader:Cy,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uMap:{value:e?.tex??null},uHas:{value:e?1:0},uPart:{value:new V(...e?.at(n,s,r)??[0,0,1])},uFlat:{value:new V(...t)},uUp:{value:new V},uA:{value:1},uHigh:{value:1}}})}piece(t,e,n){const s=`${t}/${e}/${n}`,r=this.pieces.get(s);if(r)return r;const a=2**t,o=qi(e/a),c=qi((e+1)/a),l=$n(n/a),h=$n((n+1)/a),u=Ei((o+c)/2,(l+h)/2),f={key:s,z:t,x:e,y:n,mid:u,round:t<2?Math.PI:Math.max(...[[o,l],[c,l],[o,h],[c,h]].map(([p,g])=>en(u,Ei(p,g)))),mesh:null,mat:null,image:null,a:0,seen:0,asked:!1};return this.pieces.set(s,f),f}wanted(t,e){const n=[],s=t.h/ye,r=Math.acos(1/(1+s)),a=[t.up[0]*(1+s),t.up[1]*(1+s),t.up[2]*(1+s)],o=l=>{if(en(l.mid,t.up)-l.round>r)return!1;if(l.round>.7)return!0;const h=[l.mid[0]-t.up[0],l.mid[1]-t.up[1],l.mid[2]-t.up[2]],u=xs(h,t.east)*t.f,f=xs(h,t.north)*t.f,p=s-xs(h,t.up);return u+t.cx*p>-l.round*Math.hypot(t.f,t.cx)&&(t.w-t.cx)*p-u>-l.round*Math.hypot(t.f,t.w-t.cx)&&t.cy*p-f>-l.round*Math.hypot(t.f,t.cy)&&f+(t.tall-t.cy)*p>-l.round*Math.hypot(t.f,t.tall-t.cy)},c=(l,h,u)=>{const f=this.piece(l,h,u);if(!o(f))return;const p=[a[0]-f.mid[0],a[1]-f.mid[1],a[2]-f.mid[2]],g=Math.hypot(...p),v=l<3?1:Math.max(.3,Math.min(1,xs(f.mid,p)/g+f.round)),m=2*Math.PI*Math.sqrt(1-Math.min(.999,f.mid[1]**2))/2**l/256,d=t.f*e*m*v/Math.max(s,g-f.round);if(l<2||l<Ty&&d>1.9*this.slack)for(let y=0;y<4;y++)c(l+1,h*2+(y&1),u*2+(y>>1));else n.push(f)};return c(0,0,0),n}ask(t){t.asked=!0,this.asking++,this.images.get(t.z,t.x,t.y).then(e=>{if(this.asking--,this.busy=!0,this.gone){this.images.release(e);return}const n=2**t.z,s=Math.max(8,64>>t.z),r=t.y/n,a=t.mat=this.material(od,e,t.z,t.x,t.y);t.image=e,t.mesh=new jt(ld(qi(t.x/n),qi((t.x+1)/n),o=>$n(r+(1-o)/n),s,s,t.mid),a),t.mesh.renderOrder=t.z,t.mesh.frustumCulled=!1,t.mesh.visible=!1,this.scene.add(t.mesh)})}drop(t){t.mesh&&(this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mat.dispose(),this.images.release(t.image)),this.pieces.delete(t.key)}update(t,e,n){const s=++this.tick,r=this.wanted(t,e);this.slack=Math.max(1,Math.min(4,this.slack*(r.length>90?1.1:r.length<60?.97:1)));const a=new Set(r),o=new Set,c=(m,d)=>{for(let y=m.z-1,x=m.x>>1,_=m.y>>1;y>=0;y--,x>>=1,_>>=1){const w=this.pieces.get(`${y}/${x}/${_}`);if(w&&d(w))return}};this.busy=!1;const l=r.filter(m=>!m.asked).sort((m,d)=>m.z-d.z||en(m.mid,t.up)-en(d.mid,t.up));for(const m of l){if(this.asking>=Ey)break;this.ask(m)}this.asking&&(this.busy=!0);for(const m of r)m.seen=s,(!m.mesh||m.a<1)&&c(m,d=>d.mesh?(o.add(d),d.seen=s,d.a>=1):!1);for(const m of this.pieces.values()){if(!m.mesh){!m.asked&&s-m.seen>2&&this.pieces.delete(m.key);continue}let d=a.has(m)||o.has(m)?1:0,y=d===1;if(!y){let x=null;c(m,w=>a.has(w)?(x=w,!0):!1);const _=x;_&&(d=_.mesh&&_.a>=1?0:1,y=m.a>0)}y&&m.a!==d&&(m.a=d>m.a?Math.min(1,m.a+n*4):Math.max(0,m.a-n*4),this.busy=!0),m.mesh.visible!==y&&(m.mesh.visible=y),y&&(m.seen=s,m.mat.uniforms.uA.value=m.a,this.put(m.mesh,m.mid,t))}const h=[...this.pieces.values()].filter(m=>m.mesh);if(h.length>ad){h.sort((m,d)=>m.seen-d.seen);for(const m of h.slice(0,h.length-ad))m.seen<s&&this.drop(m)}for(const m of this.under)this.put(m,[0,0,0],t);const u=this.sky.uniforms;u.uUp.value.set(...t.up),u.uEast.value.set(...t.east),u.uNorth.value.set(...t.north),u.uHigh.value=t.h/ye,u.uLens.value.set(t.cx*e,(t.tall-t.cy)*e,t.f*e,0);const f=this.camera,p=Math.max(50,t.h*.05),g=t.h+2.2*ye,v=p/t.f;return f.projectionMatrix.makePerspective(-t.cx*v,(t.w-t.cx)*v,t.cy*v,-(t.tall-t.cy)*v,p,g),f.projectionMatrixInverse.copy(f.projectionMatrix).invert(),f.matrix.makeBasis(rc(t.east),rc(t.north),rc(t.up)),f.matrixWorld.copy(f.matrix),f.matrixWorldInverse.copy(f.matrix).invert(),this.busy}put(t,e,n){const s=n.h/ye;t.position.set((e[0]-n.up[0]-n.up[0]*s)*ye,(e[1]-n.up[1]-n.up[1]*s)*ye,(e[2]-n.up[2]-n.up[2]*s)*ye);const r=t.material.uniforms;r.uUp.value.set(...n.up),r.uHigh.value=s}get count(){let t=0;for(const e of this.pieces.values())e.mesh&&t++;return t}dispose(){this.gone=!0;for(const t of[...this.pieces.values()])this.drop(t);for(const t of this.under)t.geometry.dispose(),t.material.dispose();this.sky.dispose()}}const rc=i=>new V(...i);function ld(i,t,e,n,s,r){const a=(n+1)*(s+1),o=new Float32Array(a*3),c=new Float32Array(a*3),l=new Float32Array(a*2),h=[];for(let f=0,p=0;f<=s;f++)for(let g=0;g<=n;g++,p++){const v=Gs(Ei(i+(t-i)*g/n,e(f/s)));for(let m=0;m<3;m++)o[p*3+m]=(v[m]-r[m])*ye,c[p*3+m]=v[m];l[p*2]=g/n,l[p*2+1]=1-f/s,f<s&&g<n&&h.push(p,p+1,p+n+2,p,p+n+2,p+n+1)}const u=new be;return u.setAttribute("position",new ee(o,3)),u.setAttribute("normal",new ee(c,3)),u.setAttribute("uv",new ee(l,2)),u.setIndex(h),u}const xo={all:{name:"All",keep:()=>!0},new:{name:"Not flown",keep:(i,t)=>i.course?!t:!i.found},mine:{name:"Yours",keep:i=>i.mine},notes:{name:"Notes",keep:i=>!i.course}},ac=i=>i.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),hs="#0d1b33",oa="#fffaf0",la="#ffc42e",Dy=8,Iy=40,Uy='600 13px "Avenir Next","Futura","Century Gothic","Trebuchet MS",system-ui,sans-serif',cd=(i,t,e)=>{const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},_o=i=>i.post.name||(i.found||i.mine?i.post.message:"")||"A note, not found yet";class ky{constructor(t,e,n,s={}){this.root=t,this.renderer=e,this.do_=n,t.innerHTML=`<canvas id="atlas"></canvas><header><h2>Trails</h2><div id="sift" role="group" aria-label="Show"></div><button id="shut" aria-label="Close the map">✕</button></header>
      <div id="zoom"><button data-z="in" aria-label="Nearer">+</button><button data-z="out" aria-label="Further">−</button><button data-z="all" aria-label="The whole Earth"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg></button>${n.you()?'<button data-z="you" aria-label="Where you are"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l7 19-7-4-7 4z"/></svg></button>':""}</div><aside id="seen"></aside>`,t.hidden=!1,this.sky=t.querySelector("#atlas"),this.ctx=this.sky.getContext("2d"),this.list=t.querySelector("#seen"),this.ball=new Ly(e);const r=(l,h,u,f)=>{l.addEventListener(h,u,f),this.off.push(()=>l.removeEventListener(h,u,f))};r(window,"resize",()=>this.size()),r(document,"visibilitychange",()=>this.touch()),r(t.querySelector("#shut"),"click",()=>this.do_.back());for(const l of t.querySelectorAll("[data-z]"))l.onclick=()=>this.press(l.dataset.z);const a=this.sky;r(a,"pointerdown",l=>{try{a.setPointerCapture(l.pointerId)}catch{}this.held.size||(this.went=0),this.held.set(l.pointerId,[l.clientX,l.clientY]),this.trip=null,this.slide=[0,0]}),r(a,"pointermove",l=>this.move(l)),r(a,"pointerup",l=>this.lift(l,!0)),r(a,"pointercancel",l=>this.lift(l,!1)),r(a,"lostpointercapture",l=>this.lift(l,!1)),r(a,"wheel",l=>{l.preventDefault(),this.trip=null,this.orb.zoom(Math.exp(Math.max(-.5,Math.min(.5,l.deltaY*(l.deltaMode?30:1)*(l.ctrlKey?.01:.0016)))),l.clientX,l.clientY),this.touch()},{passive:!1}),this.reload(),this.size();const o=n.you()?.at??null,c=this.marks.find(l=>l.id===s.to);this.orb.set(s.from??{lon:o?.lon??-30,lat:(o?.lat??40)*.75,h:this.orb.whole}),c?(this.chosen=c.id,this.go(this.orb.fit(c.line?fd(c):[c.own],4e3))):s.from&&this.go({lon:s.from.lon,lat:s.from.lat*.75,h:this.orb.whole})}orb=new yy;ball;ctx;sky;list;marks=[];filter="all";chosen=null;pin=null;level=-99;trip=null;slide=[0,0];dirty=!0;still=0;listed="";closed=!1;held=new Map;went=0;tapped=null;off=[];ratio=2;touch(){this.dirty=!0,this.still=0}reload(){const t=new Map(this.marks.map(e=>[e.id,e]));this.marks=[...this.do_.all()].sort((e,n)=>Number(n.mine)-Number(e.mine)||(e.post.id<n.post.id?-1:1)).map((e,n)=>{const s=e.post.id,r=t.get(s);if(r)return r.t=e,r.lead=n,r;const a=Ei(e.post.at.lon,e.post.at.lat),o=e.post.flight;let c=null,l=a,h=0;if(o){const u=Math.min(o.n,700);c=new Float64Array(u*3);for(let p=0;p<u;p++){const g=Math.round(p*(o.n-1)/Math.max(1,u-1));c.set(Ei(o.lon[g],o.lat[g]),p*3)}const f=[0,0,0];for(let p=0;p<c.length;p++)f[p%3]+=c[p];l=Gs(f);for(let p=0;p<u;p++)h=Math.max(h,en(l,[c[p*3],c[p*3+1],c[p*3+2]]))}return{id:s,t:e,own:a,now:a,lead:n,line:c,mid:l,wide:h,long:o?TM(o):0,on:0,dot:0,name:0,n:1,px:c&&new Float64Array(c.length/3*2),at:{x:0,y:0,front:!1}}}),this.chosen&&!this.marks.some(e=>e.id===this.chosen)&&(this.chosen=null),this.level=-99,this.listed="",this.sift(),this.touch()}kept(t){return xo[this.filter].keep(t.t,this.do_.best(t.id))}sift(){const t=this.root.querySelector("#sift");t.innerHTML=Object.keys(xo).map(e=>{const n=this.marks.filter(s=>xo[e].keep(s.t,this.do_.best(s.id))).length;return`<button data-f="${e}" aria-pressed="${e===this.filter}">${xo[e].name} <i>${n}</i></button>`}).join("");for(const e of t.querySelectorAll("button"))e.onclick=()=>{this.filter=e.dataset.f,this.chosen=this.pin=null,this.level=-99,this.listed="",this.sift(),this.touch(),t.querySelector(`[data-f="${this.filter}"]`)?.focus({preventScroll:!0})}}size(){const t=innerWidth,e=innerHeight,n=t>=700,s=this.list.getBoundingClientRect(),r=this.root.querySelector("header").getBoundingClientRect().bottom;this.shut=[...this.root.querySelectorAll("#zoom button, header, #seen")].map(c=>{const l=c.getBoundingClientRect();return[l.left-4,l.top,l.right,l.bottom]}),this.ratio=this.renderer.getPixelRatio();const a=Math.min(devicePixelRatio,3);this.sky.width=Math.round(t*a),this.sky.height=Math.round(e*a);const o=this.orb.h/this.orb.whole;this.orb.size(t,e,n?{x:s.right,y:0,w:t-s.right,h:e}:{x:0,y:r,w:t,h:Math.max(120,s.top-r)}),this.orb.set({...this.orb.spot,h:Number.isFinite(o)&&o>.6?o*this.orb.whole:this.orb.h}),this.touch()}go(t,e=null){this.slide=[0,0],this.trip={v:by(this.orb.spot,t,this.orb.whole),t:0,then:e},this.touch()}press(t){const e=this.orb,n=this.trip?this.trip.v.at(1):e.spot;if(t==="in"||t==="out")this.go({...n,h:Math.max(1200,Math.min(e.whole,n.h*(t==="in"?.4:2.5)))});else if(t==="all")this.chosen=this.pin=null,this.listed="",this.go({lon:n.lon,lat:n.lat*.6,h:e.whole});else{const s=this.do_.you();s&&this.go({lon:s.at.lon,lat:s.at.lat,h:12e3})}}key(t){const e=this.orb,n=this.trip?this.trip.v.at(1):e.spot,s=Math.min(e.freeW,e.freeH)*.3*n.h/e.f/ye/(Math.PI/180),r=Math.max(.15,Math.cos(n.lat*Math.PI/180));if(t==="Escape"||t==="KeyO")this.do_.back();else if(t==="Equal"||t==="NumpadAdd")this.press("in");else if(t==="Minus"||t==="NumpadSubtract")this.press("out");else if(t==="Digit0"||t==="Home")this.press("all");else if(/^Arrow/.test(t))this.go({lon:n.lon+(t==="ArrowRight"?s:t==="ArrowLeft"?-s:0)/r,lat:Math.max(-85,Math.min(85,n.lat+(t==="ArrowUp"?s:t==="ArrowDown"?-s:0))),h:n.h});else return!1;return!0}move(t){const e=this.held.get(t.pointerId);if(!e)return;const n=[t.clientX,t.clientY],s=[n[0]-e[0],n[1]-e[1]];if(this.held.size===1){if(this.went+=Math.hypot(...s),this.went>6){this.orb.drag(e,n);const r=Math.max(.004,(t.timeStamp-(this.moved_??0))/1e3);this.slide=[this.slide[0]*.5+s[0]/r*.5,this.slide[1]*.5+s[1]/r*.5]}}else{const r=[...this.held].find(([c])=>c!==t.pointerId)[1],a=Math.hypot(e[0]-r[0],e[1]-r[1]),o=Math.hypot(n[0]-r[0],n[1]-r[1]);this.went=99,this.orb.drag([(e[0]+r[0])/2,(e[1]+r[1])/2],[(n[0]+r[0])/2,(n[1]+r[1])/2]),this.orb.zoom(Math.max(20,a)/Math.max(20,o),(n[0]+r[0])/2,(n[1]+r[1])/2),this.slide=[0,0]}this.moved_=t.timeStamp,this.held.set(t.pointerId,n),this.touch()}moved_=null;lift(t,e){if(!this.held.delete(t.pointerId)||((t.timeStamp-(this.moved_??0)>60||this.held.size)&&(this.slide=[0,0]),!e||this.held.size||this.went>6))return;const n=t.clientX,s=t.clientY,r=this.tapped;if(this.tapped={t:t.timeStamp,x:n,y:s},r&&t.timeStamp-r.t<320&&Math.hypot(n-r.x,s-r.y)<30){this.tapped=null,this.pin=null,this.listed="";const a=this.orb.under(n,s);a&&this.go({...xa(a),h:Math.max(1200,this.orb.h*.35)});return}this.tap(n,s)}tap(t,e){let n=null,s=26;this.pin=null;for(const r of this.marks)if(r.on>.5&&r.dot>.5&&r.at.front){const a=Math.hypot(r.at.x-t,r.at.y-e);a<s&&(s=a,n=r)}if(!n){s=16;for(const r of this.marks)if(r.px&&r.on>.5&&this.big(r)>.5){const a=Sy(t,e,r.px);a<s&&(s=a,n=r)}}if(n){const r=this.marks.filter(a=>this.marks[a.lead]===n&&this.kept(a));r.length>1&&this.apart_(r)?(this.chosen=null,this.listed="",this.go(this.orb.fit(r.map(a=>a.own)))):this.pick(n.id);return}this.chosen=null,this.pin=this.orb.under(t,e),this.level=-99,this.listed="",this.still=9,this.dirty=!0}apart_(t){return Math.max(...t.map(e=>en(t[0].own,e.own)))*ye>60}pick(t,e=!0){const n=this.marks.find(s=>s.id===t);n&&(this.chosen=t,this.pin=null,this.level=-99,this.listed="",e&&this.go(this.orb.fit(n.line?fd(n):[n.own],4e3)),this.still=9,this.touch(),this.still=9)}write(){const t=this.orb,e=innerWidth>=700,n=this.marks.filter(m=>this.kept(m)),s=this.do_.you(),r=n.filter(m=>{const d=t.see(m.own);return d.front&&Math.abs(d.x-t.cx)<t.freeW/2&&Math.abs(d.y-t.cy)<t.freeH/2}),a=m=>m.id===this.chosen?-1:en(m.own,t.up);r.sort((m,d)=>a(m)-a(d));const o=this.marks.find(m=>m.id===this.chosen);o&&!r.includes(o)&&r.unshift(o);const c=r.slice(0,40),l=`${this.filter}|${this.chosen}|${this.pin?this.pin.join():""}|${c.map(m=>m.id).join()}|${r.length}|${e}|${r.length?"":n.length}`;if(l===this.listed)return;this.listed=l;const h=m=>{const{post:d,course:y}=m.t,x=this.do_.best(m.id),_=m.id===this.chosen,w=Ss(d.plane).name,S=y&&x?y.medal(x):null,T=y?`${Po(m.long)} · ${this.do_.clock(y.par)} · ${d.kind}`:`A note, ${Qe(d.at.alt,10)} up`,A=d.limits?[d.limits.rings.length?`${d.limits.rings.length} rings`:"",d.limits.ceiling!==null?"a ceiling":"",d.limits.deck!==null?"a hard deck":""].filter(Boolean).join(", "):"";return`<li${_?' class="open"':""}><button class="row_" data-pick="${m.id}" aria-expanded="${_}"><i style="background:${y?ol(pn[d.dye]?d.dye:0):`radial-gradient(circle at 50%,${hs} 1.7px,#0000 2.2px) 0 0/7px 26px repeat-x,${la}`}"></i><span><b>${ac(_o(m.t))}</b><small>${ac(d.by||"someone")} · ${T}${x?` · <em class="${S}">your best ${this.do_.clock(x.seconds)}${S&&S!=="done"?`, ${S}`:""}</em>`:""}</small></span></button>${_?`<p>${[y?`Flown in the ${w}${d.real?", for real":""}`:"",A,s?`${Po(en(m.own,Ei(s.at.lon,s.at.lat))*ye)} from you`:""].filter(Boolean).join(" · ")}</p><div class="acts"><button class="main" data-fly="${m.id}">${y?"Fly it":"Go there"}</button>${y?`<button data-watch="${m.id}">Watch</button>`:""}<button data-share="${m.id}">Share</button>${m.t.mine?`<button data-drop="${m.id}">Delete</button>`:""}</div>`:""}</li>`},u=m=>{const d=m.filter(x=>!x.t.course).length,y=m.length-d;return[y?`${y} ribbon${y===1?"":"s"}`:"",d?`${d} note${d===1?"":"s"}`:""].filter(Boolean).join(" and ")},f=r.length?null:n.reduce((m,d)=>!m||en(d.own,t.up)<en(m.own,t.up)?d:m,null),p=this.pin?xa(this.pin):null;this.list.innerHTML=`${p?`<div class="spot"><p><b>${Math.abs(p.lat).toFixed(2)}° ${p.lat<0?"S":"N"}, ${Math.abs(p.lon).toFixed(2)}° ${p.lon<0?"W":"E"}</b></p><button class="main" id="there">Fly from here</button></div>`:""}<h3>${r.length?`${u(r)} in view`:n.length?"Nothing in view":"Nothing to show"}</h3>${f?`<p>The nearest is <button class="to" data-pick="${f.id}">${ac(_o(f.t))}</button>, ${Po(en(f.own,t.up)*ye)} away.</p>`:""}${n.length?"":`<p>${this.filter==="mine"?"You have kept none yet. Fly something, then press CON.":this.filter==="notes"?"No notes yet. Press YELL in the air to leave one.":"You have flown everything there is."}</p>`}<ul>${c.map(h).join("")}</ul>${r.length>40?`<p>And ${r.length-40} more. Go nearer to see them.</p>`:""}<p class="fine">The game’s own, yours, and those sent to you by link. Nobody else’s show up here yet.</p>`,(this.chosen||p)&&(this.list.scrollTop=0);const g=(m,d)=>this.list.querySelectorAll(`[data-${m}]`).forEach(y=>{y.onclick=()=>d(y.dataset[m],y)});g("pick",m=>{m===this.chosen?(this.chosen=null,this.level=-99,this.listed="",this.write(),this.touch()):this.pick(m),this.write(),this.list.querySelector(`[data-pick="${m}"]`)?.focus({preventScroll:!0})}),g("fly",m=>this.dive(m,()=>this.do_.fly(m))),g("watch",m=>this.dive(m,()=>this.do_.watch(m))),g("share",m=>this.do_.share(m)),g("drop",(m,d)=>{d.dataset.sure?(this.do_.drop(m),this.reload(),this.write()):(d.dataset.sure="1",d.textContent="Delete for good")});const v=this.list.querySelector("#there");v&&p&&(v.onclick=()=>this.go({...p,h:Math.min(this.orb.h,9e3)},()=>this.do_.from(p)))}dive(t,e){const n=this.marks.find(r=>r.id===t);if(!n)return;const s=xa(n.own);this.go({...s,h:Math.min(this.orb.h,5e3)},e)}big(t){return t.line?cd(12,40,t.wide*ye*2/this.orb.scale):0}frame(t,e=!1){if(this.closed)return;const n=this.orb;if(this.trip){const c=this.trip;if(c.t+=t/c.v.secs,n.set(c.v.at(Math.min(1,c.t))),this.dirty=!0,this.still=0,c.t>=1&&(this.trip=null,this.still=9,c.then?.(),this.closed))return}else if(!this.held.size&&Math.hypot(...this.slide)>6){n.drag([0,0],[this.slide[0]*t,this.slide[1]*t]);const c=Math.exp(-t*4.5);this.slide=[this.slide[0]*c,this.slide[1]*c],this.touch()}if(this.still+=t,this.still>.18&&!this.held.size&&this.write(),!this.dirty&&!this.ball.busy)return;this.dirty=!1;const s=Math.round(Math.log2(n.h)*2);if(s!==this.level){this.level=s;const c=this.marks.map((h,u)=>u).filter(h=>this.kept(this.marks[h])&&this.marks[h].id!==this.chosen),l=wy(c.map(h=>this.marks[h].own),Math.min(.5,Iy*2**(s/2)/n.f/ye));this.marks.forEach((h,u)=>{h.lead=u,h.n=1}),l.forEach((h,u)=>{this.marks[c[u]].lead=c[h],u!==h&&this.marks[c[h]].n++})}const r=1-Math.exp(-t*9),a=(c,l)=>{const h=c+(l-c)*r;return Math.abs(l-h)<.004?l:(this.dirty=!0,h)};if(this.marks.forEach((c,l)=>{const h=this.marks[c.lead],u=en(c.now,h.own)*ye/n.scale;c.on=a(c.on,this.kept(c)?1:0),u>.3?(c.now=Gs([c.now[0]+(h.own[0]-c.now[0])*r,c.now[1]+(h.own[1]-c.now[1])*r,c.now[2]+(h.own[2]-c.now[2])*r]),this.dirty=!0):c.now=h.own,c.dot=a(c.dot,c.lead===l||u>3?1:0),c.at=n.see(c.now)}),this.ball.update(n,this.ratio,t),e)return;const o=this.renderer.autoClear;this.renderer.autoClear=!0,this.renderer.render(this.ball.scene,this.ball.camera),this.renderer.autoClear=o,this.draw(a)}draw(t){const e=this.ctx,n=this.orb,s=this.sky.width/n.w;e.setTransform(s,0,0,s,0,0),e.clearRect(0,0,n.w,n.tall),e.lineJoin=e.lineCap="round";for(const l of[...this.marks].sort((h,u)=>+(h.id===this.chosen)-+(u.id===this.chosen)))this.line(e,l);const r=this.do_.you();if(r){const l=n.see(Ei(r.at.lon,r.at.lat));l.front&&(e.save(),e.translate(l.x,l.y),e.rotate(r.deg*Math.PI/180),e.beginPath(),e.moveTo(0,-11),e.lineTo(7,8),e.lineTo(0,4),e.lineTo(-7,8),e.closePath(),e.fillStyle=la,e.strokeStyle=hs,e.lineWidth=2,e.stroke(),e.fill(),e.restore())}if(this.pin){const l=n.see(this.pin);e.strokeStyle=hs,e.lineWidth=6,e.beginPath(),e.arc(l.x,l.y,9,0,7),e.stroke(),e.strokeStyle=la,e.lineWidth=3,e.stroke()}const a=this.marks.filter((l,h)=>l.at.front&&l.lead===h&&l.on>.5).map(l=>[l.at.x-11,l.at.y-9,l.at.x+11,l.at.y+9]).concat(this.shut),o=l=>!a.some(h=>h[0]<l[2]&&l[0]<h[2]&&h[1]<l[3]&&l[1]<h[3]);e.font=Uy,e.textBaseline="middle";const c=this.marks.map((l,h)=>({m:l,i:h})).sort((l,h)=>+(h.m.id===this.chosen)-+(l.m.id===this.chosen)||h.m.n-l.m.n);for(const{m:l,i:h}of c){if(l.on<.01||!l.at.front){l.name&&(l.name=0);continue}const{x:u,y:f}=l.at,p=l.n>1?14:Dy,g=_o(l.t),v=l.n>1?`${hd(g)} and ${l.n-1} more`:hd(g);let m=null;if(l.lead===h&&this.kept(l)){const y=e.measureText(v).width,x=[p+6,0],_=[-p-6-y,0],w=[-y/2,-p-13],S=[-y/2,p+13];let T=[x,_,S,w];if(this.big(l)>.3){const A=n.see(l.mid);T=A.x>u?[_,A.y>f?w:S]:[x,A.y>f?w:S]}for(const[A,b]of T){const M=u+A,C=f+b,P=[M-3,C-9,M+y+3,C+9];if(M>6&&M+y<n.w-6&&o(P)){m=[A,b],a.push(P);break}}}l.name=t(l.name,m===null?0:1),m!==null&&this.sat.set(l.id,[...m,v]);const d=this.sat.get(l.id);l.name>.01&&d&&(e.globalAlpha=l.name*l.on,e.lineWidth=4,e.strokeStyle="rgba(13,27,51,.85)",e.strokeText(d[2],u+d[0],f+d[1]),e.fillStyle=oa,e.fillText(d[2],u+d[0],f+d[1])),e.globalAlpha=l.on*l.dot,this.spot(e,l,u,f,p),e.globalAlpha=1}}shut=[];sat=new Map;spot(t,e,n,s,r){const a=e.id===this.chosen;if(t.beginPath(),t.arc(n,s,r+2,0,7),t.fillStyle=hs,t.fill(),e.n>1){t.beginPath(),t.arc(n,s,r,0,7),t.fillStyle=oa,t.fill(),t.fillStyle=hs,t.textAlign="center",t.fillText(String(e.n),n,s+.5),t.textAlign="left";return}if(e.t.course){const o=pn[e.t.post.dye]??pn[0];t.save(),t.beginPath(),t.arc(n,s,r,0,7),t.clip(),o.bands.forEach((c,l)=>{t.fillStyle=ud(o.does===4?l%2?1118481:16777215:c),t.fillRect(n-r+l*2*r/7,s-r,2*r/7+.5,2*r)}),t.restore()}else{t.beginPath(),t.arc(n,s,r,0,7),t.fillStyle=la,t.fill(),t.fillStyle=hs;for(const o of[-3.5,0,3.5])t.beginPath(),t.arc(n+o,s,1.2,0,7),t.fill()}t.beginPath(),t.arc(n,s,r,0,7),t.lineWidth=a?3:1.6,t.strokeStyle=a?la:oa,t.stroke()}line(t,e){const n=this.orb,s=this.big(e)*e.on,r=e.line,a=e.px;if(!r||!a||s<.01)return;const o=n.see(e.mid),c=e.wide*ye/n.scale+30;if(!o.front||o.x+c<0||o.x-c>n.w||o.y+c<0||o.y-c>n.tall){a.fill(1e6);return}const l=e.t.post.flight,h=[],u=r.length/3,f=[];for(let A=0;A<r.length;A+=3){const b=n.see([r[A],r[A+1],r[A+2]]);a[A/3*2]=b.x,a[A/3*2+1]=b.y;const M=f.length;(!M||A===r.length-3||Math.hypot(b.x-f[M-2],b.y-f[M-1])>2.5)&&(f.push(b.x,b.y),h.push(l.ink?bM(l,Math.round(A/3*(l.n-1)/Math.max(1,u-1)),e.t.post.dye):e.t.post.dye))}if(f.length<4)return;const p=f.length/2,g=e.id===this.chosen,v=3+4*cd(40,260,c*2)+(g?1.5:0),m=[];for(let A=0;A<p;A++){const b=Math.max(0,A-1),M=Math.min(p-1,A+1),C=f[M*2]-f[b*2],P=f[M*2+1]-f[b*2+1],I=Math.hypot(C,P)||1;m.push(-P/I,C/I)}const d=[];for(let A=0;A+1<p;A++){const b=h[A],M=d.at(-1);M&&M[2]===b?M[1]=A+1:d.push([A,A+1,b])}const y=(A,[b,M])=>{t.beginPath();for(let C=b;C<=M;C++){const P=f[C*2]+m[C*2]*A,I=f[C*2+1]+m[C*2+1]*A;C>b?t.lineTo(P,I):t.moveTo(P,I)}t.stroke()};t.globalAlpha=s,t.lineCap="butt";for(const A of d)if(A[2]!==gs){t.strokeStyle=g?oa:hs,t.lineWidth=v+(g?4:3),y(0,A);const b=pn[A[2]]??pn[0];b.does===4?(t.strokeStyle="#fff",t.lineWidth=v,y(0,A),t.strokeStyle="#111",t.setLineDash([v,v]),y(0,A),t.setLineDash([])):b.bands.forEach((M,C)=>{t.strokeStyle=ud(M),t.lineWidth=v/7+.5,y((C-3)*v/7,A)})}const x=f[p*2-2],_=f[p*2-1],w=m[p*2-1],S=-m[p*2-2],T=v+3;t.beginPath(),t.moveTo(x+w*T*1.5,_+S*T*1.5),t.lineTo(x-S*T,_+w*T),t.lineTo(x+S*T,_-w*T),t.closePath(),t.lineWidth=2,t.strokeStyle=hs,t.stroke(),t.fillStyle=oa,t.fill(),t.globalAlpha=1,t.lineCap="round"}get state(){return{...this.orb.spot,whole:this.orb.whole,pieces:this.ball.count,busy:this.ball.busy||this.dirty||!!this.trip,chosen:this.chosen,dots:this.marks.filter((t,e)=>t.lead===e&&t.on>.5).map(t=>({id:t.id,name:_o(t.t),n:t.n,...t.at,named:t.name,big:this.big(t)}))}}dispose(){this.closed=!0;for(const t of this.off)t();this.ball.dispose(),this.sky.width=this.sky.height=0,this.root.innerHTML="",this.root.hidden=!0}}const hd=i=>{const t=[...i];return t.length>26?`${t.slice(0,25).join("")}…`:i},ud=i=>`#${i.toString(16).padStart(6,"0")}`,fd=i=>{const t=[];for(let e=0;e<i.line.length;e+=15)t.push([i.line[e],i.line[e+1],i.line[e+2]]);return t},mi=Math.PI/180,fn="#fffaf0",Jn="#ffc42e",dd="#fffaf08c";function Ny(i,t){const e=i.aero,n=Math.sqrt(2*e.mass*9.81/(1.225*e.area*(e.cl0+e.cla*e.stall*.93))),s=Math.max(Ho(i,300),Ho(i,i.high))*1.08;return t?{stall:n,normal:Math.min(i.start*1.25,s*.86),end:s}:{stall:i.arcade.stall,normal:i.arcade.full,end:i.arcade.boost*1.08}}const Fy=i=>{const t=10**Math.floor(Math.log10(i/5)),e=i/5/t;return(e>5?10:e>2?5:e>1?2:1)*t},pd=i=>Math.atan(i/12)*2/Math.PI;class Oy{constructor(t){this.canvas=t,this.g=t.getContext("2d")}now={speed:0,bank:0,pitch:0,alt:0,turn:0,ball:0,course:0,climb:0,mach:0};g;was=null;r=0;px=0;speeds={stall:0,normal:1,end:1};suit(t,e){this.speeds=Ny(t,e),this.was=null}read(t,e){const n=this.now,s=Ie(t.q),r=Xn(t.q),a=ns(t.q),o=tr(t.q);n.speed=Oa(t),n.alt=t.at.alt,n.course=o,n.climb=t.v[1],n.mach=t.real?.mach??n.speed/340,n.pitch=Math.asin(Math.max(-1,Math.min(1,s[1])))/mi,n.bank=Math.atan2(-r[1],a[1])/mi;const c=this.was===null||e<=0?n.turn:Math.max(-60,Math.min(60,((o-this.was+540)%360-180)/e)),l=1-Math.exp(-e*6);return this.was=o,n.turn+=(c-n.turn)*l,n.ball+=(Math.max(-1,Math.min(1,(t.real?.slip??0)/.2))-n.ball)*l,n}draw(){const t=this.now,e=this.canvas,n=e.clientWidth,s=Math.min(3,devicePixelRatio||1);if(!n)return;this.px!==n*s&&(this.px=n*s,e.width=Math.round(n*s),e.height=Math.round(e.clientHeight*s));const r=this.g,a=n/3,o=this.r=a/2-2;r.setTransform(s,0,0,s,0,0),r.clearRect(0,0,n,e.clientHeight),r.textAlign="center",r.textBaseline="middle";const c=(l,h)=>{r.save(),r.translate(a*(l%3+.5),a*(Math.floor(l/3)+.5)),r.beginPath(),r.arc(0,0,o,0,7),r.fillStyle="#0d1b33cc",r.fill(),h(),r.beginPath(),r.arc(0,0,o,0,7),r.lineWidth=1.4,r.strokeStyle="#fffaf07a",r.stroke(),r.restore()};c(0,()=>this.speed(t)),c(1,()=>this.horizon(t)),c(2,()=>this.height(t)),c(3,()=>this.turning(t)),c(4,()=>this.heading(t)),c(5,()=>this.climb(t))}line(t,e,n,s,r,a){const o=this.g;o.beginPath(),o.moveTo(t,e),o.lineTo(n,s),o.lineWidth=r,o.lineCap="round",o.strokeStyle=a,o.stroke()}ray(t,e,n,s,r){const a=Math.sin(t*mi)*this.r,o=-Math.cos(t*mi)*this.r;this.line(a*e,o*e,a*n,o*n,s,r)}figure(t,e,n,s=""){const r=this.g,a=Math.max(9.5,this.r*.4);r.font=`700 ${a}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`;const o=r.measureText(t).width+3;r.fillStyle="#0d1b33d9",r.fillRect(e-o/2,n-a*.52,o,a),r.fillStyle=fn,r.fillText(t,e,n),s&&(r.fillStyle=dd,r.font=`600 ${Math.max(6.5,a*.62)}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`,r.fillText(s,e,n+a*.86))}hub(){const t=this.g;t.beginPath(),t.arc(0,0,2,0,7),t.fillStyle=fn,t.fill()}speed(t){const{stall:e,normal:n,end:s}=this.speeds,r=this.g,a=l=>-140+280*Math.min(1,l/s),o=(l,h,u)=>{r.beginPath(),r.arc(0,0,this.r*.9,(a(l)-90)*mi,(a(h)-90)*mi),r.lineWidth=this.r*.11,r.lineCap="butt",r.strokeStyle=u,r.stroke()};o(0,e,"#e5352b"),o(e,n,"#34c759"),o(n,s,Jn);const c=Fy(s*fa);for(let l=0;l<=s*fa;l+=c)this.ray(a(l/fa),.68,.82,1.2,fn);this.ray(a(t.speed),-.12,.76,1.8,fn),this.hub(),this.figure(String(Math.round(t.speed*fa)),0,this.r*.42,t.mach<.75?"kt":`M ${t.mach.toFixed(2)}`)}horizon(t){const e=this.g,n=this.r,s=n/26;e.save(),e.beginPath(),e.arc(0,0,n,0,7),e.clip(),e.rotate(-t.bank*mi);const r=Math.max(-n*.86,Math.min(n*.86,t.pitch*s));e.fillStyle="#3f8fdc",e.fillRect(-n*2,-n*3,n*4,n*3+r),e.fillStyle="#8a5a34",e.fillRect(-n*2,r,n*4,n*3),this.line(-n*2,r,n*2,r,1.4,fn);for(let a=Math.round(t.pitch/10)-2,o=0;o<5;o++,a++)if(a){const c=a%2?.18:.34,l=(t.pitch-a*10)*s;Math.abs(l)<n*.75&&Math.abs(a)<10&&this.line(-n*c,l,n*c,l,1,"#fffaf0c0")}this.ray(0,.8,1,1.8,fn),e.restore();for(const a of[-60,-30,0,30,60])this.ray(a,.9,1,1.2,a?fn:Jn);this.line(-n*.62,0,-n*.24,0,2.4,Jn),this.line(n*.24,0,n*.62,0,2.4,Jn),e.beginPath(),e.arc(0,0,1.8,0,7),e.fillStyle=Jn,e.fill()}height(t){for(let e=0;e<10;e++)e!==5&&this.ray(e*36,.8,.95,e?1:1.8,fn);this.ray(t.alt*wr/1e4*360,-.1,.46,3,Jn),this.ray(t.alt*wr/1e3*360,-.14,.78,1.7,fn),this.hub(),this.figure((Math.round(t.alt*wr/10)*10).toLocaleString("en"),0,this.r*.44,"ft")}turning(t){const e=this.g,n=this.r,s=Math.max(-50,Math.min(50,t.turn/3*20));for(const o of[-1,1])this.ray(90*o,.82,.97,1.4,dd),this.ray(90*o+20*o,.82,.97,1.8,fn);e.save(),e.translate(0,-n*.1),e.rotate(s*mi),this.line(-n*.66,0,n*.66,0,2.2,Jn),this.line(0,0,0,-n*.24,2,Jn),e.beginPath(),e.arc(0,0,n*.12,0,7),e.fillStyle=Jn,e.fill(),e.restore();const r=n*.52;e.beginPath(),e.lineCap="round",e.moveTo(-n*.42,r-n*.05),e.quadraticCurveTo(0,r+n*.1,n*.42,r-n*.05),e.lineWidth=n*.27,e.strokeStyle="#fffaf045",e.stroke();for(const o of[-1,1])this.line(o*n*.14,r-n*.12,o*n*.14,r+n*.16,1,fn);const a=t.ball*.42;e.beginPath(),e.arc(a*n,r+n*(.03-.4*a*a),n*.105,0,7),e.fillStyle=fn,e.fill()}heading(t){const e=this.g,n=this.r;e.save(),e.rotate(-t.course*mi),e.font=`700 ${Math.max(8,n*.32)}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`;for(let s=0;s<360;s+=30)s%90?this.ray(s,.78,.94,1,fn):(e.save(),e.rotate(s*mi),e.fillStyle=s?fn:Jn,e.fillText("NESW"[s/90],0,-n*.72),e.restore());e.restore(),e.beginPath(),e.moveTo(0,-n*.5),e.lineTo(-n*.12,-n*.3),e.lineTo(n*.12,-n*.3),e.closePath(),e.fillStyle=Jn,e.fill(),this.figure(String(Math.round(t.course)%360).padStart(3,"0"),0,n*.06)}climb(t){for(const n of[-100,-30,-10,0,10,30,100])this.ray(-90+pd(n)*165,.78,.95,n?1.1:2,n?fn:Jn);this.ray(-90+pd(t.climb)*165,-.12,.74,1.8,fn),this.hub();const e=Math.round(t.climb*wr*60/100)/10;this.figure(`${e>0?"+":e<0?"−":""}${Math.abs(e)<10?Math.abs(e).toFixed(1):Math.round(Math.abs(e))}`,this.r*.4,-this.r*.08,"×1000")}}class zy{constructor(t,e,n,s,r={win:window,doc:document}){this.pad=t,this.knob=e,this.button=n,this.onOdd=s,this.win=r.win,this.doc=r.doc,this.radius=t.clientWidth/2||60,t.addEventListener("pointerdown",this.onDown),t.addEventListener("pointermove",this.onMove),t.addEventListener("pointerup",this.onUp),t.addEventListener("pointercancel",this.onUp),t.addEventListener("lostpointercapture",this.onLost),this.win.addEventListener("pointerup",this.onUpAnywhere,!0),this.win.addEventListener("pointercancel",this.onUpAnywhere,!0);for(const a of["touchstart","touchend","touchcancel"])this.doc.addEventListener(a,this.onTouches,{capture:!0,passive:!0});this.doc.addEventListener("visibilitychange",this.onHidden),this.win.addEventListener("blur",this.onBlur),this.win.addEventListener("pagehide",this.onBlur),n.addEventListener("pointerdown",this.onStompDown),n.addEventListener("pointerup",this.onStompUp),n.addEventListener("pointercancel",this.onStompUp)}x=0;y=0;stomp=!1;pointer=null;finger=!1;radius;onDown=t=>{this.pointer!==null&&this.pointer!==t.pointerId&&this.release("a new touch took the stick"),this.pointer=t.pointerId,this.finger=t.pointerType==="touch";try{this.pad.setPointerCapture(t.pointerId)}catch{}this.move(t)};onMove=t=>{t.pointerId===this.pointer&&this.move(t)};onUp=t=>{t.pointerId===this.pointer&&this.release(t.type==="pointerup"?null:t.type)};onUpAnywhere=t=>{t.pointerId===this.pointer&&t.target!==this.pad&&this.release(`${t.type} off the pad`)};onLost=t=>{t.pointerId===this.pointer&&this.release("lostpointercapture")};onTouches=t=>{if(!(this.pointer===null||!this.finger)){for(let e=0;e<t.touches.length;e++){const n=t.touches[e].target;if(n===this.pad||this.pad.contains(n))return}this.release(`no touch on the pad at ${t.type}`)}};onHidden=()=>{this.doc.visibilityState==="hidden"&&this.letGo("page hidden")};onBlur=()=>this.letGo("window blurred");onStompDown=t=>{t.preventDefault(),this.stomp=!0};onStompUp=()=>{this.stomp=!1};win;doc;release(t){if(this.pointer===null)return;const e=this.pointer;this.pointer=null,this.x=this.y=0,this.knob.style.transform="";try{this.pad.hasPointerCapture(e)&&this.pad.releasePointerCapture(e)}catch{}t&&this.onOdd?.(t)}letGo(t){this.stomp=!1,this.release(t)}move(t){const e=this.pad.getBoundingClientRect();let n=(t.clientX-(e.left+e.width/2))/this.radius,s=(t.clientY-(e.top+e.height/2))/this.radius;const r=Math.hypot(n,s);r>1&&(n/=r,s/=r),this.x=n,this.y=-s,this.knob.style.transform=`translate(${n*this.radius*.6}px, ${s*this.radius*.6}px)`}sample(){return{x:this.x,y:this.y,target:null,confidence:this.pointer===null?0:1,stomp:this.stomp}}dispose(){this.pad.removeEventListener("pointerdown",this.onDown),this.pad.removeEventListener("pointermove",this.onMove),this.pad.removeEventListener("pointerup",this.onUp),this.pad.removeEventListener("pointercancel",this.onUp),this.pad.removeEventListener("lostpointercapture",this.onLost),this.win.removeEventListener("pointerup",this.onUpAnywhere,!0),this.win.removeEventListener("pointercancel",this.onUpAnywhere,!0);for(const t of["touchstart","touchend","touchcancel"])this.doc.removeEventListener(t,this.onTouches,{capture:!0});this.doc.removeEventListener("visibilitychange",this.onHidden),this.win.removeEventListener("blur",this.onBlur),this.win.removeEventListener("pagehide",this.onBlur),this.button.removeEventListener("pointerdown",this.onStompDown),this.button.removeEventListener("pointerup",this.onStompUp),this.button.removeEventListener("pointercancel",this.onStompUp)}}function By(i,t,e){const n=(c,l)=>Math.sign(c)*Math.min(1,Math.abs(c))**l,s=Math.max(Math.abs(i),Math.abs(t)),r=Math.abs(i)>.5?Math.max(0,Math.min(1,(Math.abs(t/i)-.3)/.35)):1,a=Math.min(1,(Math.abs(i)-.5)/.3),o=1-Math.max(0,a)*(1-r);return[n(i*1.12,1.5),n(s?t*Math.hypot(i,t)/s:0,e?1.2:1.5)*o]}class Mo{x=0;v=0;hold(t){return this.v=0,this.x=t}free(t,e=0){const n=this.x-e,s=this.v+oc*n,r=Math.exp(-oc*t);return this.v=(this.v-oc*t*s)*r,this.x=e+(n+s*t)*r,Math.abs(this.x-e)<.003&&Math.abs(this.v)<.1&&(this.x=e,this.v=0),this.x}pad(t,e){return t*this.x<0||Math.abs(t)>=Math.abs(this.x)?this.hold(t):this.free(e,t)}}const oc=16;class Hy{keys=new Set;held=new Set;stick;throttle=.6;real=!1;lever=.5;feet=0;foot=0;pull=!0;fire=!1;onKey=()=>{};onPad=()=>{};head=[0,0];pressed=[!1,!1];rolls=new Mo;pulls=new Mo;knob=[new Mo,new Mo];drawn="";constructor(t){const e=c=>t.querySelector(c);this.stick=new zy(e("#stick"),document.createElement("i"),document.createElement("button"));const n=e("#stick"),s=e("#knob"),r=(n.clientWidth/2||60)*.6;this.draw=()=>{const c=this.stick.sample(),[l,h]=c.confidence?[c.x,c.y]:[this.knob[0].x,this.knob[1].x],u=l||h?`translate(${(l*r).toFixed(1)}px, ${(-h*r).toFixed(1)}px)`:"";u!==this.drawn&&(s.style.transform=this.drawn=u)},this.slides(e("#rudder"),e("#lever"));const a=c=>/^(INPUT|TEXTAREA|SELECT)$/.test(c.target?.tagName??"");window.addEventListener("keydown",c=>{a(c)||c.metaKey||c.ctrlKey||c.altKey||(/^(Arrow|Space)/.test(c.code)&&c.preventDefault(),c.repeat||this.onKey(c.code),this.keys.add(c.code))}),window.addEventListener("keyup",c=>this.keys.delete(c.code));const o=()=>{this.keys.clear(),this.held.clear(),this.foot=0};window.addEventListener("blur",o),document.addEventListener("visibilitychange",()=>{document.hidden&&o()});for(const c of t.querySelectorAll("[data-hold]")){const l=c.dataset.hold;c.addEventListener("pointerdown",h=>{h.preventDefault(),this.held.add(l),c.classList.add("on");try{c.setPointerCapture(h.pointerId)}catch{}});for(const h of["pointerup","pointercancel","lostpointercapture"])c.addEventListener(h,()=>{this.held.delete(l),c.classList.remove("on")});c.addEventListener("contextmenu",h=>h.preventDefault())}}slides(t,e){const n=(s,r,a)=>{let o=null;s.addEventListener("pointerdown",l=>{l.preventDefault(),o=l.pointerId,s.classList.add("on");try{s.setPointerCapture(o)}catch{}r(l,s.getBoundingClientRect())}),s.addEventListener("pointermove",l=>{l.pointerId===o&&r(l,s.getBoundingClientRect())});const c=()=>{o!==null&&(o=null,s.classList.remove("on"),a())};for(const l of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(l,h=>{h.pointerId===o&&c()});for(const l of["touchend","touchcancel"])window.addEventListener(l,h=>{[...h.touches].some(u=>s.contains(u.target))||c()});window.addEventListener("blur",c),s.addEventListener("contextmenu",l=>l.preventDefault())};n(t,(s,r)=>{const a=Math.max(-1,Math.min(1,((s.clientX-r.left)/r.width-.5)*2.5));this.foot=Math.sign(a)*Math.abs(a)**1.3},()=>{this.foot=0}),n(e,(s,r)=>{this.lever=Math.max(0,Math.min(1,1-(s.clientY-r.top-16)/(r.height-32)))},()=>{}),this.show=()=>{t.style.setProperty("--v",this.feet.toFixed(3)),e.style.setProperty("--v",this.lever.toFixed(3))}}show=()=>{};draw=()=>{};read(t){const e=(...d)=>d.some(y=>this.keys.has(y)),n=this.stick.sample(),s={...nM};let r=(e("ArrowRight","KeyD")?1:0)-(e("ArrowLeft","KeyA")?1:0),a=(e("ArrowUp","KeyW")?1:0)-(e("ArrowDown","KeyS")?1:0),o=(e("KeyE")?1:0)-(e("KeyQ")?1:0),c=(e("KeyC","Period")?1:0)-(e("KeyZ","Comma")?1:0),l=e("ShiftLeft","ShiftRight")||this.held.has("boost"),h=e("KeyX")||this.held.has("brake"),u=e("Space","KeyF")||this.held.has("fire");e("Equal","NumpadAdd")&&(this.throttle=Math.min(1,this.throttle+t*.5)),e("Minus","NumpadSubtract")&&(this.throttle=Math.max(0,this.throttle-t*.5));const f=1-Math.exp(-t*7),p=!!n.confidence;let g=p||!!a;if(p){this.knob[0].hold(n.x),this.knob[1].hold(n.y);const[d,y]=By(n.x,n.y,this.real);this.rolls.hold(d),this.pulls.hold(y)}else this.knob[0].free(t),this.knob[1].free(t);let v=!1;const m=[...navigator.getGamepads?.()??[]].find(d=>d?.connected);if(m){const d=(_=0)=>Math.abs(_)<.12?0:_,y=d(m.axes[0]),x=d(m.axes[1]);(y||x)&&!p&&(this.rolls.pad(y*.92,t),this.pulls.pad(-x,t),g=!!x,v=!0),c||=d(m.axes[2]),this.real&&(this.lever=Math.max(0,Math.min(1,this.lever+((m.buttons[7]?.value??0)-(m.buttons[6]?.value??0))*t*.7))),o||=(m.buttons[5]?.pressed?1:0)-(m.buttons[4]?.pressed?1:0),l||=(m.buttons[7]?.value??0)>.3,h||=(m.buttons[6]?.value??0)>.3,u||=!!m.buttons[0]?.pressed}if(m){const d=y=>!!m.buttons[y]?.pressed;this.head=[(d(15)?1:0)-(d(14)?1:0),(d(12)?1:0)-(d(13)?1:0)],[[10,"cam"],[11,"ahead"]].forEach(([y,x],_)=>{d(y)&&!this.pressed[_]&&this.onPad(x),this.pressed[_]=d(y)})}if(!p&&!v)for(const[d,y]of[[this.rolls,r*.9],[this.pulls,a]])y?d.hold(d.x+(y-d.x)*f):d.free(t);if(r=this.rolls.x,a=g||!this.real?this.pulls.x:0,s.roll=o||Math.max(-1,Math.min(1,r)),s.pitch=this.pull?-a:a,s.yaw=c,s.throttle=this.throttle,s.boost=l,s.brake=h,this.fire=u,this.real){this.lever=Math.max(0,Math.min(1,this.lever+((e("ShiftLeft","ShiftRight","Equal","NumpadAdd")?1:0)-(e("KeyX","Minus","NumpadSubtract")?1:0))*t*.5));const d=this.foot||c;this.feet+=(d-this.feet)*(1-Math.exp(-t*(this.foot?25:6))),s.yaw=this.feet,s.throttle=this.lever,s.boost=!1,s.brake=e("KeyB")||this.held.has("brake")||!!m?.buttons[1]?.pressed}return s}}const Y0="Place search: Nominatim, © OpenStreetMap contributors",Gy=84.5,Vy=/^\s*(-?\d{1,2}(?:\.\d+)?)\s*°?\s*([NS])?\s*[,\s]\s*(-?\d{1,3}(?:\.\d+)?)\s*°?\s*([EW])?\s*$/i;function Wy(i){const t=Vy.exec(i);if(!t)return null;const e=Number(t[1])*(/s/i.test(t[2]??"")?-1:1),n=Number(t[3])*(/w/i.test(t[4]??"")?-1:1);return Math.abs(e)<=90&&Math.abs(n)<=180?{label:`${e.toFixed(4)}, ${n.toFixed(4)}`,lat:e,lon:n,wide:0}:null}let md=0;async function $y(i){const t=Wy(i);if(t)return[t];const e=Date.now(),n=Math.max(e,md+1100);md=n,n>e&&await new Promise(r=>setTimeout(r,n-e));const s=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=${encodeURIComponent(i)}`,{headers:{Accept:"application/json"},signal:AbortSignal.timeout(2e4)});if(!s.ok)throw new Error(`the place search answered ${s.status}`);return(await s.json()).map(r=>{const a=(r.boundingbox??[]).map(Number),o=Number(r.lat),c=a.length===4&&a.every(Number.isFinite)?Math.hypot((a[1]-a[0])*111320,(a[3]-a[2])*111320*Math.cos(o*Math.PI/180)):0;return{label:r.display_name,lat:o,lon:Number(r.lon),wide:c}}).filter(r=>Number.isFinite(r.lat)&&Number.isFinite(r.lon))}function hl(){try{return JSON.parse(Qt.get("went","[]")).filter(i=>typeof i.label=="string"&&Number.isFinite(i.lat)&&Number.isFinite(i.lon))}catch{return[]}}function qy(i){Qt.set("went",JSON.stringify([i,...hl().filter(t=>t.label!==i.label)].slice(0,4)))}const gd=[{name:"San Francisco",what:"under the Golden Gate, down Market Street",at:[-122.4935,37.8105,130,62]},{name:"Manhattan",what:"the canyons of Midtown",at:[-73.9995,40.7305,190,29]},{name:"Paris",what:"the Seine and the Tower",at:[2.319,48.8635,120,253]},{name:"London",what:"up the river to the bridge",at:[-.112,51.5075,110,92]},{name:"Tokyo",what:"low over Minato",at:[139.7565,35.6445,170,330]},{name:"Grand Canyon",what:"below the rim",at:[-112.118,36.078,1750,290]},{name:"Matterhorn",what:"round the horn",at:[7.7105,46.0008,3700,243]},{name:"Rio",what:"past the Sugarloaf",at:[-43.135,-22.9445,260,290]}],Xy=900,Yy=500,Ky=Kt+`uniform mat4 viewMatrix, projectionMatrix; in vec3 position; in vec4 at; in vec3 how; out vec2 vQ; out float vA, vSeed; out vec3 vP;
void main() { vec4 v = viewMatrix * vec4(at.xyz, 1.0); float a = how.y * 6.28 + how.z, c = cos(a), s = sin(a); vQ = position.xy; vec2 q = mat2(c, s, -s, c) * position.xy; v.xy += q * at.w; vA = how.x; vSeed = how.y; vP = at.xyz; gl_Position = projectionMatrix * v; }`,jy=Kt+xn+`in vec2 vQ; in float vA, vSeed; in vec3 vP; out vec4 o;
void main() { float r = length(vQ), n = noise(vQ * 2.2 + vSeed * 50.0) * 0.6 + noise(vQ * 5.0 + vSeed * 90.0) * 0.4, a = smoothstep(1.0, 0.25, r + (n - 0.5) * 0.7) * vA;
  if (a < 0.01) discard; vec3 c = mix(vec3(0.42, 0.37, 0.32), vec3(0.66, 0.61, 0.54), n) * (0.85 + 0.5 * vQ.y * 0.4 + 0.45); o = film(air(c, vP)); o.a = a * smoothstep(2.0, 14.0, length(vP)); }`,Zy=Kt+`uniform mat4 viewMatrix, projectionMatrix; in vec3 position, normal; in vec4 at; in vec3 how; out vec3 vN, vP; out float vS;
void main() { float a = how.y * 6.28 + how.z, c = cos(a), s = sin(a); mat3 r = mat3(c, s, 0, -s, c, 0, 0, 0, 1) * mat3(1, 0, 0, 0, c, s, 0, -s, c); vec3 k = vec3(1.0, 0.35 + how.y, 0.5 + 0.5 * fract(how.y * 7.0)); vN = r * normal; vP = at.xyz + r * (position * k) * at.w * how.x; vS = how.y; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,Jy=Kt+xn+"in vec3 vN, vP; in float vS; out vec4 o; void main() { vec3 n = normalize(vN); vec3 c = mix(vec3(0.5, 0.46, 0.42), vec3(0.45, 0.25, 0.19), step(0.6, vS)); if (vS > 0.85) c = vec3(0.5, 0.62, 0.68); o = film(air(c * light(n), vP)); }";class vd{constructor(t,e,n){this.most=t,this.g=new Ks,this.g.index=e.index;for(const s of["position","normal"])e.getAttribute(s)&&this.g.setAttribute(s,e.getAttribute(s));this.a=new Rn(new Float32Array(t*4),4),this.h=new Rn(new Float32Array(t*3),3),this.a.setUsage(Nr),this.h.setUsage(Nr),this.g.setAttribute("at",this.a),this.g.setAttribute("how",this.h),this.g.instanceCount=0,this.mesh=new jt(this.g,n),this.mesh.frustumCulled=!1}mesh;bits=[];a;h;g;add(t){this.bits.length>=this.most&&this.bits.splice(0,1),this.bits.push(t)}put(t,e,n){const s=this.bits.map(r=>({b:r,p:t.see(r.at)}));n&&s.sort((r,a)=>Math.hypot(...a.p)-Math.hypot(...r.p)),s.forEach(({b:r,p:a},o)=>{this.a.setXYZW(o,a[0],a[1],a[2],r.r),this.h.setXYZ(o,e(r),r.seed,r.spin*r.age)}),this.g.instanceCount=s.length,this.a.needsUpdate=this.h.needsUpdate=!0,this.mesh.visible=s.length>0}}class Qy{constructor(t){this.ground=t,this.motes.mesh.renderOrder=7,this.group.add(this.motes.mesh,this.chips.mesh)}group=new mn;motes=new vd(Xy,new jr(2,2),new on({glslVersion:Xe,vertexShader:Ky,fragmentShader:jy,transparent:!0,depthWrite:!1,uniforms:{...ln}}));chips=new vd(Yy,new Kr(1,1,1),new on({glslVersion:Xe,vertexShader:Zy,fragmentShader:Jy,uniforms:{...ln}}));burst(t){const e=Math.random,n=r=>(e()-.5)*2*r,s=t.kind==="chips"?9:Math.max(1,Math.min(7,Math.round(t.r/3.5)));for(let r=0;r<s;r++)this.motes.add({at:re(t.at,n(t.r*.6),n(t.r*.4),n(t.r*.6)),v:[t.v[0]+n(5),t.v[1]+1.5+e()*2.5,t.v[2]+n(5)],r:t.r*(.5+e()*.4),grow:t.r*(.35+e()*.35),age:0,life:3.5+e()*4+t.r*.22,seed:e(),spin:n(.25),a:.8});if(t.kind==="chips")for(let r=0;r<46;r++)this.chips.add({at:re(t.at,n(t.r*.6),n(t.r*.6),n(t.r*.6)),v:[t.v[0]*.4+n(16),t.v[1]*.3+n(10)+6,t.v[2]*.4+n(16)],r:.25+e()*e()*1.5,grow:0,age:0,life:5+e()*4,seed:e(),spin:3+e()*9,a:1})}warm(){return[this.motes.mesh,this.chips.mesh].map(t=>{const e=t.geometry.clone();return e.instanceCount=1,new jt(e,t.material)})}update(t,e){e=Math.min(e,.1);for(const n of[this.motes,this.chips])n.bits=n.bits.filter(s=>(s.age+=e)<s.life);for(const n of this.motes.bits){const s=Math.exp(-e*1.4);n.v=[n.v[0]*s+.4*e,n.v[1]*s,n.v[2]*s],n.at=re(n.at,n.v[0]*e,n.v[1]*e,n.v[2]*e),n.r+=n.grow*e*Math.exp(-n.age*.5)}for(const n of this.chips.bits){if(!n.spin)continue;n.v[1]-=9.81*e,n.at=re(n.at,n.v[0]*e,n.v[1]*e,n.v[2]*e);const s=this.ground(n.at.lon,n.at.lat);n.at.alt<s+.2&&(n.at.alt=s+.2,n.v=[n.v[0]*.5,-n.v[1]*.25,n.v[2]*.5],Math.hypot(...n.v)<1&&(n.spin=0))}this.motes.put(t,n=>n.a*Math.min(1,n.age*8)*(1-n.age/n.life)**1.3,!0),this.chips.put(t,n=>Math.min(1,(n.life-n.age)*1.5),!1)}}const tb=Kt+`in vec3 position; uniform mat4 projectionMatrix, viewMatrix; out vec3 vD;
void main() { gl_Position = vec4(position.xy, 1.0, 1.0); vec4 v = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0); vD = transpose(mat3(viewMatrix)) * (v.xyz / v.w); }`,eb=Kt+xn+`in vec3 vD; out vec4 o; uniform vec2 uDrift;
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
}`;function nb(){const i=new be;i.setAttribute("position",new de([-1,-1,0,3,-1,0,-1,3,0],3));const t=new jt(i,new on({glslVersion:Xe,vertexShader:tb,fragmentShader:eb,depthWrite:!1,depthFunc:$s,uniforms:{...ln,uDrift:{value:new qt}}}));return t.frustumCulled=!1,t.renderOrder=1,t}const Ba=`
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
`;function zs(i,t){this.x=i,this.y=t}zs.prototype={clone(){return new zs(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){const t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){const t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){const i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){const t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){const e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:zs};zs.convert=function(i){if(i instanceof zs)return i;if(Array.isArray(i))return new zs(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new zs(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};typeof TextDecoder>"u"||new TextDecoder("utf-8");const ib=14,gi=16384,On=8;class ds{constructor(t){this.city=t;const{ring:e,corner:n}=t;for(let s=0;s+1<e.length;s++){let r=1/0,a=-1/0,o=1/0,c=-1/0;for(let l=e[s];l<e[s+1];l++){const h=n[l*2],u=n[l*2+1];r=Math.min(r,h),a=Math.max(a,h),o=Math.min(o,u),c=Math.max(c,u)}for(let l=Math.floor(o/ds.B);l<=Math.floor(c/ds.B);l++)for(let h=Math.floor(r/ds.B);h<=Math.floor(a/ds.B);h++){const u=(l+64)*256+h+64;let f=this.bins.get(u);f||this.bins.set(u,f=[]),f.push(s)}}}bins=new Map;static B=gi/64;ringOf(t){const{ring:e,corner:n}=this.city,s=[];for(let r=e[t];r<e[t+1];r++)s.push([n[r*2],n[r*2+1]]);return s}at(t,e,n){for(const s of this.bins.get((Math.floor(e/ds.B)+64)*256+Math.floor(t/ds.B)+64)??[]){if(n>this.city.rows[s*On+1]||n<this.city.rows[s*On])continue;const{ring:r,corner:a}=this.city;let o=!1;for(let c=r[s],l=r[s+1]-1;c<r[s+1];l=c++){const h=a[c*2],u=a[c*2+1],f=a[l*2],p=a[l*2+1];u>e!=p>e&&t<(f-h)*(e-u)/(p-u)+h&&(o=!o)}if(o)return s}return-1}}const $t=2**ib,_a=256,Tr=8,lc=i=>Math.max(0,Math.min(Tr-1,Math.floor(i/gi*Tr))),K0=1500,j0=260,sb=i=>K0+j0*i,rb=Kt+Yn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform sampler2D uRows; uniform float uUnit, uFar, uUp;
in vec4 vert; out vec3 vP; out vec3 vW; flat out vec3 vCol; flat out float vKind;
void main() {
  int b = int(vert.w) * 2; ivec2 at = ivec2(b % ${_a}, b / ${_a});
  vec4 r0 = texelFetch(uRows, at, 0), r1 = texelFetch(uRows, at + ivec2(1, 0), 0);
  float h = r0.y - r0.x;
  // it goes down into the ground with distance before it is dropped, and comes up out of it when its tile arrives
  vec3 mid = (modelMatrix * vec4(r0.z * uUnit, 0.0, r0.w * uUnit, 1.0)).xyz;
  float d = length(mid.xz), up = uUp * (1.0 - smoothstep(0.82, 1.0, d / min(uFar, ${K0.toFixed(1)} + ${j0.toFixed(1)} * h)));
  float y = vert.z > 0.5 ? mix(r0.x, r0.y, up) + (vert.z - 1.0) * 0.1 * up : r0.x;
  vW = vec3(vert.x * uUnit, y - r1.y, vert.y * uUnit);
  vec3 p = (modelMatrix * vec4(vW.x, y, vW.z, 1.0)).xyz;
  p = bend(p); vP = p; vCol = mod(floor(r1.x / vec3(65536.0, 256.0, 1.0)), 256.0) / 255.0; vKind = r1.w;
  gl_Position = up > 0.004 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,ab=Kt+xn+Ba+`
in vec3 vP; in vec3 vW; flat in vec3 vCol; flat in float vKind; out vec4 o;
void main() {
  vec3 dx = dFdx(vP), dy = dFdy(vP), n = normalize(cross(dx, dy)); if (dot(n, vP) > 0.0) n = -n;
  vec3 look = n;
  if (n.y > 0.98) look = n = vec3(0.0, 1.0, 0.0); else if (n.y > 0.3) n = vec3(0.0, 1.0, 0.0); else look = n = normalize(vec3(n.x, 0.0, n.z) + 1e-6);
  float px = length(vP) * 0.0011 + 0.5 * max(length(dx), length(dy)) * 0.5;
  o = film(air(facade(vW, n, look, normalize(vP), vCol, vKind, px), vP));
}`;class ob{constructor(t,e,n=5600){this.jobs=t,this.regions=e,this.far=n}group=new mn;tiles=new Map;asking=0;wanting=0;buildings=0;triangles=0;bytes=0;onTile=()=>{};update(t,e,n){this.wanting=0,this.triangles=0;const s=[];for(const[r,a]of[[t.at,this.far],[n,this.far*.7]]){const o=Ge(r.lon),c=Ve(r.lat),l=a/t.k;for(let h=Math.max(0,Math.floor((c-l)*$t));h<=Math.min($t-1,Math.floor((c+l)*$t));h++)for(let u=Math.floor((o-l)*$t);u<=Math.floor((o+l)*$t);u++){const f=(u%$t+$t)%$t,p=`${f}/${h}`;let g=this.tiles.get(p);const v=Aa*Math.cos($n((h+.5)/$t)*Math.PI/180)/$t;g??={x:f,y:h,key:p,city:null,plans:null,mesh:null,rows:null,own:new Map,bins:[],first:null,reach:new Float32Array(0),born:0,unit:v/gi,width:v,failed:0,asked:!1,dist:0,hidden:new Set},g.dist=this.distance(g,t),!(g.dist>this.far&&r===t.at)&&(this.tiles.set(p,g),g.city||(this.wanting++,!g.asked&&e>g.failed&&!s.includes(g)&&s.push(g)))}}s.sort((r,a)=>r.dist-a.dist);for(const r of s){if(this.asking>=4)break;this.load(r,e)}for(const r of this.tiles.values()){if(r.dist=this.distance(r,t),!r.asked&&r.dist>this.far+r.width*1.6){this.drop(r);continue}const a=r.mesh;if(!a||!r.city)continue;r.born||(r.born=e);let o=0,c=r.reach.length;for(;o<c;){const f=o+c>>1;r.reach[f]>r.dist?o=f+1:c=f}const l=o?r.city.ends[o-1]:0;if(a.visible=l>0&&r.dist<this.far,!a.visible)continue;a.geometry.setDrawRange(0,l),this.triangles+=l/3,t.place(a,{mx:r.x/$t,my:r.y/$t,alt:0,k:r.width*$t});const h=a.material.uniforms,u=Math.min(1,(e-r.born)/1.4);h.uFar.value=this.far,h.uUp.value=u*u*(3-2*u)}}distance(t,e){const n=e.k/$t,s=ni((t.x+.5)/$t-e.mx)*e.k,r=((t.y+.5)/$t-e.my)*e.k;return Math.hypot(Math.max(0,Math.abs(s)-n/2),Math.max(0,Math.abs(r)-n/2))}async load(t,e){t.asked=!0,this.asking++;try{const n=await this.regions(t.x/$t,t.y/$t,(t.x+1)/$t,(t.y+1)/$t),s=(await this.jobs.ask({do:"city",x:t.x,y:t.y,regions:n})).city;t.city=s,t.plans=new ds(s),t.first=s.rows.slice(),s.own.forEach((r,a)=>{const o=t.own.get(r);o?o.push(a):t.own.set(r,[a])}),t.bins=Array.from({length:Tr*Tr},()=>[]);for(const[r,a]of t.own)t.bins[lc(s.rows[a[0]*On+3])*Tr+lc(s.rows[a[0]*On+2])].push(r);if(t.reach=Float32Array.from(s.ids,(r,a)=>sb(s.rows[a*On+1]-s.rows[a*On])),s.ids.length){const r=new be,a=Math.max(1,Math.ceil(s.ids.length*2/_a)),o=new Float32Array(_a*a*4);o.set(s.rows),s.rows=o,r.setAttribute("vert",new ee(s.vert,4)),r.setIndex(new ee(s.idx,1));let c=1/0,l=-1/0;for(let h=0;h<s.ids.length;h++)c=Math.min(c,s.rows[h*On]),l=Math.max(l,s.rows[h*On+1]);r.boundingSphere=new Js(new V(t.width/2,(c+l)/2,t.width/2),Math.hypot(t.width*.8,(l-c)/2+20)),t.rows=new ga(o,_a,a,ei,yi),t.rows.needsUpdate=!0,t.mesh=new jt(r,new on({glslVersion:Xe,vertexShader:rb,fragmentShader:ab,uniforms:{...ln,uRows:{value:t.rows},uUnit:{value:t.unit},uFar:{value:this.far},uUp:{value:0}}})),t.mesh.visible=!1,this.group.add(t.mesh),this.buildings+=s.ids.length,this.bytes+=s.vert.byteLength+s.idx.byteLength+o.byteLength}this.onTile(t.key)}catch(n){t.failed=e+5,console.warn(`city ${t.key}:`,n.message)}finally{t.asked=!1,this.asking--}}drop(t){t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),t.rows.dispose(),this.buildings-=t.city.ids.length,this.bytes-=t.city.vert.byteLength+t.city.idx.byteLength+t.city.rows.byteLength),this.tiles.delete(t.key)}ready(t){return!!this.tiles.get(this.keyOf(t))?.city}keyOf(t){return`${Math.floor(Ge(t.lon)*$t)}/${Math.floor(Ve(t.lat)*$t)}`}at(t){const e=Ge(t.lon)*$t,n=Ve(t.lat)*$t,s=Math.floor(e),r=Math.floor(n),a=e-s,o=n-r,c=.06;for(const l of o<c?[0,-1]:o>1-c?[0,1]:[0])for(const h of a<c?[0,-1]:a>1-c?[0,1]:[0]){const u=this.tiles.get(`${((s+h)%$t+$t)%$t}/${r+l}`),f=u?.plans?.at((a-h)*gi,(o-l)*gi,t.alt)??-1;if(f>=0)return{tile:u.key,id:u.city.own[f]}}return null}blocks(t,e,n,s){const r=[];for(let a=Math.floor(e*$t);a<=Math.floor(s*$t);a++)for(let o=Math.floor(t*$t);o<=Math.floor(n*$t);o++){const c=this.tiles.get(`${(o%$t+$t)%$t}/${a}`),l=c?.city;if(!c||!l)continue;const h=(u,f)=>lc((u*$t-f)*gi);for(let u=h(e,a);u<=h(s,a);u++)for(let f=h(t,o);f<=h(n,o);f++)for(const p of c.bins[u*Tr+f]){const g=c.own.get(p),v=g[0]*On,m=(c.x+l.rows[v+2]/gi)/$t,d=(c.y+l.rows[v+3]/gi)/$t;if(m<t||m>=n||d<e||d>=s)continue;const y=Math.min(...g.map(_=>l.base[_])),x=g.map(_=>({ring:c.plans.ringOf(_).map(([w,S])=>[(c.x+w/gi)/$t,(c.y+S/gi)/$t]),foot:l.rows[_*On],top:l.rows[_*On+1]})).filter(_=>_.top>y+1&&_.top>_.foot);x.length&&r.push({id:`${c.key}#${p}`,parts:x,ground:y})}}return r}paint(t,e){const n=this.tiles.get(t),s=n?.own.get(e)?.[0];if(!n?.city||s===void 0)return null;const r=n.city.rows,a=s*On,o=r[a+4];return{col:[(o>>16)/255,(o>>8&255)/255,(o&255)/255],kind:r[a+7],x:n.x/$t,y:n.y/$t,unit:n.width*$t,base:r[a+5]}}write(t,e,n){const s=t.city;for(const r of t.own.get(e)??[]){const a=r*On,[o,c]=n(t.first[a],t.first[a+1],s.base[r]);s.rows[a]=o,s.rows[a+1]=c}t.rows&&(t.rows.needsUpdate=!0)}hide(t,e){const n=this.tiles.get(t);n?.city&&(n.hidden.add(e),this.write(n,e,(s,r,a)=>[a-40,a-40]))}cut(t,e,n){const s=this.tiles.get(t);s?.city&&(s.hidden.delete(e),this.write(s,e,(r,a,o)=>n<o+1||n<=r?[o-40,o-40]:[r,Math.min(a,n)]))}isHidden(t,e){return!!this.tiles.get(t)?.hidden.has(e)}static geo(t,e,n){return{lon:qi(t),lat:$n(e),alt:n}}}const lb=1,cb=2,hb=3,ub=4,xd=5,fb=10,db=13,Rh=32,_d=40,Z0=64,cc=3.3,pb=[[.2,.2,.18],[.235,.225,.205],[.072,.118,.034],[.05,.07,.026],[.33,.3,.26],[.06,.15,.038],[.055,.135,.125],[.52,.44,.31],[.27,.205,.14],[.088,.088,.092],[.17,.15,.135],[.26,.235,.2],[.24,.22,.2],[.012,.05,.07],[.3,.16,.1],[.3,.265,.21]],mb=[.066,.067,.071],gb=[.31,.3,.28],Md=16,hc=i=>`vec3(${i.map(t=>t.toFixed(4)).join(", ")})`,J0=`
const vec3 KINDS[16] = vec3[16](${pb.map(hc).join(", ")});
const vec3 ASPHALT = ${hc(mb)}, WALK = ${hc(gb)};
uniform float uGold;
// the share of a pixel at x that a line h either side of 0 covers
float stroke(float x, float h, float px) { return clamp((min(x + px * 0.5, h) - max(x - px * 0.5, -h)) / px, 0.0, 1.0); }
vec3 asphalt(vec2 w, float px) {
  float big = noise(w * 0.05), fine = 1.0 - smoothstep(0.15, 0.7, px), patch_ = step(0.80, h21(floor(w * vec2(0.11, 0.14)))) * (1.0 - smoothstep(0.5, 2.5, px));
  return ASPHALT * (0.86 + 0.34 * big + 0.22 * fine * (noise(w * 3.1) - 0.5)) * mix(1.0, 0.8, patch_);
}
// a road's paint: a metres from its middle, hw to its kerb, s along it
vec3 painted(vec3 c, float a, float hw, float s, int code, float px) {
  int lanes = (code >> 2) & 7, side = code & 3; bool one = (code & 32) != 0;
  if (lanes < 1) return c;
  // where wheels go it is polished, and between them stained
  float hd = float(lanes) * ${(cc/2).toFixed(2)}, lane = (a + hd) / ${cc.toFixed(1)}, soft = 1.0 - smoothstep(0.4, 2.0, px);
  if (abs(a) < hd) c *= 1.0 + soft * (0.10 * cos((lane - 0.5) * 12.566) - 0.02);
  if (px > 1.6) return c;
  float white = 0.0, gold = 0.0, i = floor(lane + 0.5), x = (lane - i) * ${cc.toFixed(1)}, fade = 1.0 - smoothstep(0.7, 1.6, px);
  if (i > 0.5 && i < float(lanes) - 0.5) {
    if (!one && abs(i * 2.0 - float(lanes)) < 0.5) gold = stroke(abs(a) - 0.16, 0.07, px); else white = stroke(x, 0.075, px) * band(s / 8.0, 0.0, 0.375, px / 8.0);
  } else if (!one && lanes == 3) white = max(white, 0.0);
  if (side == 0 && lanes > 1) { float e = hw - 0.55; float l = stroke(abs(a) - e, 0.08, px); if (one && a < 0.0) gold = max(gold, l); else white = max(white, l); }
  else if (hw - hd > 1.6) white = max(white, stroke(abs(a) - hd, 0.05, px) * 0.55);
  float worn = 0.62 + 0.3 * noise(vec2(a * 2.0, s * 0.9));
  c = mix(c, vec3(0.62, 0.62, 0.60), white * worn * fade);
  return mix(c, mix(vec3(0.62), vec3(0.62, 0.36, 0.045), uGold), gold * worn * fade);
}
vec3 crossing(vec3 c, float a, float s, float px) { return mix(c, vec3(0.60), 0.8 * stroke(a, 1.5, px) * band(s / 1.2, 0.0, 0.5, px / 1.2)); }
vec3 rails(vec3 c, float a, float s, float px) {
  c = mix(c, vec3(0.105, 0.08, 0.062), stroke(a, 1.25, px) * band(s / 0.65, 0.0, 0.4, px / 0.65));
  return mix(c, vec3(0.30, 0.27, 0.25), stroke(abs(a) - 0.72, 0.05, px));
}
`,Ar=1024,yo=512,Bi=4,Q0=14,xe=2**Q0,Hi=32,vb=2300,xb=900,xr=1e3,fs=1100,tp=`
uniform float uFront;
float grown(vec3 at, float rank, float near, float far) {
  float d = length(at), to = near + (far - near) * pow(1.0 - rank, 2.2);
  float g = clamp((to - d) / (0.16 * to + 25.0), 0.0, 1.0) * clamp((uFront - length(at.xz)) / 220.0, 0.0, 1.0);
  float b = g - 1.0; return g <= 0.0 ? 0.0 : 1.0 + 2.3 * b * b * b + 1.3 * b * b;
}`,uc=Kt+Yn+tp+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uFar, uTime;
in vec3 position; in vec4 at; in vec4 how; out vec3 vP, vN, vQ; flat out vec4 vHow; out float vLeaf;
void main() {
  vec3 o = (modelMatrix * vec4(at.xyz, 1.0)).xyz; float g = grown(o, how.x, 420.0, uFar), h = at.w, kind = floor(how.z * 255.0 + 0.5), seed = how.w, d = length(o);
  // position: x the way round, y how far up the crown, z whether it is crown or trunk
  float a = position.x * 6.28318 + seed * 9.0, u = position.y, r, y; vec2 c = vec2(cos(a), sin(a)); vec3 n;
  float wide = 1.0 + 0.3 * smoothstep(400.0, 1800.0, d), lump = 1.0 + 0.26 * sin(a * 2.0 + seed * 40.0 + u * 5.0) * sin(u * 7.0 + seed * 20.0);
  if (position.z < 0.5) { r = h * (kind > 1.5 ? 0.018 : 0.026) * (1.25 - 0.5 * u); y = u * h * (kind > 1.5 ? 0.9 : 0.45); n = vec3(c.x, 0.0, c.y); }
  else if (kind < 0.5) { float s = sqrt(max(0.0, 1.0 - (2.0 * u - 1.0) * (2.0 * u - 1.0))); r = h * (0.31 + 0.10 * seed) * pow(s, 0.8) * lump * (1.12 - 0.3 * u) * wide; y = h * (0.24 + 0.76 * u); n = normalize(vec3(c.x * s, 1.7 * u - 0.62, c.y * s) + 1e-4); }
  else if (kind < 1.5) { r = h * 0.19 * (1.0 - u) * (1.0 + 0.30 * sin(u * 26.0 + a)) * wide; y = h * (0.10 + 0.9 * u); n = normalize(vec3(c.x, 0.42, c.y)); }
  else { float s = sin(u * 3.14159); r = h * 0.27 * s * (0.42 + 0.58 * abs(cos(a * 2.5))); y = h * (0.80 + 0.17 * u + 0.05 * (1.0 - s)); n = normalize(vec3(c.x * 0.5, u - 0.2, c.y * 0.5)); }
  float sway = 0.012 * h * u * u * sin(uTime * 1.3 + seed * 30.0 + o.x * 0.02);
  vec3 q = vec3(c.x * r + sway, y, c.y * r) * g; vQ = vec3(c.x * r, y, c.y * r) + seed * 60.0; vLeaf = position.z; vHow = vec4(how.y, kind, seed, h);
  vec3 p = bend(o + q); vP = p; vN = n; gl_Position = g > 0.0 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,yd=Kt+xn+`
in vec3 vP, vN, vQ; flat in vec4 vHow; in float vLeaf; out vec4 o;
void main() {
  float d = length(vP), fine = 1.0 - smoothstep(120.0, 420.0, d); vec3 n = normalize(vN), v = vP / d, c;
  if (vLeaf < 0.5) c = vec3(0.085, 0.065, 0.048) * light(n);
  else {
    float a = noise(vQ.xz * 1.1 + vQ.y * 0.9), b = noise(vQ.xy * 2.7 + vQ.z * 1.9), leaf = mix(0.5, a * 0.6 + b * 0.4, 0.35 + 0.65 * fine);
    // its edge is leaves, not a line
    if (fine > 0.02 && vHow.y < 1.5 && abs(dot(n, v)) < 0.42 * fine && b < 0.52) discard;
    c = vHow.y > 1.5 ? vec3(0.075, 0.125, 0.035) : vHow.y > 0.5 ? mix(vec3(0.020, 0.050, 0.026), vec3(0.034, 0.066, 0.030), vHow.x) : mix(mix(vec3(0.034, 0.078, 0.020), vec3(0.074, 0.118, 0.026), vHow.x), vec3(0.105, 0.110, 0.030), step(0.93, vHow.z));
    c *= 0.55 + 0.95 * leaf;
    n = normalize(n + (vec3(a, b, noise(vQ.zy * 1.6)) - 0.5) * 0.9);
    float through = pow(max(dot(v, uSun), 0.0), 3.0) * 0.8, wrap = max(dot(n, uSun) * 0.72 + 0.28, 0.0);
    c = c * (SUNLIGHT * wrap + mix(vec3(0.16, 0.17, 0.13), vec3(0.42, 0.54, 0.74), n.y * 0.5 + 0.5)) + c * vec3(1.6, 1.5, 0.5) * through;
  }
  o = film(air(c, vP));
}`,fc=Kt+Yn+tp+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
in vec3 position, normal; in vec4 at; in vec4 how; out vec3 vP, vN, vQ; flat out vec4 vHow;
void main() {
  vec3 o = (modelMatrix * vec4(at.xyz, 1.0)).xyz; float g = grown(o, how.x, 420.0, ${fs.toFixed(1)}), c = cos(at.w), s = sin(at.w), kind = floor(how.z * 255.0 + 0.5);
  vec3 q = position; if (kind > 0.5 && kind < 1.5) q *= vec3(1.25, 1.45, 1.08); q *= 0.94 + 0.12 * how.w;
  vec3 p = bend(o + vec3(q.x * c - q.z * s, q.y, q.x * s + q.z * c) * g); vP = p; vQ = position; vHow = vec4(how.y, kind, how.w, how.x); vN = vec3(normal.x * c - normal.z * s, normal.y, normal.x * s + normal.z * c);
  gl_Position = g > 0.0 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,dc=Kt+xn+`
in vec3 vP, vN, vQ; flat in vec4 vHow; out vec4 o;
void main() {
  vec3 n = normalize(vN), v = normalize(vP); float h = vHow.x;
  vec3 c = vHow.y > 1.5 ? vec3(0.72, 0.42, 0.02) : h < 0.24 ? vec3(0.62) : h < 0.46 ? vec3(0.018, 0.019, 0.022) : h < 0.64 ? vec3(0.17, 0.175, 0.18) : h < 0.76 ? vec3(0.36, 0.37, 0.38) : h < 0.85 ? vec3(0.03, 0.07, 0.20) : h < 0.94 ? vec3(0.30, 0.025, 0.02) : vec3(0.05, 0.12, 0.07);
  bool glass = vQ.y > 0.95 && abs(vN.y) < 0.6; vec3 b = reflect(v, n); b.y = abs(b.y) + 0.03; float f = 0.05 + 0.6 * pow(1.0 - abs(dot(n, v)), 4.0);
  if (glass) c = vec3(0.02, 0.025, 0.03);
  c = c * light(n) + skyAt(normalize(b)) * (glass ? f + 0.12 : f) + SUNLIGHT * 1.6 * pow(max(dot(normalize(b), uSun), 0.0), 90.0) * 0.6;
  if (vQ.y < 0.42) c *= 0.35;
  o = film(air(c, vP));
}`,bd=Kt+Yn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uFront, uFar; in vec3 position; in vec4 road; out vec3 vP, vW; out vec3 vA; flat out int vCode;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float up = clamp((uFront - length(p.xz)) / 500.0, 0.0, 1.0) * (1.0 - smoothstep(0.84, 0.99, length(p) / uFar)); up = up * up * (3.0 - 2.0 * up);
  p.y -= (1.0 - up) * 70.0; p = bend(p); vP = p; vW = position; vA = road.xyw; vCode = int(road.z + 0.5);
  gl_Position = up > 0.0 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,wd=Kt+xn+Ba+J0+`
in vec3 vP, vW, vA; flat in int vCode; out vec4 o;
void main() {
  vec3 dx = dFdx(vP), dy = dFdy(vP), n = normalize(cross(dx, dy) + 1e-9); if (dot(n, vP) > 0.0) n = -n; float px = max(length(dx), length(dy)); vec3 c;
  if (vCode >= ${Z0}) { c = painted(asphalt(vW.xz, px), vA.x, vA.z, vA.y, vCode, px); }
  else if (vCode == ${Rh}) c = rails(vec3(0.15, 0.135, 0.12), vA.x, vA.y, px);
  else { float fine = 1.0 - smoothstep(0.2, 1.4, px); c = vec3(0.29, 0.28, 0.265) * (0.86 + 0.22 * noise(vec2(vA.y * 0.12, vW.y * 0.3)) + 0.16 * fine * (noise(vec2(vA.y * 1.4, vW.y * 2.0)) - 0.5)); c *= 1.0 - 0.3 * fine * band(vA.y / 12.0, 0.0, 0.02, px / 12.0); }
  o = film(air(c * light(n), vP));
}`;function Sd(i,t){const e=[],n=[],s=(a,o)=>{for(let c=0;c+1<o;c++)for(let l=0;l<i;l++){const h=a+c*(i+1)+l,u=h+i+1;n.push(h,u,h+1,h+1,u,u+1)}};for(const[a,o]of[[1,t],[0,2]]){const c=e.length/3;for(let l=0;l<o;l++)for(let h=0;h<=i;h++)e.push(h/i,l/(o-1),a);s(c,o)}const r=new be;return r.setAttribute("position",new de(e,3)),r.setIndex(n),r}function _b(){const i=[],t=[],e=[],n=(r,a,o,c,l,h=r,u=a,f=l)=>{const p=[[r,o,-l],[a,o,-l],[a,o,l],[r,o,l],[h,c,-f],[u,c,-f],[u,c,f],[h,c,f]];for(const[g,v,m,d,y]of[[4,7,6,5,[0,1,0]],[0,4,5,1,[0,0,-1]],[2,6,7,3,[0,0,1]],[1,5,6,2,[1,0,0]],[3,7,4,0,[-1,0,0]]]){const x=i.length/3;for(const _ of[g,v,m,d])i.push(...p[_]),t.push(...y);e.push(x,x+1,x+2,x,x+2,x+3)}};n(-2.25,2.25,.22,.92,.9),n(-1.7,.95,.92,1.46,.84,-1.2,.3,.7);const s=new be;return s.setAttribute("position",new de(i,3)),s.setAttribute("normal",new de(t,3)),s.setIndex(e),s}const Mb=[[-11,49.5,2,61],[122,24,146,46],[112,-44,180,-10],[68,5,90,36],[16,-35,41,-15],[97,1,106,21],[29,-12,42,5]];class yb{constructor(t,e){this.jobs=t,this.regions=e,this.none=new ga(new Uint8Array(4),1,1),this.none.needsUpdate=!0,this.carAt.setUsage(Nr),this.carHow.setUsage(Nr),this.cars=new jt(this.instanced(this.car,this.carAt,this.carHow),this.material(fc,dc,{value:1e9})),this.cars.frustumCulled=!1,this.group.add(this.cars)}group=new mn;none;gold={value:1};reach={value:2800};tiles=new Map;near=Sd(8,7);far=Sd(5,5);car=_b();cars;carAt=new Rn(new Float32Array(xr*4),4);carHow=new Rn(new Uint8Array(xr*4),4,!0);asking=0;left=!1;cabs=!1;wanting=0;bytes=0;moving=0;ms=[];plenty=1;material(t,e,n,s=Ci){return new on({glslVersion:Xe,vertexShader:t,fragmentShader:e,side:s,uniforms:{...ln,uFront:n,uFar:this.reach,uGold:this.gold}})}instanced(t,e,n){const s=new Ks;s.index=t.index;for(const r of Object.keys(t.attributes))s.setAttribute(r,t.getAttribute(r));return s.setAttribute("at",e),s.setAttribute("how",n),s.instanceCount=0,s}distance(t,e){const n=e.k/xe,s=ni((t.x+.5)/xe-e.mx)*e.k,r=((t.y+.5)/xe-e.my)*e.k;return Math.hypot(Math.max(0,Math.abs(s)-n/2),Math.max(0,Math.abs(r)-n/2))}update(t,e,n,s){this.wanting=0;const r=this.reach.value,a=[],{lon:o,lat:c}=t.at;if(this.gold.value=o<-30?1:0,this.left=Mb.some(([l,h,u,f])=>o>l&&o<u&&c>h&&c<f),this.cabs=o>-74.05&&o<-73.85&&c>40.68&&c<40.9,s<vb&&s>-500)for(const[l,h]of[[t.at,r],[n,r*.5]]){const u=Ge(l.lon),f=Ve(l.lat),p=h/t.k;for(let g=Math.max(0,Math.floor((f-p)*xe));g<=Math.min(xe-1,Math.floor((f+p)*xe));g++)for(let v=Math.floor((u-p)*xe);v<=Math.floor((u+p)*xe);v++){const m=(v%xe+xe)%xe,d=`${m}/${g}`;let y=this.tiles.get(d);if(!y){if(y={x:m,y:g,key:d,width:Aa*Math.cos($n((g+.5)/xe)*Math.PI/180)/xe,s:null,field:null,mean:null,deck:null,chunks:[],bins:new Map,born:0,dist:0,asked:!1,failed:0,mats:[],bytes:0,lines:[],front:{value:0},low:0,high:0},y.dist=this.distance(y,t),l===t.at&&y.dist>r)continue;this.tiles.set(d,y)}y.s||(this.wanting++,!y.asked&&e>y.failed&&!a.includes(y)&&a.push(y))}}a.sort((l,h)=>this.distance(l,t)-this.distance(h,t));for(const l of a){if(this.asking>=2)break;this.load(l,e)}for(const l of this.tiles.values()){if(l.dist=this.distance(l,t),!l.asked&&l.dist>r+l.width){this.drop(l);continue}if(!l.s)continue;l.born||(l.born=e),l.front.value=Math.max(0,l.dist-100)+(e-l.born)*xb;const h={mx:l.x/xe,my:l.y/xe,alt:0,k:l.width*xe};l.deck&&(l.deck.visible=l.dist<r,t.place(l.deck,h));const u=ni(h.mx-t.mx)*t.k,f=(h.my-t.my)*t.k,p=l.width/Bi/2;for(const g of l.chunks){const v=Math.hypot(Math.max(0,Math.abs(u+g.x)-p),Math.max(0,s-40),Math.max(0,Math.abs(f+g.z)-p));if(g.trees){const m=this.count(g.ranks,v,420,r);if(g.trees.visible=m>0,m){const d=g.trees.geometry,y=v<500?this.near:this.far;d.index!==y.index&&(d.index=y.index,d.setAttribute("position",y.getAttribute("position"))),d.instanceCount=m,t.place(g.trees,h)}}if(g.cars){const m=this.count(g.carRanks,v,420,fs);g.cars.visible=m>0,m&&(g.cars.geometry.instanceCount=m,t.place(g.cars,h))}}}this.drive(t,e,s)}count(t,e,n,s){if(e>=s)return 0;const r=(e<=n?1:1-((e-n)/(s-n))**(1/2.2))*255*this.plenty;let a=0,o=t.length;for(;a<o;){const c=a+o>>1;t[c]<=r?a=c+1:o=c}return a}drive(t,e,n){let s=0;const r=this.carAt.array,a=this.carHow.array;if(n<fs)for(const o of this.tiles.values()){if(!o.s||o.dist>fs||s>=xr)continue;const c=ni(o.x/xe-t.mx)*t.k,l=(o.y/xe-t.my)*t.k,h=t.k/(o.width*xe);for(let u=0;u<o.lines.length&&s<xr;u++){const{r:f,s:p,box:g}=o.lines[u],v=f.p,m=p.length,d=p[m-1],y=Math.floor(d/f.gap);if(!y)continue;const x=Math.max(0,g[0]*h+c,-(g[2]*h+c)),_=Math.max(0,g[1]*h+l,-(g[3]*h+l)),w=x*x+_*_+n*n;if(w>fs*fs)continue;const S=w<=420*420?255:255*(1-((Math.sqrt(w)-420)/(fs-420))**(1/2.2)),T=d/y;for(let A=0;A<f.lanes&&s<xr;A++){const b=(A+.5)*3.3-f.hd,M=!f.one&&(f.lanes===1?!1:b<0!==this.left),C=e*f.v*(.85+.3*((u*7+A*13)%10/10))*(M?-1:1)+u*37.3+A*11.9,P=Math.floor(C/T),I=C-P*T;for(let F=0;F<y&&s<xr;F++){const B=((F-P)%y+y)%y,N=(Math.imul(B+1,2654435761)^Math.imul(u+3,1597334677)^Math.imul(A+5,951274213))>>>0,z=N>>>8&255;if(z>S||(N&255)>235-60*(1-this.plenty))continue;const k=I+F*T;let W=1,q=m-1;for(;W<q;){const mt=W+q>>1;p[mt]<k?W=mt+1:q=mt}const J=Math.max(.01,p[W]-p[W-1]),ut=Math.min(1,(k-p[W-1])/J),ht=W*3-3,Pt=(v[ht+3]-v[ht])/J,_t=(v[ht+5]-v[ht+2])/J,Y=(v[ht]+(v[ht+3]-v[ht])*ut-_t*b)*h+c,Q=(v[ht+2]+(v[ht+5]-v[ht+2])*ut+Pt*b)*h+l,dt=420+(fs-420)*(1-z/255)**2.2;if(Y*Y+Q*Q+n*n>dt*dt)continue;const Tt=Math.min(1,Math.min(k,d-k)/14);r[s*4]=Y,r[s*4+1]=v[ht+1]+(v[ht+4]-v[ht+1])*ut-t.alt+.05-(1-Tt)*2.2,r[s*4+2]=Q,r[s*4+3]=Math.atan2(_t,Pt)+(M?Math.PI:0),a[s*4]=z,a[s*4+1]=N>>>15&255,a[s*4+2]=this.cabs&&(N>>>23&7)<3?2:(N>>>26)%8===0?1:0,a[s*4+3]=N>>>3&255,s++}}}}this.moving=s,this.cars.geometry.instanceCount=s,this.cars.visible=s>0,s&&(this.carAt.needsUpdate=this.carHow.needsUpdate=!0)}async load(t,e){t.asked=!0,this.asking++;let n=0;try{const s=await this.jobs.ask({do:"street",x:t.x,y:t.y,regions:await this.regions(t.x/xe,t.y/xe,(t.x+1)/xe,(t.y+1)/xe)}),r=s.street;this.ms.push(s.ms??0),t.field=new ga(r.field,Ar,Ar),t.field.needsUpdate=!0,t.mean=new ga(r.mean,yo,yo),t.mean.generateMipmaps=!0,t.mean.minFilter=$i,t.mean.magFilter=ui,t.mean.anisotropy=4,t.mean.needsUpdate=!0;for(const h of[t.field,t.mean])h.onUpdate=()=>{h.image={data:null,width:h.image.width,height:h.image.height},h.onUpdate=null};n+=Ar*Ar*4+Math.round(yo*yo*16/3);const a=this.material(uc,yd,t.front,Oe),o=this.material(fc,dc,t.front),c=this.material(bd,wd,t.front,Oe);if(t.mats=[a,o,c],r.deck){const h=new be;h.setAttribute("position",new ee(r.deck.pos,3)),h.setAttribute("road",new ee(r.deck.road,4)),h.setIndex(new ee(r.deck.idx,1)),h.computeBoundingSphere(),h.boundingSphere.radius+=80,t.deck=new jt(h,c),this.group.add(t.deck),n+=r.deck.pos.byteLength+r.deck.road.byteLength+r.deck.idx.byteLength,t.low=1/0,t.high=-1/0;for(let u=0;u<r.spans.length;u+=7){const f=r.spans,p=f[u+6],g=v=>Math.max(0,Math.min(Hi-1,Math.floor(v/t.width*Hi)));t.low=Math.min(t.low,f[u+1],f[u+4]),t.high=Math.max(t.high,f[u+1],f[u+4]);for(let v=g(Math.min(f[u+2],f[u+5])-p);v<=g(Math.max(f[u+2],f[u+5])+p);v++)for(let m=g(Math.min(f[u],f[u+3])-p);m<=g(Math.max(f[u],f[u+3])+p);m++){const d=t.bins.get(v*Hi+m);d?d.push(u):t.bins.set(v*Hi+m,[u])}}}const l=(h,u,f,p)=>{const g=u?h.ends[u-1]:0,v=h.ends[u];if(v<=g)return[null,new Uint8Array(0)];const m=h.at.slice(g*4,v*4),d=h.how.slice(g*4,v*4),y=this.instanced(f,new Rn(m,4),new Rn(d,4,!0));let x=1/0,_=-1/0;for(let T=1;T<m.length;T+=4)x=Math.min(x,m[T]),_=Math.max(_,m[T]);const w=t.width/Bi;y.boundingSphere=new Js(new V((u%Bi+.5)*w,(x+_)/2+6,(Math.floor(u/Bi)+.5)*w),Math.hypot(w*.71,(_-x)/2+16)+12);const S=new jt(y,p);return S.visible=!1,this.group.add(S),n+=m.byteLength+d.byteLength,[S,Uint8Array.from({length:v-g},(T,A)=>d[A*4])]};for(let h=0;h<Bi*Bi;h++){const[u,f]=l(r.trees,h,this.far,a),[p,g]=l(r.parked,h,this.car,o),v=t.width/Bi;t.chunks.push({trees:u,cars:p,ranks:f,carRanks:g,x:(h%Bi+.5)*v,z:(Math.floor(h/Bi)+.5)*v})}t.lines=r.runs.map(h=>{const u=h.p.length/3,f=new Float32Array(u),p=[1/0,1/0,-1/0,-1/0];for(let g=0;g<u;g++){const v=h.p[g*3],m=h.p[g*3+2];g&&(f[g]=f[g-1]+Math.hypot(v-h.p[g*3-3],m-h.p[g*3-1])),p[0]=Math.min(p[0],v),p[1]=Math.min(p[1],m),p[2]=Math.max(p[2],v),p[3]=Math.max(p[3],m)}return{r:h,s:f,box:p}}),r.field=r.mean=new Uint8Array(0),r.trees=r.parked={at:new Float32Array(0),how:new Uint8Array(0),ends:new Uint32Array(0)},r.deck=null,t.s=r,t.bytes=n,this.bytes+=n}catch(s){t.failed=e+6,console.warn(`street ${t.key}:`,s.message)}finally{t.asked=!1,this.asking--}}drop(t){for(const e of[t.deck,...t.chunks.flatMap(n=>[n.trees,n.cars])])if(e)if(this.group.remove(e),e===t.deck)e.geometry.dispose();else{const n=e.geometry;for(const s of Object.keys(n.attributes))s!=="at"&&s!=="how"&&n.deleteAttribute(s);n.index=null,n.dispose()}this.bytes-=t.bytes,t.field?.dispose(),t.mean?.dispose();for(const e of t.mats)e.dispose();this.tiles.delete(t.key)}of(t,e,n){const s=2**(t-Q0),r=this.tiles.get(`${Math.floor(e/s)}/${Math.floor(n/s)}`);return r?.s&&r.field?{field:r.field,mean:r.mean,at:[e/s%1,n/s%1,1/s],front:r.front.value}:null}at(t){const e=Ge(t.lon)*xe,n=Ve(t.lat)*xe,s=this.tiles.get(`${Math.floor(e)}/${Math.floor(n)}`);if(!s?.s||!s.deck||t.alt>s.high+1.2||t.alt<s.low-2)return!1;const r=(e-s.x)*s.width,a=(n-s.y)*s.width,o=s.s.spans;for(const c of s.bins.get(Math.min(Hi-1,Math.floor(a/s.width*Hi))*Hi+Math.min(Hi-1,Math.floor(r/s.width*Hi)))??[]){const l=o[c+3]-o[c],h=o[c+5]-o[c+2],u=Math.max(0,Math.min(1,((r-o[c])*l+(a-o[c+2])*h)/Math.max(.01,l*l+h*h)));if(Math.hypot(r-o[c]-l*u,a-o[c+2]-h*u)<o[c+6]&&Math.abs(o[c+1]+(o[c+4]-o[c+1])*u-.3-t.alt)<1.2)return!0}return!1}ready(t){return!!this.tiles.get(`${Math.floor(Ge(t.lon)*xe)}/${Math.floor(Ve(t.lat)*xe)}`)?.s}get count_(){let t=0;for(const e of this.tiles.values())e.s&&t++;return{tiles:t,bytes:this.bytes,moving:this.moving}}warm(){const t=new Rn(new Float32Array([0,0,-50,5]),4),e=new Rn(new Uint8Array(4),4,!0),n=(r,a,o)=>{const c=this.instanced(r,t,e);return c.instanceCount=1,new jt(c,this.material(a,o,{value:1e9},a===uc?Oe:Ci))},s=new be;return s.setAttribute("position",new de([0,0,-50,1,0,-50,0,1,-50],3)),s.setAttribute("road",new de(new Float32Array(12),4)),[n(this.near,uc,yd),n(this.car,fc,dc),new jt(s,this.material(bd,wd,{value:1e9},Oe))]}}const wn=32;function bb(){const i=wn+1,t=[];for(let e=0;e<wn;e++)t.push(e);for(let e=0;e<wn;e++)t.push(e*i+wn);for(let e=wn;e>0;e--)t.push(wn*i+e);for(let e=wn;e>0;e--)t.push(e*i);return t}function wb(){const i=wn+1,t=[],e=bb();for(let n=0;n<wn;n++)for(let s=0;s<wn;s++){const r=n*i+s,a=r+1,o=r+i,c=o+1;t.push(r,o,a,a,o,c)}return e.forEach((n,s)=>{const r=e[(s+1)%e.length],a=i*i+s,o=i*i+(s+1)%e.length;t.push(n,r,a,r,o,a)}),Uint16Array.from(t)}function Ed(i,t,e){const n=wn+1,s=Math.max(0,Math.min(wn-1e-6,t*wn)),r=Math.max(0,Math.min(wn-1e-6,e*wn)),a=Math.floor(s),o=Math.floor(r),c=s-a,l=r-o,h=o*n+a;return c+l<=1?i[h]+(i[h+1]-i[h])*c+(i[h+n]-i[h])*l:i[h+n+1]+(i[h+n]-i[h+n+1])*(1-c)+(i[h+1]-i[h+n+1])*(1-l)}const pc=6,Td=16,Ad=1.9,Sb=Kt+Yn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uWidth, uEyeSplit, uFresh;
in vec4 vert; in vec2 slope; out vec3 vP; out vec2 vUv; out vec2 vSlope; out float vMorph; out float vH;
void main() {
  vec3 p = (modelMatrix * vec4(vert.x * uWidth, 0.0, vert.y * uWidth, 1.0)).xyz;
  float d = length(vec3(p.x, p.y + vert.z, p.z));
  vMorph = max(smoothstep(0.72, 0.98, d / uEyeSplit), uFresh);
  vH = mix(vert.z, vert.w, vMorph); p.y += vH;
  p = bend(p); vP = p; vUv = vert.xy; vSlope = slope;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,Eb=Kt+xn+Ba+J0+`
uniform sampler2D uField, uMean; uniform vec4 uStreetAt; uniform float uFront, uStreetFar;
uniform sampler2D uMap, uUp; uniform vec4 uMapAt, uUpAt; uniform vec2 uCorner; uniform float uWidth;
in vec3 vP; in vec2 vUv; in vec2 vSlope; in float vMorph; in float vH; out vec4 o;
// a kind of ground, up close: grass is mown or not, paving is laid
vec3 kindOf(int k, vec2 w, float px) {
  vec3 c = KINDS[k]; float fine = 1.0 - smoothstep(0.2, 0.9, px), mid = 1.0 - smoothstep(1.0, 5.0, px);
  if (k == ${cb} || k == ${hb} || k == ${xd}) { c *= 1.0 + mid * 0.5 * (noise(w * 0.16) - 0.5) + fine * 0.6 * (noise(w * 2.3) - 0.5); if (k == ${xd}) c *= 1.0 + 0.16 * mid * (step(0.5, fract(w.x / 11.0)) - 0.5); }
  else if (k == ${lb} || k == ${ub}) c *= 1.0 + mid * 0.42 * (h21(floor(w / 13.0)) - 0.5) + mid * 0.24 * (noise(w * 0.21) - 0.5) + fine * 0.18 * (noise(w * 2.9) - 0.5);
  else c *= 1.0 + mid * 0.3 * (noise(w * 0.2) - 0.5) + fine * 0.3 * (noise(w * 1.9) - 0.5);
  return c;
}
// the streets of a tile at a point of it: what they make of the photograph's colour, and whether it is water
vec3 street(vec3 photo, vec2 uv, vec2 w, float px, inout float water) {
  vec4 far = texture(uMean, uv); vec3 c = mix(photo, far.rgb * far.rgb, far.a);
  float near = 1.0 - smoothstep(1.2, 3.6, px);
  if (near <= 0.0) return c;
  vec2 q = uv * ${Ar}.0 - 0.5; ivec2 b = ivec2(floor(q)); vec2 f = q - vec2(b); int at = (f.x > 0.5 ? 1 : 0) + (f.y > 0.5 ? 2 : 0);
  ivec4 t[4]; float share[4];
  for (int i = 0; i < 4; i++) { ivec2 o = ivec2(i & 1, i >> 1); t[i] = ivec4(texelFetch(uField, clamp(b + o, ivec2(0), ivec2(${Ar-1})), 0) * 255.0 + 0.5); share[i] = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y); }
  // the kerb lies between texels; what is along and across is the nearest's, helped by those that speak of the same road
  float edge = 0.0, wet = 0.0, a = 0.0, s = 0.0, sum = 0.0; vec3 g = vec3(0.0); ivec4 m = t[at];
  for (int i = 0; i < 4; i++) {
    int k = t[i].w; edge += share[i] * float(t[i].x);
    g += share[i] * (k == 0 ? photo : k >= ${_d} ? WALK * (1.0 + 0.16 * (1.0 - smoothstep(0.3, 1.4, px)) * (h21(floor(w / 1.5)) - 0.5)) : kindOf(k == ${Rh} ? ${fb} : k, w, px)); wet += k == ${db} ? share[i] : 0.0;
    int along = t[i].z - m.z; along += along > 128 ? -256 : along < -128 ? 256 : 0;
    if (k == m.w && abs(t[i].y - m.y) < 28 && abs(along) < 28) { a += share[i] * float(t[i].y); s += share[i] * float(m.z + along); sum += share[i]; }
  }
  edge = edge / 8.0 - ${Md}.0; a = a / max(sum, 0.01) / 8.0 - ${Md}.0; s = s / max(sum, 0.01) / 8.0;
  if (m.w >= ${_d}) {
    vec3 r = asphalt(w, px);
    if (m.w >= ${Z0}) r = painted(r, a, abs(a) - edge, s, m.w, px); else r = crossing(r, a, s, px);
    float on = clamp(0.5 - edge / max(px, 0.12), 0.0, 1.0), kerb = stroke(edge - 0.1, 0.12, px) * (1.0 - smoothstep(0.4, 1.4, px));
    g = mix(g, r, on); g = mix(g, vec3(0.42, 0.41, 0.39), kerb * 0.6);
  } else if (m.w == ${Rh}) g = rails(g, a, s, px);
  water = max(water, wet * near);
  return mix(c, g, near);
}
void main() {
  vec3 c = mix(texture(uMap, uMapAt.xy + vUv * uMapAt.zw).rgb, texture(uUp, uUpAt.xy + vUv * uUpAt.zw).rgb, vMorph);
  vec3 n = normalize(vec3(-vSlope.x, 1.0, -vSlope.y)); float d = length(vP);
  vec2 w = uCorner + vUv * uWidth; float px = max(length(dFdx(w)), length(dFdy(w))), town = 0.0, water = 0.0;
  if (uStreetAt.w > 0.5) {
    // it spreads out from under the eye, and goes again before its tile does
    float lie = length(vP.xz); town = smoothstep(0.0, 260.0, uFront - lie + 150.0 * (noise(w * 0.012) - 0.5)) * (1.0 - smoothstep(0.8, 0.98, d / uStreetFar));
    if (town > 0.0) c = mix(c, street(c, uStreetAt.xy + vUv * uStreetAt.z, w, px, water), town);
  }
  // near the ground a pixel of the photograph is a metre or ten: grain of about its own size, gone before it could shimmer
  float near = 1.0 - smoothstep(150.0, 1400.0, d), close = 1.0 - smoothstep(30.0, 260.0, d);
  c *= 1.0 + (1.0 - town) * (near * 0.24 * (noise(w * 0.22) - 0.5) + close * 0.28 * (noise(w * 1.7) - 0.5));
  // the photograph has its own sun in it: ours is laid on lightly
  float sun = max(dot(n, uSun), 0.0) / max(uSun.y, 0.05);
  vec3 lit = c * mix(vec3(0.62, 0.68, 0.80), vec3(1.62, 1.48, 1.26), clamp(sun * 0.72, 0.0, 1.25));
  // the sea, and what lies at its level and is darker than any beach
  float wet = (1.0 - smoothstep(0.2, 1.2, vH)) * (1.0 - smoothstep(0.10, 0.26, max(c.r, c.g * 0.8)));
  wet = max(wet, water * town);
  if (wet > 0.01) {
    vec2 q = w * 0.045; float t = uTime * 0.6, far = 1.0 - smoothstep(600.0, 9000.0, d);
    vec2 r = vec2(noise(q + t * 0.31) - noise(q + 7.7 - t * 0.23), noise(q.yx + 3.1 + t * 0.27) - noise(q.yx - t * 0.19)) * (0.05 + 0.20 * far);
    vec3 m = normalize(vec3(r.x, 1.0, r.y)), v = normalize(vP), b = reflect(v, m); b.y = abs(b.y);
    float f = 0.03 + 0.97 * pow(1.0 - max(dot(-v, m), 0.0), 5.0);
    vec3 sea = mix(vec3(0.012, 0.05, 0.075), c * 0.8, 0.35) + skyAt(b) * min(f, 0.75) + SUNLIGHT * 1.6 * pow(max(dot(b, uSun), 0.0), 240.0);
    lit = mix(lit, sea, wet);
  }
  o = film(air(lit, vP));
}`;class Tb{constructor(t,e,n,s=11e4){this.jobs=t,this.renderer=e,this.streets=n,this.far=s,this.images=new X0(e)}group=new mn;tiles=new Map;index=new ee(wb(),1);images;lately=null;frame=0;asking=0;drawn=0;wanting=0;tile(t,e,n,s){const r=`${t}/${e}/${n}`;let a=this.tiles.get(r);return a||this.tiles.set(r,a={z:t,x:e,y:n,key:r,parent:s,kids:null,mesh:null,data:null,image:null,state:"new",failed:0,used:0,born:0,width:Aa*Math.cos($n((n+.5)/2**t)*Math.PI/180)/2**t,dist:0}),a.used=this.frame,a}update(t,e){this.frame++,this.drawn=0,this.wanting=0;const n=[],s=[],r=2**pc,a=l=>{const h=2**l.z,u=t.k/h,f=ni((l.x+.5)/h-t.mx)*t.k,p=((l.y+.5)/h-t.my)*t.k,g=l.data?Math.max(0,l.data.min-t.alt,t.alt-l.data.max):0;return Math.hypot(Math.max(0,Math.abs(f)-u/2),g,Math.max(0,Math.abs(p)-u/2))},o=l=>{if(l.dist=a(l),l.state!=="here"){l.state==="new"&&e>l.failed&&n.push(l),this.wanting++;return}if(l.z<Td&&l.dist<l.width*Ad){l.kids=[0,1,2,3].map(u=>this.tile(l.z+1,l.x*2+(u&1),l.y*2+(u>>1),l));const h=l.kids.every(u=>u.state==="here");for(const u of l.kids)h?o(u):(u.dist=a(u),u.state==="new"&&e>u.failed&&n.push(u),u.state!=="here"&&this.wanting++);if(h)return}s.push(l)},c=this.far/t.k;for(let l=Math.max(0,Math.floor((t.my-c)*r));l<=Math.min(r-1,Math.floor((t.my+c)*r));l++)for(let h=Math.floor((t.mx-c)*r);h<=Math.floor((t.mx+c)*r);h++)o(this.tile(pc,(h%r+r)%r,l,null));n.sort((l,h)=>l.z-h.z||l.dist-h.dist);for(const l of n){if(this.asking>=10)break;this.load(l,e)}for(const l of this.tiles.values())l.mesh&&(l.mesh.visible=!1);for(const l of s){const h=l.mesh,u=h.material.uniforms;h.visible=!0,this.drawn++,l.born||(l.born=e),t.place(h,{mx:l.x/2**l.z,my:l.y/2**l.z,alt:0,k:Aa*Math.cos($n((l.y+.5)/2**l.z)*Math.PI/180)}),u.uEyeSplit.value=l.parent?l.parent.width*Ad:1e9;const f=l.z>=14?this.streets.of(l.z,l.x,l.y):null;f?(u.uField.value=f.field,u.uMean.value=f.mean,u.uStreetAt.value.set(f.at[0],f.at[1],f.at[2],1),u.uFront.value=f.front):u.uStreetAt.value.w=0,u.uFresh.value=l.parent?Math.max(0,1-(e-l.born)/.7):0}if(this.frame%60===0)for(const l of this.tiles.values())l.used<this.frame-400&&l.state!=="asked"&&this.drop(l)}async load(t,e){t.state="asked",this.asking++;try{const[n,s]=await Promise.all([this.jobs.ask({do:"ground",z:t.z,x:t.x,y:t.y}),this.images.get(t.z,t.x,t.y)]);t.data=n.ground,t.image=s;const r=new be;r.setAttribute("vert",new ee(t.data.vert,4)),r.setAttribute("slope",new ee(t.data.slope,2)),r.setIndex(this.index),r.boundingSphere=new Js(new V(t.width/2,(t.data.min+t.data.max)/2-300,t.width/2),Math.hypot(t.width*.75,(t.data.max-t.data.min)/2+400));const a=t.parent?.image??s,o=t.parent?[(t.x&1)/2,(t.y&1)/2,.5]:[0,0,1],c=s.at(t.z,t.x,t.y),l=t.parent?a.at(t.parent.z,t.parent.x,t.parent.y):c,h=new on({glslVersion:Xe,vertexShader:Sb,fragmentShader:Eb,uniforms:{...ln,uGold:this.streets.gold,uStreetFar:this.streets.reach,uField:{value:this.streets.none},uMean:{value:this.streets.none},uStreetAt:{value:new le(0,0,1,0)},uFront:{value:0},uWidth:{value:t.width},uEyeSplit:{value:1e9},uFresh:{value:1},uCorner:{value:new qt(t.x%64*t.width,t.y%64*t.width)},uMap:{value:s.tex},uUp:{value:a.tex},uMapAt:{value:new le(c[0],c[1],c[2],c[2])},uUpAt:{value:new le(l[0]+o[0]*l[2],l[1]+o[1]*l[2],l[2]*o[2],l[2]*o[2])}}});t.mesh=new jt(r,h),t.mesh.visible=!1,t.mesh.renderOrder=-1,this.group.add(t.mesh),t.state="here",t.born=0}catch(n){t.state="new",t.failed=e+4,console.warn(`ground ${t.key}:`,n.message)}finally{this.asking--}}drop(t){for(const e of t.kids??[])if(this.tiles.has(e.key))return;t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose()),t.image&&this.images.release(t.image),this.tiles.delete(t.key)}heightAt(t,e){const n=Ge(t),s=Ve(e),r=this.lately;if(r&&r.frame===this.frame){const a=2**r.t.z,o=n*a-r.t.x,c=s*a-r.t.y;if(o>=0&&c>=0&&o<1&&c<1)return Ed(r.t.data.h,o,c)}for(let a=Td;a>=pc;a--){const o=2**a,c=Math.floor(n*o),l=Math.floor(s*o),h=this.tiles.get(`${a}/${c}/${l}`);if(h?.data)return this.lately={t:h,frame:this.frame},Ed(h.data.h,n*o-c,s*o-l)}return-1/0}ready(t,e,n=14){const s=2**n;return!!this.tiles.get(`${n}/${Math.floor(Ge(t)*s)}/${Math.floor(Ve(e)*s)}`)?.data}}class Ab{n=0;open=new Map;w;constructor(){this.w=[0,1,2].map(()=>{const t=new Worker(new URL(""+new URL("worker-7j6azBWh.js",import.meta.url).href,import.meta.url),{type:"module"});return t.onmessage=e=>{const n=this.open.get(e.data.n);this.open.delete(e.data.n),e.data.error?n?.no(new Error(e.data.error)):n?.ok(e.data)},t.onerror=e=>console.error("worker:",e.message),t})}ask(t){const e=++this.n;return new Promise((n,s)=>{this.open.set(e,{ok:n,no:s}),this.w[t.do==="ground"?0:t.do==="street"?2:1].postMessage({...t,n:e})})}}const bo=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Rb=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]];function Cb(i){const t=i.p,e=i.n,n=t.length/3/e,s=[],r=[],a=[];for(let l=0;l<t.length;l+=3)s.push([t[l],t[l+1],t[l+2]]),r.push([0,0,0]);const o=(l,h,u)=>{const f=Rb(bo(s[h],s[l]),bo(s[u],s[l]));if(!(Math.sqrt(f[0]*f[0]+f[1]*f[1]+f[2]*f[2])<1e-5)){a.push([l,h,u]);for(const p of[l,h,u])for(let g=0;g<3;g++)r[p][g]+=f[g]}};for(let l=0;l+1<n;l++)for(let h=0;h+1<e;h++){const u=l*e+h,f=u+1,p=u+e+1,g=u+e,v=Math.hypot(...bo(s[u],s[p])),m=Math.hypot(...bo(s[f],s[g]));v<=m?(o(u,f,p),o(u,p,g)):(o(u,f,g),o(f,p,g))}const c=new Map;return s.forEach((l,h)=>{const u=l.map(p=>Math.round(p*1e3)).join(),f=c.get(u);if(f)for(let p=0;p<3;p++)f[p]+=r[h][p];else c.set(u,[...r[h]])}),s.forEach((l,h)=>{const u=c.get(l.map(p=>Math.round(p*1e3)).join()),f=Math.sqrt(u[0]*u[0]+u[1]*u[1]+u[2]*u[2])||1;r[h]=[u[0]/f,u[1]/f,u[2]/f]}),{n:e,m:n,at:s,nr:r,tris:a}}function Pb(i,t,e,n,s,r){const a=s[0]-n[0],o=s[1]-n[1],c=s[2]-n[2],l=r[0]-n[0],h=r[1]-n[1],u=r[2]-n[2],f=i-n[0],p=t-n[1],g=e-n[2],v=a*f+o*p+c*g,m=l*f+h*p+u*g,d=(N,z)=>{const k=f-a*N-l*z,W=p-o*N-h*z,q=g-c*N-u*z;return k*k+W*W+q*q};if(v<=0&&m<=0)return d(0,0);const y=i-s[0],x=t-s[1],_=e-s[2],w=a*y+o*x+c*_,S=l*y+h*x+u*_;if(w>=0&&S<=w)return d(1,0);const T=v*S-w*m;if(T<=0&&v>=0&&w<=0)return d(v/(v-w),0);const A=i-r[0],b=t-r[1],M=e-r[2],C=a*A+o*b+c*M,P=l*A+h*b+u*M;if(P>=0&&C<=P)return d(0,1);const I=C*m-v*P;if(I<=0&&m>=0&&P<=0)return d(0,m/(m-P));const F=w*P-C*S;if(F<=0&&S-w>=0&&C-P>=0){const N=(S-w)/(S-w+(C-P));return d(1-N,N)}const B=1/(F+I+T);return d(I*B,T*B)}function Lb(i){const t=Cb(i),e=i.hz??.2,n=[1/0,1/0,1/0,-1/0,-1/0,-1/0],s=[];for(let r=0;r<t.tris.length;r+=6){const a=t.tris.slice(r,r+6).map(([c,l,h])=>[t.at[c],t.at[l],t.at[h]]),o=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const c of a)for(const l of c)for(let h=0;h<3;h++)o[h]=Math.min(o[h],l[h]-e),o[h+3]=Math.max(o[h+3],l[h]+e);for(let c=0;c<3;c++)n[c]=Math.min(n[c],o[c]),n[c+3]=Math.max(n[c+3],o[c+3]);s.push({bb:o,t:a})}return{bb:n,d:(r,a,o)=>{let c=1/0;for(const l of s){const h=l.bb,u=Math.max(h[0]-r,r-h[3],0),f=Math.max(h[1]-a,a-h[4],0),p=Math.max(h[2]-o,o-h[5],0);if(!(u*u+f*f+p*p>c))for(const[g,v,m]of l.t){const d=Pb(r,a,o,g,v,m);d<c&&(c=d)}}return Math.sqrt(c)-e}}}const Rd=new WeakMap;function Db(i){return i.mesh==="prims"?.03:Math.max(.03,i.res/2)}const ep=2;function Ch(i,t,e,n){const s=Math.abs(i)-e,r=Math.abs(t)-n,a=s>0?s:0,o=r>0?r:0;return Math.sqrt(a*a+o*o)+Math.min(Math.max(s,r),0)}function np(i,t,e,n){const s=Math.hypot(i/e,t/n),r=Math.hypot(i/(e*e),t/(n*n));return r<1e-9?-Math.min(e,n):s*(s-1)/r}function Ib(i,t,e){const n=Math.sqrt(3);let s=Math.abs(i)-e,r=t+e/n;if(s+n*r>0){const a=(s-n*r)/2,o=(-n*s-r)/2;s=a,r=o}return s-=Math.min(Math.max(s,-2*e),0),-Math.sqrt(s*s+r*r)*Math.sign(r)}function Cd(i,t,e,n){let s=1/0,r=!1;for(let a=0,o=t-1;a<t;o=a++){const c=i[o*2],l=i[o*2+1],h=i[a*2],u=i[a*2+1],f=h-c,p=u-l,g=e-c,v=n-l,m=Math.max(0,Math.min(1,(g*f+v*p)/(f*f+p*p||1))),d=g-f*m,y=v-p*m,x=d*d+y*y;x<s&&(s=x),l>n!=u>n&&e<f*(n-l)/(p||1e-12)+c&&(r=!r)}return r?-Math.sqrt(s):Math.sqrt(s)}const Ub=i=>{const t=Math.min(1,Math.abs(i));return t*t*Math.sqrt(t)};function Pd(i,t,e,n){const s=2*Math.PI/n,r=Math.sqrt(i*i+t*t);let a=Math.atan2(t,i);a-=s*Math.floor(a/s)+s/2;const o=r*Math.sin(a),c=r*Math.cos(a);return{d:c-e*Math.cos(s/2),t:c>1e-6?o/(c*Math.tan(s/2)):0}}function kb(i,t,e,n,s,r){const a=i.yaw??0,o=Math.cos(a),c=Math.sin(a),l=i.lift,h=i.s==="round",u=i.n??0;if(a)for(let m=0;m<e;m++){const d=t[m*5+1],y=t[m*5+2],x=t[m*5+3],_=t[m*5+4],w=h?Math.max(x,_):Math.abs(o)*x+Math.abs(c)*_,S=h?w:Math.abs(c)*x+Math.abs(o)*_;s=m?[Math.min(s[0],d-w),Math.min(s[1],y-S),s[2],Math.max(s[3],d+w),Math.max(s[4],y+S),s[5]]:[d-w,y-S,s[2],d+w,y+S,s[5]]}if(l)for(let m=0;m<e;m++)s=[s[0],s[1],s[2],s[3],s[4],Math.max(s[5],t[m*5]+l[m])];const f=t[0],p=t[(e-1)*5],g=m=>{let d=0;for(;d+2<e&&m>t[(d+1)*5];)d++;return[d,Math.min(1,Math.max(0,(m-t[d*5])/Math.max(1e-6,t[(d+1)*5]-t[d*5])))]},v=(m,d)=>{let y=f+d*l[0];if(m<=y)return m-d*l[0];for(let x=0;x+1<e;x++){const _=t[x*5],w=t[(x+1)*5],S=w+d*l[x+1];if(m<=S&&S>y)return _+(w-_)*(m-y)/(S-y);y=S}return m-d*l[e-1]};return{sub:i.sub===1,k:i.k??0,look:i.look??0,bb:r(s),d:(m,d,y)=>{let x=l?v(y,1):y;for(let _=l?0:4;;_++){const[w,S]=g(x),T=N=>t[w*5+N]+(t[(w+1)*5+N]-t[w*5+N])*S,A=m-T(1),b=d-T(2),M=T(3),C=T(4),P=o*A+c*b,I=-c*A+o*b;if(_<4){const N=Math.abs(P)/Math.max(.001,M),z=Math.abs(I)/Math.max(.001,C),k=u?Pd(P,I*M/Math.max(.001,C),M,u):null,W=Ub(k?k.t:Math.max(N,z)>1e-6?Math.min(N,z)/Math.max(N,z):0),q=k?1+k.d/Math.max(.001,M*Math.cos(Math.PI/u)):Math.max(N,z);x=v(y,W*Math.min(1,Math.max(0,q)));continue}const F=u&&u<16?Pd(P,I*M/Math.max(.001,C),M,u).d*Math.min(1,C/Math.max(.001,M)):h?np(P,I,M,C):Ch(P,I,M,C),B=da(F*n[w],Math.max(f-x,x-p));return B>0&&n[w]<.5?Math.max(B,Rr(s,m,d,y)):B}}}}function da(i,t){return t>0?i>0?Math.sqrt(i*i+t*t):t:i>t?i:t}function Nb(i){const t=Fb(i),e=i.cut;if(!e?.length)return t;const n=t.d;let s=t.bb[5];for(const[r,a,o,c]of e)o>.05&&(s=Math.min(s,(c-Math.min(r*t.bb[0],r*t.bb[3])-Math.min(a*t.bb[1],a*t.bb[4]))/o));return{...t,bb:[t.bb[0],t.bb[1],t.bb[2],t.bb[3],t.bb[4],Math.max(t.bb[2],s)],d:(r,a,o)=>{let c=n(r,a,o);for(let l=0;l<e.length;l++){const h=e[l],u=h[0]*r+h[1]*a+h[2]*o-h[3];u>c&&(c=u)}return c}}}function Fb(i){const t=i.k??0,e=i.look??0,n=i.sub===1,s=i.round??0,r=x=>[x[0]-t,x[1]-t,x[2]-t,x[3]+t,x[4]+t,x[5]+t];if(i.t==="box"){const[x,_,w]=i.c,[S,T,A]=i.e,b=i.yaw??0,M=Math.cos(b),C=Math.sin(b),P=Math.abs(M)*S+Math.abs(C)*T,I=Math.abs(C)*S+Math.abs(M)*T;return{sub:n,k:t,look:e,bb:r([x-P,_-I,w-A,x+P,_+I,w+A]),d:(F,B,N)=>{const z=F-x,k=B-_,W=M*z+C*k,q=-C*z+M*k,J=Math.abs(W)-S,ut=Math.abs(q)-T,ht=Math.abs(N-w)-A;return Math.hypot(Math.max(J,0),Math.max(ut,0),Math.max(ht,0))+Math.min(Math.max(J,ut,ht),0)}}}if(i.t==="patch"){const x=Lb(i);return{sub:n,k:t,look:e,bb:r(x.bb),d:x.d}}if(i.t==="slab"){const[x,_,w]=i.c,[S,T,A]=i.e,b=i.a,M=Math.hypot(b[0],b[1],b[2])||1,C=i.roll??0,P=[b[0]/M,b[1]/M,b[2]/M];let I=[-P[1],P[0],0];const F=Math.hypot(I[0],I[1]);I=F<1e-6?[0,1,0]:[I[0]/F,I[1]/F,0];const B=[P[1]*I[2]-P[2]*I[1],P[2]*I[0]-P[0]*I[2],P[0]*I[1]-P[1]*I[0]],N=Math.cos(C),z=Math.sin(C),k=[0,1,2].map(J=>N*I[J]+z*B[J]),W=[0,1,2].map(J=>-z*I[J]+N*B[J]),q=[0,1,2].map(J=>Math.abs(P[J])*S+Math.abs(k[J])*T+Math.abs(W[J])*A);return{sub:n,k:t,look:e,bb:r([x-q[0],_-q[1],w-q[2],x+q[0],_+q[1],w+q[2]]),d:(J,ut,ht)=>{const Pt=J-x,_t=ut-_,Y=ht-w,Q=Math.abs(Pt*P[0]+_t*P[1]+Y*P[2])-S,dt=Math.abs(Pt*k[0]+_t*k[1]+Y*k[2])-T,Tt=Math.abs(Pt*W[0]+_t*W[1]+Y*W[2])-A;return Math.hypot(Math.max(Q,0),Math.max(dt,0),Math.max(Tt,0))+Math.min(Math.max(Q,dt,Tt),0)}}}if(i.t==="ell"){const[x,_,w]=i.c,[S,T,A]=i.e;return{sub:n,k:t,look:e,bb:r([x-S,_-T,w-A,x+S,_+T,w+A]),d:(b,M,C)=>{const P=b-x,I=M-_,F=C-w,B=Math.hypot(P/S,I/T,F/A),N=Math.hypot(P/(S*S),I/(T*T),F/(A*A));return N<1e-9?-Math.min(S,T,A):B*(B-1)/N}}}if(i.t==="loft"){const x=i.p,_=x.length/5;let w=[1/0,1/0,x[0],-1/0,-1/0,x[(_-1)*5]];for(let b=0;b<_;b++){const M=x[b*5+1],C=x[b*5+2],P=x[b*5+3],I=x[b*5+4];w=[Math.min(w[0],M-P),Math.min(w[1],C-I),w[2],Math.max(w[3],M+P),Math.max(w[4],C+I),w[5]]}const S=[];for(let b=0;b+1<_;b++){const M=Math.max(1e-6,x[(b+1)*5]-x[b*5]);let C=0;for(const[P,I]of[[1,3],[2,4]]){const F=x[b*5+P]-x[b*5+I],B=x[(b+1)*5+P]-x[(b+1)*5+I],N=x[b*5+P]+x[b*5+I],z=x[(b+1)*5+P]+x[(b+1)*5+I];C=Math.max(C,Math.abs(B-F)/M,Math.abs(z-N)/M)}S.push(1/Math.sqrt(1+C*C))}const T=x[0],A=x[(_-1)*5];return i.lift||i.n||i.yaw?kb(i,x,_,S,w,r):{sub:n,k:t,look:e,bb:r(w),d:(b,M,C)=>{let P=0;for(;P+2<_&&C>x[(P+1)*5];)P++;const I=x[P*5],F=x[(P+1)*5],B=Math.min(1,Math.max(0,(C-I)/Math.max(1e-6,F-I))),N=ht=>x[P*5+ht]+(x[(P+1)*5+ht]-x[P*5+ht])*B,z=b-N(1),k=M-N(2),W=N(3),q=N(4),J=(i.s==="round"?np(z,k,W,q):Ch(z,k,W-s,q-s)-s)*S[P],ut=da(J,Math.max(T-C,C-A));return ut>0&&S[P]<.5?Math.max(ut,Rr(w,b,M,C)):ut}}}if(i.t==="prism"){const x=i.p,_=x.length/2,[w,S]=i.z;let T=[1/0,1/0,w,-1/0,-1/0,S];for(let b=0;b<_;b++)T=[Math.min(T[0],x[b*2]),Math.min(T[1],x[b*2+1]),w,Math.max(T[3],x[b*2]),Math.max(T[4],x[b*2+1]),S];const A=i.q;if(A){let b=0;for(let P=0;P<_;P++)T=[Math.min(T[0],A[P*2]),Math.min(T[1],A[P*2+1]),w,Math.max(T[3],A[P*2]),Math.max(T[4],A[P*2+1]),S];for(let P=0,I=_-1;P<_;I=P++)for(const F of[x,A]){const B=F[P*2]-F[I*2],N=F[P*2+1]-F[I*2+1],z=Math.hypot(B,N);if(!(z<1e-6))for(const k of[P,I])b=Math.max(b,Math.abs((A[k*2]-x[k*2])*N-(A[k*2+1]-x[k*2+1])*B)/z/Math.max(1e-6,S-w))}const M=1/Math.sqrt(1+b*b),C=new Float64Array(_*2);return{sub:n,k:t,look:e,bb:r(T),d:(P,I,F)=>{const B=Math.min(1,Math.max(0,(F-w)/(S-w)));for(let z=0;z<_*2;z++)C[z]=x[z]+(A[z]-x[z])*B;const N=da(Cd(C,_,P,I)*M,Math.max(w-F,F-S));return N>0&&M<.5?Math.max(N,Rr(T,P,I,F)):N}}}return{sub:n,k:t,look:e,bb:r(T),d:(b,M,C)=>da(Cd(x,_,b,M),Math.max(w-C,C-S))}}const a=i.p,o=a.length/4,c=i.s??"square",l=i.hz??0,h=i.frame==="local",u=x=>c==="rect"?Math.hypot(x,l):x*(c==="square"?1.42:c==="tri"?1.16:1);let f=a[(o-1)*4]-a[0],p=a[(o-1)*4+1]-a[1],g=Math.hypot(f,p);g<1e-6&&(f=1,p=0,g=1);const v=[p/g,-f/g,0],m=[];for(let x=0;x+1<o;x++){const _=a[x*4],w=a[x*4+1],S=a[x*4+2],T=a[x*4+4]-_,A=a[x*4+5]-w,b=a[x*4+6]-S,M=Math.hypot(T,A,b);if(M<1e-6)continue;const C=T/M,P=A/M,I=b/M,F=Math.hypot(C,P),B=h&&F>.001?[P/F,-C/F,0]:v,N=B[0]*C+B[1]*P;let z=[B[0]-N*C,B[1]-N*P,-N*I];const k=Math.hypot(z[0],z[1],z[2])||1;z=z.map(q=>q/k);const W=[z[1]*I-z[2]*P,z[2]*C-z[0]*I,z[0]*P-z[1]*C];m.push({ax:_,ay:w,az:S,tx:C,ty:P,tz:I,len:M,ra:a[x*4+3],rb:a[x*4+7],s1:z,s2:W,e0:0,e1:0,bb:[0,0,0,0,0,0]})}for(let x=0;x+1<m.length;x++){const _=m[x],w=m[x+1],S=Math.max(-1,Math.min(1,_.tx*w.tx+_.ty*w.ty+_.tz*w.tz)),T=Math.acos(S)/2,A=u(_.rb)*Math.tan(Math.min(T,1.2));_.e1=A,w.e0=A}for(const x of m){const _=u(Math.max(x.ra,x.rb)),w=x.ax+x.tx*(x.len+x.e1),S=x.ay+x.ty*(x.len+x.e1),T=x.az+x.tz*(x.len+x.e1),A=x.ax-x.tx*x.e0,b=x.ay-x.ty*x.e0,M=x.az-x.tz*x.e0;x.bb=[Math.min(A,w)-_,Math.min(b,S)-_,Math.min(M,T)-_,Math.max(A,w)+_,Math.max(b,S)+_,Math.max(M,T)+_]}let d=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let x=0;x<o;x++){const _=u(a[x*4+3]);d=[Math.min(d[0],a[x*4]-_),Math.min(d[1],a[x*4+1]-_),Math.min(d[2],a[x*4+2]-_),Math.max(d[3],a[x*4]+_),Math.max(d[4],a[x*4+1]+_),Math.max(d[5],a[x*4+2]+_)]}for(const x of m)for(let _=0;_<3;_++)d[_]=Math.min(d[_],x.bb[_]),d[_+3]=Math.max(d[_+3],x.bb[_+3]);const y=[];for(let x=0;x<m.length;x+=8){const _=m.slice(x,x+8),w=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const S of _)for(let T=0;T<3;T++)w[T]=Math.min(w[T],S.bb[T]),w[T+3]=Math.max(w[T+3],S.bb[T+3]);y.push({bb:w,segs:_})}return{sub:n,k:t,look:e,bb:r(d),d:(x,_,w)=>{let S=1/0;for(let T=0;T<y.length;T++){const A=y[T];if(!(Rr(A.bb,x,_,w)>=S))for(let b=0;b<A.segs.length;b++){const M=A.segs[b];if(S<1e9&&Rr(M.bb,x,_,w)>=S)continue;const C=x-M.ax,P=_-M.ay,I=w-M.az,F=C*M.tx+P*M.ty+I*M.tz,B=Math.min(1,Math.max(0,F/M.len)),N=M.ra+(M.rb-M.ra)*B;let z;if(c==="round"){const k=C-M.tx*B*M.len,W=P-M.ty*B*M.len,q=I-M.tz*B*M.len;z=Math.sqrt(k*k+W*W+q*q)-N}else{const k=C*M.s1[0]+P*M.s1[1]+I*M.s1[2],W=C*M.s2[0]+P*M.s2[1]+I*M.s2[2],q=(c==="tri"?Ib(k,W,N-s*1.732):Ch(k,W,N-s,(c==="rect"?l:N)-s))-s;z=da(q,Math.max(-F-M.e0,F-M.len-M.e1))}z<S&&(S=z)}}return S}}}function ip(i){let t=Rd.get(i);if(t)return t;const e=i.prims.map(Nb),n=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const o of e)if(!o.sub)for(let c=0;c<3;c++)n[c]=Math.min(n[c],o.bb[c]),n[c+3]=Math.max(n[c+3],o.bb[c+3]);n[2]=Math.max(n[2],-ep);const s=i.clip,r=i.whole?[...i.whole]:[...n];let a;if(s){const o=Db(i);a=[s[0]-o,s[1]-o,s[2]+o,s[3]+o],n[0]=Math.max(n[0],a[0]),n[1]=Math.max(n[1],a[1]),n[3]=Math.min(n[3],a[2]),n[4]=Math.min(n[4],a[3])}return t={prims:e,bb:n,exact:i.prims.every(o=>o.t!=="ell"&&!o.lift&&!(o.t!=="tube"&&o.k)),...s?{clip:s,draw:a,whole:r}:{}},Rd.set(i,t),t}function Rr(i,t,e,n){const s=i[0]-t>0?i[0]-t:t-i[3]>0?t-i[3]:0,r=i[1]-e>0?i[1]-e:e-i[4]>0?e-i[4]:0,a=i[2]-n>0?i[2]-n:n-i[5]>0?n-i[5]:0;return Math.sqrt(s*s+r*r+a*a)}function Ob(i,t,e,n,s){const r=zb(i,t,e,n),a=i.draw;return a?Math.max(r,a[0]-t,t-a[2],a[1]-e,e-a[3]):r}function zb(i,t,e,n,s){let r=1e9;for(const a of i.prims){const o=Rr(a.bb,t,e,n);if(a.sub){if(o>Math.abs(r)+a.k)continue;const l=-a.d(t,e,n);if(a.k>0){const h=Math.max(a.k-Math.abs(r-l),0)/a.k;r=Math.max(r,l)+h*h*a.k/4}else r=Math.max(r,l);continue}if(o>r+a.k)continue;const c=a.d(t,e,n);if(a.k>0){const l=Math.max(a.k-Math.abs(r-c),0)/a.k;r=Math.min(r,c)-l*l*a.k/4}else r=Math.min(r,c)}return Math.max(r,-(n+ep))}function Bb(i,t,e){const n=t-i.x,s=e-i.y,r=Math.cos(i.yaw),a=Math.sin(i.yaw);return[n*r+s*a,-n*a+s*r]}function Hb(i,t,e,n){const s=ip(i),[r,a]=Bb(i,t,e);return r<s.bb[0]||a<s.bb[1]||n<0||r>s.bb[3]||a>s.bb[4]||n>s.bb[5]?!1:Ob(s,r,a,n)<0}const Gb=i=>({...i,x:0,y:0,yaw:i.yaw*Math.PI/180}),Vb=[...["localhost","127.0.0.1"].includes(globalThis.location?.hostname??"")?["/landmarks/"]:[],"https://chaboud.github.io/pewpew-play/strollzilla/landmarks/"],mc=9e3,Wb=Kt+Yn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uUp, uTall; in vec3 position; in vec3 normal; in vec4 color; out vec3 vP, vN, vW; out vec4 vC;
void main() { vec3 q = position; vec4 p = modelMatrix * vec4(q.x, q.y - (1.0 - uUp) * uTall, q.z, 1.0); vP = bend(p.xyz); vN = normal; vW = position; vC = color; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,$b=Kt+xn+Ba+`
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
}`;class qb{constructor(t,e){this.jobs=t,this.heightAt=e}group=new mn;cells=new Map;stands=new Map;mat=()=>new on({glslVersion:Xe,vertexShader:Wb,fragmentShader:$b,side:Oe,uniforms:{...ln,uUp:{value:0},uTall:{value:0}}});near=[];nearKey="";asking=0;async read(t){for(const e of Vb)try{const n=await fetch(e+t);if(n.ok&&n.headers.get("content-type")?.includes("json"))return await n.json()}catch{}return null}cell(t,e){const n=`${t}_${e}`;let s=this.cells.get(n);return s||this.cells.set(n,s=this.read(`near/${n}.json`).then(r=>r??[])),s}around(t,e,n){const s=[];for(let r=Math.floor((e-n)/2);r<=Math.floor((e+n)/2);r++)for(let a=Math.floor((t-n)/2);a<=Math.floor((t+n)/2);a++)s.push(this.cell(a,r));return s}async regions(t,e,n,s){const r=(await Promise.all(this.around(qi((t+n)/2),$n((e+s)/2),.05))).flat(),a=[];for(const o of r){const c=o.region?.map(([l,h])=>[Ge(l),Ve(h)]);c?.some(([l,h])=>l>t-2e-5&&l<n+2e-5&&h>e-2e-5&&h<s+2e-5)&&a.push(c)}return a}update(t,e,n){const s=`${Math.floor(t.at.lon*20)}/${Math.floor(t.at.lat*20)}`;s!==this.nearKey&&(this.nearKey=s,Promise.all(this.around(t.at.lon,t.at.lat,.15)).then(a=>{this.near=a.flat()}));for(const a of this.near){if(this.stands.has(a.id))continue;Math.hypot(ni(Ge(a.lon)-t.mx),Ve(a.lat)-t.my)*t.k<mc&&this.stands.set(a.id,{e:a,def:null,lm:null,mesh:null,anchor:Sr({lon:a.lon,lat:a.lat,alt:0}),based:!1,reach:0,base:0,asked:!1,failed:0})}const r=[...this.stands.values()].map(a=>({s:a,d:Math.hypot(ni(a.anchor.mx-t.mx),a.anchor.my-t.my)*t.k})).sort((a,o)=>a.d-o.d);for(const{s:a,d:o}of r){if(!a.mesh){o>mc*1.3?this.stands.delete(a.e.id):!a.asked&&e>a.failed&&this.asking<3&&this.load(a,e);continue}if(o>mc*1.3){this.group.remove(a.mesh),a.mesh.geometry.dispose(),a.mesh.material.dispose(),this.stands.delete(a.e.id);continue}const c=a.mesh.material.uniforms;if(!a.based){const l=this.heightAt(a.e.lon,a.e.lat);l>-1/0&&(a.base=a.base?a.base+(l-a.base)*Math.min(1,n*3):l,a.anchor.alt=a.base)}c.uUp.value=Math.min(1,c.uUp.value+n/1.2),a.mesh.visible=!0,t.place(a.mesh,a.anchor)}}async load(t,e){t.asked=!0,this.asking++;try{const n=await this.read(`${t.e.id}.json`);if(!n)throw new Error("not in the store");const s=(await this.jobs.ask({do:"landmark",def:n})).landmark,r=new be,a=this.mat();r.setAttribute("position",new ee(s.pos,3)),r.setAttribute("normal",new ee(s.nrm,3,!0)),r.setAttribute("color",new ee(s.col,4,!0)),r.setIndex(new ee(s.idx,1)),r.computeBoundingSphere(),a.uniforms.uTall.value=n.h,t.def=n,t.based=s.based,t.reach=s.reach,t.base=n.base??0,t.lm=Gb(n),ip(t.lm),t.mesh=new jt(r,a),t.mesh.visible=!1,this.group.add(t.mesh)}catch(n){t.failed=e+20,console.warn(`landmark ${t.e.id}:`,n.message)}finally{t.asked=!1,this.asking--}}at(t){for(const e of this.stands.values()){if(!e.lm||!e.def)continue;const n=De({lon:e.e.lon,lat:e.e.lat,alt:e.base},t);if(!(Math.hypot(...n)>e.reach+5)&&Hb(e.lm,n[0],-n[2],n[1]))return{id:e.def.id,name:e.def.name}}return null}get count(){let t=0;for(const e of this.stands.values())e.mesh&&t++;return t}get waiting(){let t=0;for(const e of this.stands.values())e.asked&&t++;return t}}const Xb=32,bn=300,Ld=2600,_r=31,Dd=bn/(_r-1);function Yb(i,t,e,n){const s=e*bn,r=n*bn,a=l=>t.mx+l/t.k,o=l=>t.my-l/t.k,c=new Float32Array(_r*_r);for(let l=0;l<_r;l++)for(let h=0;h<_r;h++)c[l*_r+h]=i.ground(a(s+h*Dd),o(r+l*Dd));return{i:e,j:n,h:c,blocks:i.blocks(a(s),o(r+bn),a(s+bn),o(r))}}const Id=14,Kb=4,jb=Kt+Yn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uCell; uniform vec3 uL, uB; uniform vec2 uYaw, uBYaw; uniform vec4 uWall;
in vec4 face; out vec3 vP, vN, vW, vF; flat out float vOut;
const vec3 AT[24] = vec3[24](vec3(1,0,0),vec3(1,1,0),vec3(1,1,1),vec3(1,0,1), vec3(0,1,0),vec3(0,0,0),vec3(0,0,1),vec3(0,1,1), vec3(1,1,0),vec3(0,1,0),vec3(0,1,1),vec3(1,1,1),
  vec3(0,0,0),vec3(1,0,0),vec3(1,0,1),vec3(0,0,1), vec3(0,0,1),vec3(1,0,1),vec3(1,1,1),vec3(0,1,1), vec3(0,1,0),vec3(1,1,0),vec3(1,0,0),vec3(0,0,0));
const vec3 DIR[6] = vec3[6](vec3(1,0,0),vec3(-1,0,0),vec3(0,1,0),vec3(0,-1,0),vec3(0,0,1),vec3(0,0,-1));
vec3 turn(vec3 p, vec2 y) { return vec3(p.x * y.x - p.y * y.y, p.x * y.y + p.y * y.x, p.z); }
void main() {
  int f = int(face.w + 0.5), d = f & 7; vOut = f > 7 ? 1.0 : 0.0;
  vec3 l = uL + (face.xyz + AT[d * 4 + gl_VertexID]) * uCell, at = turn(l, uYaw), was = uB + turn(l, uBYaw), n = turn(DIR[d], uYaw), m = turn(DIR[d], uBYaw);
  vec4 p = modelMatrix * vec4(at.x, at.z, -at.y, 1.0);
  vP = bend(p.xyz); vN = mat3(modelMatrix) * vec3(n.x, n.z, -n.y); vF = vec3(m.x, m.z, -m.y);
  vW = vec3(uWall.x + was.x * uWall.z, was.z - uWall.w, uWall.y - was.y * uWall.z);
  gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
}`,Zb=Kt+xn+Ba+`
in vec3 vP, vN, vW, vF; flat in float vOut; uniform vec4 uPaint; out vec4 o;
void main() {
  vec3 n = normalize(vN), f = normalize(vF); float px = length(vP) * 0.0011 + 0.25 * max(length(dFdx(vP)), length(dFdy(vP)));
  vec3 c = vOut > 0.5 ? facade(vW, f, n, normalize(vP), uPaint.rgb, uPaint.w, px) : inside(vW, n);
  o = film(air(c, vP));
}`,Jb=Kt+Yn+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position; in vec3 normal; in vec4 wall; out vec3 vP, vN, vW; out float vOut;
void main() { vP = bend((modelMatrix * vec4(position, 1.0)).xyz); vN = mat3(modelMatrix) * normal; vW = wall.xyz; vOut = wall.w; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,Qb=Kt+xn+`
in vec3 vP, vN, vW; in float vOut; out vec4 o;
void main() {
  if (vOut < 0.12) discard;
  vec3 n = normalize(vN); float a = noise(vW.xz * 1.1), b = noise(vW.xz * 3.7 + 9.0);
  n = normalize(n + 0.5 * vec3(noise(vW.xz * 2.3) - 0.5, 0.0, noise(vW.zx * 2.3 + 5.0) - 0.5));
  o = film(air(mix(vec3(0.30, 0.27, 0.24), vec3(0.52, 0.47, 0.41), a) * (0.6 + 0.7 * b) * light(n), vP));
}`,Ud=new ee(new Uint16Array([0,1,2,0,2,3]),1),tw=(()=>{const i=Xb+1,t=[];for(let e=0;e<i-1;e++)for(let n=0;n<i-1;n++){const s=e*i+n;t.push(s,s+1,s+i+1,s,s+i+1,s+i)}return new ee(Uint16Array.from(t),1)})();class ew{constructor(t,e){this.site=t,this.cities=e,this.worker.onmessage=n=>{this.out--,n.data.run===this.run&&this.answer(n.data),this.waiting.splice(0).forEach(s=>s())},this.worker.onerror=n=>console.error("wreck:",n.message),this.group.visible=!1}group=new mn;mat=new on({glslVersion:Xe,vertexShader:jb,fragmentShader:Zb,uniforms:{...ln,uCell:{value:1},uL:{value:new V},uB:{value:new V},uYaw:{value:new qt(1,0)},uBYaw:{value:new qt(1,0)},uWall:{value:new le},uPaint:{value:new le}}});heap=new on({glslVersion:Xe,vertexShader:Jb,fragmentShader:Qb,uniforms:{...ln}});grids=new Map;pieces=new Map;heaps=new Map;standing=new Map;poses=new Map;bursts=[];worker=new Worker(new URL(""+new URL("wreck.worker-COkOrWfY.js",import.meta.url).href,import.meta.url),{type:"module"});frame=null;run=0;sent=new Set;queue=[];out=0;owed=0;idle=0;struck=!1;heard={felled:0,landed:[]};busy=!1;ms=0;waiting=[];tell(t){this.worker.postMessage(t)}here(t){const e=this.frame;return[ni(Ge(t.lon)-e.mx)*e.k,-(Ve(t.lat)-e.my)*e.k,t.alt]}geo(t,e,n){const s=this.frame;return{lon:qi(s.mx+t/s.k),lat:$n(s.my-e/s.k),alt:n}}left(t){if(!this.frame)return!1;const e=this.here(t);return Math.hypot(e[0],e[1])>Ld}open(t){this.frame={mx:Ge(t.lon),my:Ve(t.lat),k:Qs(t.lat)},this.run++,this.sent.clear(),this.queue.length=0,this.busy=!1,this.owed=0,this.tell({do:"open",run:this.run,frame:this.frame})}give(t,e){const n=`${t}_${e}`;this.sent.has(n)||(this.sent.add(n),this.tell({do:"patch",patch:Yb(this.site,this.frame,t,e)}))}near(t,e){(!this.frame||!this.standing.size&&!this.busy&&!this.struck&&this.left(t))&&this.open(t);const n=this.queue.shift();if(n){this.give(n[0],n[1]);return}const[s,r]=this.here(t),a=Math.floor(s/bn),o=Math.floor(r/bn);if(!(Math.hypot(s,r)>Ld*1.4)){for(const[c,l]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]])if(!this.sent.has(`${a+c}_${o+l}`)&&e(this.geo((a+c+.5)*bn,(o+l+.5)*bn,0))){this.give(a+c,o+l);return}}}hit(t){this.frame||this.open(t.at);const[e,n]=this.here(t.at),s=Math.floor(e/bn),r=Math.floor(n/bn),a=t.r+40;for(let o=r-1;o<=r+1;o++)for(let c=s-1;c<=s+1;c++)this.sent.has(`${c}_${o}`)||(e>c*bn-a&&e<(c+1)*bn+a&&n>o*bn-a&&n<(o+1)*bn+a?this.give(c,o):this.queue.some(l=>l[0]===c&&l[1]===o)||this.queue.push([c,o]));this.tell({do:"hit",blow:{at:{...t.at},v:[...t.v],r:t.r}}),this.struck=this.busy=!0,this.idle=0,this.bursts.push({at:{...t.at},r:t.r,v:[0,0,0],kind:"chips"})}tick(){this.frame&&this.struck&&(this.busy||this.idle++<30)&&(this.owed=Math.min(this.owed+1,8),this.out<2&&(this.tell({do:"step",ticks:this.owed}),this.out++,this.owed=0));const t=this.heard;return(t.felled||t.landed.length)&&(this.heard={felled:0,landed:[]}),t}async caught(){for(;this.out>0;)await new Promise(t=>this.waiting.push(t))}solid(t){if(!this.standing.size)return null;const[e,n,s]=this.here(t);for(const[r,{solid:a}]of this.standing){if(!a||s<a.oz)continue;const o=Math.cos(a.yaw),c=Math.sin(a.yaw),l=Math.floor((e*o+n*c-a.ox)/a.cell),h=Math.floor((-e*c+n*o-a.oy)/a.cell),u=Math.floor((s-a.oz)/a.cell);if(l>=0&&h>=0&&l<a.nx&&h<a.ny&&u<a.nz&&a.mat[l+a.nx*(h+a.ny*u)])return r}return null}*tops(){for(const t of this.standing.values())yield[t.id,t.top]}get opened(){return this.standing.size>0}answer(t){this.busy=t.busy,t.busy&&(this.idle=0),this.ms+=(t.ms/t.ticks-this.ms)*.08,this.heard.felled+=t.felled.length;for(const e of t.standing){const n=e.id.indexOf("#"),s=!this.standing.has(e.id);this.standing.set(e.id,e),this.put(this.grids,e.id,e.mesh,e.id),s&&this.cities.hide(e.id.slice(0,n),e.id.slice(n+1))}for(const e of t.pieces)this.put(this.pieces,e.id,e.mesh,e.of);for(let e=0;e<t.poses.length;e+=Id)this.poses.set(t.poses[e],t.poses.subarray(e,e+Id));for(const e of t.gone)this.put(this.pieces,e,null,""),this.poses.delete(e);for(const e of t.heaps)this.lay(e.key,e.pos,e.nrm,e.wall);for(let e=0;e<t.puffs.length;e+=Kb)this.bursts.push({at:this.geo(t.puffs[e],t.puffs[e+1],t.puffs[e+2]),r:t.puffs[e+3],v:[0,0,0],kind:"dust"});for(let e=0;e<t.landed.length;e+=4)this.heard.landed.push({at:this.geo(t.landed[e],t.landed[e+1],t.landed[e+2]),r:t.landed[e+3]})}put(t,e,n,s){const r=t.get(e);if(!n){r&&(this.group.remove(r),r.geometry.dispose(),t.delete(e));return}const a=new Ks;if(a.setIndex(Ud),a.setAttribute("face",new Rn(n.faces,4)),a.instanceCount=n.faces.length/4,a.boundingSphere=new Js(new V(n.ball[0],n.ball[2],-n.ball[1]),n.ball[3]),r){r.geometry.dispose(),r.geometry=a,Object.assign(r.userData.look,{cell:n.cell}),r.userData.look.l.set(...n.l);return}const o=new jt(a,this.mat),c=this.look(n,s);o.userData.look=c,o.onBeforeRender=()=>{const l=this.mat.uniforms;l.uCell.value=c.cell,l.uL.value=c.l,l.uB.value=c.b,l.uYaw.value=c.yaw,l.uBYaw.value=c.byaw,l.uWall.value=c.wall,l.uPaint.value=c.paint,this.mat.uniformsNeedUpdate=!0},this.group.add(o),t.set(e,o)}look(t,e){const n=this.frame,s=e.indexOf("#"),r=this.cities.paint(e.slice(0,s),e.slice(s+1))??{col:[.7,.68,.64],kind:1.5,x:n.mx,y:n.my,unit:n.k,base:0};return{cell:t.cell,l:new V(...t.l),b:new V(...t.b),yaw:new qt(Math.cos(t.yaw),Math.sin(t.yaw)),byaw:new qt(Math.cos(t.byaw),Math.sin(t.byaw)),wall:new le((n.mx-r.x)*r.unit,(n.my-r.y)*r.unit,r.unit/n.k,r.base),paint:new le(...r.col,r.kind)}}lay(t,e,n,s){const r=this.heaps.get(t);if(!e){r&&(this.group.remove(r),r.geometry.dispose(),this.heaps.delete(t));return}const a=new be;if(a.setIndex(tw),a.setAttribute("position",new ee(e,3)),a.setAttribute("normal",new ee(n,3)),a.setAttribute("wall",new ee(s,4)),a.computeBoundingSphere(),r){r.geometry.dispose(),r.geometry=a;return}const o=new jt(a,this.heap);this.group.add(o),this.heaps.set(t,o)}update(t,e){if(this.group.visible=!!this.frame&&this.standing.size>0,!this.group.visible)return;const n=this.frame;t.place(this.group,{mx:n.mx,my:n.my,alt:0,k:n.k});for(const[s,r]of this.poses){const a=this.pieces.get(s);if(!a)continue;const o=r[13]===1;if(o&&a.userData.still)continue;const c=a.userData.seen?1-Math.exp(-e*22):1;gc.set(r[1],r[3],-r[2]),a.position.lerp(gc,c),kd.set(r[4],r[6],-r[5],r[7]),a.quaternion.slerp(kd,c),a.userData.seen=!0,a.userData.still=o&&a.position.distanceToSquared(gc)<1e-4,!o&&r[11]>20&&Math.hypot(r[8],r[9],r[10])>6&&Math.random()<e*5&&this.bursts.push({at:this.geo(r[1],r[2],r[3]),r:Math.min(26,r[12]*1.1),v:[r[8]*.25,r[10]*.2,-r[9]*.25],kind:"dust"})}}drop(){for(const t of[this.grids,this.pieces,this.heaps]){for(const e of t.values())this.group.remove(e),e.geometry.dispose();t.clear()}this.standing.clear(),this.poses.clear(),this.frame=null,this.run++,this.busy=this.struck=!1,this.owed=0,this.tell({do:"drop"})}get counts(){return{grids:this.grids.size,pieces:this.pieces.size,heaps:this.heaps.size}}warm(){const t=new Ks;t.setIndex(Ud),t.setAttribute("face",new Rn(new Uint16Array(4),4)),t.instanceCount=1;const e=new be;for(const[n,s]of[["position",3],["normal",3],["wall",4]])e.setAttribute(n,new ee(new Float32Array(3*s),s));return[new jt(t,this.mat),new jt(e,this.heap)]}}const kd=new Yr,gc=new V;class nw{scene=new hh;eye=new YM;jobs=new Ab;ground_;streets;marks;cities;wreck;dust;scars=new Y2;sky=nb();changed=new Set;recall=async()=>{};last=null;constructor(t){this.streets=new yb(this.jobs,(n,s,r,a)=>this.marks.regions(n,s,r,a)),this.ground_=new Tb(this.jobs,t,this.streets),this.marks=new qb(this.jobs,(n,s)=>this.ground_.heightAt(n,s)),this.cities=new ob(this.jobs,(n,s,r,a)=>this.marks.regions(n,s,r,a));const e=(n,s)=>{const r=this.ground_.heightAt(qi(n),$n(s));return r>-1/0?r:0};this.wreck=new ew({blocks:(n,s,r,a)=>this.cities.blocks(n,s,r,a),ground:e},this.cities),this.dust=new Qy((n,s)=>Math.max(-50,this.ground_.heightAt(n,s))),this.cities.onTile=n=>{this.recall(n).then(()=>this.wear(n))},this.scene.add(this.ground_.group,this.streets.group,this.cities.group,this.marks.group,this.wreck.group,this.sky,this.dust.group)}wear(t){for(const[e,n]of this.scars.tiles.get(t)??[])this.cities.isHidden(t,e)||this.cities.cut(t,e,n/10)}ground(t,e){const n=this.ground_.heightAt(t,e);return n>-1/0?Math.max(n,0):n}meets(t){const e=this.marks.at(t);if(e)return{kind:"landmark",id:e.id,name:e.name};if(this.streets.at(t))return{kind:"landmark",id:"bridge",name:"a bridge"};const n=this.wreck.solid(t);if(n)return{kind:"building",id:n};const s=this.cities.at(t);return s?{kind:"building",id:`${s.tile}#${s.id}`}:null}craft=Fa;turn=0;feel(){const t=this.craft,e=[[0,0]],n=Math.ceil(t.wing/6),s=t.nose>6?Math.ceil(t.nose/8):0,r=t.tail>7?Math.ceil(t.tail/9):0;for(let a=1;a<=n;a++)for(const o of[-1,1])e.push([-t.tail*.3*a/n*(t.wing>10?1:0),o*t.wing*a/n]);for(let a=1;a<=s;a++)e.push([t.nose*a/s,0]);for(let a=1;a<=r;a++)e.push([-t.tail*a/r,0]);return e}touches(t,e,n){return this.feel().some(([s,r])=>this.meets(re(t,e[0]*r+n[0]*s,e[1]*r+n[1]*s,e[2]*r+n[2]*s))!==null)}strike(t,e,n){const s=this.feel();this.turn++;for(let r=0;r<s.length;r++){const[a,o]=s[s.length>5?(r+this.turn)%s.length:r],c=a||o?re(t,e[0]*o+n[0]*a,e[1]*o+n[1]*a,e[2]*o+n[2]*a):t,l=this.meets(c);if(l)return l.kind==="landmark"?l:this.last&&Math.hypot(...De(this.last,t))<5?null:(this.last={...t},s.length>5?{...l,at:c}:l)}return null}hit(t,e,n){this.wreck.left(t)&&this.settle(!0),this.wreck.hit({at:t,v:e,r:n})}settle(t=!1){for(const[e,n]of this.wreck.tops()){const s=e.indexOf("#"),r=e.slice(0,s),a=e.slice(s+1);this.scars.cut(r,a,n)&&this.changed.add(r),t&&this.cities.cut(r,a,this.scars.topOf(r,a)??n)}t&&this.wreck.drop()}mend(){this.wreck.drop();for(const[t,e]of this.scars.tiles){this.changed.add(t);for(const n of e.keys())this.cities.cut(t,n,1/0)}for(const t of this.cities.tiles.values())for(const e of[...t.hidden])this.cities.cut(t.key,e,1/0);this.scars.clear()}tick(){return this.wreck.tick()}ready(t){t.alt-this.ground(t.lon,t.lat)<900&&this.wreck.near(t,e=>this.cities.ready(e)&&this.ground_.ready(e.lon,e.lat,13))}warm(t,e,n=[]){const s=new hh;for(const r of[...this.wreck.warm(),...this.dust.warm(),...this.streets.warm(),...n])r.frustumCulled=!1,s.add(r);t.render(s,e)}draw(t,e,n,s){this.eye.set(t),ln.uEye.value=Math.max(0,t.alt),ln.uTime.value=e%3600;const r=this.sky.material.uniforms.uDrift.value,a=Qs(t.lat);r.set(Ge(t.lon)*a%52e5,0),this.streets.update(this.eye,e,s,t.alt-Math.max(0,this.ground_.heightAt(t.lon,t.lat))),this.ground_.update(this.eye,e),this.cities.update(this.eye,e,s),this.marks.update(this.eye,e,n),this.wreck.update(this.eye,n);for(const o of this.wreck.bursts.splice(0))this.dust.burst(o);this.dust.update(this.eye,n)}}const sp="Terrain: Mapterhorn (mapterhorn.com/attribution)";var iw=Object.defineProperty,sw=Math.pow,ge=(i,t)=>iw(i,"name",{value:t,configurable:!0}),Je=(i,t,e)=>new Promise((n,s)=>{var r=c=>{try{o(e.next(c))}catch(l){s(l)}},a=c=>{try{o(e.throw(c))}catch(l){s(l)}},o=c=>c.done?n(c.value):Promise.resolve(c.value).then(r,a);o((e=e.apply(i,t)).next())});ge((i,t)=>{let e=!1,n="",s=L.GridLayer.extend({createTile:ge((r,a)=>{let o=document.createElement("img"),c=new AbortController,l=c.signal;return o.cancel=()=>{c.abort()},e||(i.getHeader().then(h=>{h.tileType===1||h.tileType===6?console.error("Error: archive contains vector tiles, but leafletRasterLayer is for displaying raster tiles. See https://github.com/protomaps/PMTiles/tree/main/js for details."):h.tileType===2?n="image/png":h.tileType===3?n="image/jpeg":h.tileType===4?n="image/webp":h.tileType===5&&(n="image/avif")}),e=!0),i.getZxy(r.z,r.x,r.y,l).then(h=>{if(h){let u=new Blob([h.data],{type:n}),f=window.URL.createObjectURL(u);o.src=f}else o.style.display="none";o.cancel=void 0,a(void 0,o)}).catch(h=>{if(h.name!=="AbortError")throw h}),o},"createTile"),_removeTile:ge(function(r){let a=this._tiles[r];a&&(a.el.cancel&&a.el.cancel(),a.el.src&&window.URL.revokeObjectURL(a.el.src),a.el.width=0,a.el.height=0,a.el.deleted=!0,L.DomUtil.remove(a.el),delete this._tiles[r],this.fire("tileunload",{tile:a.el,coords:this._keyToTileCoords(r)}))},"_removeTile")});return new s(t)},"leafletRasterLayer");var rw=ge(i=>(t,e)=>{if(e instanceof AbortController)return i(t,e);let n=new AbortController;return i(t,n).then(s=>e(void 0,s.data,s.cacheControl||"",s.expires||""),s=>e(s)).catch(s=>e(s)),{cancel:ge(()=>n.abort(),"cancel")}},"v3compat"),aw=class{constructor(t){this.tilev4=ge((e,n)=>Je(this,null,function*(){if(e.type==="json"){let p=e.url.substr(10),g=this.tiles.get(p);if(g||(g=new Nd(p),this.tiles.set(p,g)),this.metadata){let m=yield g.getTileJson(e.url);return n.signal.throwIfAborted(),{data:m}}let v=yield g.getHeader();return n.signal.throwIfAborted(),(v.minLon>=v.maxLon||v.minLat>=v.maxLat)&&console.error(`Bounds of PMTiles archive ${v.minLon},${v.minLat},${v.maxLon},${v.maxLat} are not valid.`),{data:{tiles:[`${e.url}/{z}/{x}/{y}`],minzoom:v.minZoom,maxzoom:v.maxZoom,bounds:[v.minLon,v.minLat,v.maxLon,v.maxLat]}}}let s=new RegExp(/pmtiles:\/\/(.+)\/(\d+)\/(\d+)\/(\d+)/),r=e.url.match(s);if(!r)throw new Error("Invalid PMTiles protocol URL");let a=r[1],o=this.tiles.get(a);o||(o=new Nd(a),this.tiles.set(a,o));let c=r[2],l=r[3],h=r[4],u=yield o?.getZxy(+c,+l,+h,n.signal);if(n.signal.throwIfAborted(),u)return{data:new Uint8Array(u.data),cacheControl:u.cacheControl,expires:u.expires};let f=yield o.getHeader();if(f.tileType===1||f.tileType===6){if(this.errorOnMissingTile)throw new Error("Tile not found.");return{data:new Uint8Array}}return{data:null}}),"tilev4"),this.tile=rw(this.tilev4),this.tiles=new Map,this.metadata=t?.metadata||!1,this.errorOnMissingTile=t?.errorOnMissingTile||!1}add(t){this.tiles.set(t.source.getKey(),t)}get(t){return this.tiles.get(t)}};ge(aw,"Protocol");function rp(i,t){return(t>>>0)*4294967296+(i>>>0)}ge(rp,"toNum");function ap(i,t){let e=t.buf,n=e[t.pos++],s=(n&112)>>4;if(n<128||(n=e[t.pos++],s|=(n&127)<<3,n<128)||(n=e[t.pos++],s|=(n&127)<<10,n<128)||(n=e[t.pos++],s|=(n&127)<<17,n<128)||(n=e[t.pos++],s|=(n&127)<<24,n<128)||(n=e[t.pos++],s|=(n&1)<<31,n<128))return rp(i,s);throw new Error("Expected varint not more than 10 bytes")}ge(ap,"readVarintRemainder");function Mr(i){let t=i.buf,e=t[i.pos++],n=e&127;return e<128||(e=t[i.pos++],n|=(e&127)<<7,e<128)||(e=t[i.pos++],n|=(e&127)<<14,e<128)||(e=t[i.pos++],n|=(e&127)<<21,e<128)?n:(e=t[i.pos],n|=(e&15)<<28,ap(n,i))}ge(Mr,"readVarint");function vu(i,t,e,n,s){return s===0?n!==0?[i-1-e,i-1-t]:[e,t]:[t,e]}ge(vu,"rotate");function op(i,t,e){if(i>26)throw new Error("Tile zoom level exceeds max safe number limit (26)");if(t>=1<<i||e>=1<<i)throw new Error("tile x/y outside zoom level bounds");let n=((1<<i)*(1<<i)-1)/3,s=i-1,[r,a]=[t,e];for(let o=1<<s;o>0;o>>=1){let c=r&o,l=a&o;n+=(3*c^l)*(1<<s),[r,a]=vu(o,r,a,c,l),s--}return n}ge(op,"zxyToTileId");function lp(i){let t=3*i+1;return t<4294967296?31-Math.clz32(t):63-Math.clz32(t/4294967296)}ge(lp,"tileIdToZ");function ow(i){let t=lp(i)>>1;if(t>26)throw new Error("Tile zoom level exceeds max safe number limit (26)");let e=((1<<t)*(1<<t)-1)/3,n=i-e,s=0,r=0,a=1<<t;for(let o=1;o<a;o<<=1){let c=o&n/2,l=o&(n^c);[s,r]=vu(o,s,r,c,l),n=n/2,s+=c,r+=l}return[t,s,r]}ge(ow,"tileIdToZxy");var lw=(i=>(i[i.Unknown=0]="Unknown",i[i.None=1]="None",i[i.Gzip=2]="Gzip",i[i.Brotli=3]="Brotli",i[i.Zstd=4]="Zstd",i))(lw||{});function ul(i,t){return Je(this,null,function*(){if(t===1||t===0)return i;if(t===2){if(typeof globalThis.DecompressionStream>"u")return $2(new Uint8Array(i));let e=new Response(i).body;if(!e)throw new Error("Failed to read response stream");let n=e.pipeThrough(new globalThis.DecompressionStream("gzip"));return new Response(n).arrayBuffer()}throw new Error("Compression method not supported")})}ge(ul,"defaultDecompress");var cw=(i=>(i[i.Unknown=0]="Unknown",i[i.Mvt=1]="Mvt",i[i.Png=2]="Png",i[i.Jpeg=3]="Jpeg",i[i.Webp=4]="Webp",i[i.Avif=5]="Avif",i[i.Mlt=6]="Mlt",i))(cw||{});function cp(i){return i===1?".mvt":i===2?".png":i===3?".jpg":i===4?".webp":i===5?".avif":i===6?".mlt":""}ge(cp,"tileTypeExt");var hw=127;function hp(i,t){let e=0,n=i.length-1;for(;e<=n;){let s=n+e>>1,r=t-i[s].tileId;if(r>0)e=s+1;else if(r<0)n=s-1;else return i[s]}return n>=0&&(i[n].runLength===0||t-i[n].tileId<i[n].runLength)?i[n]:null}ge(hp,"findTile");var uw=class{constructor(t){this.file=t}getKey(){return this.file.name}getBytes(t,e){return Je(this,null,function*(){return{data:yield this.file.slice(t,t+e).arrayBuffer()}})}};ge(uw,"FileSource");var up=class{constructor(t,e=new Headers,n=void 0){var s,r;this.url=t,this.customHeaders=e,this.credentials=n,this.mustReload=!1;let a="";"navigator"in globalThis&&(a=(r=(s=globalThis.navigator)==null?void 0:s.userAgent)!=null?r:"");let o=a.indexOf("Windows")>-1,c=/Chrome|Chromium|Edg|OPR|Brave/.test(a);this.chromeWindowsNoCache=!1,o&&c&&(this.chromeWindowsNoCache=!0)}getKey(){return this.url}setHeaders(t){this.customHeaders=t}getBytes(t,e,n,s){return Je(this,null,function*(){let r,a;n?a=n:(r=new AbortController,a=r.signal);let o=new Headers(this.customHeaders);o.set("range",`bytes=${t}-${t+e-1}`);let c;this.mustReload?c="reload":this.chromeWindowsNoCache&&(c="no-store");let l=yield fetch(this.url,{signal:a,cache:c,headers:o,credentials:this.credentials});if(t===0&&l.status===416){let f=l.headers.get("Content-Range");if(!f||!f.startsWith("bytes */"))throw new Error("Missing content-length on 416 response");let p=+f.substr(8);o.set("range",`bytes=0-${p-1}`),l=yield fetch(this.url,{signal:a,cache:"reload",headers:o,credentials:this.credentials})}let h=l.headers.get("Etag");if(h!=null&&h.startsWith("W/")&&(h=null),l.status===416||s&&h&&h!==s)throw this.mustReload=!0,new Ph(`Server returned non-matching ETag ${s} after one retry. Check browser extensions and servers for issues that may affect correct ETag headers.`);if(l.status>=300)throw new Error(`Bad response code: ${l.status}`);let u=l.headers.get("Content-Length");if(l.status===200&&(!u||+u>e))throw r&&r.abort(),new Error("Server returned no content-length header or content-length exceeding request. Check that your storage backend supports HTTP Byte Serving.");return{data:yield l.arrayBuffer(),etag:h||void 0,cacheControl:l.headers.get("Cache-Control")||void 0,expires:l.headers.get("Expires")||void 0}})}};ge(up,"FetchSource");var fw=up;function Qn(i,t){let e=i.getUint32(t+4,!0),n=i.getUint32(t+0,!0);return e*sw(2,32)+n}ge(Qn,"getUint64");function fp(i,t){let e=new DataView(i),n=e.getUint8(7);if(n>3)throw new Error(`Archive is spec version ${n} but this library supports up to spec version 3`);return{specVersion:n,rootDirectoryOffset:Qn(e,8),rootDirectoryLength:Qn(e,16),jsonMetadataOffset:Qn(e,24),jsonMetadataLength:Qn(e,32),leafDirectoryOffset:Qn(e,40),leafDirectoryLength:Qn(e,48),tileDataOffset:Qn(e,56),tileDataLength:Qn(e,64),numAddressedTiles:Qn(e,72),numTileEntries:Qn(e,80),numTileContents:Qn(e,88),clustered:e.getUint8(96)===1,internalCompression:e.getUint8(97),tileCompression:e.getUint8(98),tileType:e.getUint8(99),minZoom:e.getUint8(100),maxZoom:e.getUint8(101),minLon:e.getInt32(102,!0)/1e7,minLat:e.getInt32(106,!0)/1e7,maxLon:e.getInt32(110,!0)/1e7,maxLat:e.getInt32(114,!0)/1e7,centerZoom:e.getUint8(118),centerLon:e.getInt32(119,!0)/1e7,centerLat:e.getInt32(123,!0)/1e7,etag:t}}ge(fp,"bytesToHeader");function xu(i){let t={buf:new Uint8Array(i),pos:0},e=Mr(t),n=[],s=0;for(let r=0;r<e;r++){let a=Mr(t);n.push({tileId:s+a,offset:0,length:0,runLength:1}),s+=a}for(let r=0;r<e;r++)n[r].runLength=Mr(t);for(let r=0;r<e;r++)n[r].length=Mr(t);for(let r=0;r<e;r++){let a=Mr(t);a===0&&r>0?n[r].offset=n[r-1].offset+n[r-1].length:n[r].offset=a-1}return n}ge(xu,"deserializeIndex");var dp=class extends Error{};ge(dp,"EtagMismatch");var Ph=dp;function _u(i,t){return Je(this,null,function*(){let e=yield i.getBytes(0,16384);if(new DataView(e.data).getUint16(0,!0)!==19792)throw new Error("Wrong magic number for PMTiles archive");let n=e.data.slice(0,hw),s=fp(n,e.etag),r=e.data.slice(s.rootDirectoryOffset,s.rootDirectoryOffset+s.rootDirectoryLength),a=`${i.getKey()}|${s.etag||""}|${s.rootDirectoryOffset}|${s.rootDirectoryLength}`,o=xu(yield t(r,s.internalCompression));return[s,[a,o.length,o]]})}ge(_u,"getHeaderAndRoot");function Mu(i,t,e,n,s,r){return Je(this,null,function*(){let a=yield i.getBytes(e,n,r,s.etag),o=yield t(a.data,s.internalCompression),c=xu(o);if(c.length===0)throw new Error("Empty directory is invalid");return c})}ge(Mu,"getDirectory");var dw=class{constructor(t=100,e=!0,n=ul){this.cache=new Map,this.maxCacheEntries=t,this.counter=1,this.decompress=n}getHeader(t){return Je(this,null,function*(){let e=t.getKey(),n=this.cache.get(e);if(n)return n.lastUsed=this.counter++,n.data;let s=yield _u(t,this.decompress);return s[1]&&this.cache.set(s[1][0],{lastUsed:this.counter++,data:s[1][2]}),this.cache.set(e,{lastUsed:this.counter++,data:s[0]}),this.prune(),s[0]})}getDirectory(t,e,n,s,r){return Je(this,null,function*(){let a=`${t.getKey()}|${s.etag||""}|${e}|${n}`,o=this.cache.get(a);if(o)return o.lastUsed=this.counter++,o.data;let c=yield Mu(t,this.decompress,e,n,s,r);return this.cache.set(a,{lastUsed:this.counter++,data:c}),this.prune(),c})}prune(){if(this.cache.size>this.maxCacheEntries){let t=1/0,e;this.cache.forEach((n,s)=>{n.lastUsed<t&&(t=n.lastUsed,e=s)}),e&&this.cache.delete(e)}}invalidate(t){return Je(this,null,function*(){this.cache.delete(t.getKey())})}};ge(dw,"ResolvedValueCache");var pp=class{constructor(t=100,e=!0,n=ul){this.cache=new Map,this.invalidations=new Map,this.pendingFetches=new Map,this.maxCacheEntries=t,this.counter=1,this.decompress=n}getHeader(t){return Je(this,null,function*(){let e=t.getKey(),n=this.cache.get(e);if(n)return n.lastUsed=this.counter++,yield n.data;let s=new Promise((r,a)=>{_u(t,this.decompress).then(o=>{o[1]&&this.cache.set(o[1][0],{lastUsed:this.counter++,data:Promise.resolve(o[1][2])}),r(o[0]),this.prune()}).catch(o=>{a(o)})});return this.cache.set(e,{lastUsed:this.counter++,data:s}),s})}trackSignal(t,e,n){e.refs++,n.addEventListener("abort",()=>{--e.refs<=0&&this.pendingFetches.get(t)===e&&(e.controller.abort(),this.cache.delete(t),this.pendingFetches.delete(t))},{once:!0})}getDirectory(t,e,n,s,r){return Je(this,null,function*(){let a=`${t.getKey()}|${s.etag||""}|${e}|${n}`,o=this.cache.get(a);if(o){o.lastUsed=this.counter++;let u=this.pendingFetches.get(a);return u&&this.trackSignal(a,u,r??new AbortController().signal),yield o.data}let c=new AbortController,l={controller:c,refs:0};this.trackSignal(a,l,r??new AbortController().signal),this.pendingFetches.set(a,l);let h=new Promise((u,f)=>{Mu(t,this.decompress,e,n,s,c.signal).then(p=>{this.pendingFetches.delete(a),u(p),this.prune()}).catch(p=>{f(p)})});return this.cache.set(a,{lastUsed:this.counter++,data:h}),h})}prune(){if(this.cache.size>=this.maxCacheEntries){let t=1/0,e;this.cache.forEach((n,s)=>{n.lastUsed<t&&(t=n.lastUsed,e=s)}),e&&this.cache.delete(e)}}invalidate(t){return Je(this,null,function*(){let e=t.getKey();if(this.invalidations.get(e))return yield this.invalidations.get(e);this.cache.delete(t.getKey());let n=new Promise((s,r)=>{this.getHeader(t).then(a=>{s(),this.invalidations.delete(e)}).catch(a=>{r(a)})});this.invalidations.set(e,n)})}};ge(pp,"SharedPromiseCache");var pw=pp,mp=class{constructor(t,e,n){typeof t=="string"?this.source=new fw(t):this.source=t,n?this.decompress=n:this.decompress=ul,e?this.cache=e:this.cache=new pw}getHeader(){return Je(this,null,function*(){return yield this.cache.getHeader(this.source)})}getZxyAttempt(t,e,n,s){return Je(this,null,function*(){let r=op(t,e,n),a=yield this.cache.getHeader(this.source);if(s?.throwIfAborted(),t<a.minZoom||t>a.maxZoom)return;let o=a.rootDirectoryOffset,c=a.rootDirectoryLength;for(let l=0;l<=3;l++){let h=yield this.cache.getDirectory(this.source,o,c,a,s);s?.throwIfAborted();let u=hp(h,r);if(u){if(u.runLength>0){let f=yield this.source.getBytes(a.tileDataOffset+u.offset,u.length,s,a.etag);return{data:yield this.decompress(f.data,a.tileCompression),cacheControl:f.cacheControl,expires:f.expires}}o=a.leafDirectoryOffset+u.offset,c=u.length}else return}throw new Error("Maximum directory depth exceeded")})}getZxy(t,e,n,s){return Je(this,null,function*(){try{return yield this.getZxyAttempt(t,e,n,s)}catch(r){if(r instanceof Ph)return this.cache.invalidate(this.source),yield this.getZxyAttempt(t,e,n,s);throw r}})}getMetadataAttempt(){return Je(this,null,function*(){let t=yield this.cache.getHeader(this.source),e=yield this.source.getBytes(t.jsonMetadataOffset,t.jsonMetadataLength,void 0,t.etag),n=yield this.decompress(e.data,t.internalCompression),s=new TextDecoder("utf-8");return JSON.parse(s.decode(n))})}getMetadata(){return Je(this,null,function*(){try{return yield this.getMetadataAttempt()}catch(t){if(t instanceof Ph)return this.cache.invalidate(this.source),yield this.getMetadataAttempt();throw t}})}getTileJson(t){return Je(this,null,function*(){let e=yield this.getHeader(),n=yield this.getMetadata(),s=cp(e.tileType);return{tilejson:"3.0.0",scheme:"xyz",tiles:[`${t}/{z}/{x}/{y}${s}`],vector_layers:n.vector_layers,attribution:n.attribution,description:n.description,name:n.name,version:n.version,bounds:[e.minLon,e.minLat,e.maxLon,e.maxLat],center:[e.centerLon,e.centerLat,e.centerZoom],minzoom:e.minZoom,maxzoom:e.maxZoom}})}};ge(mp,"PMTiles");var Nd=mp;const gp="Buildings and streets: © OpenStreetMap contributors, Overture Maps Foundation (ODbL)",X=i=>document.querySelector(i),Ee=i=>i.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Ha=new URLSearchParams(location.search),Hr=i=>`${Math.floor(i/60)}:${(i%60).toFixed(1).padStart(4,"0")}`,ii=new tM({canvas:X("#view"),antialias:!0,powerPreference:"high-performance"});ii.outputColorSpace=Xs;ii.setClearColor(10466502);ii.setPixelRatio(Math.min(devicePixelRatio,Number(Ha.get("dpr"))||2));const zn=new Hn(62,1,1.5,16e4),vp=()=>{ii.setSize(innerWidth,innerHeight,!1),zn.aspect=innerWidth/innerHeight,zn.updateProjectionMatrix()};addEventListener("resize",vp);vp();const ct=new nw(ii),Le=new Hy(document.body),te=new IM,Gr=te.chase,an=new cl(Number(Qt.get("volume","0.7")),Qt.get("loud","0")==="1"),Ne=new SM(10);Le.pull=Qt.get("pull","1")==="1";const Ko=new Oy(X("#six"));let Ir=Qt.get("six","1")==="1";function xp(i){Ir=i,Qt.set("six",i?"1":"0"),document.body.classList.toggle("six",i)}let St=Ss(Ha.get("craft")??Qt.get("craft","stunt")),_e=(Ha.get("real")??Qt.get("real","0"))==="1";const $e=new Ra(St.id),ys=new Ra("stunt",1,.55),In=new za(du());ys.visible=!1;ct.scene.add($e,ys,In.group);const yu=new r2,_p=new w2,Mp=new E2(X("#guide"));ct.scene.add(yu.group,_p.group);let Cr=null,Ut="cover",Z=x0({lon:-122.4935,lat:37.8105,alt:130},Cn(62)),Ln=0,We={at:Z.at,q:Z.q,fov:62},yp=0,jo=0,js=0,Fs=Qt.get("scars","1")==="1";const Vs=[],bu=new l2,di=new mM(tu(St.id)),Io=new vM((i,t)=>Math.hypot(...De(i,t)));ct.scene.add(bu.mesh);let xi=!0;const nn=new Map;let Vr=new Map;function Wr(i,t){try{const e=my(i),n=nn.get(e.id);if(n)return n.mine||=t,n;const s={post:e,bytes:i,mine:t,ribbon:null,course:e.flight&&e.kind!=="note"?new vh(e.flight,e.kind,e.limits):null,mark:null,found:!1};return nn.set(e.id,s),s}catch(e){return console.warn("a post that will not open:",e.message),null}}async function mw(){try{const i=await fetch("ribbons/index.json");if(!i.ok)return;for(const t of await i.json()){const e=await fetch(`ribbons/${t}`);e.ok&&Wr(new Uint8Array(await e.arrayBuffer()),!1)}}catch{}}const gw=i=>`${location.origin}${location.pathname}#r=${vy(i.bytes)}`,bp=()=>Math.floor(Date.now()/864e5);let wu=0;function vn(i,t=3){const e=X("#say");e.innerHTML=i,e.classList.add("on"),wu=Ln+t}const Lh=[];function Pe(i,t=1){const e=ny(i,t);e.length&&(Lh.push(...e),fl())}function fl(){document.body.classList.toggle("armed",rn("guns")),rn("pen")||(xi=!0),Ga(),kp()}function Ga(i){i!==void 0&&(xi=!0,Ri=i);const t=xi?Ri:gs;In.paint(t),Ne.dye=t;const e=X("#pen");e.hidden=!rn("pen"),e.classList.toggle("up",!xi),e.setAttribute("aria-pressed",String(!xi)),e.querySelector("i").style.background=ol(Ri),e.querySelector("span").textContent=xi?"Lift pen":"Pen down"}let Ri=du();function dl(){if(!rn("pen")){vn(`<b>The pen</b><small>${fu("pen")}</small>`,3);return}xi=!xi,Ga()}function wp(){let i=0,t=0,e=0;for(const[n,s]of Vr){const r=nn.get(n)?.course;if(!r)continue;const a=r.medal(s);a!=="done"&&i++,a==="gold"&&(t++,r.kind==="race"&&e++)}Pe("ribbons",Vr.size),Pe("medals",i),Pe("golds",t),Pe("racegold",e)}function vw(i){const t=Oa(Z),e=ct.ground(Z.at.lon,Z.at.lat);Pe("far",t*i),Pe("high",Z.at.alt),Pe("mach",Z.real?.mach??t/340),Z.real&&Pe("pull",Bs),e>-1/0&&Z.at.alt-Math.max(0,e)<30&&Pe("low",i),ns(Z.q)[1]<-.5&&Pe("upside",i),Math.abs(Z.at.lat)>66.56&&Pe("polar")}function xw(){if(!Lh.length||Ln<wu+.4||Ut!=="fly")return;const i=Lh.shift();if(an.sound?.earned(),typeof i=="number"){vn(`New trail: <b>${Ee(pn[i].name)}</b><small>Write with it from CON.</small>`,4);return}const t=au(i),e=matchMedia("(pointer:coarse)").matches;vn(`Earned: <b>${t.name}</b><small>${i==="guns"?`${e?"FIRE":"Space"} shoots. This one has ${tu(St.id).name}.`:i==="pen"?`${e?"The button under the tools":"P"} lifts it and puts it down.`:"Start one from the menu, over any city."}</small>`,5)}function La(i){const t=De(We.at,i),e=Math.hypot(...t)||1,n=Xn(We.q);return[e,(t[0]*n[0]+t[1]*n[1]+t[2]*n[2])/e]}let Sp=null,Dh=[0,0,0];function Fd(i,t){const e=an.sound;if(!e)return;const n=Ut==="watch"?Te:null,s=n?Ss(n.k?.post.plane??St.id):St,r=n?Dh:Z.v,a=Math.hypot(...r),[o,c]=La(t),l=De(We.at,t),h=n?null:Z.real,u=s.aero.wet>s.aero.dry,f=h?h.power:n?.7:Pr?.boost?1:Pr?.brake?.25:.4+.35*(Pr?.throttle??.6),p=n?!te.away:te.cam==="ground";e.frame({craft:s.id,power:h&&u?Math.min(1,f/wi):f,burn:u?h?Math.max(0,f-wi)/(1-wi):!n&&Pr?.boost?1:0:0,speed:a,brisk:a/Gr.cruise,g:h?.g??1,edge:h?Math.max(h.aoa/s.aero.stall,h.stalled):n?0:Math.max(0,1.9-a/s.arcade.stall),mach:h?.mach??a/340,far:o,near:Gr.size*20,closing:p?-(r[0]*l[0]+r[1]*l[1]+r[2]*l[2])/Math.max(1,o):0,pan:p?c:0,inside:!n&&te.inside,warn:Ut==="fly"&&document.body.classList.contains("warned")?X("#warn").classList.contains("out")?2:1:0,still:Ut!=="fly"&&Ut!=="watch",gun:di.gun,fire:Ut==="fly"&&rn("guns")&&Le.fire?di.turning:0},i)}te.cam=(i=>Lo.includes(i)&&i!=="ground"?i:"chase")(Qt.get("cam","chase"));function Su(){te.cam=Lo[(Lo.indexOf(te.cam)+1)%Lo.length],Qt.set("cam",te.cam),vn(LM[te.cam],1.3)}{const i=X("#view");let t=null,e=0,n=0,s=0,r=0;i.addEventListener("pointerdown",o=>{t=o.pointerId,e=o.clientX,n=o.clientY,s=0,r=performance.now();try{i.setPointerCapture(t)}catch{}}),i.addEventListener("pointermove",o=>{if(o.pointerId!==t)return;const c=2.4/Math.min(innerWidth,innerHeight),l=o.clientX-e,h=o.clientY-n;e=o.clientX,n=o.clientY,s+=Math.hypot(l,h),s>7&&te.look(-l*c,h*c)});const a=o=>{o.pointerId===t&&(t=null,(s<=7&&performance.now()-r<400||Math.abs(te.want.yaw)+Math.abs(te.want.pitch)<.2)&&te.ahead())};for(const o of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(o,a)}X("#ahead").onclick=()=>{te.ahead(),X("#ahead").blur()};Le.onPad=i=>{i==="cam"?Su():te.ahead()};let he=null,Da=null;function _w(i){he={k:i,a:new m2(i.course,Fe)},ys.become(i.post.plane),Da=i.post.id,an.sound?.begin(),vn(`<b>${Ee(i.post.name)}</b><small>by ${Ee(i.post.by||"someone")}${Rp(i)} · ${i.post.kind==="race"?`beat ${Hr(i.course.par)}`:"stay on the line"}</small>${Mw(i.course.limits)}`,4)}function Mw(i){const t=i.over==="ground"?"above the ground":"above the sea",e=[i.rings.length?`${i.rings.length} rings`:"",i.ceiling!==null?`under ${Qe(i.ceiling)}${i.deck===null?` ${t}`:""}`:"",i.deck!==null?`over ${Qe(i.deck)} ${t}`:"",i.line!==null?`within ${Qe(i.line)} of the line`:""].filter(Boolean);return e.length?`<small>${e.join(" · ")}</small>`:""}function Ia(){he?.k.ribbon&&(he.k.ribbon.mat.uniforms.uDone.value=-1),he=null,ys.visible=!1,X("#run").hidden=!0}function yw(){for(const i of nn.values())if(!(!i.course||he)){if(Da===i.post.id){Math.hypot(...De(i.post.at,Z.at))>300&&(Da=null);continue}i.course.begins(Z.at,Z.q)&&_w(i)}for(const i of nn.values())i.post.kind==="note"&&!i.found&&Math.hypot(...De(i.post.at,Z.at))<70&&(i.found=!0,Pe("read"),an.sound?.ring(!0),vn(`<q>${Ee(i.post.message)}</q><small>${Ee(i.post.by||"someone")}${i.post.name?`, ${Ee(i.post.name)}`:""}</small>`,7))}function bw(){if(!he)return;const{k:i,a:t}=he,e=t.passed.length,n=t.step(Z.at,ct.ground(Z.at.lon,Z.at.lat));if(t.passed.length>e){const s=t.passed.at(-1);Mp.ring(s),an.sound?.ring(s),s&&Pe("rings"),s||vn(`Missed a ring<small>${i.course.kind==="race"?`+${qo.race} s`:`+${Qe(qo.trace)}`}</small>`,1.6)}if(n){const s=t.done,r=i.course,a=Vr.get(i.post.id),o=r.medal(s),c=`${Qe(s.off)} off the line${s.missed===void 0?"":` · ${r.rings.length-s.missed} of ${r.rings.length} rings`}`;(!a||r.better(s,a))&&(Vr.set(i.post.id,s),Ai.keepBest(i.post.id,s)),vn(`<b>${o==="done"?"Flown":o[0].toUpperCase()+o.slice(1)}</b> ${Hr(s.seconds)} · ${c}${i.post.message?`<q>${Ee(i.post.message)}</q>`:""}<small>${Ee(i.post.by||"someone")} flew it in ${Hr(r.par)}</small>`,9),i.found=!0,an.sound?.finish(o),wp(),i.post.message&&Pe("read"),Ia();return}t.lost&&(an.sound?.ring(!1),vn(`${t.why==="ceiling"?"Through the ceiling.":t.why==="deck"?"Below the hard deck.":"Off the ribbon."} Fly back to its start to try again.`),Ia())}function $r(i,t,e,n=!1){if(!_e)return x0(i,t,Math.max(St.arcade.slow,e??St.arcade.cruise));const s=hM(St,i.alt),r=Math.max(s*.75,Math.min(Math.max(s*1.5,Ho(St,i.alt)*.97),e??s));n&&(t=Be(t,qe([1,0,0],-y0(St,i.alt,r).aoa)));const a=b0(St,i,t,r);return Le.lever=a.real.power,a}function Eu(i){Gr.suit(i.nose+i.tail,_e?i.start:i.arcade.cruise,_e?i.start*2:i.arcade.boost),te.shape=[i.wing,i.nose,i.tail],In.clearOf(Gr.size*20)}function Ep(){Qt.set("craft",St.id),Qt.set("real",_e?"1":"0"),Qt.set("side",qr?"1":"0"),Le.real=_e,ct.craft=St,di.suit(tu(St.id)),$e.become(St.id),Ko.suit(St,_e),In.half=su(St.wing),In.behind=St.tail*.92,Eu(St),document.body.classList.toggle("real",_e),document.body.classList.toggle("mirror",qr),X("#pads [data-hold=brake]").hidden=_e&&!St.aero.brake,X("#pads [data-hold=brake]").textContent=_e?"BRAKE":"SLOW"}xp(Ir);let qr=Qt.get("side","0")==="1",Ws=Qt.get("high","0")==="1",Zo=!1;function pa(i){if(i.high!==void 0){if(Ws=i.high,Qt.set("high",Ws?"1":"0"),Ut==="paused"){const n=Math.max(0,ct.ground(Z.at.lon,Z.at.lat));Zs({...Z.at,alt:Ws?St.high:n+400+St.room},Cn(tr(Z.q))),Zo=!0}return}const t=!!Z.real,e=i.craft!==void 0||i.real!==void 0;if(St=Ss(i.craft??St.id),_e=i.real??_e,qr=i.lefty??qr,e){const n=Oa(Z);Z=$r(Z.at,Z.q,n,t),he&&Ia()}Ep(),te.reset()}function Zs(i,t=Z.q,e){Z=$r(i,t,e),Ne.clear(),In.clear(),te.reset(),Vs.length=0,Io.clear(),Da=null,se=null,Ia()}function Tp(i=_e?6:3){const t=Math.max(0,Ne.n-1-Math.round(i*Ne.hz)),e=Ne.n?Ne.pose(t):{at:re(Z.at,0,200,0),q:Z.q},n=t>0?Math.hypot(...De(Ne.pose(t-1).at,e.at))*Ne.hz:void 0;Ne.cut(t+1),Z=$r(e.at,e.q,_e?n:void 0,!0),In.clear();for(let s=Math.max(0,Ne.n-600);s<Ne.n;s++)In.paint(Ne.inkOf(s)),In.push(Ne.pose(s),Ne.hz);Ga(),te.reset(),$e.visible=!0,Ut="fly",he&&(vn("Rewound. The course begins again at its start."),Ia())}function Ap(i){Ut="down",yp=1.5,an.sound?.crash(),$e.visible=!1,ct.dust.burst({at:Z.at,r:5+St.wing*.45,v:[Z.v[0]*.2,6,Z.v[2]*.2],kind:"chips"}),vn(i)}function Tu(i,t){Sp={...i},an.sound?.hit(...La(i),t)}let Od=0,vc=null,Ma=0;function ww(){const i=rn("guns")&&Le.fire&&!Z.down,t=di.pull(i,1/Fe,Z.at,Z.q,Z.v),e=di.gun;if(i&&_e&&e.kick){const s=Ie(Z.q),r=e.kick*di.turning/St.aero.mass/Fe;for(let a=0;a<3;a++)Z.v[a]-=s[a]*r}const n=Math.max(1,Math.ceil(e.rpm/60/40));for(const s of t){const r={r:s,hot:Od%4===0,lead:null,met:1/0};Od++%n===0||!vc?vc=r:r.lead=vc,Vs.push(r)}}let Sw=0,ma={at:Z.at,q:Z.q};function Ew(){const i=di.gun;if(Ut!=="fly"||!di.turning||!Le.fire||!rn("guns")||te.inside)return null;const t=i.at[Sw++%i.at.length],e=Ie(ma.q),n=Xn(ma.q),s=ns(ma.q);return{at:re(ma.at,n[0]*t[0]+s[0]*t[1]-e[0]*t[2],n[1]*t[0]+s[1]*t[1]-e[1]*t[2],n[2]*t[0]+s[2]*t[1]-e[2]*t[2]),f:e}}function Tw(){const i=di.gun,t=es(Z.at.alt).rho/1.225;Ma-=1/Fe;let e=0;for(const n of Vs){const{r:s}=n;let r=s.age>pM;if(n.lead)dh(s,1/Fe,i.drag,t),s.age>=n.lead.met&&(r=!0,ct.meets(s.at)?.kind==="building"?Io.add(s):Math.random()<.3&&zd(s.at));else{const a=Math.max(2,Math.ceil(Math.hypot(...s.v)/Fe/6)),o=s.at.alt<ct.ground(s.at.lon,s.at.lat)+1e3;for(let c=0;c<a&&!r;c++){if(dh(s,1/Fe/a,i.drag,t),se&&P0(se,s.at)){Pe("saucers"),an.sound?.pop(...La(s.at)),ct.dust.burst({at:s.at,r:11,v:[0,2,0],kind:"chips"}),r=!0;break}if(!o)continue;const l=ct.meets(s.at);l?.kind==="building"?(Io.add(s),r=!0,Ma<=0&&(Ma=.06,ct.dust.burst({at:s.at,r:2+2*s.bite,v:[-s.v[0]*.015,3,-s.v[2]*.015],kind:"chips"}))):(l||s.at.alt<ct.ground(s.at.lon,s.at.lat))&&(zd(s.at),r=!0)}r&&(n.met=s.age)}r||(Vs[e++]=n)}Vs.length=e;for(const n of Io.take(1/Fe))ct.hit(n.at,[n.v[0]*.3,n.v[1]*.3,n.v[2]*.3],n.r),Tu(n.at,n.r)}function zd(i){Ma>0||(Ma=.05,ct.dust.burst({at:i,r:3.5,v:[0,5,0],kind:"dust"}))}let se=null,Au=0,Bd=0;function Ru(i=1,t=0){const e=Ie(Z.q),n=Math.hypot(e[0],e[2])||1,s=re(Z.at,e[0]/n*1100,0,e[2]/n*1100),r=Math.max(0,ct.ground(s.lon,s.lat)),a=700/ct.eye.k,o=(s.lon+180)/360,c=Ve(s.lat),l=ct.cities.blocks(o-a,c-a,o+a,c+a).map(u=>Math.max(...u.parts.map(f=>f.top))).sort((u,f)=>f-u),h=l[Math.min(5,l.length-1)]??r+30;i===1&&(Au=js),se=e2({...s,alt:Math.max(r+260,h+170)},Math.max(r+60,h*.6+r*.4),Math.floor(Z.at.lon*1e5),i,t),vn(`<b>Wave ${i}</b><small>They are over the city. ${matchMedia("(pointer:coarse)").matches?"FIRE":"Space"} shoots.</small>`,4)}function Aw(){if(!se)return;if(se.state!=="on"){Ln>Bd&&(se.state==="cleared"?Ru(se.wave+1,se.score):se=null);return}n2(se);for(let t=se.bombs.length-1;t>=0;t--){const e=se.bombs[t],n=ct.meets(e.at),s=ct.ground(e.at.lon,e.at.lat);if(n?.kind==="building")ct.hit(e.at,[0,-30,0],13),Tu(e.at,13);else if(n||e.at.alt<s)ct.dust.burst({at:e.at,r:9,v:[0,6,0],kind:"chips"});else if(e.age<1500)continue;se.bombs.splice(t,1)}Ut==="fly"&&P0(se,Z.at,13.5+St.wing)&&(Pe("saucers"),ct.dust.burst({at:Z.at,r:12,v:[0,0,0],kind:"chips"}),Ap("Into a saucer"));const i=se.state;if(i!=="on"){Bd=Ln+6,i==="cleared"&&(Pe("waves"),an.sound?.finish("silver"));const t=js-Au;vn(i==="cleared"?`<b>Wave ${se.wave} is gone</b><small>${se.score.toLocaleString()} points · ${t} building${t===1?"":"s"} lost</small>`:`<b>They have landed</b><small>${se.score.toLocaleString()} points, wave ${se.wave} · ${t} building${t===1?"":"s"} lost</small>`,6)}}let Bs=1,Ih=0,Jo=null,Pr=null;const Rw=i=>_e?dM(Z,i,ct,St):lM(Z,i,ct,St);function Cw(){const i=Jo?Jo(Z):Le.read(1/Fe);if(Pr=i,Ut==="fly"){for(const e of Rw(i))if(e.type==="crash")Ap(e.into==="ground"?"Into the ground":e.into==="building"?"Into a building":`Into ${Ee(e.name??"a landmark")}`);else if(e.type==="smash"){e.strike.id!=="piece"&&jo++;{const n=Math.max(6.5,4+St.wing*.35);ct.hit(e.strike.at??Z.at,[...Z.v],n),Tu(e.strike.at??Z.at,n)}}Z.real&&Z.real.g>Bs&&(Bs=Z.real.g,Ih=Ln),Z.tick%(Fe/Ne.hz)===0&&!Z.down&&(Ne.push(Z.at,Z.q),Ne.n>9e3&&Ne.drop(3e3)),ww(),Z.tick%6===0&&yw(),bw()}Tw(),Aw();const t=ct.tick();for(let e=0;e<t.felled;e++)js++,Pe("felled"),an.sound?.fall(...La(Sp??Z.at));for(const e of t.landed)an.sound?.land(...La(e.at),e.r)}let Te=null;function Cu(i,t,e=t?.post.dye??0,n="fly"){const s=Ss(t?.post.plane??St.id);$e.become(s.id),Eu(s),te.reset(),te.ahead(),Te={f:i,t:0,cam:new UM(i,(r,a)=>Math.max(0,ct.ground(r,a)),Math.max(1,(s.nose+s.tail)/14)),k:t,back:n},Ut="watch",Li(!1),X("#stopwatch").hidden=!1,X("#stopwatch").textContent=n==="globe"?"Back to the trails":"Back to flying",X("#tools").hidden=X("#dials").hidden=X("#six").hidden=!0,t&&vn(`<b>${Ee(t.post.name)}</b><small>by ${Ee(t.post.by||"someone")}${Rp(t)}</small>`,4)}function Rp(i){return i.post.plane==="stunt"&&!i.post.real?"":`, in the ${Ss(i.post.plane).name}${i.post.real?", for real":""}`}function Cp(){Te=null,$e.become(St.id),Eu(St),te.ahead(),X("#stopwatch").hidden=!0,X("#tools").hidden=X("#dials").hidden=X("#six").hidden=!1,ys.visible=!1,$e.visible=!0,te.reset()}function Pp(){const i=Te;if(i?.back==="globe"&&i.k){Wa(i.k.post.id);return}if(Cp(),Ut="fly",i&&Math.hypot(...De(Z.at,Sn(i.f,i.t).at))>8e3){const t=Sn(i.f,0);Lp(t.at,t.q)}}X("#stopwatch").onclick=Pp;function Lp(i,t){const e=Ie(t),n=Math.hypot(e[0],e[2])||1,s=420*Math.max(1,(_e?St.start:St.arcade.cruise)/95),r=re(i,-e[0]/n*s,12,-e[2]/n*s);Zs({...r,alt:Math.max(r.alt,ct.ground(r.lon,r.lat)+30)},Cn(tr(t)))}function Pw(i,t){const e=420*Math.max(1,(_e?St.start:St.arcade.cruise)/95),n=Ie(Cn(t)),s=St.wing+6,r=Xn(Cn(t)),a=(c,l)=>{for(let h=0;h<=c+20;h+=12)for(const u of[-s,0,s]){const f=re(i,-n[0]*h+r[0]*u,h*l,-n[2]*h+r[2]*u);if(h>40&&ct.ground(f.lon,f.lat)+St.belly+6>f.alt||ct.meets(f))return!1}return!0};for(const c of[1,.75,.55,.4,.28])for(const l of[.03,.12,.25]){const h=e*c;if(a(h,l)){const u=re(i,-n[0]*h,h*l,-n[2]*h);Z=$r(u,Cn(t,-Math.atan(l)*57.3));return}}let o=i.alt;for(let c=-e;c<=e*1.5;c+=25)for(const l of[-s,0,s]){const h=re(i,n[0]*c+r[0]*l,0,n[2]*c+r[2]*l),u=ct.ground(h.lon,h.lat);u>o&&(o=u)}Z=$r({...re(i,-n[0]*e,0,-n[2]*e),alt:o+St.belly+60},Cn(t))}const ci=X("#sheet");function Va(i){ci.innerHTML=i,X("#panel").hidden=!1,Ut==="fly"&&(Ut="paused")}let _i=null,Yi=null;function Li(i=!0){X("#panel").hidden=!0,_i&&(ct.scene.remove(_i.group),_i.dispose(),_i=null),Yi=null,Cr=null,In.group.visible=!0,i&&Ut==="paused"&&(Ut="fly")}function Dp(){Va('<h2>Your ribbon</h2><p style="margin:0 0 6px">From here on you write in this. What you have written stays as it is.</p><div id="dyes"></div><div class="row" id="nib"></div><div class="row end"><button class="main" id="no">Keep flying</button><button id="keepit">Keep what you have flown</button></div>');const i=()=>{X("#nib").innerHTML=rn("pen")?`<button id="up" aria-pressed="${!xi}">${xi?"Lift the pen":"The pen is up: put it down"}</button>`:`<p class="earn" style="margin:0;min-height:0"><b>Lift the pen</b>, to leave gaps: not yet. ${fu("pen")}</p>`;const e=ci.querySelector("#up");e&&(e.onclick=()=>{dl(),i()})};sy(X("#dyes"),Ri,e=>{Ga(e),i()}),i();const t=X("#keepit");t.disabled=Ne.seconds<3,t.disabled&&(t.textContent="Nothing flown to keep yet"),t.onclick=()=>{Li(),Lw()},X("#no").onclick=()=>Li()}function Lw(){if(Ne.seconds<3){vn("Fly a little first.");return}const i=Ne.flight(),t=i.n-1;let e=Math.max(0,t-60*i.hz),n=t,s=!1;const r=()=>{const p=jl(i,e,n),g=(p.ink??[]).filter(v=>v.dye!==gs);return s||!g.length?(delete p.ink,{cut:p,dye:Ri}):{cut:p,dye:g[0].dye}};Va(`<h2>Keep this ribbon</h2><div class="two"><div><label for="ra">From <span id="la"></span></label><input id="ra" type="range" min="0" max="${t}" value="${e}"></div><div><label for="rb">To <span id="lb"></span></label><input id="rb" type="range" min="0" max="${t}" value="${n}"></div>
  <div><label for="rn">Name</label><input id="rn" type="text" maxlength="${fi.name}" placeholder="Under the bridge and up"></div><div><label for="rw">Signed</label><input id="rw" type="text" maxlength="${fi.by}" value="${Ee(Qt.get("by",""))}"></div></div><label for="rm">Whoever flies it to the end gets to read</label><textarea id="rm" maxlength="${fi.message}"></textarea>
  <div class="row"><button data-kind="race" aria-pressed="true">Race: beat my time</button><button data-kind="trace" aria-pressed="false">Trace: stay on my line</button></div>
  <details id="rules"><summary>Rings, ceiling, deck</summary><div class="two">
  <div><label for="gr">Rings <span id="lgr"></span></label><input id="gr" type="range" min="0" max="24" value="0"></div><div><label for="gs">Ring size <span id="lgs"></span></label><input id="gs" type="range" min="8" max="120" step="2" value="${Math.round(Math.max(18,St.wing*1.9)/2)*2}"></div>
  <div><label for="gc">Hard ceiling <span id="lgc"></span></label><input id="gc" type="range" min="0" max="40" value="40"></div><div><label for="gd">Hard deck <span id="lgd"></span></label><input id="gd" type="range" min="0" max="40" value="0"></div>
  <div><label for="gl">Off the line by at most <span id="lgl"></span></label><input id="gl" type="range" min="2" max="21" value="21"></div><div><label>Heights are above</label><div class="row" style="margin-top:0"><button data-over="sea" aria-pressed="true">the sea</button><button data-over="ground" aria-pressed="false">the ground</button></div></div></div>
  <p style="font-size:13px;margin:6px 0 0">They are set round the way you flew it, so nobody is asked for what has not been done.</p></details><div class="row" id="inks"><button data-plain="0" aria-pressed="true">As I wrote it</button><button data-plain="1" aria-pressed="false">All in <i style="display:inline-block;width:34px;height:13px;border-radius:4px;vertical-align:-1px;background:${ol(Ri)}"></i></button></div>
  <div class="row end"><button class="main" id="keep">Keep it</button><button id="see">Watch it</button><button id="no">Keep flying</button></div>`);let a="race",o="sea",c=L0;const l=p=>Number(X(p).value),h=()=>{const p=jl(i,e,n);let g=-1/0,v=1/0;for(let T=0;T<p.n;T+=2){const A=Sn(p,T/p.hz).at,b=o==="ground"?ct.ground(A.lon,A.lat):0;b>-1/0&&(g=Math.max(g,A.alt-b),v=Math.min(v,A.alt-b))}const m=T=>5+T*3+T*T*.4,d=l("#gc"),y=l("#gd"),x=l("#gl"),_=St.belly+2;c={rings:h2(new vh(p,a).along,l("#gr")),ring:l("#gs"),ceiling:d===40||g===-1/0?null:Math.ceil(g+m(d)),deck:y===0||v===1/0?null:Math.floor(Math.max(o==="ground"?_:-400,v-m(40-y))),over:o,line:x===21?null:x*5},Cr=new vh(p,a,c);const w=(T,A)=>{X(T).textContent=A},S=c.over==="ground"?"above ground":"above sea";w("#lgr",c.rings.length?String(c.rings.length):"none"),w("#lgs",Qe(c.ring)),w("#lgc",c.ceiling===null?"none":`${Qe(c.ceiling)} ${S}`),w("#lgd",c.deck===null?"none":`${Qe(c.deck)} ${S}`),w("#lgl",c.line===null?"not set":Qe(c.line))},u=p=>{if(ci.classList.toggle("peek",p),p){const g=(e+(n-e)*.3)/i.hz,v=Sn(i,g),m=new ph;m.suit(St.nose+St.tail,95,250),Yi=m.see(v.at,v.q,95,0),$e.userData.at=v}};for(const p of["#gr","#gs","#gc","#gd","#gl"]){const g=X(p);g.oninput=h,g.onpointerdown=()=>u(!0),g.onpointerup=g.onpointercancel=g.onblur=()=>u(!1),g.onkeydown=v=>{/^Arrow/.test(v.key)&&u(!0)},g.onkeyup=()=>u(!1)}for(const p of ci.querySelectorAll("[data-over]"))p.onclick=()=>{o=p.dataset.over,ci.querySelectorAll("[data-over]").forEach(g=>g.setAttribute("aria-pressed",String(g===p))),h()};const f=p=>{n-e<20&&(p===e?e=Math.max(0,n-20):n=Math.min(t,e+20)),X("#say").classList.remove("on"),X("#la").textContent=`${((t-e)/i.hz).toFixed(0)} s ago`,X("#lb").textContent=n===t?"now":`${((t-n)/i.hz).toFixed(0)} s ago`,_i&&(ct.scene.remove(_i.group),_i.dispose());const g=r();_i=za.of(g.cut,g.dye,su(St.wing)),ct.scene.add(_i.group),In.group.visible=!1;const v=Sn(i,p/i.hz),m=new ph;m.suit(St.nose+St.tail,95,250),Yi=m.see(v.at,v.q,95,0),$e.userData.at=v,h()};X("#ra").oninput=p=>{e=Number(p.target.value),f(e)},X("#rb").oninput=p=>{n=Number(p.target.value),f(n)};for(const p of ci.querySelectorAll("[data-kind]"))p.onclick=()=>{a=p.dataset.kind,ci.querySelectorAll("[data-kind]").forEach(g=>g.setAttribute("aria-pressed",String(g===p))),h()};X("#inks").hidden=!i.ink||i.ink.length<2&&i.ink[0]?.dye===Ri;for(const p of ci.querySelectorAll("[data-plain]"))p.onclick=()=>{s=p.dataset.plain==="1",ci.querySelectorAll("[data-plain]").forEach(g=>g.setAttribute("aria-pressed",String(g===p))),f(n)};X("#no").onclick=()=>Li(),X("#see").onclick=()=>Cu(jl(i,e,n),null),X("#keep").onclick=()=>{const p=X("#rw").value;Qt.set("by",p);const{cut:g,dye:v}=r(),m=Wr(gu({kind:a,name:X("#rn").value.trim()||"A ribbon",by:p,message:X("#rm").value,dye:v,day:bp(),at:Sn(g,0).at,flight:g,plane:St.id,real:_e,limits:c}),!0);Ai.keepPost(m.post.id,m.bytes).catch(()=>vn("This browser would not store it. Copy its link to keep it.",5)),Da=m.post.id,Pe("kept"),Pu(m,"Kept")},f(n)}function Pu(i,t){const e=gw(i);Va(`<h2>${Ee(t)}: ${Ee(i.post.name||"a note")}</h2><p>The whole ${i.post.flight?"flight":"note"} is in its link (${(e.length/1e3).toFixed(1)} thousand letters). Whoever opens it can ${i.post.flight?"fly it":"find it"}; nothing is stored anywhere else.</p><div class="row"><button class="main" id="copy">Copy the link</button>${"share"in navigator?'<button id="send">Send it</button>':""}<button id="no">Keep flying</button></div>`),X("#copy").onclick=async()=>{try{await navigator.clipboard.writeText(e),X("#copy").textContent="Copied"}catch{X("#copy").textContent="Could not copy"}};const n=ci.querySelector("#send");n&&(n.onclick=()=>void navigator.share({title:"Air Con See Yell",text:i.post.name,url:e}).catch(()=>{})),X("#no").onclick=()=>Li(),si&&(X("#no").textContent="Back to the map")}function Ip(){const i={...Z.at};Va(`<h2>Yell here</h2><p>It hangs in the air at ${Qe(i.alt,10)}, for whoever flies within ${Qe(70,10)} of it.</p><label for="ym">Message</label><textarea id="ym" maxlength="${fi.message}"></textarea><label for="yw">Signed</label><input id="yw" type="text" maxlength="${fi.by}" value="${Ee(Qt.get("by",""))}"><div class="row"><button class="main" id="keep">Leave it here</button><button id="no">Keep flying</button></div>`),X("#ym").focus(),X("#no").onclick=()=>Li(),X("#keep").onclick=()=>{const t=X("#ym").value.trim(),e=X("#yw").value;if(Qt.set("by",e),!t){X("#ym").focus();return}const n=Wr(gu({kind:"note",name:"",by:e,message:t,dye:Ri,day:bp(),at:i,flight:null,plane:St.id,real:_e}),!0);n.found=!0,Ai.keepPost(n.post.id,n.bytes).catch(()=>{}),Pe("left"),Pu(n,"Left here")}}let si=null,ya=!1;function ca(i){const t=X("#veil");t.classList.contains("on")||(t.hidden=!1,t.offsetWidth,t.classList.add("on"),setTimeout(()=>{i(),requestAnimationFrame(()=>t.classList.remove("on")),setTimeout(()=>{t.classList.contains("on")||(t.hidden=!0)},320)},200))}function Wa(i){if(si)return;const t=Ut==="fly"||Ut==="paused";ya=t||ya&&!!i,ca(()=>{si||(Te&&Cp(),Uh++,Ut="globe",X("#cover").hidden=X("#hud").hidden=X("#marks").hidden=!0,si=new ky(X("#globe"),ii,{all:()=>nn.values(),best:e=>Vr.get(e),clock:Hr,back:()=>ca(Dw),you:()=>ya?{at:Z.at,deg:tr(Z.q)}:null,fly:e=>ca(()=>{Uo(),Lu(nn.get(e))}),watch:e=>ca(()=>{const n=nn.get(e);Uo(),X("#hud").hidden=X("#marks").hidden=!1,Cu(n.post.flight,n,n.post.dye,"globe")}),share:e=>Pu(nn.get(e),"Share"),drop:e=>{const n=nn.get(e);nn.delete(e),zp(n),Ai.dropPost(e)},from:e=>ca(()=>{Uo(),$a({label:`${e.lat.toFixed(4)}, ${e.lon.toFixed(4)}`,...e,wide:0})})},i?{to:i}:t?{from:{lon:Z.at.lon,lat:Z.at.lat,h:4e4}}:{}))})}function Uo(){si?.dispose(),si=null}function Dw(){si&&(Uo(),ya?ct.ground_.ready(Z.at.lon,Z.at.lat,13)?(X("#hud").hidden=X("#marks").hidden=!1,Ut="fly"):ws():Fp())}function Lu(i){const t=i.post.flight?Sn(i.post.flight,0):{at:i.post.at,q:Z.q};Lp(t.at,t.q),ws({to:t.at,deg:tr(t.q)})}function Up(){Va(`<h2>Air Con See Yell</h2><div class="row"><button id="pull" aria-pressed="${Le.pull}">Pull back to climb</button><button id="raid"${rn("raid")?"":" disabled"}>${se?"Call off the invasion":rn("raid")?"Invade this city":"Invade this city: not earned yet"}</button><button id="scars" aria-pressed="${Fs}">Broken stays broken</button><button id="gauges" aria-pressed="${Ir}">Six gauges</button></div><p>${jo?`You have struck ${jo} times and brought down ${js} building${js===1?"":"s"}. `:""}${ct.scars.count?`${ct.scars.count} building${ct.scars.count===1?" is":"s are"} kept broken here.`:""}</p><div class="row"><button id="mend">Mend everything</button></div><h3>Things to earn</h3><div id="kit">${id()}</div><h3><label for="vol">Sound</label></h3><input id="vol" type="range" min="0" max="100" value="${Math.round(Number(Qt.get("volume","0.7"))*100)}">${cl.hasSwitch?`<div class="row"><button id="loud" aria-pressed="${Qt.get("loud","0")==="1"}">Play even when the phone is on silent</button></div>`:""}<div id="luggage"></div><div class="row end"><button class="main" id="no">Keep flying</button></div><p style="font-size:12px">${Ee(sp)}. ${Ee(gp)}. ${Ee(q0)}. ${Ee(Y0)}. Build ${Ee("5c25f80 · 2026-12-28 22:59Z")}</p>`),ay(X("#luggage"),()=>{Ri=du(),fl(),X("#kit").innerHTML=id();const t=X("#raid");t.disabled=!rn("raid"),se||(t.textContent=rn("raid")?"Invade this city":"Invade this city: not earned yet"),rn("raid")||(se=null)}),X("#vol").oninput=t=>{const e=Number(t.target.value)/100;Qt.set("volume",String(e)),an.set(e),an.sound?.ring(!0)};const i=ci.querySelector("#loud");i&&(i.onclick=()=>{const t=i.getAttribute("aria-pressed")!=="true";i.setAttribute("aria-pressed",String(t)),Qt.set("loud",t?"1":"0"),an.set(Number(Qt.get("volume","0.7")),t)}),X("#no").onclick=()=>Li(),X("#raid").onclick=()=>{Li(),se?se=null:Ru()},X("#pull").onclick=t=>{Le.pull=!Le.pull,Qt.set("pull",Le.pull?"1":"0"),t.target.setAttribute("aria-pressed",String(Le.pull))},X("#scars").onclick=t=>{Fs=!Fs,Qt.set("scars",Fs?"1":"0"),t.target.setAttribute("aria-pressed",String(Fs))},X("#gauges").onclick=t=>{xp(!Ir),t.target.setAttribute("aria-pressed",String(Ir))},X("#mend").onclick=()=>{ct.mend(),Ai.dropScars(),X("#mend").textContent="Mended"}}function pl(){const i=(t,e,n,s,r="")=>`<button data-${t}="${e}" aria-pressed="${n}">${s}${r?`<small>${r}</small>`:""}</button>`;return`<div class="choices"><div class="planes" role="group" aria-label="Aeroplane">${Zh.map(t=>i("craft",t.id,t===St,t.name,t.what)).join("")}</div>
  <div class="halves"><div role="group" aria-label="How it flies">${i("real","0",!_e,"Arcade")}${i("real","1",_e,"Real")}</div><div role="group" aria-label="Which side the stick is on">${i("side","0",!qr,"Left stick")}${i("side","1",qr,"Right stick")}</div><div role="group" aria-label="How high a flight begins">${i("high","0",!Ws,"Start low")}${i("high","1",Ws,`At ${Qe(St.high,1e3)}`)}</div></div>
  <p class="how">${_e?"The air decides. Let go of the stick and it holds the way it points. Pull too hard or go too slow and the wing lets go; a building ends the flight. Rudder and throttle are yours.":"It goes where you point it, levels itself, and comes out the far side of a building."}</p></div>`}function ml(i){const t=i.querySelector(".choices"),e=(n,s)=>t.querySelectorAll(`[data-${n}]`).forEach(r=>{r.onclick=()=>{s(r.dataset[n]);const a=document.createElement("div");a.innerHTML=pl(),t.replaceWith(a.firstElementChild),ml(i),kp(),i.querySelector(`[data-${n}="${r.dataset[n]}"]`)?.focus({preventScroll:!0})}});e("craft",n=>pa({craft:n})),e("real",n=>pa({real:n==="1"})),e("side",n=>pa({lefty:n==="1"})),e("high",n=>pa({high:n==="1"}))}function kp(){const i=rn("guns")?"Space fire · ":"",t=rn("pen")?"P lift pen · ":"";X(".keys").textContent=_e?`Arrows or WASD stick · Z C rudder · Shift X throttle · B air brake · ${i}V camera, drag to look · G where and what · K your ribbon · ${t}Y leave a note`:`Arrows or WASD steer · Q E roll · Shift boost · X slow · ${i}V camera, drag to look · G where and what · K your ribbon · ${t}Y leave a note`}function Du(){if(Ut!=="fly")return;Ut="paused",Zo=!1,X("#setup").innerHTML=pl(),ml(X("#setup")),gl(hl()),X("#wait").textContent="";const i=X("#cover");i.classList.add("fly","aloft"),i.hidden=!1,i.scrollTop=0,X("#hud").hidden=X("#marks").hidden=!0}function Iu(){const i=X("#cover");if(!(!i.classList.contains("aloft")||i.hidden)){if(i.hidden=!0,i.classList.remove("aloft"),Zo){Zo=!1,ws();return}X("#hud").hidden=X("#marks").hidden=!1,Ut==="paused"&&(Ut="fly")}}X("#stay").onclick=Iu;X("#pen").onclick=()=>{dl(),X("#pen").blur()};const Np={air:Du,con:Dp,see:()=>Wa(),yell:Ip,menu:Up,cam:Su};for(const i of document.querySelectorAll("#tools [data-do]"))i.onclick=()=>{Ut==="fly"&&Np[i.dataset.do]()};Le.onKey=i=>{if(si&&X("#panel").hidden){si.key(i);return}if(i==="Escape"){!X("#cover").hidden&&X("#cover").classList.contains("aloft")?Iu():Te?Pp():X("#panel").hidden?Ut==="fly"&&Up():Li();return}Ut==="fly"&&(i==="KeyK"?Dp():i==="KeyG"?Du():i==="KeyP"?dl():i==="KeyO"?Wa():i==="KeyY"?Ip():i==="KeyR"?Tp():i==="KeyV"&&Su())};function Fp(){Ut="cover",X("#cover").classList.remove("aloft"),X("#setup").innerHTML=pl(),ml(X("#setup")),X("#cover").hidden=!1,X("#hud").hidden=!0,X("#marks").hidden=!0,X("#wait").textContent=""}let Mi=null;function Op(){X("#places").innerHTML=(Mi?`<button class="go" data-link="1">${Ee(Mi.post.name||"A note")}<small>${Mi.post.kind==="note"?"left":"flown"} by ${Ee(Mi.post.by||"someone")}, sent to you</small></button>`:"")+gd.map((i,t)=>`<button data-i="${t}">${i.name}<small>${i.what}</small></button>`).join("");for(const i of document.querySelectorAll("#places button"))i.onclick=()=>{if(i.dataset.link)Lu(Mi);else{const t=gd[Number(i.dataset.i)].at;Zs({lon:t[0],lat:t[1],alt:Ws?St.high:t[2]+St.room},Cn(t[3])),ws()}}}function $a(i){if(Math.abs(i.lat)>Gy){X("#wait").textContent="The map ends short of the poles. Try somewhere below 84 degrees.";return}qy(i),gl(hl());const t=Math.max(900,Math.min(5e3,i.wide*.7))*Math.max(1,(_e?St.start:St.arcade.cruise)/95),e={lon:i.lon,lat:i.lat,alt:400};if(Ws){Zs({...re(e,0,0,t*3),alt:St.high},Cn(0)),ws();return}Zs(re(e,0,0,t),Cn(0)),ws({to:e,up:220+St.room*.6})}function gl(i){X("#found").innerHTML=i.map((t,e)=>{const[n,...s]=t.label.split(", ");return`<button type="button" data-f="${e}"><b>${Ee(/^-?\d/.test(t.label)&&s.length===1?t.label:n)}</b>${s.length>1?` ${Ee(s.slice(-3).join(", "))}`:""}</button>`}).join(""),X("#found").querySelectorAll("[data-f]").forEach(t=>{t.onclick=()=>$a(i[Number(t.dataset.f)])})}X("#seek").onsubmit=async i=>{i.preventDefault();const t=X("#where").value.trim(),e=X("#seek button");if(!(!t||e.disabled)){e.disabled=!0,X("#wait").textContent="Looking for it";try{const n=await $y(t);X("#wait").textContent=n.length?n.length>1?"Which one?":"":`Nothing on the map is called ${t}. Try adding a city or a country.`,n.length===1?$a(n[0]):n.length&&(gl(n),X("#found button").focus({preventScroll:!0}))}catch(n){X("#wait").textContent=`The place search did not answer (${n.message}). Coordinates like 36.1, -112.1 work without it.`}finally{e.disabled=!1}}};let Uh=0;async function ws(i=null){const t=++Uh;Fp(),X("#cover").classList.add("fly");const e=performance.now(),n=()=>ct.ground_.ready(Z.at.lon,Z.at.lat,13),s=()=>n()&&ct.cities.ready(Z.at)&&ct.cities.wanting<6&&ct.ground_.wanting<12&&ct.marks.waiting===0;for(;!s();){const r=(performance.now()-e)/1e3;if(X("#wait").textContent=`${n()?"Ground is here. Buildings coming":"Fetching the ground"} · ${r.toFixed(0)} s`,r>20&&n()||r>60)break;if(await new Promise(a=>setTimeout(a,120)),t!==Uh)return}if(i&&"deg"in i)Pw(i.to,i.deg);else if(i){const r=a=>Math.max(0,ct.ground(a.lon,a.lat));Z.at.alt=Math.max(r(Z.at),r(i.to))+i.up}for(;ct.ground(Z.at.lon,Z.at.lat)+25+St.belly>Z.at.alt||ct.touches(Z.at,Xn(Z.q),Ie(Z.q));)Z.at.alt+=25;X("#cover").hidden=!0,X("#hud").hidden=!1,X("#marks").hidden=!1,te.reset(),Ut="fly",Jo=null}const Qo=new He,dn=new le;function Iw(){for(const i of nn.values()){const t=De(We.at,i.post.at),e=Math.hypot(...t),n=e<3e4&&Ut!=="cover";if(i.post.flight&&(e<6e4&&!i.ribbon?(i.ribbon=za.of(i.post.flight,i.post.dye,su(Ss(i.post.plane).wing)),ct.scene.add(i.ribbon.group)):e>9e4&&i.ribbon&&zp(i)),dn.set(t[0],t[1]-(t[0]**2+t[2]**2)/12756274+9,t[2],1).applyMatrix4(Qo),!(n&&dn.w>0&&Math.abs(dn.x)<dn.w&&Math.abs(dn.y)<dn.w&&he?.k!==i)){i.mark&&(i.mark.hidden=!0);continue}i.mark||(i.mark=document.createElement("div"),i.mark.className="mark",i.mark.style.setProperty("--c",`#${pn[i.post.dye]?.bands[2]?.toString(16).padStart(6,"0")??"fff"}`),X("#marks").append(i.mark)),i.mark.hidden=!1;const r=`<b>${Ee(i.post.kind==="note"?i.found?i.post.message.slice(0,40):"A yell":i.post.name)}</b>${Po(e)}`;i.mark.dataset.t!==r&&(i.mark.dataset.t=r,i.mark.innerHTML=r),i.mark.style.transform=`translate(${(dn.x/dn.w+1)/2*innerWidth}px,${(1-dn.y/dn.w)/2*innerHeight}px)`,i.mark.style.opacity=String(Math.max(.35,1-e/4e4))}}function zp(i){i.ribbon&&(ct.scene.remove(i.ribbon.group),i.ribbon.dispose(),i.ribbon=null),nn.has(i.post.id)||(i.mark?.remove(),i.mark=null)}let kh=0,yr=0,Nh=60,Bp=!1,tl=!1,wo=0;const xc=(i,t,e)=>{const n=ct.eye.see(t);i.position.set(...n),i.quaternion.set(...e)};function Hp(i){if(requestAnimationFrame(Hp),Bp)return;const t=Math.min(.25,Math.max(.001,(i-kh)/1e3));kh=i,Gp(t)}let So={at:Z.at,q:Z.q};function Gp(i){if(Le.draw(),Ln+=i,Nh+=(1/i-Nh)*.05,Ut==="globe"){si?.frame(i,tl),Fd(i,Z.at);return}if(Ut==="fly"||Ut==="down"||Ut==="watch")for(yr=Math.min(yr+i*Fe,8);yr>=1;)So={at:{...Z.at},q:[...Z.q]},Cw(),yr--;Ut==="down"&&(yp-=i)<=0&&Tp();const t=Math.min(1,yr),e=De(So.at,Z.at),n=Math.hypot(...e)<30?re(So.at,e[0]*t,e[1]*t,e[2]*t):Z.at,s=Math.hypot(...e)<30?jh(So.q,Z.q,t):Z.q;if(Ut==="watch"&&Te){Te.t+=i;const r=Sn(Te.f,Te.t),a=Math.min(Te.t,va(Te.f)-.1),o=De(Sn(Te.f,a).at,Sn(Te.f,a+.1).at);Dh=[o[0]*10,o[1]*10,o[2]*10];const c=Te.cam.see(Math.min(Te.t,va(Te.f)),i);We=te.away?Gr.see(r.at,r.q,Math.hypot(...Dh),i,1,te.turned(i)):c,Te.t>va(Te.f)+1.5&&(Te.t=0),_c(i,r.at),xc($e,r.at,r.q),$e.visible=!0,ys.visible=!1}else if(Ut==="cover"){wo+=i*.05;const r=700;We={at:{...re(Z.at,Math.sin(wo)*r,0,Math.cos(wo)*r),alt:Math.max(Z.at.alt+160,ct.ground(Z.at.lon,Z.at.lat)+260)},q:Cn(-wo*180/Math.PI,-14),fov:60},_c(i,Z.at),$e.visible=!1}else{Yi?We=Yi:Ut!=="down"&&((Le.head[0]||Le.head[1])&&te.look(Le.head[0]*i*2.2,Le.head[1]*i*2.2),We=te.see(n,s,Z.v,i,(c,l)=>Math.max(0,ct.ground(c,l))),Ut==="fly"&&In.follow({at:n,q:s},i)),$e.engine(_e&&St.aero.wet>St.aero.dry?Math.max(0,(Z.real?.power??0)-wi)/(1-wi):!_e&&Pr?.boost?1:0,i,Ln);const r=ct.ground(We.at.lon,We.at.lat);We.at.alt<r+2&&(We={...We,at:{...We.at,alt:r+2}}),ma={at:n,q:s};const a=Z.v;_c(i,re(Z.at,a[0]*14,0,a[2]*14));const o=Yi?$e.userData.at:{at:n,q:s};if(xc($e,o.at,o.q),$e.visible=Ut!=="down"&&(!!Yi||!te.inside),he){const c=Sn(he.k.post.flight,he.a.ticks/Fe);if(xc(ys,c.at,c.q),ys.visible=he.a.ticks/Fe<he.k.course.par,he.k.ribbon){const l=he.k.course;let h=0;for(;h<l.along.length-1&&l.along[h]<he.a.along;)h++;he.k.ribbon.mat.uniforms.uDone.value=h/he.k.post.flight.hz,he.k.ribbon.mat.uniforms.uGlow.value=.8}}}Ut==="fly"&&ct.ready(Z.at),Fd(i,Ut==="watch"&&Te?Sn(Te.f,Te.t).at:n),Iw(),Uw(i),tl||ii.render(ct.scene,zn),kw(i)}function _c(i,t){zn.quaternion.set(...We.q),Math.abs(zn.fov-We.fov)>.01&&(zn.fov=We.fov*(zn.aspect<.8?1.12:1),zn.updateProjectionMatrix()),zn.updateMatrixWorld(),ct.draw(We.at,Ln,i,t),Qo.multiplyMatrices(zn.projectionMatrix,zn.matrixWorldInverse);const e=2*Math.tan(zn.fov*Math.PI/360)/ii.domElement.height,n=!he&&!Cr&&Ut==="fly"?[...nn.values()].find(a=>a.post.limits&&Math.hypot(...De(Z.at,a.post.at))<2500):null,s=Cr??he?.k.course??n?.course??null,r=Cr&&Yi?$e.userData.at.at:Z.at;_p.update(ct.eye,Ut==="watch"?Te?.k?.course??null:s,Cr?null:he?.a??null,r,(a,o)=>ct.ground(a,o),Ln,i,e),Mp.update(Ut==="fly"?he:null,Z,ct.ground(Z.at.lon,Z.at.lat),Qo,ct.eye,Ln,i),yu.update(se,ct.eye,Ln),In.update(ct.eye,e),bu.update(Vs,ct.eye,(Math.min(1,yr)-1)/Fe,Z.v,Ew()),_i?.update(ct.eye,e);for(const a of nn.values())a.ribbon?.update(ct.eye,e)}let ha=null,Hd=0;function Uw(i){const t=X("#sight"),e=Ut==="fly"&&te.cam==="nose"&&te.inside&&rn("guns");if(t.hidden=!e,!e){ha=null;return}(!ha||(Hd-=i)<=0)&&(Hd=.05,ha=gM(di.gun,Z.at,Z.q,Z.v,s=>s.alt<ct.ground(s.lon,s.lat)||ct.meets(s)!==null,es(Z.at.alt).rho/1.225));const n=De(We.at,ha.at);if(dn.set(n[0],n[1],n[2],1).applyMatrix4(Qo),dn.w<=0){t.hidden=!0;return}t.classList.toggle("on",ha.hit),t.style.transform=`translate(${(dn.x/dn.w+1)/2*innerWidth}px,${(1-dn.y/dn.w)/2*innerHeight}px)`}let Gd=0,Mc=0;function kw(i){Ln>wu&&X("#say").classList.remove("on");{const e=X("#ahead"),n=te.away&&(Ut==="fly"||Ut==="watch");e.hidden===n&&(e.hidden=!n),n&&e.style.setProperty("--a",`${(-te.swing.yaw*180/Math.PI).toFixed(1)}deg`)}if(Ir&&Ut!=="watch"&&(Ko.read(Z,i),tl||Ko.draw()),Mc+=i,(Gd-=i)>0)return;Gd=.1,Ut==="fly"&&vw(Math.min(.5,Mc)),Mc=0,xw(),X("#speed").textContent=String(Math.round(_M(Oa(Z)))),X("#height").textContent=(Math.round(Z.at.alt*wr/10)*10).toLocaleString(),X("#course").textContent=String(Math.round(tr(Z.q))%360).padStart(3,"0"),Le.show();const t=Z.real;if(t&&(X("#power").textContent=String(Math.round(Le.lever*100)),X("#gee").textContent=t.g.toFixed(1),Ln-Ih>5&&(Bs=t.g,Ih=Ln),X("#most").textContent=Bs>2&&Bs>t.g+.2?` max ${Bs.toFixed(1)}`:"",X("#aoa").textContent=String(Math.round(t.aoa*180/Math.PI)),X("#lever").classList.toggle("burn",St.aero.wet>St.aero.dry&&Le.lever>wi)),X("#stall").hidden=!(t&&Ut==="fly"&&(t.stalled>.35||t.aoa>St.aero.stall*.88)),X("#run").hidden=!he&&!se,se&&!he&&(X("#runname").textContent=`Wave ${se.wave} · ${se.score.toLocaleString()}`,X("#bar i").style.width=`${$o(se)/se.saucers.length*100}%`,X("#run").classList.remove("off"),X("#runline").textContent=`${$o(se)} saucers · ${js-Au} buildings lost`),he){const{a:e,k:n}=he;X("#runname").textContent=n.post.name,X("#bar i").style.width=`${e.share*100}%`,X("#run").classList.toggle("off",!e.on),X("#runline").textContent=e.on?`${Hr(e.ticks/Fe)} of ${Hr(n.course.par)} · ${Qe(e.off)} off`:`Off the ribbon by ${Qe(e.off)}`}}ct.recall=async i=>{if(!Fs)return;const t=await Ai.scars(i).catch(()=>null);t&&ct.scars.merge(i,t)};async function Uu(){if(Fs){ct.settle();for(const i of[...ct.changed]){ct.changed.delete(i);const t=ct.scars.tiles.get(i);t&&await Ai.keepScars(i,t).catch(()=>{})}}}setInterval(()=>{Uu(),pu()},8e3);document.addEventListener("visibilitychange",()=>{document.hidden&&(Uu(),pu())});ct.warm(ii,zn,[bu.mesh.clone(),...yu.warm()]);X("#credit").textContent=`${sp} · ${gp} · ${q0} · ${Y0}`;async function Nw(){const i=/[#&]r=([\w-]+)/.exec(location.hash);if(i)try{Mi=Wr(xy(i[1]),!1),Mi||(X("#wait").textContent="That link does not hold a ribbon this game can read.")}catch{X("#wait").textContent="That link is damaged."}Mi&&Ai.keepPost(Mi.post.id,Mi.bytes).catch(()=>{}),await Promise.all([mw(),Ai.posts().then(n=>n.forEach(s=>Wr(s,!0))).catch(()=>{}),Ai.best().then(n=>{Vr=n}).catch(()=>{})]),wp();const t=[...nn.values()].filter(n=>n.mine);t.some(n=>n.post.flight)&&Pe("kept"),t.some(n=>!n.post.flight)&&Pe("left"),si?.reload(),Op();const e=Ha.get("at")?.split(",").map(Number);e&&e.length>=2&&e.every(Number.isFinite)&&(e.length===2?$a({label:`${e[0]}, ${e[1]}`,lat:e[0],lon:e[1],wide:0}):(Zs({lat:e[0],lon:e[1],alt:e[2]??300},Cn(e[3]??0)),ws()))}X("#world").onclick=()=>{ya=!1,Wa()};Ep();Z=$r(Z.at,Z.q);fl();X("#setup").innerHTML=pl();ml(X("#setup"));gl(hl());Op();Nw();requestAnimationFrame(i=>{kh=i,Hp(i)});Ha.get("test")&&Object.assign(window,{__acsy:{get plane(){return Z},get mode(){return Ut},get fps(){return Nh},earth:ct,known:nn,renderer:ii,hands:Le,rec:Ne,trail:In,place:(i,t,e,n,s=0)=>(Zs({lat:i,lon:t,alt:e},Cn(n,s)),ws()),pause:i=>{Bp=i},blind:i=>{tl=i},advance:Gp,setMode:i=>{Ut=i},setAuto:i=>{Jo=i},change:pa,get craft(){return St},get real(){return _e},jet:$e,chase:Gr,eyes:te,gauges:Ko,speaker:an,Sound:Os,earn:Pe,goTo:$a,acts:Np,closePanel:Li,watch:Cu,toPost:Lu,setView:i=>{Yi=i,i&&($e.userData.at={at:Z.at,q:Z.q})},heading:Cn,kAt:Qs,offset:De,moved:re,noseOf:Ie,compass:tr,pack:gu,known_:Wr,get globe(){return si},see:Wa,run:()=>he,raid:()=>se,invade:Ru,arm:()=>{ry(),fl()},shots:Vs,trigger:di,write:Ga,lift:dl,aloft:Du,stay:Iu,get ink(){return Ri},placeOf:Ca,saveScars:Uu,fall:async i=>{for(let t=0;t<i;t++)ct.tick(),await ct.wreck.caught()},stats:()=>({broken:jo,felled:js,...ct.wreck.counts,ms:ct.wreck.ms,buildings:ct.cities.buildings,streets:{...ct.streets.count_,ms:ct.streets.ms.map(Math.round)},cityMB:ct.cities.bytes/1e6,triangles:ii.info.render.triangles,calls:ii.info.render.calls,ground:ct.ground_.drawn,marks:ct.marks.count})}});
