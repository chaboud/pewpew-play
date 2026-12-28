(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bh="180",Ep=0,Au=1,Tp=2,bd=1,Ap=2,Fi=3,gs=0,Cn=1,Qe=2,ds=0,wr=1,oc=2,Ru=3,Cu=4,Rp=5,Ls=100,Cp=101,Pp=102,Lp=103,Dp=104,Ip=200,Up=201,Np=202,Fp=203,lc=204,cc=205,kp=206,Op=207,zp=208,Bp=209,Hp=210,Gp=211,Vp=212,Wp=213,qp=214,hc=0,uc=1,fc=2,Hs=3,dc=4,pc=5,mc=6,gc=7,wd=0,$p=1,Xp=2,ps=0,Yp=1,Kp=2,jp=3,Zp=4,Jp=5,Qp=6,tm=7,Sd=300,Tr=301,Ar=302,vc=303,xc=304,$o=306,_c=1e3,ls=1001,Mc=1002,Bn=1003,em=1004,Oa=1005,gi=1006,hl=1007,cs=1008,qi=1009,Ed=1010,Td=1011,pa=1012,wh=1013,Gs=1014,vi=1015,Ea=1016,Sh=1017,Eh=1018,ma=1020,Ad=35902,Rd=35899,Cd=1021,Pd=1022,Zn=1023,ga=1026,va=1027,Ld=1028,Th=1029,Dd=1030,Ah=1031,Rh=1033,po=33776,mo=33777,go=33778,vo=33779,yc=35840,bc=35841,wc=35842,Sc=35843,Ec=36196,Tc=37492,Ac=37496,Rc=37808,Cc=37809,Pc=37810,Lc=37811,Dc=37812,Ic=37813,Uc=37814,Nc=37815,Fc=37816,kc=37817,Oc=37818,zc=37819,Bc=37820,Hc=37821,Gc=36492,Vc=36494,Wc=36495,qc=36283,$c=36284,Xc=36285,Yc=36286,nm=3200,im=3201,sm=0,rm=1,os="",En="srgb",Vs="srgb-linear",So="linear",pe="srgb",js=7680,Pu=519,am=512,om=513,lm=514,Id=515,cm=516,hm=517,um=518,fm=519,Lu=35044,Eo=35048,Ke="300 es",xi=2e3,To=2001;class zr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ul=Math.PI/180,Kc=180/Math.PI;function Ta(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function dm(n,t){return(n%t+t)%t}function fl(n,t,e){return(1-e)*n+e*t}function $r(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Sn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class $t{constructor(t=0,e=0){$t.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Br{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==p||h!==g){let m=1-o;const d=l*f+c*p+h*g+u*v,y=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const w=Math.sqrt(x),E=Math.atan2(w,d*y);m=Math.sin(m*E)/w,o=Math.sin(o*E)/w}const _=o*y;if(l=l*m+f*_,c=c*m+p*_,h=h*m+g*_,u=u*m+v*_,m===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-o*p,t[e+2]=c*g+h*p+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(t=0,e=0,i=0){V.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Du.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return dl.copy(this).projectOnVector(t),this.sub(dl)}reflect(t){return this.sub(dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const dl=new V,Du=new Br;class Xt{constructor(t,e,i,s,r,a,o,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],v=s[0],m=s[3],d=s[6],y=s[1],x=s[4],_=s[7],w=s[2],E=s[5],T=s[8];return r[0]=a*v+o*y+l*w,r[3]=a*m+o*x+l*E,r[6]=a*d+o*_+l*T,r[1]=c*v+h*y+u*w,r[4]=c*m+h*x+u*E,r[7]=c*d+h*_+u*T,r[2]=f*v+p*y+g*w,r[5]=f*m+p*x+g*E,r[8]=f*d+p*_+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=e*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(pl.makeScale(t,e)),this}rotate(t){return this.premultiply(pl.makeRotation(-t)),this}translate(t,e){return this.premultiply(pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const pl=new Xt;function Ud(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ao(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pm(){const n=Ao("canvas");return n.style.display="block",n}const Iu={};function xa(n){n in Iu||(Iu[n]=!0,console.warn(n))}function mm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Uu=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gm(){const n={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?So:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vs]:{primaries:t,whitePoint:i,transfer:So,toXYZ:Uu,fromXYZ:Nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:Uu,fromXYZ:Nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),n}const re=gm();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Zs;class vm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Zs===void 0&&(Zs=Ao("canvas")),Zs.width=t.width,Zs.height=t.height;const s=Zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Zs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ao("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gi(e[i]/255)*255):e[i]=Gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xm=0;class Ch{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Ta(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ml(s[a].image)):r.push(ml(s[a]))}else r=ml(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _m=0;const gl=new V;class fn extends zr{constructor(t=fn.DEFAULT_IMAGE,e=fn.DEFAULT_MAPPING,i=ls,s=ls,r=gi,a=cs,o=Zn,l=qi,c=fn.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Ta(),this.name="",this.source=new Ch(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _c:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case Mc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _c:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case Mc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Sd;fn.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,i=0,s=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,_=(p+1)/2,w=(d+1)/2,E=(h+f)/4,T=(u+v)/4,R=(g+m)/4;return x>_&&x>w?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=E/i,r=T/i):_>w?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=R/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=T/r,s=R/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mm extends zr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new fn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:gi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ch(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ws extends Mm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Nd extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ym extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Aa{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),za.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),za.copy(i.boundingBox)),za.applyMatrix4(t.matrixWorld),this.union(za)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xr),Ba.subVectors(this.max,Xr),Js.subVectors(t.a,Xr),Qs.subVectors(t.b,Xr),tr.subVectors(t.c,Xr),Zi.subVectors(Qs,Js),Ji.subVectors(tr,Qs),ws.subVectors(Js,tr);let e=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-ws.z,ws.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,ws.z,0,-ws.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-ws.y,ws.x,0];return!vl(e,Js,Qs,tr,Ba)||(e=[1,0,0,0,1,0,0,0,1],!vl(e,Js,Qs,tr,Ba))?!1:(Ha.crossVectors(Zi,Ji),e=[Ha.x,Ha.y,Ha.z],vl(e,Js,Qs,tr,Ba))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ci=[new V,new V,new V,new V,new V,new V,new V,new V],ei=new V,za=new Aa,Js=new V,Qs=new V,tr=new V,Zi=new V,Ji=new V,ws=new V,Xr=new V,Ba=new V,Ha=new V,Ss=new V;function vl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ss.fromArray(n,r);const o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=t.dot(Ss),c=e.dot(Ss),h=i.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const bm=new Aa,Yr=new V,xl=new V;class Hr{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):bm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);const e=Yr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Yr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(xl)),this.expandByPoint(Yr.copy(t.center).sub(xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Pi=new V,_l=new V,Ga=new V,Qi=new V,Ml=new V,Va=new V,yl=new V;class wm{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){_l.copy(t).add(e).multiplyScalar(.5),Ga.copy(e).sub(t).normalize(),Qi.copy(this.origin).sub(_l);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ga),o=Qi.dot(this.direction),l=-Qi.dot(Ga),c=Qi.lengthSq(),h=Math.abs(1-a*a);let u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_l).addScaledVector(Ga,f),p}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);const i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,i,s,r){Ml.subVectors(e,t),Va.subVectors(i,t),yl.crossVectors(Ml,Va);let a=this.direction.dot(yl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qi.subVectors(this.origin,t);const l=o*this.direction.dot(Va.crossVectors(Qi,Va));if(l<0)return null;const c=o*this.direction.dot(Ml.cross(Qi));if(c<0||l+c>a)return null;const h=-o*Qi.dot(yl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ze{constructor(t,e,i,s,r,a,o,l,c,h,u,f,p,g,v,m){ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,p,g,v,m)}set(t,e,i,s,r,a,o,l,c,h,u,f,p,g,v,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ze().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),a=1/er.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sm,t,Em)}lookAt(t,e,i){const s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),ts.crossVectors(i,In),ts.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),ts.crossVectors(i,In)),ts.normalize(),Wa.crossVectors(In,ts),s[0]=ts.x,s[4]=Wa.x,s[8]=In.x,s[1]=ts.y,s[5]=Wa.y,s[9]=In.y,s[2]=ts.z,s[6]=Wa.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],v=i[6],m=i[10],d=i[14],y=i[3],x=i[7],_=i[11],w=i[15],E=s[0],T=s[4],R=s[8],b=s[12],M=s[1],C=s[5],P=s[9],I=s[13],O=s[2],B=s[6],F=s[10],z=s[14],N=s[3],q=s[7],X=s[11],Q=s[15];return r[0]=a*E+o*M+l*O+c*N,r[4]=a*T+o*C+l*B+c*q,r[8]=a*R+o*P+l*F+c*X,r[12]=a*b+o*I+l*z+c*Q,r[1]=h*E+u*M+f*O+p*N,r[5]=h*T+u*C+f*B+p*q,r[9]=h*R+u*P+f*F+p*X,r[13]=h*b+u*I+f*z+p*Q,r[2]=g*E+v*M+m*O+d*N,r[6]=g*T+v*C+m*B+d*q,r[10]=g*R+v*P+m*F+d*X,r[14]=g*b+v*I+m*z+d*Q,r[3]=y*E+x*M+_*O+w*N,r[7]=y*T+x*C+_*B+w*q,r[11]=y*R+x*P+_*F+w*X,r[15]=y*b+x*I+_*z+w*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*p-i*l*p)+v*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+d*(-s*o*h-e*l*u+e*o*f+s*a*u-i*a*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],v=t[13],m=t[14],d=t[15],y=u*m*c-v*f*c+v*l*p-o*m*p-u*l*d+o*f*d,x=g*f*c-h*m*c-g*l*p+a*m*p+h*l*d-a*f*d,_=h*v*c-g*u*c+g*o*p-a*v*p-h*o*d+a*u*d,w=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,E=e*y+i*x+s*_+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=y*T,t[1]=(v*f*r-u*m*r-v*s*p+i*m*p+u*s*d-i*f*d)*T,t[2]=(o*m*r-v*l*r+v*s*c-i*m*c-o*s*d+i*l*d)*T,t[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*p-i*l*p)*T,t[4]=x*T,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*T,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*d-e*l*d)*T,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*T,t[8]=_*T,t[9]=(g*u*r-h*v*r-g*i*p+e*v*p+h*i*d-e*u*d)*T,t[10]=(a*v*r-g*o*r+g*i*c-e*v*c-a*i*d+e*o*d)*T,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*T,t[12]=w*T,t[13]=(h*v*s-g*u*s+g*i*f-e*v*f-h*i*m+e*u*m)*T,t[14]=(g*o*s-a*v*s-g*i*l+e*v*l+a*i*m-e*o*m)*T,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*f+e*o*f)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,g=r*u,v=a*h,m=a*u,d=o*u,y=l*c,x=l*h,_=l*u,w=i.x,E=i.y,T=i.z;return s[0]=(1-(v+d))*w,s[1]=(p+_)*w,s[2]=(g-x)*w,s[3]=0,s[4]=(p-_)*E,s[5]=(1-(f+d))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+x)*T,s[9]=(m-y)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=er.set(s[0],s[1],s[2]).length();const a=er.set(s[4],s[5],s[6]).length(),o=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ni.copy(this);const c=1/r,h=1/a,u=1/o;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,e.setFromRotationMatrix(ni),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=xi,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s);let g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===xi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===To)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=xi,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s);let g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===xi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===To)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const er=new V,ni=new ze,Sm=new V(0,0,0),Em=new V(1,1,1),ts=new V,Wa=new V,In=new V,Fu=new ze,ku=new Br;class $i{constructor(t=0,e=0,i=0,s=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ku.setFromEuler(this),this.setFromQuaternion(ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class Fd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Tm=0;const Ou=new V,nr=new Br,Li=new ze,qa=new V,Kr=new V,Am=new V,Rm=new Br,zu=new V(1,0,0),Bu=new V(0,1,0),Hu=new V(0,0,1),Gu={type:"added"},Cm={type:"removed"},ir={type:"childadded",child:null},bl={type:"childremoved",child:null};class Hn extends zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Hn.DEFAULT_UP.clone();const t=new V,e=new $i,i=new Br,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new Xt}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=Hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(zu,t)}rotateY(t){return this.rotateOnAxis(Bu,t)}rotateZ(t){return this.rotateOnAxis(Hu,t)}translateOnAxis(t,e){return Ou.copy(t).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zu,t)}translateY(t){return this.translateOnAxis(Bu,t)}translateZ(t){return this.translateOnAxis(Hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qa.copy(t):qa.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Kr,qa,this.up):Li.lookAt(qa,Kr,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Li),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gu),ir.child=t,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cm),bl.child=t,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gu),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,t,Am),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,Rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Hn.DEFAULT_UP=new V(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ii=new V,Di=new V,wl=new V,Ii=new V,sr=new V,rr=new V,Vu=new V,Sl=new V,El=new V,Tl=new V,Al=new ue,Rl=new ue,Cl=new ue;class ai{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ii.subVectors(t,e),s.cross(ii);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ii.subVectors(s,e),Di.subVectors(i,e),wl.subVectors(t,e);const a=ii.dot(ii),o=ii.dot(Di),l=ii.dot(wl),c=Di.dot(Di),h=Di.dot(wl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Al.setScalar(0),Rl.setScalar(0),Cl.setScalar(0),Al.fromBufferAttribute(t,e),Rl.fromBufferAttribute(t,i),Cl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Al,r.x),a.addScaledVector(Rl,r.y),a.addScaledVector(Cl,r.z),a}static isFrontFacing(t,e,i,s){return ii.subVectors(i,e),Di.subVectors(t,e),ii.cross(Di).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ii.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ai.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return ai.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;sr.subVectors(s,i),rr.subVectors(r,i),Sl.subVectors(t,i);const l=sr.dot(Sl),c=rr.dot(Sl);if(l<=0&&c<=0)return e.copy(i);El.subVectors(t,s);const h=sr.dot(El),u=rr.dot(El);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(sr,a);Tl.subVectors(t,r);const p=sr.dot(Tl),g=rr.dot(Tl);if(g>=0&&p<=g)return e.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(rr,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Vu.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Vu,o);const d=1/(m+v+f);return a=v*d,o=f*d,e.copy(i).addScaledVector(sr,a).addScaledVector(rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},$a={h:0,s:0,l:0};function Pl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class he{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=dm(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Pl(a,r,t+1/3),this.g=Pl(a,r,t),this.b=Pl(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=En){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){const i=kd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return re.workingToColorSpace(on.copy(this),t),Math.round(jt(on.r*255,0,255))*65536+Math.round(jt(on.g*255,0,255))*256+Math.round(jt(on.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(on.copy(this),e);const i=on.r,s=on.g,r=on.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=En){re.workingToColorSpace(on.copy(this),t);const e=on.r,i=on.g,s=on.b;return t!==En?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(es),t.getHSL($a);const i=fl(es.h,$a.h,e),s=fl(es.s,$a.s,e),r=fl(es.l,$a.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new he;he.NAMES=kd;let Pm=0;class Xo extends zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Ta(),this.name="",this.type="Material",this.blending=wr,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=cc,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==wr&&(i.blending=this.blending),this.side!==gs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lc&&(i.blendSrc=this.blendSrc),this.blendDst!==cc&&(i.blendDst=this.blendDst),this.blendEquation!==Ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==js&&(i.stencilFail=this.stencilFail),this.stencilZFail!==js&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==js&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ro extends Xo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ke=new V,Xa=new $t;let Lm=0;class ne{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Lu,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=$r(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Sn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$r(e,this.array)),e}setX(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$r(e,this.array)),e}setY(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$r(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$r(e,this.array)),e}setW(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Sn(e,this.array),i=Sn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Sn(e,this.array),i=Sn(i,this.array),s=Sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Sn(e,this.array),i=Sn(i,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lu&&(t.usage=this.usage),t}}class Od extends ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class zd extends ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Se extends ne{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Dm=0;const Xn=new ze,Ll=new Hn,ar=new V,Un=new Aa,jr=new Aa,qe=new V;class Fe extends zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ud(t)?zd:Od)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,i){return Xn.makeTranslation(t,e,i),this.applyMatrix4(Xn),this}scale(t,e,i){return Xn.makeScale(t,e,i),this.applyMatrix4(Xn),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Se(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Aa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){const i=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];jr.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(Un.min,jr.min),Un.expandByPoint(qe),qe.addVectors(Un.max,jr.max),Un.expandByPoint(qe)):(Un.expandByPoint(jr.min),Un.expandByPoint(jr.max))}Un.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qe.fromBufferAttribute(o,c),l&&(ar.fromBufferAttribute(t,c),qe.add(ar)),s=Math.max(s,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ne(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new V,l[R]=new V;const c=new V,h=new V,u=new V,f=new $t,p=new $t,g=new $t,v=new V,m=new V;function d(R,b,M){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(f),g.sub(f);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[R].add(v),o[b].add(v),o[M].add(v),l[R].add(m),l[b].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,b=y.length;R<b;++R){const M=y[R],C=M.start,P=M.count;for(let I=C,O=C+P;I<O;I+=3)d(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const x=new V,_=new V,w=new V,E=new V;function T(R){w.fromBufferAttribute(s,R),E.copy(w);const b=o[R];x.copy(b),x.sub(w.multiplyScalar(w.dot(b))).normalize(),_.crossVectors(E,b);const C=_.dot(l[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,C)}for(let R=0,b=y.length;R<b;++R){const M=y[R],C=M.start,P=M.count;for(let I=C,O=C+P;I<O;I+=3)T(t.getX(I+0)),T(t.getX(I+1)),T(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new ne(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wu=new ze,Es=new wm,Ya=new Hr,qu=new V,Ka=new V,ja=new V,Za=new V,Dl=new V,Ja=new V,$u=new V,Qa=new V;class ae extends Hn{constructor(t=new Fe,e=new Ro){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ja.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Dl.fromBufferAttribute(u,t),a?Ja.addScaledVector(Dl,h):Ja.addScaledVector(Dl.sub(e),h))}e.add(Ja)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ya.copy(i.boundingSphere),Ya.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(Ya.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Ya,qu)===null||Es.origin.distanceToSquared(qu)>(t.far-t.near)**2))&&(Wu.copy(r).invert(),Es.copy(t.ray).applyMatrix4(Wu),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],d=a[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,w=x;_<w;_+=3){const E=o.getX(_),T=o.getX(_+1),R=o.getX(_+2);s=to(this,d,t,i,c,h,u,E,T,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const y=o.getX(m),x=o.getX(m+1),_=o.getX(m+2);s=to(this,a,t,i,c,h,u,y,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],d=a[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,w=x;_<w;_+=3){const E=_,T=_+1,R=_+2;s=to(this,d,t,i,c,h,u,E,T,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const y=m,x=m+1,_=m+2;s=to(this,a,t,i,c,h,u,y,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Im(n,t,e,i,s,r,a,o){let l;if(t.side===Cn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===gs,o),l===null)return null;Qa.copy(o),Qa.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Qa);return c<e.near||c>e.far?null:{distance:c,point:Qa.clone(),object:n}}function to(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Ka),n.getVertexPosition(l,ja),n.getVertexPosition(c,Za);const h=Im(n,t,e,i,Ka,ja,Za,$u);if(h){const u=new V;ai.getBarycoord($u,Ka,ja,Za,u),s&&(h.uv=ai.getInterpolatedAttribute(s,o,l,c,u,new $t)),r&&(h.uv1=ai.getInterpolatedAttribute(r,o,l,c,u,new $t)),a&&(h.normal=ai.getInterpolatedAttribute(a,o,l,c,u,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new V,materialIndex:0};ai.getNormal(Ka,ja,Za,f.normal),h.face=f,h.barycoord=u}return h}class Gr extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(u,2));function g(v,m,d,y,x,_,w,E,T,R,b){const M=_/T,C=w/R,P=_/2,I=w/2,O=E/2,B=T+1,F=R+1;let z=0,N=0;const q=new V;for(let X=0;X<F;X++){const Q=X*C-I;for(let ft=0;ft<B;ft++){const vt=ft*M-P;q[v]=vt*y,q[m]=Q*x,q[d]=O,c.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[d]=E>0?1:-1,h.push(q.x,q.y,q.z),u.push(ft/T),u.push(1-X/R),z+=1}}for(let X=0;X<R;X++)for(let Q=0;Q<T;Q++){const ft=f+Q+B*X,vt=f+Q+B*(X+1),Dt=f+(Q+1)+B*(X+1),_t=f+(Q+1)+B*X;l.push(ft,vt,_t),l.push(vt,Dt,_t),N+=6}o.addGroup(p,N,b),p+=N,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Rr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function vn(n){const t={};for(let e=0;e<n.length;e++){const i=Rr(n[e]);for(const s in i)t[s]=i[s]}return t}function Um(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const Nm={clone:Rr,merge:vn};var Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xi extends Xo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rr(t.uniforms),this.uniformsGroups=Um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Hd extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ns=new V,Xu=new $t,Yu=new $t;class On extends Hd{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Kc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kc*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,Xu,Yu),e.subVectors(Yu,Xu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ul*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const or=-90,lr=1;class Om extends Hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new On(or,lr,t,e);s.layers=this.layers,this.add(s);const r=new On(or,lr,t,e);r.layers=this.layers,this.add(r);const a=new On(or,lr,t,e);a.layers=this.layers,this.add(a);const o=new On(or,lr,t,e);o.layers=this.layers,this.add(o);const l=new On(or,lr,t,e);l.layers=this.layers,this.add(l);const c=new On(or,lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===To)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Gd extends fn{constructor(t=[],e=Tr,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zm extends Ws{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Gd(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gr(5,5,5),r=new Xi({name:"CubemapFromEquirect",uniforms:Rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:ds});r.uniforms.tEquirect.value=e;const a=new ae(s,r),o=e.minFilter;return e.minFilter===cs&&(e.minFilter=gi),new Om(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class bn extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bm={type:"move"};class Il{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new bn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class jc extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Vd extends fn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Bn,h=Bn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vs extends ne{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ul=new V,Hm=new V,Gm=new Xt;class Cs{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Ul.subVectors(i,e).cross(Hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ul),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Gm.getNormalMatrix(t),s=this.coplanarPoint(Ul).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ts=new Hr,Vm=new $t(.5,.5),eo=new V;class Wd{constructor(t=new Cs,e=new Cs,i=new Cs,s=new Cs,r=new Cs,a=new Cs){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=xi,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],v=r[9],m=r[10],d=r[11],y=r[12],x=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-a,p-h,d-g,w-y).normalize(),s[1].setComponents(c+a,p+h,d+g,w+y).normalize(),s[2].setComponents(c+o,p+u,d+v,w+x).normalize(),s[3].setComponents(c-o,p-u,d-v,w-x).normalize(),i)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,p-f,d-m,w-_).normalize();else if(s[4].setComponents(c-l,p-f,d-m,w-_).normalize(),e===xi)s[5].setComponents(c+l,p+f,d+m,w+_).normalize();else if(e===To)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);const e=Vm.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(eo.x=s.normal.x>0?t.max.x:t.min.x,eo.y=s.normal.y>0?t.max.y:t.min.y,eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class qd extends fn{constructor(t,e,i=Gs,s,r,a,o=Bn,l=Bn,c,h=ga,u=1){if(h!==ga&&h!==va)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ch(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class $d extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ph extends Fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new V,h=new $t;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ph(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Lh extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],p=[];let g=0;const v=[],m=i/2;let d=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(p,2));function y(){const _=new V,w=new V;let E=0;const T=(e-t)/i;for(let R=0;R<=r;R++){const b=[],M=R/r,C=M*(e-t)+t;for(let P=0;P<=s;P++){const I=P/s,O=I*l+o,B=Math.sin(O),F=Math.cos(O);w.x=C*B,w.y=-M*i+m,w.z=C*F,u.push(w.x,w.y,w.z),_.set(B,T,F).normalize(),f.push(_.x,_.y,_.z),p.push(I,1-M),b.push(g++)}v.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){const M=v[b][R],C=v[b+1][R],P=v[b+1][R+1],I=v[b][R+1];(t>0||b!==0)&&(h.push(M,C,I),E+=3),(e>0||b!==r-1)&&(h.push(C,P,I),E+=3)}c.addGroup(d,E,0),d+=E}function x(_){const w=g,E=new $t,T=new V;let R=0;const b=_===!0?t:e,M=_===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;const C=g;for(let P=0;P<=s;P++){const O=P/s*l+o,B=Math.cos(O),F=Math.sin(O);T.x=b*F,T.y=m*M,T.z=b*B,u.push(T.x,T.y,T.z),f.push(0,M,0),E.x=B*.5+.5,E.y=F*.5*M+.5,p.push(E.x,E.y),g++}for(let P=0;P<s;P++){const I=w+P,O=C+P;_===!0?h.push(O,O+1,I):h.push(O+1,O,I),R+=3}c.addGroup(d,R,_===!0?1:2),d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lh(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Dh extends Lh{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Dh(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ih extends Fe{constructor(t=[new $t(0,-.5),new $t(.5,0),new $t(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=jt(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new V,f=new $t,p=new V,g=new V,v=new V;let m=0,d=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,p.x=d*1,p.y=-m,p.z=d*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let y=0;y<=e;y++){const x=i+y*h*s,_=Math.sin(x),w=Math.cos(x);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*_,u.y=t[E].y,u.z=t[E].x*w,a.push(u.x,u.y,u.z),f.x=y/e,f.y=E/(t.length-1),o.push(f.x,f.y);const T=l[3*E+0]*_,R=l[3*E+1],b=l[3*E+0]*w;c.push(T,R,b)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const _=x+y*t.length,w=_,E=_+t.length,T=_+t.length+1,R=_+1;r.push(w,E,R),r.push(T,R,E)}this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("uv",new Se(o,2)),this.setAttribute("normal",new Se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ih(t.points,t.segments,t.phiStart,t.phiLength)}}class Vr extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){const y=d*f-a;for(let x=0;x<c;x++){const _=x*u-r;g.push(_,-y,0),v.push(0,0,1),m.push(x/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){const x=y+c*d,_=y+c*(d+1),w=y+1+c*(d+1),E=y+1+c*d;p.push(x,_,E),p.push(_,w,E)}this.setIndex(p),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vr(t.width,t.height,t.widthSegments,t.heightSegments)}}class pn extends Xi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Wm extends Xo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class qm extends Xo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class $m extends Hd{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Cr extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Xm extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Ku(n,t,e,i){const s=Ym(i);switch(e){case Cd:return n*t;case Ld:return n*t/s.components*s.byteLength;case Th:return n*t/s.components*s.byteLength;case Dd:return n*t*2/s.components*s.byteLength;case Ah:return n*t*2/s.components*s.byteLength;case Pd:return n*t*3/s.components*s.byteLength;case Zn:return n*t*4/s.components*s.byteLength;case Rh:return n*t*4/s.components*s.byteLength;case po:case mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case go:case vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bc:case Sc:return Math.max(n,16)*Math.max(t,8)/4;case yc:case wc:return Math.max(n,8)*Math.max(t,8)/2;case Ec:case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Vc:case Wc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case qc:case $c:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Xc:case Yc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ym(n){switch(n){case qi:case Ed:return{byteLength:1,components:1};case pa:case Td:case Ea:return{byteLength:2,components:1};case Sh:case Eh:return{byteLength:2,components:4};case Gs:case wh:case vi:return{byteLength:4,components:1};case Ad:case Rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xd(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Km(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zm=`#ifdef USE_ALPHAHASH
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
#endif`,Jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ng=`#ifdef USE_AOMAP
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
#endif`,ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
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
#endif`,rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cg=`#ifdef USE_IRIDESCENCE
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
#endif`,hg=`#ifdef USE_BUMPMAP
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_g=`#define PI 3.141592653589793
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
} // validated`,Mg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kg=`#ifdef USE_GRADIENTMAP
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
}`,Og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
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
#endif`,Yg=`struct PhysicalMaterial {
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
}`,Kg=`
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r1=`#if defined( USE_POINTS_UV )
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
#endif`,a1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`#ifdef USE_MORPHTARGETS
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
#endif`,f1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x1=`#ifdef USE_NORMALMAP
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
#endif`,_1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U1=`float getShadowMask() {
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
}`,N1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,k1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O1=`#ifdef USE_SKINNING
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
#endif`,z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#ifdef USE_TRANSMISSION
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const K1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j1=`uniform sampler2D t2D;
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`#include <common>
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
}`,nv=`#if DEPTH_PACKING == 3200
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
}`,iv=`#define DISTANCE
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
}`,sv=`#define DISTANCE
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`uniform float scale;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#define LAMBERT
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
}`,fv=`#define LAMBERT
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
}`,dv=`#define MATCAP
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
}`,pv=`#define MATCAP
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
}`,mv=`#define NORMAL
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
}`,gv=`#define NORMAL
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
}`,vv=`#define PHONG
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
}`,xv=`#define PHONG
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
}`,_v=`#define STANDARD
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
}`,Mv=`#define STANDARD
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
}`,yv=`#define TOON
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
}`,bv=`#define TOON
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
}`,wv=`uniform float size;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,Tv=`uniform vec3 color;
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
}`,Av=`uniform float rotation;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:jm,alphahash_pars_fragment:Zm,alphamap_fragment:Jm,alphamap_pars_fragment:Qm,alphatest_fragment:tg,alphatest_pars_fragment:eg,aomap_fragment:ng,aomap_pars_fragment:ig,batching_pars_vertex:sg,batching_vertex:rg,begin_vertex:ag,beginnormal_vertex:og,bsdfs:lg,iridescence_fragment:cg,bumpmap_pars_fragment:hg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:dg,clipping_planes_vertex:pg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:vg,color_vertex:xg,common:_g,cube_uv_reflection_fragment:Mg,defaultnormal_vertex:yg,displacementmap_pars_vertex:bg,displacementmap_vertex:wg,emissivemap_fragment:Sg,emissivemap_pars_fragment:Eg,colorspace_fragment:Tg,colorspace_pars_fragment:Ag,envmap_fragment:Rg,envmap_common_pars_fragment:Cg,envmap_pars_fragment:Pg,envmap_pars_vertex:Lg,envmap_physical_pars_fragment:Gg,envmap_vertex:Dg,fog_vertex:Ig,fog_pars_vertex:Ug,fog_fragment:Ng,fog_pars_fragment:Fg,gradientmap_pars_fragment:kg,lightmap_pars_fragment:Og,lights_lambert_fragment:zg,lights_lambert_pars_fragment:Bg,lights_pars_begin:Hg,lights_toon_fragment:Vg,lights_toon_pars_fragment:Wg,lights_phong_fragment:qg,lights_phong_pars_fragment:$g,lights_physical_fragment:Xg,lights_physical_pars_fragment:Yg,lights_fragment_begin:Kg,lights_fragment_maps:jg,lights_fragment_end:Zg,logdepthbuf_fragment:Jg,logdepthbuf_pars_fragment:Qg,logdepthbuf_pars_vertex:t1,logdepthbuf_vertex:e1,map_fragment:n1,map_pars_fragment:i1,map_particle_fragment:s1,map_particle_pars_fragment:r1,metalnessmap_fragment:a1,metalnessmap_pars_fragment:o1,morphinstance_vertex:l1,morphcolor_vertex:c1,morphnormal_vertex:h1,morphtarget_pars_vertex:u1,morphtarget_vertex:f1,normal_fragment_begin:d1,normal_fragment_maps:p1,normal_pars_fragment:m1,normal_pars_vertex:g1,normal_vertex:v1,normalmap_pars_fragment:x1,clearcoat_normal_fragment_begin:_1,clearcoat_normal_fragment_maps:M1,clearcoat_pars_fragment:y1,iridescence_pars_fragment:b1,opaque_fragment:w1,packing:S1,premultiplied_alpha_fragment:E1,project_vertex:T1,dithering_fragment:A1,dithering_pars_fragment:R1,roughnessmap_fragment:C1,roughnessmap_pars_fragment:P1,shadowmap_pars_fragment:L1,shadowmap_pars_vertex:D1,shadowmap_vertex:I1,shadowmask_pars_fragment:U1,skinbase_vertex:N1,skinning_pars_vertex:F1,skinning_vertex:k1,skinnormal_vertex:O1,specularmap_fragment:z1,specularmap_pars_fragment:B1,tonemapping_fragment:H1,tonemapping_pars_fragment:G1,transmission_fragment:V1,transmission_pars_fragment:W1,uv_pars_fragment:q1,uv_pars_vertex:$1,uv_vertex:X1,worldpos_vertex:Y1,background_vert:K1,background_frag:j1,backgroundCube_vert:Z1,backgroundCube_frag:J1,cube_vert:Q1,cube_frag:tv,depth_vert:ev,depth_frag:nv,distanceRGBA_vert:iv,distanceRGBA_frag:sv,equirect_vert:rv,equirect_frag:av,linedashed_vert:ov,linedashed_frag:lv,meshbasic_vert:cv,meshbasic_frag:hv,meshlambert_vert:uv,meshlambert_frag:fv,meshmatcap_vert:dv,meshmatcap_frag:pv,meshnormal_vert:mv,meshnormal_frag:gv,meshphong_vert:vv,meshphong_frag:xv,meshphysical_vert:_v,meshphysical_frag:Mv,meshtoon_vert:yv,meshtoon_frag:bv,points_vert:wv,points_frag:Sv,shadow_vert:Ev,shadow_frag:Tv,sprite_vert:Av,sprite_frag:Rv},mt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},fi={basic:{uniforms:vn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:vn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new he(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:vn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:vn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:vn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new he(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:vn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:vn([mt.points,mt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:vn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:vn([mt.common,mt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:vn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:vn([mt.sprite,mt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:vn([mt.common,mt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:vn([mt.lights,mt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};fi.physical={uniforms:vn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const no={r:0,b:0,g:0},As=new $i,Cv=new ze;function Pv(n,t,e,i,s,r,a){const o=new he(0);let l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const w=g(x);w===null?d(o,l):w&&w.isColor&&(d(w,1),_=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,_){const w=g(_);w&&(w.isCubeTexture||w.mapping===$o)?(h===void 0&&(h=new ae(new Gr(1,1,1),new Xi({name:"BackgroundCubeMaterial",uniforms:Rr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),As.copy(_.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(As)),h.material.toneMapped=re.getTransfer(w.colorSpace)!==pe,(u!==w||f!==w.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,p=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new ae(new Vr(2,2),new Xi({name:"BackgroundMaterial",uniforms:Rr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=re.getTransfer(w.colorSpace)!==pe,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,_){x.getRGB(no,Bd(n)),i.buffers.color.setClear(no.r,no.g,no.b,_,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(o,l)},render:v,addToRenderList:m,dispose:y}}function Lv(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(M,C,P,I,O){let B=!1;const F=u(I,P,C);r!==F&&(r=F,c(r.object)),B=p(M,I,P,O),B&&g(M,I,P,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(M,C,P,I),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,C,P){const I=P.wireframe===!0;let O=i[M.id];O===void 0&&(O={},i[M.id]=O);let B=O[C.id];B===void 0&&(B={},O[C.id]=B);let F=B[I];return F===void 0&&(F=f(l()),B[I]=F),F}function f(M){const C=[],P=[],I=[];for(let O=0;O<e;O++)C[O]=0,P[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:I,object:M,attributes:{},index:null}}function p(M,C,P,I){const O=r.attributes,B=C.attributes;let F=0;const z=P.getAttributes();for(const N in z)if(z[N].location>=0){const X=O[N];let Q=B[N];if(Q===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),X===void 0||X.attribute!==Q||Q&&X.data!==Q.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function g(M,C,P,I){const O={},B=C.attributes;let F=0;const z=P.getAttributes();for(const N in z)if(z[N].location>=0){let X=B[N];X===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(X=M.instanceColor));const Q={};Q.attribute=X,X&&X.data&&(Q.data=X.data),O[N]=Q,F++}r.attributes=O,r.attributesNum=F,r.index=I}function v(){const M=r.newAttributes;for(let C=0,P=M.length;C<P;C++)M[C]=0}function m(M){d(M,0)}function d(M,C){const P=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;P[M]=1,I[M]===0&&(n.enableVertexAttribArray(M),I[M]=1),O[M]!==C&&(n.vertexAttribDivisor(M,C),O[M]=C)}function y(){const M=r.newAttributes,C=r.enabledAttributes;for(let P=0,I=C.length;P<I;P++)C[P]!==M[P]&&(n.disableVertexAttribArray(P),C[P]=0)}function x(M,C,P,I,O,B,F){F===!0?n.vertexAttribIPointer(M,C,P,O,B):n.vertexAttribPointer(M,C,P,I,O,B)}function _(M,C,P,I){v();const O=I.attributes,B=P.getAttributes(),F=C.defaultAttributeValues;for(const z in B){const N=B[z];if(N.location>=0){let q=O[z];if(q===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),q!==void 0){const X=q.normalized,Q=q.itemSize,ft=t.get(q);if(ft===void 0)continue;const vt=ft.buffer,Dt=ft.type,_t=ft.bytesPerElement,K=Dt===n.INT||Dt===n.UNSIGNED_INT||q.gpuType===wh;if(q.isInterleavedBufferAttribute){const tt=q.data,dt=tt.stride,Ct=q.offset;if(tt.isInstancedInterleavedBuffer){for(let pt=0;pt<N.locationSize;pt++)d(N.location+pt,tt.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let pt=0;pt<N.locationSize;pt++)m(N.location+pt);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let pt=0;pt<N.locationSize;pt++)x(N.location+pt,Q/N.locationSize,Dt,X,dt*_t,(Ct+Q/N.locationSize*pt)*_t,K)}else{if(q.isInstancedBufferAttribute){for(let tt=0;tt<N.locationSize;tt++)d(N.location+tt,q.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let tt=0;tt<N.locationSize;tt++)m(N.location+tt);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let tt=0;tt<N.locationSize;tt++)x(N.location+tt,Q/N.locationSize,Dt,X,Q*_t,Q/N.locationSize*tt*_t,K)}}else if(F!==void 0){const X=F[z];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(N.location,X);break;case 3:n.vertexAttrib3fv(N.location,X);break;case 4:n.vertexAttrib4fv(N.location,X);break;default:n.vertexAttrib1fv(N.location,X)}}}}y()}function w(){R();for(const M in i){const C=i[M];for(const P in C){const I=C[P];for(const O in I)h(I[O].object),delete I[O];delete C[P]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;const C=i[M.id];for(const P in C){const I=C[P];for(const O in I)h(I[O].object),delete I[O];delete C[P]}delete i[M.id]}function T(M){for(const C in i){const P=i[C];if(P[M.id]===void 0)continue;const I=P[M.id];for(const O in I)h(I[O].object),delete I[O];delete P[M.id]}}function R(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Dv(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function l(c,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Iv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Zn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const R=T===Ea&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==qi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==vi&&!R)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:w,maxSamples:E}}function Uv(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Cs,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const y=r?0:i,x=y*4;let _=d.clippingState||null;l.value=_,_=h(g,f,x,p);for(let w=0;w!==x;++w)_[w]=e[w];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const d=p+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,_=p;x!==v;++x,_+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Nv(n){let t=new WeakMap;function e(a,o){return o===vc?a.mapping=Tr:o===xc&&(a.mapping=Ar),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===vc||o===xc)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new zm(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const mr=4,ju=[.125,.215,.35,.446,.526,.582],Ds=20,Nl=new $m,Zu=new he;let Fl=null,kl=0,Ol=0,zl=!1;const Ps=(1+Math.sqrt(5))/2,cr=1/Ps,Ju=[new V(-Ps,cr,0),new V(Ps,cr,0),new V(-cr,0,Ps),new V(cr,0,Ps),new V(0,Ps,-cr),new V(0,Ps,cr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Fv=new V;class Qu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=Fv}=r;Fl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fl,kl,Ol),this._renderer.xr.enabled=zl,t.scissorTest=!1,io(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Tr||t.mapping===Ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:gi,minFilter:gi,generateMipmaps:!1,type:Ea,format:Zn,colorSpace:Vs,depthBuffer:!1},s=tf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tf(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kv(r)),this._blurMaterial=Ov(r,t,e)}return s}_compileMaterial(t){const e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,Nl)}_sceneToCubeUV(t,e,i,s,r){const l=new On(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Zu),u.toneMapping=ps,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new Ro({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),m=new ae(new Gr,v);let d=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,d=!0):(v.color.copy(Zu),d=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):_===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));const w=this._cubeSize;io(s,_*w,x>2?w:0,w,w),u.setRenderTarget(s),d&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Tr||t.mapping===Ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ef());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;io(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Nl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ju[(s-r-1)%Ju.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ae(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ds-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ds;m>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ds}`);const d=[];let y=0;for(let T=0;T<Ds;++T){const R=T/v,b=Math.exp(-R*R/2);d.push(b),T===0?y+=b:T<m&&(y+=2*b)}for(let T=0;T<d.length;T++)d[T]=d[T]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;const _=this._sizeLods[s],w=3*_*(s>x-mr?s-x+mr:0),E=4*(this._cubeSize-_);io(e,w,E,3*_,2*_),l.setRenderTarget(e),l.render(u,Nl)}}function kv(n){const t=[],e=[],i=[];let s=n;const r=n-mr+1+ju.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-mr?l=ju[a-n+mr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,d=1,y=new Float32Array(v*g*p),x=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let E=0;E<p;E++){const T=E%3*2/3-1,R=E>2?0:-1,b=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];y.set(b,v*g*E),x.set(f,m*g*E);const M=[E,E,E,E,E,E];_.set(M,d*g*E)}const w=new Fe;w.setAttribute("position",new ne(y,v)),w.setAttribute("uv",new ne(x,m)),w.setAttribute("faceIndex",new ne(_,d)),t.push(w),s>mr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function tf(n,t,e){const i=new Ws(n,t,e);return i.texture.mapping=$o,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function io(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Ov(n,t,e){const i=new Float32Array(Ds),s=new V(0,1,0);return new Xi({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function ef(){return new Xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function nf(){return new Xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Uh(){return`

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
	`}function zv(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===vc||l===xc,h=l===Tr||l===Ar;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Qu(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Qu(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Bv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&xa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Hv(n,t,e,i){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const p in f)t.update(f[p],n.ARRAY_BUFFER)}function c(u){const f=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const y=p.array;v=p.version;for(let x=0,_=y.length;x<_;x+=3){const w=y[x+0],E=y[x+1],T=y[x+2];f.push(w,E,E,T,T,w)}}else if(g!==void 0){const y=g.array;v=g.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const w=x+0,E=x+1,T=x+2;f.push(w,E,E,T,T,w)}}else return;const m=new(Ud(f)?zd:Od)(f,1);m.version=v;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Gv(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*a),e.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*a,g),e.update(p,i,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,i,1)}function u(f,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,v,0,g);let d=0;for(let y=0;y<g;y++)d+=p[y]*v[y];e.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Vv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Wv(n,t,e){const i=new WeakMap,s=new ue;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let b=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;p===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let _=o.attributes.position.count*x,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const E=new Float32Array(_*w*4*u),T=new Nd(E,_,w,u);T.type=vi,T.needsUpdate=!0;const R=x*4;for(let M=0;M<u;M++){const C=m[M],P=d[M],I=y[M],O=_*w*4*M;for(let B=0;B<C.count;B++){const F=B*R;p===!0&&(s.fromBufferAttribute(C,B),E[O+F+0]=s.x,E[O+F+1]=s.y,E[O+F+2]=s.z,E[O+F+3]=0),g===!0&&(s.fromBufferAttribute(P,B),E[O+F+4]=s.x,E[O+F+5]=s.y,E[O+F+6]=s.z,E[O+F+7]=0),v===!0&&(s.fromBufferAttribute(I,B),E[O+F+8]=s.x,E[O+F+9]=s.y,E[O+F+10]=s.z,E[O+F+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new $t(_,w)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function qv(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Yd=new fn,sf=new qd(1,1),Kd=new Nd,jd=new ym,Zd=new Gd,rf=[],af=[],of=new Float32Array(16),lf=new Float32Array(9),cf=new Float32Array(4);function Wr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=rf[s];if(r===void 0&&(r=new Float32Array(s),rf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ve(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Yo(n,t){let e=af[t];e===void 0&&(e=new Int32Array(t),af[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function $v(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Xv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function Yv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function Kv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function jv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;cf.set(i),n.uniformMatrix2fv(this.addr,!1,cf),We(e,i)}}function Zv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;lf.set(i),n.uniformMatrix3fv(this.addr,!1,lf),We(e,i)}}function Jv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;of.set(i),n.uniformMatrix4fv(this.addr,!1,of),We(e,i)}}function Qv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function tx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function ex(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function nx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function ix(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function sx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function rx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function ax(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function ox(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(sf.compareFunction=Id,r=sf):r=Yd,e.setTexture2D(t||r,s)}function lx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||jd,s)}function cx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Zd,s)}function hx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Kd,s)}function ux(n){switch(n){case 5126:return $v;case 35664:return Xv;case 35665:return Yv;case 35666:return Kv;case 35674:return jv;case 35675:return Zv;case 35676:return Jv;case 5124:case 35670:return Qv;case 35667:case 35671:return tx;case 35668:case 35672:return ex;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return sx;case 36295:return rx;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return hx}}function fx(n,t){n.uniform1fv(this.addr,t)}function dx(n,t){const e=Wr(t,this.size,2);n.uniform2fv(this.addr,e)}function px(n,t){const e=Wr(t,this.size,3);n.uniform3fv(this.addr,e)}function mx(n,t){const e=Wr(t,this.size,4);n.uniform4fv(this.addr,e)}function gx(n,t){const e=Wr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function vx(n,t){const e=Wr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function xx(n,t){const e=Wr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function _x(n,t){n.uniform1iv(this.addr,t)}function Mx(n,t){n.uniform2iv(this.addr,t)}function yx(n,t){n.uniform3iv(this.addr,t)}function bx(n,t){n.uniform4iv(this.addr,t)}function wx(n,t){n.uniform1uiv(this.addr,t)}function Sx(n,t){n.uniform2uiv(this.addr,t)}function Ex(n,t){n.uniform3uiv(this.addr,t)}function Tx(n,t){n.uniform4uiv(this.addr,t)}function Ax(n,t,e){const i=this.cache,s=t.length,r=Yo(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Yd,r[a])}function Rx(n,t,e){const i=this.cache,s=t.length,r=Yo(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||jd,r[a])}function Cx(n,t,e){const i=this.cache,s=t.length,r=Yo(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Zd,r[a])}function Px(n,t,e){const i=this.cache,s=t.length,r=Yo(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Kd,r[a])}function Lx(n){switch(n){case 5126:return fx;case 35664:return dx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return vx;case 35676:return xx;case 5124:case 35670:return _x;case 35667:case 35671:return Mx;case 35668:case 35672:return yx;case 35669:case 35673:return bx;case 5125:return wx;case 36294:return Sx;case 36295:return Ex;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Px}}class Dx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ux(e.type)}}class Ix{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lx(e.type)}}class Ux{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const Bl=/(\w+)(\])?(\[|\.)?/g;function hf(n,t){n.seq.push(t),n.map[t.id]=t}function Nx(n,t,e){const i=n.name,s=i.length;for(Bl.lastIndex=0;;){const r=Bl.exec(i),a=Bl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hf(e,c===void 0?new Dx(o,n,t):new Ix(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Ux(o),hf(e,u)),e=u}}}class xo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Nx(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function uf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Fx=37297;let kx=0;function Ox(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const ff=new Xt;function zx(n){re._getMatrix(ff,re.workingColorSpace,n);const t=`mat3( ${ff.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case So:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function df(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ox(n.getShaderSource(t),o)}else return r}function Bx(n,t){const e=zx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hx(n,t){let e;switch(t){case Yp:e="Linear";break;case Kp:e="Reinhard";break;case jp:e="Cineon";break;case Zp:e="ACESFilmic";break;case Qp:e="AgX";break;case tm:e="Neutral";break;case Jp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const so=new V;function Gx(){re.getLuminanceCoefficients(so);const n=so.x.toFixed(4),t=so.y.toFixed(4),e=so.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function Wx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function qx(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function sa(n){return n!==""}function pf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $x=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(n){return n.replace($x,Yx)}const Xx=new Map;function Yx(n,t){let e=Yt[t];if(e===void 0){const i=Xx.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Zc(e)}const Kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gf(n){return n.replace(Kx,jx)}function jx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vf(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Zx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===bd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ap?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fi&&(t="SHADOWMAP_TYPE_VSM"),t}function Jx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Tr:case Ar:t="ENVMAP_TYPE_CUBE";break;case $o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qx(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ar:t="ENVMAP_MODE_REFRACTION";break}return t}function t_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wd:t="ENVMAP_BLENDING_MULTIPLY";break;case $p:t="ENVMAP_BLENDING_MIX";break;case Xp:t="ENVMAP_BLENDING_ADD";break}return t}function e_(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function n_(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Zx(e),c=Jx(e),h=Qx(e),u=t_(e),f=e_(e),p=Vx(e),g=Wx(r),v=s.createProgram();let m,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sa).join(`
`),d.length>0&&(d+=`
`)):(m=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),d=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ps?"#define TONE_MAPPING":"",e.toneMapping!==ps?Yt.tonemapping_pars_fragment:"",e.toneMapping!==ps?Hx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Bx("linearToOutputTexel",e.outputColorSpace),Gx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sa).join(`
`)),a=Zc(a),a=pf(a,e),a=mf(a,e),o=Zc(o),o=pf(o,e),o=mf(o,e),a=gf(a),o=gf(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Ke?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ke?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=y+m+a,_=y+d+o,w=uf(s,s.VERTEX_SHADER,x),E=uf(s,s.FRAGMENT_SHADER,_);s.attachShader(v,w),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(C){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(v)||"",I=s.getShaderInfoLog(w)||"",O=s.getShaderInfoLog(E)||"",B=P.trim(),F=I.trim(),z=O.trim();let N=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,w,E);else{const X=df(s,w,"vertex"),Q=df(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+X+`
`+Q)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(F===""||z==="")&&(q=!1);q&&(C.diagnostics={runnable:N,programLog:B,vertexShader:{log:F,prefix:m},fragmentShader:{log:z,prefix:d}})}s.deleteShader(w),s.deleteShader(E),R=new xo(s,v),b=qx(s,v)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Fx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=E,this}let i_=0;class s_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new r_(t),e.set(t,i)),i}}class r_{constructor(t){this.id=i_++,this.code=t,this.usedTimes=0}}function a_(n,t,e,i,s,r,a){const o=new Fd,l=new s_,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,C,P,I){const O=P.fog,B=I.geometry,F=b.isMeshStandardMaterial?P.environment:null,z=(b.isMeshStandardMaterial?e:t).get(b.envMap||F),N=z&&z.mapping===$o?z.image.height:null,q=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const X=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Q=X!==void 0?X.length:0;let ft=0;B.morphAttributes.position!==void 0&&(ft=1),B.morphAttributes.normal!==void 0&&(ft=2),B.morphAttributes.color!==void 0&&(ft=3);let vt,Dt,_t,K;if(q){const le=fi[q];vt=le.vertexShader,Dt=le.fragmentShader}else vt=b.vertexShader,Dt=b.fragmentShader,l.update(b),_t=l.getVertexShaderID(b),K=l.getFragmentShaderID(b);const tt=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),Ct=I.isInstancedMesh===!0,pt=I.isBatchedMesh===!0,Gt=!!b.map,Qt=!!b.matcap,U=!!z,te=!!b.aoMap,Ft=!!b.lightMap,kt=!!b.bumpMap,wt=!!b.normalMap,fe=!!b.displacementMap,Et=!!b.emissiveMap,Wt=!!b.metalnessMap,De=!!b.roughnessMap,Ee=b.anisotropy>0,D=b.clearcoat>0,S=b.dispersion>0,W=b.iridescence>0,et=b.sheen>0,st=b.transmission>0,J=Ee&&!!b.anisotropyMap,Lt=D&&!!b.clearcoatMap,ht=D&&!!b.clearcoatNormalMap,Tt=D&&!!b.clearcoatRoughnessMap,Rt=W&&!!b.iridescenceMap,ot=W&&!!b.iridescenceThicknessMap,gt=et&&!!b.sheenColorMap,zt=et&&!!b.sheenRoughnessMap,Pt=!!b.specularMap,it=!!b.specularColorMap,It=!!b.specularIntensityMap,k=st&&!!b.transmissionMap,rt=st&&!!b.thicknessMap,ut=!!b.gradientMap,yt=!!b.alphaMap,at=b.alphaTest>0,nt=!!b.alphaHash,Mt=!!b.extensions;let Vt=ps;b.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Vt=n.toneMapping);const xe={shaderID:q,shaderType:b.type,shaderName:b.name,vertexShader:vt,fragmentShader:Dt,defines:b.defines,customVertexShaderID:_t,customFragmentShaderID:K,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:pt,batchingColor:pt&&I._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&I.instanceColor!==null,instancingMorph:Ct&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Vs,alphaToCoverage:!!b.alphaToCoverage,map:Gt,matcap:Qt,envMap:U,envMapMode:U&&z.mapping,envMapCubeUVHeight:N,aoMap:te,lightMap:Ft,bumpMap:kt,normalMap:wt,displacementMap:f&&fe,emissiveMap:Et,normalMapObjectSpace:wt&&b.normalMapType===rm,normalMapTangentSpace:wt&&b.normalMapType===sm,metalnessMap:Wt,roughnessMap:De,anisotropy:Ee,anisotropyMap:J,clearcoat:D,clearcoatMap:Lt,clearcoatNormalMap:ht,clearcoatRoughnessMap:Tt,dispersion:S,iridescence:W,iridescenceMap:Rt,iridescenceThicknessMap:ot,sheen:et,sheenColorMap:gt,sheenRoughnessMap:zt,specularMap:Pt,specularColorMap:it,specularIntensityMap:It,transmission:st,transmissionMap:k,thicknessMap:rt,gradientMap:ut,opaque:b.transparent===!1&&b.blending===wr&&b.alphaToCoverage===!1,alphaMap:yt,alphaTest:at,alphaHash:nt,combine:b.combine,mapUv:Gt&&v(b.map.channel),aoMapUv:te&&v(b.aoMap.channel),lightMapUv:Ft&&v(b.lightMap.channel),bumpMapUv:kt&&v(b.bumpMap.channel),normalMapUv:wt&&v(b.normalMap.channel),displacementMapUv:fe&&v(b.displacementMap.channel),emissiveMapUv:Et&&v(b.emissiveMap.channel),metalnessMapUv:Wt&&v(b.metalnessMap.channel),roughnessMapUv:De&&v(b.roughnessMap.channel),anisotropyMapUv:J&&v(b.anisotropyMap.channel),clearcoatMapUv:Lt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ht&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:zt&&v(b.sheenRoughnessMap.channel),specularMapUv:Pt&&v(b.specularMap.channel),specularColorMapUv:it&&v(b.specularColorMap.channel),specularIntensityMapUv:It&&v(b.specularIntensityMap.channel),transmissionMapUv:k&&v(b.transmissionMap.channel),thicknessMapUv:rt&&v(b.thicknessMap.channel),alphaMapUv:yt&&v(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(wt||Ee),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(Gt||yt),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ft,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Gt&&b.map.isVideoTexture===!0&&re.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:Et&&b.emissiveMap.isVideoTexture===!0&&re.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Qe,flipSided:b.side===Cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Mt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&b.extensions.multiDraw===!0||pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function d(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(y(M,b),x(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){const M=g[b.type];let C;if(M){const P=fi[M];C=Nm.clone(P.uniforms)}else C=b.uniforms;return C}function w(b,M){let C;for(let P=0,I=h.length;P<I;P++){const O=h[P];if(O.cacheKey===M){C=O,++C.usedTimes;break}}return C===void 0&&(C=new n_(n,M,b,r),h.push(C)),C}function E(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:w,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:R}}function o_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function l_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function xf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function _f(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,p,g,v,m){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),t++,d}function o(u,f,p,g,v,m){const d=a(u,f,p,g,v,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,g,v,m){const d=a(u,f,p,g,v,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||l_),i.length>1&&i.sort(f||xf),s.length>1&&s.sort(f||xf)}function h(){for(let u=t,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function c_(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new _f,n.set(i,[a])):s>=r.length?(a=new _f,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function h_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new he};break;case"SpotLight":e={position:new V,direction:new V,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function u_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let f_=0;function d_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function p_(n){const t=new h_,e=u_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);const s=new V,r=new ze,a=new ze;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,y=0,x=0,_=0,w=0,E=0,T=0;c.sort(d_);for(let b=0,M=c.length;b<M;b++){const C=c[b],P=C.color,I=C.intensity,O=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*I,u+=P.g*I,f+=P.b*I;else if(C.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(C.sh.coefficients[F],I);T++}else if(C.isDirectionalLight){const F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const z=C.shadow,N=e.get(C);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,i.directionalShadow[p]=N,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=C.shadow.matrix,y++}i.directional[p]=F,p++}else if(C.isSpotLight){const F=t.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(P).multiplyScalar(I),F.distance=O,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,i.spot[v]=F;const z=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,z.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[v]=z.matrix,C.castShadow){const N=e.get(C);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,i.spotShadow[v]=N,i.spotShadowMap[v]=B,_++}v++}else if(C.isRectAreaLight){const F=t.get(C);F.color.copy(P).multiplyScalar(I),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=F,m++}else if(C.isPointLight){const F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){const z=C.shadow,N=e.get(C);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,N.shadowCameraNear=z.camera.near,N.shadowCameraFar=z.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=C.shadow.matrix,x++}i.point[g]=F,g++}else if(C.isHemisphereLight){const F=t.get(C);F.skyColor.copy(C.color).multiplyScalar(I),F.groundColor.copy(C.groundColor).multiplyScalar(I),i.hemi[d]=F,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==y||R.numPointShadows!==x||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=_+w-E,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,R.directionalLength=p,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=y,R.numPointShadows=x,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=T,i.version=f_++)}function l(c,h){let u=0,f=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){const x=c[d];if(x.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(x.isSpotLight){const _=i.spot[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Mf(n){const t=new p_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function m_(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Mf(n),t.set(s,[o])):r>=a.length?(o=new Mf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const g_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v_=`uniform sampler2D shadow_pass;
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
}`;function x_(n,t,e){let i=new Wd;const s=new $t,r=new $t,a=new ue,o=new Wm({depthPacking:im}),l=new qm,c={},h=e.maxTextureSize,u={[gs]:Cn,[Cn]:gs,[Qe]:Qe},f=new Xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:g_,fragmentShader:v_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Fe;g.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ae(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bd;let d=this.type;this.render=function(E,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const b=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),P=n.state;P.setBlending(ds),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const I=d!==Fi&&this.type===Fi,O=d===Fi&&this.type!==Fi;for(let B=0,F=E.length;B<F;B++){const z=E[B],N=z.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const q=N.getFrameExtents();if(s.multiply(q),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,N.mapSize.y=r.y)),N.map===null||I===!0||O===!0){const Q=this.type!==Fi?{minFilter:Bn,magFilter:Bn}:{};N.map!==null&&N.map.dispose(),N.map=new Ws(s.x,s.y,Q),N.map.texture.name=z.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();const X=N.getViewportCount();for(let Q=0;Q<X;Q++){const ft=N.getViewport(Q);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),P.viewport(a),N.updateMatrices(z,Q),i=N.getFrustum(),_(T,R,N.camera,z,this.type)}N.isPointLightShadow!==!0&&this.type===Fi&&y(N,R),N.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(b,M,C)};function y(E,T){const R=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ws(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(T,null,R,f,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(T,null,R,p,v,null)}function x(E,T,R,b){let M=null;const C=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)M=C;else if(M=R.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const P=M.uuid,I=T.uuid;let O=c[P];O===void 0&&(O={},c[P]=O);let B=O[I];B===void 0&&(B=M.clone(),O[I]=B,T.addEventListener("dispose",w)),M=B}if(M.visible=T.visible,M.wireframe=T.wireframe,b===Fi?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const P=n.properties.get(M);P.light=R}return M}function _(E,T,R,b,M){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Fi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const I=t.update(E),O=E.material;if(Array.isArray(O)){const B=I.groups;for(let F=0,z=B.length;F<z;F++){const N=B[F],q=O[N.materialIndex];if(q&&q.visible){const X=x(E,q,b,M);E.onBeforeShadow(n,E,T,R,I,X,N),n.renderBufferDirect(R,null,I,X,E,N),E.onAfterShadow(n,E,T,R,I,X,N)}}}else if(O.visible){const B=x(E,O,b,M);E.onBeforeShadow(n,E,T,R,I,B,null),n.renderBufferDirect(R,null,I,B,E,null),E.onAfterShadow(n,E,T,R,I,B,null)}}const P=E.children;for(let I=0,O=P.length;I<O;I++)_(P[I],T,R,b,M)}function w(E){E.target.removeEventListener("dispose",w);for(const R in c){const b=c[R],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const __={[hc]:uc,[fc]:mc,[dc]:gc,[Hs]:pc,[uc]:hc,[mc]:fc,[gc]:dc,[pc]:Hs};function M_(n,t){function e(){let k=!1;const rt=new ue;let ut=null;const yt=new ue(0,0,0,0);return{setMask:function(at){ut!==at&&!k&&(n.colorMask(at,at,at,at),ut=at)},setLocked:function(at){k=at},setClear:function(at,nt,Mt,Vt,xe){xe===!0&&(at*=Vt,nt*=Vt,Mt*=Vt),rt.set(at,nt,Mt,Vt),yt.equals(rt)===!1&&(n.clearColor(at,nt,Mt,Vt),yt.copy(rt))},reset:function(){k=!1,ut=null,yt.set(-1,0,0,0)}}}function i(){let k=!1,rt=!1,ut=null,yt=null,at=null;return{setReversed:function(nt){if(rt!==nt){const Mt=t.get("EXT_clip_control");nt?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),rt=nt;const Vt=at;at=null,this.setClear(Vt)}},getReversed:function(){return rt},setTest:function(nt){nt?tt(n.DEPTH_TEST):dt(n.DEPTH_TEST)},setMask:function(nt){ut!==nt&&!k&&(n.depthMask(nt),ut=nt)},setFunc:function(nt){if(rt&&(nt=__[nt]),yt!==nt){switch(nt){case hc:n.depthFunc(n.NEVER);break;case uc:n.depthFunc(n.ALWAYS);break;case fc:n.depthFunc(n.LESS);break;case Hs:n.depthFunc(n.LEQUAL);break;case dc:n.depthFunc(n.EQUAL);break;case pc:n.depthFunc(n.GEQUAL);break;case mc:n.depthFunc(n.GREATER);break;case gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=nt}},setLocked:function(nt){k=nt},setClear:function(nt){at!==nt&&(rt&&(nt=1-nt),n.clearDepth(nt),at=nt)},reset:function(){k=!1,ut=null,yt=null,at=null,rt=!1}}}function s(){let k=!1,rt=null,ut=null,yt=null,at=null,nt=null,Mt=null,Vt=null,xe=null;return{setTest:function(le){k||(le?tt(n.STENCIL_TEST):dt(n.STENCIL_TEST))},setMask:function(le){rt!==le&&!k&&(n.stencilMask(le),rt=le)},setFunc:function(le,Ri,ci){(ut!==le||yt!==Ri||at!==ci)&&(n.stencilFunc(le,Ri,ci),ut=le,yt=Ri,at=ci)},setOp:function(le,Ri,ci){(nt!==le||Mt!==Ri||Vt!==ci)&&(n.stencilOp(le,Ri,ci),nt=le,Mt=Ri,Vt=ci)},setLocked:function(le){k=le},setClear:function(le){xe!==le&&(n.clearStencil(le),xe=le)},reset:function(){k=!1,rt=null,ut=null,yt=null,at=null,nt=null,Mt=null,Vt=null,xe=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,y=null,x=null,_=null,w=null,E=null,T=new he(0,0,0),R=0,b=!1,M=null,C=null,P=null,I=null,O=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,z=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),F=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),F=z>=2);let q=null,X={};const Q=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),vt=new ue().fromArray(Q),Dt=new ue().fromArray(ft);function _t(k,rt,ut,yt){const at=new Uint8Array(4),nt=n.createTexture();n.bindTexture(k,nt),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Mt=0;Mt<ut;Mt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,at):n.texImage2D(rt+Mt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,at);return nt}const K={};K[n.TEXTURE_2D]=_t(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=_t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=_t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=_t(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(n.DEPTH_TEST),a.setFunc(Hs),kt(!1),wt(Au),tt(n.CULL_FACE),te(ds);function tt(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function dt(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Ct(k,rt){return u[k]!==rt?(n.bindFramebuffer(k,rt),u[k]=rt,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=rt),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=rt),!0):!1}function pt(k,rt){let ut=p,yt=!1;if(k){ut=f.get(rt),ut===void 0&&(ut=[],f.set(rt,ut));const at=k.textures;if(ut.length!==at.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,Mt=at.length;nt<Mt;nt++)ut[nt]=n.COLOR_ATTACHMENT0+nt;ut.length=at.length,yt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,yt=!0);yt&&n.drawBuffers(ut)}function Gt(k){return g!==k?(n.useProgram(k),g=k,!0):!1}const Qt={[Ls]:n.FUNC_ADD,[Cp]:n.FUNC_SUBTRACT,[Pp]:n.FUNC_REVERSE_SUBTRACT};Qt[Lp]=n.MIN,Qt[Dp]=n.MAX;const U={[Ip]:n.ZERO,[Up]:n.ONE,[Np]:n.SRC_COLOR,[lc]:n.SRC_ALPHA,[Hp]:n.SRC_ALPHA_SATURATE,[zp]:n.DST_COLOR,[kp]:n.DST_ALPHA,[Fp]:n.ONE_MINUS_SRC_COLOR,[cc]:n.ONE_MINUS_SRC_ALPHA,[Bp]:n.ONE_MINUS_DST_COLOR,[Op]:n.ONE_MINUS_DST_ALPHA,[Gp]:n.CONSTANT_COLOR,[Vp]:n.ONE_MINUS_CONSTANT_COLOR,[Wp]:n.CONSTANT_ALPHA,[qp]:n.ONE_MINUS_CONSTANT_ALPHA};function te(k,rt,ut,yt,at,nt,Mt,Vt,xe,le){if(k===ds){v===!0&&(dt(n.BLEND),v=!1);return}if(v===!1&&(tt(n.BLEND),v=!0),k!==Rp){if(k!==m||le!==b){if((d!==Ls||_!==Ls)&&(n.blendEquation(n.FUNC_ADD),d=Ls,_=Ls),le)switch(k){case wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oc:n.blendFunc(n.ONE,n.ONE);break;case Ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ru:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,x=null,w=null,E=null,T.set(0,0,0),R=0,m=k,b=le}return}at=at||rt,nt=nt||ut,Mt=Mt||yt,(rt!==d||at!==_)&&(n.blendEquationSeparate(Qt[rt],Qt[at]),d=rt,_=at),(ut!==y||yt!==x||nt!==w||Mt!==E)&&(n.blendFuncSeparate(U[ut],U[yt],U[nt],U[Mt]),y=ut,x=yt,w=nt,E=Mt),(Vt.equals(T)===!1||xe!==R)&&(n.blendColor(Vt.r,Vt.g,Vt.b,xe),T.copy(Vt),R=xe),m=k,b=!1}function Ft(k,rt){k.side===Qe?dt(n.CULL_FACE):tt(n.CULL_FACE);let ut=k.side===Cn;rt&&(ut=!ut),kt(ut),k.blending===wr&&k.transparent===!1?te(ds):te(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const yt=k.stencilWrite;o.setTest(yt),yt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Et(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function kt(k){M!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),M=k)}function wt(k){k!==Ep?(tt(n.CULL_FACE),k!==C&&(k===Au?n.cullFace(n.BACK):k===Tp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):dt(n.CULL_FACE),C=k}function fe(k){k!==P&&(F&&n.lineWidth(k),P=k)}function Et(k,rt,ut){k?(tt(n.POLYGON_OFFSET_FILL),(I!==rt||O!==ut)&&(n.polygonOffset(rt,ut),I=rt,O=ut)):dt(n.POLYGON_OFFSET_FILL)}function Wt(k){k?tt(n.SCISSOR_TEST):dt(n.SCISSOR_TEST)}function De(k){k===void 0&&(k=n.TEXTURE0+B-1),q!==k&&(n.activeTexture(k),q=k)}function Ee(k,rt,ut){ut===void 0&&(q===null?ut=n.TEXTURE0+B-1:ut=q);let yt=X[ut];yt===void 0&&(yt={type:void 0,texture:void 0},X[ut]=yt),(yt.type!==k||yt.texture!==rt)&&(q!==ut&&(n.activeTexture(ut),q=ut),n.bindTexture(k,rt||K[k]),yt.type=k,yt.texture=rt)}function D(){const k=X[q];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ot(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(k){vt.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),vt.copy(k))}function zt(k){Dt.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Dt.copy(k))}function Pt(k,rt){let ut=c.get(rt);ut===void 0&&(ut=new WeakMap,c.set(rt,ut));let yt=ut.get(k);yt===void 0&&(yt=n.getUniformBlockIndex(rt,k.name),ut.set(k,yt))}function it(k,rt){const yt=c.get(rt).get(k);l.get(rt)!==yt&&(n.uniformBlockBinding(rt,yt,k.__bindingPointIndex),l.set(rt,yt))}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},q=null,X={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,y=null,x=null,_=null,w=null,E=null,T=new he(0,0,0),R=0,b=!1,M=null,C=null,P=null,I=null,O=null,vt.set(0,0,n.canvas.width,n.canvas.height),Dt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:dt,bindFramebuffer:Ct,drawBuffers:pt,useProgram:Gt,setBlending:te,setMaterial:Ft,setFlipSided:kt,setCullFace:wt,setLineWidth:fe,setPolygonOffset:Et,setScissorTest:Wt,activeTexture:De,bindTexture:Ee,unbindTexture:D,compressedTexImage2D:S,compressedTexImage3D:W,texImage2D:Rt,texImage3D:ot,updateUBOMapping:Pt,uniformBlockBinding:it,texStorage2D:ht,texStorage3D:Tt,texSubImage2D:et,texSubImage3D:st,compressedTexSubImage2D:J,compressedTexSubImage3D:Lt,scissor:gt,viewport:zt,reset:It}}function y_(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $t,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,S){return p?new OffscreenCanvas(D,S):Ao("canvas")}function v(D,S,W){let et=1;const st=Ee(D);if((st.width>W||st.height>W)&&(et=W/Math.max(st.width,st.height)),et<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const J=Math.floor(et*st.width),Lt=Math.floor(et*st.height);u===void 0&&(u=g(J,Lt));const ht=S?g(J,Lt):u;return ht.width=J,ht.height=Lt,ht.getContext("2d").drawImage(D,0,0,J,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+J+"x"+Lt+")."),ht}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),D;return D}function m(D){return D.generateMipmaps}function d(D){n.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(D,S,W,et,st=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let J=S;if(S===n.RED&&(W===n.FLOAT&&(J=n.R32F),W===n.HALF_FLOAT&&(J=n.R16F),W===n.UNSIGNED_BYTE&&(J=n.R8)),S===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.R8UI),W===n.UNSIGNED_SHORT&&(J=n.R16UI),W===n.UNSIGNED_INT&&(J=n.R32UI),W===n.BYTE&&(J=n.R8I),W===n.SHORT&&(J=n.R16I),W===n.INT&&(J=n.R32I)),S===n.RG&&(W===n.FLOAT&&(J=n.RG32F),W===n.HALF_FLOAT&&(J=n.RG16F),W===n.UNSIGNED_BYTE&&(J=n.RG8)),S===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RG8UI),W===n.UNSIGNED_SHORT&&(J=n.RG16UI),W===n.UNSIGNED_INT&&(J=n.RG32UI),W===n.BYTE&&(J=n.RG8I),W===n.SHORT&&(J=n.RG16I),W===n.INT&&(J=n.RG32I)),S===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RGB8UI),W===n.UNSIGNED_SHORT&&(J=n.RGB16UI),W===n.UNSIGNED_INT&&(J=n.RGB32UI),W===n.BYTE&&(J=n.RGB8I),W===n.SHORT&&(J=n.RGB16I),W===n.INT&&(J=n.RGB32I)),S===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),W===n.UNSIGNED_INT&&(J=n.RGBA32UI),W===n.BYTE&&(J=n.RGBA8I),W===n.SHORT&&(J=n.RGBA16I),W===n.INT&&(J=n.RGBA32I)),S===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),S===n.RGBA){const Lt=st?So:re.getTransfer(et);W===n.FLOAT&&(J=n.RGBA32F),W===n.HALF_FLOAT&&(J=n.RGBA16F),W===n.UNSIGNED_BYTE&&(J=Lt===pe?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(D,S){let W;return D?S===null||S===Gs||S===ma?W=n.DEPTH24_STENCIL8:S===vi?W=n.DEPTH32F_STENCIL8:S===pa&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Gs||S===ma?W=n.DEPTH_COMPONENT24:S===vi?W=n.DEPTH_COMPONENT32F:S===pa&&(W=n.DEPTH_COMPONENT16),W}function w(D,S){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Bn&&D.minFilter!==gi?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function E(D){const S=D.target;S.removeEventListener("dispose",E),R(S),S.isVideoTexture&&h.delete(S)}function T(D){const S=D.target;S.removeEventListener("dispose",T),M(S)}function R(D){const S=i.get(D);if(S.__webglInit===void 0)return;const W=D.source,et=f.get(W);if(et){const st=et[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&b(D),Object.keys(et).length===0&&f.delete(W)}i.remove(D)}function b(D){const S=i.get(D);n.deleteTexture(S.__webglTexture);const W=D.source,et=f.get(W);delete et[S.__cacheKey],a.memory.textures--}function M(D){const S=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let st=0;st<S.__webglFramebuffer[et].length;st++)n.deleteFramebuffer(S.__webglFramebuffer[et][st]);else n.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)n.deleteFramebuffer(S.__webglFramebuffer[et]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const W=D.textures;for(let et=0,st=W.length;et<st;et++){const J=i.get(W[et]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(W[et])}i.remove(D)}let C=0;function P(){C=0}function I(){const D=C;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function O(D){const S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function B(D,S){const W=i.get(D);if(D.isVideoTexture&&Wt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){const et=D.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(W,D,S);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+S)}function F(D,S){const W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){K(W,D,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+S)}function z(D,S){const W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){K(W,D,S);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+S)}function N(D,S){const W=i.get(D);if(D.version>0&&W.__version!==D.version){tt(W,D,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+S)}const q={[_c]:n.REPEAT,[ls]:n.CLAMP_TO_EDGE,[Mc]:n.MIRRORED_REPEAT},X={[Bn]:n.NEAREST,[em]:n.NEAREST_MIPMAP_NEAREST,[Oa]:n.NEAREST_MIPMAP_LINEAR,[gi]:n.LINEAR,[hl]:n.LINEAR_MIPMAP_NEAREST,[cs]:n.LINEAR_MIPMAP_LINEAR},Q={[am]:n.NEVER,[fm]:n.ALWAYS,[om]:n.LESS,[Id]:n.LEQUAL,[lm]:n.EQUAL,[um]:n.GEQUAL,[cm]:n.GREATER,[hm]:n.NOTEQUAL};function ft(D,S){if(S.type===vi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===gi||S.magFilter===hl||S.magFilter===Oa||S.magFilter===cs||S.minFilter===gi||S.minFilter===hl||S.minFilter===Oa||S.minFilter===cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,q[S.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,q[S.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,q[S.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,X[S.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,X[S.minFilter]),S.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Q[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Bn||S.minFilter!==Oa&&S.minFilter!==cs||S.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function vt(D,S){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",E));const et=S.source;let st=f.get(et);st===void 0&&(st={},f.set(et,st));const J=O(S);if(J!==D.__cacheKey){st[J]===void 0&&(st[J]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),st[J].usedTimes++;const Lt=st[D.__cacheKey];Lt!==void 0&&(st[D.__cacheKey].usedTimes--,Lt.usedTimes===0&&b(S)),D.__cacheKey=J,D.__webglTexture=st[J].texture}return W}function Dt(D,S,W){return Math.floor(Math.floor(D/W)/S)}function _t(D,S,W,et){const J=D.updateRanges;if(J.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,W,et,S.data);else{J.sort((ot,gt)=>ot.start-gt.start);let Lt=0;for(let ot=1;ot<J.length;ot++){const gt=J[Lt],zt=J[ot],Pt=gt.start+gt.count,it=Dt(zt.start,S.width,4),It=Dt(gt.start,S.width,4);zt.start<=Pt+1&&it===It&&Dt(zt.start+zt.count-1,S.width,4)===it?gt.count=Math.max(gt.count,zt.start+zt.count-gt.start):(++Lt,J[Lt]=zt)}J.length=Lt+1;const ht=n.getParameter(n.UNPACK_ROW_LENGTH),Tt=n.getParameter(n.UNPACK_SKIP_PIXELS),Rt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let ot=0,gt=J.length;ot<gt;ot++){const zt=J[ot],Pt=Math.floor(zt.start/4),it=Math.ceil(zt.count/4),It=Pt%S.width,k=Math.floor(Pt/S.width),rt=it,ut=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,It),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),e.texSubImage2D(n.TEXTURE_2D,0,It,k,rt,ut,W,et,S.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ht),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function K(D,S,W){let et=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=n.TEXTURE_3D);const st=vt(D,S),J=S.source;e.bindTexture(et,D.__webglTexture,n.TEXTURE0+W);const Lt=i.get(J);if(J.version!==Lt.__version||st===!0){e.activeTexture(n.TEXTURE0+W);const ht=re.getPrimaries(re.workingColorSpace),Tt=S.colorSpace===os?null:re.getPrimaries(S.colorSpace),Rt=S.colorSpace===os||ht===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let ot=v(S.image,!1,s.maxTextureSize);ot=De(S,ot);const gt=r.convert(S.format,S.colorSpace),zt=r.convert(S.type);let Pt=x(S.internalFormat,gt,zt,S.colorSpace,S.isVideoTexture);ft(et,S);let it;const It=S.mipmaps,k=S.isVideoTexture!==!0,rt=Lt.__version===void 0||st===!0,ut=J.dataReady,yt=w(S,ot);if(S.isDepthTexture)Pt=_(S.format===va,S.type),rt&&(k?e.texStorage2D(n.TEXTURE_2D,1,Pt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Pt,ot.width,ot.height,0,gt,zt,null));else if(S.isDataTexture)if(It.length>0){k&&rt&&e.texStorage2D(n.TEXTURE_2D,yt,Pt,It[0].width,It[0].height);for(let at=0,nt=It.length;at<nt;at++)it=It[at],k?ut&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,it.width,it.height,gt,zt,it.data):e.texImage2D(n.TEXTURE_2D,at,Pt,it.width,it.height,0,gt,zt,it.data);S.generateMipmaps=!1}else k?(rt&&e.texStorage2D(n.TEXTURE_2D,yt,Pt,ot.width,ot.height),ut&&_t(S,ot,gt,zt)):e.texImage2D(n.TEXTURE_2D,0,Pt,ot.width,ot.height,0,gt,zt,ot.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){k&&rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,Pt,It[0].width,It[0].height,ot.depth);for(let at=0,nt=It.length;at<nt;at++)if(it=It[at],S.format!==Zn)if(gt!==null)if(k){if(ut)if(S.layerUpdates.size>0){const Mt=Ku(it.width,it.height,S.format,S.type);for(const Vt of S.layerUpdates){const xe=it.data.subarray(Vt*Mt/it.data.BYTES_PER_ELEMENT,(Vt+1)*Mt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,Vt,it.width,it.height,1,gt,xe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,it.width,it.height,ot.depth,gt,it.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,Pt,it.width,it.height,ot.depth,0,it.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,it.width,it.height,ot.depth,gt,zt,it.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,Pt,it.width,it.height,ot.depth,0,gt,zt,it.data)}else{k&&rt&&e.texStorage2D(n.TEXTURE_2D,yt,Pt,It[0].width,It[0].height);for(let at=0,nt=It.length;at<nt;at++)it=It[at],S.format!==Zn?gt!==null?k?ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,it.width,it.height,gt,it.data):e.compressedTexImage2D(n.TEXTURE_2D,at,Pt,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ut&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,it.width,it.height,gt,zt,it.data):e.texImage2D(n.TEXTURE_2D,at,Pt,it.width,it.height,0,gt,zt,it.data)}else if(S.isDataArrayTexture)if(k){if(rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,Pt,ot.width,ot.height,ot.depth),ut)if(S.layerUpdates.size>0){const at=Ku(ot.width,ot.height,S.format,S.type);for(const nt of S.layerUpdates){const Mt=ot.data.subarray(nt*at/ot.data.BYTES_PER_ELEMENT,(nt+1)*at/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,ot.width,ot.height,1,gt,zt,Mt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,gt,zt,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,ot.width,ot.height,ot.depth,0,gt,zt,ot.data);else if(S.isData3DTexture)k?(rt&&e.texStorage3D(n.TEXTURE_3D,yt,Pt,ot.width,ot.height,ot.depth),ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,gt,zt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,ot.width,ot.height,ot.depth,0,gt,zt,ot.data);else if(S.isFramebufferTexture){if(rt)if(k)e.texStorage2D(n.TEXTURE_2D,yt,Pt,ot.width,ot.height);else{let at=ot.width,nt=ot.height;for(let Mt=0;Mt<yt;Mt++)e.texImage2D(n.TEXTURE_2D,Mt,Pt,at,nt,0,gt,zt,null),at>>=1,nt>>=1}}else if(It.length>0){if(k&&rt){const at=Ee(It[0]);e.texStorage2D(n.TEXTURE_2D,yt,Pt,at.width,at.height)}for(let at=0,nt=It.length;at<nt;at++)it=It[at],k?ut&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,gt,zt,it):e.texImage2D(n.TEXTURE_2D,at,Pt,gt,zt,it);S.generateMipmaps=!1}else if(k){if(rt){const at=Ee(ot);e.texStorage2D(n.TEXTURE_2D,yt,Pt,at.width,at.height)}ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,zt,ot)}else e.texImage2D(n.TEXTURE_2D,0,Pt,gt,zt,ot);m(S)&&d(et),Lt.__version=J.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function tt(D,S,W){if(S.image.length!==6)return;const et=vt(D,S),st=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+W);const J=i.get(st);if(st.version!==J.__version||et===!0){e.activeTexture(n.TEXTURE0+W);const Lt=re.getPrimaries(re.workingColorSpace),ht=S.colorSpace===os?null:re.getPrimaries(S.colorSpace),Tt=S.colorSpace===os||Lt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const Rt=S.isCompressedTexture||S.image[0].isCompressedTexture,ot=S.image[0]&&S.image[0].isDataTexture,gt=[];for(let nt=0;nt<6;nt++)!Rt&&!ot?gt[nt]=v(S.image[nt],!0,s.maxCubemapSize):gt[nt]=ot?S.image[nt].image:S.image[nt],gt[nt]=De(S,gt[nt]);const zt=gt[0],Pt=r.convert(S.format,S.colorSpace),it=r.convert(S.type),It=x(S.internalFormat,Pt,it,S.colorSpace),k=S.isVideoTexture!==!0,rt=J.__version===void 0||et===!0,ut=st.dataReady;let yt=w(S,zt);ft(n.TEXTURE_CUBE_MAP,S);let at;if(Rt){k&&rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,It,zt.width,zt.height);for(let nt=0;nt<6;nt++){at=gt[nt].mipmaps;for(let Mt=0;Mt<at.length;Mt++){const Vt=at[Mt];S.format!==Zn?Pt!==null?k?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,0,0,Vt.width,Vt.height,Pt,Vt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,It,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,0,0,Vt.width,Vt.height,Pt,it,Vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,It,Vt.width,Vt.height,0,Pt,it,Vt.data)}}}else{if(at=S.mipmaps,k&&rt){at.length>0&&yt++;const nt=Ee(gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,It,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ot){k?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,gt[nt].width,gt[nt].height,Pt,it,gt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,It,gt[nt].width,gt[nt].height,0,Pt,it,gt[nt].data);for(let Mt=0;Mt<at.length;Mt++){const xe=at[Mt].image[nt].image;k?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,0,0,xe.width,xe.height,Pt,it,xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,It,xe.width,xe.height,0,Pt,it,xe.data)}}else{k?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Pt,it,gt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,It,Pt,it,gt[nt]);for(let Mt=0;Mt<at.length;Mt++){const Vt=at[Mt];k?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,0,0,Pt,it,Vt.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,It,Pt,it,Vt.image[nt])}}}m(S)&&d(n.TEXTURE_CUBE_MAP),J.__version=st.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function dt(D,S,W,et,st,J){const Lt=r.convert(W.format,W.colorSpace),ht=r.convert(W.type),Tt=x(W.internalFormat,Lt,ht,W.colorSpace),Rt=i.get(S),ot=i.get(W);if(ot.__renderTarget=S,!Rt.__hasExternalTextures){const gt=Math.max(1,S.width>>J),zt=Math.max(1,S.height>>J);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,J,Tt,gt,zt,S.depth,0,Lt,ht,null):e.texImage2D(st,J,Tt,gt,zt,0,Lt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),Et(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,st,ot.__webglTexture,0,fe(S)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,st,ot.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ct(D,S,W){if(n.bindRenderbuffer(n.RENDERBUFFER,D),S.depthBuffer){const et=S.depthTexture,st=et&&et.isDepthTexture?et.type:null,J=_(S.stencilBuffer,st),Lt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=fe(S);Et(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,J,S.width,S.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,J,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,J,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,D)}else{const et=S.textures;for(let st=0;st<et.length;st++){const J=et[st],Lt=r.convert(J.format,J.colorSpace),ht=r.convert(J.type),Tt=x(J.internalFormat,Lt,ht,J.colorSpace),Rt=fe(S);W&&Et(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,Tt,S.width,S.height):Et(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,Tt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pt(D,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=i.get(S.depthTexture);et.__renderTarget=S,(!et.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);const st=et.__webglTexture,J=fe(S);if(S.depthTexture.format===ga)Et(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(S.depthTexture.format===va)Et(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Gt(D){const S=i.get(D),W=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){const et=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),et){const st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,et.removeEventListener("dispose",st)};et.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=et}if(D.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const et=D.texture.mipmaps;et&&et.length>0?pt(S.__webglFramebuffer[0],D):pt(S.__webglFramebuffer,D)}else if(W){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]===void 0)S.__webglDepthbuffer[et]=n.createRenderbuffer(),Ct(S.__webglDepthbuffer[et],D,!1);else{const st=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,J)}}else{const et=D.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ct(S.__webglDepthbuffer,D,!1);else{const st=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,J)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(D,S,W){const et=i.get(D);S!==void 0&&dt(et.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Gt(D)}function U(D){const S=D.texture,W=i.get(D),et=i.get(S);D.addEventListener("dispose",T);const st=D.textures,J=D.isWebGLCubeRenderTarget===!0,Lt=st.length>1;if(Lt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=S.version,a.memory.textures++),J){W.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[ht]=[];for(let Tt=0;Tt<S.mipmaps.length;Tt++)W.__webglFramebuffer[ht][Tt]=n.createFramebuffer()}else W.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)W.__webglFramebuffer[ht]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let ht=0,Tt=st.length;ht<Tt;ht++){const Rt=i.get(st[ht]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&Et(D)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ht=0;ht<st.length;ht++){const Tt=st[ht];W.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ht]);const Rt=r.convert(Tt.format,Tt.colorSpace),ot=r.convert(Tt.type),gt=x(Tt.internalFormat,Rt,ot,Tt.colorSpace,D.isXRRenderTarget===!0),zt=fe(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,gt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,W.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Ct(W.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),ft(n.TEXTURE_CUBE_MAP,S);for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)dt(W.__webglFramebuffer[ht][Tt],D,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt);else dt(W.__webglFramebuffer[ht],D,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(S)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ht=0,Tt=st.length;ht<Tt;ht++){const Rt=st[ht],ot=i.get(Rt);let gt=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(gt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,ot.__webglTexture),ft(gt,Rt),dt(W.__webglFramebuffer,D,Rt,n.COLOR_ATTACHMENT0+ht,gt,0),m(Rt)&&d(gt)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ht=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,et.__webglTexture),ft(ht,S),S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)dt(W.__webglFramebuffer[Tt],D,S,n.COLOR_ATTACHMENT0,ht,Tt);else dt(W.__webglFramebuffer,D,S,n.COLOR_ATTACHMENT0,ht,0);m(S)&&d(ht),e.unbindTexture()}D.depthBuffer&&Gt(D)}function te(D){const S=D.textures;for(let W=0,et=S.length;W<et;W++){const st=S[W];if(m(st)){const J=y(D),Lt=i.get(st).__webglTexture;e.bindTexture(J,Lt),d(J),e.unbindTexture()}}}const Ft=[],kt=[];function wt(D){if(D.samples>0){if(Et(D)===!1){const S=D.textures,W=D.width,et=D.height;let st=n.COLOR_BUFFER_BIT;const J=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(D),ht=S.length>1;if(ht)for(let Rt=0;Rt<S.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);const Tt=D.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Rt=0;Rt<S.length;Rt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Rt]);const ot=i.get(S[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,W,et,0,0,W,et,st,n.NEAREST),l===!0&&(Ft.length=0,kt.length=0,Ft.push(n.COLOR_ATTACHMENT0+Rt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Ft.push(J),kt.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,kt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Rt=0;Rt<S.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Rt]);const ot=i.get(S[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const S=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function fe(D){return Math.min(s.maxSamples,D.samples)}function Et(D){const S=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Wt(D){const S=a.render.frame;h.get(D)!==S&&(h.set(D,S),D.update())}function De(D,S){const W=D.colorSpace,et=D.format,st=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==Vs&&W!==os&&(re.getTransfer(W)===pe?(et!==Zn||st!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}function Ee(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=P,this.setTexture2D=B,this.setTexture2DArray=F,this.setTexture3D=z,this.setTextureCube=N,this.rebindTextures=Qt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Et}function b_(n,t){function e(i,s=os){let r;const a=re.getTransfer(s);if(i===qi)return n.UNSIGNED_BYTE;if(i===Sh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ad)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ed)return n.BYTE;if(i===Td)return n.SHORT;if(i===pa)return n.UNSIGNED_SHORT;if(i===wh)return n.INT;if(i===Gs)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===Ea)return n.HALF_FLOAT;if(i===Cd)return n.ALPHA;if(i===Pd)return n.RGB;if(i===Zn)return n.RGBA;if(i===ga)return n.DEPTH_COMPONENT;if(i===va)return n.DEPTH_STENCIL;if(i===Ld)return n.RED;if(i===Th)return n.RED_INTEGER;if(i===Dd)return n.RG;if(i===Ah)return n.RG_INTEGER;if(i===Rh)return n.RGBA_INTEGER;if(i===po||i===mo||i===go||i===vo)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yc||i===bc||i===wc||i===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ec||i===Tc||i===Ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ec||i===Tc)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ac)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rc||i===Cc||i===Pc||i===Lc||i===Dc||i===Ic||i===Uc||i===Nc||i===Fc||i===kc||i===Oc||i===zc||i===Bc||i===Hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ic)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gc||i===Vc||i===Wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Gc)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qc||i===$c||i===Xc||i===Yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ma?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const w_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`;class E_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new $d(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Xi({vertexShader:w_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Vr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class T_ extends zr{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",m=new E_,d={},y=e.getContextAttributes();let x=null,_=null;const w=[],E=[],T=new $t;let R=null;const b=new On;b.viewport=new ue;const M=new On;M.viewport=new ue;const C=[b,M],P=new Xm;let I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let tt=w[K];return tt===void 0&&(tt=new Il,w[K]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(K){let tt=w[K];return tt===void 0&&(tt=new Il,w[K]=tt),tt.getGripSpace()},this.getHand=function(K){let tt=w[K];return tt===void 0&&(tt=new Il,w[K]=tt),tt.getHandSpace()};function B(K){const tt=E.indexOf(K.inputSource);if(tt===-1)return;const dt=w[tt];dt!==void 0&&(dt.update(K.inputSource,K.frame,c||a),dt.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",z);for(let K=0;K<w.length;K++){const tt=E[K];tt!==null&&(E[K]=null,w[K].disconnect(tt))}I=null,O=null,m.reset();for(const K in d)delete d[K];t.setRenderTarget(x),p=null,f=null,u=null,s=null,_=null,_t.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",F),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Ct=null,pt=null;y.depth&&(pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=y.stencil?va:ga,Ct=y.stencil?ma:Gs);const Gt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ws(f.textureWidth,f.textureHeight,{format:Zn,type:qi,depthTexture:new qd(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const dt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Ws(p.framebufferWidth,p.framebufferHeight,{format:Zn,type:qi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_t.setContext(s),_t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(K){for(let tt=0;tt<K.removed.length;tt++){const dt=K.removed[tt],Ct=E.indexOf(dt);Ct>=0&&(E[Ct]=null,w[Ct].disconnect(dt))}for(let tt=0;tt<K.added.length;tt++){const dt=K.added[tt];let Ct=E.indexOf(dt);if(Ct===-1){for(let Gt=0;Gt<w.length;Gt++)if(Gt>=E.length){E.push(dt),Ct=Gt;break}else if(E[Gt]===null){E[Gt]=dt,Ct=Gt;break}if(Ct===-1)break}const pt=w[Ct];pt&&pt.connect(dt)}}const N=new V,q=new V;function X(K,tt,dt){N.setFromMatrixPosition(tt.matrixWorld),q.setFromMatrixPosition(dt.matrixWorld);const Ct=N.distanceTo(q),pt=tt.projectionMatrix.elements,Gt=dt.projectionMatrix.elements,Qt=pt[14]/(pt[10]-1),U=pt[14]/(pt[10]+1),te=(pt[9]+1)/pt[5],Ft=(pt[9]-1)/pt[5],kt=(pt[8]-1)/pt[0],wt=(Gt[8]+1)/Gt[0],fe=Qt*kt,Et=Qt*wt,Wt=Ct/(-kt+wt),De=Wt*-kt;if(tt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(De),K.translateZ(Wt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),pt[10]===-1)K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const Ee=Qt+Wt,D=U+Wt,S=fe-De,W=Et+(Ct-De),et=te*U/D*Ee,st=Ft*U/D*Ee;K.projectionMatrix.makePerspective(S,W,et,st,Ee,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Q(K,tt){tt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(tt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let tt=K.near,dt=K.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),P.near=M.near=b.near=tt,P.far=M.far=b.far=dt,(I!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),I=P.near,O=P.far),P.layers.mask=K.layers.mask|6,b.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;const Ct=K.parent,pt=P.cameras;Q(P,Ct);for(let Gt=0;Gt<pt.length;Gt++)Q(pt[Gt],Ct);pt.length===2?X(P,b,M):P.projectionMatrix.copy(b.projectionMatrix),ft(K,P,Ct)};function ft(K,tt,dt){dt===null?K.matrix.copy(tt.matrixWorld):(K.matrix.copy(dt.matrixWorld),K.matrix.invert(),K.matrix.multiply(tt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Kc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(K){return d[K]};let vt=null;function Dt(K,tt){if(h=tt.getViewerPose(c||a),g=tt,h!==null){const dt=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Ct=!1;dt.length!==P.cameras.length&&(P.cameras.length=0,Ct=!0);for(let U=0;U<dt.length;U++){const te=dt[U];let Ft=null;if(p!==null)Ft=p.getViewport(te);else{const wt=u.getViewSubImage(f,te);Ft=wt.viewport,U===0&&(t.setRenderTargetTextures(_,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(_))}let kt=C[U];kt===void 0&&(kt=new On,kt.layers.enable(U),kt.viewport=new ue,C[U]=kt),kt.matrix.fromArray(te.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(te.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),U===0&&(P.matrix.copy(kt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ct===!0&&P.cameras.push(kt)}const pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const U=u.getDepthInformation(dt[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(pt&&pt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let U=0;U<dt.length;U++){const te=dt[U].camera;if(te){let Ft=d[te];Ft||(Ft=new $d,d[te]=Ft);const kt=u.getCameraImage(te);Ft.sourceTexture=kt}}}}for(let dt=0;dt<w.length;dt++){const Ct=E[dt],pt=w[dt];Ct!==null&&pt!==void 0&&pt.update(Ct,tt,c||a)}vt&&vt(K,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}const _t=new Xd;_t.setAnimationLoop(Dt),this.setAnimationLoop=function(K){vt=K},this.dispose=function(){}}}const Rs=new $i,A_=new ze;function R_(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Bd(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,x,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,y,x):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Cn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Cn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const y=t.get(d),x=y.envMap,_=y.envMapRotation;x&&(m.envMap.value=x,Rs.copy(_),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),m.envMapRotation.value.setFromMatrix4(A_.makeRotationFromEuler(Rs)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=x*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Cn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function C_(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const _=x.program;i.uniformBlockBinding(y,_)}function c(y,x){let _=s[y.id];_===void 0&&(g(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));const w=x.program;i.updateUBOMapping(y,w);const E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function h(y){const x=u();y.__bindingPointIndex=x;const _=n.createBuffer(),w=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,_),_}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const x=s[y.id],_=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let E=0,T=_.length;E<T;E++){const R=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,M=R.length;b<M;b++){const C=R[b];if(p(C,E,b,w)===!0){const P=C.__offset,I=Array.isArray(C.value)?C.value:[C.value];let O=0;for(let B=0;B<I.length;B++){const F=I[B],z=v(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,P+O,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,O),O+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,x,_,w){const E=y.value,T=x+"_"+_;if(w[T]===void 0)return typeof E=="number"||typeof E=="boolean"?w[T]=E:w[T]=E.clone(),!0;{const R=w[T];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return w[T]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(y){const x=y.uniforms;let _=0;const w=16;for(let T=0,R=x.length;T<R;T++){const b=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,C=b.length;M<C;M++){const P=b[M],I=Array.isArray(P.value)?P.value:[P.value];for(let O=0,B=I.length;O<B;O++){const F=I[O],z=v(F),N=_%w,q=N%z.boundary,X=N+q;_+=q,X!==0&&w-X<z.storage&&(_+=w-X),P.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=z.storage}}}const E=_%w;return E>0&&(_+=w-E),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(const y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}class P_{constructor(t={}){const{canvas:e=pm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,d=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let w=!1;this._outputColorSpace=En;let E=0,T=0,R=null,b=-1,M=null;const C=new ue,P=new ue;let I=null;const O=new he(0);let B=0,F=e.width,z=e.height,N=1,q=null,X=null;const Q=new ue(0,0,F,z),ft=new ue(0,0,F,z);let vt=!1;const Dt=new Wd;let _t=!1,K=!1;const tt=new ze,dt=new V,Ct=new ue,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function Qt(){return R===null?N:1}let U=i;function te(A,H){return e.getContext(A,H)}try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bh}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",at,!1),U===null){const H="webgl2";if(U=te(H,A),U===null)throw te(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ft,kt,wt,fe,Et,Wt,De,Ee,D,S,W,et,st,J,Lt,ht,Tt,Rt,ot,gt,zt,Pt,it,It;function k(){Ft=new Bv(U),Ft.init(),Pt=new b_(U,Ft),kt=new Iv(U,Ft,t,Pt),wt=new M_(U,Ft),kt.reversedDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),fe=new Vv(U),Et=new o_,Wt=new y_(U,Ft,wt,Et,kt,Pt,fe),De=new Nv(_),Ee=new zv(_),D=new Km(U),it=new Lv(U,D),S=new Hv(U,D,fe,it),W=new qv(U,S,D,fe),ot=new Wv(U,kt,Wt),ht=new Uv(Et),et=new a_(_,De,Ee,Ft,kt,it,ht),st=new R_(_,Et),J=new c_,Lt=new m_(Ft),Rt=new Pv(_,De,Ee,wt,W,p,l),Tt=new x_(_,W,kt),It=new C_(U,fe,kt,wt),gt=new Dv(U,Ft,fe),zt=new Gv(U,Ft,fe),fe.programs=et.programs,_.capabilities=kt,_.extensions=Ft,_.properties=Et,_.renderLists=J,_.shadowMap=Tt,_.state=wt,_.info=fe}k();const rt=new T_(_,U);this.xr=rt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const A=Ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(A){A!==void 0&&(N=A,this.setSize(F,z,!1))},this.getSize=function(A){return A.set(F,z)},this.setSize=function(A,H,Y=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,z=H,e.width=Math.floor(A*N),e.height=Math.floor(H*N),Y===!0&&(e.style.width=A+"px",e.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(F*N,z*N).floor()},this.setDrawingBufferSize=function(A,H,Y){F=A,z=H,N=Y,e.width=Math.floor(A*Y),e.height=Math.floor(H*Y),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(Q)},this.setViewport=function(A,H,Y,j){A.isVector4?Q.set(A.x,A.y,A.z,A.w):Q.set(A,H,Y,j),wt.viewport(C.copy(Q).multiplyScalar(N).round())},this.getScissor=function(A){return A.copy(ft)},this.setScissor=function(A,H,Y,j){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,H,Y,j),wt.scissor(P.copy(ft).multiplyScalar(N).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(A){wt.setScissorTest(vt=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){X=A},this.getClearColor=function(A){return A.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,Y=!0){let j=0;if(A){let G=!1;if(R!==null){const lt=R.texture.format;G=lt===Rh||lt===Ah||lt===Th}if(G){const lt=R.texture.type,xt=lt===qi||lt===Gs||lt===pa||lt===ma||lt===Sh||lt===Eh,At=Rt.getClearColor(),bt=Rt.getClearAlpha(),Bt=At.r,Ht=At.g,Nt=At.b;xt?(g[0]=Bt,g[1]=Ht,g[2]=Nt,g[3]=bt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Bt,v[1]=Ht,v[2]=Nt,v[3]=bt,U.clearBufferiv(U.COLOR,0,v))}else j|=U.COLOR_BUFFER_BIT}H&&(j|=U.DEPTH_BUFFER_BIT),Y&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Rt.dispose(),J.dispose(),Lt.dispose(),Et.dispose(),De.dispose(),Ee.dispose(),W.dispose(),it.dispose(),It.dispose(),et.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",ci),rt.removeEventListener("sessionend",yu),ys.stop()};function ut(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const A=fe.autoReset,H=Tt.enabled,Y=Tt.autoUpdate,j=Tt.needsUpdate,G=Tt.type;k(),fe.autoReset=A,Tt.enabled=H,Tt.autoUpdate=Y,Tt.needsUpdate=j,Tt.type=G}function at(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function nt(A){const H=A.target;H.removeEventListener("dispose",nt),Mt(H)}function Mt(A){Vt(A),Et.remove(A)}function Vt(A){const H=Et.get(A).programs;H!==void 0&&(H.forEach(function(Y){et.releaseProgram(Y)}),A.isShaderMaterial&&et.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,Y,j,G,lt){H===null&&(H=pt);const xt=G.isMesh&&G.matrixWorld.determinant()<0,At=_p(A,H,Y,j,G);wt.setMaterial(j,xt);let bt=Y.index,Bt=1;if(j.wireframe===!0){if(bt=S.getWireframeAttribute(Y),bt===void 0)return;Bt=2}const Ht=Y.drawRange,Nt=Y.attributes.position;let Kt=Ht.start*Bt,de=(Ht.start+Ht.count)*Bt;lt!==null&&(Kt=Math.max(Kt,lt.start*Bt),de=Math.min(de,(lt.start+lt.count)*Bt)),bt!==null?(Kt=Math.max(Kt,0),de=Math.min(de,bt.count)):Nt!=null&&(Kt=Math.max(Kt,0),de=Math.min(de,Nt.count));const Ie=de-Kt;if(Ie<0||Ie===1/0)return;it.setup(G,j,At,Y,bt);let Me,ge=gt;if(bt!==null&&(Me=D.get(bt),ge=zt,ge.setIndex(Me)),G.isMesh)j.wireframe===!0?(wt.setLineWidth(j.wireframeLinewidth*Qt()),ge.setMode(U.LINES)):ge.setMode(U.TRIANGLES);else if(G.isLine){let Ot=j.linewidth;Ot===void 0&&(Ot=1),wt.setLineWidth(Ot*Qt()),G.isLineSegments?ge.setMode(U.LINES):G.isLineLoop?ge.setMode(U.LINE_LOOP):ge.setMode(U.LINE_STRIP)}else G.isPoints?ge.setMode(U.POINTS):G.isSprite&&ge.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)xa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))ge.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ot=G._multiDrawStarts,Te=G._multiDrawCounts,se=G._multiDrawCount,Ln=bt?D.get(bt).bytesPerElement:1,Ks=Et.get(j).currentProgram.getUniforms();for(let Dn=0;Dn<se;Dn++)Ks.setValue(U,"_gl_DrawID",Dn),ge.render(Ot[Dn]/Ln,Te[Dn])}else if(G.isInstancedMesh)ge.renderInstances(Kt,Ie,G.count);else if(Y.isInstancedBufferGeometry){const Ot=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Te=Math.min(Y.instanceCount,Ot);ge.renderInstances(Kt,Ie,Te)}else ge.render(Kt,Ie)};function xe(A,H,Y){A.transparent===!0&&A.side===Qe&&A.forceSinglePass===!1?(A.side=Cn,A.needsUpdate=!0,ka(A,H,Y),A.side=gs,A.needsUpdate=!0,ka(A,H,Y),A.side=Qe):ka(A,H,Y)}this.compile=function(A,H,Y=null){Y===null&&(Y=A),d=Lt.get(Y),d.init(H),x.push(d),Y.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),A!==Y&&A.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),d.setupLights();const j=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const lt=G.material;if(lt)if(Array.isArray(lt))for(let xt=0;xt<lt.length;xt++){const At=lt[xt];xe(At,Y,G),j.add(At)}else xe(lt,Y,G),j.add(lt)}),d=x.pop(),j},this.compileAsync=function(A,H,Y=null){const j=this.compile(A,H,Y);return new Promise(G=>{function lt(){if(j.forEach(function(xt){Et.get(xt).currentProgram.isReady()&&j.delete(xt)}),j.size===0){G(A);return}setTimeout(lt,10)}Ft.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let le=null;function Ri(A){le&&le(A)}function ci(){ys.stop()}function yu(){ys.start()}const ys=new Xd;ys.setAnimationLoop(Ri),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(A){le=A,rt.setAnimationLoop(A),A===null?ys.stop():ys.start()},rt.addEventListener("sessionstart",ci),rt.addEventListener("sessionend",yu),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(H),H=rt.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,H,R),d=Lt.get(A,x.length),d.init(H),x.push(d),tt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Dt.setFromProjectionMatrix(tt,xi,H.reversedDepth),K=this.localClippingEnabled,_t=ht.init(this.clippingPlanes,K),m=J.get(A,y.length),m.init(),y.push(m),rt.enabled===!0&&rt.isPresenting===!0){const lt=_.xr.getDepthSensingMesh();lt!==null&&ll(lt,H,-1/0,_.sortObjects)}ll(A,H,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(q,X),Gt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Gt&&Rt.addToRenderList(m,A),this.info.render.frame++,_t===!0&&ht.beginShadows();const Y=d.state.shadowsArray;Tt.render(Y,A,H),_t===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,G=m.transmissive;if(d.setupLights(),H.isArrayCamera){const lt=H.cameras;if(G.length>0)for(let xt=0,At=lt.length;xt<At;xt++){const bt=lt[xt];wu(j,G,A,bt)}Gt&&Rt.render(A);for(let xt=0,At=lt.length;xt<At;xt++){const bt=lt[xt];bu(m,A,bt,bt.viewport)}}else G.length>0&&wu(j,G,A,H),Gt&&Rt.render(A),bu(m,A,H);R!==null&&T===0&&(Wt.updateMultisampleRenderTarget(R),Wt.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,H),it.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(d=x[x.length-1],_t===!0&&ht.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ll(A,H,Y,j){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Dt.intersectsSprite(A)){j&&Ct.setFromMatrixPosition(A.matrixWorld).applyMatrix4(tt);const xt=W.update(A),At=A.material;At.visible&&m.push(A,xt,At,Y,Ct.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Dt.intersectsObject(A))){const xt=W.update(A),At=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ct.copy(A.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ct.copy(xt.boundingSphere.center)),Ct.applyMatrix4(A.matrixWorld).applyMatrix4(tt)),Array.isArray(At)){const bt=xt.groups;for(let Bt=0,Ht=bt.length;Bt<Ht;Bt++){const Nt=bt[Bt],Kt=At[Nt.materialIndex];Kt&&Kt.visible&&m.push(A,xt,Kt,Y,Ct.z,Nt)}}else At.visible&&m.push(A,xt,At,Y,Ct.z,null)}}const lt=A.children;for(let xt=0,At=lt.length;xt<At;xt++)ll(lt[xt],H,Y,j)}function bu(A,H,Y,j){const G=A.opaque,lt=A.transmissive,xt=A.transparent;d.setupLightsView(Y),_t===!0&&ht.setGlobalState(_.clippingPlanes,Y),j&&wt.viewport(C.copy(j)),G.length>0&&Fa(G,H,Y),lt.length>0&&Fa(lt,H,Y),xt.length>0&&Fa(xt,H,Y),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function wu(A,H,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[j.id]===void 0&&(d.state.transmissionRenderTarget[j.id]=new Ws(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?Ea:qi,minFilter:cs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const lt=d.state.transmissionRenderTarget[j.id],xt=j.viewport||C;lt.setSize(xt.z*_.transmissionResolutionScale,xt.w*_.transmissionResolutionScale);const At=_.getRenderTarget(),bt=_.getActiveCubeFace(),Bt=_.getActiveMipmapLevel();_.setRenderTarget(lt),_.getClearColor(O),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),Gt&&Rt.render(Y);const Ht=_.toneMapping;_.toneMapping=ps;const Nt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),d.setupLightsView(j),_t===!0&&ht.setGlobalState(_.clippingPlanes,j),Fa(A,Y,j),Wt.updateMultisampleRenderTarget(lt),Wt.updateRenderTargetMipmap(lt),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let de=0,Ie=H.length;de<Ie;de++){const Me=H[de],ge=Me.object,Ot=Me.geometry,Te=Me.material,se=Me.group;if(Te.side===Qe&&ge.layers.test(j.layers)){const Ln=Te.side;Te.side=Cn,Te.needsUpdate=!0,Su(ge,Y,j,Ot,Te,se),Te.side=Ln,Te.needsUpdate=!0,Kt=!0}}Kt===!0&&(Wt.updateMultisampleRenderTarget(lt),Wt.updateRenderTargetMipmap(lt))}_.setRenderTarget(At,bt,Bt),_.setClearColor(O,B),Nt!==void 0&&(j.viewport=Nt),_.toneMapping=Ht}function Fa(A,H,Y){const j=H.isScene===!0?H.overrideMaterial:null;for(let G=0,lt=A.length;G<lt;G++){const xt=A[G],At=xt.object,bt=xt.geometry,Bt=xt.group;let Ht=xt.material;Ht.allowOverride===!0&&j!==null&&(Ht=j),At.layers.test(Y.layers)&&Su(At,H,Y,bt,Ht,Bt)}}function Su(A,H,Y,j,G,lt){A.onBeforeRender(_,H,Y,j,G,lt),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(_,H,Y,j,A,lt),G.transparent===!0&&G.side===Qe&&G.forceSinglePass===!1?(G.side=Cn,G.needsUpdate=!0,_.renderBufferDirect(Y,H,j,G,A,lt),G.side=gs,G.needsUpdate=!0,_.renderBufferDirect(Y,H,j,G,A,lt),G.side=Qe):_.renderBufferDirect(Y,H,j,G,A,lt),A.onAfterRender(_,H,Y,j,G,lt)}function ka(A,H,Y){H.isScene!==!0&&(H=pt);const j=Et.get(A),G=d.state.lights,lt=d.state.shadowsArray,xt=G.state.version,At=et.getParameters(A,G.state,lt,H,Y),bt=et.getProgramCacheKey(At);let Bt=j.programs;j.environment=A.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(A.isMeshStandardMaterial?Ee:De).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Bt===void 0&&(A.addEventListener("dispose",nt),Bt=new Map,j.programs=Bt);let Ht=Bt.get(bt);if(Ht!==void 0){if(j.currentProgram===Ht&&j.lightsStateVersion===xt)return Tu(A,At),Ht}else At.uniforms=et.getUniforms(A),A.onBeforeCompile(At,_),Ht=et.acquireProgram(At,bt),Bt.set(bt,Ht),j.uniforms=At.uniforms;const Nt=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Nt.clippingPlanes=ht.uniform),Tu(A,At),j.needsLights=yp(A),j.lightsStateVersion=xt,j.needsLights&&(Nt.ambientLightColor.value=G.state.ambient,Nt.lightProbe.value=G.state.probe,Nt.directionalLights.value=G.state.directional,Nt.directionalLightShadows.value=G.state.directionalShadow,Nt.spotLights.value=G.state.spot,Nt.spotLightShadows.value=G.state.spotShadow,Nt.rectAreaLights.value=G.state.rectArea,Nt.ltc_1.value=G.state.rectAreaLTC1,Nt.ltc_2.value=G.state.rectAreaLTC2,Nt.pointLights.value=G.state.point,Nt.pointLightShadows.value=G.state.pointShadow,Nt.hemisphereLights.value=G.state.hemi,Nt.directionalShadowMap.value=G.state.directionalShadowMap,Nt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Nt.spotShadowMap.value=G.state.spotShadowMap,Nt.spotLightMatrix.value=G.state.spotLightMatrix,Nt.spotLightMap.value=G.state.spotLightMap,Nt.pointShadowMap.value=G.state.pointShadowMap,Nt.pointShadowMatrix.value=G.state.pointShadowMatrix),j.currentProgram=Ht,j.uniformsList=null,Ht}function Eu(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=xo.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function Tu(A,H){const Y=Et.get(A);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function _p(A,H,Y,j,G){H.isScene!==!0&&(H=pt),Wt.resetTextureUnits();const lt=H.fog,xt=j.isMeshStandardMaterial?H.environment:null,At=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Vs,bt=(j.isMeshStandardMaterial?Ee:De).get(j.envMap||xt),Bt=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ht=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Nt=!!Y.morphAttributes.position,Kt=!!Y.morphAttributes.normal,de=!!Y.morphAttributes.color;let Ie=ps;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ie=_.toneMapping);const Me=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ge=Me!==void 0?Me.length:0,Ot=Et.get(j),Te=d.state.lights;if(_t===!0&&(K===!0||A!==M)){const gn=A===M&&j.id===b;ht.setState(j,A,gn)}let se=!1;j.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Te.state.version||Ot.outputColorSpace!==At||G.isBatchedMesh&&Ot.batching===!1||!G.isBatchedMesh&&Ot.batching===!0||G.isBatchedMesh&&Ot.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ot.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ot.instancing===!1||!G.isInstancedMesh&&Ot.instancing===!0||G.isSkinnedMesh&&Ot.skinning===!1||!G.isSkinnedMesh&&Ot.skinning===!0||G.isInstancedMesh&&Ot.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ot.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ot.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ot.instancingMorph===!1&&G.morphTexture!==null||Ot.envMap!==bt||j.fog===!0&&Ot.fog!==lt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ht.numPlanes||Ot.numIntersection!==ht.numIntersection)||Ot.vertexAlphas!==Bt||Ot.vertexTangents!==Ht||Ot.morphTargets!==Nt||Ot.morphNormals!==Kt||Ot.morphColors!==de||Ot.toneMapping!==Ie||Ot.morphTargetsCount!==ge)&&(se=!0):(se=!0,Ot.__version=j.version);let Ln=Ot.currentProgram;se===!0&&(Ln=ka(j,H,G));let Ks=!1,Dn=!1,qr=!1;const Ae=Ln.getUniforms(),qn=Ot.uniforms;if(wt.useProgram(Ln.program)&&(Ks=!0,Dn=!0,qr=!0),j.id!==b&&(b=j.id,Dn=!0),Ks||M!==A){wt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ae.setValue(U,"projectionMatrix",A.projectionMatrix),Ae.setValue(U,"viewMatrix",A.matrixWorldInverse);const wn=Ae.map.cameraPosition;wn!==void 0&&wn.setValue(U,dt.setFromMatrixPosition(A.matrixWorld)),kt.logarithmicDepthBuffer&&Ae.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ae.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,Dn=!0,qr=!0)}if(G.isSkinnedMesh){Ae.setOptional(U,G,"bindMatrix"),Ae.setOptional(U,G,"bindMatrixInverse");const gn=G.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ae.setValue(U,"boneTexture",gn.boneTexture,Wt))}G.isBatchedMesh&&(Ae.setOptional(U,G,"batchingTexture"),Ae.setValue(U,"batchingTexture",G._matricesTexture,Wt),Ae.setOptional(U,G,"batchingIdTexture"),Ae.setValue(U,"batchingIdTexture",G._indirectTexture,Wt),Ae.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Ae.setValue(U,"batchingColorTexture",G._colorsTexture,Wt));const $n=Y.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&ot.update(G,Y,Ln),(Dn||Ot.receiveShadow!==G.receiveShadow)&&(Ot.receiveShadow=G.receiveShadow,Ae.setValue(U,"receiveShadow",G.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(qn.envMap.value=bt,qn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(qn.envMapIntensity.value=H.environmentIntensity),Dn&&(Ae.setValue(U,"toneMappingExposure",_.toneMappingExposure),Ot.needsLights&&Mp(qn,qr),lt&&j.fog===!0&&st.refreshFogUniforms(qn,lt),st.refreshMaterialUniforms(qn,j,N,z,d.state.transmissionRenderTarget[A.id]),xo.upload(U,Eu(Ot),qn,Wt)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(xo.upload(U,Eu(Ot),qn,Wt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ae.setValue(U,"center",G.center),Ae.setValue(U,"modelViewMatrix",G.modelViewMatrix),Ae.setValue(U,"normalMatrix",G.normalMatrix),Ae.setValue(U,"modelMatrix",G.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const gn=j.uniformsGroups;for(let wn=0,cl=gn.length;wn<cl;wn++){const bs=gn[wn];It.update(bs,Ln),It.bind(bs,Ln)}}return Ln}function Mp(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function yp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,H,Y){const j=Et.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Et.get(A.texture).__webglTexture=H,Et.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Y,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){const Y=Et.get(A);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0};const bp=U.createFramebuffer();this.setRenderTarget=function(A,H=0,Y=0){R=A,E=H,T=Y;let j=!0,G=null,lt=!1,xt=!1;if(A){const bt=Et.get(A);if(bt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(bt.__webglFramebuffer===void 0)Wt.setupRenderTarget(A);else if(bt.__hasExternalTextures)Wt.rebindTextures(A,Et.get(A.texture).__webglTexture,Et.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Nt=A.depthTexture;if(bt.__boundDepthTexture!==Nt){if(Nt!==null&&Et.has(Nt)&&(A.width!==Nt.image.width||A.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(A)}}const Bt=A.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(xt=!0);const Ht=Et.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ht[H])?G=Ht[H][Y]:G=Ht[H],lt=!0):A.samples>0&&Wt.useMultisampledRTT(A)===!1?G=Et.get(A).__webglMultisampledFramebuffer:Array.isArray(Ht)?G=Ht[Y]:G=Ht,C.copy(A.viewport),P.copy(A.scissor),I=A.scissorTest}else C.copy(Q).multiplyScalar(N).floor(),P.copy(ft).multiplyScalar(N).floor(),I=vt;if(Y!==0&&(G=bp),wt.bindFramebuffer(U.FRAMEBUFFER,G)&&j&&wt.drawBuffers(A,G),wt.viewport(C),wt.scissor(P),wt.setScissorTest(I),lt){const bt=Et.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,bt.__webglTexture,Y)}else if(xt){const bt=H;for(let Bt=0;Bt<A.textures.length;Bt++){const Ht=Et.get(A.textures[Bt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Bt,Ht.__webglTexture,Y,bt)}}else if(A!==null&&Y!==0){const bt=Et.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,bt.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(A,H,Y,j,G,lt,xt,At=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xt!==void 0&&(bt=bt[xt]),bt){wt.bindFramebuffer(U.FRAMEBUFFER,bt);try{const Bt=A.textures[At],Ht=Bt.format,Nt=Bt.type;if(!kt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-j&&Y>=0&&Y<=A.height-G&&(A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+At),U.readPixels(H,Y,j,G,Pt.convert(Ht),Pt.convert(Nt),lt))}finally{const Bt=R!==null?Et.get(R).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(A,H,Y,j,G,lt,xt,At=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xt!==void 0&&(bt=bt[xt]),bt)if(H>=0&&H<=A.width-j&&Y>=0&&Y<=A.height-G){wt.bindFramebuffer(U.FRAMEBUFFER,bt);const Bt=A.textures[At],Ht=Bt.format,Nt=Bt.type;if(!kt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Kt),U.bufferData(U.PIXEL_PACK_BUFFER,lt.byteLength,U.STREAM_READ),A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+At),U.readPixels(H,Y,j,G,Pt.convert(Ht),Pt.convert(Nt),0);const de=R!==null?Et.get(R).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,de);const Ie=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await mm(U,Ie,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Kt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,lt),U.deleteBuffer(Kt),U.deleteSync(Ie),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,Y=0){const j=Math.pow(2,-Y),G=Math.floor(A.image.width*j),lt=Math.floor(A.image.height*j),xt=H!==null?H.x:0,At=H!==null?H.y:0;Wt.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,xt,At,G,lt),wt.unbindTexture()};const wp=U.createFramebuffer(),Sp=U.createFramebuffer();this.copyTextureToTexture=function(A,H,Y=null,j=null,G=0,lt=null){lt===null&&(G!==0?(xa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=G,G=0):lt=0);let xt,At,bt,Bt,Ht,Nt,Kt,de,Ie;const Me=A.isCompressedTexture?A.mipmaps[lt]:A.image;if(Y!==null)xt=Y.max.x-Y.min.x,At=Y.max.y-Y.min.y,bt=Y.isBox3?Y.max.z-Y.min.z:1,Bt=Y.min.x,Ht=Y.min.y,Nt=Y.isBox3?Y.min.z:0;else{const $n=Math.pow(2,-G);xt=Math.floor(Me.width*$n),At=Math.floor(Me.height*$n),A.isDataArrayTexture?bt=Me.depth:A.isData3DTexture?bt=Math.floor(Me.depth*$n):bt=1,Bt=0,Ht=0,Nt=0}j!==null?(Kt=j.x,de=j.y,Ie=j.z):(Kt=0,de=0,Ie=0);const ge=Pt.convert(H.format),Ot=Pt.convert(H.type);let Te;H.isData3DTexture?(Wt.setTexture3D(H,0),Te=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Wt.setTexture2DArray(H,0),Te=U.TEXTURE_2D_ARRAY):(Wt.setTexture2D(H,0),Te=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);const se=U.getParameter(U.UNPACK_ROW_LENGTH),Ln=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ks=U.getParameter(U.UNPACK_SKIP_PIXELS),Dn=U.getParameter(U.UNPACK_SKIP_ROWS),qr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Me.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Me.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Bt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ht),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Nt);const Ae=A.isDataArrayTexture||A.isData3DTexture,qn=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const $n=Et.get(A),gn=Et.get(H),wn=Et.get($n.__renderTarget),cl=Et.get(gn.__renderTarget);wt.bindFramebuffer(U.READ_FRAMEBUFFER,wn.__webglFramebuffer),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,cl.__webglFramebuffer);for(let bs=0;bs<bt;bs++)Ae&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.get(A).__webglTexture,G,Nt+bs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.get(H).__webglTexture,lt,Ie+bs)),U.blitFramebuffer(Bt,Ht,xt,At,Kt,de,xt,At,U.DEPTH_BUFFER_BIT,U.NEAREST);wt.bindFramebuffer(U.READ_FRAMEBUFFER,null),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||Et.has(A)){const $n=Et.get(A),gn=Et.get(H);wt.bindFramebuffer(U.READ_FRAMEBUFFER,wp),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Sp);for(let wn=0;wn<bt;wn++)Ae?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$n.__webglTexture,G,Nt+wn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,$n.__webglTexture,G),qn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gn.__webglTexture,lt,Ie+wn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gn.__webglTexture,lt),G!==0?U.blitFramebuffer(Bt,Ht,xt,At,Kt,de,xt,At,U.COLOR_BUFFER_BIT,U.NEAREST):qn?U.copyTexSubImage3D(Te,lt,Kt,de,Ie+wn,Bt,Ht,xt,At):U.copyTexSubImage2D(Te,lt,Kt,de,Bt,Ht,xt,At);wt.bindFramebuffer(U.READ_FRAMEBUFFER,null),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else qn?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Te,lt,Kt,de,Ie,xt,At,bt,ge,Ot,Me.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Te,lt,Kt,de,Ie,xt,At,bt,ge,Me.data):U.texSubImage3D(Te,lt,Kt,de,Ie,xt,At,bt,ge,Ot,Me):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,lt,Kt,de,xt,At,ge,Ot,Me.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,lt,Kt,de,Me.width,Me.height,ge,Me.data):U.texSubImage2D(U.TEXTURE_2D,lt,Kt,de,xt,At,ge,Ot,Me);U.pixelStorei(U.UNPACK_ROW_LENGTH,se),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ln),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ks),U.pixelStorei(U.UNPACK_SKIP_ROWS,Dn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qr),lt===0&&H.generateMipmaps&&U.generateMipmap(Te),wt.unbindTexture()},this.initRenderTarget=function(A){Et.get(A).__webglFramebuffer===void 0&&Wt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Wt.setTextureCube(A,0):A.isData3DTexture?Wt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Wt.setTexture2DArray(A,0):Wt.setTexture2D(A,0),wt.unbindTexture()},this.resetState=function(){E=0,T=0,R=null,wt.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}const _e=6378137,Co=2*Math.PI*_e,Vi=Math.PI/180,nn=n=>(n+180)/360,sn=n=>(1-Math.asinh(Math.tan(n*Vi))/Math.PI)/2,zi=n=>n*360-180,Jn=n=>Math.atan(Math.sinh(Math.PI*(1-2*n)))/Vi,Xs=n=>Co*Math.cos(n*Vi),Yi=n=>n-Math.round(n);function Pe(n,t){const e=Xs(n.lat);return[Yi(nn(t.lon)-nn(n.lon))*e,t.alt-n.alt,(sn(t.lat)-sn(n.lat))*e]}function ie(n,t,e,i){let s=n.lon+t/(_e*Math.cos(n.lat*Vi))/Vi;return s>180?s-=360:s<-180&&(s+=360),{lon:s,lat:Math.max(-85,Math.min(85,n.lat-i/_e/Vi)),alt:n.alt+e}}const Po=(n,t)=>Math.hypot(...Pe(n,t)),Oe=(n,t)=>[n[3]*t[0]+n[0]*t[3]+n[1]*t[2]-n[2]*t[1],n[3]*t[1]-n[0]*t[2]+n[1]*t[3]+n[2]*t[0],n[3]*t[2]+n[0]*t[1]-n[1]*t[0]+n[2]*t[3],n[3]*t[3]-n[0]*t[0]-n[1]*t[1]-n[2]*t[2]],Ge=(n,t)=>{const e=Math.sin(t/2);return[n[0]*e,n[1]*e,n[2]*e,Math.cos(t/2)]},Pr=n=>{const t=Math.hypot(...n)||1;return[n[0]/t,n[1]/t,n[2]/t,n[3]/t]};function ks(n,t){const[e,i,s,r]=n,a=2*(i*t[2]-s*t[1]),o=2*(s*t[0]-e*t[2]),l=2*(e*t[1]-i*t[0]);return[t[0]+r*a+i*l-s*o,t[1]+r*o+s*a-e*l,t[2]+r*l+e*o-i*a]}const Le=n=>ks(n,[0,0,-1]),Vn=n=>ks(n,[1,0,0]),ji=n=>ks(n,[0,1,0]),Tn=(n,t=0)=>Oe(Ge([0,1,0],-n*Vi),Ge([1,0,0],t*Vi)),Ys=n=>{const t=Le(n);return(Math.atan2(t[0],-t[2])/Vi+360)%360};function Nh(n,t,e){const i=n[0]*t[0]+n[1]*t[1]+n[2]*t[2]+n[3]*t[3]<0?-1:1;return Pr([n[0]+(t[0]*i-n[0])*e,n[1]+(t[1]*i-n[1])*e,n[2]+(t[2]*i-n[2])*e,n[3]+(t[3]*i-n[3])*e])}const Fh=[{id:"stunt",name:"Stunt plane",what:"rolls in a second, turns in a street",wing:4.5,nose:4.3,tail:4.1,belly:1.6,room:0,high:2500,start:78,arcade:{stall:28,slow:36,cruise:95,full:130,boost:250,pitch:1.25,roll:3.4,turn:.6},aero:{mass:870,area:10.7,span:8,chord:1.37,ix:950,iy:1250,iz:2050,cl0:.02,cla:5.1,stall:.35,soft:.04,cd0:.028,e:.75,mdd:.7,cdw:.05,brake:0,cma:-.55,cmq:-9,most:.4,gMax:9,gMin:-8,clb:-.02,clp:-.42,clr:.08,helix:.36,pMax:6.6,spin:1.25,cnb:.07,cnr:-.12,cnp:-.02,adverse:-.006,slip:.4,prop:.05,cyb:-.6,wire:!1,damper:!1,watts:224e3*.8,still:4600,lag:.35,fade:1,rated:0}},{id:"cessna",name:"Cessna 172",what:"slow, kind, sees everything",wing:5.5,nose:2.6,tail:5.6,belly:1.4,room:0,high:2500,start:58,arcade:{stall:20,slow:26,cruise:62,full:78,boost:120,pitch:.95,roll:1.9,turn:.55},aero:{mass:1043,area:16.2,span:10.9,chord:1.49,ix:1285,iy:1825,iz:2667,cl0:.31,cla:5.1,stall:.295,soft:.035,cd0:.031,e:.77,mdd:.6,cdw:.05,brake:0,cma:-.89,cmq:-12.4,most:.34,gMax:3.8,gMin:-1.5,clb:-.089,clp:-.47,clr:.096,helix:.105,pMax:1.6,spin:1.1,cnb:.065,cnr:-.099,cnp:-.03,adverse:-.012,slip:.22,prop:.035,cyb:-.31,wire:!1,damper:!1,watts:119300*.78,still:2500,lag:.4,fade:1.1,rated:0}},{id:"triplane",name:"Fokker triplane",what:"1917, three wings, turns on a coin",wing:3.6,nose:1.9,tail:3.9,belly:1.6,room:0,high:2500,start:44,arcade:{stall:16,slow:22,cruise:50,full:66,boost:100,pitch:1.35,roll:2.8,turn:.75},aero:{mass:586,area:18.7,span:7.2,chord:1,ix:520,iy:640,iz:950,cl0:.25,cla:4.2,stall:.3,soft:.05,cd0:.036,e:.72,mdd:.5,cdw:.05,brake:0,cma:-.45,cmq:-9,most:.34,gMax:6,gMin:-3,clb:-.03,clp:-.4,clr:.1,helix:.26,pMax:2.8,spin:1.3,cnb:.045,cnr:-.09,cnp:-.03,adverse:-.018,slip:.4,prop:.06,cyb:-.4,wire:!1,damper:!1,watts:82e3*.74,still:2100,lag:.3,fade:1.1,rated:0}},{id:"spitfire",name:"Spitfire",what:"1942, and the wing everyone knows",wing:5.6,nose:3.3,tail:6.2,belly:1.7,room:0,high:7e3,start:105,arcade:{stall:38,slow:48,cruise:115,full:150,boost:230,pitch:1.1,roll:2.6,turn:.6},aero:{mass:3400,area:22.5,span:11.2,chord:2,ix:9500,iy:11500,iz:18500,cl0:.15,cla:4.9,stall:.32,soft:.04,cd0:.0215,e:.85,mdd:.72,cdw:.06,brake:0,cma:-.45,cmq:-10,most:.36,gMax:8,gMin:-4,clb:-.06,clp:-.4,clr:.13,helix:.135,pMax:1.9,spin:1.2,cnb:.1,cnr:-.15,cnp:-.03,adverse:-.006,slip:.25,prop:.05,cyb:-.7,wire:!1,damper:!1,watts:1178e3*.8,still:15500,lag:.5,fade:.9,rated:2500}},{id:"warthog",name:"A-10 Warthog",what:"slow, low, and built round a gun",wing:8.8,nose:8.3,tail:8,belly:2.2,room:30,high:4e3,start:140,arcade:{stall:38,slow:50,cruise:115,full:155,boost:215,pitch:1.1,roll:2.2,turn:.6},aero:{mass:14500,area:47,span:17.5,chord:2.7,ix:11e4,iy:13e4,iz:225e3,cl0:.25,cla:4.9,stall:.33,soft:.04,cd0:.038,e:.8,mdd:.58,cdw:.07,brake:.09,cma:-.7,cmq:-14,most:.36,gMax:7.3,gMin:-3,clb:-.07,clp:-.45,clr:.14,helix:.11,pMax:2.2,spin:1,cnb:.11,cnr:-.2,cnp:-.03,adverse:0,slip:.18,prop:0,cyb:-.8,wire:!1,damper:!0,dry:80600,wet:80600,lag:2.2,fade:.95,rated:0}},{id:"hornet",name:"F/A-18 Hornet",what:"two engines, afterburners, no manners",wing:5.7,nose:9.2,tail:7.9,belly:1.9,room:90,high:12200,start:190,arcade:{stall:45,slow:62,cruise:170,full:280,boost:520,pitch:1.2,roll:3.6,turn:.6},aero:{mass:15e3,area:37.2,span:11.4,chord:3.51,ix:3e4,iy:195e3,iz:218e3,cl0:.05,cla:3.6,stall:.6,soft:.07,cd0:.0205,e:.8,mdd:.9,cdw:.0235,brake:.09,cma:-.7,cmq:-7,most:.56,gMax:10,gMin:-3,clb:-.05,clp:-.36,clr:.1,helix:.13,pMax:3.9,spin:.7,cnb:.14,cnr:-.35,cnp:-.02,adverse:0,slip:.16,prop:0,cyb:-.95,wire:!0,damper:!0,dry:97900,wet:157e3,lag:1.1,fade:.77,rated:0}},{id:"blackbird",name:"SR-71 Blackbird",what:"three times the speed of sound, sixteen miles up",wing:8.5,nose:19,tail:13.7,belly:2.3,room:900,high:24400,start:240,arcade:{stall:70,slow:110,cruise:330,full:560,boost:1e3,pitch:.75,roll:1.9,turn:.38},aero:{mass:5e4,area:167,span:16.9,chord:11.5,ix:33e4,iy:22e5,iz:245e4,cl0:.02,cla:2.5,stall:.42,soft:.06,cd0:.0105,e:.85,mdd:.93,cdw:.02,sleek:.95,brake:0,cma:-.32,cmq:-2.6,most:.33,gMax:3.5,gMin:-1,clb:-.05,clp:-.24,clr:.08,helix:.055,pMax:1.5,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!0,damper:!0,dry:212e3,wet:302e3,ram:.36,swallow:3.2,lag:1.6,fade:.85,rated:0}},{id:"concorde",name:"Concorde",what:"lunch over the Atlantic at Mach 2",wing:12.8,nose:33,tail:28.6,belly:4.4,room:600,high:16500,start:200,arcade:{stall:72,slow:95,cruise:220,full:360,boost:650,pitch:.55,roll:1,turn:.33},aero:{mass:12e4,area:358,span:25.6,chord:18,ix:19e5,iy:135e5,iz:15e6,cl0:0,cla:2.3,stall:.42,soft:.06,cd0:.0105,e:.8,mdd:.94,cdw:.0165,sleek:1.5,brake:0,cma:-.3,cmq:-2.4,most:.34,gMax:2.5,gMin:-.5,clb:-.05,clp:-.22,clr:.08,helix:.05,pMax:.8,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!1,damper:!0,dry:557e3,wet:677e3,ram:.26,swallow:2.05,lag:2,fade:.85,rated:0}},{id:"jumbo",name:"Boeing 747",what:"250 tonnes. Think well ahead",wing:32.2,nose:33,tail:37,belly:4.6,room:420,high:10700,start:135,arcade:{stall:52,slow:70,cruise:130,full:190,boost:260,pitch:.5,roll:.85,turn:.32},aero:{mass:25e4,area:525,span:64.4,chord:8.32,ix:23e6,iy:42e6,iz:63e6,cl0:.21,cla:4.6,stall:.33,soft:.035,cd0:.0175,e:.8,mdd:.86,cdw:.05,brake:.04,cma:-1,cmq:-21,most:.35,gMax:2.5,gMin:-.5,clb:-.13,clp:-.4,clr:.13,helix:.085,pMax:.42,spin:.9,cnb:.15,cnr:-.25,cnp:-.03,adverse:0,slip:.14,prop:0,cyb:-.95,wire:!1,damper:!0,dry:1104e3,wet:1104e3,lag:2.8,fade:.8,rated:0}},{id:"paper",name:"Paper plane",what:"one sheet, five folds, somebody very large",wing:4,nose:5.2,tail:4.8,belly:1.2,room:0,high:3e3,start:34,arcade:{stall:12,slow:17,cruise:46,full:64,boost:120,pitch:1.25,roll:3,turn:.72},aero:{mass:200,area:27,span:8,chord:6,ix:170,iy:520,iz:650,cl0:.02,cla:2.5,stall:.5,soft:.09,cd0:.02,e:.75,mdd:.6,cdw:.1,brake:0,cma:-.2,cmq:-2.2,most:.5,gMax:5,gMin:-3,clb:-.05,clp:-.24,clr:.08,helix:.3,pMax:3.4,spin:.9,cnb:.07,cnr:-.14,cnp:-.02,adverse:0,slip:.3,prop:0,cyb:-.5,wire:!1,damper:!1,dry:640,wet:640,lag:.4,fade:.9,rated:0}}],Ra=Fh[0],Ms=n=>Fh.find(t=>t.id===n)??Ra,Ne=60,xn=1/Ne,L_=9.81,D_={pitch:0,roll:0,yaw:0,throttle:.6,boost:!1,brake:!1},I_=Ra.arcade,U_=.5,N_=1.25,yf=.93,F_=.6,bf=15,k_=5,Jd=(n,t,e=I_.cruise)=>{const i=Le(t);return{at:{...n},q:[...t],v:[i[0]*e,i[1]*e,i[2]*e],w:[0,0,0],down:!1,tick:0}},Ca=n=>Math.hypot(...n.v);function O_(n,t,e,i=Ra){const s=i.arcade,r=i.arcade.pitch,a=i.arcade.roll,o=i.arcade.turn;if(n.tick++,n.down)return[];const l=[];let c=Ca(n),h=Le(n.q);const u=ji(n.q),f=Vn(n.q),p=Math.max(.15,Math.min(1,(c-s.slow/3)/(s.slow*(2/3)))),g=Math.atan2(-f[1],u[1]);let v;const m=Math.abs(t.roll)>((n.spin??0)>.5?F_:yf);m?v=Math.sign(t.roll)*a:Math.abs(g)<2&&Math.abs(h[1])<.94?v=Math.max(-a*.7647,Math.min(a*.7647,(t.roll*N_/yf*(1-(n.spin??0))-g)*(t.roll?3.2:2.6))):v=t.roll*a;const d=[t.pitch*r,v,t.yaw*U_],y=1-Math.exp(-xn*9);for(let T=0;T<3;T++)n.w[T]+=(d[T]*p-n.w[T])*y;if(n.q=Oe(n.q,Oe(Oe(Ge([1,0,0],n.w[0]*xn),Ge([0,0,1],-n.w[1]*xn)),Ge([0,1,0],-n.w[2]*xn))),n.spin=(n.spin??0)+((m?1:0)-(n.spin??0))*(m?.35:1-Math.exp(-xn*2)),n.q=Pr(Oe(Ge([0,1,0],f[1]*o*(1-n.spin)*p*xn*Math.sqrt(Math.max(0,1-h[1]*h[1]))),n.q)),c<s.stall){h=Le(n.q);const T=Math.hypot(h[0],h[2]);T>.05&&(n.q=Pr(Oe(Ge([h[2]/T,0,-h[0]/T],(s.stall-c)/s.stall*1.4*xn*T),n.q)))}h=Le(n.q);const x=t.brake?s.stall*.93:t.boost?s.boost:s.slow+(s.full-s.slow)*t.throttle;c=Math.max(4,c+((x-c)*(t.brake?.9:t.boost?.55:.32)-L_*h[1])*xn);const _=1-Math.exp(-xn*5*p);let w=[n.v[0]/c,n.v[1]/c,n.v[2]/c];w=[w[0]+(h[0]-w[0])*_,w[1]+(h[1]-w[1])*_,w[2]+(h[2]-w[2])*_];const E=Math.hypot(...w)||1;return n.v=[w[0]/E*c,w[1]/E*c,w[2]/E*c],Qd(n,ie(n.at,n.v[0]*xn,n.v[1]*xn,n.v[2]*xn),e,i,l,!1)||t0(n,e,i,l,!1),l}function Qd(n,t,e,i,s,r){const a=e.ground(n.at.lon,n.at.lat),o=e.ground(t.lon,t.lat),l=Le(n.q);if(n.at=t,!(o>-1/0&&t.alt<o+i.belly))return!1;const c=a>-1/0?(o-a)/xn:0,h=c-n.v[1],u=Math.hypot(l[0],l[2])||1,f=Vn(n.q),p=ji(n.q);return h>(r?k_:bf)||r&&(p[1]<.8||c>12)?(n.down=!0,n.at.alt=Math.max(t.alt,o),s.push({type:"crash",into:"ground"}),!0):(n.at.alt=o+i.belly,n.v[1]=Math.max(n.v[1],Math.min(c,bf)),r?(n.v[0]*=.9996,n.v[2]*=.9996,n.w[1]=-Math.atan2(-f[1],p[1])*4,l[1]<0&&(n.w[0]=Math.max(n.w[0],0),n.q=Pr(Oe(Ge([-l[2]/u,0,l[0]/u],Math.min(1.2*xn,-l[1])),n.q)))):(n.v[0]*=.998,n.v[2]*=.998,l[1]<.02&&(n.q=Pr(Oe(Ge([-l[2]/u,0,l[0]/u],1.2*xn),n.q)))),s.push({type:"skim"}),!1)}function t0(n,t,e,i,s){const r=t.strike?.(n.at,Vn(n.q),Le(n.q));if(r){if(r.kind==="landmark"){n.down=!0,i.push({type:"crash",into:"landmark",name:r.name});return}if(i.push({type:"smash",strike:r}),s){n.down=!0,i.push({type:"crash",into:"building"});return}for(let a=0;a<3;a++)n.v[a]*=.93;n.w[1]+=(n.tick&1?1:-1)*e.arcade.roll*(.7/3.4)}}const Oi=9.81,Jc=4,$e=1/Ne/Jc;function Ki(n){const t=Math.max(-500,Math.min(6e4,n)),e=Math.min(t,11e3),i=288.15-.0065*e;let s=i,r=101325*(i/288.15)**5.2559;if(t>11e3&&(r*=Math.exp(-Oi*(Math.min(t,2e4)-11e3)/(287.05*i))),t>2e4){const a=Math.min(t,32e3);s=i+.001*(a-2e4),r*=(s/i)**-34.163,t>32e3&&(r*=Math.exp(-Oi*(t-32e3)/(287.05*s)))}return{rho:r/(287.05*s),sound:Math.sqrt(1.4*287.05*s)}}const je=(n,t,e)=>Math.max(t,Math.min(e,n)),kh=(n,t)=>1/(1+Math.exp((n.stall-Math.abs(t))/n.soft*2.2)),z_=(n,t)=>{const e=kh(n,t);return(1-e)*(n.cl0+n.cla*t)+e*1.8*Math.sin(t)*Math.cos(t)};function Oh(n,t,e=0){const i=kh(n,t),s=n.cl0+n.cla*t,r=1/(Math.PI*n.e*(n.span*n.span/n.area)),a=je((e-n.mdd)/.16,0,1);return n.cd0+(1-i)*r*s*s+i*1.8*Math.sin(t)**2+n.cdw*a*a*(3-2*a)*(e>1.2?(1.2/e)**(n.sleek??1):1)}const _i=.8;function Lo(n,t,e,i,s){const r=Math.min(1,i/Ki(n.rated).rho)**n.fade;if(n.watts){const u=n.watts/n.still;return t*r*n.watts/(Math.max(0,e)**4+u**4)**.25}const a=e/s,o=n.dry,l=n.wet,c=l>o,h=c?t<=_i?t/_i*o:o+(t-_i)/(1-_i)*(l-o):t*o;return n.ram?h*r*(1+n.ram*Math.min(a,n.swallow)**2)*(1-je((a-n.swallow)/.25,0,.9)):h*r*(c?(1-.25*a+.22*a*a)*(1-je((a-1.7)/.5,0,.9)):Math.max(.35,1-.75*a+.25*a*a))}function e0(n,t,e){const i=n.aero,{rho:s,sound:r}=Ki(t),a=.5*s*e*e*i.area,o=je((i.mass*Oi/a-i.cl0)/i.cla,-.1,i.stall*.85),l=a*Oh(i,o,e/r);let c=0,h=1;for(let u=0;u<24;u++){const f=(c+h)/2;Lo(i,f,e,s,r)<l?c=f:h=f}return{aoa:o,throttle:h}}function Do(n,t){const e=n.aero,{rho:i,sound:s}=Ki(t);let r=0;for(let a=20;a<1400;a+=1){const o=.5*i*a*a*e.area,l=(e.mass*Oi/o-e.cl0)/e.cla;l<e.stall*.9&&Lo(e,1,a,i,s)>=o*Oh(e,l,a/s)&&(r=a)}return r}const B_=(n,t)=>t<2e3?n.start:Math.max(n.start*.9,Math.min(Do(n,t)*.93,n.start*Math.sqrt(Ki(0).rho/Ki(t).rho)));function n0(n,t,e,i=n.start){const s=Le(e),r=e0(n,t.alt,i);return{at:{...t},q:Oe(e,Ge([1,0,0],r.aoa)),v:[s[0]*i,s[1]*i,s[2]*i],w:[0,0,0],down:!1,tick:0,real:{power:r.throttle,trim:r.aoa,feet:0,s:[0,0,0],g:1,aoa:r.aoa,slip:0,mach:i/Ki(t.alt).sound,stalled:0}}}const H_=.12,G_=2;function V_(n,t,e,i=Ra){if(n.tick++,n.down)return[];const s=i.aero,r=n.real??=n0(i,n.at,n.q).real,a=s.mass*Oi,o=je(t.throttle,0,1);r.power+=(o-r.power)*(1-Math.exp(-1/Ne/s.lag));const l=1-Math.exp(-1/Ne/.09);r.s[0]+=(je(t.pitch,-1,1)-r.s[0])*l,r.s[1]+=(je(t.roll,-1,1)-r.s[1])*l,r.s[2]+=(je(t.yaw,-1,1)-r.s[2])*l;const{rho:c,sound:h}=Ki(n.at.alt),u=s.span/2;let f=0;const p=t.pitch===0,g=Math.abs(t.pitch)<=.02;s.prop&&!r.feet&&(r.feet=Lo(s,r.power,Math.hypot(...n.v),c,h)/(.5*c*Math.max(400,n.v[0]**2+n.v[1]**2+n.v[2]**2)*s.area));for(let d=0;d<Jc;d++){const y=Le(n.q),x=Vn(n.q),_=ji(n.q),w=it=>n.v[0]*it[0]+n.v[1]*it[1]+n.v[2]*it[2],E=w(y),T=w(x),R=-w(_),b=Math.max(6,Math.hypot(...n.v)),M=Math.atan2(R,E),C=Math.asin(je(T/b,-1,1)),P=.5*c*b*b,I=P*s.area,O=kh(s,M),[B,F,z]=n.w,N=u/b,q=je(Math.abs(F)/(.35*Math.min(s.pMax,s.helix/N)),0,1),X=x[1]*x[1]+_[1]*_[1],Q=_[1]/(Math.sqrt(X)||1),ft=je((Q-.3)/.25,0,1),vt=_[1]+(1-q)*(Q>.3?ft*x[1]*x[1]/_[1]:0);r.trim+=(je((vt*a/I-s.cl0)/s.cla,-s.stall*.7,s.stall*.85)-r.trim)*(1-Math.exp(-$e/.07));const Dt=Math.max(r.trim+.02,Math.min(s.most,(s.gMax*a/I-s.cl0)/s.cla)),_t=Math.min(r.trim-.02,Math.max(-s.stall*.8,(s.gMin*a/I-s.cl0)/s.cla));let K=p?r.trim:r.s[0]>0?r.trim+(Dt-r.trim)*r.s[0]:r.trim+(r.trim-_t)*r.s[0];const tt=[n.v[0]/b,n.v[1]/b,n.v[2]/b],dt=p?1:1-Math.min(1,Math.abs(r.s[0])*25);let Ct=0;if(!r.to||!g){r.go=B;const it=Math.cos(r.trim),It=Math.sin(r.trim);r.to=[y[0]*it-_[0]*It,y[1]*it-_[1]*It,y[2]*it-_[2]*It]}else{const it=(r.go??0)*$e,It=r.to;r.go=p?(r.go??0)*Math.exp(-$e/H_):0;const k=It;if(Math.abs(it)>1e-7){const at=It[0]*y[0]+It[1]*y[1]+It[2]*y[2],nt=It[0]*_[0]+It[1]*_[1]+It[2]*_[2];r.to=[It[0]+(_[0]*at-y[0]*nt)*it,It[1]+(_[1]*at-y[1]*nt)*it,It[2]+(_[2]*at-y[2]*nt)*it];const Mt=Math.hypot(...r.to);r.to=[r.to[0]/Mt,r.to[1]/Mt,r.to[2]/Mt]}const rt=r.to,ut=Math.hypot(rt[0],rt[2]),yt=Math.hypot(tt[0],tt[2]);if(ut>.03&&yt>.03){const at=Math.atan2(rt[2]*tt[0]-rt[0]*tt[2],rt[0]*tt[0]+rt[2]*tt[2])*(1-q)*(1-Math.exp(-$e*12)),nt=Math.cos(at),Mt=Math.sin(at);r.to=[rt[0]*nt+rt[2]*Mt,rt[1],rt[2]*nt-rt[0]*Mt]}p&&(Ct=G_*(B-((r.to[0]-k[0])*_[0]+(r.to[1]-k[1])*_[1]+(r.to[2]-k[2])*_[2])/$e)/Math.sqrt(-s.cma*I*s.chord/s.iy))}const pt=(r.to[0]-tt[0])*_[0]+(r.to[1]-tt[1])*_[1]+(r.to[2]-tt[2])*_[2]-Ct,Gt=je(K+pt*dt,Math.max(_t,-s.stall*.8),Math.min(Dt,s.stall*.9));if(dt>0){if(dt===1&&Math.abs(K+pt-Gt)>.01){const it=1-Math.exp(-$e*.25);r.to=[r.to[0]+(tt[0]-r.to[0])*it,r.to[1]+(tt[1]-r.to[1])*it,r.to[2]+(tt[2]-r.to[2])*it]}K=Gt}p&&(r.s[0]=je(K>r.trim?(K-r.trim)/(Dt-r.trim):(K-r.trim)/(r.trim-_t),-1,1));const Qt=(s.cl0+s.cla*K)*I/a-1,U=s.cmq*s.chord/(2*b)*Qt*Oi/b/s.cma,te=z_(s,M),Ft=Oh(s,M,b/h)+(t.brake?s.brake:0)+.6*Math.sin(C)**2,kt=Lo(s,r.power,E,c,h);r.feet+=(kt/I-r.feet)*(1-Math.exp(-$e/2.5));const wt=Math.cos(M),fe=Math.sin(M),Et=I*(te*fe-Ft*wt)+kt,Wt=I*s.cyb*Math.sin(C),De=I*(te*wt+Ft*fe);f+=De/a/Jc;for(let it=0;it<3;it++)n.v[it]+=(Et*y[it]+Wt*x[it]+De*_[it])/s.mass*$e;n.v[1]-=Oi*$e;const Ee=s.chord/(2*b),D=1-.75*O,S=Math.min(s.helix,s.pMax*N),W=.7*Math.sqrt(-s.cma*I*s.chord*s.iy)*(1-O),et=I*s.chord*s.cma*(Math.sin(M)-Math.sin(K+(M>s.stall?0:U)))+W*((De*wt+Et*fe)/s.mass-Oi*(_[1]*wt+y[1]*fe))/b,st=-I*s.chord*s.cmq*Ee+W,J=I*s.span*(s.clb*C-s.clp*S*r.s[1]*D+s.clr*N*z),Lt=-I*s.span*s.clp*N*(1-s.spin*O),ht=Math.hypot(x[1],_[1])||1,Tt=Oi*-x[1]/ht/b*(Math.abs(y[1])<.9?1-q:0)+F*Math.sin(je(M,-.3,.3)),Rt=1.5*Math.sqrt(s.cnb*I*s.span*s.iz)*(1-O*Math.min(1,3*Math.max(p?0:Math.abs(r.s[0]),Math.abs(r.s[2])))),ot=.15+.85*O,gt=Math.min(1,(i.start*1.2)**2/(b*b)),zt=I*s.span*(s.cnb*(Math.sin(C)+s.slip*r.s[2]*gt)+(s.cnp*N*F+s.adverse*r.s[1]*D)*ot-s.cnr*N*Tt)+Rt*Tt-I*s.span*s.prop*ot*je(kt/I-r.feet,-.15,.35),Pt=-I*s.span*s.cnr*N+Rt;n.w=[(B+(et+(s.iz-s.ix)*F*z)/s.iy*$e)/(1+st/s.iy*$e),(F+(J+(s.iy-s.iz)*B*z)/s.ix*$e)/(1+Lt/s.ix*$e),(z+(zt+(s.ix-s.iy)*F*B)/s.iz*$e)/(1+Pt/s.iz*$e)];for(let it=0;it<3;it++)n.w[it]=je(n.w[it],-9,9);n.q=Pr(Oe(n.q,Oe(Oe(Ge([1,0,0],n.w[0]*$e),Ge([0,0,1],-n.w[1]*$e)),Ge([0,1,0],-n.w[2]*$e)))),r.aoa=M,r.slip=C,r.stalled=O,r.mach=b/h}r.g=f;const v=[],m=ie(n.at,n.v[0]/Ne,n.v[1]/Ne,n.v[2]/Ne);return Qd(n,m,e,i,v,!0)||t0(n,e,i,v,!0),v}const hr=(n,t,e,i=1300)=>({name:"a pair of 20 mm cannon it never had",rpm:i,spin:0,speed:860,drag:6e-4,spread:4,bite:.42,kick:0,at:[[n,t,e],[-n,t,e]],meet:350}),wf={hornet:{name:"M61 Vulcan, 20 mm",rpm:6e3,spin:.3,speed:1050,drag:45e-5,spread:4,bite:.32,kick:17e3,at:[[0,.45,-8.3]]},warthog:{name:"GAU-8 Avenger, 30 mm",rpm:3900,spin:.55,speed:1010,drag:18e-5,spread:5,bite:1,kick:45e3,at:[[-.1,-.5,-8.6]]},spitfire:{name:"two Hispano 20 mm cannon",rpm:1300,spin:0,speed:860,drag:6e-4,spread:4,bite:.32,kick:0,at:[[2.35,-.2,-1.6],[-2.35,-.2,-1.6]],meet:230},triplane:{name:"two LMG 08/15 machine guns, 7.92 mm",rpm:900,spin:0,speed:820,drag:.0011,spread:6,bite:.12,kick:0,at:[[.13,.5,-1.4],[-.13,.5,-1.4]]},stunt:hr(1.6,-.35,-1.6),cessna:hr(2.2,.75,-.8),jumbo:hr(6,-3,-14),concorde:hr(3,-1.4,-12),blackbird:hr(1.6,-.3,-14),paper:hr(.8,.1,-3)},zh=n=>wf[n]??wf.stunt,Sf=9.81,W_=4;class q_{constructor(t){this.gun=t}turning=0;owed=0;turn=0;rng=625341585;suit(t){this.gun=t,this.turning=this.owed=0}draw(){this.rng=this.rng+1831565813|0;let t=Math.imul(this.rng^this.rng>>>15,1|this.rng);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}pull(t,e,i,s,r){const a=this.gun,o=this.turning;if(this.turning=t?a.spin?Math.min(1,o+e/a.spin):1:a.spin?Math.max(0,o-e/(a.spin*2)):0,!t)return this.owed=0,[];!o&&!a.spin&&(this.owed=1);const l=a.rpm/60*(o+this.turning)*.5;this.owed+=l*e;const c=Le(s),h=Vn(s),u=ji(s),f=[];for(;this.owed>=1;this.owed--){const p=a.at[this.turn++%a.at.length],g=Math.min(e,(this.owed-1)/Math.max(1,l)),v=this.draw()*Math.PI*2,m=a.spread/1794*Math.sqrt(-2*Math.log(1-this.draw()*.9999)),d=Math.cos(v)*m-(a.meet?p[0]/a.meet:0),y=Math.sin(v)*m,x=[0,0,0],_=[0,0,0];for(let w=0;w<3;w++)x[w]=r[w]+a.speed*(c[w]+h[w]*d+u[w]*y),_[w]=h[w]*p[0]+u[w]*p[1]-c[w]*p[2]+(x[w]-r[w])*g;f.push({at:ie(i,..._),v:x,age:g,bite:a.bite})}return f}}function Qc(n,t,e,i=1){const s=Math.hypot(...n.v),r=1/(1+e*i*s*t);n.at=ie(n.at,n.v[0]*t,n.v[1]*t-Sf*t*t/2,n.v[2]*t),n.v=[n.v[0]*r,(n.v[1]-Sf*t)*r,n.v[2]*r],n.age+=t}function $_(n,t,e,i,s,r=1){const a=Le(e),o={at:ie(t,a[0]*12,a[1]*12,a[2]*12),v:[i[0]+a[0]*n.speed,i[1]+a[1]*n.speed,i[2]+a[2]*n.speed],age:0};let l=null;for(;o.age<3;){if(Qc(o,1/90,n.drag,r),s(o.at))return{at:o.at,hit:!0};!l&&o.age>1.5&&(l=o.at)}return{at:l,hit:!1}}class X_{constructor(t){this.apart=t}open=[];since=0;add(t){for(const e of this.open)if(this.apart(e.at,t.at)<7){e.n++,e.bite+=t.bite;const i=1/e.n;e.at={lon:e.at.lon+(t.at.lon-e.at.lon)*i,lat:e.at.lat+(t.at.lat-e.at.lat)*i,alt:e.at.alt+(t.at.alt-e.at.alt)*i};return}this.open.push({at:{...t.at},v:[...t.v],bite:t.bite,n:1})}take(t){if((this.since+=t)<.1)return[];this.since=0;const e=[];for(let i=this.open.length-1;i>=0;i--){const s=this.open[i];if(s.bite<.8&&s.n<9){this.open.length>40&&this.open.splice(i,1);continue}this.open.splice(i,1),e.push({at:s.at,v:s.v,r:Y_(s.bite)})}return e}clear(){this.open.length=0}}const Y_=n=>Math.max(4.5,Math.min(10,4.8*Math.cbrt(n))),ra=1.943844,gr=3.28084,Lr=1852,K_=n=>n*ra,i0=n=>n*gr,s0=n=>Math.round(n).toLocaleString("en"),Ye=(n,t=1)=>`${s0(Math.round(i0(n)/t)*t)} ft`,_o=n=>n<900?Ye(n,n<60?1:10):n<18e3?`${(n/Lr).toFixed(1)} nm`:`${s0(n/Lr)} nm`,hs=255,j_=5e3;function Z_(n){const t=[];for(const e of n)t.length&&t.at(-1).from===e.from&&t.pop(),t.at(-1)?.dye!==e.dye&&t.push({...e});return t[0]&&(t[0].from=0),t.length>1||t[0]?.dye===hs?t:void 0}function J_(n,t,e){let i=e;for(const s of n.ink??[]){if(s.from>t)break;i=s.dye}return i}const Ef=2,Q_=864e3,Io=1e7,r0=20,a0=1e3;class tM{constructor(t=10){this.hz=t}s=[];ink=[];dye=0;get n(){return this.s.length/7}get seconds(){return Math.max(0,this.n-1)/this.hz}push(t,e){this.ink.at(-1)?.dye!==this.dye&&this.ink.push({from:this.n,dye:this.dye}),this.s.push(t.lon,t.lat,t.alt,...e)}cut(t){this.s.length=Math.max(0,Math.min(this.n,t))*7,this.ink=this.ink.filter(e=>e.from<this.n)}drop(t){this.s.splice(0,Math.max(0,t)*7),this.ink=o0(this.ink,t)}inkOf(t){let e=this.dye;for(const i of this.ink){if(i.from>t)break;e=i.dye}return e}clear(){this.s.length=0,this.ink=[]}pose(t){const e=t*7,i=this.s;return{at:{lon:i[e],lat:i[e+1],alt:i[e+2]},q:[i[e+3],i[e+4],i[e+5],i[e+6]]}}flight(){return eM(Array.from({length:this.n},(t,e)=>this.pose(e)),this.hz,this.ink)}}const o0=(n,t)=>{const e=[];for(const i of n)i.from<=t?(e.length=0,e.push({from:0,dye:i.dye})):e.push({from:i.from-t,dye:i.dye});return e};function eM(n,t,e=[]){const i=n.length,s={hz:t,n:i,lon:new Float64Array(i),lat:new Float64Array(i),alt:new Float64Array(i),q:new Float64Array(i*4)};return n.forEach((r,a)=>{s.lon[a]=r.at.lon,s.lat[a]=r.at.lat,s.alt[a]=r.at.alt,s.q.set(r.q,a*4)}),e.length&&(s.ink=e.map(r=>({...r}))),s}const ca=n=>Math.max(0,n.n-1)/n.hz,Gn=(n,t)=>({at:{lon:n.lon[t],lat:n.lat[t],alt:n.alt[t]},q:[n.q[t*4],n.q[t*4+1],n.q[t*4+2],n.q[t*4+3]]});function Hl(n,t,e){t=Math.max(0,Math.min(n.n-1,Math.round(t))),e=Math.max(t,Math.min(n.n-1,Math.round(e)));const i=n.ink&&o0(n.ink,t).filter(s=>s.from<=e-t);return{...i?{ink:i}:{},hz:n.hz,n:e-t+1,lon:n.lon.slice(t,e+1),lat:n.lat.slice(t,e+1),alt:n.alt.slice(t,e+1),q:n.q.slice(t*4,(e+1)*4)}}const Bh=(n,t)=>n-360*Math.round((n-t)/360);function yn(n,t){const e=Math.max(0,Math.min(n.n-1,t*n.hz)),i=Math.min(n.n-2,Math.floor(e));if(n.n<2)return Gn(n,0);const s=e-i,r=c=>{const h=c(i),u=c(i+1);return a(i?c(i-1):2*h-u,h,u,i+2<n.n?c(i+2):2*u-h)},a=(c,h,u,f)=>h+.5*s*(u-c+s*(2*c-5*h+4*u-f+s*(3*(h-u)+f-c))),o=n.lon[i],l=r(c=>Bh(n.lon[c],o));return{at:{lon:l>180?l-360:l<-180?l+360:l,lat:r(c=>n.lat[c]),alt:r(c=>n.alt[c])},q:Nh(Gn(n,i).q,Gn(n,i+1).q,s)}}function nM(n){let t=0;for(let e=1;e<n.n;e++)t+=Po(Gn(n,e-1).at,Gn(n,e).at);return t}class iM{b=[];int(t){let e=t<0?-t*2-1:t*2;for(;e>=128;)this.b.push(e%128|128),e=Math.floor(e/128);this.b.push(e)}}class sM{constructor(t,e=0){this.b=t,this.at=e}int(){let t=0,e=1;for(let i=0;i<8;i++){const s=this.b[this.at++];if(s===void 0)throw new Error("flight: ends too soon");if(t+=(s&127)*e,s<128)return t%2?-(t+1)/2:t/2;e*=128}throw new Error("flight: a number too long")}}function rM(n){const t=new iM,e=Z_(n.ink??[]);if(t.b.push(65,67,83,89,e?2:1),t.int(n.hz),t.int(n.n),e){t.int(e.length);let a=0;for(const o of e)t.int(o.from-a),t.int(o.dye),a=o.from}const i=(a,o)=>{let l=0,c=0;for(let h=0;h<n.n;h++){const u=Math.round(a[h]*o),f=u-l;t.int(h>1?f-c:f),l=u,c=f}},s=Float64Array.from(n.lon);for(let a=1;a<n.n;a++)s[a]=Bh(s[a],s[a-1]);i(s,Io),i(n.lat,Io),i(n.alt,r0);const r=Float64Array.from(n.q);for(let a=1;a<n.n;a++){let o=0;for(let l=0;l<4;l++)o+=r[a*4+l]*r[a*4-4+l];if(o<0)for(let l=0;l<4;l++)r[a*4+l]*=-1}for(let a=0;a<4;a++){let o=0;for(let l=0;l<n.n;l++){const c=Math.round(r[l*4+a]*a0);t.int(c-o),o=c}}return Uint8Array.from(t.b)}function aM(n){if(n[0]!==65||n[1]!==67||n[2]!==83||n[3]!==89)throw new Error("flight: not one");if(n[4]!==1&&n[4]!==Ef)throw new Error(`flight: version ${n[4]}, this game reads ${Ef}`);const t=new sM(n,5),e=t.int(),i=t.int();if(e<1||e>60||i<2||i>Q_||i*7>n.length)throw new Error("flight: rate or count");let s;if(n[4]===2){const h=t.int();if(h<1||h>j_||h>i)throw new Error("flight: its ink");s=[];let u=0;for(let f=0;f<h;f++){const p=t.int(),g=t.int();if(u+=p,(f?p<1:p!==0)||u>=i||g<0||g>255)throw new Error("flight: its ink");s.push({from:u,dye:g})}}const r=h=>{const u=new Float64Array(i);let f=0,p=0;for(let g=0;g<i;g++){const v=g>1?t.int()+p:t.int();f+=v,p=v,u[g]=f/h}return u},a=r(Io),o=r(Io),l=r(r0),c=new Float64Array(i*4);for(let h=0;h<4;h++){let u=0;for(let f=0;f<i;f++)u+=t.int(),c[f*4+h]=u/a0}for(let h=0;h<i;h++){a[h]=Bh(a[h],0);const u=Math.hypot(c[h*4],c[h*4+1],c[h*4+2],c[h*4+3]);if(!(Math.abs(o[h])<=85.1)||!(l[h]>-1e3&&l[h]<1e5)||!(u>.5&&u<2))throw new Error("flight: leaves the world");for(let f=0;f<4;f++)c[h*4+f]/=u}return{hz:e,n:i,lon:a,lat:o,alt:l,q:c,...s?{ink:s}:{}}}const Zr=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],ki=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],jn=n=>{const t=Math.hypot(...n)||1;return[n[0]/t,n[1]/t,n[2]/t]};function Uo(n,t){n=jn(n);let e=ki(n,t);Math.hypot(...e)<1e-4&&(e=ki(n,[1,0,0])),e=jn(e),t=ki(e,n);const i=[e[0],t[0],-n[0],e[1],t[1],-n[1],e[2],t[2],-n[2]],s=i[0]+i[4]+i[8];if(s>0){const a=Math.sqrt(s+1)*2;return[(i[7]-i[5])/a,(i[2]-i[6])/a,(i[3]-i[1])/a,a/4]}if(i[0]>i[4]&&i[0]>i[8]){const a=Math.sqrt(1+i[0]-i[4]-i[8])*2;return[a/4,(i[1]+i[3])/a,(i[2]+i[6])/a,(i[7]-i[5])/a]}if(i[4]>i[8]){const a=Math.sqrt(1+i[4]-i[0]-i[8])*2;return[(i[1]+i[3])/a,a/4,(i[5]+i[7])/a,(i[2]-i[6])/a]}const r=Math.sqrt(1+i[8]-i[0]-i[4])*2;return[(i[2]+i[6])/r,(i[5]+i[7])/r,r/4,(i[3]-i[1])/r]}const Mo=["chase","far","nose","wing","back","ground"],oM={chase:"Behind",far:"Far behind",nose:"Nose",wing:"Wing tip",back:"Looking back",ground:"Watched go by"},lM={yaw:0,pitch:0};class th{f=[0,0,-1];u=[0,1,0];fast=0;fresh=!0;was=null;lean=0;calm=1;right=1;size=1;cruise=95;top=250;suit(t,e,i){this.size=Math.max(.95,(t/8.4)**.85),this.cruise=e,this.top=i}reset(){this.fresh=!0}see(t,e,i,s,r=1,a=lM,o){const l=Le(e),c=ji(e),h=o&&i>8?jn(o):l,u=z=>this.fresh?1:1-Math.exp(-s*z),f=z=>{const N=Math.max(0,Math.min(1,z));return N*N*(3-2*N)},p=.6*f((Math.acos(Math.max(-1,Math.min(1,Zr(l,h))))-.07)/.25),g=jn([0,1,2].map(z=>h[z]+(l[z]-h[z])*p));let v=0,m=0;if(this.was&&s>0&&!this.fresh){const z=Oe([-this.was[0],-this.was[1],-this.was[2],this.was[3]],e),N=z[3]<0?-2:2;m=z[0]*N/s,v=-z[2]*N/s}this.was=[...e];const d=u(5.5);this.f=jn([0,1,2].map(z=>this.f[z]+(g[z]-this.f[z])*d));const y=this.f,x=jn(ki(y,this.u));this.u=ki(x,y);const _=Math.hypot(y[0],y[2]),w=_>.001?[-y[2]/_,0,y[0]/_]:x,E=ki(w,y),T=Math.atan2(Zr(c,w),Zr(c,E));this.calm+=(1-f((Math.abs(v)-.5)/.9)-this.calm)*u(Math.abs(v)>.9?12:3),this.lean+=(Math.max(-1.2,Math.min(1.2,T))*.36*(1-f((Math.abs(T)-1.35)/.6))*this.calm-this.lean)*u(3.2);const R=Math.atan2(Zr(this.u,w),Zr(this.u,E)),b=Math.abs(R)>1.4&&Math.abs(m)>.15;this.right+=((b?0:1)-this.right)*u(b?20:1.6);const M=Math.atan2(Math.sin(this.lean-R),Math.cos(this.lean-R))*u(4.5*this.right*f((_-.2)/.4)),C=this.fresh?9:2.6*s;this.fresh&&_<.2?this.u=c:this.u=ks(Ge(y,Math.max(-C,Math.min(C,M))),this.u),this.fast+=(Math.max(0,Math.min(1,(i-this.cruise+5)/(this.top-this.cruise+5)))-this.fast)*(this.fresh?1:1-Math.exp(-s*1.5)),this.fresh=!1;let P=this.f,I=jn(ki(ki(this.f,this.u),this.f));if(a.yaw||a.pitch){const z=Oe(Ge(I,-a.yaw),Ge(jn(ki(P,I)),a.pitch));P=ks(z,P),I=ks(z,I)}const O=(19+5*this.fast)*this.size*r,B=5.2*this.size*r;return{at:ie(t,-P[0]*O+I[0]*B,-P[1]*O+I[1]*B,-P[2]*O+I[2]*B),q:Uo([P[0]-I[0]*.1,P[1]-I[1]*.1,P[2]-I[2]*.1],I),fov:62+16*this.fast}}}class cM{chase=new th;cam_="chase";from=null;t=1;last=null;spot=null;side=1;held=0;swing={yaw:0,pitch:0};want={yaw:0,pitch:0};shape=[4.5,4.3,4.1];get cam(){return this.cam_}set cam(t){t!==this.cam_&&(this.last&&(this.from={off:Pe(this.last.at,this.last.v.at),q:this.last.v.q,fov:this.last.v.fov},this.t=0),this.cam_=t,this.spot=null,this.ahead())}get away(){return Math.abs(this.want.yaw)+Math.abs(this.want.pitch)>.01}look(t,e){this.want.yaw+=t,this.want.pitch=Math.max(-1.3,Math.min(1.3,this.want.pitch+e))}ahead(){this.want.pitch=0,this.want.yaw=0;const t=Math.PI*2;this.swing.yaw-=Math.round(this.swing.yaw/t)*t}reset(){this.chase.reset(),this.spot=null,this.last=null,this.t=1}get inside(){return this.cam_==="nose"?this.t>.7:!!this.from&&this.t<.3&&Math.hypot(...this.from.off)<this.shape[1]*1.5}turned(t){const e=1-Math.exp(-t*14);return this.swing.yaw+=(this.want.yaw-this.swing.yaw)*e,this.swing.pitch+=(this.want.pitch-this.swing.pitch)*e,this.swing}see(t,e,i,s,r){this.turned(s);const a=Math.hypot(...i),o=this.swing,l=this.cam_,[c,h,u]=this.shape,f=(v,m,d)=>{const y=ks(e,[v,m,d]);return ie(t,y[0],y[1],y[2])};let p=this.chase.see(t,e,a,s,l==="far"?2.3:1,l==="back"?{yaw:o.yaw+Math.PI,pitch:o.pitch}:o,i);const g=Oe(Ge([0,1,0],-o.yaw),Ge([1,0,0],o.pitch));if(l==="nose")p={at:f(0,h*.12+.3,-h*.75),q:Oe(e,g),fov:74};else if(l==="wing"){const v=[c*1.35+3,1.2+c*.2,u+c*1.1],m=jn([-v[0]*.8,-v[1]*.5,-v[2]-h*1.1]);p={at:f(...v),q:Oe(Oe(e,Uo(m,[0,1,0])),g),fov:66}}else if(l==="ground"){if(this.held+=s,!this.spot||Po(this.spot,t)>Math.max(500,a*4.2)+h*12||this.held>9){const y=Math.hypot(i[0],i[2])||1,x=Math.max(90,a*2.3),_=(14+h*3)*(this.side=-this.side);this.spot=ie(t,i[0]/y*x+-i[2]/y*_,i[1]*2.3-4,i[2]/y*x+i[0]/y*_),this.held=0}const v=r(this.spot.lon,this.spot.lat);this.spot.alt<v+3&&(this.spot.alt=v+3);const m=Pe(this.spot,t),d=Math.hypot(...m);p={at:this.spot,q:Oe(Uo(jn(m),[0,1,0]),g),fov:Math.max(14,Math.min(62,Math.atan((26+h*4)/d)*360/Math.PI))}}if(this.from&&this.t<1){this.t=Math.min(1,this.t+s/.55);const v=this.t*this.t*(3-2*this.t),m=Pe(t,p.at),d=this.from.off;p={at:ie(t,d[0]+(m[0]-d[0])*v,d[1]+(m[1]-d[1])*v,d[2]+(m[2]-d[2])*v),q:Nh(this.from.q,p.q,v),fov:this.from.fov+(p.fov-this.from.fov)*v}}return this.last={v:p,at:{...t}},p}}class hM{constructor(t,e,i=1){this.f=t,this.floor=e,this.size=i}spot=null;left=0;side=1;n=0;aim=[0,0,-1];see(t,e){const i=yn(this.f,t),s=ca(this.f);if(this.left-=e,!this.spot||this.left<=0||Po(this.spot,i.at)>900*this.size){this.n++,this.side=-this.side,this.left=3.6;const l=yn(this.f,Math.min(s,t+1.7)),c=Le(l.q),h=Math.hypot(c[0],c[2])||1,u=[26,60,34,110][this.n%4]*this.size,f=[4,22,-5,40][this.n%4]*this.size;this.spot=ie(l.at,-c[2]/h*u*this.side,f,c[0]/h*u*this.side),this.spot.alt=Math.max(this.spot.alt,this.floor(this.spot.lon,this.spot.lat)+3),this.aim=[0,0,0]}const r=Math.cos(this.spot.lat*Math.PI/180)*111319.49,a=jn([((i.at.lon-this.spot.lon+540)%360-180)*r,i.at.alt-this.spot.alt,-(i.at.lat-this.spot.lat)*111319.49]);this.aim=Math.hypot(...this.aim)<.5?a:jn([0,1,2].map(l=>this.aim[l]+(a[l]-this.aim[l])*(1-Math.exp(-e*14))));const o=Po(this.spot,i.at);return{at:this.spot,q:Uo(this.aim,[0,1,0]),fov:Math.max(16,Math.min(60,Math.atan(34*this.size/o)*360/Math.PI))}}}const mn={uSun:{value:new V(-.55,.42,.45).normalize()},uEye:{value:0},uTime:{value:0}},oe=`precision highp float; precision highp int;
`,Ai=`
vec3 bend(vec3 p) { p.y -= dot(p.xz, p.xz) / 12756274.0; return p; }
`,Wn=`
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
`,uM=oe+Ai+`uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal, color; out vec3 vP, vN, vC;
void main() { vec4 p = modelMatrix * vec4(position, 1.0); vP = bend(p.xyz); vN = mat3(modelMatrix) * normal; vC = color; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fM=oe+Wn+`uniform float uGhost; in vec3 vP, vN, vC; out vec4 o;
void main() {
  vec3 n = normalize(vN), v = normalize(vP), b = reflect(v, n); if (dot(n, v) > 0.0) n = -n;
  float f = 0.05 + 0.55 * pow(1.0 - max(dot(-v, n), 0.0), 4.0);
  vec3 c = vC * light(n) + skyAt(normalize(vec3(b.x, abs(b.y), b.z))) * f + SUNLIGHT * 1.5 * pow(max(dot(b, uSun), 0.0), 60.0) * 0.35;
  if (uGhost > 0.0) { c = vC * 0.6 + skyAt(vec3(0, 1, 0)) * 0.8 + vec3(0.6, 0.9, 1.2) * pow(1.0 - max(dot(-v, n), 0.0), 2.0); o = film(c); o.a = uGhost * smoothstep(3.0, 12.0, length(vP)); return; }
  o = film(air(c, vP));
}`,Tf=[{body:16052714,trim:15021355,belly:2832981},{body:2060241,trim:16765503,belly:16052714},{body:16761902,trim:1842210,belly:1842210},{body:2792815,trim:16052714,belly:1456172}],No=(n,t,e)=>n+(t-n)*e;class dM{pos=[];col=[];c=new he;tri(t,e,i,s){this.c.set(s),this.pos.push(...t,...e,...i);for(let r=0;r<3;r++)this.col.push(this.c.r,this.c.g,this.c.b)}quad(t,e,i,s,r){this.tri(t,e,i,r),this.tri(t,i,s,r)}body(t,e,i=20,s=2){const r=(a,o)=>{const l=o/i*Math.PI*2,c=Math.sin(l),h=Math.cos(l),u=2/s;return[(a[5]??0)+Math.sign(c)*Math.abs(c)**u*a[1],a[4]+Math.sign(h)*Math.abs(h)**u*(h>0?a[2]:a[3]),a[0]]};for(let a=0;a+1<t.length;a++)for(let o=0;o<i;o++){const l=Math.cos((o+.5)/i*Math.PI*2),c=typeof e=="number"?e:e(a,l,o<i/2?1:-1);this.quad(r(t[a],o),r(t[a+1],o),r(t[a+1],o+1),r(t[a],o+1),c)}}wing(t,e,i,s=4){const r=[[0,0],[.04,.55],[.14,.88],[.35,1],[.7,.55],[1,.03]],a=(t.length-1)*s,o=(l,c,h)=>{const u=Math.min(t.length-2,Math.floor(l/s)),f=l/s-u,p=t[u],g=t[u+1],v=y=>No(p[y],g[y],f),m=r[c],d=m[1]*v(3)*v(4)*h/2;return[v(0)+e[0]*d,v(1)+e[1]*d,v(2)+m[0]*v(3)+e[2]*d]};for(let l=0;l<a;l++)for(let c=0;c+1<r.length;c++)for(const h of[1,-1])this.quad(o(l,c,h),o(l,c+1,h),o(l+1,c+1,h),o(l+1,c,h),typeof i=="number"?i:i((l+.5)/a,(r[c][0]+r[c+1][0])/2,h));for(let l=0;l+1<r.length;l++)this.quad(o(a,l,1),o(a,l+1,1),o(a,l+1,-1),o(a,l,-1),typeof i=="number"?i:i(1,.5,1))}rod(t,e,i,s,r=i,a=8){const o=new V(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),l=new V(0,1,0).cross(o);l.lengthSq()<1e-4&&l.set(1,0,0),l.normalize();const c=l.clone().cross(o),h=(u,f,p)=>{const g=f/a*Math.PI*2,v=Math.cos(g)*p,m=Math.sin(g)*p;return[u[0]+l.x*v+c.x*m,u[1]+l.y*v+c.y*m,u[2]+l.z*v+c.z*m]};for(let u=0;u<a;u++)this.quad(h(t,u,i),h(e,u,r),h(e,u+1,r),h(t,u+1,i),s),this.tri(t,h(t,u,i),h(t,u+1,i),s),this.tri(e,h(e,u+1,r),h(e,u,r),s)}wheel(t,e,i,s,r){this.rod([t-r/2,e,i],[t+r/2,e,i],s,1513756,s,14),this.rod([t-r*.53,e,i],[t+r*.53,e,i],s*.5,12172996,s*.5,10)}target(t,e,i,s,r){s.forEach(([o,l],c)=>{const h=f=>{const p=f/24*Math.PI*2,g=Math.cos(p)*o,v=Math.sin(p)*o,m=c+1;return[t[0]+e[0]*g+i[0]*v+r[0]*m,t[1]+e[1]*g+i[1]*v+r[1]*m,t[2]+e[2]*g+i[2]*v+r[2]*m]},u=[t[0]+r[0]*(c+1),t[1]+r[1]*(c+1),t[2]+r[2]*(c+1)];for(let f=0;f<24;f++)this.tri(u,h(f),h(f+1),l)})}mesh(){const t=new Fe,e=this.pos,i=Array.from({length:e.length/3},(o,l)=>l);t.setAttribute("position",new Se(e,3)),t.setAttribute("color",new Se(this.col,3)),t.setIndex(i),t.computeVertexNormals();const s=t.getAttribute("normal"),r=new Map;for(let o=0;o<e.length/3;o++){const l=`${e[o*3].toFixed(3)},${e[o*3+1].toFixed(3)},${e[o*3+2].toFixed(3)}`,c=r.get(l);c?c.push(o):r.set(l,[o])}const a=Float32Array.from(s.array);for(const o of r.values())for(const l of o){let c=0,h=0,u=0;for(const p of o)a[l*3]*a[p*3]+a[l*3+1]*a[p*3+1]+a[l*3+2]*a[p*3+2]>.6&&(c+=a[p*3],h+=a[p*3+1],u+=a[p*3+2]);const f=Math.hypot(c,h,u)||1;s.setXYZ(l,c/f,h/f,u/f)}return t}}const Hh=1054752,Gh=10133672,l0=[16726832,16749824,16766474,3458905,689407,6184166,12540658];function c0(n,t){const{body:e,trim:i,belly:s}=t;n.body([[-4.3,.05,.05,.05,0],[-4.05,.42,.42,.42,0],[-3.4,.62,.64,.64,0],[-2.2,.66,.74,.74,.02],[-.6,.6,.74,.74,.05],[1.2,.44,.56,.56,.12],[3,.24,.34,.34,.22],[4.1,.08,.16,.16,.3]],(r,a)=>r<2?i:a<-.35?s:Math.abs(a)<.28&&r>2?i:e),n.body([[-1.7,.05,.05,.05,.7],[-1.2,.34,.36,.36,.72],[-.4,.38,.5,.5,.72],[.5,.3,.36,.36,.66],[1.3,.05,.05,.05,.6]],Hh);for(const r of[-1,1])n.wing([[.4*r,-.25,-1.7,1.75,.14],[4.5*r,.05,-1.35,.95,.14]],[0,1,0],(a,o,l)=>a>.66||l<0?i:e,6),n.wing([[.1*r,.3,3,1.05,.1],[1.7*r,.34,3.35,.6,.1]],[0,1,0],(a,o,l)=>l<0?i:e),n.rod([.55*r,-.5,-1.2],[1.05*r,-1.25,-1.35],.05,e),n.wheel(1.05*r,-1.3,-1.35,.24,.16);return n.wing([[0,.35,2.7,1.3,.09],[0,1.75,3.6,.62,.09]],[1,0,0],i),{props:[[0,0,-4.12,1]]}}function pM(n,t){const{body:e,trim:i}=t,s=1780280;n.body([[-2.45,.1,.1,.1,0],[-2.4,.42,.3,.36,-.02],[-2.1,.5,.38,.46,-.02],[-1.15,.53,.46,.6,-.02],[-.45,.55,.95,.66,0],[.75,.56,1,.66,0],[1.7,.47,.72,.52,.06],[3.2,.27,.4,.3,.2],[5.1,.09,.22,.14,.32]],(r,a)=>r===3&&a>.25||(r===4||r===5)&&a>.28&&a<.93?s:Math.abs(a+.12)<.16?i:e,24,2.7);for(const r of[-1,1])n.wing([[0,.98,-.52,1.63,.13],[2.6*r,1.03,-.52,1.63,.13],[5.5*r,1.12,-.3,1.12,.1]],[0,1,0],(a,o)=>a>.86?i:o>.8?14868440:e,5),n.rod([.5*r,-.42,.05],[2.55*r,.94,.05],.055,e),n.rod([.42*r,-.55,.3],[1.22*r,-1.12,.36],.055,e),n.wheel(1.27*r,-1.17,.36,.22,.16),n.body([[-.1,.03,.03,.03,-1.12,1.27*r],[.12,.13,.14,.16,-1.1,1.27*r],[.5,.12,.13,.15,-1.1,1.27*r],[.95,.02,.02,.02,-1.06,1.27*r]],i,10),n.wing([[.05*r,.34,4.05,1.2,.09],[1.72*r,.34,4.35,.8,.09]],[0,1,0],e);return n.wing([[0,.45,2.7,.3,.1],[0,.6,3.6,1.75,.08],[0,1.68,4.55,.88,.09]],[1,0,0],r=>r>.75?i:e),n.rod([0,-.4,-1.95],[0,-1.1,-2],.045,Gh),n.wheel(0,-1.18,-2,.19,.14),n.body([[-2.75,.02,.02,.02,0],[-2.6,.12,.12,.12,0],[-2.42,.17,.17,.17,0]],i,12),{props:[[0,0,-2.58,.95]]}}function mM(n){const s=(c,h)=>Math.sin(c*1.15+h*.7)+Math.sin(h*1.5-c*.55+1.3)>.1?5069370:7034424,r=[-2.75,-2.2,-1.4,-.5,.35,1.2,2.2,3.2,4.3,5.4,6.1],a=[.3,.4,.43,.44,.43,.41,.35,.27,.18,.09,.03],o=[.32,.42,.47,.52,.58,.62,.52,.42,.32,.22,.08],l=[.36,.5,.62,.68,.68,.6,.48,.36,.25,.15,.06];n.body(r.map((c,h)=>[c,a[h],o[h],l[h],.02+h*.012]),(c,h,u)=>h<-.45?11122868:c===8?13226692:s(u*2+h,r[c]+.4),22,2.2),n.body([[-3.3,.02,.02,.02,0],[-3.05,.19,.19,.19,0],[-2.75,.29,.29,.31,0]],13226692,16),n.body([[.05,.05,.05,.05,.56],[.4,.25,.32,.3,.6],[.9,.28,.38,.3,.62],[1.4,.25,.3,.3,.6],[1.9,.14,.1,.2,.55]],Hh,16);for(const c of[-1,1]){const h=[0,.15,.3,.45,.6,.72,.82,.9,.96,.995].map(f=>{const p=2.55*Math.sqrt(1-f*f);return[5.6*f*c,-.42+.56*f,-.72+(2.55-p)*.33,Math.max(.12,p),.13-.05*f]});n.wing(h,[0,1,0],(f,p,g)=>g<0?11122868:s(f*5.6*c,p*2.4),2),n.target([3.95*c,.075,.27],[1,.1*c,0],[0,0,1],[[.62,2308715],[.24,11023148]],[0,.012,0]),n.target([4*c,-.135,.27],[1,.1*c,0],[0,0,1],[[.6,2308715],[.44,15328986],[.22,11023148]],[0,-.012,0]),n.target([.345*c,.1,2.75],[0,1,0],[-.09*c,0,1],[[.36,14266940],[.31,2308715],[.2,15328986],[.12,11023148]],[.008*c,0,0]),n.body([[.05,.3,.12,.2,-.44,1.55*c],[.9,.3,.1,.22,-.42,1.55*c],[1.4,.26,.05,.05,-.36,1.55*c]],11122868,12,4),n.rod([2.35*c,-.2,-1.35],[2.35*c,-.2,-.4],.05,Gh,.06);for(let f=0;f<6;f++)n.rod([.38*c,.2,-2.1+f*.24],[.5*c,.17,-1.98+f*.24],.045,5917248,.045,6);const u=[0,.4,.7,.9,.99].map(f=>{const p=1.25*Math.sqrt(1-f*f);return[1.6*f*c,.28,4.35+(1.25-p)*.35,Math.max(.08,p),.09]});n.wing(u,[0,1,0],(f,p,g)=>g<0?11122868:s(f*2*c,5+p),2)}return n.wing([[0,.25,4.5,1.5,.08],[0,.8,4.75,1.35,.08],[0,1.3,5.02,.98,.08],[0,1.58,5.3,.5,.08],[0,1.66,5.5,.12,.08]],[1,0,0],(c,h)=>s(1+c*1.5,5+h),3),{props:[[0,0,-2.95,1.64]]}}function gM(n,t){const{trim:a}=t,o=(l,c)=>c>.45?8226963:c<-.3?11844803:10003115;n.body([[-9.2,.03,.03,.03,-.12],[-8.6,.2,.2,.2,-.1],[-7.7,.38,.38,.36,-.06],[-6.6,.5,.5,.48,0],[-5.4,.56,.58,.55,.03],[-3.6,.62,.72,.6,.05],[-1.6,.7,.78,.62,.05],[1.2,.72,.66,.6,.05],[4.2,.6,.42,.5,.02],[5.9,.35,.22,.3,0]],(l,c)=>l<2?9081755:o(l,c),20,2.3),n.body([[-6.7,.05,.03,.05,.46],[-6.1,.33,.36,.2,.5],[-5.2,.4,.58,.2,.52],[-4.2,.4,.56,.2,.56],[-3.2,.3,.32,.2,.66],[-2.4,.1,.1,.1,.74]],2828834,18);for(const l of[-1,1])n.wing([[.55*l,.32,-5.6,7.2,.012],[.95*l,.31,-4.5,6.1,.014],[1.3*l,.3,-2.7,4.3,.022],[1.6*l,.28,-.9,2.6,.04]],[0,1,0],(h,u,f)=>f>0?8226963:11844803,3),n.wing([[1.25*l,.26,-.5,4.1,.05],[5.65*l,.1,1.2,1.9,.04]],[0,1,0],(h,u,f)=>f<0?11844803:u>.82?7371654:h>.97?a:8226963,6),n.body([[-2.1,.4,.42,.5,-.38,.98*l],[-.6,.5,.5,.55,-.34,.98*l],[2.2,.62,.56,.6,-.22,.86*l],[4.8,.6,.56,.56,-.08,.74*l],[6.1,.52,.5,.5,-.02,.64*l]],o,18,3),n.quad([.62*l,.02,-2.115],[1.34*l,.02,-2.115],[1.34*l,-.84,-2.115],[.62*l,-.84,-2.115],1316634),n.body([[6.1,.5,.5,.5,-.02,.64*l],[6.65,.44,.44,.44,0,.62*l],[7.2,.35,.35,.35,.02,.6*l]],h=>h?4867651:3883336,16),n.body([[7.19,.34,.34,.34,.02,.6*l],[6.65,.02,.02,.02,.02,.6*l]],1380623,14),n.wing([[1.15*l,.35,2.55,3,.05],[(1.15+2.75*.36)*l,3,4.85,1.35,.045]],[Math.cos(.35),-Math.sin(.35)*l,0],(h,u)=>h>.82?a:u>.75?7371654:10003115,5),n.wing([[1.05*l,-.02,4.4,2.5,.045],[3.35*l,-.08,6.75,1.12,.04]],[0,1,0],(h,u,f)=>f>0?8226963:11844803,4),n.body([[-.6,.02,.02,.02,.1,5.74*l],[-.35,.065,.065,.065,.1,5.74*l],[2.2,.065,.065,.065,.1,5.74*l],[2.3,.02,.02,.02,.1,5.74*l]],14277855,8),n.wing([[5.7*l,.1,1.8,.5,.05],[5.98*l,.1,2,.3,.05]],[0,1,0],14277855,1);return{burners:[[.6,.02,7.05,.32,5.5],[-.6,.02,7.05,.32,5.5]]}}function vM(n){const r=[[-33.2,.1,.1,.1,-.75],[-32.6,1.05,1,.9,-.7],[-31.2,1.95,1.9,1.7,-.5],[-29,2.7,2.65,2.5,-.25],[-26,3.15,3.1,3.1,-.05],[-22,3.25,3.25,3.35,0],[-10,3.25,3.25,3.4,0],[6,3.25,3.25,3.4,0],[14,3.2,3.25,3.1,.05],[22,2.75,2.95,2.3,.35],[29,1.9,2.2,1.45,.85],[34,1,1.25,.85,1.35],[37.2,.28,.35,.3,1.75]];n.body(r,(a,o)=>o<-.45?12172996:o<-.2&&o>-.35?2060241:16053230,36),n.body([[-32.2,.3,.2,.2,-.1],[-31,1.25,1.25,1,.55],[-29.4,1.85,2,1,1.35],[-27.4,2.2,2.55,1,1.85],[-24,2.35,2.75,1,2],[-12,2.35,2.7,1,2],[-8,2.1,2.1,1,1.75],[-3,1.5,1.3,1,1.7],[2,.6,.5,.5,2.4]],16053230,28);for(const a of[-1,1]){for(let o=0;o<3;o++){const l=[[.05,2.7,-30.15],[.78,2.6,-29.95],[1.42,2.4,-29.3],[1.78,2.35,-28.4]][o],c=[[.05,2.7,-30.15],[.78,2.6,-29.95],[1.42,2.4,-29.3],[1.78,2.35,-28.4]][o+1],h=.62,u=.62;n.quad([l[0]*a,l[1]-.05,l[2]-.14],[c[0]*a-.04*a,c[1]-.05,c[2]-.14],[(c[0]-.1)*a,c[1]+h,c[2]+u-.22],[l[0]*a,l[1]+h,l[2]+u-.22],1845043)}for(let o=-26;o<25;o+=1.02)if(Math.abs(o+11)>.9&&Math.abs(o-9)>.9){const l=o>14?No(3.2,2.62,(o-14)/11):3.25,c=.62+(o>14?(o-14)*.03:0);n.quad([(l+0)*a,c,o],[(l+0)*a,c,o+.4],[(l-.05)*a,c+.52,o+.4],[(l-.05)*a,c+.52,o],1845043)}for(let o=-26.5;o<-9.5;o+=1.02)n.quad([2.37*a,2.35,o],[2.37*a,2.35,o+.4],[2.3*a,2.85,o+.4],[2.3*a,2.85,o],1845043);n.wing([[2.2*a,-2.3,-12.6,16.6,.13],[11.8*a,-1.35,-4.4,10.4,.1],[31.6*a,.95,13.2,4,.08]],[0,1,0],(o,l,c)=>c<0?10923187:l>.8?10133929:12172996,6),n.wing([[31.6*a,.95,13.4,3.6,.06],[32.2*a,2.75,16.2,1.3,.06]],[1,-.3*a,0],2060241,2);for(const[o,l,c]of[[11.7,-3.55,-9.7],[21.2,-2.45,-.9]])n.body([[c,1.2,1.2,1.2,l,o*a],[c+.35,1.36,1.36,1.36,l,o*a],[c+2.6,1.38,1.38,1.38,l,o*a],[c+4.4,1.05,1.05,1.05,l,o*a]],h=>h?16053230:Gh,22),n.body([[c+.12,1.16,1.16,1.16,l,o*a],[c+.7,.35,.35,.35,l,o*a],[c+.25,.02,.02,.02,l,o*a]],2369581,22),n.body([[c+4.3,.78,.78,.78,l,o*a],[c+5.9,.42,.42,.42,l,o*a],[c+6.8,.06,.06,.06,l,o*a]],7169887,16),n.wing([[o*a,l+1.2,c+1.2,6.4,.06],[o*a,l+2.35,c+4.2,6.2,.06]],[1,0,0],12172996,1);n.wing([[.6*a,1.3,25.4,9.2,.09],[11.1*a,2.6,33.6,2.7,.08]],[0,1,0],12172996,5)}return n.wing([[0,2.9,20.6,13.6,.07],[0,4.6,24.2,10.6,.08],[0,14.6,32.3,4.7,.08]],[1,0,0],a=>a<.28?16053230:l0[6-Math.min(6,Math.floor((a-.28)/.72*7))],14),{}}function xM(n){n.body([[-1.75,.3,.3,.3,0],[-1.68,.44,.44,.44,0],[-1.05,.46,.46,.46,0],[-1,.42,.44,.46,0],[0,.38,.42,.45,0],[1.2,.3,.3,.36,.02],[2.6,.17,.17,.2,.08],[3.75,.03,.08,.08,.12]],s=>s<2?9212054:11736603,18,2.8),n.body([[-.1,.02,.02,.02,.42],[.1,.2,.06,.02,.42],[.6,.2,.06,.02,.4],[.8,.02,.02,.02,.38]],Hh,12),n.body([[.35,.02,.02,.02,.55],[.45,.12,.14,.1,.58],[.6,.02,.02,.02,.56]],7031343,10);for(const s of[-1,1]){for(const[r,a,o]of[[-.55,2.85,-.75],[.32,3.1,-1.05],[1.28,3.6,-1.35]])n.wing([[0,r,o,1,.13],[a*.94*s,r,o,1,.13],[a*s,r,o+.25,.6,.1]],[0,1,0],(l,c,h)=>h<0?10466493:c>.8?9245719:11736603,3);n.rod([2.35*s,-.55,-.3],[2.35*s,1.28,-.95],.045,14272928);for(const r of[-.9,-.4])n.rod([.38*s,.35,r],[.62*s,1.26,r-.25],.03,9212054);n.rod([.3*s,-.42,-.6],[.78*s,-1.25,-.85],.035,9212054),n.rod([.3*s,-.42,-1],[.78*s,-1.25,-.85],.035,9212054),n.wheel(.84*s,-1.25,-.85,.36,.12),n.rod([.13*s,.5,-1],[.13*s,.5,.05],.045,2237994),n.wing([[.04*s,.16,2.35,1.35,.06],[1.05*s,.16,2.85,.85,.06],[1.4*s,.16,3.2,.4,.05]],[0,1,0],(r,a,o)=>o<0?10466493:11736603,3)}return n.wing([[-.8,-1.25,-1.15,.6,.12],[.8,-1.25,-1.15,.6,.12]],[0,1,0],11736603,2),n.wing([[0,.05,3.3,.55,.06],[0,.5,3.12,.85,.06],[0,.92,3.25,.55,.06],[0,1.04,3.42,.2,.05]],[1,0,0],15789280,3),n.rod([0,-.05,3.3],[0,-.42,3.7],.03,9212054),{props:[[0,0,-1.85,1.3]]}}function _M(n){const s=(o,l)=>l>.2?6845306:9410975;n.body([[-7.75,.12,.1,.16,-.12],[-7.45,.36,.34,.42,-.1],[-6.9,.54,.52,.6,-.06],[-6.2,.62,.62,.7,-.02],[-5.2,.66,.72,.76,0],[-3.2,.68,.8,.8,0],[.5,.66,.76,.76,.02],[3.4,.5,.56,.56,.12],[6,.3,.34,.34,.24],[8,.08,.12,.12,.32]],(o,l)=>o>0&&o<3&&l<-.2&&l>-.62?8264218:s(o,l),26,2.4);const r=-.1,a=-.5;for(let o=0;o<7;o++){const l=o/7*6.283;n.rod([r+Math.cos(l)*.13,a+Math.sin(l)*.13,-8.3],[r+Math.cos(l)*.13,a+Math.sin(l)*.13,-7.1],.035,2764595,.035,6)}n.rod([r,a,-8.05],[r,a,-7.9],.2,2764595,.2,14),n.rod([r,a,-7.5],[r,a,-7],.27,2764595,.3,14);for(const o of[-1,1])for(let l=0;l<6;l++){const c=-7.35+l*.2,h=(.4+Math.min(.24,(c+7.4)*.22))*o,u=(.42+Math.min(.24,(c+7.3)*.22))*o;n.tri([h,-.17,c],[u,-.17,c+.17],[(h+u)/2,-.3,c+.085],15921126),n.tri([h*.97,-.52,c],[u*.97,-.52,c+.17],[(h+u)/2*1.01,-.4,c+.085],15921126)}n.body([[-6.35,.03,.03,.03,.55],[-5.7,.36,.42,.2,.56],[-4.9,.42,.66,.2,.58],[-4.1,.38,.58,.2,.62],[-3.1,.1,.14,.1,.78]],1779248,18);for(const o of[-1,1]){n.wing([[.55*o,-.42,-1.6,3.05,.16],[3.1*o,-.42,-1.6,3.05,.16],[8.3*o,.22,-1.25,2,.13]],[0,1,0],(l,c,h)=>h<0?9410975:c>.78?5989740:6845306,5),n.wing([[8.3*o,.22,-1.25,2,.13],[8.8*o,-.12,-.9,1.4,.1]],[0,1,0],6845306,2);for(const l of[1.5,3.6,4.7,5.9])n.rod([l*o,-.75,-1.5],[l*o,-.75,.7],.08,9410975),l<5&&l>3&&n.body([[-2.2,.02,.02,.02,-1,l*o],[-1.7,.17,.17,.17,-1,l*o],[.4,.17,.17,.17,-1,l*o],[.9,.06,.06,.06,-1,l*o]],5134917,10);n.body([[-2.6,.05,.05,.05,-.85,2.65*o],[-2,.32,.3,.38,-.8,2.65*o],[.4,.32,.3,.38,-.76,2.65*o],[1.6,.05,.05,.05,-.55,2.65*o]],9410975,12),n.wheel(2.65*o,-1.05,-1.3,.36,.22),n.body([[1.35,.72,.72,.72,1.35,1.62*o],[1.7,.82,.82,.82,1.35,1.62*o],[3.4,.82,.82,.82,1.38,1.62*o],[4.5,.68,.68,.68,1.44,1.62*o]],s,22),n.body([[1.45,.7,.7,.7,1.35,1.62*o],[2,.24,.24,.24,1.35,1.62*o],[1.6,.02,.02,.02,1.35,1.62*o]],1382427,20),n.body([[4.4,.52,.52,.52,1.44,1.62*o],[5.2,.4,.4,.4,1.47,1.62*o],[5,.05,.05,.05,1.47,1.62*o]],3815994,16),n.wing([[.4*o,.6,2,2.4,.12],[1.2*o,1,2,2.2,.12]],[0,1,0],6845306,2),n.wing([[0,.26,5.75,2.05,.1],[2.9*o,.26,5.9,1.9,.1]],[0,1,0],(l,c,h)=>h<0?9410975:6845306,3),n.wing([[2.95*o,-.55,5.9,1.9,.09],[2.95*o,.4,5.65,2.2,.09],[2.95*o,2,6.25,1.45,.08]],[1,0,0],l=>l>.85?14201402:6845306,3)}return{}}function MM(n){n.body([[-19,.03,.03,.03,0],[-17.8,.2,.22,.12,.02],[-15.5,.48,.52,.32,.05],[-13,.68,.78,.5,.05],[-10,.78,.86,.64,.03],[-4,.82,.8,.7,0],[5,.82,.74,.7,0],[10,.6,.52,.5,0],[13.7,.05,.05,.05,0]],(s,r)=>r>0?1908774:1382172,22);for(const s of[-1,1]){n.wing([[.05*s,-.02,-18.8,25,.004],[.55*s,-.02,-17.2,23.2,.008],[1.15*s,-.02,-14.2,20.2,.012],[1.6*s,-.02,-9.5,15.5,.014],[1.85*s,-.02,-3.5,10,.02]],[0,1,0],(a,o,l)=>l>0?1908774:1382172,3),n.wing([[1.3*s,0,-2.6,13.6,.035],[6.6*s,-.04,6.4,4.8,.035],[8.2*s,-.1,9.3,1.9,.03],[8.5*s,-.12,10.1,1,.03]],[0,1,0],(a,o,l)=>l>0&&o>.72&&o<.76&&a<.5?10692138:l>0?1908774:1382172,4);const r=4.65*s;n.body([[-2.3,.78,.78,.78,0,r],[-1.2,.9,.9,.9,0,r],[2,.98,.98,.98,0,r],[8.5,.98,.98,.98,0,r],[11.2,.88,.88,.88,0,r],[12.3,.74,.74,.74,0,r]],(a,o)=>o>0?1908774:1382172,24),n.rod([r,0,-4.35],[r,0,-1.9],.02,2303532,.56,20),n.body([[-2.25,.77,.77,.77,0,r],[-1.4,.55,.55,.55,0,r]],723982,20),n.body([[12.2,.72,.72,.72,0,r],[11.4,.02,.02,.02,0,r]],4012084,18),n.wing([[r,.8,6,4.6,.06],[r-.72*s,3.4,8.3,2.2,.05]],[.96,.26*s,0],(a,o)=>a>.55&&a<.6&&o<.9?10692138:1908774,5),n.quad([.12*s,.86,-13.6],[.44*s,.7,-13.2],[.42*s,.9,-12.4],[.1*s,1,-12.6],3360858),n.quad([.56*s,.66,-13],[.66*s,.42,-12.9],[.68*s,.6,-11.9],[.56*s,.82,-11.9],3360858)}return n.body([[-14.2,.02,.02,.02,.5],[-13.2,.34,.3,.1,.55],[-12,.4,.4,.1,.55],[-9,.3,.32,.1,.6],[-4,.06,.06,.06,.74]],1908774,16),{burners:[[4.65,0,12.2,.66,11],[-4.65,0,12.2,.66,11]]}}function yM(n){n.body([[-33,.04,.04,.04,-.75],[-31.6,.3,.26,.26,-.68],[-29,.7,.66,.62,-.5],[-26.5,1.02,1.05,.95,-.28],[-23.5,1.28,1.34,1.3,-.1],[-20,1.42,1.5,1.5,0],[10,1.42,1.5,1.5,0],[17,1.25,1.3,1.2,.1],[23,.75,.8,.7,.35],[28.6,.06,.08,.08,.6]],15987695,30);for(const s of[-1,1]){n.quad([.04*s,.62,-26.9],[.62*s,.42,-26.7],[.66*s,.86,-25.3],[.04*s,1.08,-25.4],1845043),n.quad([.66*s,.4,-26.6],[.98*s,.05,-26.1],[1.02*s,.4,-25],[.7*s,.82,-25.2],1845043);for(let a=-19.5;a<14;a+=.95)n.quad([1.425*s,.36,a],[1.425*s,.36,a+.24],[1.4*s,.62,a+.24],[1.4*s,.62,a],1845043);n.wing([[1.1*s,-1,-15.2,29.5,.022],[2.2*s,-1,-10.6,25.2,.024],[3.6*s,-.98,-6.6,21.4,.026],[6.2*s,-.94,-1.2,16,.028],[9.4*s,-.9,5.3,9.4,.03],[11.6*s,-.86,9.8,4.7,.03],[12.6*s,-.84,12.6,1.8,.03],[12.8*s,-.84,13.7,.7,.03]],[0,1,0],(a,o,l)=>l<0?13094097:o>.88?14343388:15987695,3);const r=5.4*s;n.body([[4.6,1.35,.5,.75,-1.65,r],[5.2,1.42,.6,.85,-1.65,r],[14,1.42,.65,.8,-1.6,r],[16.4,1.3,.55,.6,-1.5,r]],13094097,20,7),n.quad([r-1.25,-1.2,4.58],[r+1.25,-1.2,4.58],[r+1.25,-2.3,4.58],[r-1.25,-2.3,4.58],1316634);for(const a of[-.65,.65])n.body([[16.2,.55,.55,.55,-1.5,r+a],[17.3,.46,.46,.46,-1.45,r+a],[16.4,.02,.02,.02,-1.45,r+a]],5722443,14)}return n.wing([[0,1.1,11.5,13.2,.03],[0,3.6,16.6,8.6,.035],[0,7.2,20.9,4.6,.035],[0,8.6,23.2,2.4,.035]],[1,0,0],(s,r)=>r>.72||s<.2?15987695:l0[6-Math.min(6,Math.floor((s-.2)/.8*7))],7),{burners:[[4.75,-1.45,17.1,.4,4.5],[6.05,-1.45,17.1,.4,4.5],[-4.75,-1.45,17.1,.4,4.5],[-6.05,-1.45,17.1,.4,4.5]]}}function bM(n){for(const o of[-1,1]){for(let l=0;l<60;l++){const c=l/60,h=(l+1)/60,u=No(-5.2,4.8,c),f=No(-5.2,4.8,h),p=l%5===4?9418461:16513002,g=(v,m,d)=>[(.05+.18*v+(3.95-.18)*v*m)*o,.05*v+.75*v*m,d];for(const[v,m,d]of[[0,.1,p],[.1,.12,14250618],[.12,1,p]])n.quad(g(c,v,u),g(h,v,f),g(h,m,f),g(c,m,u),d);n.quad([(.05+.18*c)*o,.05*c,u],[(.05+.18*h)*o,.05*h,f],[.02*o,-1.25*h,f],[.02*o,-1.25*c,u],l%5===4?9418461:15657174)}n.tri([.12*o,.03,-5.2+1.4],[.3*o,.12,2.6],[2.3*o,.62,2.9],15657174)}return{}}const wM={stunt:c0,cessna:pM,spitfire:n=>mM(n),hornet:gM,jumbo:n=>vM(n),triplane:n=>xM(n),warthog:n=>_M(n),blackbird:n=>MM(n),concorde:n=>yM(n),paper:n=>bM(n)},Af=new Map;function Rf(n,t){const e=`${n} ${t}`;let i=Af.get(e);if(!i){const s=new dM,r=(wM[n]??c0)(s,Tf[t]??Tf[0]);Af.set(e,i={props:[],burners:[],...r,g:s.mesh()})}return i}class _a extends bn{constructor(t,e=0,i=0){super(),this.paint=e,this.mesh=new ae(Rf("stunt",e).g,new pn({glslVersion:Ke,vertexShader:uM,fragmentShader:fM,side:Qe,transparent:i>0,depthWrite:i===0,uniforms:{...mn,uGhost:{value:i}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i?6:2,this.blur=new Ro({color:5857900,transparent:!0,opacity:i?.06:.16,depthWrite:!1,side:Qe}),this.add(this.mesh,this.spin,this.fire),this.become(t)}craft="";mesh;spin=new bn;fire=new bn;burn=0;static disc=new Ph(1,40);static flame=new Dh(1,1,16,1,!0).rotateX(Math.PI/2).translate(0,0,.5);blur;hot=[16742954,16763024,10470655].map((t,e)=>new Ro({color:t,transparent:!0,opacity:[.3,.5,.75][e],blending:oc,depthWrite:!1,side:Qe}));become(t){if(t=Ms(t).id,t===this.craft)return;this.craft=t;const e=Rf(t,this.paint);this.mesh.geometry=e.g,this.spin.clear(),this.fire.clear();for(const[i,s,r,a]of e.props){const o=new ae(_a.disc,this.blur);o.position.set(i,s,r),o.scale.setScalar(a),o.renderOrder=7,o.frustumCulled=!1,this.spin.add(o)}for(const[i,s,r,a,o]of e.burners)[1,.72,.45].forEach((l,c)=>{const h=new ae(_a.flame,this.hot[c]);h.position.set(i,s,r),h.scale.set(a*l,a*l,o*l),h.userData.l=o*l,h.renderOrder=7,h.frustumCulled=!1,this.fire.add(h)})}engine(t,e,i){this.burn+=(t-this.burn)*(1-Math.exp(-e*5)),this.fire.visible=this.burn>.02,this.fire.visible&&this.fire.children.forEach((s,r)=>{s.scale.z=s.userData.l*this.burn*(1+.08*Math.sin(i*61+r*2))})}}const vr=n=>({mx:nn(n.lon),my:sn(n.lat),alt:n.alt,k:Xs(n.lat)});class SM{mx=0;my=0;alt=0;k=1;at={lon:0,lat:0,alt:0};set(t){this.at=t,this.mx=nn(t.lon),this.my=sn(t.lat),this.alt=t.alt,this.k=Xs(t.lat)}see(t){return[Yi(nn(t.lon)-this.mx)*this.k,t.alt-this.alt,(sn(t.lat)-this.my)*this.k]}place(t,e){const i=this.k/e.k;t.position.set(Yi(e.mx-this.mx)*this.k,e.alt-this.alt,(e.my-this.my)*this.k),t.scale.set(i,1,i)}}const un=[{name:"Rainbow",bands:[16726832,16749824,16766474,3458905,689407,6184166,12540658]},{name:"Sunset",bands:[16769162,16757847,16742989,15877994,10893964,5910415,2827366]},{name:"Sea",bands:[15400949,11071712,6084310,2861529,2061513,1787550,1452646]},{name:"Smoke",bands:[16777215,16053494,15329774,16777215,15329774,16053494,16777215]},{name:"Candy",bands:[16736162,16777215,16736162,16777215,16736162,16777215,16736162]},{name:"Wasp",bands:[16766474,1710618,16766474,1710618,16766474,1710618,16766474]},{name:"Forest",bands:[15333288,11918683,7126858,3119440,1733458,1200191,799532]},{name:"Red",bands:[12785180,14492198,15740976,16071736,15740976,14492198,12785180]},{name:"Orange",bands:[14244864,15757320,16745490,16748576,16745490,15757320,14244864]},{name:"Yellow",bands:[14723072,15908362,16765466,16768060,16765466,15908362,14723072]},{name:"Green",bands:[1542716,2139722,2932826,3985e3,2932826,2139722,1542716]},{name:"Blue",bands:[677304,944854,1736944,3182842,1736944,944854,677304]},{name:"Violet",bands:[5909160,7354566,9063648,10117356,9063648,7354566,5909160]},{name:"Pink",bands:[13904512,15484054,16409260,16742584,16409260,15484054,13904512]},{name:"White",bands:[14212324,15527924,16777215,16777215,16777215,15527924,14212324]},{name:"Ember",bands:[3803652,11017734,16734730,16760896,16734730,11017734,3803652],does:1},{name:"Neon",bands:[16716947,3149884,3149884,58879,3149884,3149884,16716947],does:2},{name:"Aurora",bands:[736604,1212522,3135114,10354608,4638920,5921488,8007582],does:3},{name:"Finish flag",bands:[16777215,16777215,16777215,16777215,16777215,16777215,16777215],does:4},{name:"Gold dust",bands:[9067018,13142552,15250480,16767072,15250480,13142552,9067018],does:5},{name:"Shock wave",bands:[10474751,13166847,15792895,16777215,15792895,13166847,10474751],does:6}],eh=3.2,Cf=48,Pf=96,Vh=n=>Math.max(eh,n*.5),EM=oe+Ai+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uPixel, uNow, uFade, uHalf; uniform vec2 uNear;
in vec3 position; in vec3 wing; in vec2 at; out vec3 vP; out float vX; out float vA; out float vT;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float d = length(p);
  // never thinner than a few pixels, however far: the sky is meant to be read from a distance
  float half_ = max(uHalf, d * uPixel * 1.6);
  p += wing * at.x * half_; p = bend(p); vP = p; vX = at.x * 0.5 + 0.5; vT = at.y;
  vA = smoothstep(uNear.x, uNear.y, d) * (1.0 - smoothstep(60000.0, 110000.0, d)) * uFade;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,TM=oe+Wn+`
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
}`,Lf=n=>(un[n]??un[0]).bands.map(t=>{const e=new he(t);return new V(e.r,e.g,e.b)});class Pa{constructor(t=0,e=eh){this.dye=t,this.mat=new pn({glslVersion:Ke,vertexShader:EM,fragmentShader:TM,transparent:!0,depthWrite:!1,side:Qe,uniforms:{...mn,uPixel:{value:.001},uNow:{value:0},uFade:{value:1},uHalf:{value:e},uNear:{value:new $t(4,26)},uDone:{value:-1},uGlow:{value:0},uDoes:{value:0},uBands:{value:[]}}}),this.mat.uniforms.uDoes.value=un[t]?.does??0,this.mat.uniforms.uBands.value=Lf(t),this.mats.set(t,this.mat)}group=new bn;mat;lengths=[];mats=new Map;static of(t,e,i=eh){const s=new Pa(e,i),r=[],a=3;for(let l=0;l<t.n-1;l++)for(let c=0;c<a;c++)r.push(c?yn(t,(l+c/a)/t.hz):Gn(t,l));r.push(Gn(t,t.n-1));const o=t.ink??[{from:0,dye:e}];return o.forEach((l,c)=>{const h=Math.min(r.length-1,(o[c+1]?.from??1/0)*a);if(l.dye!==hs)for(let u=l.from*a;u<h;u+=Cf)s.length(r.slice(u,Math.min(u+Cf,h)+1),u/a/t.hz,1/a/t.hz,l.dye)}),s}set half(t){this.mat.uniforms.uHalf.value=t}ink(t){let e=this.mats.get(t);return e||(e=this.mat.clone(),e.uniforms={...this.mat.uniforms,uDoes:{value:un[t]?.does??0},uBands:{value:Lf(t)}},this.mats.set(t,e)),e}paint(t){if(t===this.dye)return;this.dye=t;const e=this.open;e&&(e.l.mesh.geometry.setDrawRange(0,(e.n-1)*6),this.open=null),this.joined=t!==hs&&!!this.last&&!!e}joined=!1;length(t,e,i,s){const r=vr(t[0].at),a=[],o=[],l=[],c=[],h=new Fe;t.forEach((f,p)=>{const g=((f.at.lon-t[0].at.lon+540)%360-180)/360*r.k,v=(vr(f.at).my-r.my)*r.k,m=f.at.alt-r.alt,d=Vn(f.q);for(const y of[-1,1])a.push(g,m,v),o.push(...d),l.push(y,e+p*i);if(p){const y=p*2;c.push(y-2,y-1,y,y,y-1,y+1)}}),h.setAttribute("position",new Se(a,3)),h.setAttribute("wing",new Se(o,3)),h.setAttribute("at",new Se(l,2)),h.setIndex(c),h.computeBoundingSphere(),h.boundingSphere.radius+=200;const u={mesh:new ae(h,this.ink(s)),anchor:r};return u.mesh.renderOrder=5,u.mesh.frustumCulled=!0,this.group.add(u.mesh),this.lengths.push(u),u}push(t,e){if(this.dye===hs){this.t+=1/e,this.last=null;return}this.joined&&this.last&&(this.joined=!1,this.lay(this.last,this.t)),this.lay(t,this.t+1/e)}follow(t,e){if(this.dye===hs){this.t+=e,this.since=0,this.last=null;return}this.since+=e,this.joined&&this.last&&(this.joined=!1,this.lay(this.last,this.t)),!this.open||this.since>=.1?this.lay(t,this.t+(this.open?this.since:0)):this.end(t,this.t+this.since)}open=null;t=0;since=0;last=null;lay(t,e){if(this.open&&this.open.n>=Pf){const{l:i,n:s}=this.open;i.mesh.geometry.setDrawRange(0,(s-1)*6),this.open=null,this.last&&this.lay(this.last,this.t)}if(!this.open){const i=new Fe,s=(Pf+1)*2,r=[],a=c=>new ne(new Float32Array(s*c),c).setUsage(Eo);for(let c=2;c<s;c+=2)r.push(c-2,c-1,c,c,c-1,c+1);i.setAttribute("position",a(3)),i.setAttribute("wing",a(3)),i.setAttribute("at",a(2)),i.setIndex(r);const o=new ae(i,this.ink(this.dye));o.renderOrder=5,o.frustumCulled=!1,this.group.add(o);const l={mesh:o,anchor:vr(t.at)};this.lengths.push(l),this.open={l,first:{...t.at},n:0}}this.open.n++,this.put(this.open.n-1,t,e),this.end(t,e),this.t=e,this.since=0,this.last={at:{...t.at},q:[...t.q]}}end(t,e){const i=this.open;this.put(i.n,t,e),i.l.mesh.geometry.setDrawRange(0,i.n*6)}put(t,e,i){const{l:s,first:r}=this.open,a=s.anchor,o=s.mesh.geometry,l=Vn(e.q),c=Le(e.q),h=this.behind?ie(e.at,-c[0]*this.behind,-c[1]*this.behind,-c[2]*this.behind):e.at,u=((h.lon-r.lon+540)%360-180)/360*a.k,f=h.alt-a.alt,p=(vr(h).my-a.my)*a.k,g=o.getAttribute("position"),v=o.getAttribute("wing"),m=o.getAttribute("at");for(const d of[0,1])g.setXYZ(t*2+d,u,f,p),v.setXYZ(t*2+d,...l),m.setXY(t*2+d,d*2-1,i);for(const d of[g,v,m])d.addUpdateRange(t*2*d.itemSize,2*d.itemSize),d.needsUpdate=!0}clearOf(t){this.mat.uniforms.uNear.value.set(t*.3,t*.95)}behind=0;get tip(){if(!this.open)return null;const{l:t,n:e}=this.open,i=t.mesh.geometry.getAttribute("position"),s=e*2;return ie({lon:(t.anchor.mx??0)*360-180,lat:Jn(t.anchor.my),alt:t.anchor.alt},i.getX(s),i.getY(s),i.getZ(s))}clear(){for(const t of this.lengths)this.group.remove(t.mesh),t.mesh.geometry.dispose();this.lengths.length=0,this.open=null,this.last=null,this.joined=!1,this.t=this.since=0}update(t,e){this.mat.uniforms.uPixel.value=e;for(const i of this.lengths)t.place(i.mesh,i.anchor)}dispose(){this.clear();for(const t of this.mats.values())t.dispose();this.mats.clear()}}const xr=8,Ko=4,nh=62,AM=38,RM=230,CM=16,PM=15,Gl=60,Df=n=>{n.rng=n.rng+1831565813|0;let t=Math.imul(n.rng^n.rng>>>15,1|n.rng);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function LM(n,t,e,i=1,s=0){const r=[];for(let a=0;a<Ko;a++)for(let o=0;o<xr;o++)r.push({row:a,col:o,alive:!0});return{over:n,floor:t,wave:i,saucers:r,x:0,way:1,down:0,bombs:[],next:60,rng:e|0,score:s,state:"on",tick:0}}const Ma=(n,t)=>ie(n.over,(t.col-(xr-1)/2)*nh+n.x,(Ko-1-t.row)*AM-n.down,0),Fo=n=>n.saucers.reduce((t,e)=>t+(e.alive?1:0),0);function DM(n){if(n.state!=="on")return;n.tick++;const t=Fo(n);if(!t){n.state="cleared";return}const e=(16+8*n.wave)*(1+2.6*(1-t/(xr*Ko))**2);n.x+=n.way*e/Gl;let i=0,s=1/0;for(const r of n.saucers)r.alive&&(i=Math.max(i,n.way*((r.col-(xr-1)/2)*nh+n.x)),s=Math.min(s,Ma(n,r).alt));if(i>RM+(xr-1)/2*nh&&(n.way=n.way>0?-1:1,n.down+=CM),s<n.floor){n.state="landed";return}if(--n.next<=0){const r=Math.floor(Df(n)*xr),a=n.saucers.filter(o=>o.alive&&o.col===r).sort((o,l)=>l.row-o.row)[0];if(a){const o=Ma(n,a);n.bombs.push({at:{...o,alt:o.alt-6},v:30,age:0})}n.next=Math.round((40+Df(n)*60)/(1+.25*n.wave))}for(const r of n.bombs)r.v=Math.min(110,r.v+9.81/Gl),r.at={...r.at,alt:r.at.alt-r.v/Gl},r.age++}function h0(n,t,e=PM){for(const i of n.saucers){if(!i.alive)continue;const s=Pe(Ma(n,i),t);if(Math.hypot(s[0],s[1]*1.6,s[2])<e)return i.alive=!1,n.score+=10*(Ko-i.row)*n.wave,i}return null}const IM=oe+"uniform mat4 viewMatrix, projectionMatrix; in vec3 position, normal, color; in vec4 at; out vec3 vN, vP, vC, vQ; void main() { vQ = position; vN = normal; vC = color; vP = position * at.w + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",UM=oe+Wn+`in vec3 vN, vP, vC, vQ; out vec4 o; void main() { vec3 n = normalize(vN), v = normalize(vP), b = reflect(v, n); b.y = abs(b.y) + 0.05;
  vec3 c = vC * light(n) * 0.7 + skyAt(normalize(b)) * 0.3; float a = atan(vQ.z, vQ.x) * 1.9099, r = length(vQ.xz);
  float lamp = smoothstep(0.16, 0.08, length(vec2(fract(a) - 0.5, (r - 11.0) * 0.35))) * step(vQ.y, 0.2); c += lamp * mix(vec3(0.1, 1.6, 0.5), vec3(1.8, 1.2, 0.1), step(0.5, fract(floor(a) * 0.5 + uTime * 1.5)));
  o = film(air(c, vP)); }`;function If(n,t){const e=new Ih(n.map(([r,a])=>new $t(r,a)),t),i=e.getAttribute("position").count,s=new Float32Array(i*3);for(let r=0;r<i;r++){const a=n[r%n.length][2];s[r*3]=(a>>16&255)/255,s[r*3+1]=(a>>8&255)/255,s[r*3+2]=(a&255)/255}return e.setAttribute("color",new ne(s,3)),e.deleteAttribute("uv"),e}class NM{group=new bn;hulls=this.many(If([[.01,-3.2,5922920],[6,-2.8,5922920],[12.5,-.7,9080984],[14,0,12896460],[12.5,.8,11580858],[6.5,2.5,11580858],[6,2.7,10217471],[4.6,5.2,8048880],[.01,6.4,8048880]],28),32);bombs=this.many(If([[.01,-2.4,16734768],[1.3,-1,16734768],[1.3,1,3159098],[.6,2,3159098],[1.6,3,3159098],[.01,3,3159098]],10),64);constructor(){this.group.visible=!1,this.group.add(this.hulls,this.bombs)}many(t,e){const i=new Cr;i.index=t.index;for(const r of["position","normal","color"])i.setAttribute(r,t.getAttribute(r));i.setAttribute("at",new vs(new Float32Array(e*4),4)),i.instanceCount=0;const s=new ae(i,new pn({glslVersion:Ke,vertexShader:IM,fragmentShader:UM,uniforms:{...mn}}));return s.frustumCulled=!1,s}warm(){return[this.hulls,this.bombs].map(t=>{const e=t.geometry.clone();return e.instanceCount=1,new ae(e,t.material)})}update(t,e,i){if(this.group.visible=!!t&&(Fo(t)>0||t.bombs.length>0),!t)return;const s=(r,a)=>{const o=r.geometry.getAttribute("at"),l=Math.min(a.length,o.count);for(let c=0;c<l;c++){const h=e.see(a[c].at);o.setXYZW(c,h[0],h[1],h[2],a[c].s)}o.needsUpdate=!0,r.geometry.instanceCount=l};s(this.hulls,t.saucers.filter(r=>r.alive).map(r=>{const a=Ma(t,r);return a.alt+=Math.sin(i*2+r.col*.9+r.row)*1.6,{at:a,s:1}})),s(this.bombs,t.bombs.map(r=>({at:r.at,s:1.3})))}}const Vl=640,FM=oe+Ai+`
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
}`,kM=oe+`in vec2 vC; in float vLong, vHot, vFar; out vec4 o;
void main() { float along = clamp(vC.y, 0.0, vLong), d = length(vec2(vC.x, vC.y - along)), core = smoothstep(0.5, 0.15, d), glow = max(0.0, 1.0 - d); glow *= glow; float tail = 1.0 - 0.75 * along / max(vLong, 1.0);
  vec3 c = mix(mix(vec3(1.0, 0.82, 0.5), vec3(1.0, 0.36, 0.08), vHot), vec3(1.0, 0.95, 0.8), core * mix(0.5, 0.9, vHot)); o = vec4(c, min(1.0, core + glow * 0.9) * tail * mix(0.6, 1.0, vHot) * smoothstep(3.0, 14.0, vFar) * exp(-vFar / 9000.0)); }`;class OM{mesh;at=new vs(new Float32Array(Vl*4),4);back=new vs(new Float32Array(Vl*3),3);g=new Cr;m;constructor(){this.g.setAttribute("position",new Se([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),this.g.setIndex([0,1,2,0,2,3]);for(const t of[this.at,this.back])t.setUsage(Eo);this.g.setAttribute("at",this.at),this.g.setAttribute("back",this.back),this.g.instanceCount=0,this.m=new pn({glslVersion:Ke,vertexShader:FM,fragmentShader:kM,transparent:!0,depthWrite:!1,side:Qe,uniforms:{...mn,uPixel:{value:.002},uWide:{value:1}}}),this.mesh=new ae(this.g,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}update(t,e,i,s,r){let a=Math.min(Vl-1,t.length);const o=t.length-a,l=this.at.array,c=this.back.array;this.m.uniforms.uPixel.value=2/innerHeight,this.m.uniforms.uWide.value=innerWidth/innerHeight;for(let h=0;h<a;h++){const{r:u,hot:f}=t[o+h],p=e.see(u.at),g=Math.min(.016,u.age);l[h*4]=p[0]+u.v[0]*i,l[h*4+1]=p[1]+u.v[1]*i,l[h*4+2]=p[2]+u.v[2]*i,l[h*4+3]=f?1:0;for(let v=0;v<3;v++)c[h*3+v]=-(u.v[v]-s[v])*g-.01}if(r){const h=e.see(r.at),u=.8+Math.random()*2.4;l.set([h[0]+r.f[0]*u,h[1]+r.f[1]*u,h[2]+r.f[2]*u,2],a*4),c.set([-r.f[0]*u,-r.f[1]*u,-r.f[2]*u],a*3),a++}if(this.g.instanceCount=a,this.mesh.visible=a>0,!!a)for(const h of[this.at,this.back])h.clearUpdateRanges(),h.addUpdateRange(0,a*h.itemSize),h.needsUpdate=!0}}const u0={rings:[],ring:20,ceiling:null,deck:null,over:"sea",line:null},f0=n=>!n.rings.length&&n.ceiling===null&&n.deck===null&&n.line===null,ko={race:5,trace:4},zM=2,d0=64;function BM(n,t){const e=n.length,i=[];let s=0;for(let r=1;r<=Math.min(t,d0);r++){const a=n[e-1]*r/t;for(;s<e-1&&n[s]<a;)s++;i.at(-1)!==s&&i.push(s)}return i}function HM(n){return!n||f0(n)?0:[Math.round(n.ring),n.rings.map((t,e)=>t-(n.rings[e-1]??0)),n.ceiling===null?null:Math.round(n.ceiling),n.deck===null?null:Math.round(n.deck),n.over==="ground"?1:0,n.line===null?null:Math.round(n.line)]}function GM(n,t){if(n===0||n===null||n===void 0)return null;const e=()=>{throw new Error("post: limits that are not")};if(!Array.isArray(n)||!t||!Array.isArray(n[1])||n[1].length>d0)return e();const i=(l,c,h)=>typeof l=="number"&&l>=c&&l<=h?l:e(),s=(l,c,h)=>l===null?null:i(l,c,h);let r=0;const a=n[1].map(l=>(r+=i(l,1,t.n),Number.isInteger(r)&&r<t.n?r:e())),o={ring:i(n[0],4,400),rings:a,ceiling:s(n[2],-500,4e4),deck:s(n[3],-500,4e4),over:n[4]===1?"ground":"sea",line:s(n[5],4,1e3)};return o.ceiling!==null&&o.deck!==null&&o.ceiling-o.deck<5?e():f0(o)?null:o}const Uf={race:60,trace:45},VM=250,WM=220,Nf=5;class ih{constructor(t,e,i=null){this.flight=t,this.kind=e,this.limits=i??u0,this.tolerance=this.limits.line??(this.limits.rings.length?VM:Uf[e]);const s=t.n,r=Gn(t,0).at;this.mx=nn(r.lon),this.my=sn(r.lat),this.k=Xs(r.lat),this.x=new Float64Array(s),this.y=new Float64Array(s),this.z=new Float64Array(s),this.along=new Float64Array(s);for(let a=0;a<s;a++)[this.x[a],this.y[a],this.z[a]]=this.here(Gn(t,a).at),a&&(this.along[a]=this.along[a-1]+Math.hypot(this.x[a]-this.x[a-1],this.y[a]-this.y[a-1],this.z[a]-this.z[a-1]));this.length=this.along[s-1],this.par=ca(t);for(const a of this.limits.rings){const o=Math.max(0,a-5),l=Math.min(s-1,a+5),c=[this.x[l]-this.x[o],this.y[l]-this.y[o],this.z[l]-this.z[o]],h=Math.hypot(...c)||1;this.rings.push({i:a,along:this.along[a],at:[this.x[a],this.y[a],this.z[a]],way:[c[0]/h,c[1]/h,c[2]/h]})}}x;y;z;along;length;par;mx;my;k;tolerance;rings=[];limits;here(t){return[Yi(nn(t.lon)-this.mx)*this.k,t.alt,(sn(t.lat)-this.my)*this.k]}placeAt(t){const e=this.along;let i=0,s=e.length-1;for(;i<s-1;){const a=i+s>>1;e[a]<=t?i=a:s=a}const r=Math.max(0,Math.min(1,(t-e[i])/(e[s]-e[i]||1)));return[this.x[i]+(this.x[s]-this.x[i])*r,this.y[i]+(this.y[s]-this.y[i])*r,this.z[i]+(this.z[s]-this.z[i])*r]}nearest(t,e,i){const[s,r,a]=this.here(t),o=this.along;let l=0,c=o.length-1;for(;l<c-1;){const u=l+c>>1;o[u]<=e?l=u:c=u}let h={along:e,off:1/0};for(let u=l;u<o.length-1&&o[u]<=i;u++){const f=this.x[u],p=this.y[u],g=this.z[u],v=this.x[u+1]-f,m=this.y[u+1]-p,d=this.z[u+1]-g,y=v*v+m*m+d*d,x=o[u+1]-o[u],_=x?Math.max(0,(e-o[u])/x):0,w=x?Math.min(1,(i-o[u])/x):0,E=Math.max(_,Math.min(w,y?((s-f)*v+(r-p)*m+(a-g)*d)/y:0)),T=Math.hypot(f+v*E-s,p+m*E-r,g+d*E-a);T<h.off&&(h={along:o[u]+x*E,off:T})}return h}begins(t,e){const[i,s,r]=this.here(t);if(Math.hypot(i-this.x[0],s-this.y[0],r-this.z[0])>Uf[this.kind])return!1;const a=Le(e),o=Math.min(this.flight.n-1,5),l=[this.x[o]-this.x[0],this.y[o]-this.y[0],this.z[o]-this.z[0]],c=Math.hypot(...l)||1;return(a[0]*l[0]+a[1]*l[1]+a[2]*l[2])/c>.5}medal(t){return this.kind==="race"?t.seconds<this.par?"gold":t.seconds<this.par*1.1?"silver":t.seconds<this.par*1.3?"bronze":"done":t.off<6?"gold":t.off<12?"silver":t.off<22?"bronze":"done"}better(t,e){return this.kind==="race"?t.seconds<e.seconds:t.off<e.off}}class qM{constructor(t,e){this.course=t,this.hz=e}along=0;off=0;on=!0;ticks=0;done=null;lost=!1;next=0;passed=[];breach=null;left=0;why=null;over=0;was=null;sum=0;away=0;get share(){return this.along/this.course.length}get missed(){return this.passed.filter(t=>!t).length}thread(t){const e=this.course.rings[this.next],i=this.was;if(this.was=t,!e||!i)return;const s=o=>(o[0]-e.at[0])*e.way[0]+(o[1]-e.at[1])*e.way[1]+(o[2]-e.at[2])*e.way[2],r=s(i),a=s(t);if(r<0&&a>=0){const o=r/(r-a),l=Math.hypot(i[0]+(t[0]-i[0])*o-e.at[0],i[1]+(t[1]-i[1])*o-e.at[1],i[2]+(t[2]-i[2])*o-e.at[2]),c=this.course.limits.ring;if(l<=c){this.passed.push(!0),this.next++;return}if(l<c*3+60){this.passed.push(!1),this.next++;return}}this.along>e.along+60&&(this.passed.push(!1),this.next++)}level(t,e){const i=this.course.limits,s=i.over==="ground"?t.alt-e:t.alt;return i.over==="ground"&&!(e>-1/0)?null:i.ceiling!==null&&s>i.ceiling?"ceiling":i.deck!==null&&s<i.deck?"deck":null}step(t,e=0){if(this.done||this.lost)return!1;this.ticks++;const i=this.level(t,e);if(this.over=i?this.over+1:0,this.breach=i,this.left=zM-this.over/this.hz,this.left<=0)return this.lost=!0,this.why=i,!1;this.thread(this.course.here(t));const s=this.course,r=s.nearest(t,this.along,Math.min(s.length,this.along+WM+this.away/this.hz*(s.length/Math.max(1,s.par))));if(this.off=r.off,this.on=r.off<=s.tolerance,this.away=this.on?0:this.away+1,!this.on)return this.breach||(this.breach="line",this.left=Nf-this.away/this.hz),this.lost=this.away>Nf*this.hz,this.lost&&(this.why="line"),!1;if(this.sum+=r.off*(r.along-this.along),this.along=r.along,this.along<s.length-Math.min(8,s.length*.02))return!1;if(this.next<s.rings.length&&this.was){const l=s.rings[this.next],c=this.was;if((c[0]-l.at[0])*l.way[0]+(c[1]-l.at[1])*l.way[1]+(c[2]-l.at[2])*l.way[2]<0)return!1}for(;this.passed.length<s.rings.length;)this.passed.push(!1);const a=this.missed,o=s.kind==="race";return this.done={seconds:this.ticks/this.hz+(o?a*ko.race:0),off:this.sum/Math.max(1,this.along)+(o?0:a*ko.trace),...s.rings.length?{missed:a}:{}},!0}}const $M=oe+Ai+`uniform mat4 viewMatrix, projectionMatrix; uniform float uPixel;
in vec3 position; in vec4 at; in vec4 way; in vec4 dye; out vec3 vP, vN; out vec4 vDye; out float vA;
void main() {
  // round the hoop by one angle, round its tube by the other; never thinner than a few pixels, so that it is seen from far off
  vec3 f = way.xyz, r = normalize(cross(f, abs(f.y) > 0.99 ? vec3(1, 0, 0) : vec3(0, 1, 0))), u = cross(r, f);
  float d = length(at.xyz), tube = max(way.w, d * uPixel * 1.7), a = position.x, b = position.y;
  vec3 out_ = r * cos(a) + u * sin(a); vN = out_ * cos(b) + f * sin(b);
  vec3 p = bend(at.xyz + out_ * at.w + vN * tube); vP = p; vDye = dye; vA = a; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,XM=oe+Wn+`in vec3 vP, vN; in vec4 vDye; in float vA; out vec4 o;
void main() { vec3 n = normalize(vN), v = normalize(vP); float rim = pow(1.0 - abs(dot(n, v)), 2.0); vec3 c = vDye.rgb * (0.55 + 0.5 * max(dot(n, uSun), 0.0) + 0.9 * rim); o = film(air(c, vP)); o.a = vDye.a; }`,YM=oe+Ai+"uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position; in vec2 where; out vec3 vP; out vec2 vW; void main() { vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; vP = p; vW = where; gl_Position = projectionMatrix * viewMatrix * vec4(bend(p), 1.0); }",KM=oe+Wn+`uniform vec3 uDye; uniform float uNear, uOut, uReach; uniform vec3 uPlane; in vec3 vP; in vec2 vW; out vec4 o;
float line_(vec2 p, float w) { vec2 g = abs(fract(p - 0.5) - 0.5), f = fwidth(p); vec2 l = 1.0 - smoothstep(vec2(w), vec2(w) + f * 1.3, g); return max(l.x, l.y) * clamp(0.6 / max(f.x, f.y), 0.0, 1.0); }
void main() {
  float d = length(vP.xz - uPlane.xz), away = 1.0 - smoothstep(uReach * 0.45, uReach, d), close = 1.0 - smoothstep(0.0, 260.0, d);
  float a = 0.035 + 0.05 * uNear + (0.16 + 0.55 * uNear) * line_(vW / 40.0, 0.012) + 0.4 * uNear * close * line_(vW / 10.0, 0.02);
  // a ring of light where the plane is about to touch it
  float gap = abs(vP.y - uPlane.y); a += uNear * 0.6 * smoothstep(3.0, 0.0, abs(d - gap - 8.0));
  if (uOut > 0.5) a += 0.14 + 0.10 * sin(uTime * 14.0);
  o = film(air(uDye * 1.25, vP)); o.a = clamp(a * away, 0.0, 0.85);
}`,jM=[1,.72,.1],ZM=[.85,.93,1],JM=[.2,.95,.45],sh=[1,.2,.14],p0=[.35,.85,1],m0=[1,.62,.1],ln=45,ur=40,Ff=96;class kf{mesh;anchor=null;from=null;wait=0;shown=0;constructor(){const t=new Fe,e=[];for(let i=0;i<ln-1;i++)for(let s=0;s<ln-1;s++){const r=i*ln+s;e.push(r,r+1,r+ln,r+1,r+ln+1,r+ln)}t.setAttribute("position",new ne(new Float32Array(ln*ln*3),3)),t.setAttribute("where",new ne(new Float32Array(ln*ln*2),2)),t.setIndex(e),this.mesh=new ae(t,new pn({glslVersion:Ke,vertexShader:YM,fragmentShader:KM,transparent:!0,depthWrite:!1,side:Qe,uniforms:{...mn,uDye:{value:new V},uNear:{value:0},uOut:{value:0},uReach:{value:ln*ur/2},uPlane:{value:new V}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.visible=!1}update(t,e,i,s,r,a){if(this.shown+=((i===null?0:1)-this.shown)*(1-Math.exp(-a*4)),this.mesh.visible=this.shown>.02&&this.anchor!==null||i!==null,i!==null){this.wait-=a;const o=this.from?Pe(this.from,e):null;(!o||Math.hypot(o[0],o[2])>ur*4||s&&this.wait<0)&&this.lay(e,i,s);const l=s?s(e.lon,e.lat)+i:i,c=Math.abs(e.alt-l),h=this.mesh.material.uniforms;h.uNear.value+=(Math.max(0,1-c/90)-h.uNear.value)*(1-Math.exp(-a*6)),h.uOut.value=r?1:0,h.uDye.value.set(...r?sh:c<20?m0:p0),h.uPlane.value.set(...t.see(e)),h.uReach.value=(ln-9)*ur/2}this.anchor&&t.place(this.mesh,this.anchor),i===null&&this.shown<.02&&(this.from=null)}lay(t,e,i){const s=ur/111319.49,r=s/Math.max(.05,Math.cos(Math.round(t.lat)*Math.PI/180)),a=Math.round(t.lon/r),o=Math.round(t.lat/s),l={lon:a*r,lat:o*s,alt:0},c=this.mesh.geometry,h=c.getAttribute("position"),u=c.getAttribute("where"),f=(ln-1)/2,p=Pe(l,{...l,lon:l.lon+r}),g=Pe(l,{...l,lat:l.lat+s});let v=e+(i?Math.max(0,t.alt-e):0);for(let m=0;m<ln;m++)for(let d=0;d<ln;d++){const y=m*ln+d,x=d-f,_=m-f,w=i?i(l.lon+x*r,l.lat+_*s):0;w>-1/0&&(v=w+e),h.setXYZ(y,x*p[0],v,_*g[2]),u.setXY(y,(a+x)%4e3*ur,(o+_)%4e3*ur)}h.needsUpdate=u.needsUpdate=!0,this.anchor=vr(l),this.from={...t},this.wait=1.2}}class QM{group=new bn;rings;ceiling=new kf;deck=new kf;of=null;places=[];went=[];hoops=0;constructor(){const t=new Cr,e=72,i=8,s=[],r=[];for(let a=0;a<=e;a++)for(let o=0;o<=i;o++)s.push(a/e*Math.PI*2,o/i*Math.PI*2,0);for(let a=0;a<e;a++)for(let o=0;o<i;o++){const l=a*(i+1)+o;r.push(l,l+i+1,l+1,l+1,l+i+1,l+i+2)}t.setAttribute("position",new Se(s,3)),t.setIndex(r);for(const a of["at","way","dye"])t.setAttribute(a,new vs(new Float32Array(Ff*4),4));t.instanceCount=0,this.rings=new ae(t,new pn({glslVersion:Ke,vertexShader:$M,fragmentShader:XM,transparent:!0,depthWrite:!1,side:Qe,uniforms:{...mn,uPixel:{value:.001}}})),this.rings.frustumCulled=!1,this.rings.renderOrder=6,this.group.add(this.ceiling.mesh,this.deck.mesh,this.rings)}update(t,e,i,s,r,a,o,l){e!==this.of&&(this.of=e,this.went=[],this.places=e?e.rings.map(d=>Gn(e.flight,d.i).at):[]);const c=e?.limits,h=c?.over==="ground"?r:null;this.ceiling.update(t,s,c?.ceiling??null,h,i?.breach==="ceiling",o),this.deck.update(t,s,c?.deck??null,h,i?.breach==="deck",o);const u=this.rings.geometry,f=u.getAttribute("at"),p=u.getAttribute("way"),g=u.getAttribute("dye");let v=0;const m=(d,y,x,_,w,E)=>{v>=Ff||E<.01||(f.setXYZW(v,d[0],d[1],d[2],y),p.setXYZW(v,x[0],x[1],x[2],_),g.setXYZW(v,w[0],w[1],w[2],E),v++)};if(e&&c){e.rings.forEach((x,_)=>{const w=t.see(this.places[_]),E=i?i.passed[_]:void 0,T=!i||_===i.next,R=c.ring,b=R*.05;if(E===void 0){const M=_-(i?.next??0);m(w,R,x.way,T&&i?b*(1.45+.35*Math.sin(a*6)):b,T&&i?jM:ZM,T?1:Math.max(.3,.85-M*.12))}else{const M=Math.min(1,(this.went[_]=(this.went[_]??0)+o)/.8);M<1&&m(w,E?R*(1+M*.6):R*(1-M*.5),x.way,b*(1.6-M),E?JM:sh,1-M)}});const d=i?i.off/e.tolerance:0,y=c.line!==null?.35+.6*Math.min(1,d):c.rings.length?0:Math.max(0,Math.min(1,(d-.55)*2.5));if(this.hoops+=(y-this.hoops)*(1-Math.exp(-o*5)),this.hoops>.02){const x=Math.max(45,e.tolerance*1.5),_=Math.ceil((i?.along??0)/x)*x,w=t.see(Gn(e.flight,0).at),E=d>1?sh:d>.7?m0:p0;for(let T=_;T<_+x*14&&T<e.length;T+=x){const R=e.placeAt(T),b=e.placeAt(Math.min(e.length,T+4)),M=e.placeAt(0),C=[b[0]-R[0],b[1]-R[1],b[2]-R[2]],P=Math.hypot(...C)||1,I=(T-(i?.along??0))/(x*14);m([w[0]+R[0]-M[0],w[1]+R[1]-M[1],w[2]+R[2]-M[2]],e.tolerance,C.map(O=>O/P),.25,E,this.hoops*(1-I)*Math.min(1,(T-(i?.along??0))/20+.1))}}}f.needsUpdate=p.needsUpdate=g.needsUpdate=!0,u.instanceCount=v,this.rings.visible=v>0,this.rings.material.uniforms.uPixel.value=l}}const ty=60;class ey{constructor(t){this.root=t,t.innerHTML='<div id="scope" title="where the ribbon is from you"><i class="x"></i><i class="y"></i><b id="dot"></b></div><div id="tape"><b class="c"></b><b class="d"></b><i></i></div><div id="pips"></div><div id="warn"></div><div id="point"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M12 2l8 18-8-4-8 4z" fill="#ffc42e" stroke="#0d1b33" stroke-width="1.2"/></svg><span></span></div><div id="edge"></div>',this.q=e=>t.querySelector(e)}q;pips="";flash=0;v=new ue;ring(t){this.flash=t?.45:-.45}update(t,e,i,s,r,a,o){if(this.root.hidden=!t,!t){document.body.classList.remove("warned");return}const{a:l}=t,c=l.course,h=c.limits,u=(q,X,Q)=>q.classList.toggle(X,Q),f=c.here(e.at),p=c.nearest(e.at,l.along,Math.min(c.length,l.along+60)),g=c.placeAt(p.along),v=Vn(e.q),m=ji(e.q),d=[g[0]-f[0],g[1]-f[1],g[2]-f[2]],y=(d[0]*v[0]+d[1]*v[1]+d[2]*v[2])/c.tolerance,x=(d[0]*m[0]+d[1]*m[1]+d[2]*m[2])/c.tolerance,_=Math.max(1,Math.hypot(y,x)),w=this.q("#dot"),E=this.q("#scope");w.style.transform=`translate(${y/_*31}px,${-x/_*31}px)`,u(E,"near",l.off>c.tolerance*.7),u(E,"out",l.off>c.tolerance);const T=h.over==="ground"&&i>-1/0?e.at.alt-i:e.at.alt,R=this.q("#tape");if(R.hidden=h.ceiling===null&&h.deck===null,!R.hidden){const q=this.q("#tape .c"),X=this.q("#tape .d"),Q=ft=>`${50-Math.max(-1,Math.min(1,ft/ty))*50}%`;q.hidden=h.ceiling===null,X.hidden=h.deck===null,h.ceiling!==null&&(q.style.height=Q(h.ceiling-T),u(q,"near",h.ceiling-T<20)),h.deck!==null&&(X.style.height=Q(T-h.deck),u(X,"near",T-h.deck<20))}const b=c.rings.map((q,X)=>l.passed[X]===void 0?X===l.next?"n":"":l.passed[X]?"y":"x").join(",");b!==this.pips&&(this.pips=b,this.q("#pips").innerHTML=c.rings.map((q,X)=>`<i class="${b.split(",")[X]}"></i>`).join(""));const M=this.q("#point"),C=c.rings[l.next];let P=!1;if(C){const q=r.see(Gn(c.flight,C.i).at),X=this.v.set(q[0],q[1],q[2],1).applyMatrix4(s),Q=X.w<=0;let ft=X.x/Math.abs(X.w),vt=X.y/Math.abs(X.w);if(Q||Math.abs(ft)>.92||Math.abs(vt)>.88){P=!0,Q&&Math.abs(ft)<.3&&Math.abs(vt)<.3&&(vt=-1);const Dt=Math.max(Math.abs(ft)/.84,vt>0?vt/.22:-vt/.34,.001);ft/=Dt,vt/=Dt,M.style.transform=`translate(${(ft+1)/2*innerWidth}px,${(1-vt)/2*innerHeight}px)`,this.q("#point svg").style.transform=`rotate(${Math.atan2(ft*innerWidth,vt*innerHeight)*180/Math.PI}deg)`,this.q("#point span").textContent=`${Math.round(Math.hypot(...q)/10)*10} m`}}M.hidden=!P;const I=this.q("#warn"),O=Math.max(0,l.left).toFixed(1),B=h.ceiling===null?1/0:h.ceiling-T,F=h.deck===null?1/0:T-h.deck,z=l.breach==="ceiling"?`TOO HIGH · ${O}`:l.breach==="deck"?`TOO LOW · ${O}`:l.breach==="line"?`OFF THE LINE · ${O}`:B<20?`CEILING ${Ye(Math.max(0,B),5)}`:F<20?`DECK ${Ye(Math.max(0,F),5)}`:"";I.textContent!==z&&(I.textContent=z),document.body.classList.toggle("warned",!!z),u(I,"out",!!l.breach),this.flash-=Math.sign(this.flash)*Math.min(Math.abs(this.flash),o);const N=this.q("#edge");u(N,"good",this.flash>0),N.style.opacity=String(l.breach?.65+.35*Math.sin(a*12):Math.min(1,Math.abs(this.flash)*2.5))}}const ny=()=>({far:0,low:0,high:0,upside:0,mach:0,polar:0,pull:0,ribbons:0,medals:0,golds:0,racegold:0,rings:0,kept:0,left:0,read:0,saucers:0,waves:0,felled:0}),iy=new Set(["high","mach","polar","pull","ribbons","medals","golds","racegold"]),Oo=7,rs=n=>String(Math.floor(n)),Of=n=>`${Math.floor(n)} s`,rh=n=>`${(n/Lr).toFixed(n<18520?1:0)} nm`,Wh=[{dye:8,feat:"far",need:5*Lr,how:"Fly 5 nautical miles",so:rh},{dye:9,feat:"ribbons",need:1,how:"Fly a ribbon to its end"},{dye:10,feat:"kept",need:1,how:"Keep a ribbon of your own"},{dye:11,feat:"high",need:9e3/3.28084,how:"Climb to 9,000 ft",so:n=>`${Math.floor(i0(n)).toLocaleString("en")} ft`},{dye:12,feat:"left",need:1,how:"Leave a yell"},{dye:13,feat:"medals",need:1,how:"Win any medal"},{dye:14,feat:"pull",need:9,how:"Pull 9 g, flying for real",so:n=>`${n.toFixed(1)} g`},{dye:1,feat:"ribbons",need:3,how:"Fly three ribbons to their ends",so:rs},{dye:2,feat:"far",need:50*Lr,how:"Fly 50 nautical miles",so:rh},{dye:3,feat:"upside",need:20,how:"Fly upside down for 20 seconds in all",so:Of},{dye:4,feat:"read",need:3,how:"Read three messages",so:rs},{dye:5,feat:"saucers",need:25,how:"Shoot down 25 saucers",so:rs},{dye:6,feat:"low",need:60,how:"Fly within 100 ft of the ground for a minute in all",so:Of},{dye:0,feat:"golds",need:3,how:"Win gold on three ribbons",so:rs},{dye:15,feat:"felled",need:10,how:"Bring down ten buildings",so:rs},{dye:16,feat:"waves",need:3,how:"See off three waves",so:rs},{dye:17,feat:"polar",need:1,how:"Fly inside a polar circle"},{dye:18,feat:"racegold",need:1,how:"Win gold in a race"},{dye:19,feat:"rings",need:25,how:"Go through 25 rings",so:rs},{dye:20,feat:"mach",need:1,how:"Fly faster than sound",so:n=>`Mach ${n.toFixed(2)}`}],zo=[{gear:"pen",name:"The pen",what:"stop and start your ribbon, to write in the sky",feat:"far",need:20*Lr,how:"Fly 20 nautical miles",so:rh},{gear:"guns",name:"Guns",what:"each plane has its own",feat:"ribbons",need:2,how:"Fly two ribbons to their ends",so:rs},{gear:"raid",name:"Invasions",what:"saucers over any city you like",feat:"felled",need:1,how:"Bring down a building, with guns to defend the rest"}],qh=n=>zo.find(t=>t.gear===n),Dr=(n,t)=>{const e=qh(t);return n[e.feat]>=e.need&&(t!=="raid"||Dr(n,"guns"))},Wl=[Oo,...Wh.map(n=>n.dye)],g0=n=>Wh.find(t=>t.dye===n)??null,$h=(n,t)=>{const e=g0(t);return t===Oo||!!e&&n[e.feat]>=e.need};function sy(n,t,e=1){if(!(e>0))return[];const i=n[t],s=zo.filter(r=>Dr(n,r.gear));return n[t]=iy.has(t)?Math.max(i,e):i+e,[...Wh.filter(r=>r.feat===t&&i<r.need&&n[t]>=r.need).map(r=>r.dye),...zo.filter(r=>!s.includes(r)&&Dr(n,r.gear)).map(r=>r.gear)]}function ry(n){const t=ny();let e=null;try{e=JSON.parse(n)}catch{}if(e&&typeof e=="object")for(const i of Object.keys(t)){const s=e[i];typeof s=="number"&&Number.isFinite(s)&&s>0&&(t[i]=s)}return t}var tn=Uint8Array,zn=Uint16Array,Xh=Int32Array,jo=new tn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Zo=new tn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ah=new tn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),v0=function(n,t){for(var e=new zn(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new Xh(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},x0=v0(jo,2),_0=x0.b,oh=x0.r;_0[28]=258,oh[258]=28;var M0=v0(Zo,0),ay=M0.b,zf=M0.r,lh=new zn(32768);for(var ye=0;ye<32768;++ye){var is=(ye&43690)>>1|(ye&21845)<<1;is=(is&52428)>>2|(is&13107)<<2,is=(is&61680)>>4|(is&3855)<<4,lh[ye]=((is&65280)>>8|(is&255)<<8)>>1}var bi=(function(n,t,e){for(var i=n.length,s=0,r=new zn(t);s<i;++s)n[s]&&++r[n[s]-1];var a=new zn(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new zn(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=t-n[s],u=a[n[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[lh[u]>>l]=c}else for(o=new zn(i),s=0;s<i;++s)n[s]&&(o[s]=lh[a[n[s]-1]++]>>15-n[s]);return o}),xs=new tn(288);for(var ye=0;ye<144;++ye)xs[ye]=8;for(var ye=144;ye<256;++ye)xs[ye]=9;for(var ye=256;ye<280;++ye)xs[ye]=7;for(var ye=280;ye<288;++ye)xs[ye]=8;var ya=new tn(32);for(var ye=0;ye<32;++ye)ya[ye]=5;var oy=bi(xs,9,0),ly=bi(xs,9,1),cy=bi(ya,5,0),hy=bi(ya,5,1),ql=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},si=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},$l=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},Yh=function(n){return(n+7)/8|0},y0=function(n,t,e){return(e==null||e>n.length)&&(e=n.length),new tn(n.subarray(t,e))},uy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],kn=function(n,t,e){var i=new Error(t||uy[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,kn),!e)throw i;return i},Kh=function(n,t,e,i){var s=n.length,r=i?i.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,p=t.l,g=t.d,v=t.m,m=t.n;if(!s||h&&!p)return o?new tn(0):e.subarray(0,t.b||0);o&&(e=new tn(s*3));var d=function(Gt){var Qt=e.length;if(Gt>Qt){var U=new tn(Math.max(Qt*2,Gt));U.set(e),e=U}};do{if(!p){h=si(n,u,1);var y=si(n,u+1,3);if(u+=3,y)if(y==1)p=ly,g=hy,v=9,m=5;else if(y==2){var E=si(n,u,31)+257,T=si(n,u+10,15)+4,R=E+si(n,u+5,31)+1;u+=14;for(var b=new tn(R),M=new tn(19),C=0;C<T;++C)M[ah[C]]=si(n,u+C*3,7);u+=T*3;for(var P=ql(M),I=(1<<P)-1,O=bi(M,P,1),C=0;C<R;){var B=O[si(n,u,I)];u+=B&15;var x=B>>4;if(x<16)b[C++]=x;else{var F=0,z=0;for(x==16?(z=3+si(n,u,3),u+=2,F=b[C-1]):x==17?(z=3+si(n,u,7),u+=3):x==18&&(z=11+si(n,u,127),u+=7);z--;)b[C++]=F}}var N=b.subarray(0,E),q=b.subarray(E);v=ql(N),m=ql(q),p=bi(N,v,1),g=bi(q,m,1)}else kn(1);else{var x=Yh(u)+4,_=n[x-4]|n[x-3]<<8,w=x+_;if(w>s){l&&kn(0);break}c&&d(f+_),e.set(n.subarray(x,Math.min(w,x+e.length-f)),f),t.b=f+=_,t.p=u=w*8,t.f=h;continue}if(u>a){l&&kn(0);break}}c&&d(f+131072);for(var X=(1<<v)-1,Q=(1<<m)-1,ft=u;;ft=u){var F=p[$l(n,u)&X],vt=F>>4;if(u+=F&15,u>a){l&&kn(0);break}if(F||kn(2),vt<256)e[f++]=vt;else if(vt==256){ft=u,p=null;break}else{var Dt=vt-254;if(vt>264){var C=vt-257,_t=jo[C];Dt=si(n,u,(1<<_t)-1)+_0[C],u+=_t}var K=g[$l(n,u)&Q],tt=K>>4;K||kn(3),u+=K&15;var q=ay[tt];if(tt>3){var _t=Zo[tt];q+=$l(n,u)&(1<<_t)-1,u+=_t}if(u>a){l&&kn(0);break}c&&d(f+131072);var dt=f+Dt;if(f<q){var Ct=r-q,pt=Math.min(q,dt);for(Ct+f<0&&kn(3);f<pt;++f)e[f]=i[Ct+f]}for(;f<dt;++f)e[f]=e[f-q]}}t.l=p,t.p=ft,t.b=f,t.f=h,p&&(h=1,t.m=v,t.d=g,t.n=m)}while(!h&&(c||f<e.length));return f!=e.length&&o?y0(e,0,f):e.subarray(0,f)},Ui=function(n,t,e){e<<=t&7;var i=t/8|0;n[i]|=e,n[i+1]|=e>>8},Jr=function(n,t,e){e<<=t&7;var i=t/8|0;n[i]|=e,n[i+1]|=e>>8,n[i+2]|=e>>16},Xl=function(n,t){for(var e=[],i=0;i<n.length;++i)n[i]&&e.push({s:i,f:n[i]});var s=e.length,r=e.slice();if(s<=1){var a=s&&e[0].s,o=new tn(a+1);return o[a]=1,{t:o,l:1}}e.sort(function(E,T){return E.f-T.f}),e.push({s:-1,f:25001});var l=e[0],c=e[1],h=0,u=1,f=2;for(e[0]={s:-1,f:l.f+c.f,l,r:c};u!=s-1;)l=e[e[h].f<e[f].f?h++:f++],c=e[h!=u&&e[h].f<e[f].f?h++:f++],e[u++]={s:-1,f:l.f+c.f,l,r:c};for(var p=r[0].s,i=1;i<s;++i)r[i].s>p&&(p=r[i].s);var g=new zn(p+1),v=ch(e[u-1],g,0);if(v>t){var i=0,m=0,d=v-t,y=1<<d;for(r.sort(function(T,R){return g[R.s]-g[T.s]||T.f-R.f});i<s;++i){var x=r[i].s;if(g[x]>t)m+=y-(1<<v-g[x]),g[x]=t;else break}for(m>>=d;m>0;){var _=r[i].s;g[_]<t?m-=1<<t-g[_]++-1:++i}for(;i>=0&&m;--i){var w=r[i].s;g[w]==t&&(--g[w],++m)}v=t}return{t:new tn(g),l:v}},ch=function(n,t,e){return n.s==-1?Math.max(ch(n.l,t,e+1),ch(n.r,t,e+1)):t[n.s]=e},Bf=function(n){for(var t=n.length;t&&!n[--t];);for(var e=new zn(++t),i=0,s=n[0],r=1,a=function(l){e[i++]=l},o=1;o<=t;++o)if(n[o]==s&&o!=t)++r;else{if(!s&&r>2){for(;r>138;r-=138)a(32754);r>2&&(a(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(a(s),--r;r>6;r-=6)a(8304);r>2&&(a(r-3<<5|8208),r=0)}for(;r--;)a(s);r=1,s=n[o]}return{c:e.subarray(0,i),n:t}},Qr=function(n,t){for(var e=0,i=0;i<t.length;++i)e+=n[i]*t[i];return e},b0=function(n,t,e){var i=e.length,s=Yh(t+2);n[s]=i,n[s+1]=i>>8,n[s+2]=n[s]^255,n[s+3]=n[s+1]^255;for(var r=0;r<i;++r)n[s+r+4]=e[r];return(s+4+i)*8},Hf=function(n,t,e,i,s,r,a,o,l,c,h){Ui(t,h++,e),++s[256];for(var u=Xl(s,15),f=u.t,p=u.l,g=Xl(r,15),v=g.t,m=g.l,d=Bf(f),y=d.c,x=d.n,_=Bf(v),w=_.c,E=_.n,T=new zn(19),R=0;R<y.length;++R)++T[y[R]&31];for(var R=0;R<w.length;++R)++T[w[R]&31];for(var b=Xl(T,7),M=b.t,C=b.l,P=19;P>4&&!M[ah[P-1]];--P);var I=c+5<<3,O=Qr(s,xs)+Qr(r,ya)+a,B=Qr(s,f)+Qr(r,v)+a+14+3*P+Qr(T,M)+2*T[16]+3*T[17]+7*T[18];if(l>=0&&I<=O&&I<=B)return b0(t,h,n.subarray(l,l+c));var F,z,N,q;if(Ui(t,h,1+(B<O)),h+=2,B<O){F=bi(f,p,0),z=f,N=bi(v,m,0),q=v;var X=bi(M,C,0);Ui(t,h,x-257),Ui(t,h+5,E-1),Ui(t,h+10,P-4),h+=14;for(var R=0;R<P;++R)Ui(t,h+3*R,M[ah[R]]);h+=3*P;for(var Q=[y,w],ft=0;ft<2;++ft)for(var vt=Q[ft],R=0;R<vt.length;++R){var Dt=vt[R]&31;Ui(t,h,X[Dt]),h+=M[Dt],Dt>15&&(Ui(t,h,vt[R]>>5&127),h+=vt[R]>>12)}}else F=oy,z=xs,N=cy,q=ya;for(var R=0;R<o;++R){var _t=i[R];if(_t>255){var Dt=_t>>18&31;Jr(t,h,F[Dt+257]),h+=z[Dt+257],Dt>7&&(Ui(t,h,_t>>23&31),h+=jo[Dt]);var K=_t&31;Jr(t,h,N[K]),h+=q[K],K>3&&(Jr(t,h,_t>>5&8191),h+=Zo[K])}else Jr(t,h,F[_t]),h+=z[_t]}return Jr(t,h,F[256]),h+z[256]},fy=new Xh([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),dy=new tn(0),py=function(n,t,e,i,s,r){var a=r.z==null?n.length:r.z,o=new tn(i+a+5*(1+Math.ceil(a/7e3))+s),l=o.subarray(i,o.length-s),c=r.l,h=(r.r||0)&7,u=r.w||0;if(t){h&&(l[0]=r.r>>3);for(var f=fy[t-1],p=f>>13,g=f&8191,v=(1<<e)-1,m=r.p||new zn(32768),d=r.h||new zn(v+1),y=Math.ceil(e/3),x=2*y,_=function(Ft){return(n[Ft]^n[Ft+1]<<y^n[Ft+2]<<x)&v},w=new Xh(25e3),E=new zn(288),T=new zn(32),R=0,b=0,M=r.i||0,C=0,P=u;M+2<a;++M){var I=_(M),O=M&32767,B=d[I];if(m[O]=B,d[I]=O,u<=M){var F=a-M;if((R>7e3||C>24576)&&(F>423||!c)){h=Hf(n,l,0,w,E,T,b,C,P,M-P,h),C=R=b=0,P=M;for(var z=0;z<286;++z)E[z]=0;for(var z=0;z<30;++z)T[z]=0}var N=2,q=0,X=g,Q=O-B&32767;if(F>2&&I==_(M-Q))for(var ft=Math.min(p,F)-1,vt=Math.min(32767,M),Dt=Math.min(258,F);Q<=vt&&--X&&O!=B;){if(n[M+N]==n[M+N-Q]){for(var _t=0;_t<Dt&&n[M+_t]==n[M+_t-Q];++_t);if(_t>N){if(N=_t,q=Q,_t>ft)break;for(var K=Math.min(Q,_t-2),tt=0,z=0;z<K;++z){var dt=M-Q+z&32767,Ct=m[dt],pt=dt-Ct&32767;pt>tt&&(tt=pt,B=dt)}}}O=B,B=m[O],Q+=O-B&32767}if(q){w[C++]=268435456|oh[N]<<18|zf[q];var Gt=oh[N]&31,Qt=zf[q]&31;b+=jo[Gt]+Zo[Qt],++E[257+Gt],++T[Qt],u=M+N,++R}else w[C++]=n[M],++E[n[M]]}}for(M=Math.max(M,u);M<a;++M)w[C++]=n[M],++E[n[M]];h=Hf(n,l,c,w,E,T,b,C,P,M-P,h),c||(r.r=h&7|l[h/8|0]<<3,h-=7,r.h=d,r.p=m,r.i=M)}else{for(var U=Math.max(a,u+c),M=u;M<U;M+=65535){var te=M+65535;te>=a&&(l[h/8|0]=c,te=a),h=b0(l,h+1,n.subarray(M,te))}r.i=a}return y0(o,0,i+Yh(h)+s)},my=function(n,t,e,i,s){if(!s&&(s={l:1},t.dictionary)){var r=t.dictionary.subarray(-32768),a=new tn(r.length+n.length);a.set(r),a.set(n,r.length),n=a,s.w=r.length}return py(n,t.level==null?6:t.level,t.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+t.mem,e,i,s)},gy=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&kn(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},vy=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0},xy=function(n,t){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&kn(6,"invalid zlib data"),(n[1]>>5&1)==1&&kn(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function w0(n,t){return my(n,t||{},0,0)}function jh(n,t){return Kh(n,{i:2},t&&t.out,t&&t.dictionary)}function _y(n,t){var e=gy(n),i=n.length-e-8,s=vy(n);return(i<0||s>i*1032)&&kn(6,"invalid gzip data"),Kh(n.subarray(e,-8),{i:2},new tn(s),t)}function My(n,t){return Kh(n.subarray(xy(n),-4),{i:2},t,t)}function yy(n,t){return n[0]==31&&n[1]==139&&n[2]==8?_y(n,t):(n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31?jh(n,t):My(n,t)}var by=typeof TextDecoder<"u"&&new TextDecoder,wy=0;try{by.decode(dy,{stream:!0}),wy=1}catch{}class Sy{tiles=new Map;cut(t,e,i){let s=this.tiles.get(t);s||this.tiles.set(t,s=new Map);const r=Math.round(i*10),a=s.get(e);return a!==void 0&&a<=r?!1:(s.set(e,r),!0)}topOf(t,e){const i=this.tiles.get(t)?.get(e);return i===void 0?void 0:i/10}merge(t,e){for(const[i,s]of e)this.cut(t,i,s/10)}get count(){let t=0;for(const e of this.tiles.values())t+=e.size;return t}clear(){this.tiles.clear()}}const Ey=n=>w0(new TextEncoder().encode([...n].sort((t,e)=>t[0]<e[0]?-1:1).map(([t,e])=>`${t} ${e}`).join(`
`)));function Ty(n){const t=new Map;for(const e of new TextDecoder().decode(jh(n,{out:new Uint8Array(4<<20)})).split(`
`)){const i=/^([0-9a-zA-Z-]{1,64}) (-?\d{1,6})$/.exec(e);i&&t.set(i[1],Math.min(t.get(i[1])??1/0,Number(i[2])))}return t}const Ay="airconseeyell",Ry=["posts","best","scars"];let Cy=null;const Py=()=>Cy??=new Promise((n,t)=>{const e=indexedDB.open(Ay,1);e.onupgradeneeded=()=>{for(const i of Ry)e.result.createObjectStore(i)},e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)}),Ni=async(n,t,e)=>{const i=await Py();return new Promise((s,r)=>{const a=e(i.transaction(n,t).objectStore(n));a.onsuccess=()=>s(a.result),a.onerror=()=>r(a.error)})},wi={posts:async()=>await Ni("posts","readonly",n=>n.getAll()),keepPost:(n,t)=>Ni("posts","readwrite",e=>e.put(t,n)),dropPost:n=>Ni("posts","readwrite",t=>t.delete(n)),best:async()=>{const[n,t]=[await Ni("best","readonly",e=>e.getAllKeys()),await Ni("best","readonly",e=>e.getAll())];return new Map(n.map((e,i)=>[String(e),t[i]]))},keepBest:(n,t)=>Ni("best","readwrite",e=>e.put(t,n)),scars:async n=>{const t=await Ni("scars","readonly",e=>e.get(n));return t?Ty(t):null},keepScars:(n,t)=>Ni("scars","readwrite",e=>e.put(Ey(t),n)),dropScars:()=>Ni("scars","readwrite",n=>n.clear())},Gf="acsy.",Zt={get:(n,t)=>{try{return localStorage.getItem(Gf+n)??t}catch{return t}},set:(n,t)=>{try{localStorage.setItem(Gf+n,t)}catch{}}},Ei=ry(Zt.get("tally",""));let Bi=Zt.get("luggage","0")==="1",hh=!1;const yo=n=>Bi||$h(Ei,n),en=n=>Bi||Dr(Ei,n),Zh=n=>{const t=qh(n);return Dr(Ei,n)?`${t.how}: done.`:`${t.how}.${t.so?` So far: ${t.so(Ei[t.feat])}.`:""}`},Vf=()=>`<ul class="kit">${zo.map(n=>`<li${en(n.gear)?"":' class="no"'}><b>${n.name}</b> ${n.what}.<br><small>${Zh(n.gear)}${Bi&&!Dr(Ei,n.gear)?" Out of the luggage for now.":""}</small></li>`).join("")}</ul>`,Jh=()=>{const n=Number(Zt.get("dye",String(Oo)));return un[n]&&yo(n)?n:Oo},Ly=n=>Zt.set("dye",String(n));function Dy(n,t=1){const e=sy(Ei,n,t);return hh=!0,e.length&&Qh(),e}function Qh(){hh&&(hh=!1,Zt.set("tally",JSON.stringify(Ei)))}const Jo=n=>un[n].does===4?"repeating-conic-gradient(#111 0 25%, #fff 0 50%) 0 0/22px 22px":`linear-gradient(90deg,${un[n].bands.map((e,i)=>`#${e.toString(16).padStart(6,"0")} ${i*100/7}% ${(i+1)*100/7}%`).join(",")})`,Iy=n=>{const t=g0(n),e=`<b>${un[n].name}</b>`;return t?$h(Ei,n)?`${e}. ${t.how}: done.`:`${e}. ${t.how}${t.so?`. So far: ${t.so(Ei[t.feat])}`:""}.${Bi?" Out of the luggage for now.":""}`:`${e}. Everyone starts with it.`};function Uy(n,t,e){const i=Wl.filter(r=>$h(Ei,r)).length;n.innerHTML=`<div class="trails">${Wl.map(r=>`<button class="dye" data-dye="${r}" aria-label="${un[r].name}${yo(r)?"":", not earned yet"}" aria-pressed="${r===t}" ${yo(r)?"":"data-shut"} style="background:${Jo(r)}"></button>`).join("")}</div><p class="earn" role="status">${i} of ${Wl.length} trails earned. Tap one to see how.</p>`;const s=n.querySelector(".earn");for(const r of n.querySelectorAll("[data-dye]"))r.onclick=()=>{const a=Number(r.dataset.dye);s.innerHTML=Iy(a),yo(a)&&(Ly(a),n.querySelectorAll("[data-dye]").forEach(o=>o.setAttribute("aria-pressed",String(o===r))),e(a))}}const Ny=()=>{Bi=!0};function Fy(n,t){const e=(i="")=>{n.innerHTML=Bi?`<div class="row"><b>Presidential luggage</b><button type="button">Shut it</button></div><p role="status">${i||"Open: every trail, the pen, the guns and the invasions."}</p>`:`<form class="row"><label for="combo">Presidential luggage</label><input id="combo" type="text" inputmode="numeric" maxlength="9" autocomplete="off" placeholder="combination"><button>Open</button></form><p role="status">${i}</p>`,Bi?n.querySelector("button").onclick=()=>{Bi=!1,Zt.set("luggage","0"),t(),e()}:n.querySelector("form").onsubmit=s=>{s.preventDefault();const r=n.querySelector("input");if(!r.value.trim()){r.focus();return}if(r.value.replace(/[\s\-.,]/g,"")!=="12345"){n.querySelector("p").textContent="It stays shut.",r.select();return}r.blur(),Bi=!0,Zt.set("luggage","1"),t(),e("1, 2, 3, 4, 5? Amazing. Every trail and every toy is yours to try. Now go and change the combination on your own.")}};e()}function ky(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function tu(n,t,e,i,s,r,a,o=.002){const l=2*Math.PI*Math.min(i,e*.45)/e,c=Math.exp(-1/(s*e/6.9)),h=2*c*Math.cos(l),u=-c*c,f=(1-c)*2,p=Math.max(1,Math.round(o*e)),g=Math.min(n.length-t,Math.round(s*e)+p);let v=0,m=0;for(let d=0;d<g;d++){const y=d<p?(a()*2-1)*(1-d/p):0,x=f*y+h*v+u*m;m=v,v=x,n[t+d]+=x*r}}function Wi(n,t,e,i,s,r,a,o=0){const l=Math.min(n.length-t,Math.round(i*e)),c=Math.max(1,Math.round(2e-4*e)),h=1-Math.exp(-2*Math.PI*Math.min(r,e*.45)/e),u=o>0?Math.exp(-2*Math.PI*o/e):0,f=Math.exp(-6.9/Math.max(1,i*e));let p=0,g=0,v=0,m=s;for(let d=0;d<l;d++){p+=h*(a()*2-1-p);let y=p;u&&(v=u*(v+y-g),g=y,y=v),n[t+d]+=y*m*(d<c?d/c:1),m*=f}}function uh(n,t,e,i,s,r,a,o){const l=Math.min(n.length-t,Math.round(r*1.6*e));for(let c=0;c<s.length;c++){const h=i*s[c];if(h>e*.45)continue;const u=2*Math.PI*h/e,f=o()*6.28,p=r/(1+c*.7),g=a/(1+c*.9),v=Math.exp(-1/(p*e)),m=2*v*Math.cos(u),d=v*v;let y=g*Math.sin(f),x=g*v*Math.sin(u+f);l>0&&(n[t]+=y),l>1&&(n[t+1]+=x);for(let _=2;_<l;_++){const w=m*x-d*y;y=x,x=w,n[t+_]+=w}}}function Qo(n,t=.9){let e=0;for(let s=0;s<n.length;s++)e=Math.max(e,Math.abs(n[s]));if(e>0)for(let s=0;s<n.length;s++)n[s]*=t/e;const i=Math.min(n.length>>2,96);for(let s=0;s<i;s++)n[s]*=s/i,n[n.length-1-s]*=s/i;return n}const An=(n,t,e)=>t*Math.pow(e/t,n());function*ro(n,t,e,i,s,r,a,o=!1){const l=new Float32Array(Math.round(n*t));let c=0,h=0;for(;c<t;){++h%60===0&&(yield);const u=o?e:e*Math.exp(-c/i);if(c+=-Math.log(1-a()*.999)/Math.max(u,2),c>=t)break;const f=a(),p=f*f*f,g=Math.round(c*n);a()<.16?tu(l,g,n,An(a,s,Math.min(r,3e3)),.004+.006*a(),.3+.5*p,a,8e-4):Wi(l,g,n,.003+.012*a()+.03*p,.15+.85*p,An(a,s,r)*(1-.5*p),a,150),p>.4&&Wi(l,g,n,.03+.03*a(),.6*p,An(a,250,600),a)}if(!o)for(let u=0;u<3+Math.floor(a()*4);u++)Wi(l,Math.round(a()*.1*n),n,.04+.04*a(),1,An(a,300,900),a);return Qo(l)}function Oy(n,t){const e=new Float32Array(Math.round(n*.3)),i=1+Math.floor(t()*3);for(let s=0;s<i;s++){const r=Math.round(t()*.02*n);Wi(e,r,n,.002+.002*t(),1,14e3,t,300);for(let a=0;a<3+Math.floor(t()*3);a++)Wi(e,r+Math.round(t()*.006*n),n,.004+.01*t(),.5+.4*t(),An(t,2e3,12e3),t,200);tu(e,r,n,An(t,160,420),.015,.5,t,.001)}for(let s=0;s<30;s++)Wi(e,Math.round((.01+t()*.15)*n),n,.002+.004*t(),.25*t(),An(t,3e3,14e3),t,500);return Qo(e)}function*zy(n,t){const e=new Float32Array(Math.round(n*.9));for(let r=0;r<2;r++)Wi(e,Math.round(t()*.01*n),n,.05+.03*t(),.25,An(t,300,700),t);for(let r=0;r<320;r++){r%40===0&&(yield);const a=.08*Math.pow(t(),1.5);Wi(e,Math.round(a*n),n,.002+.008*t(),(.2+.8*t()**2)*(1-a*6),An(t,2e3,16e3),t,600)}let i=.04,s=0;for(;i<.85&&(++s%40===0&&(yield),i+=-Math.log(1-t()*.999)/(300*Math.exp(-i/.2)+15),!(i>=.85));)t()<.07?uh(e,Math.round(i*n),n,An(t,2500,9e3),[1,2.32],.006+.01*t(),.1+.15*t(),t):Wi(e,Math.round(i*n),n,.002+.01*t(),.1+.5*t()**2,An(t,1500,14e3),t,400);return Qo(e)}function By(n,t){const e=new Float32Array(Math.round(n*.9)),i=An(t,160,340),s=.25+.3*t();return uh(e,0,n,i,[1,2.76,5.4,8.93],s,1,t),uh(e,0,n,i*1.007,[1,2.76,5.4],s*.8,.5,t),tu(e,0,n,An(t,1500,3e3),.02,.8,t,.001),Qo(e)}function*Hy(n,t){const i=Math.round(n*2.2),s=[new Float32Array(i),new Float32Array(i)],r=Math.exp(-6.9/2/n),a=Math.pow(.1,32/n/2.2);for(const o of s){let l=0,c=1,h=6e3,u=0;for(let g=0;g<i;g++)(g&31)===0&&(u=1-Math.exp(-2*Math.PI*h/n),h*=a,(g&16383)===0&&(yield)),l+=u*(t()*2-1-l),c*=r,o[g]=l*c*Math.min(1,g/(n*.012));for(let g=0;g<7;g++){const v=Math.round(An(t,.04,.48)*n);v<i&&(o[v]+=(.25+.35*t())*Math.exp(-v/n/.5)*(t()<.5?-1:1))}let f=0;for(let g=0;g<i;g++)f+=o[g]*o[g];const p=1/Math.sqrt(f||1);for(let g=0;g<i;g++)o[g]*=p}return s}function*Gy(n,t=1){const e=ky(t),i=function*(p,g){const v=[];for(let m=0;m<p;m++){const d=g();v.push(d instanceof Float32Array?d:yield*d),yield}return v},s=yield*Hy(n,e),r=yield*i(6,()=>ro(n,.7,180,.15,1200,12e3,e)),a=yield*i(8,()=>Oy(n,e)),o=yield*i(6,()=>ro(n,1.3,240,.3,400,7e3,e)),l=yield*i(4,()=>zy(n,e)),c=yield*i(3,()=>By(n,e)),h=[yield*ro(n,3.7,45,1,200,3e3,e,!0),yield*ro(n,5.3,35,1,150,2400,e,!0)],u={rubble:o,gravel:r,crack:a,glass:l,metal:c,trickle:h,reverb:s};let f=0;for(const p of Object.values(u))for(const g of p)f+=g.byteLength;return{...u,bytes:f}}const Yl={stunt:{kind:"piston",cylinders:6,blades:3,turns:45,prop:45,loud:1,bright:2600},cessna:{kind:"piston",cylinders:4,blades:2,turns:42,prop:42,loud:.8,bright:1500},spitfire:{kind:"piston",cylinders:12,blades:4,turns:50,prop:24,loud:1.15,bright:3200},hornet:{kind:"jet",shaft:230,whine:2900,loud:1.1},jumbo:{kind:"fan",shaft:55,whine:2050,loud:1},triplane:{kind:"piston",cylinders:9,blades:2,turns:20,prop:20,loud:.95,bright:2100},warthog:{kind:"fan",shaft:118,whine:3300,loud:.9},blackbird:{kind:"jet",shaft:165,whine:2300,loud:1.2},concorde:{kind:"jet",shaft:150,whine:2500,loud:1.2},paper:{kind:"piston",cylinders:1,blades:1,turns:3,prop:3,loud:0,bright:100}},Kl=340,Vy=26,ao=n=>1-n+2*n*Math.random();class Us{constructor(t){this.ctx=t;const e=t,i=e.sampleRate,s=e.createDynamicsCompressor();s.threshold.value=-11,s.knee.value=8,s.ratio.value=12,s.attack.value=.003,s.release.value=.18,this.bus=e.createGain(),this.volume=this.volume_,this.bus.connect(s),s.connect(e.destination),this.fx=e.createGain(),this.fx.connect(this.bus),this.verb=e.createConvolver(),this.verb.normalize=!1,this.wet=e.createGain(),this.wet.gain.value=.55,this.wet.connect(this.verb),this.verb.connect(this.bus);const r=(d,y)=>{const x=e.createBuffer(1,Math.round(i*d),i);return y(x.getChannelData(0)),x};this.white=r(2.7,d=>{for(let y=0;y<d.length;y++)d[y]=Math.random()*2-1}),this.brown=r(4.1,d=>{let y=0,x=0;for(let w=0;w<d.length;w++)y=y*.998+(Math.random()*2-1)*.06,d[w]=y;const _=d[d.length-1]-d[0];for(let w=0;w<d.length;w++)d[w]-=_*w/d.length,x=Math.max(x,Math.abs(d[w]));for(let w=0;w<d.length;w++)d[w]/=x}),this.spit=r(3.3,d=>{let y=0;for(;y<d.length;){y+=Math.round(-Math.log(1-Math.random()*.999)*i*(Math.random()<.7?.004:.03));const x=Math.random()**2.2,_=Math.round(i*(.0012+.003*Math.random()));for(let w=0;w<_&&y+w<d.length;w++)d[y+w]+=x*(1-1.7*w/_)}}),this.curve=new Float32Array(1025);for(let d=0;d<1025;d++){const y=(d/512-1)*3;this.curve[d]=Math.tanh(y+.25)-Math.tanh(.25)}this.hull=e.createGain(),this.mouth=e.createBiquadFilter(),this.mouth.type="lowpass",this.mouth.Q.value=.3,this.side=e.createStereoPanner(),this.hull.gain.value=0,this.hull.connect(this.mouth).connect(this.side).connect(this.bus);const a=(d,y,x,_)=>{const w=this.loop(d),E=e.createBiquadFilter(),T=e.createGain();return E.type=y,E.frequency.value=x,E.Q.value=_,T.gain.value=0,w.connect(E).connect(T).connect(this.bus),{f:E,g:T}},o=a(this.white,"bandpass",500,.5),l=a(this.white,"highpass",3e3,.4);this.wind={...o,hiss:l.f,hg:l.g};const c=a(this.brown,"bandpass",230,.8),h=e.createGain(),u=e.createOscillator(),f=e.createGain();c.g.disconnect(),h.gain.value=.5,f.gain.value=.5,u.frequency.value=12,u.connect(f).connect(h.gain),u.start(),c.g.connect(this.bent(1)).connect(h).connect(this.bus),this.shake={g:c.g,lfo:u};const p=e.createOscillator(),g=e.createOscillator(),v=e.createBiquadFilter(),m=e.createGain();p.type=g.type="sawtooth",v.type="bandpass",v.Q.value=2,m.gain.value=0,p.connect(v),g.connect(v),v.connect(m).connect(this.bus),p.start(),g.start(),this.horn={a:p,b:g,g:m,f:v},this.steps=Us.made?null:Gy(i),Us.made&&this.took(Us.made)}bus;fx;verb;wet;white;brown;spit;curve;static made=null;steps;bank=null;mouth;hull;side;engine=null;wind;shake;horn;gun=null;firing=0;ends=[];spool=0;beeped=0;hornAt=0;mach=0;volume_=.7;get volume(){return this.volume_}set volume(t){this.volume_=t,this.bus.gain.setTargetAtTime(t*t*1.45,this.ctx.currentTime,.03)}loop(t){const e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(0,Math.random()*t.duration),e}bent(t){const e=this.ctx.createGain(),i=this.ctx.createWaveShaper(),s=this.ctx.createGain();return e.gain.value=t,i.curve=this.curve,s.gain.value=.6,e.connect(i).connect(s),Object.assign(e,{connect:r=>s.connect(r)})}build(t){const e=this.ctx,i=Yl[t]??Yl.stunt,s=e.createGain(),r=[];s.gain.value=0,s.connect(this.hull);const a=(N=0)=>{const q=e.createGain();return q.gain.value=N,q},o=(N,q,X=.5)=>{const Q=e.createBiquadFilter();return Q.type=N,Q.frequency.value=q,Q.Q.value=X,Q},l=(N,q)=>{const X=new Float32Array(N+1),Q=new Float32Array(N+1);for(let vt=1;vt<=N;vt++){const Dt=q(vt),_t=Math.random()*6.283;X[vt]=Dt*Math.cos(_t),Q[vt]=Dt*Math.sin(_t)}const ft=e.createOscillator();return ft.setPeriodicWave(e.createPeriodicWave(X,Q)),ft.start(),r.push(ft),ft},c=N=>{const q=this.loop(N);return r.push(q),q},h=e.currentTime,u=(N,q,X,Q=.06)=>N.setTargetAtTime(q,X,X<=h?5e-4:Q);if(i.kind==="piston"){const N=i.cylinders,q=l(N*9,pt=>pt%N===0?(pt/N)**-.75:.2*Math.random()*(pt/N+.4)**-.6),X=l(N*9,pt=>pt%N===0?.6*(pt/N)**-.8:.16*Math.random()),Q=o("lowpass",900),ft=this.bent(1.5),vt=a(.5);q.connect(ft),X.connect(ft),ft.connect(Q),Q.connect(vt).connect(s);const Dt=l(14,pt=>pt**-.6),_t=a(),K=a(.35),tt=c(this.white),dt=o("bandpass",700),Ct=a();return Dt.connect(_t).connect(s),Dt.connect(a(.6)).connect(K.gain),tt.connect(dt).connect(K).connect(Ct).connect(s),{craft:t,out:s,stop:()=>r.forEach(pt=>pt.stop()),set:(pt,Gt,Qt)=>{const U=(.62+.3*this.spool+.08*Math.min(1.5,pt.brisk))*Gt,te=i.turns/2*U,Ft=i.prop*i.blades*U;u(q.frequency,te,Qt),u(X.frequency,te*1.006,Qt),u(Dt.frequency,Ft,Qt),u(Q.frequency,350+i.bright*this.spool**1.3,Qt),u(vt.gain,.2+.42*this.spool,Qt),u(_t.gain,.12+.2*this.spool,Qt),u(dt.frequency,500+700*this.spool,Qt),u(Ct.gain,.1+.3*this.spool,Qt),u(s.gain,.3*i.loud,Qt)}}}const f=i.kind==="jet",p=c(this.white),g=o("lowpass",500,.3),v=a(),m=c(this.brown),d=this.bent(2),y=a(),x=c(this.white),_=o("bandpass",2600,.6),w=a();p.connect(g).connect(v).connect(s),m.connect(d),d.connect(y),y.connect(s),x.connect(_).connect(w).connect(s);const E=l(48,N=>(.3+Math.random())*N**(f?-.9:-.45)),T=o("lowpass",f?1400:1100),R=a();E.connect(T).connect(R).connect(s);const b=e.createOscillator(),M=e.createOscillator(),C=a();b.connect(C),M.connect(C),C.connect(s),b.start(),M.start(),r.push(b,M);const P=c(this.brown),I=this.bent(3.2),O=a(),B=c(this.spit),F=o("bandpass",900,.35),z=a();return P.connect(I),I.connect(O),O.connect(s),B.connect(F).connect(z).connect(s),{craft:t,out:s,stop:()=>r.forEach(N=>N.stop()),set:(N,q,X)=>{const Q=this.spool,ft=(.55+.45*Q)*q;u(g.frequency,(f?420+1500*Q*Q:260+800*Q*Q)*q,X),u(v.gain,.08+.55*Q*Q,X),u(y.gain,.1+.26*Q,X),u(_.frequency,2600*q,X),u(w.gain,.02+(f?.12:.05)*Q,X),u(E.frequency,i.shaft*ft,X),u(R.gain,f?.035+.03*Q:.12+.2*Q*Q,X),u(b.frequency,i.whine*ft,X),u(M.frequency,i.whine*1.013*ft,X),u(C.gain,(f?.014:.01)*(.5+Q),X),u(O.gain,.42*N.burn,X,.12),u(z.gain,2.6*N.burn,X,.12);for(const vt of[p,m,P,B])u(vt.playbackRate,Math.max(.4,Math.min(2.4,q)),X);u(s.gain,.3*i.loud,X)}}}frame(t,e){const i=this.ctx,s=i.currentTime,r=(p,g,v=.06)=>p.setTargetAtTime(g,s,v);if(this.steps){const p=performance.now();do{const g=this.steps.next();if(g.done){this.steps=null,Us.made=g.value,this.took(g.value);break}}while(performance.now()-p<3)}if(this.engine?.craft!==t.craft){const p=this.engine;p&&(p.out.gain.setTargetAtTime(0,s,.08),setTimeout(()=>{p.stop(),p.out.disconnect()},700)),this.engine=this.build(t.craft),this.spool=t.power,this.mach=t.mach}this.spool+=(t.power-this.spool)*(1-Math.exp(-e/.35));const a=Math.max(.55,Math.min(2,Kl/(Kl-Math.max(-260,Math.min(165,t.closing))))),o=Math.max(1,t.far/Math.max(1,t.near)),l=t.still?0:1;this.engine.set(t,a,s),r(this.hull.gain,l*(t.inside?.7:1.15/(.15+o**1.15*.85)),t.still?.12:.05),r(this.mouth.frequency,t.inside?1100:Math.max(300,17e3/(1+(t.far-t.near)/500*(t.far>t.near?1:0))),.1),r(this.side.pan,Math.max(-.8,Math.min(.8,t.pan)),.05);const c=Math.min(2,t.brisk),h=o<4?1/o:.1;r(this.wind.f.frequency,260+t.speed*3.6),r(this.wind.g.gain,l*h*(t.inside?.24:.13)*c**1.8),r(this.wind.hiss.frequency,2500+t.speed*6),r(this.wind.hg.gain,l*h*.035*c**2.4);const u=Math.max(0,Math.min(1,(t.edge-.72)/.28)),f=Math.max(0,Math.min(1,(Math.abs(t.g)-3)/6));if(r(this.shake.g.gain,l*h*(.34*u+.24*f)),r(this.shake.lfo.frequency,9+7*u),this.warnings(t,u,l,s),this.shooting(t,l*h,s),l&&this.mach&&(t.mach-1)*(this.mach-1)<0&&Math.abs(t.mach-this.mach)<.2)for(const p of[0,.11])this.thump(s+p,70,26,.5,.9);this.mach=t.mach}shooting(t,e,i){const s=this.ctx,r=t.gun?t.fire??0:0,a=t.gun;if(!r&&!this.gun)return;if(a&&r&&this.gun?.rpm!==a.rpm){this.gun?.s.stop();const l=s.sampleRate,c=Math.max(2,Math.round(a.rpm/60)),h=Math.round(c/(a.rpm/60)*l),u=s.createBuffer(1,h,l),f=u.getChannelData(0),p=Math.cbrt(a.bite);let g=0;for(let _=0;_<c;_++){const w=Math.round((_+(Math.random()-.5)*.06)*h/c),E=ao(.16),T=150/(.6+p)*ao(.06),R=Math.round(l*(.03+.05*p));let b=0;for(let M=0;M<R;M++){const C=M/l;b+=(Math.random()*2-1-b)*(.95-.45*p),f[(w+M+h)%h]+=E*Math.min(1,M/12)*(b*Math.exp(-C/(.005+.008*p))+.22*Math.sin(6.283*T*C*(1-C*3))*Math.exp(-C/(.01+.014*p)))}}for(const _ of f)g=Math.max(g,Math.abs(_));for(let _=0;_<h;_++)f[_]/=g;const v=s.createBufferSource(),m=this.bent(1.6),d=s.createBiquadFilter(),y=s.createGain(),x=s.createGain();v.buffer=u,v.loop=!0,d.type="lowpass",y.gain.value=0,x.gain.value=.35,v.connect(m),m.connect(d),d.connect(y).connect(this.fx),y.connect(x).connect(this.wet),v.start(),this.gun={rpm:a.rpm,s:v,g:y,f:d}}const o=this.gun;o.s.playbackRate.setTargetAtTime(Math.max(.3,r),i,.02),o.f.frequency.setTargetAtTime(t.inside?2600:9e3,i,.05),o.g.gain.setTargetAtTime(r*e*.95,i,r?.008:.012),this.firing=r?i:this.firing,!r&&i>this.firing+2&&(o.s.stop(),this.gun=null)}warnings(t,e,i,s){const r=Yl[t.craft]?.kind??"piston",a=this.horn,o=(c,h,u)=>{a.a.frequency.setTargetAtTime(c,s,.03),a.b.frequency.setTargetAtTime(h,s,.03),a.f.frequency.setTargetAtTime(u,s,.03)},l=i&&e>.45;if(r==="piston")o(415*(1+.05*e),421,900),a.g.gain.setTargetAtTime(l?.12*e:0,s,.05);else{const c=r==="fan"?.045:.2-.1*e;o(r==="fan"?95:820,r==="fan"?141:826,r==="fan"?700:1300),l&&s>this.hornAt?(this.hornAt=s+c,a.g.gain.cancelScheduledValues(s),a.g.gain.setValueAtTime(r==="fan"?.3:.1,s),a.g.gain.setValueAtTime(0,s+c*.5)):l||a.g.gain.setTargetAtTime(0,s,.02)}i&&t.warn&&s>this.beeped&&(this.beeped=s+(t.warn>1?.24:.8),this.tone(s,t.warn>1?1180:780,.09,t.warn>1?.13:.08,"square"),t.warn===1&&this.tone(s+.13,780,.09,.08,"square"))}took(t){const e=this.ctx,i=r=>{const a=e.createBuffer(1,r.length,e.sampleRate);return a.copyToChannel(r,0),a};this.bank={rubble:t.rubble.map(i),gravel:t.gravel.map(i),crack:t.crack.map(i),glass:t.glass.map(i),metal:t.metal.map(i)};const s=e.createBuffer(2,t.reverb[0].length,e.sampleRate);t.reverb.forEach((r,a)=>s.copyToChannel(r,a)),this.verb.buffer=s}tone(t,e,i,s,r="sine",a=e,o=this.bus){const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=r,l.frequency.setValueAtTime(e,t),a!==e&&l.frequency.exponentialRampToValueAtTime(a,t+i),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(s,t+.004),c.gain.exponentialRampToValueAtTime(s*.001,t+i),l.connect(c).connect(o),l.start(t),l.stop(t+i+.02)}thump(t,e,i,s,r,a=this.fx){const o=this.ctx.createOscillator(),l=this.ctx.createGain(),c=this.bent(1.6);o.frequency.setValueAtTime(e,t),o.frequency.exponentialRampToValueAtTime(i,t+s),l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(r,t+.006),l.gain.exponentialRampToValueAtTime(r*.001,t+s),o.connect(l).connect(c),c.connect(a),o.start(t),o.stop(t+s+.02)}gust(t,e,i,s,r,a){const o=this.ctx.createBufferSource(),l=this.ctx.createBiquadFilter(),c=this.ctx.createGain();o.buffer=this.white,o.loop=!0,l.type="lowpass",l.frequency.setValueAtTime(e,t),l.frequency.exponentialRampToValueAtTime(i,t+s),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(r,t+Math.min(.02,s*.1)),c.gain.exponentialRampToValueAtTime(r*.001,t+s),o.connect(l).connect(c).connect(a),o.start(t,Math.random()*2),o.stop(t+s+.02)}play(t,e,i,s,r){const a=this.bank?.[t];if(!a)return;const o=this.ctx.createBufferSource(),l=this.ctx.createGain();o.buffer=a[Math.floor(Math.random()*a.length)],o.playbackRate.value=s*ao(.18),l.gain.value=i,o.connect(l).connect(r),o.start(e)}place(t,e,i,s){const r=this.ctx,a=r.currentTime;if(this.ends=this.ends.filter(p=>p>a),this.ends.length>=Vy||t>5e3)return null;const o=a+Math.min(4,t/Kl),l=r.createGain(),c=r.createBiquadFilter(),h=r.createStereoPanner(),u=r.createGain(),f=1/(1+t/220);return this.ends.push(o+i),c.type="lowpass",c.frequency.value=Math.max(350,15e3*f**1.3),h.pan.value=Math.max(-.85,Math.min(.85,e)),l.gain.value=s*f,u.gain.value=Math.min(.9,.25+t/900),l.connect(c).connect(h).connect(this.fx),h.connect(u).connect(this.wet),{out:l,t:o}}hit(t,e,i){const s=Math.min(1.6,i/8),r=this.place(t,e,1.3,.55+.4*s);r&&(this.thump(r.t,120/(.7+s*.5),32,.35+.25*s,.42,r.out),this.gust(r.t,6e3,500,.3+.3*s,.8,r.out),this.play("crack",r.t,1.2,.9,r.out),this.play("glass",r.t+.02,1,.95,r.out),this.play("rubble",r.t+.05,1.5,1/(.8+s*.3),r.out))}land(t,e,i){const s=Math.min(2,i/14),r=this.place(t,e,.9,.3+.4*s);r&&(this.thump(r.t,85/(.8+s*.4),30,.3+.3*s,.4,r.out),this.play(Math.random()<.6?"rubble":"gravel",r.t,1.3,.95/(.8+.4*s),r.out))}fall(t,e){const i=this.place(t,e,5,1.3);if(i){this.tone(i.t,74,1.5,.16,"sawtooth",41,i.out),this.gust(i.t+.5,2600,260,4.4,1,i.out);for(let s=0;s<9;s++){const r=i.t+.3+s*.34*ao(.4);this.play("rubble",r,1.5,.76,i.out),s%3===0&&this.thump(r,80,30,.7,.45,i.out),s%4===1&&this.play("metal",r,.35,.6,i.out)}}}crash(){const t=this.ctx.currentTime,e=this.place(0,0,2,1.25);e&&(this.thump(t,160,30,.9,.6,e.out),this.gust(t,9e3,160,1.5,.9,e.out),this.play("metal",t,.8,.75,e.out),this.play("glass",t+.03,.7,.9,e.out),this.play("metal",t+.16,.5,1.1,e.out),this.play("rubble",t+.1,.9,.8,e.out))}pop(t,e){const i=this.place(t,e,.7,.9);i&&(this.tone(i.t,900,.5,.35,"square",90,i.out),this.gust(i.t,7e3,400,.45,.6,i.out),this.thump(i.t,130,40,.4,.8,i.out))}ring(t){const e=this.ctx.currentTime;if(t)for(const[i,s,r]of[[1046.5,.16,0],[2093,.06,0],[1568,.15,.07],[3136,.05,.07]])this.tone(e+r,i,.55,s);else this.tone(e,220,.35,.22,"triangle",140)}finish(t){const e=this.ctx.currentTime,i={gold:5,silver:4,bronze:3}[t]??2;[523.3,659.3,784,1046.5,1318.5].slice(0,i).forEach((s,r)=>{this.tone(e+r*.12,s,.9,.16,"triangle"),this.tone(e+r*.12,s*2,.6,.05)})}begin(){const t=this.ctx.currentTime;this.tone(t,523.3,.25,.14,"triangle"),this.tone(t+.11,784,.45,.14,"triangle")}earned(){const t=this.ctx.currentTime;[784,987.8,1174.7,1568,1975.5].forEach((e,i)=>this.tone(t+i*.06,e,.8,.09))}}class tl{constructor(t,e){this.volume=t,this.loud=e;const i=()=>{if(!this.ctx){try{this.ctx=new AudioContext({latencyHint:"interactive"}),this.sound=new Us(this.ctx),this.sound.volume=this.volume}catch{return}this.session()}this.ctx.state!=="running"&&!document.hidden&&this.ctx.resume().catch(()=>{})};for(const s of["pointerup","touchend","click","keydown"])window.addEventListener(s,i,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend().catch(()=>{}):this.ctx.resume().catch(()=>{}))})}sound=null;ctx=null;static hasSwitch=typeof navigator<"u"&&"audioSession"in navigator;session(){if(tl.hasSwitch)try{navigator.audioSession.type=this.loud?"playback":"ambient"}catch{}}set(t,e=this.loud){this.volume=t,this.loud=e,this.sound&&(this.sound.volume=t),this.session()}get state(){return this.ctx?.state??"none"}}const oi={name:60,by:24,message:280},fh=2,S0=["race","trace","note"],Wy=1<<20,us=(n,t)=>[...String(n??"").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g," ").trim()].slice(0,t).join("");function eu(n){const t=new TextEncoder().encode(JSON.stringify([S0.indexOf(n.kind),us(n.name,oi.name),us(n.by,oi.by),us(n.message,oi.message),n.dye,n.day,us(n.plane??"stunt",16),n.real?1:0,n.flight?HM(n.limits):0,...n.flight?[]:[n.at.lon,n.at.lat,n.at.alt]])),e=n.flight?rM(n.flight):new Uint8Array(0),i=new Uint8Array(3+t.length+e.length);return i[0]=fh,i[1]=t.length&255,i[2]=t.length>>8,i.set(t,3),i.set(e,3+t.length),w0(i,{level:9})}function qy(n){const t=jh(n,{out:new Uint8Array(Wy)}),e=t[0];if(e!==1&&e!==fh)throw new Error(`post: version ${e}, this game reads ${fh}`);const i=t[1]|t[2]<<8,s=JSON.parse(new TextDecoder().decode(t.subarray(3,3+i))),r=S0[s[0]],a=e===1?6:9;if(!Array.isArray(s)||!r)throw new Error("post: not one");const o=r==="note"?null:aM(t.slice(3+i)),l=(h,u,f)=>{if(typeof h!="number"||!(h>=u&&h<=f))throw new Error("post: a number out of range");return h},c=o?Gn(o,0).at:{lon:l(s[a],-180,180),lat:l(s[a+1],-85,85),alt:l(s[a+2],-1e3,1e5)};return{id:$y(n),kind:r,name:us(s[1],oi.name),by:us(s[2],oi.by),message:us(s[3],oi.message),dye:l(s[4],0,255),day:l(s[5],0,1e6),at:c,flight:o,plane:e===1?"stunt":us(s[6],16)||"stunt",real:e!==1&&s[7]===1,limits:e===1?null:GM(s[8],o)}}function $y(n){let t=0xcbf29ce484222325n;for(const e of n)t=(t^BigInt(e))*0x100000001b3n&0xffffffffffffffffn;return t.toString(36).padStart(13,"0")}const E0="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function Xy(n){let t="";for(let e=0;e<n.length;e+=3){const i=n[e]<<16|(n[e+1]??0)<<8|(n[e+2]??0),s=Math.min(3,n.length-e);for(let r=0;r<=s;r++)t+=E0[i>>18-6*r&63]}return t}function Yy(n){const t=new Uint8Array(Math.floor(n.length*3/4));let e=0,i=0,s=0;for(const r of n){const a=E0.indexOf(r);if(a<0)throw new Error("link: a letter that is not ours");e=(e<<6|a)&16777215,i+=6,i>=8&&(i-=8,t[s++]=e>>i&255)}return t}const T0="Imagery: USGS The National Map; Sentinel-2 cloudless 2016 by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016 & 2017), CC BY 4.0",Wf=[{name:"usgs",most:16,url:(n,t,e)=>`https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/${n}/${e}/${t}`},{name:"s2",most:14,url:(n,t,e)=>`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/${n}/${e}/${t}.jpg`}],Ky=[[-125,24.4,-66.8,49.5],[-170,52,-130,71.5],[-160.5,18.8,-154.7,22.3],[-67.4,17.8,-65.1,18.6]];function jy(n,t,e){const i=2**n,s=zi((t+.5)/i),r=Jn((e+.5)/i);return n>=8&&Ky.some(([a,o,l,c])=>s>a&&s<l&&r>o&&r<c)}class A0{constructor(t,e=0){this.renderer=t,this.from=e;const i=new Vd(new Uint8Array([92,98,86,255]),1,1);i.colorSpace=En,i.needsUpdate=!0,this.grey={key:"grey",tex:i,users:1,z:0,x:0,y:0,at:()=>[0,0,1]}}had=new Map;grey;async get(t,e,i){for(const s of t>=this.from&&jy(t,e,i)?Wf:Wf.slice(1)){const r=Math.max(0,t-s.most),a=await this.one(s,t-r,e>>r,i>>r);if(a)return a.users++,a}return this.grey}one(t,e,i,s){const r=`${t.name}/${e}/${i}/${s}`;let a=this.had.get(r);return a||this.had.set(r,a=(async()=>{for(let o=0;o<3;o++)try{const l=await fetch(t.url(e,i,s));if(l.status===404||l.status===400)return null;if(!l.ok)throw new Error(String(l.status));const c=await createImageBitmap(await l.blob()),h=new fn(c);return h.flipY=!1,h.colorSpace=En,h.wrapS=h.wrapT=ls,h.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),h.minFilter=cs,h.needsUpdate=!0,{key:r,tex:h,users:0,z:e,x:i,y:s,at:(u,f,p)=>{const g=2**(u-e);return[f/g-i,p/g-s,1/g]}}}catch{await new Promise(l=>setTimeout(l,500*(o+1)))}return null})()),a}release(t){t===this.grey||--t.users>0||(t.tex.dispose(),t.tex.image?.close?.(),this.had.delete(t.key))}}const Mi=Math.PI/180,yi=(n,t)=>{const e=Math.cos(t*Mi);return[e*Math.sin(n*Mi),Math.sin(t*Mi),e*Math.cos(n*Mi)]},ha=n=>({lon:Math.atan2(n[0],n[2])/Mi,lat:Math.atan2(n[1],Math.hypot(n[0],n[2]))/Mi}),fs=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Os=n=>{const t=Math.hypot(...n)||1;return[n[0]/t,n[1]/t,n[2]/t]},Ze=(n,t)=>2*Math.asin(Math.min(1,Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2])/2)),dh=n=>((n+180)%360+360)%360-180,qf=1200;class Zy{lon=0;lat=0;h=2e7;w=1;tall=1;cx=.5;cy=.5;freeW=1;freeH=1;f=1;east=[1,0,0];north=[0,1,0];up=[0,0,1];size(t,e,i){this.w=t,this.tall=e,this.cx=i.x+i.w/2,this.cy=i.y+i.h/2,this.freeW=i.w,this.freeH=i.h,this.f=Math.max(t,e)*1.15}set(t){this.lon=dh(t.lon),this.lat=Math.max(-86,Math.min(86,t.lat)),this.h=Math.max(qf,Math.min(this.whole*1.15,t.h));const e=this.lon*Mi,i=this.lat*Mi;this.up=yi(this.lon,this.lat),this.east=[Math.cos(e),0,-Math.sin(e)],this.north=[-Math.sin(i)*Math.sin(e),Math.cos(i),-Math.sin(i)*Math.cos(e)]}get spot(){return{lon:this.lon,lat:this.lat,h:this.h}}get whole(){const t=.45*Math.min(this.freeW,this.freeH);return _e/(t/Math.hypot(t,this.f))-_e}get scale(){return this.h/this.f}see(t){const e=this.h/_e,i=[t[0]-this.up[0],t[1]-this.up[1],t[2]-this.up[2]],s=e-fs(i,this.up),r=fs(t,this.up)>1/(1+e);return{x:this.cx+this.f*fs(i,this.east)/s,y:this.cy-this.f*fs(i,this.north)/s,front:r}}under(t,e){const i=(t-this.cx)/this.f,s=-(e-this.cy)/this.f,r=this.h/_e,a=1+i*i+s*s,o=1+r,l=o*o-a*r*(2+r);if(l<0)return null;const c=r*(2+r)/(o+Math.sqrt(l)),h=r-c;return Os([0,1,2].map(u=>this.up[u]+this.up[u]*h+c*(i*this.east[u]+s*this.north[u])))}drag(t,e){const i=this.scale/_e/Mi,s=Math.max(.15,Math.cos(this.lat*Mi));this.set({lon:this.lon-(e[0]-t[0])*i/s,lat:this.lat+(e[1]-t[1])*i,h:this.h})}zoom(t,e=this.cx,i=this.cy){const s=this.under(e,i);if(this.set({...this.spot,h:this.h*t}),!!s)for(let r=0;r<2;r++){const a=this.see(s);a.front&&Math.hypot(a.x-e,a.y-i)<this.freeW&&this.drag([a.x,a.y],[e,i])}}fit(t,e=qf*2){const i=t.reduce((l,c)=>[l[0]+c[0],l[1]+c[1],l[2]+c[2]],[0,0,0]);if(!t.length||Math.hypot(...i)<1e-6)return{...this.spot,h:this.whole};let s=Os(i);for(let l=0;l<24;l++){const c=t.reduce((h,u)=>Ze(s,u)>Ze(s,h)?u:h);s=Os([s[0]+(c[0]-s[0])/(l+2),s[1]+(c[1]-s[1])/(l+2),s[2]+(c[2]-s[2])/(l+2)])}const r=Math.min(1.2,Math.max(...t.map(l=>Ze(s,l)))),a=.36*Math.min(this.freeW,this.freeH);return{...ha(s),h:Math.max(e,Math.min(this.whole,_e*(this.f*Math.sin(r)/a-(1-Math.cos(r)))))}}}function Jy(n,t,e){const s=yi(n.lon,n.lat),r=yi(t.lon,t.lat),a=Ze(s,r),o=a*_e,l=n.h,c=t.h,h=m=>{if(a<1e-9)return{lon:t.lon,lat:t.lat};if(a>3.1){const _=dh(t.lon-n.lon);return{lon:dh(n.lon+_*m),lat:n.lat+(t.lat-n.lat)*m}}const d=Math.sin(a),y=Math.sin((1-m)*a)/d,x=Math.sin(m*a)/d;return ha(Os([s[0]*y+r[0]*x,s[1]*y+r[1]*x,s[2]*y+r[2]*x]))},u=m=>m*m*(3-2*m),f=(m,d)=>({secs:Math.max(.45,Math.min(2.4,m*.42)),at:y=>{if(y>=1)return{...t};const[x,_]=d(u(Math.max(0,y))*m);return{...h(x),h:Math.min(Math.max(e,l,c),_)}}});if(o<Math.min(l,c)*.02){const m=Math.abs(Math.log(c/l))/1.4,d=c<l?-1:1;return f(m,y=>[m?y/m:1,l*Math.exp(d*1.4*y)])}const p=1.4**4*o*o,g=-Math.asinh((c*c-l*l+p)/(2*l*1.4*1.4*o)),v=-Math.asinh((c*c-l*l-p)/(2*c*1.4*1.4*o));return f((v-g)/1.4,m=>[Math.max(0,Math.min(1,l/(1.4*1.4)*(Math.cosh(g)*Math.tanh(1.4*m+g)-Math.sinh(g))/o)),l*Math.cosh(g)/Math.cosh(1.4*m+g)])}function Qy(n,t){const e=new Int32Array(n.length),i=new Map,s=Math.max(t,1e-9),r=(a,o,l)=>`${a},${o},${l}`;return n.forEach((a,o)=>{const[l,c,h]=a.map(p=>Math.floor(p/s));let u=-1,f=t;for(let p=-1;p<=1;p++)for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++)for(const m of i.get(r(l+p,c+g,h+v))??[]){const d=Ze(a,n[m]);d<f&&(f=d,u=m)}if(e[o]=u<0?o:u,u<0){const p=r(l,c,h),g=i.get(p);g?g.push(o):i.set(p,[o])}}),e}function t2(n,t,e){let i=1/0;for(let s=2;s<e.length;s+=2){const r=e[s-2],a=e[s-1],o=e[s]-r,l=e[s+1]-a,c=Math.max(0,Math.min(1,((n-r)*o+(t-a)*l)/(o*o+l*l||1)));i=Math.min(i,Math.hypot(n-r-o*c,t-a-l*c))}return i}const $f=150,e2=10,n2=16,Xf=[.065,.122,.23],i2=[1,1,1],s2=oe+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal; in vec2 uv; out vec2 vU; out vec3 vN;
void main() { vU = uv; vN = normal; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }`,r2=oe+`
uniform sampler2D uMap; uniform vec3 uPart, uFlat, uUp; uniform float uA, uHas, uHigh; in vec2 vU; in vec3 vN; out vec4 o;
void main() {
  vec3 c = uFlat; if (uHas > 0.5) { c = texture(uMap, clamp(uPart.xy + vU * uPart.z, 0.002, 0.998)).rgb; c = mix(12.92 * c, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
  c = pow(c, vec3(0.88)); c *= 1.0 - 0.14 * c * c; vec3 n = normalize(vN), v = normalize(uUp * (1.0 + uHigh) - n); float rim = 1.0 - max(dot(n, v), 0.0);
  c = mix(c, vec3(0.42, 0.66, 0.95), (0.06 + 0.6 * pow(rim, 3.0)) * smoothstep(0.02, 0.6, uHigh));
  o = vec4(c, uA);
}`,a2=oe+`
uniform vec3 uUp, uEast, uNorth; uniform vec4 uLens; uniform float uHigh; out vec4 o;
float h31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
void main() {
  vec2 a = vec2(gl_FragCoord.x - uLens.x, gl_FragCoord.y - uLens.y) / uLens.z; vec3 d = normalize(a.x * uEast + a.y * uNorth - uUp);
  float off = length(cross(uUp * (1.0 + uHigh), d)); vec3 c = mix(vec3(0.02, 0.035, 0.08), vec3(0.05, 0.1, 0.2), exp(-max(off - 1.0, 0.0) * 2.5));
  c += vec3(0.32, 0.6, 1.0) * 0.75 * exp(-max(off - 1.0, 0.0) * 42.0);
  vec3 g = d * 90.0, n = floor(g); float s = h31(n + 200.0); c += step(0.988, s) * smoothstep(0.22, 0.0, length(fract(g) - 0.5)) * (0.35 + 0.65 * h31(n + 71.0));
  o = vec4(c, 1.0);
}`;class o2{scene=new jc;camera=new On;images;pieces=new Map;under=[];sky;asking=0;tick=0;gone=!1;slack=1;busy=!0;constructor(t){this.images=new A0(t,13),this.camera.matrixAutoUpdate=!1,this.sky=new pn({glslVersion:Ke,vertexShader:oe+"in vec3 position; void main() { gl_Position = vec4(position.xy, 0.5, 1.0); }",fragmentShader:a2,depthTest:!1,depthWrite:!1,uniforms:{uUp:{value:new V},uEast:{value:new V},uNorth:{value:new V},uLens:{value:new ue},uHigh:{value:1}}});const e=new ae(new Vr(2,2),this.sky);e.renderOrder=-10,e.frustumCulled=!1,this.scene.add(e);for(const[i,s,r]of[[-90,-84.9,i2],[-85.1,90,Xf]]){const a=Yf(-180,180,l=>i+(s-i)*l,64,48,[0,0,0]),o=new ae(a,this.material(r));o.renderOrder=-5,o.frustumCulled=!1,this.under.push(o),this.scene.add(o)}}material(t,e,i=0,s=0,r=0){return new pn({glslVersion:Ke,vertexShader:s2,fragmentShader:r2,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uMap:{value:e?.tex??null},uHas:{value:e?1:0},uPart:{value:new V(...e?.at(i,s,r)??[0,0,1])},uFlat:{value:new V(...t)},uUp:{value:new V},uA:{value:1},uHigh:{value:1}}})}piece(t,e,i){const s=`${t}/${e}/${i}`,r=this.pieces.get(s);if(r)return r;const a=2**t,o=zi(e/a),l=zi((e+1)/a),c=Jn(i/a),h=Jn((i+1)/a),u=yi((o+l)/2,(c+h)/2),f={key:s,z:t,x:e,y:i,mid:u,round:t<2?Math.PI:Math.max(...[[o,c],[l,c],[o,h],[l,h]].map(([p,g])=>Ze(u,yi(p,g)))),mesh:null,mat:null,image:null,a:0,seen:0,asked:!1};return this.pieces.set(s,f),f}wanted(t,e){const i=[],s=t.h/_e,r=Math.acos(1/(1+s)),a=[t.up[0]*(1+s),t.up[1]*(1+s),t.up[2]*(1+s)],o=c=>{if(Ze(c.mid,t.up)-c.round>r)return!1;if(c.round>.7)return!0;const h=[c.mid[0]-t.up[0],c.mid[1]-t.up[1],c.mid[2]-t.up[2]],u=fs(h,t.east)*t.f,f=fs(h,t.north)*t.f,p=s-fs(h,t.up);return u+t.cx*p>-c.round*Math.hypot(t.f,t.cx)&&(t.w-t.cx)*p-u>-c.round*Math.hypot(t.f,t.w-t.cx)&&t.cy*p-f>-c.round*Math.hypot(t.f,t.cy)&&f+(t.tall-t.cy)*p>-c.round*Math.hypot(t.f,t.tall-t.cy)},l=(c,h,u)=>{const f=this.piece(c,h,u);if(!o(f))return;const p=[a[0]-f.mid[0],a[1]-f.mid[1],a[2]-f.mid[2]],g=Math.hypot(...p),v=c<3?1:Math.max(.3,Math.min(1,fs(f.mid,p)/g+f.round)),m=2*Math.PI*Math.sqrt(1-Math.min(.999,f.mid[1]**2))/2**c/256,d=t.f*e*m*v/Math.max(s,g-f.round);if(c<2||c<n2&&d>1.9*this.slack)for(let y=0;y<4;y++)l(c+1,h*2+(y&1),u*2+(y>>1));else i.push(f)};return l(0,0,0),i}ask(t){t.asked=!0,this.asking++,this.images.get(t.z,t.x,t.y).then(e=>{if(this.asking--,this.busy=!0,this.gone){this.images.release(e);return}const i=2**t.z,s=Math.max(8,64>>t.z),r=t.y/i,a=t.mat=this.material(Xf,e,t.z,t.x,t.y);t.image=e,t.mesh=new ae(Yf(zi(t.x/i),zi((t.x+1)/i),o=>Jn(r+(1-o)/i),s,s,t.mid),a),t.mesh.renderOrder=t.z,t.mesh.frustumCulled=!1,t.mesh.visible=!1,this.scene.add(t.mesh)})}drop(t){t.mesh&&(this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mat.dispose(),this.images.release(t.image)),this.pieces.delete(t.key)}update(t,e,i){const s=++this.tick,r=this.wanted(t,e);this.slack=Math.max(1,Math.min(4,this.slack*(r.length>90?1.1:r.length<60?.97:1)));const a=new Set(r),o=new Set,l=(m,d)=>{for(let y=m.z-1,x=m.x>>1,_=m.y>>1;y>=0;y--,x>>=1,_>>=1){const w=this.pieces.get(`${y}/${x}/${_}`);if(w&&d(w))return}};this.busy=!1;const c=r.filter(m=>!m.asked).sort((m,d)=>m.z-d.z||Ze(m.mid,t.up)-Ze(d.mid,t.up));for(const m of c){if(this.asking>=e2)break;this.ask(m)}this.asking&&(this.busy=!0);for(const m of r)m.seen=s,(!m.mesh||m.a<1)&&l(m,d=>d.mesh?(o.add(d),d.seen=s,d.a>=1):!1);for(const m of this.pieces.values()){if(!m.mesh){!m.asked&&s-m.seen>2&&this.pieces.delete(m.key);continue}let d=a.has(m)||o.has(m)?1:0,y=d===1;if(!y){let x=null;l(m,w=>a.has(w)?(x=w,!0):!1);const _=x;_&&(d=_.mesh&&_.a>=1?0:1,y=m.a>0)}y&&m.a!==d&&(m.a=d>m.a?Math.min(1,m.a+i*4):Math.max(0,m.a-i*4),this.busy=!0),m.mesh.visible!==y&&(m.mesh.visible=y),y&&(m.seen=s,m.mat.uniforms.uA.value=m.a,this.put(m.mesh,m.mid,t))}const h=[...this.pieces.values()].filter(m=>m.mesh);if(h.length>$f){h.sort((m,d)=>m.seen-d.seen);for(const m of h.slice(0,h.length-$f))m.seen<s&&this.drop(m)}for(const m of this.under)this.put(m,[0,0,0],t);const u=this.sky.uniforms;u.uUp.value.set(...t.up),u.uEast.value.set(...t.east),u.uNorth.value.set(...t.north),u.uHigh.value=t.h/_e,u.uLens.value.set(t.cx*e,(t.tall-t.cy)*e,t.f*e,0);const f=this.camera,p=Math.max(50,t.h*.05),g=t.h+2.2*_e,v=p/t.f;return f.projectionMatrix.makePerspective(-t.cx*v,(t.w-t.cx)*v,t.cy*v,-(t.tall-t.cy)*v,p,g),f.projectionMatrixInverse.copy(f.projectionMatrix).invert(),f.matrix.makeBasis(jl(t.east),jl(t.north),jl(t.up)),f.matrixWorld.copy(f.matrix),f.matrixWorldInverse.copy(f.matrix).invert(),this.busy}put(t,e,i){const s=i.h/_e;t.position.set((e[0]-i.up[0]-i.up[0]*s)*_e,(e[1]-i.up[1]-i.up[1]*s)*_e,(e[2]-i.up[2]-i.up[2]*s)*_e);const r=t.material.uniforms;r.uUp.value.set(...i.up),r.uHigh.value=s}get count(){let t=0;for(const e of this.pieces.values())e.mesh&&t++;return t}dispose(){this.gone=!0;for(const t of[...this.pieces.values()])this.drop(t);for(const t of this.under)t.geometry.dispose(),t.material.dispose();this.sky.dispose()}}const jl=n=>new V(...n);function Yf(n,t,e,i,s,r){const a=(i+1)*(s+1),o=new Float32Array(a*3),l=new Float32Array(a*3),c=new Float32Array(a*2),h=[];for(let f=0,p=0;f<=s;f++)for(let g=0;g<=i;g++,p++){const v=Os(yi(n+(t-n)*g/i,e(f/s)));for(let m=0;m<3;m++)o[p*3+m]=(v[m]-r[m])*_e,l[p*3+m]=v[m];c[p*2]=g/i,c[p*2+1]=1-f/s,f<s&&g<i&&h.push(p,p+1,p+i+2,p,p+i+2,p+i+1)}const u=new Fe;return u.setAttribute("position",new ne(o,3)),u.setAttribute("normal",new ne(l,3)),u.setAttribute("uv",new ne(c,2)),u.setIndex(h),u}const oo={all:{name:"All",keep:()=>!0},new:{name:"Not flown",keep:(n,t)=>n.course?!t:!n.found},mine:{name:"Yours",keep:n=>n.mine},notes:{name:"Notes",keep:n=>!n.course}},Zl=n=>n.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),ss="#0d1b33",ta="#fffaf0",ea="#ffc42e",l2=8,c2=40,h2='600 13px "Avenir Next","Futura","Century Gothic","Trebuchet MS",system-ui,sans-serif',Kf=(n,t,e)=>{const i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},lo=n=>n.post.name||(n.found||n.mine?n.post.message:"")||"A note, not found yet";class u2{constructor(t,e,i,s={}){this.root=t,this.renderer=e,this.do_=i,t.innerHTML=`<canvas id="atlas"></canvas><header><h2>Trails</h2><div id="sift" role="group" aria-label="Show"></div><button id="shut" aria-label="Close the map">✕</button></header>
      <div id="zoom"><button data-z="in" aria-label="Nearer">+</button><button data-z="out" aria-label="Further">−</button><button data-z="all" aria-label="The whole Earth"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg></button>${i.you()?'<button data-z="you" aria-label="Where you are"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l7 19-7-4-7 4z"/></svg></button>':""}</div><aside id="seen"></aside>`,t.hidden=!1,this.sky=t.querySelector("#atlas"),this.ctx=this.sky.getContext("2d"),this.list=t.querySelector("#seen"),this.ball=new o2(e);const r=(c,h,u,f)=>{c.addEventListener(h,u,f),this.off.push(()=>c.removeEventListener(h,u,f))};r(window,"resize",()=>this.size()),r(document,"visibilitychange",()=>this.touch()),r(t.querySelector("#shut"),"click",()=>this.do_.back());for(const c of t.querySelectorAll("[data-z]"))c.onclick=()=>this.press(c.dataset.z);const a=this.sky;r(a,"pointerdown",c=>{try{a.setPointerCapture(c.pointerId)}catch{}this.held.size||(this.went=0),this.held.set(c.pointerId,[c.clientX,c.clientY]),this.trip=null,this.slide=[0,0]}),r(a,"pointermove",c=>this.move(c)),r(a,"pointerup",c=>this.lift(c,!0)),r(a,"pointercancel",c=>this.lift(c,!1)),r(a,"lostpointercapture",c=>this.lift(c,!1)),r(a,"wheel",c=>{c.preventDefault(),this.trip=null,this.orb.zoom(Math.exp(Math.max(-.5,Math.min(.5,c.deltaY*(c.deltaMode?30:1)*(c.ctrlKey?.01:.0016)))),c.clientX,c.clientY),this.touch()},{passive:!1}),this.reload(),this.size();const o=i.you()?.at??null,l=this.marks.find(c=>c.id===s.to);this.orb.set(s.from??{lon:o?.lon??-30,lat:(o?.lat??40)*.75,h:this.orb.whole}),l?(this.chosen=l.id,this.go(this.orb.fit(l.line?Jf(l):[l.own],4e3))):s.from&&this.go({lon:s.from.lon,lat:s.from.lat*.75,h:this.orb.whole})}orb=new Zy;ball;ctx;sky;list;marks=[];filter="all";chosen=null;pin=null;level=-99;trip=null;slide=[0,0];dirty=!0;still=0;listed="";closed=!1;held=new Map;went=0;tapped=null;off=[];ratio=2;touch(){this.dirty=!0,this.still=0}reload(){const t=new Map(this.marks.map(e=>[e.id,e]));this.marks=[...this.do_.all()].sort((e,i)=>Number(i.mine)-Number(e.mine)||(e.post.id<i.post.id?-1:1)).map((e,i)=>{const s=e.post.id,r=t.get(s);if(r)return r.t=e,r.lead=i,r;const a=yi(e.post.at.lon,e.post.at.lat),o=e.post.flight;let l=null,c=a,h=0;if(o){const u=Math.min(o.n,700);l=new Float64Array(u*3);for(let p=0;p<u;p++){const g=Math.round(p*(o.n-1)/Math.max(1,u-1));l.set(yi(o.lon[g],o.lat[g]),p*3)}const f=[0,0,0];for(let p=0;p<l.length;p++)f[p%3]+=l[p];c=Os(f);for(let p=0;p<u;p++)h=Math.max(h,Ze(c,[l[p*3],l[p*3+1],l[p*3+2]]))}return{id:s,t:e,own:a,now:a,lead:i,line:l,mid:c,wide:h,long:o?nM(o):0,on:0,dot:0,name:0,n:1,px:l&&new Float64Array(l.length/3*2),at:{x:0,y:0,front:!1}}}),this.chosen&&!this.marks.some(e=>e.id===this.chosen)&&(this.chosen=null),this.level=-99,this.listed="",this.sift(),this.touch()}kept(t){return oo[this.filter].keep(t.t,this.do_.best(t.id))}sift(){const t=this.root.querySelector("#sift");t.innerHTML=Object.keys(oo).map(e=>{const i=this.marks.filter(s=>oo[e].keep(s.t,this.do_.best(s.id))).length;return`<button data-f="${e}" aria-pressed="${e===this.filter}">${oo[e].name} <i>${i}</i></button>`}).join("");for(const e of t.querySelectorAll("button"))e.onclick=()=>{this.filter=e.dataset.f,this.chosen=this.pin=null,this.level=-99,this.listed="",this.sift(),this.touch(),t.querySelector(`[data-f="${this.filter}"]`)?.focus({preventScroll:!0})}}size(){const t=innerWidth,e=innerHeight,i=t>=700,s=this.list.getBoundingClientRect(),r=this.root.querySelector("header").getBoundingClientRect().bottom;this.shut=[...this.root.querySelectorAll("#zoom button, header, #seen")].map(l=>{const c=l.getBoundingClientRect();return[c.left-4,c.top,c.right,c.bottom]}),this.ratio=this.renderer.getPixelRatio();const a=Math.min(devicePixelRatio,3);this.sky.width=Math.round(t*a),this.sky.height=Math.round(e*a);const o=this.orb.h/this.orb.whole;this.orb.size(t,e,i?{x:s.right,y:0,w:t-s.right,h:e}:{x:0,y:r,w:t,h:Math.max(120,s.top-r)}),this.orb.set({...this.orb.spot,h:Number.isFinite(o)&&o>.6?o*this.orb.whole:this.orb.h}),this.touch()}go(t,e=null){this.slide=[0,0],this.trip={v:Jy(this.orb.spot,t,this.orb.whole),t:0,then:e},this.touch()}press(t){const e=this.orb,i=this.trip?this.trip.v.at(1):e.spot;if(t==="in"||t==="out")this.go({...i,h:Math.max(1200,Math.min(e.whole,i.h*(t==="in"?.4:2.5)))});else if(t==="all")this.chosen=this.pin=null,this.listed="",this.go({lon:i.lon,lat:i.lat*.6,h:e.whole});else{const s=this.do_.you();s&&this.go({lon:s.at.lon,lat:s.at.lat,h:12e3})}}key(t){const e=this.orb,i=this.trip?this.trip.v.at(1):e.spot,s=Math.min(e.freeW,e.freeH)*.3*i.h/e.f/_e/(Math.PI/180),r=Math.max(.15,Math.cos(i.lat*Math.PI/180));if(t==="Escape"||t==="KeyO")this.do_.back();else if(t==="Equal"||t==="NumpadAdd")this.press("in");else if(t==="Minus"||t==="NumpadSubtract")this.press("out");else if(t==="Digit0"||t==="Home")this.press("all");else if(/^Arrow/.test(t))this.go({lon:i.lon+(t==="ArrowRight"?s:t==="ArrowLeft"?-s:0)/r,lat:Math.max(-85,Math.min(85,i.lat+(t==="ArrowUp"?s:t==="ArrowDown"?-s:0))),h:i.h});else return!1;return!0}move(t){const e=this.held.get(t.pointerId);if(!e)return;const i=[t.clientX,t.clientY],s=[i[0]-e[0],i[1]-e[1]];if(this.held.size===1){if(this.went+=Math.hypot(...s),this.went>6){this.orb.drag(e,i);const r=Math.max(.004,(t.timeStamp-(this.moved_??0))/1e3);this.slide=[this.slide[0]*.5+s[0]/r*.5,this.slide[1]*.5+s[1]/r*.5]}}else{const r=[...this.held].find(([l])=>l!==t.pointerId)[1],a=Math.hypot(e[0]-r[0],e[1]-r[1]),o=Math.hypot(i[0]-r[0],i[1]-r[1]);this.went=99,this.orb.drag([(e[0]+r[0])/2,(e[1]+r[1])/2],[(i[0]+r[0])/2,(i[1]+r[1])/2]),this.orb.zoom(Math.max(20,a)/Math.max(20,o),(i[0]+r[0])/2,(i[1]+r[1])/2),this.slide=[0,0]}this.moved_=t.timeStamp,this.held.set(t.pointerId,i),this.touch()}moved_=null;lift(t,e){if(!this.held.delete(t.pointerId)||((t.timeStamp-(this.moved_??0)>60||this.held.size)&&(this.slide=[0,0]),!e||this.held.size||this.went>6))return;const i=t.clientX,s=t.clientY,r=this.tapped;if(this.tapped={t:t.timeStamp,x:i,y:s},r&&t.timeStamp-r.t<320&&Math.hypot(i-r.x,s-r.y)<30){this.tapped=null,this.pin=null,this.listed="";const a=this.orb.under(i,s);a&&this.go({...ha(a),h:Math.max(1200,this.orb.h*.35)});return}this.tap(i,s)}tap(t,e){let i=null,s=26;this.pin=null;for(const r of this.marks)if(r.on>.5&&r.dot>.5&&r.at.front){const a=Math.hypot(r.at.x-t,r.at.y-e);a<s&&(s=a,i=r)}if(!i){s=16;for(const r of this.marks)if(r.px&&r.on>.5&&this.big(r)>.5){const a=t2(t,e,r.px);a<s&&(s=a,i=r)}}if(i){const r=this.marks.filter(a=>this.marks[a.lead]===i&&this.kept(a));r.length>1&&this.apart_(r)?(this.chosen=null,this.listed="",this.go(this.orb.fit(r.map(a=>a.own)))):this.pick(i.id);return}this.chosen=null,this.pin=this.orb.under(t,e),this.level=-99,this.listed="",this.still=9,this.dirty=!0}apart_(t){return Math.max(...t.map(e=>Ze(t[0].own,e.own)))*_e>60}pick(t,e=!0){const i=this.marks.find(s=>s.id===t);i&&(this.chosen=t,this.pin=null,this.level=-99,this.listed="",e&&this.go(this.orb.fit(i.line?Jf(i):[i.own],4e3)),this.still=9,this.touch(),this.still=9)}write(){const t=this.orb,e=innerWidth>=700,i=this.marks.filter(m=>this.kept(m)),s=this.do_.you(),r=i.filter(m=>{const d=t.see(m.own);return d.front&&Math.abs(d.x-t.cx)<t.freeW/2&&Math.abs(d.y-t.cy)<t.freeH/2}),a=m=>m.id===this.chosen?-1:Ze(m.own,t.up);r.sort((m,d)=>a(m)-a(d));const o=this.marks.find(m=>m.id===this.chosen);o&&!r.includes(o)&&r.unshift(o);const l=r.slice(0,40),c=`${this.filter}|${this.chosen}|${this.pin?this.pin.join():""}|${l.map(m=>m.id).join()}|${r.length}|${e}|${r.length?"":i.length}`;if(c===this.listed)return;this.listed=c;const h=m=>{const{post:d,course:y}=m.t,x=this.do_.best(m.id),_=m.id===this.chosen,w=Ms(d.plane).name,E=y&&x?y.medal(x):null,T=y?`${_o(m.long)} · ${this.do_.clock(y.par)} · ${d.kind}`:`A note, ${Ye(d.at.alt,10)} up`,R=d.limits?[d.limits.rings.length?`${d.limits.rings.length} rings`:"",d.limits.ceiling!==null?"a ceiling":"",d.limits.deck!==null?"a hard deck":""].filter(Boolean).join(", "):"";return`<li${_?' class="open"':""}><button class="row_" data-pick="${m.id}" aria-expanded="${_}"><i style="background:${y?Jo(un[d.dye]?d.dye:0):`radial-gradient(circle at 50%,${ss} 1.7px,#0000 2.2px) 0 0/7px 26px repeat-x,${ea}`}"></i><span><b>${Zl(lo(m.t))}</b><small>${Zl(d.by||"someone")} · ${T}${x?` · <em class="${E}">your best ${this.do_.clock(x.seconds)}${E&&E!=="done"?`, ${E}`:""}</em>`:""}</small></span></button>${_?`<p>${[y?`Flown in the ${w}${d.real?", for real":""}`:"",R,s?`${_o(Ze(m.own,yi(s.at.lon,s.at.lat))*_e)} from you`:""].filter(Boolean).join(" · ")}</p><div class="acts"><button class="main" data-fly="${m.id}">${y?"Fly it":"Go there"}</button>${y?`<button data-watch="${m.id}">Watch</button>`:""}<button data-share="${m.id}">Share</button>${m.t.mine?`<button data-drop="${m.id}">Delete</button>`:""}</div>`:""}</li>`},u=m=>{const d=m.filter(x=>!x.t.course).length,y=m.length-d;return[y?`${y} ribbon${y===1?"":"s"}`:"",d?`${d} note${d===1?"":"s"}`:""].filter(Boolean).join(" and ")},f=r.length?null:i.reduce((m,d)=>!m||Ze(d.own,t.up)<Ze(m.own,t.up)?d:m,null),p=this.pin?ha(this.pin):null;this.list.innerHTML=`${p?`<div class="spot"><p><b>${Math.abs(p.lat).toFixed(2)}° ${p.lat<0?"S":"N"}, ${Math.abs(p.lon).toFixed(2)}° ${p.lon<0?"W":"E"}</b></p><button class="main" id="there">Fly from here</button></div>`:""}<h3>${r.length?`${u(r)} in view`:i.length?"Nothing in view":"Nothing to show"}</h3>${f?`<p>The nearest is <button class="to" data-pick="${f.id}">${Zl(lo(f.t))}</button>, ${_o(Ze(f.own,t.up)*_e)} away.</p>`:""}${i.length?"":`<p>${this.filter==="mine"?"You have kept none yet. Fly something, then press CON.":this.filter==="notes"?"No notes yet. Press YELL in the air to leave one.":"You have flown everything there is."}</p>`}<ul>${l.map(h).join("")}</ul>${r.length>40?`<p>And ${r.length-40} more. Go nearer to see them.</p>`:""}<p class="fine">The game’s own, yours, and those sent to you by link. Nobody else’s show up here yet.</p>`,(this.chosen||p)&&(this.list.scrollTop=0);const g=(m,d)=>this.list.querySelectorAll(`[data-${m}]`).forEach(y=>{y.onclick=()=>d(y.dataset[m],y)});g("pick",m=>{m===this.chosen?(this.chosen=null,this.level=-99,this.listed="",this.write(),this.touch()):this.pick(m),this.write(),this.list.querySelector(`[data-pick="${m}"]`)?.focus({preventScroll:!0})}),g("fly",m=>this.dive(m,()=>this.do_.fly(m))),g("watch",m=>this.dive(m,()=>this.do_.watch(m))),g("share",m=>this.do_.share(m)),g("drop",(m,d)=>{d.dataset.sure?(this.do_.drop(m),this.reload(),this.write()):(d.dataset.sure="1",d.textContent="Delete for good")});const v=this.list.querySelector("#there");v&&p&&(v.onclick=()=>this.go({...p,h:Math.min(this.orb.h,9e3)},()=>this.do_.from(p)))}dive(t,e){const i=this.marks.find(r=>r.id===t);if(!i)return;const s=ha(i.own);this.go({...s,h:Math.min(this.orb.h,5e3)},e)}big(t){return t.line?Kf(12,40,t.wide*_e*2/this.orb.scale):0}frame(t,e=!1){if(this.closed)return;const i=this.orb;if(this.trip){const l=this.trip;if(l.t+=t/l.v.secs,i.set(l.v.at(Math.min(1,l.t))),this.dirty=!0,this.still=0,l.t>=1&&(this.trip=null,this.still=9,l.then?.(),this.closed))return}else if(!this.held.size&&Math.hypot(...this.slide)>6){i.drag([0,0],[this.slide[0]*t,this.slide[1]*t]);const l=Math.exp(-t*4.5);this.slide=[this.slide[0]*l,this.slide[1]*l],this.touch()}if(this.still+=t,this.still>.18&&!this.held.size&&this.write(),!this.dirty&&!this.ball.busy)return;this.dirty=!1;const s=Math.round(Math.log2(i.h)*2);if(s!==this.level){this.level=s;const l=this.marks.map((h,u)=>u).filter(h=>this.kept(this.marks[h])&&this.marks[h].id!==this.chosen),c=Qy(l.map(h=>this.marks[h].own),Math.min(.5,c2*2**(s/2)/i.f/_e));this.marks.forEach((h,u)=>{h.lead=u,h.n=1}),c.forEach((h,u)=>{this.marks[l[u]].lead=l[h],u!==h&&this.marks[l[h]].n++})}const r=1-Math.exp(-t*9),a=(l,c)=>{const h=l+(c-l)*r;return Math.abs(c-h)<.004?c:(this.dirty=!0,h)};if(this.marks.forEach((l,c)=>{const h=this.marks[l.lead],u=Ze(l.now,h.own)*_e/i.scale;l.on=a(l.on,this.kept(l)?1:0),u>.3?(l.now=Os([l.now[0]+(h.own[0]-l.now[0])*r,l.now[1]+(h.own[1]-l.now[1])*r,l.now[2]+(h.own[2]-l.now[2])*r]),this.dirty=!0):l.now=h.own,l.dot=a(l.dot,l.lead===c||u>3?1:0),l.at=i.see(l.now)}),this.ball.update(i,this.ratio,t),e)return;const o=this.renderer.autoClear;this.renderer.autoClear=!0,this.renderer.render(this.ball.scene,this.ball.camera),this.renderer.autoClear=o,this.draw(a)}draw(t){const e=this.ctx,i=this.orb,s=this.sky.width/i.w;e.setTransform(s,0,0,s,0,0),e.clearRect(0,0,i.w,i.tall),e.lineJoin=e.lineCap="round";for(const c of[...this.marks].sort((h,u)=>+(h.id===this.chosen)-+(u.id===this.chosen)))this.line(e,c);const r=this.do_.you();if(r){const c=i.see(yi(r.at.lon,r.at.lat));c.front&&(e.save(),e.translate(c.x,c.y),e.rotate(r.deg*Math.PI/180),e.beginPath(),e.moveTo(0,-11),e.lineTo(7,8),e.lineTo(0,4),e.lineTo(-7,8),e.closePath(),e.fillStyle=ea,e.strokeStyle=ss,e.lineWidth=2,e.stroke(),e.fill(),e.restore())}if(this.pin){const c=i.see(this.pin);e.strokeStyle=ss,e.lineWidth=6,e.beginPath(),e.arc(c.x,c.y,9,0,7),e.stroke(),e.strokeStyle=ea,e.lineWidth=3,e.stroke()}const a=this.marks.filter((c,h)=>c.at.front&&c.lead===h&&c.on>.5).map(c=>[c.at.x-11,c.at.y-9,c.at.x+11,c.at.y+9]).concat(this.shut),o=c=>!a.some(h=>h[0]<c[2]&&c[0]<h[2]&&h[1]<c[3]&&c[1]<h[3]);e.font=h2,e.textBaseline="middle";const l=this.marks.map((c,h)=>({m:c,i:h})).sort((c,h)=>+(h.m.id===this.chosen)-+(c.m.id===this.chosen)||h.m.n-c.m.n);for(const{m:c,i:h}of l){if(c.on<.01||!c.at.front){c.name&&(c.name=0);continue}const{x:u,y:f}=c.at,p=c.n>1?14:l2,g=lo(c.t),v=c.n>1?`${jf(g)} and ${c.n-1} more`:jf(g);let m=null;if(c.lead===h&&this.kept(c)){const y=e.measureText(v).width,x=[p+6,0],_=[-p-6-y,0],w=[-y/2,-p-13],E=[-y/2,p+13];let T=[x,_,E,w];if(this.big(c)>.3){const R=i.see(c.mid);T=R.x>u?[_,R.y>f?w:E]:[x,R.y>f?w:E]}for(const[R,b]of T){const M=u+R,C=f+b,P=[M-3,C-9,M+y+3,C+9];if(M>6&&M+y<i.w-6&&o(P)){m=[R,b],a.push(P);break}}}c.name=t(c.name,m===null?0:1),m!==null&&this.sat.set(c.id,[...m,v]);const d=this.sat.get(c.id);c.name>.01&&d&&(e.globalAlpha=c.name*c.on,e.lineWidth=4,e.strokeStyle="rgba(13,27,51,.85)",e.strokeText(d[2],u+d[0],f+d[1]),e.fillStyle=ta,e.fillText(d[2],u+d[0],f+d[1])),e.globalAlpha=c.on*c.dot,this.spot(e,c,u,f,p),e.globalAlpha=1}}shut=[];sat=new Map;spot(t,e,i,s,r){const a=e.id===this.chosen;if(t.beginPath(),t.arc(i,s,r+2,0,7),t.fillStyle=ss,t.fill(),e.n>1){t.beginPath(),t.arc(i,s,r,0,7),t.fillStyle=ta,t.fill(),t.fillStyle=ss,t.textAlign="center",t.fillText(String(e.n),i,s+.5),t.textAlign="left";return}if(e.t.course){const o=un[e.t.post.dye]??un[0];t.save(),t.beginPath(),t.arc(i,s,r,0,7),t.clip(),o.bands.forEach((l,c)=>{t.fillStyle=Zf(o.does===4?c%2?1118481:16777215:l),t.fillRect(i-r+c*2*r/7,s-r,2*r/7+.5,2*r)}),t.restore()}else{t.beginPath(),t.arc(i,s,r,0,7),t.fillStyle=ea,t.fill(),t.fillStyle=ss;for(const o of[-3.5,0,3.5])t.beginPath(),t.arc(i+o,s,1.2,0,7),t.fill()}t.beginPath(),t.arc(i,s,r,0,7),t.lineWidth=a?3:1.6,t.strokeStyle=a?ea:ta,t.stroke()}line(t,e){const i=this.orb,s=this.big(e)*e.on,r=e.line,a=e.px;if(!r||!a||s<.01)return;const o=i.see(e.mid),l=e.wide*_e/i.scale+30;if(!o.front||o.x+l<0||o.x-l>i.w||o.y+l<0||o.y-l>i.tall){a.fill(1e6);return}const c=e.t.post.flight,h=[],u=r.length/3,f=[];for(let R=0;R<r.length;R+=3){const b=i.see([r[R],r[R+1],r[R+2]]);a[R/3*2]=b.x,a[R/3*2+1]=b.y;const M=f.length;(!M||R===r.length-3||Math.hypot(b.x-f[M-2],b.y-f[M-1])>2.5)&&(f.push(b.x,b.y),h.push(c.ink?J_(c,Math.round(R/3*(c.n-1)/Math.max(1,u-1)),e.t.post.dye):e.t.post.dye))}if(f.length<4)return;const p=f.length/2,g=e.id===this.chosen,v=3+4*Kf(40,260,l*2)+(g?1.5:0),m=[];for(let R=0;R<p;R++){const b=Math.max(0,R-1),M=Math.min(p-1,R+1),C=f[M*2]-f[b*2],P=f[M*2+1]-f[b*2+1],I=Math.hypot(C,P)||1;m.push(-P/I,C/I)}const d=[];for(let R=0;R+1<p;R++){const b=h[R],M=d.at(-1);M&&M[2]===b?M[1]=R+1:d.push([R,R+1,b])}const y=(R,[b,M])=>{t.beginPath();for(let C=b;C<=M;C++){const P=f[C*2]+m[C*2]*R,I=f[C*2+1]+m[C*2+1]*R;C>b?t.lineTo(P,I):t.moveTo(P,I)}t.stroke()};t.globalAlpha=s,t.lineCap="butt";for(const R of d)if(R[2]!==hs){t.strokeStyle=g?ta:ss,t.lineWidth=v+(g?4:3),y(0,R);const b=un[R[2]]??un[0];b.does===4?(t.strokeStyle="#fff",t.lineWidth=v,y(0,R),t.strokeStyle="#111",t.setLineDash([v,v]),y(0,R),t.setLineDash([])):b.bands.forEach((M,C)=>{t.strokeStyle=Zf(M),t.lineWidth=v/7+.5,y((C-3)*v/7,R)})}const x=f[p*2-2],_=f[p*2-1],w=m[p*2-1],E=-m[p*2-2],T=v+3;t.beginPath(),t.moveTo(x+w*T*1.5,_+E*T*1.5),t.lineTo(x-E*T,_+w*T),t.lineTo(x+E*T,_-w*T),t.closePath(),t.lineWidth=2,t.strokeStyle=ss,t.stroke(),t.fillStyle=ta,t.fill(),t.globalAlpha=1,t.lineCap="round"}get state(){return{...this.orb.spot,whole:this.orb.whole,pieces:this.ball.count,busy:this.ball.busy||this.dirty||!!this.trip,chosen:this.chosen,dots:this.marks.filter((t,e)=>t.lead===e&&t.on>.5).map(t=>({id:t.id,name:lo(t.t),n:t.n,...t.at,named:t.name,big:this.big(t)}))}}dispose(){this.closed=!0;for(const t of this.off)t();this.ball.dispose(),this.sky.width=this.sky.height=0,this.root.innerHTML="",this.root.hidden=!0}}const jf=n=>{const t=[...n];return t.length>26?`${t.slice(0,25).join("")}…`:n},Zf=n=>`#${n.toString(16).padStart(6,"0")}`,Jf=n=>{const t=[];for(let e=0;e<n.line.length;e+=15)t.push([n.line[e],n.line[e+1],n.line[e+2]]);return t},hi=Math.PI/180,cn="#fffaf0",Yn="#ffc42e",Qf="#fffaf08c";function f2(n,t){const e=n.aero,i=Math.sqrt(2*e.mass*9.81/(1.225*e.area*(e.cl0+e.cla*e.stall*.93))),s=Math.max(Do(n,300),Do(n,n.high))*1.08;return t?{stall:i,normal:Math.min(n.start*1.25,s*.86),end:s}:{stall:n.arcade.stall,normal:n.arcade.full,end:n.arcade.boost*1.08}}const d2=n=>{const t=10**Math.floor(Math.log10(n/5)),e=n/5/t;return(e>5?10:e>2?5:e>1?2:1)*t},td=n=>Math.atan(n/12)*2/Math.PI;class p2{constructor(t){this.canvas=t,this.g=t.getContext("2d")}now={speed:0,bank:0,pitch:0,alt:0,turn:0,ball:0,course:0,climb:0,mach:0};g;was=null;r=0;px=0;speeds={stall:0,normal:1,end:1};suit(t,e){this.speeds=f2(t,e),this.was=null}read(t,e){const i=this.now,s=Le(t.q),r=Vn(t.q),a=ji(t.q),o=Ys(t.q);i.speed=Ca(t),i.alt=t.at.alt,i.course=o,i.climb=t.v[1],i.mach=t.real?.mach??i.speed/340,i.pitch=Math.asin(Math.max(-1,Math.min(1,s[1])))/hi,i.bank=Math.atan2(-r[1],a[1])/hi;const l=this.was===null||e<=0?i.turn:Math.max(-60,Math.min(60,((o-this.was+540)%360-180)/e)),c=1-Math.exp(-e*6);return this.was=o,i.turn+=(l-i.turn)*c,i.ball+=(Math.max(-1,Math.min(1,(t.real?.slip??0)/.2))-i.ball)*c,i}draw(){const t=this.now,e=this.canvas,i=e.clientWidth,s=Math.min(3,devicePixelRatio||1);if(!i)return;this.px!==i*s&&(this.px=i*s,e.width=Math.round(i*s),e.height=Math.round(e.clientHeight*s));const r=this.g,a=i/3,o=this.r=a/2-2;r.setTransform(s,0,0,s,0,0),r.clearRect(0,0,i,e.clientHeight),r.textAlign="center",r.textBaseline="middle";const l=(c,h)=>{r.save(),r.translate(a*(c%3+.5),a*(Math.floor(c/3)+.5)),r.beginPath(),r.arc(0,0,o,0,7),r.fillStyle="#0d1b33cc",r.fill(),h(),r.beginPath(),r.arc(0,0,o,0,7),r.lineWidth=1.4,r.strokeStyle="#fffaf07a",r.stroke(),r.restore()};l(0,()=>this.speed(t)),l(1,()=>this.horizon(t)),l(2,()=>this.height(t)),l(3,()=>this.turning(t)),l(4,()=>this.heading(t)),l(5,()=>this.climb(t))}line(t,e,i,s,r,a){const o=this.g;o.beginPath(),o.moveTo(t,e),o.lineTo(i,s),o.lineWidth=r,o.lineCap="round",o.strokeStyle=a,o.stroke()}ray(t,e,i,s,r){const a=Math.sin(t*hi)*this.r,o=-Math.cos(t*hi)*this.r;this.line(a*e,o*e,a*i,o*i,s,r)}figure(t,e,i,s=""){const r=this.g,a=Math.max(9.5,this.r*.4);r.font=`700 ${a}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`;const o=r.measureText(t).width+3;r.fillStyle="#0d1b33d9",r.fillRect(e-o/2,i-a*.52,o,a),r.fillStyle=cn,r.fillText(t,e,i),s&&(r.fillStyle=Qf,r.font=`600 ${Math.max(6.5,a*.62)}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`,r.fillText(s,e,i+a*.86))}hub(){const t=this.g;t.beginPath(),t.arc(0,0,2,0,7),t.fillStyle=cn,t.fill()}speed(t){const{stall:e,normal:i,end:s}=this.speeds,r=this.g,a=c=>-140+280*Math.min(1,c/s),o=(c,h,u)=>{r.beginPath(),r.arc(0,0,this.r*.9,(a(c)-90)*hi,(a(h)-90)*hi),r.lineWidth=this.r*.11,r.lineCap="butt",r.strokeStyle=u,r.stroke()};o(0,e,"#e5352b"),o(e,i,"#34c759"),o(i,s,Yn);const l=d2(s*ra);for(let c=0;c<=s*ra;c+=l)this.ray(a(c/ra),.68,.82,1.2,cn);this.ray(a(t.speed),-.12,.76,1.8,cn),this.hub(),this.figure(String(Math.round(t.speed*ra)),0,this.r*.42,t.mach<.75?"kt":`M ${t.mach.toFixed(2)}`)}horizon(t){const e=this.g,i=this.r,s=i/26;e.save(),e.beginPath(),e.arc(0,0,i,0,7),e.clip(),e.rotate(-t.bank*hi);const r=Math.max(-i*.86,Math.min(i*.86,t.pitch*s));e.fillStyle="#3f8fdc",e.fillRect(-i*2,-i*3,i*4,i*3+r),e.fillStyle="#8a5a34",e.fillRect(-i*2,r,i*4,i*3),this.line(-i*2,r,i*2,r,1.4,cn);for(let a=Math.round(t.pitch/10)-2,o=0;o<5;o++,a++)if(a){const l=a%2?.18:.34,c=(t.pitch-a*10)*s;Math.abs(c)<i*.75&&Math.abs(a)<10&&this.line(-i*l,c,i*l,c,1,"#fffaf0c0")}this.ray(0,.8,1,1.8,cn),e.restore();for(const a of[-60,-30,0,30,60])this.ray(a,.9,1,1.2,a?cn:Yn);this.line(-i*.62,0,-i*.24,0,2.4,Yn),this.line(i*.24,0,i*.62,0,2.4,Yn),e.beginPath(),e.arc(0,0,1.8,0,7),e.fillStyle=Yn,e.fill()}height(t){for(let e=0;e<10;e++)e!==5&&this.ray(e*36,.8,.95,e?1:1.8,cn);this.ray(t.alt*gr/1e4*360,-.1,.46,3,Yn),this.ray(t.alt*gr/1e3*360,-.14,.78,1.7,cn),this.hub(),this.figure((Math.round(t.alt*gr/10)*10).toLocaleString("en"),0,this.r*.44,"ft")}turning(t){const e=this.g,i=this.r,s=Math.max(-50,Math.min(50,t.turn/3*20));for(const o of[-1,1])this.ray(90*o,.82,.97,1.4,Qf),this.ray(90*o+20*o,.82,.97,1.8,cn);e.save(),e.translate(0,-i*.1),e.rotate(s*hi),this.line(-i*.66,0,i*.66,0,2.2,Yn),this.line(0,0,0,-i*.24,2,Yn),e.beginPath(),e.arc(0,0,i*.12,0,7),e.fillStyle=Yn,e.fill(),e.restore();const r=i*.52;e.beginPath(),e.lineCap="round",e.moveTo(-i*.42,r-i*.05),e.quadraticCurveTo(0,r+i*.1,i*.42,r-i*.05),e.lineWidth=i*.27,e.strokeStyle="#fffaf045",e.stroke();for(const o of[-1,1])this.line(o*i*.14,r-i*.12,o*i*.14,r+i*.16,1,cn);const a=t.ball*.42;e.beginPath(),e.arc(a*i,r+i*(.03-.4*a*a),i*.105,0,7),e.fillStyle=cn,e.fill()}heading(t){const e=this.g,i=this.r;e.save(),e.rotate(-t.course*hi),e.font=`700 ${Math.max(8,i*.32)}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`;for(let s=0;s<360;s+=30)s%90?this.ray(s,.78,.94,1,cn):(e.save(),e.rotate(s*hi),e.fillStyle=s?cn:Yn,e.fillText("NESW"[s/90],0,-i*.72),e.restore());e.restore(),e.beginPath(),e.moveTo(0,-i*.5),e.lineTo(-i*.12,-i*.3),e.lineTo(i*.12,-i*.3),e.closePath(),e.fillStyle=Yn,e.fill(),this.figure(String(Math.round(t.course)%360).padStart(3,"0"),0,i*.06)}climb(t){for(const i of[-100,-30,-10,0,10,30,100])this.ray(-90+td(i)*165,.78,.95,i?1.1:2,i?cn:Yn);this.ray(-90+td(t.climb)*165,-.12,.74,1.8,cn),this.hub();const e=Math.round(t.climb*gr*60/100)/10;this.figure(`${e>0?"+":e<0?"−":""}${Math.abs(e)<10?Math.abs(e).toFixed(1):Math.round(Math.abs(e))}`,this.r*.4,-this.r*.08,"×1000")}}class m2{constructor(t,e,i,s,r={win:window,doc:document}){this.pad=t,this.knob=e,this.button=i,this.onOdd=s,this.win=r.win,this.doc=r.doc,this.radius=t.clientWidth/2||60,t.addEventListener("pointerdown",this.onDown),t.addEventListener("pointermove",this.onMove),t.addEventListener("pointerup",this.onUp),t.addEventListener("pointercancel",this.onUp),t.addEventListener("lostpointercapture",this.onLost),this.win.addEventListener("pointerup",this.onUpAnywhere,!0),this.win.addEventListener("pointercancel",this.onUpAnywhere,!0);for(const a of["touchstart","touchend","touchcancel"])this.doc.addEventListener(a,this.onTouches,{capture:!0,passive:!0});this.doc.addEventListener("visibilitychange",this.onHidden),this.win.addEventListener("blur",this.onBlur),this.win.addEventListener("pagehide",this.onBlur),i.addEventListener("pointerdown",this.onStompDown),i.addEventListener("pointerup",this.onStompUp),i.addEventListener("pointercancel",this.onStompUp)}x=0;y=0;stomp=!1;pointer=null;finger=!1;radius;onDown=t=>{this.pointer!==null&&this.pointer!==t.pointerId&&this.release("a new touch took the stick"),this.pointer=t.pointerId,this.finger=t.pointerType==="touch";try{this.pad.setPointerCapture(t.pointerId)}catch{}this.move(t)};onMove=t=>{t.pointerId===this.pointer&&this.move(t)};onUp=t=>{t.pointerId===this.pointer&&this.release(t.type==="pointerup"?null:t.type)};onUpAnywhere=t=>{t.pointerId===this.pointer&&t.target!==this.pad&&this.release(`${t.type} off the pad`)};onLost=t=>{t.pointerId===this.pointer&&this.release("lostpointercapture")};onTouches=t=>{if(!(this.pointer===null||!this.finger)){for(let e=0;e<t.touches.length;e++){const i=t.touches[e].target;if(i===this.pad||this.pad.contains(i))return}this.release(`no touch on the pad at ${t.type}`)}};onHidden=()=>{this.doc.visibilityState==="hidden"&&this.letGo("page hidden")};onBlur=()=>this.letGo("window blurred");onStompDown=t=>{t.preventDefault(),this.stomp=!0};onStompUp=()=>{this.stomp=!1};win;doc;release(t){if(this.pointer===null)return;const e=this.pointer;this.pointer=null,this.x=this.y=0,this.knob.style.transform="";try{this.pad.hasPointerCapture(e)&&this.pad.releasePointerCapture(e)}catch{}t&&this.onOdd?.(t)}letGo(t){this.stomp=!1,this.release(t)}move(t){const e=this.pad.getBoundingClientRect();let i=(t.clientX-(e.left+e.width/2))/this.radius,s=(t.clientY-(e.top+e.height/2))/this.radius;const r=Math.hypot(i,s);r>1&&(i/=r,s/=r),this.x=i,this.y=-s,this.knob.style.transform=`translate(${i*this.radius*.6}px, ${s*this.radius*.6}px)`}sample(){return{x:this.x,y:this.y,target:null,confidence:this.pointer===null?0:1,stomp:this.stomp}}dispose(){this.pad.removeEventListener("pointerdown",this.onDown),this.pad.removeEventListener("pointermove",this.onMove),this.pad.removeEventListener("pointerup",this.onUp),this.pad.removeEventListener("pointercancel",this.onUp),this.pad.removeEventListener("lostpointercapture",this.onLost),this.win.removeEventListener("pointerup",this.onUpAnywhere,!0),this.win.removeEventListener("pointercancel",this.onUpAnywhere,!0);for(const t of["touchstart","touchend","touchcancel"])this.doc.removeEventListener(t,this.onTouches,{capture:!0});this.doc.removeEventListener("visibilitychange",this.onHidden),this.win.removeEventListener("blur",this.onBlur),this.win.removeEventListener("pagehide",this.onBlur),this.button.removeEventListener("pointerdown",this.onStompDown),this.button.removeEventListener("pointerup",this.onStompUp),this.button.removeEventListener("pointercancel",this.onStompUp)}}function g2(n,t,e){const i=(l,c)=>Math.sign(l)*Math.min(1,Math.abs(l))**c,s=Math.max(Math.abs(n),Math.abs(t)),r=Math.abs(n)>.5?Math.max(0,Math.min(1,(Math.abs(t/n)-.3)/.35)):1,a=Math.min(1,(Math.abs(n)-.5)/.3),o=1-Math.max(0,a)*(1-r);return[i(n*1.12,1.5),i(s?t*Math.hypot(n,t)/s:0,e?1.2:1.5)*o]}class co{x=0;v=0;hold(t){return this.v=0,this.x=t}free(t,e=0){const i=this.x-e,s=this.v+Jl*i,r=Math.exp(-Jl*t);return this.v=(this.v-Jl*t*s)*r,this.x=e+(i+s*t)*r,Math.abs(this.x-e)<.003&&Math.abs(this.v)<.1&&(this.x=e,this.v=0),this.x}pad(t,e){return t*this.x<0||Math.abs(t)>=Math.abs(this.x)?this.hold(t):this.free(e,t)}}const Jl=16;class v2{keys=new Set;held=new Set;stick;throttle=.6;real=!1;lever=.5;feet=0;foot=0;pull=!0;fire=!1;onKey=()=>{};onPad=()=>{};head=[0,0];pressed=[!1,!1];rolls=new co;pulls=new co;knob=[new co,new co];drawn="";constructor(t){const e=l=>t.querySelector(l);this.stick=new m2(e("#stick"),document.createElement("i"),document.createElement("button"));const i=e("#stick"),s=e("#knob"),r=(i.clientWidth/2||60)*.6;this.draw=()=>{const l=this.stick.sample(),[c,h]=l.confidence?[l.x,l.y]:[this.knob[0].x,this.knob[1].x],u=c||h?`translate(${(c*r).toFixed(1)}px, ${(-h*r).toFixed(1)}px)`:"";u!==this.drawn&&(s.style.transform=this.drawn=u)},this.slides(e("#rudder"),e("#lever"));const a=l=>/^(INPUT|TEXTAREA|SELECT)$/.test(l.target?.tagName??"");window.addEventListener("keydown",l=>{a(l)||l.metaKey||l.ctrlKey||l.altKey||(/^(Arrow|Space)/.test(l.code)&&l.preventDefault(),l.repeat||this.onKey(l.code),this.keys.add(l.code))}),window.addEventListener("keyup",l=>this.keys.delete(l.code));const o=()=>{this.keys.clear(),this.held.clear(),this.foot=0};window.addEventListener("blur",o),document.addEventListener("visibilitychange",()=>{document.hidden&&o()});for(const l of t.querySelectorAll("[data-hold]")){const c=l.dataset.hold;l.addEventListener("pointerdown",h=>{h.preventDefault(),this.held.add(c),l.classList.add("on");try{l.setPointerCapture(h.pointerId)}catch{}});for(const h of["pointerup","pointercancel","lostpointercapture"])l.addEventListener(h,()=>{this.held.delete(c),l.classList.remove("on")});l.addEventListener("contextmenu",h=>h.preventDefault())}}slides(t,e){const i=(s,r,a)=>{let o=null;s.addEventListener("pointerdown",c=>{c.preventDefault(),o=c.pointerId,s.classList.add("on");try{s.setPointerCapture(o)}catch{}r(c,s.getBoundingClientRect())}),s.addEventListener("pointermove",c=>{c.pointerId===o&&r(c,s.getBoundingClientRect())});const l=()=>{o!==null&&(o=null,s.classList.remove("on"),a())};for(const c of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(c,h=>{h.pointerId===o&&l()});for(const c of["touchend","touchcancel"])window.addEventListener(c,h=>{[...h.touches].some(u=>s.contains(u.target))||l()});window.addEventListener("blur",l),s.addEventListener("contextmenu",c=>c.preventDefault())};i(t,(s,r)=>{const a=Math.max(-1,Math.min(1,((s.clientX-r.left)/r.width-.5)*2.5));this.foot=Math.sign(a)*Math.abs(a)**1.3},()=>{this.foot=0}),i(e,(s,r)=>{this.lever=Math.max(0,Math.min(1,1-(s.clientY-r.top-16)/(r.height-32)))},()=>{}),this.show=()=>{t.style.setProperty("--v",this.feet.toFixed(3)),e.style.setProperty("--v",this.lever.toFixed(3))}}show=()=>{};draw=()=>{};read(t){const e=(...d)=>d.some(y=>this.keys.has(y)),i=this.stick.sample(),s={...D_};let r=(e("ArrowRight","KeyD")?1:0)-(e("ArrowLeft","KeyA")?1:0),a=(e("ArrowUp","KeyW")?1:0)-(e("ArrowDown","KeyS")?1:0),o=(e("KeyE")?1:0)-(e("KeyQ")?1:0),l=(e("KeyC","Period")?1:0)-(e("KeyZ","Comma")?1:0),c=e("ShiftLeft","ShiftRight")||this.held.has("boost"),h=e("KeyX")||this.held.has("brake"),u=e("Space","KeyF")||this.held.has("fire");e("Equal","NumpadAdd")&&(this.throttle=Math.min(1,this.throttle+t*.5)),e("Minus","NumpadSubtract")&&(this.throttle=Math.max(0,this.throttle-t*.5));const f=1-Math.exp(-t*7),p=!!i.confidence;let g=p||!!a;if(p){this.knob[0].hold(i.x),this.knob[1].hold(i.y);const[d,y]=g2(i.x,i.y,this.real);this.rolls.hold(d),this.pulls.hold(y)}else this.knob[0].free(t),this.knob[1].free(t);let v=!1;const m=[...navigator.getGamepads?.()??[]].find(d=>d?.connected);if(m){const d=(_=0)=>Math.abs(_)<.12?0:_,y=d(m.axes[0]),x=d(m.axes[1]);(y||x)&&!p&&(this.rolls.pad(y*.92,t),this.pulls.pad(-x,t),g=!!x,v=!0),l||=d(m.axes[2]),this.real&&(this.lever=Math.max(0,Math.min(1,this.lever+((m.buttons[7]?.value??0)-(m.buttons[6]?.value??0))*t*.7))),o||=(m.buttons[5]?.pressed?1:0)-(m.buttons[4]?.pressed?1:0),c||=(m.buttons[7]?.value??0)>.3,h||=(m.buttons[6]?.value??0)>.3,u||=!!m.buttons[0]?.pressed}if(m){const d=y=>!!m.buttons[y]?.pressed;this.head=[(d(15)?1:0)-(d(14)?1:0),(d(12)?1:0)-(d(13)?1:0)],[[10,"cam"],[11,"ahead"]].forEach(([y,x],_)=>{d(y)&&!this.pressed[_]&&this.onPad(x),this.pressed[_]=d(y)})}if(!p&&!v)for(const[d,y]of[[this.rolls,r*.9],[this.pulls,a]])y?d.hold(d.x+(y-d.x)*f):d.free(t);if(r=this.rolls.x,a=g||!this.real?this.pulls.x:0,s.roll=o||Math.max(-1,Math.min(1,r)),s.pitch=this.pull?-a:a,s.yaw=l,s.throttle=this.throttle,s.boost=c,s.brake=h,this.fire=u,this.real){this.lever=Math.max(0,Math.min(1,this.lever+((e("ShiftLeft","ShiftRight","Equal","NumpadAdd")?1:0)-(e("KeyX","Minus","NumpadSubtract")?1:0))*t*.5));const d=this.foot||l;this.feet+=(d-this.feet)*(1-Math.exp(-t*(this.foot?25:6))),s.yaw=this.feet,s.throttle=this.lever,s.boost=!1,s.brake=e("KeyB")||this.held.has("brake")||!!m?.buttons[1]?.pressed}return s}}const R0="Place search: Nominatim, © OpenStreetMap contributors",x2=84.5,_2=/^\s*(-?\d{1,2}(?:\.\d+)?)\s*°?\s*([NS])?\s*[,\s]\s*(-?\d{1,3}(?:\.\d+)?)\s*°?\s*([EW])?\s*$/i;function M2(n){const t=_2.exec(n);if(!t)return null;const e=Number(t[1])*(/s/i.test(t[2]??"")?-1:1),i=Number(t[3])*(/w/i.test(t[4]??"")?-1:1);return Math.abs(e)<=90&&Math.abs(i)<=180?{label:`${e.toFixed(4)}, ${i.toFixed(4)}`,lat:e,lon:i,wide:0}:null}let ed=0;async function y2(n){const t=M2(n);if(t)return[t];const e=Date.now(),i=Math.max(e,ed+1100);ed=i,i>e&&await new Promise(r=>setTimeout(r,i-e));const s=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=${encodeURIComponent(n)}`,{headers:{Accept:"application/json"},signal:AbortSignal.timeout(2e4)});if(!s.ok)throw new Error(`the place search answered ${s.status}`);return(await s.json()).map(r=>{const a=(r.boundingbox??[]).map(Number),o=Number(r.lat),l=a.length===4&&a.every(Number.isFinite)?Math.hypot((a[1]-a[0])*111320,(a[3]-a[2])*111320*Math.cos(o*Math.PI/180)):0;return{label:r.display_name,lat:o,lon:Number(r.lon),wide:l}}).filter(r=>Number.isFinite(r.lat)&&Number.isFinite(r.lon))}function el(){try{return JSON.parse(Zt.get("went","[]")).filter(n=>typeof n.label=="string"&&Number.isFinite(n.lat)&&Number.isFinite(n.lon))}catch{return[]}}function b2(n){Zt.set("went",JSON.stringify([n,...el().filter(t=>t.label!==n.label)].slice(0,4)))}const nd=[{name:"San Francisco",what:"under the Golden Gate, down Market Street",at:[-122.4935,37.8105,130,62]},{name:"Manhattan",what:"the canyons of Midtown",at:[-73.9995,40.7305,190,29]},{name:"Paris",what:"the Seine and the Tower",at:[2.319,48.8635,120,253]},{name:"London",what:"up the river to the bridge",at:[-.112,51.5075,110,92]},{name:"Tokyo",what:"low over Minato",at:[139.7565,35.6445,170,330]},{name:"Grand Canyon",what:"below the rim",at:[-112.118,36.078,1750,290]},{name:"Matterhorn",what:"round the horn",at:[7.7105,46.0008,3700,243]},{name:"Rio",what:"past the Sugarloaf",at:[-43.135,-22.9445,260,290]}],w2=900,S2=500,E2=oe+`uniform mat4 viewMatrix, projectionMatrix; in vec3 position; in vec4 at; in vec3 how; out vec2 vQ; out float vA, vSeed; out vec3 vP;
void main() { vec4 v = viewMatrix * vec4(at.xyz, 1.0); float a = how.y * 6.28 + how.z, c = cos(a), s = sin(a); vQ = position.xy; vec2 q = mat2(c, s, -s, c) * position.xy; v.xy += q * at.w; vA = how.x; vSeed = how.y; vP = at.xyz; gl_Position = projectionMatrix * v; }`,T2=oe+Wn+`in vec2 vQ; in float vA, vSeed; in vec3 vP; out vec4 o;
void main() { float r = length(vQ), n = noise(vQ * 2.2 + vSeed * 50.0) * 0.6 + noise(vQ * 5.0 + vSeed * 90.0) * 0.4, a = smoothstep(1.0, 0.25, r + (n - 0.5) * 0.7) * vA;
  if (a < 0.01) discard; vec3 c = mix(vec3(0.42, 0.37, 0.32), vec3(0.66, 0.61, 0.54), n) * (0.85 + 0.5 * vQ.y * 0.4 + 0.45); o = film(air(c, vP)); o.a = a * smoothstep(2.0, 14.0, length(vP)); }`,A2=oe+`uniform mat4 viewMatrix, projectionMatrix; in vec3 position, normal; in vec4 at; in vec3 how; out vec3 vN, vP; out float vS;
void main() { float a = how.y * 6.28 + how.z, c = cos(a), s = sin(a); mat3 r = mat3(c, s, 0, -s, c, 0, 0, 0, 1) * mat3(1, 0, 0, 0, c, s, 0, -s, c); vec3 k = vec3(1.0, 0.35 + how.y, 0.5 + 0.5 * fract(how.y * 7.0)); vN = r * normal; vP = at.xyz + r * (position * k) * at.w * how.x; vS = how.y; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,R2=oe+Wn+"in vec3 vN, vP; in float vS; out vec4 o; void main() { vec3 n = normalize(vN); vec3 c = mix(vec3(0.5, 0.46, 0.42), vec3(0.45, 0.25, 0.19), step(0.6, vS)); if (vS > 0.85) c = vec3(0.5, 0.62, 0.68); o = film(air(c * light(n), vP)); }";class id{constructor(t,e,i){this.most=t,this.g=new Cr,this.g.index=e.index;for(const s of["position","normal"])e.getAttribute(s)&&this.g.setAttribute(s,e.getAttribute(s));this.a=new vs(new Float32Array(t*4),4),this.h=new vs(new Float32Array(t*3),3),this.a.setUsage(Eo),this.h.setUsage(Eo),this.g.setAttribute("at",this.a),this.g.setAttribute("how",this.h),this.g.instanceCount=0,this.mesh=new ae(this.g,i),this.mesh.frustumCulled=!1}mesh;bits=[];a;h;g;add(t){this.bits.length>=this.most&&this.bits.splice(0,1),this.bits.push(t)}put(t,e,i){const s=this.bits.map(r=>({b:r,p:t.see(r.at)}));i&&s.sort((r,a)=>Math.hypot(...a.p)-Math.hypot(...r.p)),s.forEach(({b:r,p:a},o)=>{this.a.setXYZW(o,a[0],a[1],a[2],r.r),this.h.setXYZ(o,e(r),r.seed,r.spin*r.age)}),this.g.instanceCount=s.length,this.a.needsUpdate=this.h.needsUpdate=!0,this.mesh.visible=s.length>0}}class C2{constructor(t){this.ground=t,this.motes.mesh.renderOrder=7,this.group.add(this.motes.mesh,this.chips.mesh)}group=new bn;motes=new id(w2,new Vr(2,2),new pn({glslVersion:Ke,vertexShader:E2,fragmentShader:T2,transparent:!0,depthWrite:!1,uniforms:{...mn}}));chips=new id(S2,new Gr(1,1,1),new pn({glslVersion:Ke,vertexShader:A2,fragmentShader:R2,uniforms:{...mn}}));burst(t){const e=Math.random,i=r=>(e()-.5)*2*r,s=t.kind==="chips"?9:Math.max(1,Math.min(7,Math.round(t.r/3.5)));for(let r=0;r<s;r++)this.motes.add({at:ie(t.at,i(t.r*.6),i(t.r*.4),i(t.r*.6)),v:[t.v[0]+i(5),t.v[1]+1.5+e()*2.5,t.v[2]+i(5)],r:t.r*(.5+e()*.4),grow:t.r*(.35+e()*.35),age:0,life:3.5+e()*4+t.r*.22,seed:e(),spin:i(.25),a:.8});if(t.kind==="chips")for(let r=0;r<46;r++)this.chips.add({at:ie(t.at,i(t.r*.6),i(t.r*.6),i(t.r*.6)),v:[t.v[0]*.4+i(16),t.v[1]*.3+i(10)+6,t.v[2]*.4+i(16)],r:.25+e()*e()*1.5,grow:0,age:0,life:5+e()*4,seed:e(),spin:3+e()*9,a:1})}warm(){return[this.motes.mesh,this.chips.mesh].map(t=>{const e=t.geometry.clone();return e.instanceCount=1,new ae(e,t.material)})}update(t,e){e=Math.min(e,.1);for(const i of[this.motes,this.chips])i.bits=i.bits.filter(s=>(s.age+=e)<s.life);for(const i of this.motes.bits){const s=Math.exp(-e*1.4);i.v=[i.v[0]*s+.4*e,i.v[1]*s,i.v[2]*s],i.at=ie(i.at,i.v[0]*e,i.v[1]*e,i.v[2]*e),i.r+=i.grow*e*Math.exp(-i.age*.5)}for(const i of this.chips.bits){if(!i.spin)continue;i.v[1]-=9.81*e,i.at=ie(i.at,i.v[0]*e,i.v[1]*e,i.v[2]*e);const s=this.ground(i.at.lon,i.at.lat);i.at.alt<s+.2&&(i.at.alt=s+.2,i.v=[i.v[0]*.5,-i.v[1]*.25,i.v[2]*.5],Math.hypot(...i.v)<1&&(i.spin=0))}this.motes.put(t,i=>i.a*Math.min(1,i.age*8)*(1-i.age/i.life)**1.3,!0),this.chips.put(t,i=>Math.min(1,(i.life-i.age)*1.5),!1)}}const P2=oe+`in vec3 position; uniform mat4 projectionMatrix, viewMatrix; out vec3 vD;
void main() { gl_Position = vec4(position.xy, 1.0, 1.0); vec4 v = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0); vD = transpose(mat3(viewMatrix)) * (v.xyz / v.w); }`,L2=oe+Wn+`in vec3 vD; out vec4 o; uniform vec2 uDrift;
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
}`;function D2(){const n=new Fe;n.setAttribute("position",new Se([-1,-1,0,3,-1,0,-1,3,0],3));const t=new ae(n,new pn({glslVersion:Ke,vertexShader:P2,fragmentShader:L2,depthWrite:!1,depthFunc:Hs,uniforms:{...mn,uDrift:{value:new $t}}}));return t.frustumCulled=!1,t.renderOrder=1,t}const nu=`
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
`;function Ns(n,t){this.x=n,this.y=t}Ns.prototype={clone(){return new Ns(this.x,this.y)},add(n){return this.clone()._add(n)},sub(n){return this.clone()._sub(n)},multByPoint(n){return this.clone()._multByPoint(n)},divByPoint(n){return this.clone()._divByPoint(n)},mult(n){return this.clone()._mult(n)},div(n){return this.clone()._div(n)},rotate(n){return this.clone()._rotate(n)},rotateAround(n,t){return this.clone()._rotateAround(n,t)},matMult(n){return this.clone()._matMult(n)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(n){return this.x===n.x&&this.y===n.y},dist(n){return Math.sqrt(this.distSqr(n))},distSqr(n){const t=n.x-this.x,e=n.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(n){return Math.atan2(this.y-n.y,this.x-n.x)},angleWith(n){return this.angleWithSep(n.x,n.y)},angleWithSep(n,t){return Math.atan2(this.x*t-this.y*n,this.x*n+this.y*t)},_matMult(n){const t=n[0]*this.x+n[1]*this.y,e=n[2]*this.x+n[3]*this.y;return this.x=t,this.y=e,this},_add(n){return this.x+=n.x,this.y+=n.y,this},_sub(n){return this.x-=n.x,this.y-=n.y,this},_mult(n){return this.x*=n,this.y*=n,this},_div(n){return this.x/=n,this.y/=n,this},_multByPoint(n){return this.x*=n.x,this.y*=n.y,this},_divByPoint(n){return this.x/=n.x,this.y/=n.y,this},_unit(){return this._div(this.mag()),this},_perp(){const n=this.y;return this.y=this.x,this.x=-n,this},_rotate(n){const t=Math.cos(n),e=Math.sin(n),i=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=i,this.y=s,this},_rotateAround(n,t){const e=Math.cos(n),i=Math.sin(n),s=t.x+e*(this.x-t.x)-i*(this.y-t.y),r=t.y+i*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Ns};Ns.convert=function(n){if(n instanceof Ns)return n;if(Array.isArray(n))return new Ns(+n[0],+n[1]);if(n.x!==void 0&&n.y!==void 0)return new Ns(+n.x,+n.y);throw new Error("Expected [x, y] or {x, y} point format")};typeof TextDecoder>"u"||new TextDecoder("utf-8");const I2=14,ui=16384,Nn=8;class as{constructor(t){this.city=t;const{ring:e,corner:i}=t;for(let s=0;s+1<e.length;s++){let r=1/0,a=-1/0,o=1/0,l=-1/0;for(let c=e[s];c<e[s+1];c++){const h=i[c*2],u=i[c*2+1];r=Math.min(r,h),a=Math.max(a,h),o=Math.min(o,u),l=Math.max(l,u)}for(let c=Math.floor(o/as.B);c<=Math.floor(l/as.B);c++)for(let h=Math.floor(r/as.B);h<=Math.floor(a/as.B);h++){const u=(c+64)*256+h+64;let f=this.bins.get(u);f||this.bins.set(u,f=[]),f.push(s)}}}bins=new Map;static B=ui/64;ringOf(t){const{ring:e,corner:i}=this.city,s=[];for(let r=e[t];r<e[t+1];r++)s.push([i[r*2],i[r*2+1]]);return s}at(t,e,i){for(const s of this.bins.get((Math.floor(e/as.B)+64)*256+Math.floor(t/as.B)+64)??[]){if(i>this.city.rows[s*Nn+1]||i<this.city.rows[s*Nn])continue;const{ring:r,corner:a}=this.city;let o=!1;for(let l=r[s],c=r[s+1]-1;l<r[s+1];c=l++){const h=a[l*2],u=a[l*2+1],f=a[c*2],p=a[c*2+1];u>e!=p>e&&t<(f-h)*(e-u)/(p-u)+h&&(o=!o)}if(o)return s}return-1}}const qt=2**I2,ua=256,_r=8,Ql=n=>Math.max(0,Math.min(_r-1,Math.floor(n/ui*_r))),C0=1500,P0=260,U2=n=>C0+P0*n,N2=oe+Ai+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform sampler2D uRows; uniform float uUnit, uFar, uUp;
in vec4 vert; out vec3 vP; out vec3 vW; flat out vec3 vCol; flat out float vKind;
void main() {
  int b = int(vert.w) * 2; ivec2 at = ivec2(b % ${ua}, b / ${ua});
  vec4 r0 = texelFetch(uRows, at, 0), r1 = texelFetch(uRows, at + ivec2(1, 0), 0);
  float h = r0.y - r0.x;
  // it goes down into the ground with distance before it is dropped, and comes up out of it when its tile arrives
  vec3 mid = (modelMatrix * vec4(r0.z * uUnit, 0.0, r0.w * uUnit, 1.0)).xyz;
  float d = length(mid.xz), up = uUp * (1.0 - smoothstep(0.82, 1.0, d / min(uFar, ${C0.toFixed(1)} + ${P0.toFixed(1)} * h)));
  float y = vert.z > 0.5 ? mix(r0.x, r0.y, up) : r0.x;
  vW = vec3(vert.x * uUnit, y - r1.y, vert.y * uUnit);
  vec3 p = (modelMatrix * vec4(vW.x, y, vW.z, 1.0)).xyz;
  p = bend(p); vP = p; vCol = mod(floor(r1.x / vec3(65536.0, 256.0, 1.0)), 256.0) / 255.0; vKind = r1.w;
  gl_Position = up > 0.004 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,F2=oe+Wn+nu+`
in vec3 vP; in vec3 vW; flat in vec3 vCol; flat in float vKind; out vec4 o;
void main() {
  vec3 dx = dFdx(vP), dy = dFdy(vP), n = normalize(cross(dx, dy)); if (dot(n, vP) > 0.0) n = -n;
  if (n.y > 0.7) n = vec3(0.0, 1.0, 0.0); else n = normalize(vec3(n.x, 0.0, n.z) + 1e-6);
  float px = length(vP) * 0.0011 + 0.5 * max(length(dx), length(dy)) * 0.5;
  o = film(air(facade(vW, n, n, normalize(vP), vCol, vKind, px), vP));
}`;class k2{constructor(t,e,i=5600){this.jobs=t,this.regions=e,this.far=i}group=new bn;tiles=new Map;asking=0;wanting=0;buildings=0;triangles=0;bytes=0;onTile=()=>{};update(t,e,i){this.wanting=0,this.triangles=0;const s=[];for(const[r,a]of[[t.at,this.far],[i,this.far*.7]]){const o=nn(r.lon),l=sn(r.lat),c=a/t.k;for(let h=Math.max(0,Math.floor((l-c)*qt));h<=Math.min(qt-1,Math.floor((l+c)*qt));h++)for(let u=Math.floor((o-c)*qt);u<=Math.floor((o+c)*qt);u++){const f=(u%qt+qt)%qt,p=`${f}/${h}`;let g=this.tiles.get(p);const v=Co*Math.cos(Jn((h+.5)/qt)*Math.PI/180)/qt;g??={x:f,y:h,key:p,city:null,plans:null,mesh:null,rows:null,own:new Map,bins:[],first:null,reach:new Float32Array(0),born:0,unit:v/ui,width:v,failed:0,asked:!1,dist:0,hidden:new Set},g.dist=this.distance(g,t),!(g.dist>this.far&&r===t.at)&&(this.tiles.set(p,g),g.city||(this.wanting++,!g.asked&&e>g.failed&&!s.includes(g)&&s.push(g)))}}s.sort((r,a)=>r.dist-a.dist);for(const r of s){if(this.asking>=4)break;this.load(r,e)}for(const r of this.tiles.values()){if(r.dist=this.distance(r,t),!r.asked&&r.dist>this.far+r.width*1.6){this.drop(r);continue}const a=r.mesh;if(!a||!r.city)continue;r.born||(r.born=e);let o=0,l=r.reach.length;for(;o<l;){const f=o+l>>1;r.reach[f]>r.dist?o=f+1:l=f}const c=o?r.city.ends[o-1]:0;if(a.visible=c>0&&r.dist<this.far,!a.visible)continue;a.geometry.setDrawRange(0,c),this.triangles+=c/3,t.place(a,{mx:r.x/qt,my:r.y/qt,alt:0,k:r.width*qt});const h=a.material.uniforms,u=Math.min(1,(e-r.born)/1.4);h.uFar.value=this.far,h.uUp.value=u*u*(3-2*u)}}distance(t,e){const i=e.k/qt,s=Yi((t.x+.5)/qt-e.mx)*e.k,r=((t.y+.5)/qt-e.my)*e.k;return Math.hypot(Math.max(0,Math.abs(s)-i/2),Math.max(0,Math.abs(r)-i/2))}async load(t,e){t.asked=!0,this.asking++;try{const i=await this.regions(t.x/qt,t.y/qt,(t.x+1)/qt,(t.y+1)/qt),s=(await this.jobs.ask({do:"city",x:t.x,y:t.y,regions:i})).city;t.city=s,t.plans=new as(s),t.first=s.rows.slice(),s.own.forEach((r,a)=>{const o=t.own.get(r);o?o.push(a):t.own.set(r,[a])}),t.bins=Array.from({length:_r*_r},()=>[]);for(const[r,a]of t.own)t.bins[Ql(s.rows[a[0]*Nn+3])*_r+Ql(s.rows[a[0]*Nn+2])].push(r);if(t.reach=Float32Array.from(s.ids,(r,a)=>U2(s.rows[a*Nn+1]-s.rows[a*Nn])),s.ids.length){const r=new Fe,a=Math.max(1,Math.ceil(s.ids.length*2/ua)),o=new Float32Array(ua*a*4);o.set(s.rows),s.rows=o,r.setAttribute("vert",new ne(s.vert,4)),r.setIndex(new ne(s.idx,1));let l=1/0,c=-1/0;for(let h=0;h<s.ids.length;h++)l=Math.min(l,s.rows[h*Nn]),c=Math.max(c,s.rows[h*Nn+1]);r.boundingSphere=new Hr(new V(t.width/2,(l+c)/2,t.width/2),Math.hypot(t.width*.8,(c-l)/2+20)),t.rows=new Vd(o,ua,a,Zn,vi),t.rows.needsUpdate=!0,t.mesh=new ae(r,new pn({glslVersion:Ke,vertexShader:N2,fragmentShader:F2,uniforms:{...mn,uRows:{value:t.rows},uUnit:{value:t.unit},uFar:{value:this.far},uUp:{value:0}}})),t.mesh.visible=!1,this.group.add(t.mesh),this.buildings+=s.ids.length,this.bytes+=s.vert.byteLength+s.idx.byteLength+o.byteLength}this.onTile(t.key)}catch(i){t.failed=e+5,console.warn(`city ${t.key}:`,i.message)}finally{t.asked=!1,this.asking--}}drop(t){t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),t.rows.dispose(),this.buildings-=t.city.ids.length,this.bytes-=t.city.vert.byteLength+t.city.idx.byteLength+t.city.rows.byteLength),this.tiles.delete(t.key)}ready(t){return!!this.tiles.get(this.keyOf(t))?.city}keyOf(t){return`${Math.floor(nn(t.lon)*qt)}/${Math.floor(sn(t.lat)*qt)}`}at(t){const e=nn(t.lon)*qt,i=sn(t.lat)*qt,s=Math.floor(e),r=Math.floor(i),a=e-s,o=i-r,l=.06;for(const c of o<l?[0,-1]:o>1-l?[0,1]:[0])for(const h of a<l?[0,-1]:a>1-l?[0,1]:[0]){const u=this.tiles.get(`${((s+h)%qt+qt)%qt}/${r+c}`),f=u?.plans?.at((a-h)*ui,(o-c)*ui,t.alt)??-1;if(f>=0)return{tile:u.key,id:u.city.own[f]}}return null}blocks(t,e,i,s){const r=[];for(let a=Math.floor(e*qt);a<=Math.floor(s*qt);a++)for(let o=Math.floor(t*qt);o<=Math.floor(i*qt);o++){const l=this.tiles.get(`${(o%qt+qt)%qt}/${a}`),c=l?.city;if(!l||!c)continue;const h=(u,f)=>Ql((u*qt-f)*ui);for(let u=h(e,a);u<=h(s,a);u++)for(let f=h(t,o);f<=h(i,o);f++)for(const p of l.bins[u*_r+f]){const g=l.own.get(p),v=g[0]*Nn,m=(l.x+c.rows[v+2]/ui)/qt,d=(l.y+c.rows[v+3]/ui)/qt;if(m<t||m>=i||d<e||d>=s)continue;const y=Math.min(...g.map(_=>c.base[_])),x=g.map(_=>({ring:l.plans.ringOf(_).map(([w,E])=>[(l.x+w/ui)/qt,(l.y+E/ui)/qt]),foot:c.rows[_*Nn],top:c.rows[_*Nn+1]})).filter(_=>_.top>y+1&&_.top>_.foot);x.length&&r.push({id:`${l.key}#${p}`,parts:x,ground:y})}}return r}paint(t,e){const i=this.tiles.get(t),s=i?.own.get(e)?.[0];if(!i?.city||s===void 0)return null;const r=i.city.rows,a=s*Nn,o=r[a+4];return{col:[(o>>16)/255,(o>>8&255)/255,(o&255)/255],kind:r[a+7],x:i.x/qt,y:i.y/qt,unit:i.width*qt,base:r[a+5]}}write(t,e,i){const s=t.city;for(const r of t.own.get(e)??[]){const a=r*Nn,[o,l]=i(t.first[a],t.first[a+1],s.base[r]);s.rows[a]=o,s.rows[a+1]=l}t.rows&&(t.rows.needsUpdate=!0)}hide(t,e){const i=this.tiles.get(t);i?.city&&(i.hidden.add(e),this.write(i,e,(s,r,a)=>[a-40,a-40]))}cut(t,e,i){const s=this.tiles.get(t);s?.city&&(s.hidden.delete(e),this.write(s,e,(r,a,o)=>i<o+1||i<=r?[o-40,o-40]:[r,Math.min(a,i)]))}isHidden(t,e){return!!this.tiles.get(t)?.hidden.has(e)}static geo(t,e,i){return{lon:zi(t),lat:Jn(e),alt:i}}}const Mn=32;function O2(){const n=Mn+1,t=[];for(let e=0;e<Mn;e++)t.push(e);for(let e=0;e<Mn;e++)t.push(e*n+Mn);for(let e=Mn;e>0;e--)t.push(Mn*n+e);for(let e=Mn;e>0;e--)t.push(e*n);return t}function z2(){const n=Mn+1,t=[],e=O2();for(let i=0;i<Mn;i++)for(let s=0;s<Mn;s++){const r=i*n+s,a=r+1,o=r+n,l=o+1;t.push(r,o,a,a,o,l)}return e.forEach((i,s)=>{const r=e[(s+1)%e.length],a=n*n+s,o=n*n+(s+1)%e.length;t.push(i,r,a,r,o,a)}),Uint16Array.from(t)}function sd(n,t,e){const i=Mn+1,s=Math.max(0,Math.min(Mn-1e-6,t*Mn)),r=Math.max(0,Math.min(Mn-1e-6,e*Mn)),a=Math.floor(s),o=Math.floor(r),l=s-a,c=r-o,h=o*i+a;return l+c<=1?n[h]+(n[h+1]-n[h])*l+(n[h+i]-n[h])*c:n[h+i+1]+(n[h+i]-n[h+i+1])*(1-l)+(n[h+1]-n[h+i+1])*(1-c)}const tc=6,rd=16,ad=1.9,B2=oe+Ai+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uWidth, uEyeSplit, uFresh;
in vec4 vert; in vec2 slope; out vec3 vP; out vec2 vUv; out vec2 vSlope; out float vMorph; out float vH;
void main() {
  vec3 p = (modelMatrix * vec4(vert.x * uWidth, 0.0, vert.y * uWidth, 1.0)).xyz;
  float d = length(vec3(p.x, p.y + vert.z, p.z));
  vMorph = max(smoothstep(0.72, 0.98, d / uEyeSplit), uFresh);
  vH = mix(vert.z, vert.w, vMorph); p.y += vH;
  p = bend(p); vP = p; vUv = vert.xy; vSlope = slope;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,H2=oe+Wn+`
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
}`;class G2{constructor(t,e,i=11e4){this.jobs=t,this.renderer=e,this.far=i,this.images=new A0(e)}group=new bn;tiles=new Map;index=new ne(z2(),1);images;lately=null;frame=0;asking=0;drawn=0;wanting=0;tile(t,e,i,s){const r=`${t}/${e}/${i}`;let a=this.tiles.get(r);return a||this.tiles.set(r,a={z:t,x:e,y:i,key:r,parent:s,kids:null,mesh:null,data:null,image:null,state:"new",failed:0,used:0,born:0,width:Co*Math.cos(Jn((i+.5)/2**t)*Math.PI/180)/2**t,dist:0}),a.used=this.frame,a}update(t,e){this.frame++,this.drawn=0,this.wanting=0;const i=[],s=[],r=2**tc,a=c=>{const h=2**c.z,u=t.k/h,f=Yi((c.x+.5)/h-t.mx)*t.k,p=((c.y+.5)/h-t.my)*t.k,g=c.data?Math.max(0,c.data.min-t.alt,t.alt-c.data.max):0;return Math.hypot(Math.max(0,Math.abs(f)-u/2),g,Math.max(0,Math.abs(p)-u/2))},o=c=>{if(c.dist=a(c),c.state!=="here"){c.state==="new"&&e>c.failed&&i.push(c),this.wanting++;return}if(c.z<rd&&c.dist<c.width*ad){c.kids=[0,1,2,3].map(u=>this.tile(c.z+1,c.x*2+(u&1),c.y*2+(u>>1),c));const h=c.kids.every(u=>u.state==="here");for(const u of c.kids)h?o(u):(u.dist=a(u),u.state==="new"&&e>u.failed&&i.push(u),u.state!=="here"&&this.wanting++);if(h)return}s.push(c)},l=this.far/t.k;for(let c=Math.max(0,Math.floor((t.my-l)*r));c<=Math.min(r-1,Math.floor((t.my+l)*r));c++)for(let h=Math.floor((t.mx-l)*r);h<=Math.floor((t.mx+l)*r);h++)o(this.tile(tc,(h%r+r)%r,c,null));i.sort((c,h)=>c.z-h.z||c.dist-h.dist);for(const c of i){if(this.asking>=10)break;this.load(c,e)}for(const c of this.tiles.values())c.mesh&&(c.mesh.visible=!1);for(const c of s){const h=c.mesh,u=h.material.uniforms;h.visible=!0,this.drawn++,c.born||(c.born=e),t.place(h,{mx:c.x/2**c.z,my:c.y/2**c.z,alt:0,k:Co*Math.cos(Jn((c.y+.5)/2**c.z)*Math.PI/180)}),u.uEyeSplit.value=c.parent?c.parent.width*ad:1e9,u.uFresh.value=c.parent?Math.max(0,1-(e-c.born)/.7):0}if(this.frame%60===0)for(const c of this.tiles.values())c.used<this.frame-400&&c.state!=="asked"&&this.drop(c)}async load(t,e){t.state="asked",this.asking++;try{const[i,s]=await Promise.all([this.jobs.ask({do:"ground",z:t.z,x:t.x,y:t.y}),this.images.get(t.z,t.x,t.y)]);t.data=i.ground,t.image=s;const r=new Fe;r.setAttribute("vert",new ne(t.data.vert,4)),r.setAttribute("slope",new ne(t.data.slope,2)),r.setIndex(this.index),r.boundingSphere=new Hr(new V(t.width/2,(t.data.min+t.data.max)/2-300,t.width/2),Math.hypot(t.width*.75,(t.data.max-t.data.min)/2+400));const a=t.parent?.image??s,o=t.parent?[(t.x&1)/2,(t.y&1)/2,.5]:[0,0,1],l=s.at(t.z,t.x,t.y),c=t.parent?a.at(t.parent.z,t.parent.x,t.parent.y):l,h=new pn({glslVersion:Ke,vertexShader:B2,fragmentShader:H2,uniforms:{...mn,uWidth:{value:t.width},uEyeSplit:{value:1e9},uFresh:{value:1},uCorner:{value:new $t(t.x%64*t.width,t.y%64*t.width)},uMap:{value:s.tex},uUp:{value:a.tex},uMapAt:{value:new ue(l[0],l[1],l[2],l[2])},uUpAt:{value:new ue(c[0]+o[0]*c[2],c[1]+o[1]*c[2],c[2]*o[2],c[2]*o[2])}}});t.mesh=new ae(r,h),t.mesh.visible=!1,t.mesh.renderOrder=-1,this.group.add(t.mesh),t.state="here",t.born=0}catch(i){t.state="new",t.failed=e+4,console.warn(`ground ${t.key}:`,i.message)}finally{this.asking--}}drop(t){for(const e of t.kids??[])if(this.tiles.has(e.key))return;t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose()),t.image&&this.images.release(t.image),this.tiles.delete(t.key)}heightAt(t,e){const i=nn(t),s=sn(e),r=this.lately;if(r&&r.frame===this.frame){const a=2**r.t.z,o=i*a-r.t.x,l=s*a-r.t.y;if(o>=0&&l>=0&&o<1&&l<1)return sd(r.t.data.h,o,l)}for(let a=rd;a>=tc;a--){const o=2**a,l=Math.floor(i*o),c=Math.floor(s*o),h=this.tiles.get(`${a}/${l}/${c}`);if(h?.data)return this.lately={t:h,frame:this.frame},sd(h.data.h,i*o-l,s*o-c)}return-1/0}ready(t,e,i=14){const s=2**i;return!!this.tiles.get(`${i}/${Math.floor(nn(t)*s)}/${Math.floor(sn(e)*s)}`)?.data}}class V2{n=0;open=new Map;w;constructor(){this.w=[0,1].map(()=>{const t=new Worker(new URL(""+new URL("worker-BmqalSQn.js",import.meta.url).href,import.meta.url),{type:"module"});return t.onmessage=e=>{const i=this.open.get(e.data.n);this.open.delete(e.data.n),e.data.error?i?.no(new Error(e.data.error)):i?.ok(e.data)},t.onerror=e=>console.error("worker:",e.message),t})}ask(t){const e=++this.n;return new Promise((i,s)=>{this.open.set(e,{ok:i,no:s}),this.w[t.do==="ground"?0:1].postMessage({...t,n:e})})}}const ho=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],W2=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]];function q2(n){const t=n.p,e=n.n,i=t.length/3/e,s=[],r=[],a=[];for(let c=0;c<t.length;c+=3)s.push([t[c],t[c+1],t[c+2]]),r.push([0,0,0]);const o=(c,h,u)=>{const f=W2(ho(s[h],s[c]),ho(s[u],s[c]));if(!(Math.sqrt(f[0]*f[0]+f[1]*f[1]+f[2]*f[2])<1e-5)){a.push([c,h,u]);for(const p of[c,h,u])for(let g=0;g<3;g++)r[p][g]+=f[g]}};for(let c=0;c+1<i;c++)for(let h=0;h+1<e;h++){const u=c*e+h,f=u+1,p=u+e+1,g=u+e,v=Math.hypot(...ho(s[u],s[p])),m=Math.hypot(...ho(s[f],s[g]));v<=m?(o(u,f,p),o(u,p,g)):(o(u,f,g),o(f,p,g))}const l=new Map;return s.forEach((c,h)=>{const u=c.map(p=>Math.round(p*1e3)).join(),f=l.get(u);if(f)for(let p=0;p<3;p++)f[p]+=r[h][p];else l.set(u,[...r[h]])}),s.forEach((c,h)=>{const u=l.get(c.map(p=>Math.round(p*1e3)).join()),f=Math.sqrt(u[0]*u[0]+u[1]*u[1]+u[2]*u[2])||1;r[h]=[u[0]/f,u[1]/f,u[2]/f]}),{n:e,m:i,at:s,nr:r,tris:a}}function $2(n,t,e,i,s,r){const a=s[0]-i[0],o=s[1]-i[1],l=s[2]-i[2],c=r[0]-i[0],h=r[1]-i[1],u=r[2]-i[2],f=n-i[0],p=t-i[1],g=e-i[2],v=a*f+o*p+l*g,m=c*f+h*p+u*g,d=(F,z)=>{const N=f-a*F-c*z,q=p-o*F-h*z,X=g-l*F-u*z;return N*N+q*q+X*X};if(v<=0&&m<=0)return d(0,0);const y=n-s[0],x=t-s[1],_=e-s[2],w=a*y+o*x+l*_,E=c*y+h*x+u*_;if(w>=0&&E<=w)return d(1,0);const T=v*E-w*m;if(T<=0&&v>=0&&w<=0)return d(v/(v-w),0);const R=n-r[0],b=t-r[1],M=e-r[2],C=a*R+o*b+l*M,P=c*R+h*b+u*M;if(P>=0&&C<=P)return d(0,1);const I=C*m-v*P;if(I<=0&&m>=0&&P<=0)return d(0,m/(m-P));const O=w*P-C*E;if(O<=0&&E-w>=0&&C-P>=0){const F=(E-w)/(E-w+(C-P));return d(1-F,F)}const B=1/(O+I+T);return d(I*B,T*B)}function X2(n){const t=q2(n),e=n.hz??.2,i=[1/0,1/0,1/0,-1/0,-1/0,-1/0],s=[];for(let r=0;r<t.tris.length;r+=6){const a=t.tris.slice(r,r+6).map(([l,c,h])=>[t.at[l],t.at[c],t.at[h]]),o=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const l of a)for(const c of l)for(let h=0;h<3;h++)o[h]=Math.min(o[h],c[h]-e),o[h+3]=Math.max(o[h+3],c[h]+e);for(let l=0;l<3;l++)i[l]=Math.min(i[l],o[l]),i[l+3]=Math.max(i[l+3],o[l+3]);s.push({bb:o,t:a})}return{bb:i,d:(r,a,o)=>{let l=1/0;for(const c of s){const h=c.bb,u=Math.max(h[0]-r,r-h[3],0),f=Math.max(h[1]-a,a-h[4],0),p=Math.max(h[2]-o,o-h[5],0);if(!(u*u+f*f+p*p>l))for(const[g,v,m]of c.t){const d=$2(r,a,o,g,v,m);d<l&&(l=d)}}return Math.sqrt(l)-e}}}const od=new WeakMap;function Y2(n){return n.mesh==="prims"?.03:Math.max(.03,n.res/2)}const L0=2;function ph(n,t,e,i){const s=Math.abs(n)-e,r=Math.abs(t)-i,a=s>0?s:0,o=r>0?r:0;return Math.sqrt(a*a+o*o)+Math.min(Math.max(s,r),0)}function D0(n,t,e,i){const s=Math.hypot(n/e,t/i),r=Math.hypot(n/(e*e),t/(i*i));return r<1e-9?-Math.min(e,i):s*(s-1)/r}function K2(n,t,e){const i=Math.sqrt(3);let s=Math.abs(n)-e,r=t+e/i;if(s+i*r>0){const a=(s-i*r)/2,o=(-i*s-r)/2;s=a,r=o}return s-=Math.min(Math.max(s,-2*e),0),-Math.sqrt(s*s+r*r)*Math.sign(r)}function ld(n,t,e,i){let s=1/0,r=!1;for(let a=0,o=t-1;a<t;o=a++){const l=n[o*2],c=n[o*2+1],h=n[a*2],u=n[a*2+1],f=h-l,p=u-c,g=e-l,v=i-c,m=Math.max(0,Math.min(1,(g*f+v*p)/(f*f+p*p||1))),d=g-f*m,y=v-p*m,x=d*d+y*y;x<s&&(s=x),c>i!=u>i&&e<f*(i-c)/(p||1e-12)+l&&(r=!r)}return r?-Math.sqrt(s):Math.sqrt(s)}const j2=n=>{const t=Math.min(1,Math.abs(n));return t*t*Math.sqrt(t)};function cd(n,t,e,i){const s=2*Math.PI/i,r=Math.sqrt(n*n+t*t);let a=Math.atan2(t,n);a-=s*Math.floor(a/s)+s/2;const o=r*Math.sin(a),l=r*Math.cos(a);return{d:l-e*Math.cos(s/2),t:l>1e-6?o/(l*Math.tan(s/2)):0}}function Z2(n,t,e,i,s,r){const a=n.yaw??0,o=Math.cos(a),l=Math.sin(a),c=n.lift,h=n.s==="round",u=n.n??0;if(a)for(let m=0;m<e;m++){const d=t[m*5+1],y=t[m*5+2],x=t[m*5+3],_=t[m*5+4],w=h?Math.max(x,_):Math.abs(o)*x+Math.abs(l)*_,E=h?w:Math.abs(l)*x+Math.abs(o)*_;s=m?[Math.min(s[0],d-w),Math.min(s[1],y-E),s[2],Math.max(s[3],d+w),Math.max(s[4],y+E),s[5]]:[d-w,y-E,s[2],d+w,y+E,s[5]]}if(c)for(let m=0;m<e;m++)s=[s[0],s[1],s[2],s[3],s[4],Math.max(s[5],t[m*5]+c[m])];const f=t[0],p=t[(e-1)*5],g=m=>{let d=0;for(;d+2<e&&m>t[(d+1)*5];)d++;return[d,Math.min(1,Math.max(0,(m-t[d*5])/Math.max(1e-6,t[(d+1)*5]-t[d*5])))]},v=(m,d)=>{let y=f+d*c[0];if(m<=y)return m-d*c[0];for(let x=0;x+1<e;x++){const _=t[x*5],w=t[(x+1)*5],E=w+d*c[x+1];if(m<=E&&E>y)return _+(w-_)*(m-y)/(E-y);y=E}return m-d*c[e-1]};return{sub:n.sub===1,k:n.k??0,look:n.look??0,bb:r(s),d:(m,d,y)=>{let x=c?v(y,1):y;for(let _=c?0:4;;_++){const[w,E]=g(x),T=F=>t[w*5+F]+(t[(w+1)*5+F]-t[w*5+F])*E,R=m-T(1),b=d-T(2),M=T(3),C=T(4),P=o*R+l*b,I=-l*R+o*b;if(_<4){const F=Math.abs(P)/Math.max(.001,M),z=Math.abs(I)/Math.max(.001,C),N=u?cd(P,I*M/Math.max(.001,C),M,u):null,q=j2(N?N.t:Math.max(F,z)>1e-6?Math.min(F,z)/Math.max(F,z):0),X=N?1+N.d/Math.max(.001,M*Math.cos(Math.PI/u)):Math.max(F,z);x=v(y,q*Math.min(1,Math.max(0,X)));continue}const O=u&&u<16?cd(P,I*M/Math.max(.001,C),M,u).d*Math.min(1,C/Math.max(.001,M)):h?D0(P,I,M,C):ph(P,I,M,C),B=aa(O*i[w],Math.max(f-x,x-p));return B>0&&i[w]<.5?Math.max(B,Mr(s,m,d,y)):B}}}}function aa(n,t){return t>0?n>0?Math.sqrt(n*n+t*t):t:n>t?n:t}function J2(n){const t=Q2(n),e=n.cut;if(!e?.length)return t;const i=t.d;let s=t.bb[5];for(const[r,a,o,l]of e)o>.05&&(s=Math.min(s,(l-Math.min(r*t.bb[0],r*t.bb[3])-Math.min(a*t.bb[1],a*t.bb[4]))/o));return{...t,bb:[t.bb[0],t.bb[1],t.bb[2],t.bb[3],t.bb[4],Math.max(t.bb[2],s)],d:(r,a,o)=>{let l=i(r,a,o);for(let c=0;c<e.length;c++){const h=e[c],u=h[0]*r+h[1]*a+h[2]*o-h[3];u>l&&(l=u)}return l}}}function Q2(n){const t=n.k??0,e=n.look??0,i=n.sub===1,s=n.round??0,r=x=>[x[0]-t,x[1]-t,x[2]-t,x[3]+t,x[4]+t,x[5]+t];if(n.t==="box"){const[x,_,w]=n.c,[E,T,R]=n.e,b=n.yaw??0,M=Math.cos(b),C=Math.sin(b),P=Math.abs(M)*E+Math.abs(C)*T,I=Math.abs(C)*E+Math.abs(M)*T;return{sub:i,k:t,look:e,bb:r([x-P,_-I,w-R,x+P,_+I,w+R]),d:(O,B,F)=>{const z=O-x,N=B-_,q=M*z+C*N,X=-C*z+M*N,Q=Math.abs(q)-E,ft=Math.abs(X)-T,vt=Math.abs(F-w)-R;return Math.hypot(Math.max(Q,0),Math.max(ft,0),Math.max(vt,0))+Math.min(Math.max(Q,ft,vt),0)}}}if(n.t==="patch"){const x=X2(n);return{sub:i,k:t,look:e,bb:r(x.bb),d:x.d}}if(n.t==="slab"){const[x,_,w]=n.c,[E,T,R]=n.e,b=n.a,M=Math.hypot(b[0],b[1],b[2])||1,C=n.roll??0,P=[b[0]/M,b[1]/M,b[2]/M];let I=[-P[1],P[0],0];const O=Math.hypot(I[0],I[1]);I=O<1e-6?[0,1,0]:[I[0]/O,I[1]/O,0];const B=[P[1]*I[2]-P[2]*I[1],P[2]*I[0]-P[0]*I[2],P[0]*I[1]-P[1]*I[0]],F=Math.cos(C),z=Math.sin(C),N=[0,1,2].map(Q=>F*I[Q]+z*B[Q]),q=[0,1,2].map(Q=>-z*I[Q]+F*B[Q]),X=[0,1,2].map(Q=>Math.abs(P[Q])*E+Math.abs(N[Q])*T+Math.abs(q[Q])*R);return{sub:i,k:t,look:e,bb:r([x-X[0],_-X[1],w-X[2],x+X[0],_+X[1],w+X[2]]),d:(Q,ft,vt)=>{const Dt=Q-x,_t=ft-_,K=vt-w,tt=Math.abs(Dt*P[0]+_t*P[1]+K*P[2])-E,dt=Math.abs(Dt*N[0]+_t*N[1]+K*N[2])-T,Ct=Math.abs(Dt*q[0]+_t*q[1]+K*q[2])-R;return Math.hypot(Math.max(tt,0),Math.max(dt,0),Math.max(Ct,0))+Math.min(Math.max(tt,dt,Ct),0)}}}if(n.t==="ell"){const[x,_,w]=n.c,[E,T,R]=n.e;return{sub:i,k:t,look:e,bb:r([x-E,_-T,w-R,x+E,_+T,w+R]),d:(b,M,C)=>{const P=b-x,I=M-_,O=C-w,B=Math.hypot(P/E,I/T,O/R),F=Math.hypot(P/(E*E),I/(T*T),O/(R*R));return F<1e-9?-Math.min(E,T,R):B*(B-1)/F}}}if(n.t==="loft"){const x=n.p,_=x.length/5;let w=[1/0,1/0,x[0],-1/0,-1/0,x[(_-1)*5]];for(let b=0;b<_;b++){const M=x[b*5+1],C=x[b*5+2],P=x[b*5+3],I=x[b*5+4];w=[Math.min(w[0],M-P),Math.min(w[1],C-I),w[2],Math.max(w[3],M+P),Math.max(w[4],C+I),w[5]]}const E=[];for(let b=0;b+1<_;b++){const M=Math.max(1e-6,x[(b+1)*5]-x[b*5]);let C=0;for(const[P,I]of[[1,3],[2,4]]){const O=x[b*5+P]-x[b*5+I],B=x[(b+1)*5+P]-x[(b+1)*5+I],F=x[b*5+P]+x[b*5+I],z=x[(b+1)*5+P]+x[(b+1)*5+I];C=Math.max(C,Math.abs(B-O)/M,Math.abs(z-F)/M)}E.push(1/Math.sqrt(1+C*C))}const T=x[0],R=x[(_-1)*5];return n.lift||n.n||n.yaw?Z2(n,x,_,E,w,r):{sub:i,k:t,look:e,bb:r(w),d:(b,M,C)=>{let P=0;for(;P+2<_&&C>x[(P+1)*5];)P++;const I=x[P*5],O=x[(P+1)*5],B=Math.min(1,Math.max(0,(C-I)/Math.max(1e-6,O-I))),F=vt=>x[P*5+vt]+(x[(P+1)*5+vt]-x[P*5+vt])*B,z=b-F(1),N=M-F(2),q=F(3),X=F(4),Q=(n.s==="round"?D0(z,N,q,X):ph(z,N,q-s,X-s)-s)*E[P],ft=aa(Q,Math.max(T-C,C-R));return ft>0&&E[P]<.5?Math.max(ft,Mr(w,b,M,C)):ft}}}if(n.t==="prism"){const x=n.p,_=x.length/2,[w,E]=n.z;let T=[1/0,1/0,w,-1/0,-1/0,E];for(let b=0;b<_;b++)T=[Math.min(T[0],x[b*2]),Math.min(T[1],x[b*2+1]),w,Math.max(T[3],x[b*2]),Math.max(T[4],x[b*2+1]),E];const R=n.q;if(R){let b=0;for(let P=0;P<_;P++)T=[Math.min(T[0],R[P*2]),Math.min(T[1],R[P*2+1]),w,Math.max(T[3],R[P*2]),Math.max(T[4],R[P*2+1]),E];for(let P=0,I=_-1;P<_;I=P++)for(const O of[x,R]){const B=O[P*2]-O[I*2],F=O[P*2+1]-O[I*2+1],z=Math.hypot(B,F);if(!(z<1e-6))for(const N of[P,I])b=Math.max(b,Math.abs((R[N*2]-x[N*2])*F-(R[N*2+1]-x[N*2+1])*B)/z/Math.max(1e-6,E-w))}const M=1/Math.sqrt(1+b*b),C=new Float64Array(_*2);return{sub:i,k:t,look:e,bb:r(T),d:(P,I,O)=>{const B=Math.min(1,Math.max(0,(O-w)/(E-w)));for(let z=0;z<_*2;z++)C[z]=x[z]+(R[z]-x[z])*B;const F=aa(ld(C,_,P,I)*M,Math.max(w-O,O-E));return F>0&&M<.5?Math.max(F,Mr(T,P,I,O)):F}}}return{sub:i,k:t,look:e,bb:r(T),d:(b,M,C)=>aa(ld(x,_,b,M),Math.max(w-C,C-E))}}const a=n.p,o=a.length/4,l=n.s??"square",c=n.hz??0,h=n.frame==="local",u=x=>l==="rect"?Math.hypot(x,c):x*(l==="square"?1.42:l==="tri"?1.16:1);let f=a[(o-1)*4]-a[0],p=a[(o-1)*4+1]-a[1],g=Math.hypot(f,p);g<1e-6&&(f=1,p=0,g=1);const v=[p/g,-f/g,0],m=[];for(let x=0;x+1<o;x++){const _=a[x*4],w=a[x*4+1],E=a[x*4+2],T=a[x*4+4]-_,R=a[x*4+5]-w,b=a[x*4+6]-E,M=Math.hypot(T,R,b);if(M<1e-6)continue;const C=T/M,P=R/M,I=b/M,O=Math.hypot(C,P),B=h&&O>.001?[P/O,-C/O,0]:v,F=B[0]*C+B[1]*P;let z=[B[0]-F*C,B[1]-F*P,-F*I];const N=Math.hypot(z[0],z[1],z[2])||1;z=z.map(X=>X/N);const q=[z[1]*I-z[2]*P,z[2]*C-z[0]*I,z[0]*P-z[1]*C];m.push({ax:_,ay:w,az:E,tx:C,ty:P,tz:I,len:M,ra:a[x*4+3],rb:a[x*4+7],s1:z,s2:q,e0:0,e1:0,bb:[0,0,0,0,0,0]})}for(let x=0;x+1<m.length;x++){const _=m[x],w=m[x+1],E=Math.max(-1,Math.min(1,_.tx*w.tx+_.ty*w.ty+_.tz*w.tz)),T=Math.acos(E)/2,R=u(_.rb)*Math.tan(Math.min(T,1.2));_.e1=R,w.e0=R}for(const x of m){const _=u(Math.max(x.ra,x.rb)),w=x.ax+x.tx*(x.len+x.e1),E=x.ay+x.ty*(x.len+x.e1),T=x.az+x.tz*(x.len+x.e1),R=x.ax-x.tx*x.e0,b=x.ay-x.ty*x.e0,M=x.az-x.tz*x.e0;x.bb=[Math.min(R,w)-_,Math.min(b,E)-_,Math.min(M,T)-_,Math.max(R,w)+_,Math.max(b,E)+_,Math.max(M,T)+_]}let d=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let x=0;x<o;x++){const _=u(a[x*4+3]);d=[Math.min(d[0],a[x*4]-_),Math.min(d[1],a[x*4+1]-_),Math.min(d[2],a[x*4+2]-_),Math.max(d[3],a[x*4]+_),Math.max(d[4],a[x*4+1]+_),Math.max(d[5],a[x*4+2]+_)]}for(const x of m)for(let _=0;_<3;_++)d[_]=Math.min(d[_],x.bb[_]),d[_+3]=Math.max(d[_+3],x.bb[_+3]);const y=[];for(let x=0;x<m.length;x+=8){const _=m.slice(x,x+8),w=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const E of _)for(let T=0;T<3;T++)w[T]=Math.min(w[T],E.bb[T]),w[T+3]=Math.max(w[T+3],E.bb[T+3]);y.push({bb:w,segs:_})}return{sub:i,k:t,look:e,bb:r(d),d:(x,_,w)=>{let E=1/0;for(let T=0;T<y.length;T++){const R=y[T];if(!(Mr(R.bb,x,_,w)>=E))for(let b=0;b<R.segs.length;b++){const M=R.segs[b];if(E<1e9&&Mr(M.bb,x,_,w)>=E)continue;const C=x-M.ax,P=_-M.ay,I=w-M.az,O=C*M.tx+P*M.ty+I*M.tz,B=Math.min(1,Math.max(0,O/M.len)),F=M.ra+(M.rb-M.ra)*B;let z;if(l==="round"){const N=C-M.tx*B*M.len,q=P-M.ty*B*M.len,X=I-M.tz*B*M.len;z=Math.sqrt(N*N+q*q+X*X)-F}else{const N=C*M.s1[0]+P*M.s1[1]+I*M.s1[2],q=C*M.s2[0]+P*M.s2[1]+I*M.s2[2],X=(l==="tri"?K2(N,q,F-s*1.732):ph(N,q,F-s,(l==="rect"?c:F)-s))-s;z=aa(X,Math.max(-O-M.e0,O-M.len-M.e1))}z<E&&(E=z)}}return E}}}function I0(n){let t=od.get(n);if(t)return t;const e=n.prims.map(J2),i=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const o of e)if(!o.sub)for(let l=0;l<3;l++)i[l]=Math.min(i[l],o.bb[l]),i[l+3]=Math.max(i[l+3],o.bb[l+3]);i[2]=Math.max(i[2],-L0);const s=n.clip,r=n.whole?[...n.whole]:[...i];let a;if(s){const o=Y2(n);a=[s[0]-o,s[1]-o,s[2]+o,s[3]+o],i[0]=Math.max(i[0],a[0]),i[1]=Math.max(i[1],a[1]),i[3]=Math.min(i[3],a[2]),i[4]=Math.min(i[4],a[3])}return t={prims:e,bb:i,exact:n.prims.every(o=>o.t!=="ell"&&!o.lift&&!(o.t!=="tube"&&o.k)),...s?{clip:s,draw:a,whole:r}:{}},od.set(n,t),t}function Mr(n,t,e,i){const s=n[0]-t>0?n[0]-t:t-n[3]>0?t-n[3]:0,r=n[1]-e>0?n[1]-e:e-n[4]>0?e-n[4]:0,a=n[2]-i>0?n[2]-i:i-n[5]>0?i-n[5]:0;return Math.sqrt(s*s+r*r+a*a)}function tb(n,t,e,i,s){const r=eb(n,t,e,i),a=n.draw;return a?Math.max(r,a[0]-t,t-a[2],a[1]-e,e-a[3]):r}function eb(n,t,e,i,s){let r=1e9;for(const a of n.prims){const o=Mr(a.bb,t,e,i);if(a.sub){if(o>Math.abs(r)+a.k)continue;const c=-a.d(t,e,i);if(a.k>0){const h=Math.max(a.k-Math.abs(r-c),0)/a.k;r=Math.max(r,c)+h*h*a.k/4}else r=Math.max(r,c);continue}if(o>r+a.k)continue;const l=a.d(t,e,i);if(a.k>0){const c=Math.max(a.k-Math.abs(r-l),0)/a.k;r=Math.min(r,l)-c*c*a.k/4}else r=Math.min(r,l)}return Math.max(r,-(i+L0))}function nb(n,t,e){const i=t-n.x,s=e-n.y,r=Math.cos(n.yaw),a=Math.sin(n.yaw);return[i*r+s*a,-i*a+s*r]}function ib(n,t,e,i){const s=I0(n),[r,a]=nb(n,t,e);return r<s.bb[0]||a<s.bb[1]||i<0||r>s.bb[3]||a>s.bb[4]||i>s.bb[5]?!1:tb(s,r,a,i)<0}const sb=n=>({...n,x:0,y:0,yaw:n.yaw*Math.PI/180}),rb=[...["localhost","127.0.0.1"].includes(globalThis.location?.hostname??"")?["/landmarks/"]:[],"https://chaboud.github.io/pewpew-play/strollzilla/landmarks/"],ec=9e3,ab=oe+Ai+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uUp, uTall; in vec3 position; in vec3 normal; in vec4 color; out vec3 vP, vN, vW; out vec4 vC;
void main() { vec3 q = position; vec4 p = modelMatrix * vec4(q.x, q.y - (1.0 - uUp) * uTall, q.z, 1.0); vP = bend(p.xyz); vN = normal; vW = position; vC = color; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,ob=oe+Wn+nu+`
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
}`;class lb{constructor(t,e){this.jobs=t,this.heightAt=e}group=new bn;cells=new Map;stands=new Map;mat=()=>new pn({glslVersion:Ke,vertexShader:ab,fragmentShader:ob,side:Qe,uniforms:{...mn,uUp:{value:0},uTall:{value:0}}});near=[];nearKey="";asking=0;async read(t){for(const e of rb)try{const i=await fetch(e+t);if(i.ok&&i.headers.get("content-type")?.includes("json"))return await i.json()}catch{}return null}cell(t,e){const i=`${t}_${e}`;let s=this.cells.get(i);return s||this.cells.set(i,s=this.read(`near/${i}.json`).then(r=>r??[])),s}around(t,e,i){const s=[];for(let r=Math.floor((e-i)/2);r<=Math.floor((e+i)/2);r++)for(let a=Math.floor((t-i)/2);a<=Math.floor((t+i)/2);a++)s.push(this.cell(a,r));return s}async regions(t,e,i,s){const r=(await Promise.all(this.around(zi((t+i)/2),Jn((e+s)/2),.05))).flat(),a=[];for(const o of r){const l=o.region?.map(([c,h])=>[nn(c),sn(h)]);l?.some(([c,h])=>c>t-2e-5&&c<i+2e-5&&h>e-2e-5&&h<s+2e-5)&&a.push(l)}return a}update(t,e,i){const s=`${Math.floor(t.at.lon*20)}/${Math.floor(t.at.lat*20)}`;s!==this.nearKey&&(this.nearKey=s,Promise.all(this.around(t.at.lon,t.at.lat,.15)).then(a=>{this.near=a.flat()}));for(const a of this.near){if(this.stands.has(a.id))continue;Math.hypot(Yi(nn(a.lon)-t.mx),sn(a.lat)-t.my)*t.k<ec&&this.stands.set(a.id,{e:a,def:null,lm:null,mesh:null,anchor:vr({lon:a.lon,lat:a.lat,alt:0}),based:!1,reach:0,base:0,asked:!1,failed:0})}const r=[...this.stands.values()].map(a=>({s:a,d:Math.hypot(Yi(a.anchor.mx-t.mx),a.anchor.my-t.my)*t.k})).sort((a,o)=>a.d-o.d);for(const{s:a,d:o}of r){if(!a.mesh){o>ec*1.3?this.stands.delete(a.e.id):!a.asked&&e>a.failed&&this.asking<3&&this.load(a,e);continue}if(o>ec*1.3){this.group.remove(a.mesh),a.mesh.geometry.dispose(),a.mesh.material.dispose(),this.stands.delete(a.e.id);continue}const l=a.mesh.material.uniforms;if(!a.based){const c=this.heightAt(a.e.lon,a.e.lat);c>-1/0&&(a.base=a.base?a.base+(c-a.base)*Math.min(1,i*3):c,a.anchor.alt=a.base)}l.uUp.value=Math.min(1,l.uUp.value+i/1.2),a.mesh.visible=!0,t.place(a.mesh,a.anchor)}}async load(t,e){t.asked=!0,this.asking++;try{const i=await this.read(`${t.e.id}.json`);if(!i)throw new Error("not in the store");const s=(await this.jobs.ask({do:"landmark",def:i})).landmark,r=new Fe,a=this.mat();r.setAttribute("position",new ne(s.pos,3)),r.setAttribute("normal",new ne(s.nrm,3,!0)),r.setAttribute("color",new ne(s.col,4,!0)),r.setIndex(new ne(s.idx,1)),r.computeBoundingSphere(),a.uniforms.uTall.value=i.h,t.def=i,t.based=s.based,t.reach=s.reach,t.base=i.base??0,t.lm=sb(i),I0(t.lm),t.mesh=new ae(r,a),t.mesh.visible=!1,this.group.add(t.mesh)}catch(i){t.failed=e+20,console.warn(`landmark ${t.e.id}:`,i.message)}finally{t.asked=!1,this.asking--}}at(t){for(const e of this.stands.values()){if(!e.lm||!e.def)continue;const i=Pe({lon:e.e.lon,lat:e.e.lat,alt:e.base},t);if(!(Math.hypot(...i)>e.reach+5)&&ib(e.lm,i[0],-i[2],i[1]))return{id:e.def.id,name:e.def.name}}return null}get count(){let t=0;for(const e of this.stands.values())e.mesh&&t++;return t}get waiting(){let t=0;for(const e of this.stands.values())e.asked&&t++;return t}}const cb=32,_n=300,hd=2600,fr=31,ud=_n/(fr-1);function hb(n,t,e,i){const s=e*_n,r=i*_n,a=c=>t.mx+c/t.k,o=c=>t.my-c/t.k,l=new Float32Array(fr*fr);for(let c=0;c<fr;c++)for(let h=0;h<fr;h++)l[c*fr+h]=n.ground(a(s+h*ud),o(r+c*ud));return{i:e,j:i,h:l,blocks:n.blocks(a(s),o(r+_n),a(s+_n),o(r))}}const fd=14,ub=4,fb=oe+Ai+`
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
}`,db=oe+Wn+nu+`
in vec3 vP, vN, vW, vF; flat in float vOut; uniform vec4 uPaint; out vec4 o;
void main() {
  vec3 n = normalize(vN), f = normalize(vF); float px = length(vP) * 0.0011 + 0.25 * max(length(dFdx(vP)), length(dFdy(vP)));
  vec3 c = vOut > 0.5 ? facade(vW, f, n, normalize(vP), uPaint.rgb, uPaint.w, px) : inside(vW, n);
  o = film(air(c, vP));
}`,pb=oe+Ai+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position; in vec3 normal; in vec4 wall; out vec3 vP, vN, vW; out float vOut;
void main() { vP = bend((modelMatrix * vec4(position, 1.0)).xyz); vN = mat3(modelMatrix) * normal; vW = wall.xyz; vOut = wall.w; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,mb=oe+Wn+`
in vec3 vP, vN, vW; in float vOut; out vec4 o;
void main() {
  if (vOut < 0.12) discard;
  vec3 n = normalize(vN); float a = noise(vW.xz * 1.1), b = noise(vW.xz * 3.7 + 9.0);
  n = normalize(n + 0.5 * vec3(noise(vW.xz * 2.3) - 0.5, 0.0, noise(vW.zx * 2.3 + 5.0) - 0.5));
  o = film(air(mix(vec3(0.30, 0.27, 0.24), vec3(0.52, 0.47, 0.41), a) * (0.6 + 0.7 * b) * light(n), vP));
}`,dd=new ne(new Uint16Array([0,1,2,0,2,3]),1),gb=(()=>{const n=cb+1,t=[];for(let e=0;e<n-1;e++)for(let i=0;i<n-1;i++){const s=e*n+i;t.push(s,s+1,s+n+1,s,s+n+1,s+n)}return new ne(Uint16Array.from(t),1)})();class vb{constructor(t,e){this.site=t,this.cities=e,this.worker.onmessage=i=>{this.out--,i.data.run===this.run&&this.answer(i.data),this.waiting.splice(0).forEach(s=>s())},this.worker.onerror=i=>console.error("wreck:",i.message),this.group.visible=!1}group=new bn;mat=new pn({glslVersion:Ke,vertexShader:fb,fragmentShader:db,uniforms:{...mn,uCell:{value:1},uL:{value:new V},uB:{value:new V},uYaw:{value:new $t(1,0)},uBYaw:{value:new $t(1,0)},uWall:{value:new ue},uPaint:{value:new ue}}});heap=new pn({glslVersion:Ke,vertexShader:pb,fragmentShader:mb,uniforms:{...mn}});grids=new Map;pieces=new Map;heaps=new Map;standing=new Map;poses=new Map;bursts=[];worker=new Worker(new URL(""+new URL("wreck.worker-COkOrWfY.js",import.meta.url).href,import.meta.url),{type:"module"});frame=null;run=0;sent=new Set;queue=[];out=0;owed=0;idle=0;struck=!1;heard={felled:0,landed:[]};busy=!1;ms=0;waiting=[];tell(t){this.worker.postMessage(t)}here(t){const e=this.frame;return[Yi(nn(t.lon)-e.mx)*e.k,-(sn(t.lat)-e.my)*e.k,t.alt]}geo(t,e,i){const s=this.frame;return{lon:zi(s.mx+t/s.k),lat:Jn(s.my-e/s.k),alt:i}}left(t){if(!this.frame)return!1;const e=this.here(t);return Math.hypot(e[0],e[1])>hd}open(t){this.frame={mx:nn(t.lon),my:sn(t.lat),k:Xs(t.lat)},this.run++,this.sent.clear(),this.queue.length=0,this.busy=!1,this.owed=0,this.tell({do:"open",run:this.run,frame:this.frame})}give(t,e){const i=`${t}_${e}`;this.sent.has(i)||(this.sent.add(i),this.tell({do:"patch",patch:hb(this.site,this.frame,t,e)}))}near(t,e){(!this.frame||!this.standing.size&&!this.busy&&!this.struck&&this.left(t))&&this.open(t);const i=this.queue.shift();if(i){this.give(i[0],i[1]);return}const[s,r]=this.here(t),a=Math.floor(s/_n),o=Math.floor(r/_n);if(!(Math.hypot(s,r)>hd*1.4)){for(const[l,c]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]])if(!this.sent.has(`${a+l}_${o+c}`)&&e(this.geo((a+l+.5)*_n,(o+c+.5)*_n,0))){this.give(a+l,o+c);return}}}hit(t){this.frame||this.open(t.at);const[e,i]=this.here(t.at),s=Math.floor(e/_n),r=Math.floor(i/_n),a=t.r+40;for(let o=r-1;o<=r+1;o++)for(let l=s-1;l<=s+1;l++)this.sent.has(`${l}_${o}`)||(e>l*_n-a&&e<(l+1)*_n+a&&i>o*_n-a&&i<(o+1)*_n+a?this.give(l,o):this.queue.some(c=>c[0]===l&&c[1]===o)||this.queue.push([l,o]));this.tell({do:"hit",blow:{at:{...t.at},v:[...t.v],r:t.r}}),this.struck=this.busy=!0,this.idle=0,this.bursts.push({at:{...t.at},r:t.r,v:[0,0,0],kind:"chips"})}tick(){this.frame&&this.struck&&(this.busy||this.idle++<30)&&(this.owed=Math.min(this.owed+1,8),this.out<2&&(this.tell({do:"step",ticks:this.owed}),this.out++,this.owed=0));const t=this.heard;return(t.felled||t.landed.length)&&(this.heard={felled:0,landed:[]}),t}async caught(){for(;this.out>0;)await new Promise(t=>this.waiting.push(t))}solid(t){if(!this.standing.size)return null;const[e,i,s]=this.here(t);for(const[r,{solid:a}]of this.standing){if(!a||s<a.oz)continue;const o=Math.cos(a.yaw),l=Math.sin(a.yaw),c=Math.floor((e*o+i*l-a.ox)/a.cell),h=Math.floor((-e*l+i*o-a.oy)/a.cell),u=Math.floor((s-a.oz)/a.cell);if(c>=0&&h>=0&&c<a.nx&&h<a.ny&&u<a.nz&&a.mat[c+a.nx*(h+a.ny*u)])return r}return null}*tops(){for(const t of this.standing.values())yield[t.id,t.top]}get opened(){return this.standing.size>0}answer(t){this.busy=t.busy,t.busy&&(this.idle=0),this.ms+=(t.ms/t.ticks-this.ms)*.08,this.heard.felled+=t.felled.length;for(const e of t.standing){const i=e.id.indexOf("#"),s=!this.standing.has(e.id);this.standing.set(e.id,e),this.put(this.grids,e.id,e.mesh,e.id),s&&this.cities.hide(e.id.slice(0,i),e.id.slice(i+1))}for(const e of t.pieces)this.put(this.pieces,e.id,e.mesh,e.of);for(let e=0;e<t.poses.length;e+=fd)this.poses.set(t.poses[e],t.poses.subarray(e,e+fd));for(const e of t.gone)this.put(this.pieces,e,null,""),this.poses.delete(e);for(const e of t.heaps)this.lay(e.key,e.pos,e.nrm,e.wall);for(let e=0;e<t.puffs.length;e+=ub)this.bursts.push({at:this.geo(t.puffs[e],t.puffs[e+1],t.puffs[e+2]),r:t.puffs[e+3],v:[0,0,0],kind:"dust"});for(let e=0;e<t.landed.length;e+=4)this.heard.landed.push({at:this.geo(t.landed[e],t.landed[e+1],t.landed[e+2]),r:t.landed[e+3]})}put(t,e,i,s){const r=t.get(e);if(!i){r&&(this.group.remove(r),r.geometry.dispose(),t.delete(e));return}const a=new Cr;if(a.setIndex(dd),a.setAttribute("face",new vs(i.faces,4)),a.instanceCount=i.faces.length/4,a.boundingSphere=new Hr(new V(i.ball[0],i.ball[2],-i.ball[1]),i.ball[3]),r){r.geometry.dispose(),r.geometry=a,Object.assign(r.userData.look,{cell:i.cell}),r.userData.look.l.set(...i.l);return}const o=new ae(a,this.mat),l=this.look(i,s);o.userData.look=l,o.onBeforeRender=()=>{const c=this.mat.uniforms;c.uCell.value=l.cell,c.uL.value=l.l,c.uB.value=l.b,c.uYaw.value=l.yaw,c.uBYaw.value=l.byaw,c.uWall.value=l.wall,c.uPaint.value=l.paint,this.mat.uniformsNeedUpdate=!0},this.group.add(o),t.set(e,o)}look(t,e){const i=this.frame,s=e.indexOf("#"),r=this.cities.paint(e.slice(0,s),e.slice(s+1))??{col:[.7,.68,.64],kind:1.5,x:i.mx,y:i.my,unit:i.k,base:0};return{cell:t.cell,l:new V(...t.l),b:new V(...t.b),yaw:new $t(Math.cos(t.yaw),Math.sin(t.yaw)),byaw:new $t(Math.cos(t.byaw),Math.sin(t.byaw)),wall:new ue((i.mx-r.x)*r.unit,(i.my-r.y)*r.unit,r.unit/i.k,r.base),paint:new ue(...r.col,r.kind)}}lay(t,e,i,s){const r=this.heaps.get(t);if(!e){r&&(this.group.remove(r),r.geometry.dispose(),this.heaps.delete(t));return}const a=new Fe;if(a.setIndex(gb),a.setAttribute("position",new ne(e,3)),a.setAttribute("normal",new ne(i,3)),a.setAttribute("wall",new ne(s,4)),a.computeBoundingSphere(),r){r.geometry.dispose(),r.geometry=a;return}const o=new ae(a,this.heap);this.group.add(o),this.heaps.set(t,o)}update(t,e){if(this.group.visible=!!this.frame&&this.standing.size>0,!this.group.visible)return;const i=this.frame;t.place(this.group,{mx:i.mx,my:i.my,alt:0,k:i.k});for(const[s,r]of this.poses){const a=this.pieces.get(s);if(!a)continue;const o=r[13]===1;if(o&&a.userData.still)continue;const l=a.userData.seen?1-Math.exp(-e*22):1;nc.set(r[1],r[3],-r[2]),a.position.lerp(nc,l),pd.set(r[4],r[6],-r[5],r[7]),a.quaternion.slerp(pd,l),a.userData.seen=!0,a.userData.still=o&&a.position.distanceToSquared(nc)<1e-4,!o&&r[11]>20&&Math.hypot(r[8],r[9],r[10])>6&&Math.random()<e*5&&this.bursts.push({at:this.geo(r[1],r[2],r[3]),r:Math.min(26,r[12]*1.1),v:[r[8]*.25,r[10]*.2,-r[9]*.25],kind:"dust"})}}drop(){for(const t of[this.grids,this.pieces,this.heaps]){for(const e of t.values())this.group.remove(e),e.geometry.dispose();t.clear()}this.standing.clear(),this.poses.clear(),this.frame=null,this.run++,this.busy=this.struck=!1,this.owed=0,this.tell({do:"drop"})}get counts(){return{grids:this.grids.size,pieces:this.pieces.size,heaps:this.heaps.size}}warm(){const t=new Cr;t.setIndex(dd),t.setAttribute("face",new vs(new Uint16Array(4),4)),t.instanceCount=1;const e=new Fe;for(const[i,s]of[["position",3],["normal",3],["wall",4]])e.setAttribute(i,new ne(new Float32Array(3*s),s));return[new ae(t,this.mat),new ae(e,this.heap)]}}const pd=new Br,nc=new V;class xb{scene=new jc;eye=new SM;jobs=new V2;ground_;marks;cities;wreck;dust;scars=new Sy;sky=D2();changed=new Set;recall=async()=>{};last=null;constructor(t){this.ground_=new G2(this.jobs,t),this.marks=new lb(this.jobs,(i,s)=>this.ground_.heightAt(i,s)),this.cities=new k2(this.jobs,(i,s,r,a)=>this.marks.regions(i,s,r,a));const e=(i,s)=>{const r=this.ground_.heightAt(zi(i),Jn(s));return r>-1/0?r:0};this.wreck=new vb({blocks:(i,s,r,a)=>this.cities.blocks(i,s,r,a),ground:e},this.cities),this.dust=new C2((i,s)=>Math.max(-50,this.ground_.heightAt(i,s))),this.cities.onTile=i=>{this.recall(i).then(()=>this.wear(i))},this.scene.add(this.ground_.group,this.cities.group,this.marks.group,this.wreck.group,this.sky,this.dust.group)}wear(t){for(const[e,i]of this.scars.tiles.get(t)??[])this.cities.isHidden(t,e)||this.cities.cut(t,e,i/10)}ground(t,e){const i=this.ground_.heightAt(t,e);return i>-1/0?Math.max(i,0):i}meets(t){const e=this.marks.at(t);if(e)return{kind:"landmark",id:e.id,name:e.name};const i=this.wreck.solid(t);if(i)return{kind:"building",id:i};const s=this.cities.at(t);return s?{kind:"building",id:`${s.tile}#${s.id}`}:null}craft=Ra;turn=0;feel(){const t=this.craft,e=[[0,0]],i=Math.ceil(t.wing/6),s=t.nose>6?Math.ceil(t.nose/8):0,r=t.tail>7?Math.ceil(t.tail/9):0;for(let a=1;a<=i;a++)for(const o of[-1,1])e.push([-t.tail*.3*a/i*(t.wing>10?1:0),o*t.wing*a/i]);for(let a=1;a<=s;a++)e.push([t.nose*a/s,0]);for(let a=1;a<=r;a++)e.push([-t.tail*a/r,0]);return e}touches(t,e,i){return this.feel().some(([s,r])=>this.meets(ie(t,e[0]*r+i[0]*s,e[1]*r+i[1]*s,e[2]*r+i[2]*s))!==null)}strike(t,e,i){const s=this.feel();this.turn++;for(let r=0;r<s.length;r++){const[a,o]=s[s.length>5?(r+this.turn)%s.length:r],l=a||o?ie(t,e[0]*o+i[0]*a,e[1]*o+i[1]*a,e[2]*o+i[2]*a):t,c=this.meets(l);if(c)return c.kind==="landmark"?c:this.last&&Math.hypot(...Pe(this.last,t))<5?null:(this.last={...t},s.length>5?{...c,at:l}:c)}return null}hit(t,e,i){this.wreck.left(t)&&this.settle(!0),this.wreck.hit({at:t,v:e,r:i})}settle(t=!1){for(const[e,i]of this.wreck.tops()){const s=e.indexOf("#"),r=e.slice(0,s),a=e.slice(s+1);this.scars.cut(r,a,i)&&this.changed.add(r),t&&this.cities.cut(r,a,this.scars.topOf(r,a)??i)}t&&this.wreck.drop()}mend(){this.wreck.drop();for(const[t,e]of this.scars.tiles){this.changed.add(t);for(const i of e.keys())this.cities.cut(t,i,1/0)}for(const t of this.cities.tiles.values())for(const e of[...t.hidden])this.cities.cut(t.key,e,1/0);this.scars.clear()}tick(){return this.wreck.tick()}ready(t){t.alt-this.ground(t.lon,t.lat)<900&&this.wreck.near(t,e=>this.cities.ready(e)&&this.ground_.ready(e.lon,e.lat,13))}warm(t,e,i=[]){const s=new jc;for(const r of[...this.wreck.warm(),...this.dust.warm(),...i])r.frustumCulled=!1,s.add(r);t.render(s,e)}draw(t,e,i,s){this.eye.set(t),mn.uEye.value=Math.max(0,t.alt),mn.uTime.value=e%3600;const r=this.sky.material.uniforms.uDrift.value,a=Xs(t.lat);r.set(nn(t.lon)*a%52e5,0),this.ground_.update(this.eye,e),this.cities.update(this.eye,e,s),this.marks.update(this.eye,e,i),this.wreck.update(this.eye,i);for(const o of this.wreck.bursts.splice(0))this.dust.burst(o);this.dust.update(this.eye,i)}}const U0="Terrain: Mapterhorn (mapterhorn.com/attribution)";var _b=Object.defineProperty,Mb=Math.pow,me=(n,t)=>_b(n,"name",{value:t,configurable:!0}),Xe=(n,t,e)=>new Promise((i,s)=>{var r=l=>{try{o(e.next(l))}catch(c){s(c)}},a=l=>{try{o(e.throw(l))}catch(c){s(c)}},o=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,a);o((e=e.apply(n,t)).next())});me((n,t)=>{let e=!1,i="",s=L.GridLayer.extend({createTile:me((r,a)=>{let o=document.createElement("img"),l=new AbortController,c=l.signal;return o.cancel=()=>{l.abort()},e||(n.getHeader().then(h=>{h.tileType===1||h.tileType===6?console.error("Error: archive contains vector tiles, but leafletRasterLayer is for displaying raster tiles. See https://github.com/protomaps/PMTiles/tree/main/js for details."):h.tileType===2?i="image/png":h.tileType===3?i="image/jpeg":h.tileType===4?i="image/webp":h.tileType===5&&(i="image/avif")}),e=!0),n.getZxy(r.z,r.x,r.y,c).then(h=>{if(h){let u=new Blob([h.data],{type:i}),f=window.URL.createObjectURL(u);o.src=f}else o.style.display="none";o.cancel=void 0,a(void 0,o)}).catch(h=>{if(h.name!=="AbortError")throw h}),o},"createTile"),_removeTile:me(function(r){let a=this._tiles[r];a&&(a.el.cancel&&a.el.cancel(),a.el.src&&window.URL.revokeObjectURL(a.el.src),a.el.width=0,a.el.height=0,a.el.deleted=!0,L.DomUtil.remove(a.el),delete this._tiles[r],this.fire("tileunload",{tile:a.el,coords:this._keyToTileCoords(r)}))},"_removeTile")});return new s(t)},"leafletRasterLayer");var yb=me(n=>(t,e)=>{if(e instanceof AbortController)return n(t,e);let i=new AbortController;return n(t,i).then(s=>e(void 0,s.data,s.cacheControl||"",s.expires||""),s=>e(s)).catch(s=>e(s)),{cancel:me(()=>i.abort(),"cancel")}},"v3compat"),bb=class{constructor(t){this.tilev4=me((e,i)=>Xe(this,null,function*(){if(e.type==="json"){let p=e.url.substr(10),g=this.tiles.get(p);if(g||(g=new md(p),this.tiles.set(p,g)),this.metadata){let m=yield g.getTileJson(e.url);return i.signal.throwIfAborted(),{data:m}}let v=yield g.getHeader();return i.signal.throwIfAborted(),(v.minLon>=v.maxLon||v.minLat>=v.maxLat)&&console.error(`Bounds of PMTiles archive ${v.minLon},${v.minLat},${v.maxLon},${v.maxLat} are not valid.`),{data:{tiles:[`${e.url}/{z}/{x}/{y}`],minzoom:v.minZoom,maxzoom:v.maxZoom,bounds:[v.minLon,v.minLat,v.maxLon,v.maxLat]}}}let s=new RegExp(/pmtiles:\/\/(.+)\/(\d+)\/(\d+)\/(\d+)/),r=e.url.match(s);if(!r)throw new Error("Invalid PMTiles protocol URL");let a=r[1],o=this.tiles.get(a);o||(o=new md(a),this.tiles.set(a,o));let l=r[2],c=r[3],h=r[4],u=yield o?.getZxy(+l,+c,+h,i.signal);if(i.signal.throwIfAborted(),u)return{data:new Uint8Array(u.data),cacheControl:u.cacheControl,expires:u.expires};let f=yield o.getHeader();if(f.tileType===1||f.tileType===6){if(this.errorOnMissingTile)throw new Error("Tile not found.");return{data:new Uint8Array}}return{data:null}}),"tilev4"),this.tile=yb(this.tilev4),this.tiles=new Map,this.metadata=t?.metadata||!1,this.errorOnMissingTile=t?.errorOnMissingTile||!1}add(t){this.tiles.set(t.source.getKey(),t)}get(t){return this.tiles.get(t)}};me(bb,"Protocol");function N0(n,t){return(t>>>0)*4294967296+(n>>>0)}me(N0,"toNum");function F0(n,t){let e=t.buf,i=e[t.pos++],s=(i&112)>>4;if(i<128||(i=e[t.pos++],s|=(i&127)<<3,i<128)||(i=e[t.pos++],s|=(i&127)<<10,i<128)||(i=e[t.pos++],s|=(i&127)<<17,i<128)||(i=e[t.pos++],s|=(i&127)<<24,i<128)||(i=e[t.pos++],s|=(i&1)<<31,i<128))return N0(n,s);throw new Error("Expected varint not more than 10 bytes")}me(F0,"readVarintRemainder");function dr(n){let t=n.buf,e=t[n.pos++],i=e&127;return e<128||(e=t[n.pos++],i|=(e&127)<<7,e<128)||(e=t[n.pos++],i|=(e&127)<<14,e<128)||(e=t[n.pos++],i|=(e&127)<<21,e<128)?i:(e=t[n.pos],i|=(e&15)<<28,F0(i,n))}me(dr,"readVarint");function iu(n,t,e,i,s){return s===0?i!==0?[n-1-e,n-1-t]:[e,t]:[t,e]}me(iu,"rotate");function k0(n,t,e){if(n>26)throw new Error("Tile zoom level exceeds max safe number limit (26)");if(t>=1<<n||e>=1<<n)throw new Error("tile x/y outside zoom level bounds");let i=((1<<n)*(1<<n)-1)/3,s=n-1,[r,a]=[t,e];for(let o=1<<s;o>0;o>>=1){let l=r&o,c=a&o;i+=(3*l^c)*(1<<s),[r,a]=iu(o,r,a,l,c),s--}return i}me(k0,"zxyToTileId");function O0(n){let t=3*n+1;return t<4294967296?31-Math.clz32(t):63-Math.clz32(t/4294967296)}me(O0,"tileIdToZ");function wb(n){let t=O0(n)>>1;if(t>26)throw new Error("Tile zoom level exceeds max safe number limit (26)");let e=((1<<t)*(1<<t)-1)/3,i=n-e,s=0,r=0,a=1<<t;for(let o=1;o<a;o<<=1){let l=o&i/2,c=o&(i^l);[s,r]=iu(o,s,r,l,c),i=i/2,s+=l,r+=c}return[t,s,r]}me(wb,"tileIdToZxy");var Sb=(n=>(n[n.Unknown=0]="Unknown",n[n.None=1]="None",n[n.Gzip=2]="Gzip",n[n.Brotli=3]="Brotli",n[n.Zstd=4]="Zstd",n))(Sb||{});function nl(n,t){return Xe(this,null,function*(){if(t===1||t===0)return n;if(t===2){if(typeof globalThis.DecompressionStream>"u")return yy(new Uint8Array(n));let e=new Response(n).body;if(!e)throw new Error("Failed to read response stream");let i=e.pipeThrough(new globalThis.DecompressionStream("gzip"));return new Response(i).arrayBuffer()}throw new Error("Compression method not supported")})}me(nl,"defaultDecompress");var Eb=(n=>(n[n.Unknown=0]="Unknown",n[n.Mvt=1]="Mvt",n[n.Png=2]="Png",n[n.Jpeg=3]="Jpeg",n[n.Webp=4]="Webp",n[n.Avif=5]="Avif",n[n.Mlt=6]="Mlt",n))(Eb||{});function z0(n){return n===1?".mvt":n===2?".png":n===3?".jpg":n===4?".webp":n===5?".avif":n===6?".mlt":""}me(z0,"tileTypeExt");var Tb=127;function B0(n,t){let e=0,i=n.length-1;for(;e<=i;){let s=i+e>>1,r=t-n[s].tileId;if(r>0)e=s+1;else if(r<0)i=s-1;else return n[s]}return i>=0&&(n[i].runLength===0||t-n[i].tileId<n[i].runLength)?n[i]:null}me(B0,"findTile");var Ab=class{constructor(t){this.file=t}getKey(){return this.file.name}getBytes(t,e){return Xe(this,null,function*(){return{data:yield this.file.slice(t,t+e).arrayBuffer()}})}};me(Ab,"FileSource");var H0=class{constructor(t,e=new Headers,i=void 0){var s,r;this.url=t,this.customHeaders=e,this.credentials=i,this.mustReload=!1;let a="";"navigator"in globalThis&&(a=(r=(s=globalThis.navigator)==null?void 0:s.userAgent)!=null?r:"");let o=a.indexOf("Windows")>-1,l=/Chrome|Chromium|Edg|OPR|Brave/.test(a);this.chromeWindowsNoCache=!1,o&&l&&(this.chromeWindowsNoCache=!0)}getKey(){return this.url}setHeaders(t){this.customHeaders=t}getBytes(t,e,i,s){return Xe(this,null,function*(){let r,a;i?a=i:(r=new AbortController,a=r.signal);let o=new Headers(this.customHeaders);o.set("range",`bytes=${t}-${t+e-1}`);let l;this.mustReload?l="reload":this.chromeWindowsNoCache&&(l="no-store");let c=yield fetch(this.url,{signal:a,cache:l,headers:o,credentials:this.credentials});if(t===0&&c.status===416){let f=c.headers.get("Content-Range");if(!f||!f.startsWith("bytes */"))throw new Error("Missing content-length on 416 response");let p=+f.substr(8);o.set("range",`bytes=0-${p-1}`),c=yield fetch(this.url,{signal:a,cache:"reload",headers:o,credentials:this.credentials})}let h=c.headers.get("Etag");if(h!=null&&h.startsWith("W/")&&(h=null),c.status===416||s&&h&&h!==s)throw this.mustReload=!0,new mh(`Server returned non-matching ETag ${s} after one retry. Check browser extensions and servers for issues that may affect correct ETag headers.`);if(c.status>=300)throw new Error(`Bad response code: ${c.status}`);let u=c.headers.get("Content-Length");if(c.status===200&&(!u||+u>e))throw r&&r.abort(),new Error("Server returned no content-length header or content-length exceeding request. Check that your storage backend supports HTTP Byte Serving.");return{data:yield c.arrayBuffer(),etag:h||void 0,cacheControl:c.headers.get("Cache-Control")||void 0,expires:c.headers.get("Expires")||void 0}})}};me(H0,"FetchSource");var Rb=H0;function Kn(n,t){let e=n.getUint32(t+4,!0),i=n.getUint32(t+0,!0);return e*Mb(2,32)+i}me(Kn,"getUint64");function G0(n,t){let e=new DataView(n),i=e.getUint8(7);if(i>3)throw new Error(`Archive is spec version ${i} but this library supports up to spec version 3`);return{specVersion:i,rootDirectoryOffset:Kn(e,8),rootDirectoryLength:Kn(e,16),jsonMetadataOffset:Kn(e,24),jsonMetadataLength:Kn(e,32),leafDirectoryOffset:Kn(e,40),leafDirectoryLength:Kn(e,48),tileDataOffset:Kn(e,56),tileDataLength:Kn(e,64),numAddressedTiles:Kn(e,72),numTileEntries:Kn(e,80),numTileContents:Kn(e,88),clustered:e.getUint8(96)===1,internalCompression:e.getUint8(97),tileCompression:e.getUint8(98),tileType:e.getUint8(99),minZoom:e.getUint8(100),maxZoom:e.getUint8(101),minLon:e.getInt32(102,!0)/1e7,minLat:e.getInt32(106,!0)/1e7,maxLon:e.getInt32(110,!0)/1e7,maxLat:e.getInt32(114,!0)/1e7,centerZoom:e.getUint8(118),centerLon:e.getInt32(119,!0)/1e7,centerLat:e.getInt32(123,!0)/1e7,etag:t}}me(G0,"bytesToHeader");function su(n){let t={buf:new Uint8Array(n),pos:0},e=dr(t),i=[],s=0;for(let r=0;r<e;r++){let a=dr(t);i.push({tileId:s+a,offset:0,length:0,runLength:1}),s+=a}for(let r=0;r<e;r++)i[r].runLength=dr(t);for(let r=0;r<e;r++)i[r].length=dr(t);for(let r=0;r<e;r++){let a=dr(t);a===0&&r>0?i[r].offset=i[r-1].offset+i[r-1].length:i[r].offset=a-1}return i}me(su,"deserializeIndex");var V0=class extends Error{};me(V0,"EtagMismatch");var mh=V0;function ru(n,t){return Xe(this,null,function*(){let e=yield n.getBytes(0,16384);if(new DataView(e.data).getUint16(0,!0)!==19792)throw new Error("Wrong magic number for PMTiles archive");let i=e.data.slice(0,Tb),s=G0(i,e.etag),r=e.data.slice(s.rootDirectoryOffset,s.rootDirectoryOffset+s.rootDirectoryLength),a=`${n.getKey()}|${s.etag||""}|${s.rootDirectoryOffset}|${s.rootDirectoryLength}`,o=su(yield t(r,s.internalCompression));return[s,[a,o.length,o]]})}me(ru,"getHeaderAndRoot");function au(n,t,e,i,s,r){return Xe(this,null,function*(){let a=yield n.getBytes(e,i,r,s.etag),o=yield t(a.data,s.internalCompression),l=su(o);if(l.length===0)throw new Error("Empty directory is invalid");return l})}me(au,"getDirectory");var Cb=class{constructor(t=100,e=!0,i=nl){this.cache=new Map,this.maxCacheEntries=t,this.counter=1,this.decompress=i}getHeader(t){return Xe(this,null,function*(){let e=t.getKey(),i=this.cache.get(e);if(i)return i.lastUsed=this.counter++,i.data;let s=yield ru(t,this.decompress);return s[1]&&this.cache.set(s[1][0],{lastUsed:this.counter++,data:s[1][2]}),this.cache.set(e,{lastUsed:this.counter++,data:s[0]}),this.prune(),s[0]})}getDirectory(t,e,i,s,r){return Xe(this,null,function*(){let a=`${t.getKey()}|${s.etag||""}|${e}|${i}`,o=this.cache.get(a);if(o)return o.lastUsed=this.counter++,o.data;let l=yield au(t,this.decompress,e,i,s,r);return this.cache.set(a,{lastUsed:this.counter++,data:l}),this.prune(),l})}prune(){if(this.cache.size>this.maxCacheEntries){let t=1/0,e;this.cache.forEach((i,s)=>{i.lastUsed<t&&(t=i.lastUsed,e=s)}),e&&this.cache.delete(e)}}invalidate(t){return Xe(this,null,function*(){this.cache.delete(t.getKey())})}};me(Cb,"ResolvedValueCache");var W0=class{constructor(t=100,e=!0,i=nl){this.cache=new Map,this.invalidations=new Map,this.pendingFetches=new Map,this.maxCacheEntries=t,this.counter=1,this.decompress=i}getHeader(t){return Xe(this,null,function*(){let e=t.getKey(),i=this.cache.get(e);if(i)return i.lastUsed=this.counter++,yield i.data;let s=new Promise((r,a)=>{ru(t,this.decompress).then(o=>{o[1]&&this.cache.set(o[1][0],{lastUsed:this.counter++,data:Promise.resolve(o[1][2])}),r(o[0]),this.prune()}).catch(o=>{a(o)})});return this.cache.set(e,{lastUsed:this.counter++,data:s}),s})}trackSignal(t,e,i){e.refs++,i.addEventListener("abort",()=>{--e.refs<=0&&this.pendingFetches.get(t)===e&&(e.controller.abort(),this.cache.delete(t),this.pendingFetches.delete(t))},{once:!0})}getDirectory(t,e,i,s,r){return Xe(this,null,function*(){let a=`${t.getKey()}|${s.etag||""}|${e}|${i}`,o=this.cache.get(a);if(o){o.lastUsed=this.counter++;let u=this.pendingFetches.get(a);return u&&this.trackSignal(a,u,r??new AbortController().signal),yield o.data}let l=new AbortController,c={controller:l,refs:0};this.trackSignal(a,c,r??new AbortController().signal),this.pendingFetches.set(a,c);let h=new Promise((u,f)=>{au(t,this.decompress,e,i,s,l.signal).then(p=>{this.pendingFetches.delete(a),u(p),this.prune()}).catch(p=>{f(p)})});return this.cache.set(a,{lastUsed:this.counter++,data:h}),h})}prune(){if(this.cache.size>=this.maxCacheEntries){let t=1/0,e;this.cache.forEach((i,s)=>{i.lastUsed<t&&(t=i.lastUsed,e=s)}),e&&this.cache.delete(e)}}invalidate(t){return Xe(this,null,function*(){let e=t.getKey();if(this.invalidations.get(e))return yield this.invalidations.get(e);this.cache.delete(t.getKey());let i=new Promise((s,r)=>{this.getHeader(t).then(a=>{s(),this.invalidations.delete(e)}).catch(a=>{r(a)})});this.invalidations.set(e,i)})}};me(W0,"SharedPromiseCache");var Pb=W0,q0=class{constructor(t,e,i){typeof t=="string"?this.source=new Rb(t):this.source=t,i?this.decompress=i:this.decompress=nl,e?this.cache=e:this.cache=new Pb}getHeader(){return Xe(this,null,function*(){return yield this.cache.getHeader(this.source)})}getZxyAttempt(t,e,i,s){return Xe(this,null,function*(){let r=k0(t,e,i),a=yield this.cache.getHeader(this.source);if(s?.throwIfAborted(),t<a.minZoom||t>a.maxZoom)return;let o=a.rootDirectoryOffset,l=a.rootDirectoryLength;for(let c=0;c<=3;c++){let h=yield this.cache.getDirectory(this.source,o,l,a,s);s?.throwIfAborted();let u=B0(h,r);if(u){if(u.runLength>0){let f=yield this.source.getBytes(a.tileDataOffset+u.offset,u.length,s,a.etag);return{data:yield this.decompress(f.data,a.tileCompression),cacheControl:f.cacheControl,expires:f.expires}}o=a.leafDirectoryOffset+u.offset,l=u.length}else return}throw new Error("Maximum directory depth exceeded")})}getZxy(t,e,i,s){return Xe(this,null,function*(){try{return yield this.getZxyAttempt(t,e,i,s)}catch(r){if(r instanceof mh)return this.cache.invalidate(this.source),yield this.getZxyAttempt(t,e,i,s);throw r}})}getMetadataAttempt(){return Xe(this,null,function*(){let t=yield this.cache.getHeader(this.source),e=yield this.source.getBytes(t.jsonMetadataOffset,t.jsonMetadataLength,void 0,t.etag),i=yield this.decompress(e.data,t.internalCompression),s=new TextDecoder("utf-8");return JSON.parse(s.decode(i))})}getMetadata(){return Xe(this,null,function*(){try{return yield this.getMetadataAttempt()}catch(t){if(t instanceof mh)return this.cache.invalidate(this.source),yield this.getMetadataAttempt();throw t}})}getTileJson(t){return Xe(this,null,function*(){let e=yield this.getHeader(),i=yield this.getMetadata(),s=z0(e.tileType);return{tilejson:"3.0.0",scheme:"xyz",tiles:[`${t}/{z}/{x}/{y}${s}`],vector_layers:i.vector_layers,attribution:i.attribution,description:i.description,name:i.name,version:i.version,bounds:[e.minLon,e.minLat,e.maxLon,e.maxLat],center:[e.centerLon,e.centerLat,e.centerZoom],minzoom:e.minZoom,maxzoom:e.maxZoom}})}};me(q0,"PMTiles");var md=q0;const $0="Buildings: © OpenStreetMap contributors, Overture Maps Foundation (ODbL)",$=n=>document.querySelector(n),be=n=>n.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),La=new URLSearchParams(location.search),Ir=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,Qn=new P_({canvas:$("#view"),antialias:!0,powerPreference:"high-performance"});Qn.outputColorSpace=Vs;Qn.setClearColor(10466502);Qn.setPixelRatio(Math.min(devicePixelRatio,Number(La.get("dpr"))||2));const Fn=new On(62,1,1.5,16e4),X0=()=>{Qn.setSize(innerWidth,innerHeight,!1),Fn.aspect=innerWidth/innerHeight,Fn.updateProjectionMatrix()};addEventListener("resize",X0);X0();const ct=new xb(Qn),Ce=new v2(document.body),Jt=new cM,Ur=Jt.chase,rn=new tl(Number(Zt.get("volume","0.7")),Zt.get("loud","0")==="1"),Ue=new tM(10);Ce.pull=Zt.get("pull","1")==="1";const Bo=new p2($("#six"));let Er=Zt.get("six","1")==="1";function Y0(n){Er=n,Zt.set("six",n?"1":"0"),document.body.classList.toggle("six",n)}let St=Ms(La.get("craft")??Zt.get("craft","stunt")),ve=(La.get("real")??Zt.get("real","0"))==="1";const He=new _a(St.id),ms=new _a("stunt",1,.55),Pn=new Pa(Jh());ms.visible=!1;ct.scene.add(He,ms,Pn.group);const ou=new NM,K0=new QM,j0=new ey($("#guide"));ct.scene.add(ou.group,K0.group);let yr=null,Ut="cover",Z=Jd({lon:-122.4935,lat:37.8105,alt:130},Tn(62)),Rn=0,Be={at:Z.at,q:Z.q,fov:62},Z0=0,Ho=0,qs=0,Is=Zt.get("scars","1")==="1";const zs=[],lu=new OM,li=new q_(zh(St.id)),bo=new X_((n,t)=>Math.hypot(...Pe(n,t)));ct.scene.add(lu.mesh);let di=!0;const Je=new Map;let Nr=new Map;function Fr(n,t){try{const e=qy(n),i=Je.get(e.id);if(i)return i.mine||=t,i;const s={post:e,bytes:n,mine:t,ribbon:null,course:e.flight&&e.kind!=="note"?new ih(e.flight,e.kind,e.limits):null,mark:null,found:!1};return Je.set(e.id,s),s}catch(e){return console.warn("a post that will not open:",e.message),null}}async function Lb(){try{const n=await fetch("ribbons/index.json");if(!n.ok)return;for(const t of await n.json()){const e=await fetch(`ribbons/${t}`);e.ok&&Fr(new Uint8Array(await e.arrayBuffer()),!1)}}catch{}}const Db=n=>`${location.origin}${location.pathname}#r=${Xy(n.bytes)}`,J0=()=>Math.floor(Date.now()/864e5);let cu=0;function dn(n,t=3){const e=$("#say");e.innerHTML=n,e.classList.add("on"),cu=Rn+t}const gh=[];function Re(n,t=1){const e=Dy(n,t);e.length&&(gh.push(...e),il())}function il(){document.body.classList.toggle("armed",en("guns")),en("pen")||(di=!0),Da(),up()}function Da(n){n!==void 0&&(di=!0,Si=n);const t=di?Si:hs;Pn.paint(t),Ue.dye=t;const e=$("#pen");e.hidden=!en("pen"),e.classList.toggle("up",!di),e.setAttribute("aria-pressed",String(!di)),e.querySelector("i").style.background=Jo(Si),e.querySelector("span").textContent=di?"Lift pen":"Pen down"}let Si=Jh();function sl(){if(!en("pen")){dn(`<b>The pen</b><small>${Zh("pen")}</small>`,3);return}di=!di,Da()}function Q0(){let n=0,t=0,e=0;for(const[i,s]of Nr){const r=Je.get(i)?.course;if(!r)continue;const a=r.medal(s);a!=="done"&&n++,a==="gold"&&(t++,r.kind==="race"&&e++)}Re("ribbons",Nr.size),Re("medals",n),Re("golds",t),Re("racegold",e)}function Ib(n){const t=Ca(Z),e=ct.ground(Z.at.lon,Z.at.lat);Re("far",t*n),Re("high",Z.at.alt),Re("mach",Z.real?.mach??t/340),Z.real&&Re("pull",Fs),e>-1/0&&Z.at.alt-Math.max(0,e)<30&&Re("low",n),ji(Z.q)[1]<-.5&&Re("upside",n),Math.abs(Z.at.lat)>66.56&&Re("polar")}function Ub(){if(!gh.length||Rn<cu+.4||Ut!=="fly")return;const n=gh.shift();if(rn.sound?.earned(),typeof n=="number"){dn(`New trail: <b>${be(un[n].name)}</b><small>Write with it from CON.</small>`,4);return}const t=qh(n),e=matchMedia("(pointer:coarse)").matches;dn(`Earned: <b>${t.name}</b><small>${n==="guns"?`${e?"FIRE":"Space"} shoots. This one has ${zh(St.id).name}.`:n==="pen"?`${e?"The button under the tools":"P"} lifts it and puts it down.`:"Start one from the menu, over any city."}</small>`,5)}function ba(n){const t=Pe(Be.at,n),e=Math.hypot(...t)||1,i=Vn(Be.q);return[e,(t[0]*i[0]+t[1]*i[1]+t[2]*i[2])/e]}let tp=null,vh=[0,0,0];function gd(n,t){const e=rn.sound;if(!e)return;const i=Ut==="watch"?we:null,s=i?Ms(i.k?.post.plane??St.id):St,r=i?vh:Z.v,a=Math.hypot(...r),[o,l]=ba(t),c=Pe(Be.at,t),h=i?null:Z.real,u=s.aero.wet>s.aero.dry,f=h?h.power:i?.7:br?.boost?1:br?.brake?.25:.4+.35*(br?.throttle??.6),p=i?!Jt.away:Jt.cam==="ground";e.frame({craft:s.id,power:h&&u?Math.min(1,f/_i):f,burn:u?h?Math.max(0,f-_i)/(1-_i):!i&&br?.boost?1:0:0,speed:a,brisk:a/Ur.cruise,g:h?.g??1,edge:h?Math.max(h.aoa/s.aero.stall,h.stalled):i?0:Math.max(0,1.9-a/s.arcade.stall),mach:h?.mach??a/340,far:o,near:Ur.size*20,closing:p?-(r[0]*c[0]+r[1]*c[1]+r[2]*c[2])/Math.max(1,o):0,pan:p?l:0,inside:!i&&Jt.inside,warn:Ut==="fly"&&document.body.classList.contains("warned")?$("#warn").classList.contains("out")?2:1:0,still:Ut!=="fly"&&Ut!=="watch",gun:li.gun,fire:Ut==="fly"&&en("guns")&&Ce.fire?li.turning:0},n)}Jt.cam=(n=>Mo.includes(n)&&n!=="ground"?n:"chase")(Zt.get("cam","chase"));function hu(){Jt.cam=Mo[(Mo.indexOf(Jt.cam)+1)%Mo.length],Zt.set("cam",Jt.cam),dn(oM[Jt.cam],1.3)}{const n=$("#view");let t=null,e=0,i=0,s=0,r=0;n.addEventListener("pointerdown",o=>{t=o.pointerId,e=o.clientX,i=o.clientY,s=0,r=performance.now();try{n.setPointerCapture(t)}catch{}}),n.addEventListener("pointermove",o=>{if(o.pointerId!==t)return;const l=2.4/Math.min(innerWidth,innerHeight),c=o.clientX-e,h=o.clientY-i;e=o.clientX,i=o.clientY,s+=Math.hypot(c,h),s>7&&Jt.look(-c*l,h*l)});const a=o=>{o.pointerId===t&&(t=null,(s<=7&&performance.now()-r<400||Math.abs(Jt.want.yaw)+Math.abs(Jt.want.pitch)<.2)&&Jt.ahead())};for(const o of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(o,a)}$("#ahead").onclick=()=>{Jt.ahead(),$("#ahead").blur()};Ce.onPad=n=>{n==="cam"?hu():Jt.ahead()};let ce=null,wa=null;function Nb(n){ce={k:n,a:new qM(n.course,Ne)},ms.become(n.post.plane),wa=n.post.id,rn.sound?.begin(),dn(`<b>${be(n.post.name)}</b><small>by ${be(n.post.by||"someone")}${sp(n)} · ${n.post.kind==="race"?`beat ${Ir(n.course.par)}`:"stay on the line"}</small>${Fb(n.course.limits)}`,4)}function Fb(n){const t=n.over==="ground"?"above the ground":"above the sea",e=[n.rings.length?`${n.rings.length} rings`:"",n.ceiling!==null?`under ${Ye(n.ceiling)}${n.deck===null?` ${t}`:""}`:"",n.deck!==null?`over ${Ye(n.deck)} ${t}`:"",n.line!==null?`within ${Ye(n.line)} of the line`:""].filter(Boolean);return e.length?`<small>${e.join(" · ")}</small>`:""}function Sa(){ce?.k.ribbon&&(ce.k.ribbon.mat.uniforms.uDone.value=-1),ce=null,ms.visible=!1,$("#run").hidden=!0}function kb(){for(const n of Je.values())if(!(!n.course||ce)){if(wa===n.post.id){Math.hypot(...Pe(n.post.at,Z.at))>300&&(wa=null);continue}n.course.begins(Z.at,Z.q)&&Nb(n)}for(const n of Je.values())n.post.kind==="note"&&!n.found&&Math.hypot(...Pe(n.post.at,Z.at))<70&&(n.found=!0,Re("read"),rn.sound?.ring(!0),dn(`<q>${be(n.post.message)}</q><small>${be(n.post.by||"someone")}${n.post.name?`, ${be(n.post.name)}`:""}</small>`,7))}function Ob(){if(!ce)return;const{k:n,a:t}=ce,e=t.passed.length,i=t.step(Z.at,ct.ground(Z.at.lon,Z.at.lat));if(t.passed.length>e){const s=t.passed.at(-1);j0.ring(s),rn.sound?.ring(s),s&&Re("rings"),s||dn(`Missed a ring<small>${n.course.kind==="race"?`+${ko.race} s`:`+${Ye(ko.trace)}`}</small>`,1.6)}if(i){const s=t.done,r=n.course,a=Nr.get(n.post.id),o=r.medal(s),l=`${Ye(s.off)} off the line${s.missed===void 0?"":` · ${r.rings.length-s.missed} of ${r.rings.length} rings`}`;(!a||r.better(s,a))&&(Nr.set(n.post.id,s),wi.keepBest(n.post.id,s)),dn(`<b>${o==="done"?"Flown":o[0].toUpperCase()+o.slice(1)}</b> ${Ir(s.seconds)} · ${l}${n.post.message?`<q>${be(n.post.message)}</q>`:""}<small>${be(n.post.by||"someone")} flew it in ${Ir(r.par)}</small>`,9),n.found=!0,rn.sound?.finish(o),Q0(),n.post.message&&Re("read"),Sa();return}t.lost&&(rn.sound?.ring(!1),dn(`${t.why==="ceiling"?"Through the ceiling.":t.why==="deck"?"Below the hard deck.":"Off the ribbon."} Fly back to its start to try again.`),Sa())}function kr(n,t,e,i=!1){if(!ve)return Jd(n,t,Math.max(St.arcade.slow,e??St.arcade.cruise));const s=B_(St,n.alt),r=Math.max(s*.75,Math.min(Math.max(s*1.5,Do(St,n.alt)*.97),e??s));i&&(t=Oe(t,Ge([1,0,0],-e0(St,n.alt,r).aoa)));const a=n0(St,n,t,r);return Ce.lever=a.real.power,a}function uu(n){Ur.suit(n.nose+n.tail,ve?n.start:n.arcade.cruise,ve?n.start*2:n.arcade.boost),Jt.shape=[n.wing,n.nose,n.tail],Pn.clearOf(Ur.size*20)}function ep(){Zt.set("craft",St.id),Zt.set("real",ve?"1":"0"),Zt.set("side",Or?"1":"0"),Ce.real=ve,ct.craft=St,li.suit(zh(St.id)),He.become(St.id),Bo.suit(St,ve),Pn.half=Vh(St.wing),Pn.behind=St.tail*.92,uu(St),document.body.classList.toggle("real",ve),document.body.classList.toggle("mirror",Or),$("#pads [data-hold=brake]").hidden=ve&&!St.aero.brake,$("#pads [data-hold=brake]").textContent=ve?"BRAKE":"SLOW"}Y0(Er);let Or=Zt.get("side","0")==="1",Bs=Zt.get("high","0")==="1",Go=!1;function oa(n){if(n.high!==void 0){if(Bs=n.high,Zt.set("high",Bs?"1":"0"),Ut==="paused"){const i=Math.max(0,ct.ground(Z.at.lon,Z.at.lat));$s({...Z.at,alt:Bs?St.high:i+400+St.room},Tn(Ys(Z.q))),Go=!0}return}const t=!!Z.real,e=n.craft!==void 0||n.real!==void 0;if(St=Ms(n.craft??St.id),ve=n.real??ve,Or=n.lefty??Or,e){const i=Ca(Z);Z=kr(Z.at,Z.q,i,t),ce&&Sa()}ep(),Jt.reset()}function $s(n,t=Z.q,e){Z=kr(n,t,e),Ue.clear(),Pn.clear(),Jt.reset(),zs.length=0,bo.clear(),wa=null,ee=null,Sa()}function np(n=ve?6:3){const t=Math.max(0,Ue.n-1-Math.round(n*Ue.hz)),e=Ue.n?Ue.pose(t):{at:ie(Z.at,0,200,0),q:Z.q},i=t>0?Math.hypot(...Pe(Ue.pose(t-1).at,e.at))*Ue.hz:void 0;Ue.cut(t+1),Z=kr(e.at,e.q,ve?i:void 0,!0),Pn.clear();for(let s=Math.max(0,Ue.n-600);s<Ue.n;s++)Pn.paint(Ue.inkOf(s)),Pn.push(Ue.pose(s),Ue.hz);Da(),Jt.reset(),He.visible=!0,Ut="fly",ce&&(dn("Rewound. The course begins again at its start."),Sa())}function ip(n){Ut="down",Z0=1.5,rn.sound?.crash(),He.visible=!1,ct.dust.burst({at:Z.at,r:5+St.wing*.45,v:[Z.v[0]*.2,6,Z.v[2]*.2],kind:"chips"}),dn(n)}function fu(n,t){tp={...n},rn.sound?.hit(...ba(n),t)}let vd=0,ic=null,fa=0;function zb(){const n=en("guns")&&Ce.fire&&!Z.down,t=li.pull(n,1/Ne,Z.at,Z.q,Z.v),e=li.gun;if(n&&ve&&e.kick){const s=Le(Z.q),r=e.kick*li.turning/St.aero.mass/Ne;for(let a=0;a<3;a++)Z.v[a]-=s[a]*r}const i=Math.max(1,Math.ceil(e.rpm/60/40));for(const s of t){const r={r:s,hot:vd%4===0,lead:null,met:1/0};vd++%i===0||!ic?ic=r:r.lead=ic,zs.push(r)}}let Bb=0,la={at:Z.at,q:Z.q};function Hb(){const n=li.gun;if(Ut!=="fly"||!li.turning||!Ce.fire||!en("guns")||Jt.inside)return null;const t=n.at[Bb++%n.at.length],e=Le(la.q),i=Vn(la.q),s=ji(la.q);return{at:ie(la.at,i[0]*t[0]+s[0]*t[1]-e[0]*t[2],i[1]*t[0]+s[1]*t[1]-e[1]*t[2],i[2]*t[0]+s[2]*t[1]-e[2]*t[2]),f:e}}function Gb(){const n=li.gun,t=Ki(Z.at.alt).rho/1.225;fa-=1/Ne;let e=0;for(const i of zs){const{r:s}=i;let r=s.age>W_;if(i.lead)Qc(s,1/Ne,n.drag,t),s.age>=i.lead.met&&(r=!0,ct.meets(s.at)?.kind==="building"?bo.add(s):Math.random()<.3&&xd(s.at));else{const a=Math.max(2,Math.ceil(Math.hypot(...s.v)/Ne/6)),o=s.at.alt<ct.ground(s.at.lon,s.at.lat)+1e3;for(let l=0;l<a&&!r;l++){if(Qc(s,1/Ne/a,n.drag,t),ee&&h0(ee,s.at)){Re("saucers"),rn.sound?.pop(...ba(s.at)),ct.dust.burst({at:s.at,r:11,v:[0,2,0],kind:"chips"}),r=!0;break}if(!o)continue;const c=ct.meets(s.at);c?.kind==="building"?(bo.add(s),r=!0,fa<=0&&(fa=.06,ct.dust.burst({at:s.at,r:2+2*s.bite,v:[-s.v[0]*.015,3,-s.v[2]*.015],kind:"chips"}))):(c||s.at.alt<ct.ground(s.at.lon,s.at.lat))&&(xd(s.at),r=!0)}r&&(i.met=s.age)}r||(zs[e++]=i)}zs.length=e;for(const i of bo.take(1/Ne))ct.hit(i.at,[i.v[0]*.3,i.v[1]*.3,i.v[2]*.3],i.r),fu(i.at,i.r)}function xd(n){fa>0||(fa=.05,ct.dust.burst({at:n,r:3.5,v:[0,5,0],kind:"dust"}))}let ee=null,du=0,_d=0;function pu(n=1,t=0){const e=Le(Z.q),i=Math.hypot(e[0],e[2])||1,s=ie(Z.at,e[0]/i*1100,0,e[2]/i*1100),r=Math.max(0,ct.ground(s.lon,s.lat)),a=700/ct.eye.k,o=(s.lon+180)/360,l=sn(s.lat),c=ct.cities.blocks(o-a,l-a,o+a,l+a).map(u=>Math.max(...u.parts.map(f=>f.top))).sort((u,f)=>f-u),h=c[Math.min(5,c.length-1)]??r+30;n===1&&(du=qs),ee=LM({...s,alt:Math.max(r+260,h+170)},Math.max(r+60,h*.6+r*.4),Math.floor(Z.at.lon*1e5),n,t),dn(`<b>Wave ${n}</b><small>They are over the city. ${matchMedia("(pointer:coarse)").matches?"FIRE":"Space"} shoots.</small>`,4)}function Vb(){if(!ee)return;if(ee.state!=="on"){Rn>_d&&(ee.state==="cleared"?pu(ee.wave+1,ee.score):ee=null);return}DM(ee);for(let t=ee.bombs.length-1;t>=0;t--){const e=ee.bombs[t],i=ct.meets(e.at),s=ct.ground(e.at.lon,e.at.lat);if(i?.kind==="building")ct.hit(e.at,[0,-30,0],13),fu(e.at,13);else if(i||e.at.alt<s)ct.dust.burst({at:e.at,r:9,v:[0,6,0],kind:"chips"});else if(e.age<1500)continue;ee.bombs.splice(t,1)}Ut==="fly"&&h0(ee,Z.at,13.5+St.wing)&&(Re("saucers"),ct.dust.burst({at:Z.at,r:12,v:[0,0,0],kind:"chips"}),ip("Into a saucer"));const n=ee.state;if(n!=="on"){_d=Rn+6,n==="cleared"&&(Re("waves"),rn.sound?.finish("silver"));const t=qs-du;dn(n==="cleared"?`<b>Wave ${ee.wave} is gone</b><small>${ee.score.toLocaleString()} points · ${t} building${t===1?"":"s"} lost</small>`:`<b>They have landed</b><small>${ee.score.toLocaleString()} points, wave ${ee.wave} · ${t} building${t===1?"":"s"} lost</small>`,6)}}let Fs=1,xh=0,Vo=null,br=null;const Wb=n=>ve?V_(Z,n,ct,St):O_(Z,n,ct,St);function qb(){const n=Vo?Vo(Z):Ce.read(1/Ne);if(br=n,Ut==="fly"){for(const e of Wb(n))if(e.type==="crash")ip(e.into==="ground"?"Into the ground":e.into==="building"?"Into a building":`Into ${be(e.name??"a landmark")}`);else if(e.type==="smash"){e.strike.id!=="piece"&&Ho++;{const i=Math.max(6.5,4+St.wing*.35);ct.hit(e.strike.at??Z.at,[...Z.v],i),fu(e.strike.at??Z.at,i)}}Z.real&&Z.real.g>Fs&&(Fs=Z.real.g,xh=Rn),Z.tick%(Ne/Ue.hz)===0&&!Z.down&&(Ue.push(Z.at,Z.q),Ue.n>9e3&&Ue.drop(3e3)),zb(),Z.tick%6===0&&kb(),Ob()}Gb(),Vb();const t=ct.tick();for(let e=0;e<t.felled;e++)qs++,Re("felled"),rn.sound?.fall(...ba(tp??Z.at));for(const e of t.landed)rn.sound?.land(...ba(e.at),e.r)}let we=null;function mu(n,t,e=t?.post.dye??0,i="fly"){const s=Ms(t?.post.plane??St.id);He.become(s.id),uu(s),Jt.reset(),Jt.ahead(),we={f:n,t:0,cam:new hM(n,(r,a)=>Math.max(0,ct.ground(r,a)),Math.max(1,(s.nose+s.tail)/14)),k:t,back:i},Ut="watch",Ti(!1),$("#stopwatch").hidden=!1,$("#stopwatch").textContent=i==="globe"?"Back to the trails":"Back to flying",$("#tools").hidden=$("#dials").hidden=$("#six").hidden=!0,t&&dn(`<b>${be(t.post.name)}</b><small>by ${be(t.post.by||"someone")}${sp(t)}</small>`,4)}function sp(n){return n.post.plane==="stunt"&&!n.post.real?"":`, in the ${Ms(n.post.plane).name}${n.post.real?", for real":""}`}function rp(){we=null,He.become(St.id),uu(St),Jt.ahead(),$("#stopwatch").hidden=!0,$("#tools").hidden=$("#dials").hidden=$("#six").hidden=!1,ms.visible=!1,He.visible=!0,Jt.reset()}function ap(){const n=we;if(n?.back==="globe"&&n.k){Ua(n.k.post.id);return}if(rp(),Ut="fly",n&&Math.hypot(...Pe(Z.at,yn(n.f,n.t).at))>8e3){const t=yn(n.f,0);op(t.at,t.q)}}$("#stopwatch").onclick=ap;function op(n,t){const e=Le(t),i=Math.hypot(e[0],e[2])||1,s=420*Math.max(1,(ve?St.start:St.arcade.cruise)/95),r=ie(n,-e[0]/i*s,12,-e[2]/i*s);$s({...r,alt:Math.max(r.alt,ct.ground(r.lon,r.lat)+30)},Tn(Ys(t)))}function $b(n,t){const e=420*Math.max(1,(ve?St.start:St.arcade.cruise)/95),i=Le(Tn(t)),s=St.wing+6,r=Vn(Tn(t)),a=(l,c)=>{for(let h=0;h<=l+20;h+=12)for(const u of[-s,0,s]){const f=ie(n,-i[0]*h+r[0]*u,h*c,-i[2]*h+r[2]*u);if(h>40&&ct.ground(f.lon,f.lat)+St.belly+6>f.alt||ct.meets(f))return!1}return!0};for(const l of[1,.75,.55,.4,.28])for(const c of[.03,.12,.25]){const h=e*l;if(a(h,c)){const u=ie(n,-i[0]*h,h*c,-i[2]*h);Z=kr(u,Tn(t,-Math.atan(c)*57.3));return}}let o=n.alt;for(let l=-e;l<=e*1.5;l+=25)for(const c of[-s,0,s]){const h=ie(n,i[0]*l+r[0]*c,0,i[2]*l+r[2]*c),u=ct.ground(h.lon,h.lat);u>o&&(o=u)}Z=kr({...ie(n,-i[0]*e,0,-i[2]*e),alt:o+St.belly+60},Tn(t))}const ri=$("#sheet");function Ia(n){ri.innerHTML=n,$("#panel").hidden=!1,Ut==="fly"&&(Ut="paused")}let pi=null,Hi=null;function Ti(n=!0){$("#panel").hidden=!0,pi&&(ct.scene.remove(pi.group),pi.dispose(),pi=null),Hi=null,yr=null,Pn.group.visible=!0,n&&Ut==="paused"&&(Ut="fly")}function lp(){Ia('<h2>Your ribbon</h2><p style="margin:0 0 6px">From here on you write in this. What you have written stays as it is.</p><div id="dyes"></div><div class="row" id="nib"></div><div class="row end"><button class="main" id="no">Keep flying</button><button id="keepit">Keep what you have flown</button></div>');const n=()=>{$("#nib").innerHTML=en("pen")?`<button id="up" aria-pressed="${!di}">${di?"Lift the pen":"The pen is up: put it down"}</button>`:`<p class="earn" style="margin:0;min-height:0"><b>Lift the pen</b>, to leave gaps: not yet. ${Zh("pen")}</p>`;const e=ri.querySelector("#up");e&&(e.onclick=()=>{sl(),n()})};Uy($("#dyes"),Si,e=>{Da(e),n()}),n();const t=$("#keepit");t.disabled=Ue.seconds<3,t.disabled&&(t.textContent="Nothing flown to keep yet"),t.onclick=()=>{Ti(),Xb()},$("#no").onclick=()=>Ti()}function Xb(){if(Ue.seconds<3){dn("Fly a little first.");return}const n=Ue.flight(),t=n.n-1;let e=Math.max(0,t-60*n.hz),i=t,s=!1;const r=()=>{const p=Hl(n,e,i),g=(p.ink??[]).filter(v=>v.dye!==hs);return s||!g.length?(delete p.ink,{cut:p,dye:Si}):{cut:p,dye:g[0].dye}};Ia(`<h2>Keep this ribbon</h2><div class="two"><div><label for="ra">From <span id="la"></span></label><input id="ra" type="range" min="0" max="${t}" value="${e}"></div><div><label for="rb">To <span id="lb"></span></label><input id="rb" type="range" min="0" max="${t}" value="${i}"></div>
  <div><label for="rn">Name</label><input id="rn" type="text" maxlength="${oi.name}" placeholder="Under the bridge and up"></div><div><label for="rw">Signed</label><input id="rw" type="text" maxlength="${oi.by}" value="${be(Zt.get("by",""))}"></div></div><label for="rm">Whoever flies it to the end gets to read</label><textarea id="rm" maxlength="${oi.message}"></textarea>
  <div class="row"><button data-kind="race" aria-pressed="true">Race: beat my time</button><button data-kind="trace" aria-pressed="false">Trace: stay on my line</button></div>
  <details id="rules"><summary>Rings, ceiling, deck</summary><div class="two">
  <div><label for="gr">Rings <span id="lgr"></span></label><input id="gr" type="range" min="0" max="24" value="0"></div><div><label for="gs">Ring size <span id="lgs"></span></label><input id="gs" type="range" min="8" max="120" step="2" value="${Math.round(Math.max(18,St.wing*1.9)/2)*2}"></div>
  <div><label for="gc">Hard ceiling <span id="lgc"></span></label><input id="gc" type="range" min="0" max="40" value="40"></div><div><label for="gd">Hard deck <span id="lgd"></span></label><input id="gd" type="range" min="0" max="40" value="0"></div>
  <div><label for="gl">Off the line by at most <span id="lgl"></span></label><input id="gl" type="range" min="2" max="21" value="21"></div><div><label>Heights are above</label><div class="row" style="margin-top:0"><button data-over="sea" aria-pressed="true">the sea</button><button data-over="ground" aria-pressed="false">the ground</button></div></div></div>
  <p style="font-size:13px;margin:6px 0 0">They are set round the way you flew it, so nobody is asked for what has not been done.</p></details><div class="row" id="inks"><button data-plain="0" aria-pressed="true">As I wrote it</button><button data-plain="1" aria-pressed="false">All in <i style="display:inline-block;width:34px;height:13px;border-radius:4px;vertical-align:-1px;background:${Jo(Si)}"></i></button></div>
  <div class="row end"><button class="main" id="keep">Keep it</button><button id="see">Watch it</button><button id="no">Keep flying</button></div>`);let a="race",o="sea",l=u0;const c=p=>Number($(p).value),h=()=>{const p=Hl(n,e,i);let g=-1/0,v=1/0;for(let T=0;T<p.n;T+=2){const R=yn(p,T/p.hz).at,b=o==="ground"?ct.ground(R.lon,R.lat):0;b>-1/0&&(g=Math.max(g,R.alt-b),v=Math.min(v,R.alt-b))}const m=T=>5+T*3+T*T*.4,d=c("#gc"),y=c("#gd"),x=c("#gl"),_=St.belly+2;l={rings:BM(new ih(p,a).along,c("#gr")),ring:c("#gs"),ceiling:d===40||g===-1/0?null:Math.ceil(g+m(d)),deck:y===0||v===1/0?null:Math.floor(Math.max(o==="ground"?_:-400,v-m(40-y))),over:o,line:x===21?null:x*5},yr=new ih(p,a,l);const w=(T,R)=>{$(T).textContent=R},E=l.over==="ground"?"above ground":"above sea";w("#lgr",l.rings.length?String(l.rings.length):"none"),w("#lgs",Ye(l.ring)),w("#lgc",l.ceiling===null?"none":`${Ye(l.ceiling)} ${E}`),w("#lgd",l.deck===null?"none":`${Ye(l.deck)} ${E}`),w("#lgl",l.line===null?"not set":Ye(l.line))},u=p=>{if(ri.classList.toggle("peek",p),p){const g=(e+(i-e)*.3)/n.hz,v=yn(n,g),m=new th;m.suit(St.nose+St.tail,95,250),Hi=m.see(v.at,v.q,95,0),He.userData.at=v}};for(const p of["#gr","#gs","#gc","#gd","#gl"]){const g=$(p);g.oninput=h,g.onpointerdown=()=>u(!0),g.onpointerup=g.onpointercancel=g.onblur=()=>u(!1),g.onkeydown=v=>{/^Arrow/.test(v.key)&&u(!0)},g.onkeyup=()=>u(!1)}for(const p of ri.querySelectorAll("[data-over]"))p.onclick=()=>{o=p.dataset.over,ri.querySelectorAll("[data-over]").forEach(g=>g.setAttribute("aria-pressed",String(g===p))),h()};const f=p=>{i-e<20&&(p===e?e=Math.max(0,i-20):i=Math.min(t,e+20)),$("#say").classList.remove("on"),$("#la").textContent=`${((t-e)/n.hz).toFixed(0)} s ago`,$("#lb").textContent=i===t?"now":`${((t-i)/n.hz).toFixed(0)} s ago`,pi&&(ct.scene.remove(pi.group),pi.dispose());const g=r();pi=Pa.of(g.cut,g.dye,Vh(St.wing)),ct.scene.add(pi.group),Pn.group.visible=!1;const v=yn(n,p/n.hz),m=new th;m.suit(St.nose+St.tail,95,250),Hi=m.see(v.at,v.q,95,0),He.userData.at=v,h()};$("#ra").oninput=p=>{e=Number(p.target.value),f(e)},$("#rb").oninput=p=>{i=Number(p.target.value),f(i)};for(const p of ri.querySelectorAll("[data-kind]"))p.onclick=()=>{a=p.dataset.kind,ri.querySelectorAll("[data-kind]").forEach(g=>g.setAttribute("aria-pressed",String(g===p))),h()};$("#inks").hidden=!n.ink||n.ink.length<2&&n.ink[0]?.dye===Si;for(const p of ri.querySelectorAll("[data-plain]"))p.onclick=()=>{s=p.dataset.plain==="1",ri.querySelectorAll("[data-plain]").forEach(g=>g.setAttribute("aria-pressed",String(g===p))),f(i)};$("#no").onclick=()=>Ti(),$("#see").onclick=()=>mu(Hl(n,e,i),null),$("#keep").onclick=()=>{const p=$("#rw").value;Zt.set("by",p);const{cut:g,dye:v}=r(),m=Fr(eu({kind:a,name:$("#rn").value.trim()||"A ribbon",by:p,message:$("#rm").value,dye:v,day:J0(),at:yn(g,0).at,flight:g,plane:St.id,real:ve,limits:l}),!0);wi.keepPost(m.post.id,m.bytes).catch(()=>dn("This browser would not store it. Copy its link to keep it.",5)),wa=m.post.id,Re("kept"),gu(m,"Kept")},f(i)}function gu(n,t){const e=Db(n);Ia(`<h2>${be(t)}: ${be(n.post.name||"a note")}</h2><p>The whole ${n.post.flight?"flight":"note"} is in its link (${(e.length/1e3).toFixed(1)} thousand letters). Whoever opens it can ${n.post.flight?"fly it":"find it"}; nothing is stored anywhere else.</p><div class="row"><button class="main" id="copy">Copy the link</button>${"share"in navigator?'<button id="send">Send it</button>':""}<button id="no">Keep flying</button></div>`),$("#copy").onclick=async()=>{try{await navigator.clipboard.writeText(e),$("#copy").textContent="Copied"}catch{$("#copy").textContent="Could not copy"}};const i=ri.querySelector("#send");i&&(i.onclick=()=>void navigator.share({title:"Air Con See Yell",text:n.post.name,url:e}).catch(()=>{})),$("#no").onclick=()=>Ti(),ti&&($("#no").textContent="Back to the map")}function cp(){const n={...Z.at};Ia(`<h2>Yell here</h2><p>It hangs in the air at ${Ye(n.alt,10)}, for whoever flies within ${Ye(70,10)} of it.</p><label for="ym">Message</label><textarea id="ym" maxlength="${oi.message}"></textarea><label for="yw">Signed</label><input id="yw" type="text" maxlength="${oi.by}" value="${be(Zt.get("by",""))}"><div class="row"><button class="main" id="keep">Leave it here</button><button id="no">Keep flying</button></div>`),$("#ym").focus(),$("#no").onclick=()=>Ti(),$("#keep").onclick=()=>{const t=$("#ym").value.trim(),e=$("#yw").value;if(Zt.set("by",e),!t){$("#ym").focus();return}const i=Fr(eu({kind:"note",name:"",by:e,message:t,dye:Si,day:J0(),at:n,flight:null,plane:St.id,real:ve}),!0);i.found=!0,wi.keepPost(i.post.id,i.bytes).catch(()=>{}),Re("left"),gu(i,"Left here")}}let ti=null,da=!1;function na(n){const t=$("#veil");t.classList.contains("on")||(t.hidden=!1,t.offsetWidth,t.classList.add("on"),setTimeout(()=>{n(),requestAnimationFrame(()=>t.classList.remove("on")),setTimeout(()=>{t.classList.contains("on")||(t.hidden=!0)},320)},200))}function Ua(n){if(ti)return;const t=Ut==="fly"||Ut==="paused";da=t||da&&!!n,na(()=>{ti||(we&&rp(),_h++,Ut="globe",$("#cover").hidden=$("#hud").hidden=$("#marks").hidden=!0,ti=new u2($("#globe"),Qn,{all:()=>Je.values(),best:e=>Nr.get(e),clock:Ir,back:()=>na(Yb),you:()=>da?{at:Z.at,deg:Ys(Z.q)}:null,fly:e=>na(()=>{wo(),vu(Je.get(e))}),watch:e=>na(()=>{const i=Je.get(e);wo(),$("#hud").hidden=$("#marks").hidden=!1,mu(i.post.flight,i,i.post.dye,"globe")}),share:e=>gu(Je.get(e),"Share"),drop:e=>{const i=Je.get(e);Je.delete(e),mp(i),wi.dropPost(e)},from:e=>na(()=>{wo(),Na({label:`${e.lat.toFixed(4)}, ${e.lon.toFixed(4)}`,...e,wide:0})})},n?{to:n}:t?{from:{lon:Z.at.lon,lat:Z.at.lat,h:4e4}}:{}))})}function wo(){ti?.dispose(),ti=null}function Yb(){ti&&(wo(),da?ct.ground_.ready(Z.at.lon,Z.at.lat,13)?($("#hud").hidden=$("#marks").hidden=!1,Ut="fly"):_s():dp())}function vu(n){const t=n.post.flight?yn(n.post.flight,0):{at:n.post.at,q:Z.q};op(t.at,t.q),_s({to:t.at,deg:Ys(t.q)})}function hp(){Ia(`<h2>Air Con See Yell</h2><div class="row"><button id="pull" aria-pressed="${Ce.pull}">Pull back to climb</button><button id="raid"${en("raid")?"":" disabled"}>${ee?"Call off the invasion":en("raid")?"Invade this city":"Invade this city: not earned yet"}</button><button id="scars" aria-pressed="${Is}">Broken stays broken</button><button id="gauges" aria-pressed="${Er}">Six gauges</button></div><p>${Ho?`You have struck ${Ho} times and brought down ${qs} building${qs===1?"":"s"}. `:""}${ct.scars.count?`${ct.scars.count} building${ct.scars.count===1?" is":"s are"} kept broken here.`:""}</p><div class="row"><button id="mend">Mend everything</button></div><h3>Things to earn</h3><div id="kit">${Vf()}</div><h3><label for="vol">Sound</label></h3><input id="vol" type="range" min="0" max="100" value="${Math.round(Number(Zt.get("volume","0.7"))*100)}">${tl.hasSwitch?`<div class="row"><button id="loud" aria-pressed="${Zt.get("loud","0")==="1"}">Play even when the phone is on silent</button></div>`:""}<div id="luggage"></div><div class="row end"><button class="main" id="no">Keep flying</button></div><p style="font-size:12px">${be(U0)}. ${be($0)}. ${be(T0)}. ${be(R0)}. Build ${be("e996bf1 · 2026-12-28 22:29Z")}</p>`),Fy($("#luggage"),()=>{Si=Jh(),il(),$("#kit").innerHTML=Vf();const t=$("#raid");t.disabled=!en("raid"),ee||(t.textContent=en("raid")?"Invade this city":"Invade this city: not earned yet"),en("raid")||(ee=null)}),$("#vol").oninput=t=>{const e=Number(t.target.value)/100;Zt.set("volume",String(e)),rn.set(e),rn.sound?.ring(!0)};const n=ri.querySelector("#loud");n&&(n.onclick=()=>{const t=n.getAttribute("aria-pressed")!=="true";n.setAttribute("aria-pressed",String(t)),Zt.set("loud",t?"1":"0"),rn.set(Number(Zt.get("volume","0.7")),t)}),$("#no").onclick=()=>Ti(),$("#raid").onclick=()=>{Ti(),ee?ee=null:pu()},$("#pull").onclick=t=>{Ce.pull=!Ce.pull,Zt.set("pull",Ce.pull?"1":"0"),t.target.setAttribute("aria-pressed",String(Ce.pull))},$("#scars").onclick=t=>{Is=!Is,Zt.set("scars",Is?"1":"0"),t.target.setAttribute("aria-pressed",String(Is))},$("#gauges").onclick=t=>{Y0(!Er),t.target.setAttribute("aria-pressed",String(Er))},$("#mend").onclick=()=>{ct.mend(),wi.dropScars(),$("#mend").textContent="Mended"}}function rl(){const n=(t,e,i,s,r="")=>`<button data-${t}="${e}" aria-pressed="${i}">${s}${r?`<small>${r}</small>`:""}</button>`;return`<div class="choices"><div class="planes" role="group" aria-label="Aeroplane">${Fh.map(t=>n("craft",t.id,t===St,t.name,t.what)).join("")}</div>
  <div class="halves"><div role="group" aria-label="How it flies">${n("real","0",!ve,"Arcade")}${n("real","1",ve,"Real")}</div><div role="group" aria-label="Which side the stick is on">${n("side","0",!Or,"Left stick")}${n("side","1",Or,"Right stick")}</div><div role="group" aria-label="How high a flight begins">${n("high","0",!Bs,"Start low")}${n("high","1",Bs,`At ${Ye(St.high,1e3)}`)}</div></div>
  <p class="how">${ve?"The air decides. Let go of the stick and it holds the way it points. Pull too hard or go too slow and the wing lets go; a building ends the flight. Rudder and throttle are yours.":"It goes where you point it, levels itself, and comes out the far side of a building."}</p></div>`}function al(n){const t=n.querySelector(".choices"),e=(i,s)=>t.querySelectorAll(`[data-${i}]`).forEach(r=>{r.onclick=()=>{s(r.dataset[i]);const a=document.createElement("div");a.innerHTML=rl(),t.replaceWith(a.firstElementChild),al(n),up(),n.querySelector(`[data-${i}="${r.dataset[i]}"]`)?.focus({preventScroll:!0})}});e("craft",i=>oa({craft:i})),e("real",i=>oa({real:i==="1"})),e("side",i=>oa({lefty:i==="1"})),e("high",i=>oa({high:i==="1"}))}function up(){const n=en("guns")?"Space fire · ":"",t=en("pen")?"P lift pen · ":"";$(".keys").textContent=ve?`Arrows or WASD stick · Z C rudder · Shift X throttle · B air brake · ${n}V camera, drag to look · G where and what · K your ribbon · ${t}Y leave a note`:`Arrows or WASD steer · Q E roll · Shift boost · X slow · ${n}V camera, drag to look · G where and what · K your ribbon · ${t}Y leave a note`}function xu(){if(Ut!=="fly")return;Ut="paused",Go=!1,$("#setup").innerHTML=rl(),al($("#setup")),ol(el()),$("#wait").textContent="";const n=$("#cover");n.classList.add("fly","aloft"),n.hidden=!1,n.scrollTop=0,$("#hud").hidden=$("#marks").hidden=!0}function _u(){const n=$("#cover");if(!(!n.classList.contains("aloft")||n.hidden)){if(n.hidden=!0,n.classList.remove("aloft"),Go){Go=!1,_s();return}$("#hud").hidden=$("#marks").hidden=!1,Ut==="paused"&&(Ut="fly")}}$("#stay").onclick=_u;$("#pen").onclick=()=>{sl(),$("#pen").blur()};const fp={air:xu,con:lp,see:()=>Ua(),yell:cp,menu:hp,cam:hu};for(const n of document.querySelectorAll("#tools [data-do]"))n.onclick=()=>{Ut==="fly"&&fp[n.dataset.do]()};Ce.onKey=n=>{if(ti&&$("#panel").hidden){ti.key(n);return}if(n==="Escape"){!$("#cover").hidden&&$("#cover").classList.contains("aloft")?_u():we?ap():$("#panel").hidden?Ut==="fly"&&hp():Ti();return}Ut==="fly"&&(n==="KeyK"?lp():n==="KeyG"?xu():n==="KeyP"?sl():n==="KeyO"?Ua():n==="KeyY"?cp():n==="KeyR"?np():n==="KeyV"&&hu())};function dp(){Ut="cover",$("#cover").classList.remove("aloft"),$("#setup").innerHTML=rl(),al($("#setup")),$("#cover").hidden=!1,$("#hud").hidden=!0,$("#marks").hidden=!0,$("#wait").textContent=""}let mi=null;function pp(){$("#places").innerHTML=(mi?`<button class="go" data-link="1">${be(mi.post.name||"A note")}<small>${mi.post.kind==="note"?"left":"flown"} by ${be(mi.post.by||"someone")}, sent to you</small></button>`:"")+nd.map((n,t)=>`<button data-i="${t}">${n.name}<small>${n.what}</small></button>`).join("");for(const n of document.querySelectorAll("#places button"))n.onclick=()=>{if(n.dataset.link)vu(mi);else{const t=nd[Number(n.dataset.i)].at;$s({lon:t[0],lat:t[1],alt:Bs?St.high:t[2]+St.room},Tn(t[3])),_s()}}}function Na(n){if(Math.abs(n.lat)>x2){$("#wait").textContent="The map ends short of the poles. Try somewhere below 84 degrees.";return}b2(n),ol(el());const t=Math.max(900,Math.min(5e3,n.wide*.7))*Math.max(1,(ve?St.start:St.arcade.cruise)/95),e={lon:n.lon,lat:n.lat,alt:400};if(Bs){$s({...ie(e,0,0,t*3),alt:St.high},Tn(0)),_s();return}$s(ie(e,0,0,t),Tn(0)),_s({to:e,up:220+St.room*.6})}function ol(n){$("#found").innerHTML=n.map((t,e)=>{const[i,...s]=t.label.split(", ");return`<button type="button" data-f="${e}"><b>${be(/^-?\d/.test(t.label)&&s.length===1?t.label:i)}</b>${s.length>1?` ${be(s.slice(-3).join(", "))}`:""}</button>`}).join(""),$("#found").querySelectorAll("[data-f]").forEach(t=>{t.onclick=()=>Na(n[Number(t.dataset.f)])})}$("#seek").onsubmit=async n=>{n.preventDefault();const t=$("#where").value.trim(),e=$("#seek button");if(!(!t||e.disabled)){e.disabled=!0,$("#wait").textContent="Looking for it";try{const i=await y2(t);$("#wait").textContent=i.length?i.length>1?"Which one?":"":`Nothing on the map is called ${t}. Try adding a city or a country.`,i.length===1?Na(i[0]):i.length&&(ol(i),$("#found button").focus({preventScroll:!0}))}catch(i){$("#wait").textContent=`The place search did not answer (${i.message}). Coordinates like 36.1, -112.1 work without it.`}finally{e.disabled=!1}}};let _h=0;async function _s(n=null){const t=++_h;dp(),$("#cover").classList.add("fly");const e=performance.now(),i=()=>ct.ground_.ready(Z.at.lon,Z.at.lat,13),s=()=>i()&&ct.cities.ready(Z.at)&&ct.cities.wanting<6&&ct.ground_.wanting<12&&ct.marks.waiting===0;for(;!s();){const r=(performance.now()-e)/1e3;if($("#wait").textContent=`${i()?"Ground is here. Buildings coming":"Fetching the ground"} · ${r.toFixed(0)} s`,r>20&&i()||r>60)break;if(await new Promise(a=>setTimeout(a,120)),t!==_h)return}if(n&&"deg"in n)$b(n.to,n.deg);else if(n){const r=a=>Math.max(0,ct.ground(a.lon,a.lat));Z.at.alt=Math.max(r(Z.at),r(n.to))+n.up}for(;ct.ground(Z.at.lon,Z.at.lat)+25+St.belly>Z.at.alt||ct.touches(Z.at,Vn(Z.q),Le(Z.q));)Z.at.alt+=25;$("#cover").hidden=!0,$("#hud").hidden=!1,$("#marks").hidden=!1,Jt.reset(),Ut="fly",Vo=null}const Wo=new ze,hn=new ue;function Kb(){for(const n of Je.values()){const t=Pe(Be.at,n.post.at),e=Math.hypot(...t),i=e<3e4&&Ut!=="cover";if(n.post.flight&&(e<6e4&&!n.ribbon?(n.ribbon=Pa.of(n.post.flight,n.post.dye,Vh(Ms(n.post.plane).wing)),ct.scene.add(n.ribbon.group)):e>9e4&&n.ribbon&&mp(n)),hn.set(t[0],t[1]-(t[0]**2+t[2]**2)/12756274+9,t[2],1).applyMatrix4(Wo),!(i&&hn.w>0&&Math.abs(hn.x)<hn.w&&Math.abs(hn.y)<hn.w&&ce?.k!==n)){n.mark&&(n.mark.hidden=!0);continue}n.mark||(n.mark=document.createElement("div"),n.mark.className="mark",n.mark.style.setProperty("--c",`#${un[n.post.dye]?.bands[2]?.toString(16).padStart(6,"0")??"fff"}`),$("#marks").append(n.mark)),n.mark.hidden=!1;const r=`<b>${be(n.post.kind==="note"?n.found?n.post.message.slice(0,40):"A yell":n.post.name)}</b>${_o(e)}`;n.mark.dataset.t!==r&&(n.mark.dataset.t=r,n.mark.innerHTML=r),n.mark.style.transform=`translate(${(hn.x/hn.w+1)/2*innerWidth}px,${(1-hn.y/hn.w)/2*innerHeight}px)`,n.mark.style.opacity=String(Math.max(.35,1-e/4e4))}}function mp(n){n.ribbon&&(ct.scene.remove(n.ribbon.group),n.ribbon.dispose(),n.ribbon=null),Je.has(n.post.id)||(n.mark?.remove(),n.mark=null)}let Mh=0,pr=0,yh=60,gp=!1,qo=!1,uo=0;const sc=(n,t,e)=>{const i=ct.eye.see(t);n.position.set(...i),n.quaternion.set(...e)};function vp(n){if(requestAnimationFrame(vp),gp)return;const t=Math.min(.25,Math.max(.001,(n-Mh)/1e3));Mh=n,xp(t)}let fo={at:Z.at,q:Z.q};function xp(n){if(Ce.draw(),Rn+=n,yh+=(1/n-yh)*.05,Ut==="globe"){ti?.frame(n,qo),gd(n,Z.at);return}if(Ut==="fly"||Ut==="down"||Ut==="watch")for(pr=Math.min(pr+n*Ne,8);pr>=1;)fo={at:{...Z.at},q:[...Z.q]},qb(),pr--;Ut==="down"&&(Z0-=n)<=0&&np();const t=Math.min(1,pr),e=Pe(fo.at,Z.at),i=Math.hypot(...e)<30?ie(fo.at,e[0]*t,e[1]*t,e[2]*t):Z.at,s=Math.hypot(...e)<30?Nh(fo.q,Z.q,t):Z.q;if(Ut==="watch"&&we){we.t+=n;const r=yn(we.f,we.t),a=Math.min(we.t,ca(we.f)-.1),o=Pe(yn(we.f,a).at,yn(we.f,a+.1).at);vh=[o[0]*10,o[1]*10,o[2]*10];const l=we.cam.see(Math.min(we.t,ca(we.f)),n);Be=Jt.away?Ur.see(r.at,r.q,Math.hypot(...vh),n,1,Jt.turned(n)):l,we.t>ca(we.f)+1.5&&(we.t=0),rc(n,r.at),sc(He,r.at,r.q),He.visible=!0,ms.visible=!1}else if(Ut==="cover"){uo+=n*.05;const r=700;Be={at:{...ie(Z.at,Math.sin(uo)*r,0,Math.cos(uo)*r),alt:Math.max(Z.at.alt+160,ct.ground(Z.at.lon,Z.at.lat)+260)},q:Tn(-uo*180/Math.PI,-14),fov:60},rc(n,Z.at),He.visible=!1}else{Hi?Be=Hi:Ut!=="down"&&((Ce.head[0]||Ce.head[1])&&Jt.look(Ce.head[0]*n*2.2,Ce.head[1]*n*2.2),Be=Jt.see(i,s,Z.v,n,(l,c)=>Math.max(0,ct.ground(l,c))),Ut==="fly"&&Pn.follow({at:i,q:s},n)),He.engine(ve&&St.aero.wet>St.aero.dry?Math.max(0,(Z.real?.power??0)-_i)/(1-_i):!ve&&br?.boost?1:0,n,Rn);const r=ct.ground(Be.at.lon,Be.at.lat);Be.at.alt<r+2&&(Be={...Be,at:{...Be.at,alt:r+2}}),la={at:i,q:s};const a=Z.v;rc(n,ie(Z.at,a[0]*14,0,a[2]*14));const o=Hi?He.userData.at:{at:i,q:s};if(sc(He,o.at,o.q),He.visible=Ut!=="down"&&(!!Hi||!Jt.inside),ce){const l=yn(ce.k.post.flight,ce.a.ticks/Ne);if(sc(ms,l.at,l.q),ms.visible=ce.a.ticks/Ne<ce.k.course.par,ce.k.ribbon){const c=ce.k.course;let h=0;for(;h<c.along.length-1&&c.along[h]<ce.a.along;)h++;ce.k.ribbon.mat.uniforms.uDone.value=h/ce.k.post.flight.hz,ce.k.ribbon.mat.uniforms.uGlow.value=.8}}}Ut==="fly"&&ct.ready(Z.at),gd(n,Ut==="watch"&&we?yn(we.f,we.t).at:i),Kb(),jb(n),qo||Qn.render(ct.scene,Fn),Zb(n)}function rc(n,t){Fn.quaternion.set(...Be.q),Math.abs(Fn.fov-Be.fov)>.01&&(Fn.fov=Be.fov*(Fn.aspect<.8?1.12:1),Fn.updateProjectionMatrix()),Fn.updateMatrixWorld(),ct.draw(Be.at,Rn,n,t),Wo.multiplyMatrices(Fn.projectionMatrix,Fn.matrixWorldInverse);const e=2*Math.tan(Fn.fov*Math.PI/360)/Qn.domElement.height,i=!ce&&!yr&&Ut==="fly"?[...Je.values()].find(a=>a.post.limits&&Math.hypot(...Pe(Z.at,a.post.at))<2500):null,s=yr??ce?.k.course??i?.course??null,r=yr&&Hi?He.userData.at.at:Z.at;K0.update(ct.eye,Ut==="watch"?we?.k?.course??null:s,yr?null:ce?.a??null,r,(a,o)=>ct.ground(a,o),Rn,n,e),j0.update(Ut==="fly"?ce:null,Z,ct.ground(Z.at.lon,Z.at.lat),Wo,ct.eye,Rn,n),ou.update(ee,ct.eye,Rn),Pn.update(ct.eye,e),lu.update(zs,ct.eye,(Math.min(1,pr)-1)/Ne,Z.v,Hb()),pi?.update(ct.eye,e);for(const a of Je.values())a.ribbon?.update(ct.eye,e)}let ia=null,Md=0;function jb(n){const t=$("#sight"),e=Ut==="fly"&&Jt.cam==="nose"&&Jt.inside&&en("guns");if(t.hidden=!e,!e){ia=null;return}(!ia||(Md-=n)<=0)&&(Md=.05,ia=$_(li.gun,Z.at,Z.q,Z.v,s=>s.alt<ct.ground(s.lon,s.lat)||ct.meets(s)!==null,Ki(Z.at.alt).rho/1.225));const i=Pe(Be.at,ia.at);if(hn.set(i[0],i[1],i[2],1).applyMatrix4(Wo),hn.w<=0){t.hidden=!0;return}t.classList.toggle("on",ia.hit),t.style.transform=`translate(${(hn.x/hn.w+1)/2*innerWidth}px,${(1-hn.y/hn.w)/2*innerHeight}px)`}let yd=0,ac=0;function Zb(n){Rn>cu&&$("#say").classList.remove("on");{const e=$("#ahead"),i=Jt.away&&(Ut==="fly"||Ut==="watch");e.hidden===i&&(e.hidden=!i),i&&e.style.setProperty("--a",`${(-Jt.swing.yaw*180/Math.PI).toFixed(1)}deg`)}if(Er&&Ut!=="watch"&&(Bo.read(Z,n),qo||Bo.draw()),ac+=n,(yd-=n)>0)return;yd=.1,Ut==="fly"&&Ib(Math.min(.5,ac)),ac=0,Ub(),$("#speed").textContent=String(Math.round(K_(Ca(Z)))),$("#height").textContent=(Math.round(Z.at.alt*gr/10)*10).toLocaleString(),$("#course").textContent=String(Math.round(Ys(Z.q))%360).padStart(3,"0"),Ce.show();const t=Z.real;if(t&&($("#power").textContent=String(Math.round(Ce.lever*100)),$("#gee").textContent=t.g.toFixed(1),Rn-xh>5&&(Fs=t.g,xh=Rn),$("#most").textContent=Fs>2&&Fs>t.g+.2?` max ${Fs.toFixed(1)}`:"",$("#aoa").textContent=String(Math.round(t.aoa*180/Math.PI)),$("#lever").classList.toggle("burn",St.aero.wet>St.aero.dry&&Ce.lever>_i)),$("#stall").hidden=!(t&&Ut==="fly"&&(t.stalled>.35||t.aoa>St.aero.stall*.88)),$("#run").hidden=!ce&&!ee,ee&&!ce&&($("#runname").textContent=`Wave ${ee.wave} · ${ee.score.toLocaleString()}`,$("#bar i").style.width=`${Fo(ee)/ee.saucers.length*100}%`,$("#run").classList.remove("off"),$("#runline").textContent=`${Fo(ee)} saucers · ${qs-du} buildings lost`),ce){const{a:e,k:i}=ce;$("#runname").textContent=i.post.name,$("#bar i").style.width=`${e.share*100}%`,$("#run").classList.toggle("off",!e.on),$("#runline").textContent=e.on?`${Ir(e.ticks/Ne)} of ${Ir(i.course.par)} · ${Ye(e.off)} off`:`Off the ribbon by ${Ye(e.off)}`}}ct.recall=async n=>{if(!Is)return;const t=await wi.scars(n).catch(()=>null);t&&ct.scars.merge(n,t)};async function Mu(){if(Is){ct.settle();for(const n of[...ct.changed]){ct.changed.delete(n);const t=ct.scars.tiles.get(n);t&&await wi.keepScars(n,t).catch(()=>{})}}}setInterval(()=>{Mu(),Qh()},8e3);document.addEventListener("visibilitychange",()=>{document.hidden&&(Mu(),Qh())});ct.warm(Qn,Fn,[lu.mesh.clone(),...ou.warm()]);$("#credit").textContent=`${U0} · ${$0} · ${T0} · ${R0}`;async function Jb(){const n=/[#&]r=([\w-]+)/.exec(location.hash);if(n)try{mi=Fr(Yy(n[1]),!1),mi||($("#wait").textContent="That link does not hold a ribbon this game can read.")}catch{$("#wait").textContent="That link is damaged."}mi&&wi.keepPost(mi.post.id,mi.bytes).catch(()=>{}),await Promise.all([Lb(),wi.posts().then(i=>i.forEach(s=>Fr(s,!0))).catch(()=>{}),wi.best().then(i=>{Nr=i}).catch(()=>{})]),Q0();const t=[...Je.values()].filter(i=>i.mine);t.some(i=>i.post.flight)&&Re("kept"),t.some(i=>!i.post.flight)&&Re("left"),ti?.reload(),pp();const e=La.get("at")?.split(",").map(Number);e&&e.length>=2&&e.every(Number.isFinite)&&(e.length===2?Na({label:`${e[0]}, ${e[1]}`,lat:e[0],lon:e[1],wide:0}):($s({lat:e[0],lon:e[1],alt:e[2]??300},Tn(e[3]??0)),_s()))}$("#world").onclick=()=>{da=!1,Ua()};ep();Z=kr(Z.at,Z.q);il();$("#setup").innerHTML=rl();al($("#setup"));ol(el());pp();Jb();requestAnimationFrame(n=>{Mh=n,vp(n)});La.get("test")&&Object.assign(window,{__acsy:{get plane(){return Z},get mode(){return Ut},get fps(){return yh},earth:ct,known:Je,renderer:Qn,hands:Ce,rec:Ue,trail:Pn,place:(n,t,e,i,s=0)=>($s({lat:n,lon:t,alt:e},Tn(i,s)),_s()),pause:n=>{gp=n},blind:n=>{qo=n},advance:xp,setMode:n=>{Ut=n},setAuto:n=>{Vo=n},change:oa,get craft(){return St},get real(){return ve},jet:He,chase:Ur,eyes:Jt,gauges:Bo,speaker:rn,Sound:Us,earn:Re,goTo:Na,acts:fp,closePanel:Ti,watch:mu,toPost:vu,setView:n=>{Hi=n,n&&(He.userData.at={at:Z.at,q:Z.q})},heading:Tn,kAt:Xs,offset:Pe,moved:ie,noseOf:Le,compass:Ys,pack:eu,known_:Fr,get globe(){return ti},see:Ua,run:()=>ce,raid:()=>ee,invade:pu,arm:()=>{Ny(),il()},shots:zs,trigger:li,write:Da,lift:sl,aloft:xu,stay:_u,get ink(){return Si},placeOf:Ma,saveScars:Mu,fall:async n=>{for(let t=0;t<n;t++)ct.tick(),await ct.wreck.caught()},stats:()=>({broken:Ho,felled:qs,...ct.wreck.counts,ms:ct.wreck.ms,buildings:ct.cities.buildings,cityMB:ct.cities.bytes/1e6,triangles:Qn.info.render.triangles,calls:Qn.info.render.calls,ground:ct.ground_.drawn,marks:ct.marks.count})}});
