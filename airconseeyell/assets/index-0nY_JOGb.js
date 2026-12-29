(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vu="180",xg=0,Af=1,yg=2,nm=1,wg=2,os=3,$i=0,Vn=1,Ne=2,Bs=0,rr=1,Rf=2,Cf=3,Pf=4,im=5,oa=100,Mg=101,_g=102,bg=103,Sg=104,sm=200,$h=201,Eg=202,Tg=203,$l=204,Eo=205,Ag=206,Rg=207,Cg=208,Pg=209,kg=210,Lg=211,Ig=212,Dg=213,Ug=214,Xh=0,Yh=1,jh=2,va=3,Kh=4,Zh=5,Jh=6,Qh=7,am=0,Ng=1,Fg=2,Hs=0,Og=1,zg=2,Bg=3,Hg=4,Gg=5,Vg=6,Wg=7,rm=300,fr=301,dr=302,t0=303,e0=304,pc=306,pr=1e3,Ns=1001,n0=1002,Tn=1003,qg=1004,Zo=1005,Pe=1006,Nc=1007,pi=1008,Ai=1009,om=1010,lm=1011,To=1012,xu=1013,vs=1014,Oi=1015,Ma=1016,yu=1017,wu=1018,Ao=1020,cm=35902,hm=35899,um=1021,fm=1022,mi=1023,Ro=1026,Co=1027,da=1028,Mu=1029,dm=1030,_u=1031,bu=1033,kl=33776,Ll=33777,Il=33778,Dl=33779,i0=35840,s0=35841,a0=35842,r0=35843,o0=36196,l0=37492,c0=37496,h0=37808,u0=37809,f0=37810,d0=37811,p0=37812,m0=37813,g0=37814,v0=37815,x0=37816,y0=37817,w0=37818,M0=37819,_0=37820,b0=37821,S0=36492,E0=36494,T0=36495,A0=36283,R0=36284,C0=36285,P0=36286,$g=3200,Xg=3201,Yg=0,jg=1,Ls="",Hn="srgb",xa="srgb-linear",Xl="linear",Me="srgb",Ea=7680,kf=519,Kg=512,Zg=513,Jg=514,Su=515,Qg=516,tv=517,ev=518,nv=519,Lf=35044,mr=35048,Ve="300 es",zi=2e3,Yl=2001;class Tr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fc=Math.PI/180,k0=180/Math.PI;function zo(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function re(n,t,e){return Math.max(t,Math.min(e,n))}function iv(n,t){return(n%t+t)%t}function Oc(n,t,e){return(1-e)*n+e*t}function Nr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Fn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Gt{constructor(t=0,e=0){Gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ar{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,a,r,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const f=a[r+0],d=a[r+1],g=a[r+2],v=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*v,w=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const _=Math.sqrt(x),S=Math.atan2(_,p*w);m=Math.sin(m*S)/_,o=Math.sin(o*S)/_}const y=o*w;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-o){const _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,a,r){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=a[r],f=a[r+1],d=a[r+2],g=a[r+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(a/2),f=l(i/2),d=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-s*o,this._w=r*h-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,a=this._z,r=this._w;let o=r*t._w+i*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=r*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=a*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(t=0,e=0,i=0){z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(If.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(If.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*s,this.y=a[1]*e+a[4]*i+a[7]*s,this.z=a[2]*e+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),h=2*(o*e-a*s),u=2*(a*i-r*e);return this.x=e+l*c+r*u-o*h,this.y=i+l*h+o*c-a*u,this.z=s+l*u+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s,this.y=a[1]*e+a[5]*i+a[9]*s,this.z=a[2]*e+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zc.copy(this).projectOnVector(t),this.sub(zc)}reflect(t){return this.sub(zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zc=new z,If=new Ar;class te{constructor(t,e,i,s,a,r,o,l,c){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,r,o,l,c)}set(t,e,i,s,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=s[0],m=s[3],p=s[6],w=s[1],x=s[4],y=s[7],_=s[2],S=s[5],E=s[8];return a[0]=r*v+o*w+l*_,a[3]=r*m+o*x+l*S,a[6]=r*p+o*y+l*E,a[1]=c*v+h*w+u*_,a[4]=c*m+h*x+u*S,a[7]=c*p+h*y+u*E,a[2]=f*v+d*w+g*_,a[5]=f*m+d*x+g*S,a[8]=f*p+d*y+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-i*a*h+i*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,f=o*l-h*a,d=c*a-r*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*r)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*a-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Bc.makeScale(t,e)),this}rotate(t){return this.premultiply(Bc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Bc=new te;function pm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function jl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sv(){const n=jl("canvas");return n.style.display="block",n}const Df={};function Po(n){n in Df||(Df[n]=!0,console.warn(n))}function av(n,t,e){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}const Uf=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nf=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rv(){const n={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Me&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Me&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ls?Xl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Po("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Po("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xa]:{primaries:t,whitePoint:i,transfer:Xl,toXYZ:Uf,fromXYZ:Nf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:Uf,fromXYZ:Nf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),n}const fe=rv();function ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ta;class ov{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ta===void 0&&(Ta=jl("canvas")),Ta.width=t.width,Ta.height=t.height;const s=Ta.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ta}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=jl("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ds(a[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ds(e[i]/255)*255):e[i]=ds(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lv=0;class Eu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=zo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Hc(s[r].image)):a.push(Hc(s[r]))}else a=Hc(s);i.url=a}return e||(t.images[this.uuid]=i),i}}function Hc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ov.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cv=0;const Gc=new z;class An extends Tr{constructor(t=An.DEFAULT_IMAGE,e=An.DEFAULT_MAPPING,i=Ns,s=Ns,a=Pe,r=pi,o=mi,l=Ai,c=An.DEFAULT_ANISOTROPY,h=Ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=zo(),this.name="",this.source=new Eu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pr:t.x=t.x-Math.floor(t.x);break;case Ns:t.x=t.x<0?0:1;break;case n0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pr:t.y=t.y-Math.floor(t.y);break;case Ns:t.y=t.y<0?0:1;break;case n0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=rm;An.DEFAULT_ANISOTROPY=1;class Xt{constructor(t=0,e=0,i=0,s=1){Xt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,a;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,y=(d+1)/2,_=(p+1)/2,S=(h+f)/4,E=(u+v)/4,A=(g+m)/4;return x>y&&x>_?x<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(x),s=S/i,a=E/i):y>_?y<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),i=S/s,a=A/s):_<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(_),i=E/a,s=A/a),this.set(i,s,a,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-v)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hv extends Tr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Xt(0,0,t,e),this.scissorTest=!1,this.viewport=new Xt(0,0,t,e);const s={width:t,height:e,depth:i.depth},a=new An(s);this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Eu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends hv{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class mm extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class L0 extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bo{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,vi):vi.fromBufferAttribute(a,r),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(t.matrixWorld),this.union(Jo)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),Qo.subVectors(this.max,Fr),Aa.subVectors(t.a,Fr),Ra.subVectors(t.b,Fr),Ca.subVectors(t.c,Fr),_s.subVectors(Ra,Aa),bs.subVectors(Ca,Ra),Zs.subVectors(Aa,Ca);let e=[0,-_s.z,_s.y,0,-bs.z,bs.y,0,-Zs.z,Zs.y,_s.z,0,-_s.x,bs.z,0,-bs.x,Zs.z,0,-Zs.x,-_s.y,_s.x,0,-bs.y,bs.x,0,-Zs.y,Zs.x,0];return!Vc(e,Aa,Ra,Ca,Qo)||(e=[1,0,0,0,1,0,0,0,1],!Vc(e,Aa,Ra,Ca,Qo))?!1:(tl.crossVectors(_s,bs),e=[tl.x,tl.y,tl.z],Vc(e,Aa,Ra,Ca,Qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ji=[new z,new z,new z,new z,new z,new z,new z,new z],vi=new z,Jo=new Bo,Aa=new z,Ra=new z,Ca=new z,_s=new z,bs=new z,Zs=new z,Fr=new z,Qo=new z,tl=new z,Js=new z;function Vc(n,t,e,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Js.fromArray(n,a);const o=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=t.dot(Js),c=e.dot(Js),h=i.dot(Js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const uv=new Bo,Or=new z,Wc=new z;class _a{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):uv.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);const e=Or.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Or,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Wc)),this.expandByPoint(Or.copy(t.center).sub(Wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Qi=new z,qc=new z,el=new z,Ss=new z,$c=new z,nl=new z,Xc=new z;class fv{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){qc.copy(t).add(e).multiplyScalar(.5),el.copy(e).sub(t).normalize(),Ss.copy(this.origin).sub(qc);const a=t.distanceTo(e)*.5,r=-this.direction.dot(el),o=Ss.dot(this.direction),l=-Ss.dot(el),c=Ss.lengthSq(),h=Math.abs(1-r*r);let u,f,d,g;if(h>0)if(u=r*l-o,f=r*o-l,g=a*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+r*f+2*o)+f*(r*u+f+2*l)+c}else f=a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;else f=-a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-a,-l),a),d=f*(f+2*l)+c):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+c);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qc).addScaledVector(el,f),d}intersectSphere(t,e){Qi.subVectors(t.center,this.origin);const i=Qi.dot(this.direction),s=Qi.dot(Qi)-i*i,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,i,s,a){$c.subVectors(e,t),nl.subVectors(i,t),Xc.crossVectors($c,nl);let r=this.direction.dot(Xc),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ss.subVectors(this.origin,t);const l=o*this.direction.dot(nl.crossVectors(Ss,nl));if(l<0)return null;const c=o*this.direction.dot($c.cross(Ss));if(c<0||l+c>r)return null;const h=-o*Ss.dot(Xc);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae{constructor(t,e,i,s,a,r,o,l,c,h,u,f,d,g,v,m){Ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,r,o,l,c,h,u,f,d,g,v,m)}set(t,e,i,s,a,r,o,l,c,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ae().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Pa.setFromMatrixColumn(t,0).length(),a=1/Pa.setFromMatrixColumn(t,1).length(),r=1/Pa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const f=r*h,d=r*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=r*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-r*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=r*h,e[9]=v-f*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const f=r*h,d=r*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=r*l,d=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=r*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dv,t,pv)}lookAt(t,e,i){const s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Es.crossVectors(i,Kn),Es.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Es.crossVectors(i,Kn)),Es.normalize(),il.crossVectors(Kn,Es),s[0]=Es.x,s[4]=il.x,s[8]=Kn.x,s[1]=Es.y,s[5]=il.y,s[9]=Kn.y,s[2]=Es.z,s[6]=il.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],w=i[3],x=i[7],y=i[11],_=i[15],S=s[0],E=s[4],A=s[8],b=s[12],M=s[1],T=s[5],C=s[9],I=s[13],N=s[2],H=s[6],F=s[10],U=s[14],O=s[3],Y=s[7],J=s[11],tt=s[15];return a[0]=r*S+o*M+l*N+c*O,a[4]=r*E+o*T+l*H+c*Y,a[8]=r*A+o*C+l*F+c*J,a[12]=r*b+o*I+l*U+c*tt,a[1]=h*S+u*M+f*N+d*O,a[5]=h*E+u*T+f*H+d*Y,a[9]=h*A+u*C+f*F+d*J,a[13]=h*b+u*I+f*U+d*tt,a[2]=g*S+v*M+m*N+p*O,a[6]=g*E+v*T+m*H+p*Y,a[10]=g*A+v*C+m*F+p*J,a[14]=g*b+v*I+m*U+p*tt,a[3]=w*S+x*M+y*N+_*O,a[7]=w*E+x*T+y*H+_*Y,a[11]=w*A+x*C+y*F+_*J,a[15]=w*b+x*I+y*U+_*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+a*l*u-s*c*u-a*o*f+i*c*f+s*o*d-i*l*d)+v*(+e*l*d-e*c*f+a*r*f-s*r*d+s*c*h-a*l*h)+m*(+e*c*u-e*o*d-a*r*u+i*r*d+a*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*r*u-i*r*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],w=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,x=g*f*c-h*m*c-g*l*d+r*m*d+h*l*p-r*f*p,y=h*v*c-g*u*c+g*o*d-r*v*d-h*o*p+r*u*p,_=g*u*l-h*v*l-g*o*f+r*v*f+h*o*m-r*u*m,S=e*w+i*x+s*y+a*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return t[0]=w*E,t[1]=(v*f*a-u*m*a-v*s*d+i*m*d+u*s*p-i*f*p)*E,t[2]=(o*m*a-v*l*a+v*s*c-i*m*c-o*s*p+i*l*p)*E,t[3]=(u*l*a-o*f*a-u*s*c+i*f*c+o*s*d-i*l*d)*E,t[4]=x*E,t[5]=(h*m*a-g*f*a+g*s*d-e*m*d-h*s*p+e*f*p)*E,t[6]=(g*l*a-r*m*a-g*s*c+e*m*c+r*s*p-e*l*p)*E,t[7]=(r*f*a-h*l*a+h*s*c-e*f*c-r*s*d+e*l*d)*E,t[8]=y*E,t[9]=(g*u*a-h*v*a-g*i*d+e*v*d+h*i*p-e*u*p)*E,t[10]=(r*v*a-g*o*a+g*i*c-e*v*c-r*i*p+e*o*p)*E,t[11]=(h*o*a-r*u*a-h*i*c+e*u*c+r*i*d-e*o*d)*E,t[12]=_*E,t[13]=(h*v*s-g*u*s+g*i*f-e*v*f-h*i*m+e*u*m)*E,t[14]=(g*o*s-r*v*s-g*i*l+e*v*l+r*i*m-e*o*m)*E,t[15]=(r*u*s-h*o*s+h*i*l-e*u*l-r*i*f+e*o*f)*E,this}scale(t){const e=this.elements,i=t.x,s=t.y,a=t.z;return e[0]*=i,e[4]*=s,e[8]*=a,e[1]*=i,e[5]*=s,e[9]*=a,e[2]*=i,e[6]*=s,e[10]*=a,e[3]*=i,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,u=o+o,f=a*c,d=a*h,g=a*u,v=r*h,m=r*u,p=o*u,w=l*c,x=l*h,y=l*u,_=i.x,S=i.y,E=i.z;return s[0]=(1-(v+p))*_,s[1]=(d+y)*_,s[2]=(g-x)*_,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+p))*S,s[6]=(m+w)*S,s[7]=0,s[8]=(g+x)*E,s[9]=(m-w)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let a=Pa.set(s[0],s[1],s[2]).length();const r=Pa.set(s[4],s[5],s[6]).length(),o=Pa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],xi.copy(this);const c=1/a,h=1/r,u=1/o;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,e.setFromRotationMatrix(xi),i.x=a,i.y=r,i.z=o,this}makePerspective(t,e,i,s,a,r,o=zi,l=!1){const c=this.elements,h=2*a/(e-t),u=2*a/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let g,v;if(l)g=a/(r-a),v=r*a/(r-a);else if(o===zi)g=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Yl)g=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,a,r,o=zi,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,v;if(l)g=1/(r-a),v=r/(r-a);else if(o===zi)g=-2/(r-a),v=-(r+a)/(r-a);else if(o===Yl)g=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Pa=new z,xi=new Ae,dv=new z(0,0,0),pv=new z(1,1,1),Es=new z,il=new z,Kn=new z,Ff=new Ae,Of=new Ar;class xs{constructor(t=0,e=0,i=0,s=xs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ff,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Of.setFromEuler(this),this.setFromQuaternion(Of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xs.DEFAULT_ORDER="XYZ";class gm{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let mv=0;const zf=new z,ka=new Ar,ts=new Ae,sl=new z,zr=new z,gv=new z,vv=new Ar,Bf=new z(1,0,0),Hf=new z(0,1,0),Gf=new z(0,0,1),Vf={type:"added"},xv={type:"removed"},La={type:"childadded",child:null},Yc={type:"childremoved",child:null};class ii extends Tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mv++}),this.uuid=zo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ii.DEFAULT_UP.clone();const t=new z,e=new xs,i=new Ar,s=new z(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new te}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=ii.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ii.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ka.setFromAxisAngle(t,e),this.quaternion.multiply(ka),this}rotateOnWorldAxis(t,e){return ka.setFromAxisAngle(t,e),this.quaternion.premultiply(ka),this}rotateX(t){return this.rotateOnAxis(Bf,t)}rotateY(t){return this.rotateOnAxis(Hf,t)}rotateZ(t){return this.rotateOnAxis(Gf,t)}translateOnAxis(t,e){return zf.copy(t).applyQuaternion(this.quaternion),this.position.add(zf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bf,t)}translateY(t){return this.translateOnAxis(Hf,t)}translateZ(t){return this.translateOnAxis(Gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sl.copy(t):sl.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(zr,sl,this.up):ts.lookAt(sl,zr,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),ka.setFromRotationMatrix(ts),this.quaternion.premultiply(ka.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vf),La.child=t,this.dispatchEvent(La),La.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xv),Yc.child=t,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vf),La.child=t,this.dispatchEvent(La),La.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,gv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,vv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ii.DEFAULT_UP=new z(0,1,0);ii.DEFAULT_MATRIX_AUTO_UPDATE=!0;ii.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yi=new z,es=new z,jc=new z,ns=new z,Ia=new z,Da=new z,Wf=new z,Kc=new z,Zc=new z,Jc=new z,Qc=new Xt,th=new Xt,eh=new Xt;class Mi{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),yi.subVectors(t,e),s.cross(yi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,i,s,a){yi.subVectors(s,e),es.subVectors(i,e),jc.subVectors(t,e);const r=yi.dot(yi),o=yi.dot(es),l=yi.dot(jc),c=es.dot(es),h=es.dot(jc),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(r*h-o*l)*f;return a.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,e,i,s,a,r,o,l){return this.getBarycoord(t,e,i,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ns.x),l.addScaledVector(r,ns.y),l.addScaledVector(o,ns.z),l)}static getInterpolatedAttribute(t,e,i,s,a,r){return Qc.setScalar(0),th.setScalar(0),eh.setScalar(0),Qc.fromBufferAttribute(t,e),th.fromBufferAttribute(t,i),eh.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Qc,a.x),r.addScaledVector(th,a.y),r.addScaledVector(eh,a.z),r}static isFrontFacing(t,e,i,s){return yi.subVectors(i,e),es.subVectors(t,e),yi.cross(es).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),yi.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Mi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Mi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,a){return Mi.getInterpolation(t,this.a,this.b,this.c,e,i,s,a)}containsPoint(t){return Mi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,a=this.c;let r,o;Ia.subVectors(s,i),Da.subVectors(a,i),Kc.subVectors(t,i);const l=Ia.dot(Kc),c=Da.dot(Kc);if(l<=0&&c<=0)return e.copy(i);Zc.subVectors(t,s);const h=Ia.dot(Zc),u=Da.dot(Zc);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(i).addScaledVector(Ia,r);Jc.subVectors(t,a);const d=Ia.dot(Jc),g=Da.dot(Jc);if(g>=0&&d<=g)return e.copy(a);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Da,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Wf.subVectors(a,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Wf,o);const p=1/(m+v+f);return r=v*p,o=f*p,e.copy(i).addScaledVector(Ia,r).addScaledVector(Da,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const vm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},al={h:0,s:0,l:0};function nh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ge{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=iv(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=nh(r,a,t+1/3),this.g=nh(r,a,t),this.b=nh(r,a,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Hn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Hn){const i=vm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hn){return fe.workingToColorSpace(vn.copy(this),t),Math.round(re(vn.r*255,0,255))*65536+Math.round(re(vn.g*255,0,255))*256+Math.round(re(vn.b*255,0,255))}getHexString(t=Hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(vn.copy(this),e);const i=vn.r,s=vn.g,a=vn.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case i:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-i)/u+2;break;case a:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Hn){fe.workingToColorSpace(vn.copy(this),t);const e=vn.r,i=vn.g,s=vn.b;return t!==Hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ts),this.setHSL(Ts.h+t,Ts.s+e,Ts.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ts),t.getHSL(al);const i=Oc(Ts.h,al.h,e),s=Oc(Ts.s,al.s,e),a=Oc(Ts.l,al.l,e);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*s,this.g=a[1]*e+a[4]*i+a[7]*s,this.b=a[2]*e+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new ge;ge.NAMES=vm;let yv=0;class mc extends Tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=zo(),this.name="",this.type="Material",this.blending=rr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=Eo,this.blendEquation=oa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$l&&(i.blendSrc=this.blendSrc),this.blendDst!==Eo&&(i.blendDst=this.blendDst),this.blendEquation!==oa&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==va&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ea&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ea&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ea&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ka extends mc{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=am,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ze=new z,rl=new Gt;let wv=0;class ie{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Lf,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)rl.fromBufferAttribute(this,e),rl.applyMatrix3(t),this.setXY(e,rl.x,rl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Nr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),i=Fn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),i=Fn(i,this.array),s=Fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),i=Fn(i,this.array),s=Fn(s,this.array),a=Fn(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lf&&(t.usage=this.usage),t}}class xm extends ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ym extends ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class oe extends ie{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Mv=0;const li=new Ae,ih=new ii,Ua=new z,Zn=new Bo,Br=new Bo,ln=new z;class ve extends Tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=zo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pm(t)?ym:xm)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new te().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,i){return li.makeTranslation(t,e,i),this.applyMatrix4(li),this}scale(t,e,i){return li.makeScale(t,e,i),this.applyMatrix4(li),this}lookAt(t){return ih.lookAt(t),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ua).negate(),this.translate(Ua.x,Ua.y,Ua.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new oe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const a=e[i];Zn.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _a);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Zn.min,Br.min),Zn.expandByPoint(ln),ln.addVectors(Zn.max,Br.max),Zn.expandByPoint(ln)):(Zn.expandByPoint(Br.min),Zn.expandByPoint(Br.max))}Zn.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)ln.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(ln));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ln.fromBufferAttribute(o,c),l&&(Ua.fromBufferAttribute(t,c),ln.add(Ua)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new z,l[A]=new z;const c=new z,h=new z,u=new z,f=new Gt,d=new Gt,g=new Gt,v=new z,m=new z;function p(A,b,M){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),f.fromBufferAttribute(a,A),d.fromBufferAttribute(a,b),g.fromBufferAttribute(a,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(T),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),o[A].add(v),o[b].add(v),o[M].add(v),l[A].add(m),l[b].add(m),l[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,b=w.length;A<b;++A){const M=w[A],T=M.start,C=M.count;for(let I=T,N=T+C;I<N;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const x=new z,y=new z,_=new z,S=new z;function E(A){_.fromBufferAttribute(s,A),S.copy(_);const b=o[A];x.copy(b),x.sub(_.multiplyScalar(_.dot(b))).normalize(),y.crossVectors(S,b);const T=y.dot(l[A])<0?-1:1;r.setXYZW(A,x.x,x.y,x.z,T)}for(let A=0,b=w.length;A<b;++A){const M=w[A],T=M.start,C=M.count;for(let I=T,N=T+C;I<N;I+=3)E(t.getX(I+0)),E(t.getX(I+1)),E(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new z,a=new z,r=new z,o=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ie(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],u=a[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qf=new Ae,Qs=new fv,ol=new _a,$f=new z,ll=new z,cl=new z,hl=new z,sh=new z,ul=new z,Xf=new z,fl=new z;class Jt extends ii{constructor(t=new ve,e=new Ka){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){ul.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],u=a[l];h!==0&&(sh.fromBufferAttribute(u,t),r?ul.addScaledVector(sh,h):ul.addScaledVector(sh.sub(e),h))}e.add(ul)}return e}raycast(t,e){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(a),Qs.copy(t.ray).recast(t.near),!(ol.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(ol,$f)===null||Qs.origin.distanceToSquared($f)>(t.far-t.near)**2))&&(qf.copy(a).invert(),Qs.copy(t.ray).applyMatrix4(qf),!(i.boundingBox!==null&&Qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Qs)))}_computeIntersections(t,e,i){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],w=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,_=x;y<_;y+=3){const S=o.getX(y),E=o.getX(y+1),A=o.getX(y+2);s=dl(this,p,t,i,c,h,u,S,E,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const w=o.getX(m),x=o.getX(m+1),y=o.getX(m+2);s=dl(this,r,t,i,c,h,u,w,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],w=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,_=x;y<_;y+=3){const S=y,E=y+1,A=y+2;s=dl(this,p,t,i,c,h,u,S,E,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const w=m,x=m+1,y=m+2;s=dl(this,r,t,i,c,h,u,w,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function _v(n,t,e,i,s,a,r,o){let l;if(t.side===Vn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===$i,o),l===null)return null;fl.copy(o),fl.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(fl);return c<e.near||c>e.far?null:{distance:c,point:fl.clone(),object:n}}function dl(n,t,e,i,s,a,r,o,l,c){n.getVertexPosition(o,ll),n.getVertexPosition(l,cl),n.getVertexPosition(c,hl);const h=_v(n,t,e,i,ll,cl,hl,Xf);if(h){const u=new z;Mi.getBarycoord(Xf,ll,cl,hl,u),s&&(h.uv=Mi.getInterpolatedAttribute(s,o,l,c,u,new Gt)),a&&(h.uv1=Mi.getInterpolatedAttribute(a,o,l,c,u,new Gt)),r&&(h.normal=Mi.getInterpolatedAttribute(r,o,l,c,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new z,materialIndex:0};Mi.getNormal(ll,cl,hl,f.normal),h.face=f,h.barycoord=u}return h}class Rr extends ve{constructor(t=1,e=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,r,a,0),g("z","y","x",1,-1,i,e,-t,r,a,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,a,4),g("x","y","z",-1,-1,t,e,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function g(v,m,p,w,x,y,_,S,E,A,b){const M=y/E,T=_/A,C=y/2,I=_/2,N=S/2,H=E+1,F=A+1;let U=0,O=0;const Y=new z;for(let J=0;J<F;J++){const tt=J*T-I;for(let it=0;it<H;it++){const nt=it*M-C;Y[v]=nt*w,Y[m]=tt*x,Y[p]=N,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[p]=S>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(it/E),u.push(1-J/A),U+=1}}for(let J=0;J<A;J++)for(let tt=0;tt<E;tt++){const it=f+tt+H*J,nt=f+tt+H*(J+1),ut=f+(tt+1)+H*(J+1),mt=f+(tt+1)+H*J;l.push(it,nt,mt),l.push(nt,ut,mt),O+=6}o.addGroup(d,O,b),d+=O,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function gr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Cn(n){const t={};for(let e=0;e<n.length;e++){const i=gr(n[e]);for(const s in i)t[s]=i[s]}return t}function bv(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function wm(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const Sv={clone:gr,merge:Cn};var Ev=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ys extends mc{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ev,this.fragmentShader=Tv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=bv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Tu extends ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const As=new z,Yf=new Gt,jf=new Gt;class ti extends Tu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=k0*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return k0*2*Math.atan(Math.tan(Fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(As.x,As.y).multiplyScalar(-t/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(As.x,As.y).multiplyScalar(-t/As.z)}getViewSize(t,e){return this.getViewBounds(t,Yf,jf),e.subVectors(jf,Yf)}setViewOffset(t,e,i,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Fc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Na=-90,Fa=1;class Av extends ii{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ti(Na,Fa,t,e);s.layers=this.layers,this.add(s);const a=new ti(Na,Fa,t,e);a.layers=this.layers,this.add(a);const r=new ti(Na,Fa,t,e);r.layers=this.layers,this.add(r);const o=new ti(Na,Fa,t,e);o.layers=this.layers,this.add(o);const l=new ti(Na,Fa,t,e);l.layers=this.layers,this.add(l);const c=new ti(Na,Fa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,a),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Mm extends An{constructor(t=[],e=fr,i,s,a,r,o,l,c,h){super(t,e,i,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rv extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Mm(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rr(5,5,5),a=new ys({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vn,blending:Bs});a.uniforms.tEquirect.value=e;const r=new Jt(s,a),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=Pe),new Av(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(a)}}class hn extends ii{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cv={type:"move"};class ah{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class I0 extends ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xs,this.environmentIntensity=1,this.environmentRotation=new xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ps extends An{constructor(t=null,e=1,i=1,s,a,r,o,l,c=Tn,h=Tn,u,f){super(null,r,o,l,c,h,s,a,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kn extends ie{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const rh=new z,Pv=new z,kv=new te;class sa{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=rh.subVectors(i,e).cross(Pv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(rh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||kv.getNormalMatrix(t),s=this.coplanarPoint(rh).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ta=new _a,Lv=new Gt(.5,.5),pl=new z;class _m{constructor(t=new sa,e=new sa,i=new sa,s=new sa,a=new sa,r=new sa){this.planes=[t,e,i,s,a,r]}set(t,e,i,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zi,i=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],f=a[6],d=a[7],g=a[8],v=a[9],m=a[10],p=a[11],w=a[12],x=a[13],y=a[14],_=a[15];if(s[0].setComponents(c-r,d-h,p-g,_-w).normalize(),s[1].setComponents(c+r,d+h,p+g,_+w).normalize(),s[2].setComponents(c+o,d+u,p+v,_+x).normalize(),s[3].setComponents(c-o,d-u,p-v,_-x).normalize(),i)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,p-m,_-y).normalize();else if(s[4].setComponents(c-l,d-f,p-m,_-y).normalize(),e===zi)s[5].setComponents(c+l,d+f,p+m,_+y).normalize();else if(e===Yl)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ta.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ta.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ta)}intersectsSprite(t){ta.center.set(0,0,0);const e=Lv.distanceTo(t.center);return ta.radius=.7071067811865476+e,ta.applyMatrix4(t.matrixWorld),this.intersectsSphere(ta)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(pl.x=s.normal.x>0?t.max.x:t.min.x,pl.y=s.normal.y>0?t.max.y:t.min.y,pl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pl)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gc extends An{constructor(t,e,i=vs,s,a,r,o=Tn,l=Tn,c,h=Ro,u=1){if(h!==Ro&&h!==Co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Eu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class bm extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Au extends ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new z,h=new Gt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Au(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ru extends ve{constructor(t=1,e=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=i/2;let p=0;w(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function w(){const y=new z,_=new z;let S=0;const E=(e-t)/i;for(let A=0;A<=a;A++){const b=[],M=A/a,T=M*(e-t)+t;for(let C=0;C<=s;C++){const I=C/s,N=I*l+o,H=Math.sin(N),F=Math.cos(N);_.x=T*H,_.y=-M*i+m,_.z=T*F,u.push(_.x,_.y,_.z),y.set(H,E,F).normalize(),f.push(y.x,y.y,y.z),d.push(I,1-M),b.push(g++)}v.push(b)}for(let A=0;A<s;A++)for(let b=0;b<a;b++){const M=v[b][A],T=v[b+1][A],C=v[b+1][A+1],I=v[b][A+1];(t>0||b!==0)&&(h.push(M,T,I),S+=3),(e>0||b!==a-1)&&(h.push(T,C,I),S+=3)}c.addGroup(p,S,0),p+=S}function x(y){const _=g,S=new Gt,E=new z;let A=0;const b=y===!0?t:e,M=y===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;const T=g;for(let C=0;C<=s;C++){const N=C/s*l+o,H=Math.cos(N),F=Math.sin(N);E.x=b*F,E.y=m*M,E.z=b*H,u.push(E.x,E.y,E.z),f.push(0,M,0),S.x=H*.5+.5,S.y=F*.5*M+.5,d.push(S.x,S.y),g++}for(let C=0;C<s;C++){const I=_+C,N=T+C;y===!0?h.push(N,N+1,I):h.push(N+1,N,I),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ru(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cu extends Ru{constructor(t=1,e=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Cu(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pu extends ve{constructor(t=[new Gt(0,-.5),new Gt(.5,0),new Gt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);const a=[],r=[],o=[],l=[],c=[],h=1/e,u=new z,f=new Gt,d=new z,g=new z,v=new z;let m=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let w=0;w<=e;w++){const x=i+w*h*s,y=Math.sin(x),_=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*_,r.push(u.x,u.y,u.z),f.x=w/e,f.y=S/(t.length-1),o.push(f.x,f.y);const E=l[3*S+0]*y,A=l[3*S+1],b=l[3*S+0]*_;c.push(E,A,b)}}for(let w=0;w<e;w++)for(let x=0;x<t.length-1;x++){const y=x+w*t.length,_=y,S=y+t.length,E=y+t.length+1,A=y+1;a.push(_,S,A),a.push(E,A,S)}this.setIndex(a),this.setAttribute("position",new oe(r,3)),this.setAttribute("uv",new oe(o,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pu(t.points,t.segments,t.phiStart,t.phiLength)}}class Cr extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const w=p*f-r;for(let x=0;x<c;x++){const y=x*u-a;g.push(y,-w,0),v.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){const x=w+c*p,y=w+c*(p+1),_=w+1+c*(p+1),S=w+1+c*p;d.push(x,y,S),d.push(y,_,S)}this.setIndex(d),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cr(t.width,t.height,t.widthSegments,t.heightSegments)}}class ku extends ve{constructor(t=1,e=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new z,f=new z,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const w=[],x=p/i;let y=0;p===0&&r===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let _=0;_<=e;_++){const S=_/e;u.x=-t*Math.cos(s+S*a)*Math.sin(r+x*o),u.y=t*Math.cos(r+x*o),u.z=t*Math.sin(s+S*a)*Math.sin(r+x*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(S+y,1-x),w.push(c++)}h.push(w)}for(let p=0;p<i;p++)for(let w=0;w<e;w++){const x=h[p][w+1],y=h[p][w],_=h[p+1][w],S=h[p+1][w+1];(p!==0||r>0)&&d.push(x,y,S),(p!==i-1||l<Math.PI)&&d.push(y,_,S)}this.setIndex(d),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ku(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class je extends ys{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Iv extends mc{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$g,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Dv extends mc{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Lu extends Tu{constructor(t=-1,e=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ws extends ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Uv extends ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Kf(n,t,e,i){const s=Nv(i);switch(e){case um:return n*t;case da:return n*t/s.components*s.byteLength;case Mu:return n*t/s.components*s.byteLength;case dm:return n*t*2/s.components*s.byteLength;case _u:return n*t*2/s.components*s.byteLength;case fm:return n*t*3/s.components*s.byteLength;case mi:return n*t*4/s.components*s.byteLength;case bu:return n*t*4/s.components*s.byteLength;case kl:case Ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Il:case Dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case s0:case r0:return Math.max(n,16)*Math.max(t,8)/4;case i0:case a0:return Math.max(n,8)*Math.max(t,8)/2;case o0:case l0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case c0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case h0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case u0:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case f0:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case d0:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case p0:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case m0:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case g0:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case v0:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case x0:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case y0:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case w0:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case M0:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case _0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case b0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case S0:case E0:case T0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case A0:case R0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case C0:case P0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nv(n){switch(n){case Ai:case om:return{byteLength:1,components:1};case To:case lm:case Ma:return{byteLength:2,components:1};case yu:case wu:return{byteLength:2,components:4};case vs:case xu:case Oi:return{byteLength:4,components:1};case cm:case hm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sm(){let n=null,t=!1,e=null,i=null;function s(a,r){e(a,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function Fv(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var Ov=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zv=`#ifdef USE_ALPHAHASH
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
#endif`,Bv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wv=`#ifdef USE_AOMAP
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
#endif`,qv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$v=`#ifdef USE_BATCHING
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
#endif`,Xv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zv=`#ifdef USE_IRIDESCENCE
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
#endif`,Jv=`#ifdef USE_BUMPMAP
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
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,s2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,r2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,o2=`#define PI 3.141592653589793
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
} // validated`,l2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,c2=`vec3 transformedNormal = objectNormal;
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
#endif`,h2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p2="gl_FragColor = linearToOutputTexel( gl_FragColor );",m2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g2=`#ifdef USE_ENVMAP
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
#endif`,v2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,x2=`#ifdef USE_ENVMAP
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
#endif`,y2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w2=`#ifdef USE_ENVMAP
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
#endif`,M2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E2=`#ifdef USE_GRADIENTMAP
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
}`,T2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C2=`uniform bool receiveShadow;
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
#endif`,P2=`#ifdef USE_ENVMAP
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
#endif`,k2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U2=`PhysicalMaterial material;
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
#endif`,N2=`struct PhysicalMaterial {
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
}`,F2=`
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
#endif`,O2=`#if defined( RE_IndirectDiffuse )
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
#endif`,z2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X2=`#if defined( USE_POINTS_UV )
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
#endif`,Y2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q2=`#ifdef USE_MORPHTARGETS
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
#endif`,tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rx=`#ifdef USE_NORMALMAP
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
#endif`,ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_x=`float getShadowMask() {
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
}`,bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,Ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ox=`uniform sampler2D t2D;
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`#include <common>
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
}`,Wx=`#if DEPTH_PACKING == 3200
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
}`,qx=`#define DISTANCE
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
}`,$x=`#define DISTANCE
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`uniform float scale;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,Jx=`uniform vec3 diffuse;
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
}`,Qx=`#define LAMBERT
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
}`,ty=`#define LAMBERT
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
}`,ey=`#define MATCAP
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
}`,ny=`#define MATCAP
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
}`,iy=`#define NORMAL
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
}`,sy=`#define NORMAL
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
}`,ay=`#define PHONG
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
}`,ry=`#define PHONG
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
}`,oy=`#define STANDARD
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
}`,ly=`#define STANDARD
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
}`,cy=`#define TOON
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
}`,hy=`#define TOON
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
}`,uy=`uniform float size;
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
}`,fy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,py=`uniform vec3 color;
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
}`,my=`uniform float rotation;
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
}`,gy=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Ov,alphahash_pars_fragment:zv,alphamap_fragment:Bv,alphamap_pars_fragment:Hv,alphatest_fragment:Gv,alphatest_pars_fragment:Vv,aomap_fragment:Wv,aomap_pars_fragment:qv,batching_pars_vertex:$v,batching_vertex:Xv,begin_vertex:Yv,beginnormal_vertex:jv,bsdfs:Kv,iridescence_fragment:Zv,bumpmap_pars_fragment:Jv,clipping_planes_fragment:Qv,clipping_planes_pars_fragment:t2,clipping_planes_pars_vertex:e2,clipping_planes_vertex:n2,color_fragment:i2,color_pars_fragment:s2,color_pars_vertex:a2,color_vertex:r2,common:o2,cube_uv_reflection_fragment:l2,defaultnormal_vertex:c2,displacementmap_pars_vertex:h2,displacementmap_vertex:u2,emissivemap_fragment:f2,emissivemap_pars_fragment:d2,colorspace_fragment:p2,colorspace_pars_fragment:m2,envmap_fragment:g2,envmap_common_pars_fragment:v2,envmap_pars_fragment:x2,envmap_pars_vertex:y2,envmap_physical_pars_fragment:P2,envmap_vertex:w2,fog_vertex:M2,fog_pars_vertex:_2,fog_fragment:b2,fog_pars_fragment:S2,gradientmap_pars_fragment:E2,lightmap_pars_fragment:T2,lights_lambert_fragment:A2,lights_lambert_pars_fragment:R2,lights_pars_begin:C2,lights_toon_fragment:k2,lights_toon_pars_fragment:L2,lights_phong_fragment:I2,lights_phong_pars_fragment:D2,lights_physical_fragment:U2,lights_physical_pars_fragment:N2,lights_fragment_begin:F2,lights_fragment_maps:O2,lights_fragment_end:z2,logdepthbuf_fragment:B2,logdepthbuf_pars_fragment:H2,logdepthbuf_pars_vertex:G2,logdepthbuf_vertex:V2,map_fragment:W2,map_pars_fragment:q2,map_particle_fragment:$2,map_particle_pars_fragment:X2,metalnessmap_fragment:Y2,metalnessmap_pars_fragment:j2,morphinstance_vertex:K2,morphcolor_vertex:Z2,morphnormal_vertex:J2,morphtarget_pars_vertex:Q2,morphtarget_vertex:tx,normal_fragment_begin:ex,normal_fragment_maps:nx,normal_pars_fragment:ix,normal_pars_vertex:sx,normal_vertex:ax,normalmap_pars_fragment:rx,clearcoat_normal_fragment_begin:ox,clearcoat_normal_fragment_maps:lx,clearcoat_pars_fragment:cx,iridescence_pars_fragment:hx,opaque_fragment:ux,packing:fx,premultiplied_alpha_fragment:dx,project_vertex:px,dithering_fragment:mx,dithering_pars_fragment:gx,roughnessmap_fragment:vx,roughnessmap_pars_fragment:xx,shadowmap_pars_fragment:yx,shadowmap_pars_vertex:wx,shadowmap_vertex:Mx,shadowmask_pars_fragment:_x,skinbase_vertex:bx,skinning_pars_vertex:Sx,skinning_vertex:Ex,skinnormal_vertex:Tx,specularmap_fragment:Ax,specularmap_pars_fragment:Rx,tonemapping_fragment:Cx,tonemapping_pars_fragment:Px,transmission_fragment:kx,transmission_pars_fragment:Lx,uv_pars_fragment:Ix,uv_pars_vertex:Dx,uv_vertex:Ux,worldpos_vertex:Nx,background_vert:Fx,background_frag:Ox,backgroundCube_vert:zx,backgroundCube_frag:Bx,cube_vert:Hx,cube_frag:Gx,depth_vert:Vx,depth_frag:Wx,distanceRGBA_vert:qx,distanceRGBA_frag:$x,equirect_vert:Xx,equirect_frag:Yx,linedashed_vert:jx,linedashed_frag:Kx,meshbasic_vert:Zx,meshbasic_frag:Jx,meshlambert_vert:Qx,meshlambert_frag:ty,meshmatcap_vert:ey,meshmatcap_frag:ny,meshnormal_vert:iy,meshnormal_frag:sy,meshphong_vert:ay,meshphong_frag:ry,meshphysical_vert:oy,meshphysical_frag:ly,meshtoon_vert:cy,meshtoon_frag:hy,points_vert:uy,points_frag:fy,shadow_vert:dy,shadow_frag:py,sprite_vert:my,sprite_frag:gy},xt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Di={basic:{uniforms:Cn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Cn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new ge(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Cn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Cn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Cn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new ge(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Cn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Cn([xt.points,xt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Cn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Cn([xt.common,xt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Cn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Cn([xt.sprite,xt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:Cn([xt.common,xt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:Cn([xt.lights,xt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Di.physical={uniforms:Cn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const ml={r:0,b:0,g:0},ea=new xs,vy=new Ae;function xy(n,t,e,i,s,a,r){const o=new ge(0);let l=a===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const _=g(x);_===null?p(o,l):_&&_.isColor&&(p(_,1),y=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,y){const _=g(y);_&&(_.isCubeTexture||_.mapping===pc)?(h===void 0&&(h=new Jt(new Rr(1,1,1),new ys({name:"BackgroundCubeMaterial",uniforms:gr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ea.copy(y.backgroundRotation),ea.x*=-1,ea.y*=-1,ea.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ea.y*=-1,ea.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vy.makeRotationFromEuler(ea)),h.material.toneMapped=fe.getTransfer(_.colorSpace)!==Me,(u!==_||f!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Jt(new Cr(2,2),new ys({name:"BackgroundMaterial",uniforms:gr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=fe.getTransfer(_.colorSpace)!==Me,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(ml,wm(n)),i.buffers.color.setClear(ml.r,ml.g,ml.b,y,r)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:v,addToRenderList:m,dispose:w}}function yy(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let a=s,r=!1;function o(M,T,C,I,N){let H=!1;const F=u(I,C,T);a!==F&&(a=F,c(a.object)),H=d(M,I,C,N),H&&g(M,I,C,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,y(M,T,C,I),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,T,C){const I=C.wireframe===!0;let N=i[M.id];N===void 0&&(N={},i[M.id]=N);let H=N[T.id];H===void 0&&(H={},N[T.id]=H);let F=H[I];return F===void 0&&(F=f(l()),H[I]=F),F}function f(M){const T=[],C=[],I=[];for(let N=0;N<e;N++)T[N]=0,C[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:C,attributeDivisors:I,object:M,attributes:{},index:null}}function d(M,T,C,I){const N=a.attributes,H=T.attributes;let F=0;const U=C.getAttributes();for(const O in U)if(U[O].location>=0){const J=N[O];let tt=H[O];if(tt===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor)),J===void 0||J.attribute!==tt||tt&&J.data!==tt.data)return!0;F++}return a.attributesNum!==F||a.index!==I}function g(M,T,C,I){const N={},H=T.attributes;let F=0;const U=C.getAttributes();for(const O in U)if(U[O].location>=0){let J=H[O];J===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(J=M.instanceColor));const tt={};tt.attribute=J,J&&J.data&&(tt.data=J.data),N[O]=tt,F++}a.attributes=N,a.attributesNum=F,a.index=I}function v(){const M=a.newAttributes;for(let T=0,C=M.length;T<C;T++)M[T]=0}function m(M){p(M,0)}function p(M,T){const C=a.newAttributes,I=a.enabledAttributes,N=a.attributeDivisors;C[M]=1,I[M]===0&&(n.enableVertexAttribArray(M),I[M]=1),N[M]!==T&&(n.vertexAttribDivisor(M,T),N[M]=T)}function w(){const M=a.newAttributes,T=a.enabledAttributes;for(let C=0,I=T.length;C<I;C++)T[C]!==M[C]&&(n.disableVertexAttribArray(C),T[C]=0)}function x(M,T,C,I,N,H,F){F===!0?n.vertexAttribIPointer(M,T,C,N,H):n.vertexAttribPointer(M,T,C,I,N,H)}function y(M,T,C,I){v();const N=I.attributes,H=C.getAttributes(),F=T.defaultAttributeValues;for(const U in H){const O=H[U];if(O.location>=0){let Y=N[U];if(Y===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),Y!==void 0){const J=Y.normalized,tt=Y.itemSize,it=t.get(Y);if(it===void 0)continue;const nt=it.buffer,ut=it.type,mt=it.bytesPerElement,X=ut===n.INT||ut===n.UNSIGNED_INT||Y.gpuType===xu;if(Y.isInterleavedBufferAttribute){const Z=Y.data,ft=Z.stride,Lt=Y.offset;if(Z.isInstancedInterleavedBuffer){for(let Mt=0;Mt<O.locationSize;Mt++)p(O.location+Mt,Z.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Mt=0;Mt<O.locationSize;Mt++)m(O.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let Mt=0;Mt<O.locationSize;Mt++)x(O.location+Mt,tt/O.locationSize,ut,J,ft*mt,(Lt+tt/O.locationSize*Mt)*mt,X)}else{if(Y.isInstancedBufferAttribute){for(let Z=0;Z<O.locationSize;Z++)p(O.location+Z,Y.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Z=0;Z<O.locationSize;Z++)m(O.location+Z);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let Z=0;Z<O.locationSize;Z++)x(O.location+Z,tt/O.locationSize,ut,J,tt*mt,tt/O.locationSize*Z*mt,X)}}else if(F!==void 0){const J=F[U];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(O.location,J);break;case 3:n.vertexAttrib3fv(O.location,J);break;case 4:n.vertexAttrib4fv(O.location,J);break;default:n.vertexAttrib1fv(O.location,J)}}}}w()}function _(){A();for(const M in i){const T=i[M];for(const C in T){const I=T[C];for(const N in I)h(I[N].object),delete I[N];delete T[C]}delete i[M]}}function S(M){if(i[M.id]===void 0)return;const T=i[M.id];for(const C in T){const I=T[C];for(const N in I)h(I[N].object),delete I[N];delete T[C]}delete i[M.id]}function E(M){for(const T in i){const C=i[T];if(C[M.id]===void 0)continue;const I=C[M.id];for(const N in I)h(I[N].object),delete I[N];delete C[M.id]}}function A(){b(),r=!0,a!==s&&(a=s,c(a.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:b,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function wy(n,t,e){let i;function s(c){i=c}function a(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function r(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)r(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function My(n,t,e,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(E){return!(E!==mi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const A=E===Ma&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Ai&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Oi&&!A)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:_,maxSamples:S}}function _y(n){const t=this;let e=null,i=0,s=!1,a=!1;const r=new sa,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||a&&!m)a?h(null):c();else{const w=a?0:i,x=w*4;let y=p.clippingState||null;l.value=y,y=h(g,f,x,d);for(let _=0;_!==x;++_)y[_]=e[_];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=d;x!==v;++x,y+=4)r.copy(u[x]).applyMatrix4(w,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function by(n){let t=new WeakMap;function e(r,o){return o===t0?r.mapping=fr:o===e0&&(r.mapping=dr),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===t0||o===e0)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Rv(l.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}const Za=4,Zf=[.125,.215,.35,.446,.526,.582],la=20,oh=new Lu,Jf=new ge;let lh=null,ch=0,hh=0,uh=!1;const aa=(1+Math.sqrt(5))/2,Oa=1/aa,Qf=[new z(-aa,Oa,0),new z(aa,Oa,0),new z(-Oa,0,aa),new z(Oa,0,aa),new z(0,aa,-Oa),new z(0,aa,Oa),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Sy=new z;class td{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,a={}){const{size:r=256,position:o=Sy}=a;lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lh,ch,hh),this._renderer.xr.enabled=uh,t.scissorTest=!1,gl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fr||t.mapping===dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pe,minFilter:Pe,generateMipmaps:!1,type:Ma,format:mi,colorSpace:xa,depthBuffer:!1},s=ed(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ed(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ey(a)),this._blurMaterial=Ty(a,t,e)}return s}_compileMaterial(t){const e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,oh)}_sceneToCubeUV(t,e,i,s,a){const l=new ti(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Jf),u.toneMapping=Hs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new Ka({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1}),m=new Jt(new Rr,v);let p=!1;const w=t.background;w?w.isColor&&(v.color.copy(w),t.background=null,p=!0):(v.color.copy(Jf),p=!0);for(let x=0;x<6;x++){const y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[x],a.y,a.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[x],a.z)):(l.up.set(0,c[x],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[x]));const _=this._cubeSize;gl(s,y*_,x>2?_:0,_,_),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=w}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===fr||t.mapping===dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=id()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nd());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new Jt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;gl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,oh)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Qf[(s-a-1)%Qf.length];this._blur(t,a-1,a,r,o)}e.autoClear=i}_blur(t,e,i,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",a),this._halfBlur(r,t,i,i,s,"longitudinal",a)}_halfBlur(t,e,i,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Jt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*la-1),v=a/g,m=isFinite(a)?1+Math.floor(h*v):la;m>la&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${la}`);const p=[];let w=0;for(let E=0;E<la;++E){const A=E/v,b=Math.exp(-A*A/2);p.push(b),E===0?w+=b:E<m&&(w+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;const y=this._sizeLods[s],_=3*y*(s>x-Za?s-x+Za:0),S=4*(this._cubeSize-y);gl(e,_,S,3*y,2*y),l.setRenderTarget(e),l.render(u,oh)}}function Ey(n){const t=[],e=[],i=[];let s=n;const a=n-Za+1+Zf.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let l=1/o;r>n-Za?l=Zf[r-n+Za-1]:r===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,w=new Float32Array(v*g*d),x=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let S=0;S<d;S++){const E=S%3*2/3-1,A=S>2?0:-1,b=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];w.set(b,v*g*S),x.set(f,m*g*S);const M=[S,S,S,S,S,S];y.set(M,p*g*S)}const _=new ve;_.setAttribute("position",new ie(w,v)),_.setAttribute("uv",new ie(x,m)),_.setAttribute("faceIndex",new ie(y,p)),t.push(_),s>Za&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ed(n,t,e){const i=new Wn(n,t,e);return i.texture.mapping=pc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function gl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Ty(n,t,e){const i=new Float32Array(la),s=new z(0,1,0);return new ys({name:"SphericalGaussianBlur",defines:{n:la,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function nd(){return new ys({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function id(){return new ys({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function Iu(){return`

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
	`}function Ay(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===t0||l===e0,h=l===fr||l===dr;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new td(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new td(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Ry(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Po("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Cy(n,t,e,i){const s={},a=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete s[f.id];const d=a.get(f);d&&(t.remove(d),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const w=d.array;v=d.version;for(let x=0,y=w.length;x<y;x+=3){const _=w[x+0],S=w[x+1],E=w[x+2];f.push(_,S,S,E,E,_)}}else if(g!==void 0){const w=g.array;v=g.version;for(let x=0,y=w.length/3-1;x<y;x+=3){const _=x+0,S=x+1,E=x+2;f.push(_,S,S,E,E,_)}}else return;const m=new(pm(f)?ym:xm)(f,1);m.version=v;const p=a.get(u);p&&t.remove(p),a.set(u,m)}function h(u){const f=a.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Py(n,t,e){let i;function s(f){i=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,d){n.drawElements(i,d,a,f*r),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,a,f*r,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/r,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,a,f,0,v,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*v[w];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ky(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=o*(a/3);break;case n.LINES:e.lines+=o*(a/2);break;case n.LINE_STRIP:e.lines+=o*(a-1);break;case n.LINE_LOOP:e.lines+=o*a;break;case n.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ly(n,t,e){const i=new WeakMap,s=new Xt;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let b=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let y=o.attributes.position.count*x,_=1;y>t.maxTextureSize&&(_=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const S=new Float32Array(y*_*4*u),E=new mm(S,y,_,u);E.type=Oi,E.needsUpdate=!0;const A=x*4;for(let M=0;M<u;M++){const T=m[M],C=p[M],I=w[M],N=y*_*4*M;for(let H=0;H<T.count;H++){const F=H*A;d===!0&&(s.fromBufferAttribute(T,H),S[N+F+0]=s.x,S[N+F+1]=s.y,S[N+F+2]=s.z,S[N+F+3]=0),g===!0&&(s.fromBufferAttribute(C,H),S[N+F+4]=s.x,S[N+F+5]=s.y,S[N+F+6]=s.z,S[N+F+7]=0),v===!0&&(s.fromBufferAttribute(I,H),S[N+F+8]=s.x,S[N+F+9]=s.y,S[N+F+10]=s.z,S[N+F+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new Gt(y,_)},i.set(o,f),o.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function Iy(n,t,e,i){let s=new WeakMap;function a(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function r(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}const Em=new An,sd=new gc(1,1),Tm=new mm,Am=new L0,Rm=new Mm,ad=[],rd=[],od=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function Pr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let a=ad[s];if(a===void 0&&(a=new Float32Array(s),ad[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,n[r].toArray(a,o)}return a}function rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function on(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function vc(n,t){let e=rd[t];e===void 0&&(e=new Int32Array(t),rd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Dy(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Uy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2fv(this.addr,t),on(e,t)}}function Ny(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;n.uniform3fv(this.addr,t),on(e,t)}}function Fy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4fv(this.addr,t),on(e,t)}}function Oy(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;cd.set(i),n.uniformMatrix2fv(this.addr,!1,cd),on(e,i)}}function zy(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;ld.set(i),n.uniformMatrix3fv(this.addr,!1,ld),on(e,i)}}function By(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;od.set(i),n.uniformMatrix4fv(this.addr,!1,od),on(e,i)}}function Hy(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Gy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2iv(this.addr,t),on(e,t)}}function Vy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3iv(this.addr,t),on(e,t)}}function Wy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4iv(this.addr,t),on(e,t)}}function qy(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $y(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2uiv(this.addr,t),on(e,t)}}function Xy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3uiv(this.addr,t),on(e,t)}}function Yy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4uiv(this.addr,t),on(e,t)}}function jy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(sd.compareFunction=Su,a=sd):a=Em,e.setTexture2D(t||a,s)}function Ky(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Am,s)}function Zy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Rm,s)}function Jy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Tm,s)}function Qy(n){switch(n){case 5126:return Dy;case 35664:return Uy;case 35665:return Ny;case 35666:return Fy;case 35674:return Oy;case 35675:return zy;case 35676:return By;case 5124:case 35670:return Hy;case 35667:case 35671:return Gy;case 35668:case 35672:return Vy;case 35669:case 35673:return Wy;case 5125:return qy;case 36294:return $y;case 36295:return Xy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return Ky;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return Jy}}function tw(n,t){n.uniform1fv(this.addr,t)}function ew(n,t){const e=Pr(t,this.size,2);n.uniform2fv(this.addr,e)}function nw(n,t){const e=Pr(t,this.size,3);n.uniform3fv(this.addr,e)}function iw(n,t){const e=Pr(t,this.size,4);n.uniform4fv(this.addr,e)}function sw(n,t){const e=Pr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function aw(n,t){const e=Pr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function rw(n,t){const e=Pr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ow(n,t){n.uniform1iv(this.addr,t)}function lw(n,t){n.uniform2iv(this.addr,t)}function cw(n,t){n.uniform3iv(this.addr,t)}function hw(n,t){n.uniform4iv(this.addr,t)}function uw(n,t){n.uniform1uiv(this.addr,t)}function fw(n,t){n.uniform2uiv(this.addr,t)}function dw(n,t){n.uniform3uiv(this.addr,t)}function pw(n,t){n.uniform4uiv(this.addr,t)}function mw(n,t,e){const i=this.cache,s=t.length,a=vc(e,s);rn(i,a)||(n.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Em,a[r])}function gw(n,t,e){const i=this.cache,s=t.length,a=vc(e,s);rn(i,a)||(n.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Am,a[r])}function vw(n,t,e){const i=this.cache,s=t.length,a=vc(e,s);rn(i,a)||(n.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Rm,a[r])}function xw(n,t,e){const i=this.cache,s=t.length,a=vc(e,s);rn(i,a)||(n.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Tm,a[r])}function yw(n){switch(n){case 5126:return tw;case 35664:return ew;case 35665:return nw;case 35666:return iw;case 35674:return sw;case 35675:return aw;case 35676:return rw;case 5124:case 35670:return ow;case 35667:case 35671:return lw;case 35668:case 35672:return cw;case 35669:case 35673:return hw;case 5125:return uw;case 36294:return fw;case 36295:return dw;case 36296:return pw;case 35678:case 36198:case 36298:case 36306:case 35682:return mw;case 35679:case 36299:case 36307:return gw;case 35680:case 36300:case 36308:case 36293:return vw;case 36289:case 36303:case 36311:case 36292:return xw}}class ww{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Qy(e.type)}}class Mw{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yw(e.type)}}class _w{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],i)}}}const fh=/(\w+)(\])?(\[|\.)?/g;function hd(n,t){n.seq.push(t),n.map[t.id]=t}function bw(n,t,e){const i=n.name,s=i.length;for(fh.lastIndex=0;;){const a=fh.exec(i),r=fh.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){hd(e,c===void 0?new ww(o,n,t):new Mw(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new _w(o),hd(e,u)),e=u}}}class Ul{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=t.getActiveUniform(e,s),r=t.getUniformLocation(e,a.name);bw(a,r,this)}}setValue(t,e,i,s){const a=this.map[e];a!==void 0&&a.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function ud(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Sw=37297;let Ew=0;function Tw(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const fd=new te;function Aw(n){fe._getMatrix(fd,fe.workingColorSpace,n);const t=`mat3( ${fd.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case Xl:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function dd(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),a=(n.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+Tw(n.getShaderSource(t),o)}else return a}function Rw(n,t){const e=Aw(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cw(n,t){let e;switch(t){case Og:e="Linear";break;case zg:e="Reinhard";break;case Bg:e="Cineon";break;case Hg:e="ACESFilmic";break;case Vg:e="AgX";break;case Wg:e="Neutral";break;case Gg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const vl=new z;function Pw(){fe.getLuminanceCoefficients(vl);const n=vl.x.toFixed(4),t=vl.y.toFixed(4),e=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function Lw(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Iw(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(t,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:n.getAttribLocation(t,r),locationSize:o}}return e}function ao(n){return n!==""}function pd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function md(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Dw=/^[ \t]*#include +<([\w\d./]+)>/gm;function D0(n){return n.replace(Dw,Nw)}const Uw=new Map;function Nw(n,t){let e=ee[t];if(e===void 0){const i=Uw.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return D0(e)}const Fw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(n){return n.replace(Fw,Ow)}function Ow(n,t,e,i){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function vd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function zw(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===nm?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===wg?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===os&&(t="SHADOWMAP_TYPE_VSM"),t}function Bw(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fr:case dr:t="ENVMAP_TYPE_CUBE";break;case pc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hw(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case dr:t="ENVMAP_MODE_REFRACTION";break}return t}function Gw(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case am:t="ENVMAP_BLENDING_MULTIPLY";break;case Ng:t="ENVMAP_BLENDING_MIX";break;case Fg:t="ENVMAP_BLENDING_ADD";break}return t}function Vw(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ww(n,t,e,i){const s=n.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=zw(e),c=Bw(e),h=Hw(e),u=Gw(e),f=Vw(e),d=kw(e),g=Lw(a),v=s.createProgram();let m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ao).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ao).join(`
`),p.length>0&&(p+=`
`)):(m=[vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),p=[vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hs?"#define TONE_MAPPING":"",e.toneMapping!==Hs?ee.tonemapping_pars_fragment:"",e.toneMapping!==Hs?Cw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Rw("linearToOutputTexel",e.outputColorSpace),Pw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ao).join(`
`)),r=D0(r),r=pd(r,e),r=md(r,e),o=D0(o),o=pd(o,e),o=md(o,e),r=gd(r),o=gd(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ve?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ve?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=w+m+r,y=w+p+o,_=ud(s,s.VERTEX_SHADER,x),S=ud(s,s.FRAGMENT_SHADER,y);s.attachShader(v,_),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(T){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(v)||"",I=s.getShaderInfoLog(_)||"",N=s.getShaderInfoLog(S)||"",H=C.trim(),F=I.trim(),U=N.trim();let O=!0,Y=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,_,S);else{const J=dd(s,_,"vertex"),tt=dd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+H+`
`+J+`
`+tt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(F===""||U==="")&&(Y=!1);Y&&(T.diagnostics={runnable:O,programLog:H,vertexShader:{log:F,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(_),s.deleteShader(S),A=new Ul(s,v),b=Iw(s,v)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Sw)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ew++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=S,this}let qw=0;class $w{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Xw(t),e.set(t,i)),i}}class Xw{constructor(t){this.id=qw++,this.code=t,this.usedTimes=0}}function Yw(n,t,e,i,s,a,r){const o=new gm,l=new $w,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,T,C,I){const N=C.fog,H=I.geometry,F=b.isMeshStandardMaterial?C.environment:null,U=(b.isMeshStandardMaterial?e:t).get(b.envMap||F),O=U&&U.mapping===pc?U.image.height:null,Y=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const J=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,tt=J!==void 0?J.length:0;let it=0;H.morphAttributes.position!==void 0&&(it=1),H.morphAttributes.normal!==void 0&&(it=2),H.morphAttributes.color!==void 0&&(it=3);let nt,ut,mt,X;if(Y){const Bt=Di[Y];nt=Bt.vertexShader,ut=Bt.fragmentShader}else nt=b.vertexShader,ut=b.fragmentShader,l.update(b),mt=l.getVertexShaderID(b),X=l.getFragmentShaderID(b);const Z=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),Lt=I.isInstancedMesh===!0,Mt=I.isBatchedMesh===!0,Yt=!!b.map,Se=!!b.matcap,D=!!U,ce=!!b.aoMap,St=!!b.lightMap,At=!!b.bumpMap,_t=!!b.normalMap,xe=!!b.displacementMap,Rt=!!b.emissiveMap,Kt=!!b.metalnessMap,Ke=!!b.roughnessMap,Fe=b.anisotropy>0,k=b.clearcoat>0,R=b.dispersion>0,W=b.iridescence>0,et=b.sheen>0,at=b.transmission>0,Q=Fe&&!!b.anisotropyMap,Ut=k&&!!b.clearcoatMap,dt=k&&!!b.clearcoatNormalMap,Pt=k&&!!b.clearcoatRoughnessMap,It=W&&!!b.iridescenceMap,lt=W&&!!b.iridescenceThicknessMap,yt=et&&!!b.sheenColorMap,zt=et&&!!b.sheenRoughnessMap,Dt=!!b.specularMap,vt=!!b.specularColorMap,Zt=!!b.specularIntensityMap,B=at&&!!b.transmissionMap,ct=at&&!!b.thicknessMap,pt=!!b.gradientMap,bt=!!b.alphaMap,ot=b.alphaTest>0,st=!!b.alphaHash,Ct=!!b.extensions;let jt=Hs;b.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(jt=n.toneMapping);const Nt={shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:nt,fragmentShader:ut,defines:b.defines,customVertexShaderID:mt,customFragmentShaderID:X,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Mt,batchingColor:Mt&&I._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&I.instanceColor!==null,instancingMorph:Lt&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:xa,alphaToCoverage:!!b.alphaToCoverage,map:Yt,matcap:Se,envMap:D,envMapMode:D&&U.mapping,envMapCubeUVHeight:O,aoMap:ce,lightMap:St,bumpMap:At,normalMap:_t,displacementMap:f&&xe,emissiveMap:Rt,normalMapObjectSpace:_t&&b.normalMapType===jg,normalMapTangentSpace:_t&&b.normalMapType===Yg,metalnessMap:Kt,roughnessMap:Ke,anisotropy:Fe,anisotropyMap:Q,clearcoat:k,clearcoatMap:Ut,clearcoatNormalMap:dt,clearcoatRoughnessMap:Pt,dispersion:R,iridescence:W,iridescenceMap:It,iridescenceThicknessMap:lt,sheen:et,sheenColorMap:yt,sheenRoughnessMap:zt,specularMap:Dt,specularColorMap:vt,specularIntensityMap:Zt,transmission:at,transmissionMap:B,thicknessMap:ct,gradientMap:pt,opaque:b.transparent===!1&&b.blending===rr&&b.alphaToCoverage===!1,alphaMap:bt,alphaTest:ot,alphaHash:st,combine:b.combine,mapUv:Yt&&v(b.map.channel),aoMapUv:ce&&v(b.aoMap.channel),lightMapUv:St&&v(b.lightMap.channel),bumpMapUv:At&&v(b.bumpMap.channel),normalMapUv:_t&&v(b.normalMap.channel),displacementMapUv:xe&&v(b.displacementMap.channel),emissiveMapUv:Rt&&v(b.emissiveMap.channel),metalnessMapUv:Kt&&v(b.metalnessMap.channel),roughnessMapUv:Ke&&v(b.roughnessMap.channel),anisotropyMapUv:Q&&v(b.anisotropyMap.channel),clearcoatMapUv:Ut&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:dt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:zt&&v(b.sheenRoughnessMap.channel),specularMapUv:Dt&&v(b.specularMap.channel),specularColorMapUv:vt&&v(b.specularColorMap.channel),specularIntensityMapUv:Zt&&v(b.specularIntensityMap.channel),transmissionMapUv:B&&v(b.transmissionMap.channel),thicknessMapUv:ct&&v(b.thicknessMap.channel),alphaMapUv:bt&&v(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(_t||Fe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(Yt||bt),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:I.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:it,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:jt,decodeVideoTexture:Yt&&b.map.isVideoTexture===!0&&fe.getTransfer(b.map.colorSpace)===Me,decodeVideoTextureEmissive:Rt&&b.emissiveMap.isVideoTexture===!0&&fe.getTransfer(b.emissiveMap.colorSpace)===Me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ne,flipSided:b.side===Vn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ct&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&b.extensions.multiDraw===!0||Mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Nt.vertexUv1s=c.has(1),Nt.vertexUv2s=c.has(2),Nt.vertexUv3s=c.has(3),c.clear(),Nt}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const T in b.defines)M.push(T),M.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(w(M,b),x(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function w(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){const M=g[b.type];let T;if(M){const C=Di[M];T=Sv.clone(C.uniforms)}else T=b.uniforms;return T}function _(b,M){let T;for(let C=0,I=h.length;C<I;C++){const N=h[C];if(N.cacheKey===M){T=N,++T.usedTimes;break}}return T===void 0&&(T=new Ww(n,M,b,a),h.push(T)),T}function S(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:_,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:A}}function jw(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:a}}function Kw(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function xd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yd(){const n=[];let t=0;const e=[],i=[],s=[];function a(){t=0,e.length=0,i.length=0,s.length=0}function r(u,f,d,g,v,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){const p=r(u,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,v,m){const p=r(u,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Kw),i.length>1&&i.sort(f||xd),s.length>1&&s.sort(f||xd)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:h,sort:c}}function Zw(){let n=new WeakMap;function t(i,s){const a=n.get(i);let r;return a===void 0?(r=new yd,n.set(i,[r])):s>=a.length?(r=new yd,a.push(r)):r=a[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function Jw(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new ge};break;case"SpotLight":e={position:new z,direction:new z,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function Qw(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let tM=0;function eM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function nM(n){const t=new Jw,e=Qw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);const s=new z,a=new Ae,r=new Ae;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,w=0,x=0,y=0,_=0,S=0,E=0;c.sort(eM);for(let b=0,M=c.length;b<M;b++){const T=c[b],C=T.color,I=T.intensity,N=T.distance,H=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=C.r*I,u+=C.g*I,f+=C.b*I;else if(T.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(T.sh.coefficients[F],I);E++}else if(T.isDirectionalLight){const F=t.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const U=T.shadow,O=e.get(T);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,i.directionalShadow[d]=O,i.directionalShadowMap[d]=H,i.directionalShadowMatrix[d]=T.shadow.matrix,w++}i.directional[d]=F,d++}else if(T.isSpotLight){const F=t.get(T);F.position.setFromMatrixPosition(T.matrixWorld),F.color.copy(C).multiplyScalar(I),F.distance=N,F.coneCos=Math.cos(T.angle),F.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),F.decay=T.decay,i.spot[v]=F;const U=T.shadow;if(T.map&&(i.spotLightMap[_]=T.map,_++,U.updateMatrices(T),T.castShadow&&S++),i.spotLightMatrix[v]=U.matrix,T.castShadow){const O=e.get(T);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,i.spotShadow[v]=O,i.spotShadowMap[v]=H,y++}v++}else if(T.isRectAreaLight){const F=t.get(T);F.color.copy(C).multiplyScalar(I),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=F,m++}else if(T.isPointLight){const F=t.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),F.distance=T.distance,F.decay=T.decay,T.castShadow){const U=T.shadow,O=e.get(T);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,O.shadowCameraNear=U.camera.near,O.shadowCameraFar=U.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=T.shadow.matrix,x++}i.point[g]=F,g++}else if(T.isHemisphereLight){const F=t.get(T);F.skyColor.copy(T.color).multiplyScalar(I),F.groundColor.copy(T.groundColor).multiplyScalar(I),i.hemi[p]=F,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const A=i.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==w||A.numPointShadows!==x||A.numSpotShadows!==y||A.numSpotMaps!==_||A.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+_-S,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,A.directionalLength=d,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=w,A.numPointShadows=x,A.numSpotShadows=y,A.numSpotMaps=_,A.numLightProbes=E,i.version=tM++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const x=c[p];if(x.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(x.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),r.identity(),a.copy(x.matrixWorld),a.premultiply(m),r.extractRotation(a),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function wd(n){const t=new nM(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function a(h){e.push(h)}function r(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function iM(n){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new wd(n),t.set(s,[o])):a>=r.length?(o=new wd(n),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const sM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aM=`uniform sampler2D shadow_pass;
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
}`;function rM(n,t,e){let i=new _m;const s=new Gt,a=new Gt,r=new Xt,o=new Iv({depthPacking:Xg}),l=new Dv,c={},h=e.maxTextureSize,u={[$i]:Vn,[Vn]:$i,[Ne]:Ne},f=new ys({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:sM,fragmentShader:aM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ve;g.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Jt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nm;let p=this.type;this.render=function(S,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const b=n.getRenderTarget(),M=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Bs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const I=p!==os&&this.type===os,N=p===os&&this.type!==os;for(let H=0,F=S.length;H<F;H++){const U=S[H],O=U.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const Y=O.getFrameExtents();if(s.multiply(Y),a.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/Y.x),s.x=a.x*Y.x,O.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/Y.y),s.y=a.y*Y.y,O.mapSize.y=a.y)),O.map===null||I===!0||N===!0){const tt=this.type!==os?{minFilter:Tn,magFilter:Tn}:{};O.map!==null&&O.map.dispose(),O.map=new Wn(s.x,s.y,tt),O.map.texture.name=U.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();const J=O.getViewportCount();for(let tt=0;tt<J;tt++){const it=O.getViewport(tt);r.set(a.x*it.x,a.y*it.y,a.x*it.z,a.y*it.w),C.viewport(r),O.updateMatrices(U,tt),i=O.getFrustum(),y(E,A,O.camera,U,this.type)}O.isPointLightShadow!==!0&&this.type===os&&w(O,A),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,M,T)};function w(S,E){const A=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Wn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,A,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,A,d,v,null)}function x(S,E,A,b){let M=null;const T=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)M=T;else if(M=A.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const C=M.uuid,I=E.uuid;let N=c[C];N===void 0&&(N={},c[C]=N);let H=N[I];H===void 0&&(H=M.clone(),N[I]=H,E.addEventListener("dispose",_)),M=H}if(M.visible=E.visible,M.wireframe=E.wireframe,b===os?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const C=n.properties.get(M);C.light=A}return M}function y(S,E,A,b,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===os)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);const I=t.update(S),N=S.material;if(Array.isArray(N)){const H=I.groups;for(let F=0,U=H.length;F<U;F++){const O=H[F],Y=N[O.materialIndex];if(Y&&Y.visible){const J=x(S,Y,b,M);S.onBeforeShadow(n,S,E,A,I,J,O),n.renderBufferDirect(A,null,I,J,S,O),S.onAfterShadow(n,S,E,A,I,J,O)}}}else if(N.visible){const H=x(S,N,b,M);S.onBeforeShadow(n,S,E,A,I,H,null),n.renderBufferDirect(A,null,I,H,S,null),S.onAfterShadow(n,S,E,A,I,H,null)}}const C=S.children;for(let I=0,N=C.length;I<N;I++)y(C[I],E,A,b,M)}function _(S){S.target.removeEventListener("dispose",_);for(const A in c){const b=c[A],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const oM={[Xh]:Yh,[jh]:Jh,[Kh]:Qh,[va]:Zh,[Yh]:Xh,[Jh]:jh,[Qh]:Kh,[Zh]:va};function lM(n,t){function e(){let B=!1;const ct=new Xt;let pt=null;const bt=new Xt(0,0,0,0);return{setMask:function(ot){pt!==ot&&!B&&(n.colorMask(ot,ot,ot,ot),pt=ot)},setLocked:function(ot){B=ot},setClear:function(ot,st,Ct,jt,Nt){Nt===!0&&(ot*=jt,st*=jt,Ct*=jt),ct.set(ot,st,Ct,jt),bt.equals(ct)===!1&&(n.clearColor(ot,st,Ct,jt),bt.copy(ct))},reset:function(){B=!1,pt=null,bt.set(-1,0,0,0)}}}function i(){let B=!1,ct=!1,pt=null,bt=null,ot=null;return{setReversed:function(st){if(ct!==st){const Ct=t.get("EXT_clip_control");st?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),ct=st;const jt=ot;ot=null,this.setClear(jt)}},getReversed:function(){return ct},setTest:function(st){st?Z(n.DEPTH_TEST):ft(n.DEPTH_TEST)},setMask:function(st){pt!==st&&!B&&(n.depthMask(st),pt=st)},setFunc:function(st){if(ct&&(st=oM[st]),bt!==st){switch(st){case Xh:n.depthFunc(n.NEVER);break;case Yh:n.depthFunc(n.ALWAYS);break;case jh:n.depthFunc(n.LESS);break;case va:n.depthFunc(n.LEQUAL);break;case Kh:n.depthFunc(n.EQUAL);break;case Zh:n.depthFunc(n.GEQUAL);break;case Jh:n.depthFunc(n.GREATER);break;case Qh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=st}},setLocked:function(st){B=st},setClear:function(st){ot!==st&&(ct&&(st=1-st),n.clearDepth(st),ot=st)},reset:function(){B=!1,pt=null,bt=null,ot=null,ct=!1}}}function s(){let B=!1,ct=null,pt=null,bt=null,ot=null,st=null,Ct=null,jt=null,Nt=null;return{setTest:function(Bt){B||(Bt?Z(n.STENCIL_TEST):ft(n.STENCIL_TEST))},setMask:function(Bt){ct!==Bt&&!B&&(n.stencilMask(Bt),ct=Bt)},setFunc:function(Bt,Xn,We){(pt!==Bt||bt!==Xn||ot!==We)&&(n.stencilFunc(Bt,Xn,We),pt=Bt,bt=Xn,ot=We)},setOp:function(Bt,Xn,We){(st!==Bt||Ct!==Xn||jt!==We)&&(n.stencilOp(Bt,Xn,We),st=Bt,Ct=Xn,jt=We)},setLocked:function(Bt){B=Bt},setClear:function(Bt){Nt!==Bt&&(n.clearStencil(Bt),Nt=Bt)},reset:function(){B=!1,ct=null,pt=null,bt=null,ot=null,st=null,Ct=null,jt=null,Nt=null}}}const a=new e,r=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,w=null,x=null,y=null,_=null,S=null,E=new ge(0,0,0),A=0,b=!1,M=null,T=null,C=null,I=null,N=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,U=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(O)[1]),F=U>=1):O.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),F=U>=2);let Y=null,J={};const tt=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),nt=new Xt().fromArray(tt),ut=new Xt().fromArray(it);function mt(B,ct,pt,bt){const ot=new Uint8Array(4),st=n.createTexture();n.bindTexture(B,st),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<pt;Ct++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(ct+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return st}const X={};X[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Z(n.DEPTH_TEST),r.setFunc(va),At(!1),_t(Af),Z(n.CULL_FACE),ce(Bs);function Z(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function ft(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function Lt(B,ct){return u[B]!==ct?(n.bindFramebuffer(B,ct),u[B]=ct,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ct),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function Mt(B,ct){let pt=d,bt=!1;if(B){pt=f.get(ct),pt===void 0&&(pt=[],f.set(ct,pt));const ot=B.textures;if(pt.length!==ot.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let st=0,Ct=ot.length;st<Ct;st++)pt[st]=n.COLOR_ATTACHMENT0+st;pt.length=ot.length,bt=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,bt=!0);bt&&n.drawBuffers(pt)}function Yt(B){return g!==B?(n.useProgram(B),g=B,!0):!1}const Se={[oa]:n.FUNC_ADD,[Mg]:n.FUNC_SUBTRACT,[_g]:n.FUNC_REVERSE_SUBTRACT};Se[bg]=n.MIN,Se[Sg]=n.MAX;const D={[sm]:n.ZERO,[$h]:n.ONE,[Eg]:n.SRC_COLOR,[$l]:n.SRC_ALPHA,[kg]:n.SRC_ALPHA_SATURATE,[Cg]:n.DST_COLOR,[Ag]:n.DST_ALPHA,[Tg]:n.ONE_MINUS_SRC_COLOR,[Eo]:n.ONE_MINUS_SRC_ALPHA,[Pg]:n.ONE_MINUS_DST_COLOR,[Rg]:n.ONE_MINUS_DST_ALPHA,[Lg]:n.CONSTANT_COLOR,[Ig]:n.ONE_MINUS_CONSTANT_COLOR,[Dg]:n.CONSTANT_ALPHA,[Ug]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(B,ct,pt,bt,ot,st,Ct,jt,Nt,Bt){if(B===Bs){v===!0&&(ft(n.BLEND),v=!1);return}if(v===!1&&(Z(n.BLEND),v=!0),B!==im){if(B!==m||Bt!==b){if((p!==oa||y!==oa)&&(n.blendEquation(n.FUNC_ADD),p=oa,y=oa),Bt)switch(B){case rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rf:n.blendFunc(n.ONE,n.ONE);break;case Cf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Cf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}w=null,x=null,_=null,S=null,E.set(0,0,0),A=0,m=B,b=Bt}return}ot=ot||ct,st=st||pt,Ct=Ct||bt,(ct!==p||ot!==y)&&(n.blendEquationSeparate(Se[ct],Se[ot]),p=ct,y=ot),(pt!==w||bt!==x||st!==_||Ct!==S)&&(n.blendFuncSeparate(D[pt],D[bt],D[st],D[Ct]),w=pt,x=bt,_=st,S=Ct),(jt.equals(E)===!1||Nt!==A)&&(n.blendColor(jt.r,jt.g,jt.b,Nt),E.copy(jt),A=Nt),m=B,b=!1}function St(B,ct){B.side===Ne?ft(n.CULL_FACE):Z(n.CULL_FACE);let pt=B.side===Vn;ct&&(pt=!pt),At(pt),B.blending===rr&&B.transparent===!1?ce(Bs):ce(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),a.setMask(B.colorWrite);const bt=B.stencilWrite;o.setTest(bt),bt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Rt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(B){M!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),M=B)}function _t(B){B!==xg?(Z(n.CULL_FACE),B!==T&&(B===Af?n.cullFace(n.BACK):B===yg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ft(n.CULL_FACE),T=B}function xe(B){B!==C&&(F&&n.lineWidth(B),C=B)}function Rt(B,ct,pt){B?(Z(n.POLYGON_OFFSET_FILL),(I!==ct||N!==pt)&&(n.polygonOffset(ct,pt),I=ct,N=pt)):ft(n.POLYGON_OFFSET_FILL)}function Kt(B){B?Z(n.SCISSOR_TEST):ft(n.SCISSOR_TEST)}function Ke(B){B===void 0&&(B=n.TEXTURE0+H-1),Y!==B&&(n.activeTexture(B),Y=B)}function Fe(B,ct,pt){pt===void 0&&(Y===null?pt=n.TEXTURE0+H-1:pt=Y);let bt=J[pt];bt===void 0&&(bt={type:void 0,texture:void 0},J[pt]=bt),(bt.type!==B||bt.texture!==ct)&&(Y!==pt&&(n.activeTexture(pt),Y=pt),n.bindTexture(B,ct||X[B]),bt.type=B,bt.texture=ct)}function k(){const B=J[Y];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function dt(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pt(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function It(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function yt(B){nt.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),nt.copy(B))}function zt(B){ut.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),ut.copy(B))}function Dt(B,ct){let pt=c.get(ct);pt===void 0&&(pt=new WeakMap,c.set(ct,pt));let bt=pt.get(B);bt===void 0&&(bt=n.getUniformBlockIndex(ct,B.name),pt.set(B,bt))}function vt(B,ct){const bt=c.get(ct).get(B);l.get(ct)!==bt&&(n.uniformBlockBinding(ct,bt,B.__bindingPointIndex),l.set(ct,bt))}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Y=null,J={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,w=null,x=null,y=null,_=null,S=null,E=new ge(0,0,0),A=0,b=!1,M=null,T=null,C=null,I=null,N=null,nt.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Z,disable:ft,bindFramebuffer:Lt,drawBuffers:Mt,useProgram:Yt,setBlending:ce,setMaterial:St,setFlipSided:At,setCullFace:_t,setLineWidth:xe,setPolygonOffset:Rt,setScissorTest:Kt,activeTexture:Ke,bindTexture:Fe,unbindTexture:k,compressedTexImage2D:R,compressedTexImage3D:W,texImage2D:It,texImage3D:lt,updateUBOMapping:Dt,uniformBlockBinding:vt,texStorage2D:dt,texStorage3D:Pt,texSubImage2D:et,texSubImage3D:at,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ut,scissor:yt,viewport:zt,reset:Zt}}function cM(n,t,e,i,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,R){return d?new OffscreenCanvas(k,R):jl("canvas")}function v(k,R,W){let et=1;const at=Fe(k);if((at.width>W||at.height>W)&&(et=W/Math.max(at.width,at.height)),et<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const Q=Math.floor(et*at.width),Ut=Math.floor(et*at.height);u===void 0&&(u=g(Q,Ut));const dt=R?g(Q,Ut):u;return dt.width=Q,dt.height=Ut,dt.getContext("2d").drawImage(k,0,0,Q,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Q+"x"+Ut+")."),dt}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),k;return k}function m(k){return k.generateMipmaps}function p(k){n.generateMipmap(k)}function w(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(k,R,W,et,at=!1){if(k!==null){if(n[k]!==void 0)return n[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Q=R;if(R===n.RED&&(W===n.FLOAT&&(Q=n.R32F),W===n.HALF_FLOAT&&(Q=n.R16F),W===n.UNSIGNED_BYTE&&(Q=n.R8)),R===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.R8UI),W===n.UNSIGNED_SHORT&&(Q=n.R16UI),W===n.UNSIGNED_INT&&(Q=n.R32UI),W===n.BYTE&&(Q=n.R8I),W===n.SHORT&&(Q=n.R16I),W===n.INT&&(Q=n.R32I)),R===n.RG&&(W===n.FLOAT&&(Q=n.RG32F),W===n.HALF_FLOAT&&(Q=n.RG16F),W===n.UNSIGNED_BYTE&&(Q=n.RG8)),R===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RG8UI),W===n.UNSIGNED_SHORT&&(Q=n.RG16UI),W===n.UNSIGNED_INT&&(Q=n.RG32UI),W===n.BYTE&&(Q=n.RG8I),W===n.SHORT&&(Q=n.RG16I),W===n.INT&&(Q=n.RG32I)),R===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),W===n.UNSIGNED_INT&&(Q=n.RGB32UI),W===n.BYTE&&(Q=n.RGB8I),W===n.SHORT&&(Q=n.RGB16I),W===n.INT&&(Q=n.RGB32I)),R===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),W===n.UNSIGNED_INT&&(Q=n.RGBA32UI),W===n.BYTE&&(Q=n.RGBA8I),W===n.SHORT&&(Q=n.RGBA16I),W===n.INT&&(Q=n.RGBA32I)),R===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),R===n.RGBA){const Ut=at?Xl:fe.getTransfer(et);W===n.FLOAT&&(Q=n.RGBA32F),W===n.HALF_FLOAT&&(Q=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Q=Ut===Me?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(k,R){let W;return k?R===null||R===vs||R===Ao?W=n.DEPTH24_STENCIL8:R===Oi?W=n.DEPTH32F_STENCIL8:R===To&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===vs||R===Ao?W=n.DEPTH_COMPONENT24:R===Oi?W=n.DEPTH_COMPONENT32F:R===To&&(W=n.DEPTH_COMPONENT16),W}function _(k,R){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==Tn&&k.minFilter!==Pe?Math.log2(Math.max(R.width,R.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?R.mipmaps.length:1}function S(k){const R=k.target;R.removeEventListener("dispose",S),A(R),R.isVideoTexture&&h.delete(R)}function E(k){const R=k.target;R.removeEventListener("dispose",E),M(R)}function A(k){const R=i.get(k);if(R.__webglInit===void 0)return;const W=k.source,et=f.get(W);if(et){const at=et[R.__cacheKey];at.usedTimes--,at.usedTimes===0&&b(k),Object.keys(et).length===0&&f.delete(W)}i.remove(k)}function b(k){const R=i.get(k);n.deleteTexture(R.__webglTexture);const W=k.source,et=f.get(W);delete et[R.__cacheKey],r.memory.textures--}function M(k){const R=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(R.__webglFramebuffer[et]))for(let at=0;at<R.__webglFramebuffer[et].length;at++)n.deleteFramebuffer(R.__webglFramebuffer[et][at]);else n.deleteFramebuffer(R.__webglFramebuffer[et]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[et])}else{if(Array.isArray(R.__webglFramebuffer))for(let et=0;et<R.__webglFramebuffer.length;et++)n.deleteFramebuffer(R.__webglFramebuffer[et]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let et=0;et<R.__webglColorRenderbuffer.length;et++)R.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[et]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const W=k.textures;for(let et=0,at=W.length;et<at;et++){const Q=i.get(W[et]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),r.memory.textures--),i.remove(W[et])}i.remove(k)}let T=0;function C(){T=0}function I(){const k=T;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),T+=1,k}function N(k){const R=[];return R.push(k.wrapS),R.push(k.wrapT),R.push(k.wrapR||0),R.push(k.magFilter),R.push(k.minFilter),R.push(k.anisotropy),R.push(k.internalFormat),R.push(k.format),R.push(k.type),R.push(k.generateMipmaps),R.push(k.premultiplyAlpha),R.push(k.flipY),R.push(k.unpackAlignment),R.push(k.colorSpace),R.join()}function H(k,R){const W=i.get(k);if(k.isVideoTexture&&Kt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&W.__version!==k.version){const et=k.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(W,k,R);return}}else k.isExternalTexture&&(W.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+R)}function F(k,R){const W=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&W.__version!==k.version){X(W,k,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+R)}function U(k,R){const W=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&W.__version!==k.version){X(W,k,R);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+R)}function O(k,R){const W=i.get(k);if(k.version>0&&W.__version!==k.version){Z(W,k,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+R)}const Y={[pr]:n.REPEAT,[Ns]:n.CLAMP_TO_EDGE,[n0]:n.MIRRORED_REPEAT},J={[Tn]:n.NEAREST,[qg]:n.NEAREST_MIPMAP_NEAREST,[Zo]:n.NEAREST_MIPMAP_LINEAR,[Pe]:n.LINEAR,[Nc]:n.LINEAR_MIPMAP_NEAREST,[pi]:n.LINEAR_MIPMAP_LINEAR},tt={[Kg]:n.NEVER,[nv]:n.ALWAYS,[Zg]:n.LESS,[Su]:n.LEQUAL,[Jg]:n.EQUAL,[ev]:n.GEQUAL,[Qg]:n.GREATER,[tv]:n.NOTEQUAL};function it(k,R){if(R.type===Oi&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Pe||R.magFilter===Nc||R.magFilter===Zo||R.magFilter===pi||R.minFilter===Pe||R.minFilter===Nc||R.minFilter===Zo||R.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,Y[R.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,Y[R.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,Y[R.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,J[R.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,J[R.minFilter]),R.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,tt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Tn||R.minFilter!==Zo&&R.minFilter!==pi||R.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(k,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function nt(k,R){let W=!1;k.__webglInit===void 0&&(k.__webglInit=!0,R.addEventListener("dispose",S));const et=R.source;let at=f.get(et);at===void 0&&(at={},f.set(et,at));const Q=N(R);if(Q!==k.__cacheKey){at[Q]===void 0&&(at[Q]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,W=!0),at[Q].usedTimes++;const Ut=at[k.__cacheKey];Ut!==void 0&&(at[k.__cacheKey].usedTimes--,Ut.usedTimes===0&&b(R)),k.__cacheKey=Q,k.__webglTexture=at[Q].texture}return W}function ut(k,R,W){return Math.floor(Math.floor(k/W)/R)}function mt(k,R,W,et){const Q=k.updateRanges;if(Q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,W,et,R.data);else{Q.sort((lt,yt)=>lt.start-yt.start);let Ut=0;for(let lt=1;lt<Q.length;lt++){const yt=Q[Ut],zt=Q[lt],Dt=yt.start+yt.count,vt=ut(zt.start,R.width,4),Zt=ut(yt.start,R.width,4);zt.start<=Dt+1&&vt===Zt&&ut(zt.start+zt.count-1,R.width,4)===vt?yt.count=Math.max(yt.count,zt.start+zt.count-yt.start):(++Ut,Q[Ut]=zt)}Q.length=Ut+1;const dt=n.getParameter(n.UNPACK_ROW_LENGTH),Pt=n.getParameter(n.UNPACK_SKIP_PIXELS),It=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let lt=0,yt=Q.length;lt<yt;lt++){const zt=Q[lt],Dt=Math.floor(zt.start/4),vt=Math.ceil(zt.count/4),Zt=Dt%R.width,B=Math.floor(Dt/R.width),ct=vt,pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),e.texSubImage2D(n.TEXTURE_2D,0,Zt,B,ct,pt,W,et,R.data)}k.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,dt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pt),n.pixelStorei(n.UNPACK_SKIP_ROWS,It)}}function X(k,R,W){let et=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(et=n.TEXTURE_3D);const at=nt(k,R),Q=R.source;e.bindTexture(et,k.__webglTexture,n.TEXTURE0+W);const Ut=i.get(Q);if(Q.version!==Ut.__version||at===!0){e.activeTexture(n.TEXTURE0+W);const dt=fe.getPrimaries(fe.workingColorSpace),Pt=R.colorSpace===Ls?null:fe.getPrimaries(R.colorSpace),It=R.colorSpace===Ls||dt===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let lt=v(R.image,!1,s.maxTextureSize);lt=Ke(R,lt);const yt=a.convert(R.format,R.colorSpace),zt=a.convert(R.type);let Dt=x(R.internalFormat,yt,zt,R.colorSpace,R.isVideoTexture);it(et,R);let vt;const Zt=R.mipmaps,B=R.isVideoTexture!==!0,ct=Ut.__version===void 0||at===!0,pt=Q.dataReady,bt=_(R,lt);if(R.isDepthTexture)Dt=y(R.format===Co,R.type),ct&&(B?e.texStorage2D(n.TEXTURE_2D,1,Dt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Dt,lt.width,lt.height,0,yt,zt,null));else if(R.isDataTexture)if(Zt.length>0){B&&ct&&e.texStorage2D(n.TEXTURE_2D,bt,Dt,Zt[0].width,Zt[0].height);for(let ot=0,st=Zt.length;ot<st;ot++)vt=Zt[ot],B?pt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,vt.width,vt.height,yt,zt,vt.data):e.texImage2D(n.TEXTURE_2D,ot,Dt,vt.width,vt.height,0,yt,zt,vt.data);R.generateMipmaps=!1}else B?(ct&&e.texStorage2D(n.TEXTURE_2D,bt,Dt,lt.width,lt.height),pt&&mt(R,lt,yt,zt)):e.texImage2D(n.TEXTURE_2D,0,Dt,lt.width,lt.height,0,yt,zt,lt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){B&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Dt,Zt[0].width,Zt[0].height,lt.depth);for(let ot=0,st=Zt.length;ot<st;ot++)if(vt=Zt[ot],R.format!==mi)if(yt!==null)if(B){if(pt)if(R.layerUpdates.size>0){const Ct=Kf(vt.width,vt.height,R.format,R.type);for(const jt of R.layerUpdates){const Nt=vt.data.subarray(jt*Ct/vt.data.BYTES_PER_ELEMENT,(jt+1)*Ct/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,jt,vt.width,vt.height,1,yt,Nt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,vt.width,vt.height,lt.depth,yt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,Dt,vt.width,vt.height,lt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,vt.width,vt.height,lt.depth,yt,zt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,Dt,vt.width,vt.height,lt.depth,0,yt,zt,vt.data)}else{B&&ct&&e.texStorage2D(n.TEXTURE_2D,bt,Dt,Zt[0].width,Zt[0].height);for(let ot=0,st=Zt.length;ot<st;ot++)vt=Zt[ot],R.format!==mi?yt!==null?B?pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,vt.width,vt.height,yt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,Dt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?pt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,vt.width,vt.height,yt,zt,vt.data):e.texImage2D(n.TEXTURE_2D,ot,Dt,vt.width,vt.height,0,yt,zt,vt.data)}else if(R.isDataArrayTexture)if(B){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Dt,lt.width,lt.height,lt.depth),pt)if(R.layerUpdates.size>0){const ot=Kf(lt.width,lt.height,R.format,R.type);for(const st of R.layerUpdates){const Ct=lt.data.subarray(st*ot/lt.data.BYTES_PER_ELEMENT,(st+1)*ot/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,st,lt.width,lt.height,1,yt,zt,Ct)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,yt,zt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,lt.width,lt.height,lt.depth,0,yt,zt,lt.data);else if(R.isData3DTexture)B?(ct&&e.texStorage3D(n.TEXTURE_3D,bt,Dt,lt.width,lt.height,lt.depth),pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,yt,zt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,lt.width,lt.height,lt.depth,0,yt,zt,lt.data);else if(R.isFramebufferTexture){if(ct)if(B)e.texStorage2D(n.TEXTURE_2D,bt,Dt,lt.width,lt.height);else{let ot=lt.width,st=lt.height;for(let Ct=0;Ct<bt;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,Dt,ot,st,0,yt,zt,null),ot>>=1,st>>=1}}else if(Zt.length>0){if(B&&ct){const ot=Fe(Zt[0]);e.texStorage2D(n.TEXTURE_2D,bt,Dt,ot.width,ot.height)}for(let ot=0,st=Zt.length;ot<st;ot++)vt=Zt[ot],B?pt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,yt,zt,vt):e.texImage2D(n.TEXTURE_2D,ot,Dt,yt,zt,vt);R.generateMipmaps=!1}else if(B){if(ct){const ot=Fe(lt);e.texStorage2D(n.TEXTURE_2D,bt,Dt,ot.width,ot.height)}pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,zt,lt)}else e.texImage2D(n.TEXTURE_2D,0,Dt,yt,zt,lt);m(R)&&p(et),Ut.__version=Q.version,R.onUpdate&&R.onUpdate(R)}k.__version=R.version}function Z(k,R,W){if(R.image.length!==6)return;const et=nt(k,R),at=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+W);const Q=i.get(at);if(at.version!==Q.__version||et===!0){e.activeTexture(n.TEXTURE0+W);const Ut=fe.getPrimaries(fe.workingColorSpace),dt=R.colorSpace===Ls?null:fe.getPrimaries(R.colorSpace),Pt=R.colorSpace===Ls||Ut===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const It=R.isCompressedTexture||R.image[0].isCompressedTexture,lt=R.image[0]&&R.image[0].isDataTexture,yt=[];for(let st=0;st<6;st++)!It&&!lt?yt[st]=v(R.image[st],!0,s.maxCubemapSize):yt[st]=lt?R.image[st].image:R.image[st],yt[st]=Ke(R,yt[st]);const zt=yt[0],Dt=a.convert(R.format,R.colorSpace),vt=a.convert(R.type),Zt=x(R.internalFormat,Dt,vt,R.colorSpace),B=R.isVideoTexture!==!0,ct=Q.__version===void 0||et===!0,pt=at.dataReady;let bt=_(R,zt);it(n.TEXTURE_CUBE_MAP,R);let ot;if(It){B&&ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Zt,zt.width,zt.height);for(let st=0;st<6;st++){ot=yt[st].mipmaps;for(let Ct=0;Ct<ot.length;Ct++){const jt=ot[Ct];R.format!==mi?Dt!==null?B?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct,0,0,jt.width,jt.height,Dt,jt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct,Zt,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct,0,0,jt.width,jt.height,Dt,vt,jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct,Zt,jt.width,jt.height,0,Dt,vt,jt.data)}}}else{if(ot=R.mipmaps,B&&ct){ot.length>0&&bt++;const st=Fe(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Zt,st.width,st.height)}for(let st=0;st<6;st++)if(lt){B?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,yt[st].width,yt[st].height,Dt,vt,yt[st].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,yt[st].width,yt[st].height,0,Dt,vt,yt[st].data);for(let Ct=0;Ct<ot.length;Ct++){const Nt=ot[Ct].image[st].image;B?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct+1,0,0,Nt.width,Nt.height,Dt,vt,Nt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct+1,Zt,Nt.width,Nt.height,0,Dt,vt,Nt.data)}}else{B?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Dt,vt,yt[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,Dt,vt,yt[st]);for(let Ct=0;Ct<ot.length;Ct++){const jt=ot[Ct];B?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct+1,0,0,Dt,vt,jt.image[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct+1,Zt,Dt,vt,jt.image[st])}}}m(R)&&p(n.TEXTURE_CUBE_MAP),Q.__version=at.version,R.onUpdate&&R.onUpdate(R)}k.__version=R.version}function ft(k,R,W,et,at,Q){const Ut=a.convert(W.format,W.colorSpace),dt=a.convert(W.type),Pt=x(W.internalFormat,Ut,dt,W.colorSpace),It=i.get(R),lt=i.get(W);if(lt.__renderTarget=R,!It.__hasExternalTextures){const yt=Math.max(1,R.width>>Q),zt=Math.max(1,R.height>>Q);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,Q,Pt,yt,zt,R.depth,0,Ut,dt,null):e.texImage2D(at,Q,Pt,yt,zt,0,Ut,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,k),Rt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,at,lt.__webglTexture,0,xe(R)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,at,lt.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(k,R,W){if(n.bindRenderbuffer(n.RENDERBUFFER,k),R.depthBuffer){const et=R.depthTexture,at=et&&et.isDepthTexture?et.type:null,Q=y(R.stencilBuffer,at),Ut=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=xe(R);Rt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,Q,R.width,R.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,Q,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Q,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,k)}else{const et=R.textures;for(let at=0;at<et.length;at++){const Q=et[at],Ut=a.convert(Q.format,Q.colorSpace),dt=a.convert(Q.type),Pt=x(Q.internalFormat,Ut,dt,Q.colorSpace),It=xe(R);W&&Rt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,It,Pt,R.width,R.height):Rt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It,Pt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(k,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,k),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=i.get(R.depthTexture);et.__renderTarget=R,(!et.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),H(R.depthTexture,0);const at=et.__webglTexture,Q=xe(R);if(R.depthTexture.format===Ro)Rt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(R.depthTexture.format===Co)Rt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Yt(k){const R=i.get(k),W=k.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==k.depthTexture){const et=k.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),et){const at=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,et.removeEventListener("dispose",at)};et.addEventListener("dispose",at),R.__depthDisposeCallback=at}R.__boundDepthTexture=et}if(k.depthTexture&&!R.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const et=k.texture.mipmaps;et&&et.length>0?Mt(R.__webglFramebuffer[0],k):Mt(R.__webglFramebuffer,k)}else if(W){R.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[et]),R.__webglDepthbuffer[et]===void 0)R.__webglDepthbuffer[et]=n.createRenderbuffer(),Lt(R.__webglDepthbuffer[et],k,!1);else{const at=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=R.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,Q)}}else{const et=k.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),Lt(R.__webglDepthbuffer,k,!1);else{const at=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,Q)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(k,R,W){const et=i.get(k);R!==void 0&&ft(et.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Yt(k)}function D(k){const R=k.texture,W=i.get(k),et=i.get(R);k.addEventListener("dispose",E);const at=k.textures,Q=k.isWebGLCubeRenderTarget===!0,Ut=at.length>1;if(Ut||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=R.version,r.memory.textures++),Q){W.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer[dt]=[];for(let Pt=0;Pt<R.mipmaps.length;Pt++)W.__webglFramebuffer[dt][Pt]=n.createFramebuffer()}else W.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer=[];for(let dt=0;dt<R.mipmaps.length;dt++)W.__webglFramebuffer[dt]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let dt=0,Pt=at.length;dt<Pt;dt++){const It=i.get(at[dt]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),r.memory.textures++)}if(k.samples>0&&Rt(k)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let dt=0;dt<at.length;dt++){const Pt=at[dt];W.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[dt]);const It=a.convert(Pt.format,Pt.colorSpace),lt=a.convert(Pt.type),yt=x(Pt.internalFormat,It,lt,Pt.colorSpace,k.isXRRenderTarget===!0),zt=xe(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,yt,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,W.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Lt(W.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),it(n.TEXTURE_CUBE_MAP,R);for(let dt=0;dt<6;dt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Pt=0;Pt<R.mipmaps.length;Pt++)ft(W.__webglFramebuffer[dt][Pt],k,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Pt);else ft(W.__webglFramebuffer[dt],k,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(R)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let dt=0,Pt=at.length;dt<Pt;dt++){const It=at[dt],lt=i.get(It);let yt=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(yt=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,lt.__webglTexture),it(yt,It),ft(W.__webglFramebuffer,k,It,n.COLOR_ATTACHMENT0+dt,yt,0),m(It)&&p(yt)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(dt=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,et.__webglTexture),it(dt,R),R.mipmaps&&R.mipmaps.length>0)for(let Pt=0;Pt<R.mipmaps.length;Pt++)ft(W.__webglFramebuffer[Pt],k,R,n.COLOR_ATTACHMENT0,dt,Pt);else ft(W.__webglFramebuffer,k,R,n.COLOR_ATTACHMENT0,dt,0);m(R)&&p(dt),e.unbindTexture()}k.depthBuffer&&Yt(k)}function ce(k){const R=k.textures;for(let W=0,et=R.length;W<et;W++){const at=R[W];if(m(at)){const Q=w(k),Ut=i.get(at).__webglTexture;e.bindTexture(Q,Ut),p(Q),e.unbindTexture()}}}const St=[],At=[];function _t(k){if(k.samples>0){if(Rt(k)===!1){const R=k.textures,W=k.width,et=k.height;let at=n.COLOR_BUFFER_BIT;const Q=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(k),dt=R.length>1;if(dt)for(let It=0;It<R.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const Pt=k.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let It=0;It<R.length;It++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);const lt=i.get(R[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,W,et,0,0,W,et,at,n.NEAREST),l===!0&&(St.length=0,At.length=0,St.push(n.COLOR_ATTACHMENT0+It),k.depthBuffer&&k.resolveDepthBuffer===!1&&(St.push(Q),At.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,At)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let It=0;It<R.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);const lt=i.get(R[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){const R=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function xe(k){return Math.min(s.maxSamples,k.samples)}function Rt(k){const R=i.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Kt(k){const R=r.render.frame;h.get(k)!==R&&(h.set(k,R),k.update())}function Ke(k,R){const W=k.colorSpace,et=k.format,at=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||W!==xa&&W!==Ls&&(fe.getTransfer(W)===Me?(et!==mi||at!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),R}function Fe(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=C,this.setTexture2D=H,this.setTexture2DArray=F,this.setTexture3D=U,this.setTextureCube=O,this.rebindTextures=Se,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Rt}function hM(n,t){function e(i,s=Ls){let a;const r=fe.getTransfer(s);if(i===Ai)return n.UNSIGNED_BYTE;if(i===yu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===om)return n.BYTE;if(i===lm)return n.SHORT;if(i===To)return n.UNSIGNED_SHORT;if(i===xu)return n.INT;if(i===vs)return n.UNSIGNED_INT;if(i===Oi)return n.FLOAT;if(i===Ma)return n.HALF_FLOAT;if(i===um)return n.ALPHA;if(i===fm)return n.RGB;if(i===mi)return n.RGBA;if(i===Ro)return n.DEPTH_COMPONENT;if(i===Co)return n.DEPTH_STENCIL;if(i===da)return n.RED;if(i===Mu)return n.RED_INTEGER;if(i===dm)return n.RG;if(i===_u)return n.RG_INTEGER;if(i===bu)return n.RGBA_INTEGER;if(i===kl||i===Ll||i===Il||i===Dl)if(r===Me)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===kl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ll)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Il)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===kl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ll)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Il)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===i0||i===s0||i===a0||i===r0)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===i0)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===s0)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===a0)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===r0)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===o0||i===l0||i===c0)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===o0||i===l0)return r===Me?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===c0)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===h0||i===u0||i===f0||i===d0||i===p0||i===m0||i===g0||i===v0||i===x0||i===y0||i===w0||i===M0||i===_0||i===b0)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===h0)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===u0)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===f0)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===d0)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===p0)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===m0)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===g0)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===v0)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===x0)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===y0)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===w0)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===M0)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_0)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===b0)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===S0||i===E0||i===T0)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===S0)return r===Me?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===E0)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===T0)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===A0||i===R0||i===C0||i===P0)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===A0)return a.COMPRESSED_RED_RGTC1_EXT;if(i===R0)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===C0)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===P0)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ao?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const uM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fM=`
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

}`;class dM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new bm(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ys({vertexShader:uM,fragmentShader:fM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Cr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pM extends Tr{constructor(t,e){super();const i=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new dM,p={},w=e.getContextAttributes();let x=null,y=null;const _=[],S=[],E=new Gt;let A=null;const b=new ti;b.viewport=new Xt;const M=new ti;M.viewport=new Xt;const T=[b,M],C=new Uv;let I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=_[X];return Z===void 0&&(Z=new ah,_[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=_[X];return Z===void 0&&(Z=new ah,_[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=_[X];return Z===void 0&&(Z=new ah,_[X]=Z),Z.getHandSpace()};function H(X){const Z=S.indexOf(X.inputSource);if(Z===-1)return;const ft=_[Z];ft!==void 0&&(ft.update(X.inputSource,X.frame,c||r),ft.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",U);for(let X=0;X<_.length;X++){const Z=S[X];Z!==null&&(S[X]=null,_[X].disconnect(Z))}I=null,N=null,m.reset();for(const X in p)delete p[X];t.setRenderTarget(x),d=null,f=null,u=null,s=null,y=null,mt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",U),w.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Lt=null,Mt=null;w.depth&&(Mt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=w.stencil?Co:Ro,Lt=w.stencil?Ao:vs);const Yt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Wn(f.textureWidth,f.textureHeight,{format:mi,type:Ai,depthTexture:new gc(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ft={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Wn(d.framebufferWidth,d.framebufferHeight,{format:mi,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),mt.setContext(s),mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(X){for(let Z=0;Z<X.removed.length;Z++){const ft=X.removed[Z],Lt=S.indexOf(ft);Lt>=0&&(S[Lt]=null,_[Lt].disconnect(ft))}for(let Z=0;Z<X.added.length;Z++){const ft=X.added[Z];let Lt=S.indexOf(ft);if(Lt===-1){for(let Yt=0;Yt<_.length;Yt++)if(Yt>=S.length){S.push(ft),Lt=Yt;break}else if(S[Yt]===null){S[Yt]=ft,Lt=Yt;break}if(Lt===-1)break}const Mt=_[Lt];Mt&&Mt.connect(ft)}}const O=new z,Y=new z;function J(X,Z,ft){O.setFromMatrixPosition(Z.matrixWorld),Y.setFromMatrixPosition(ft.matrixWorld);const Lt=O.distanceTo(Y),Mt=Z.projectionMatrix.elements,Yt=ft.projectionMatrix.elements,Se=Mt[14]/(Mt[10]-1),D=Mt[14]/(Mt[10]+1),ce=(Mt[9]+1)/Mt[5],St=(Mt[9]-1)/Mt[5],At=(Mt[8]-1)/Mt[0],_t=(Yt[8]+1)/Yt[0],xe=Se*At,Rt=Se*_t,Kt=Lt/(-At+_t),Ke=Kt*-At;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ke),X.translateZ(Kt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Mt[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Fe=Se+Kt,k=D+Kt,R=xe-Ke,W=Rt+(Lt-Ke),et=ce*D/k*Fe,at=St*D/k*Fe;X.projectionMatrix.makePerspective(R,W,et,at,Fe,k),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function tt(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Z=X.near,ft=X.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),C.near=M.near=b.near=Z,C.far=M.far=b.far=ft,(I!==C.near||N!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,N=C.far),C.layers.mask=X.layers.mask|6,b.layers.mask=C.layers.mask&3,M.layers.mask=C.layers.mask&5;const Lt=X.parent,Mt=C.cameras;tt(C,Lt);for(let Yt=0;Yt<Mt.length;Yt++)tt(Mt[Yt],Lt);Mt.length===2?J(C,b,M):C.projectionMatrix.copy(b.projectionMatrix),it(X,C,Lt)};function it(X,Z,ft){ft===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(ft.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=k0*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(X){return p[X]};let nt=null;function ut(X,Z){if(h=Z.getViewerPose(c||r),g=Z,h!==null){const ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Lt=!1;ft.length!==C.cameras.length&&(C.cameras.length=0,Lt=!0);for(let D=0;D<ft.length;D++){const ce=ft[D];let St=null;if(d!==null)St=d.getViewport(ce);else{const _t=u.getViewSubImage(f,ce);St=_t.viewport,D===0&&(t.setRenderTargetTextures(y,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(y))}let At=T[D];At===void 0&&(At=new ti,At.layers.enable(D),At.viewport=new Xt,T[D]=At),At.matrix.fromArray(ce.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(ce.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(St.x,St.y,St.width,St.height),D===0&&(C.matrix.copy(At.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Lt===!0&&C.cameras.push(At)}const Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const D=u.getDepthInformation(ft[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(Mt&&Mt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let D=0;D<ft.length;D++){const ce=ft[D].camera;if(ce){let St=p[ce];St||(St=new bm,p[ce]=St);const At=u.getCameraImage(ce);St.sourceTexture=At}}}}for(let ft=0;ft<_.length;ft++){const Lt=S[ft],Mt=_[ft];Lt!==null&&Mt!==void 0&&Mt.update(Lt,Z,c||r)}nt&&nt(X,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}const mt=new Sm;mt.setAnimationLoop(ut),this.setAnimationLoop=function(X){nt=X},this.dispose=function(){}}}const na=new xs,mM=new Ae;function gM(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,wm(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),u(m,p)):p.isMeshPhongMaterial?(a(m,p),h(m,p)):p.isMeshStandardMaterial?(a(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),v(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Vn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Vn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),x=w.envMap,y=w.envMapRotation;x&&(m.envMap.value=x,na.copy(y),na.x*=-1,na.y*=-1,na.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(na.y*=-1,na.z*=-1),m.envMapRotation.value.setFromMatrix4(mM.makeRotationFromEuler(na)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vM(n,t,e,i){let s={},a={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){const y=x.program;i.uniformBlockBinding(w,y)}function c(w,x){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));const _=x.program;i.updateUBOMapping(w,_);const S=t.render.frame;a[w.id]!==S&&(f(w),a[w.id]=S)}function h(w){const x=u();w.__bindingPointIndex=x;const y=n.createBuffer(),_=w.__size,S=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,_,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function u(){for(let w=0;w<o;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const x=s[w.id],y=w.uniforms,_=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let S=0,E=y.length;S<E;S++){const A=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,M=A.length;b<M;b++){const T=A[b];if(d(T,S,b,_)===!0){const C=T.__offset,I=Array.isArray(T.value)?T.value:[T.value];let N=0;for(let H=0;H<I.length;H++){const F=I[H],U=v(F);typeof F=="number"||typeof F=="boolean"?(T.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,C+N,T.__data)):F.isMatrix3?(T.__data[0]=F.elements[0],T.__data[1]=F.elements[1],T.__data[2]=F.elements[2],T.__data[3]=0,T.__data[4]=F.elements[3],T.__data[5]=F.elements[4],T.__data[6]=F.elements[5],T.__data[7]=0,T.__data[8]=F.elements[6],T.__data[9]=F.elements[7],T.__data[10]=F.elements[8],T.__data[11]=0):(F.toArray(T.__data,N),N+=U.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,x,y,_){const S=w.value,E=x+"_"+y;if(_[E]===void 0)return typeof S=="number"||typeof S=="boolean"?_[E]=S:_[E]=S.clone(),!0;{const A=_[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return _[E]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(w){const x=w.uniforms;let y=0;const _=16;for(let E=0,A=x.length;E<A;E++){const b=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,T=b.length;M<T;M++){const C=b[M],I=Array.isArray(C.value)?C.value:[C.value];for(let N=0,H=I.length;N<H;N++){const F=I[N],U=v(F),O=y%_,Y=O%U.boundary,J=O+Y;y+=Y,J!==0&&_-J<U.storage&&(y+=_-J),C.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=U.storage}}}const S=y%_;return S>0&&(y+=_-S),w.__size=y,w.__cache={},this}function v(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function m(w){const x=w.target;x.removeEventListener("dispose",m);const y=r.indexOf(x.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete a[x.id]}function p(){for(const w in s)n.deleteBuffer(s[w]);r=[],s={},a={}}return{bind:l,update:c,dispose:p}}class xM{constructor(t={}){const{canvas:e=sv(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let _=!1;this._outputColorSpace=Hn;let S=0,E=0,A=null,b=-1,M=null;const T=new Xt,C=new Xt;let I=null;const N=new ge(0);let H=0,F=e.width,U=e.height,O=1,Y=null,J=null;const tt=new Xt(0,0,F,U),it=new Xt(0,0,F,U);let nt=!1;const ut=new _m;let mt=!1,X=!1;const Z=new Ae,ft=new z,Lt=new Xt,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function Se(){return A===null?O:1}let D=i;function ce(P,G){return e.getContext(P,G)}try{const P={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${vu}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),D===null){const G="webgl2";if(D=ce(G,P),D===null)throw ce(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let St,At,_t,xe,Rt,Kt,Ke,Fe,k,R,W,et,at,Q,Ut,dt,Pt,It,lt,yt,zt,Dt,vt,Zt;function B(){St=new Ry(D),St.init(),Dt=new hM(D,St),At=new My(D,St,t,Dt),_t=new lM(D,St),At.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),xe=new ky(D),Rt=new jw,Kt=new cM(D,St,_t,Rt,At,Dt,xe),Ke=new by(y),Fe=new Ay(y),k=new Fv(D),vt=new yy(D,k),R=new Cy(D,k,xe,vt),W=new Iy(D,R,k,xe),lt=new Ly(D,At,Kt),dt=new _y(Rt),et=new Yw(y,Ke,Fe,St,At,vt,dt),at=new gM(y,Rt),Q=new Zw,Ut=new iM(St),It=new xy(y,Ke,Fe,_t,W,d,l),Pt=new rM(y,W,At),Zt=new vM(D,xe,At,_t),yt=new wy(D,St,xe),zt=new Py(D,St,xe),xe.programs=et.programs,y.capabilities=At,y.extensions=St,y.properties=Rt,y.renderLists=Q,y.shadowMap=Pt,y.state=_t,y.info=xe}B();const ct=new pM(y,D);this.xr=ct,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const P=St.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=St.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(P){P!==void 0&&(O=P,this.setSize(F,U,!1))},this.getSize=function(P){return P.set(F,U)},this.setSize=function(P,G,j=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=P,U=G,e.width=Math.floor(P*O),e.height=Math.floor(G*O),j===!0&&(e.style.width=P+"px",e.style.height=G+"px"),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(F*O,U*O).floor()},this.setDrawingBufferSize=function(P,G,j){F=P,U=G,O=j,e.width=Math.floor(P*j),e.height=Math.floor(G*j),this.setViewport(0,0,P,G)},this.getCurrentViewport=function(P){return P.copy(T)},this.getViewport=function(P){return P.copy(tt)},this.setViewport=function(P,G,j,K){P.isVector4?tt.set(P.x,P.y,P.z,P.w):tt.set(P,G,j,K),_t.viewport(T.copy(tt).multiplyScalar(O).round())},this.getScissor=function(P){return P.copy(it)},this.setScissor=function(P,G,j,K){P.isVector4?it.set(P.x,P.y,P.z,P.w):it.set(P,G,j,K),_t.scissor(C.copy(it).multiplyScalar(O).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(P){_t.setScissorTest(nt=P)},this.setOpaqueSort=function(P){Y=P},this.setTransparentSort=function(P){J=P},this.getClearColor=function(P){return P.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(P=!0,G=!0,j=!0){let K=0;if(P){let V=!1;if(A!==null){const ht=A.texture.format;V=ht===bu||ht===_u||ht===Mu}if(V){const ht=A.texture.type,wt=ht===Ai||ht===vs||ht===To||ht===Ao||ht===yu||ht===wu,kt=It.getClearColor(),Et=It.getClearAlpha(),Wt=kt.r,qt=kt.g,Ot=kt.b;wt?(g[0]=Wt,g[1]=qt,g[2]=Ot,g[3]=Et,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Wt,v[1]=qt,v[2]=Ot,v[3]=Et,D.clearBufferiv(D.COLOR,0,v))}else K|=D.COLOR_BUFFER_BIT}G&&(K|=D.DEPTH_BUFFER_BIT),j&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),It.dispose(),Q.dispose(),Ut.dispose(),Rt.dispose(),Ke.dispose(),Fe.dispose(),W.dispose(),vt.dispose(),Zt.dispose(),et.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",We),ct.removeEventListener("sessionend",Yo),ji.stop()};function pt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const P=xe.autoReset,G=Pt.enabled,j=Pt.autoUpdate,K=Pt.needsUpdate,V=Pt.type;B(),xe.autoReset=P,Pt.enabled=G,Pt.autoUpdate=j,Pt.needsUpdate=K,Pt.type=V}function ot(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function st(P){const G=P.target;G.removeEventListener("dispose",st),Ct(G)}function Ct(P){jt(P),Rt.remove(P)}function jt(P){const G=Rt.get(P).programs;G!==void 0&&(G.forEach(function(j){et.releaseProgram(j)}),P.isShaderMaterial&&et.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,j,K,V,ht){G===null&&(G=Mt);const wt=V.isMesh&&V.matrixWorld.determinant()<0,kt=fg(P,G,j,K,V);_t.setMaterial(K,wt);let Et=j.index,Wt=1;if(K.wireframe===!0){if(Et=R.getWireframeAttribute(j),Et===void 0)return;Wt=2}const qt=j.drawRange,Ot=j.attributes.position;let se=qt.start*Wt,we=(qt.start+qt.count)*Wt;ht!==null&&(se=Math.max(se,ht.start*Wt),we=Math.min(we,(ht.start+ht.count)*Wt)),Et!==null?(se=Math.max(se,0),we=Math.min(we,Et.count)):Ot!=null&&(se=Math.max(se,0),we=Math.min(we,Ot.count));const qe=we-se;if(qe<0||qe===1/0)return;vt.setup(V,K,kt,j,Et);let Re,Ee=yt;if(Et!==null&&(Re=k.get(Et),Ee=zt,Ee.setIndex(Re)),V.isMesh)K.wireframe===!0?(_t.setLineWidth(K.wireframeLinewidth*Se()),Ee.setMode(D.LINES)):Ee.setMode(D.TRIANGLES);else if(V.isLine){let Ht=K.linewidth;Ht===void 0&&(Ht=1),_t.setLineWidth(Ht*Se()),V.isLineSegments?Ee.setMode(D.LINES):V.isLineLoop?Ee.setMode(D.LINE_LOOP):Ee.setMode(D.LINE_STRIP)}else V.isPoints?Ee.setMode(D.POINTS):V.isSprite&&Ee.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(St.get("WEBGL_multi_draw"))Ee.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ht=V._multiDrawStarts,Oe=V._multiDrawCounts,ue=V._multiDrawCount,Yn=Et?k.get(Et).bytesPerElement:1,Sa=Rt.get(K).currentProgram.getUniforms();for(let jn=0;jn<ue;jn++)Sa.setValue(D,"_gl_DrawID",jn),Ee.render(Ht[jn]/Yn,Oe[jn])}else if(V.isInstancedMesh)Ee.renderInstances(se,qe,V.count);else if(j.isInstancedBufferGeometry){const Ht=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Oe=Math.min(j.instanceCount,Ht);Ee.renderInstances(se,qe,Oe)}else Ee.render(se,qe)};function Nt(P,G,j){P.transparent===!0&&P.side===Ne&&P.forceSinglePass===!1?(P.side=Vn,P.needsUpdate=!0,Ko(P,G,j),P.side=$i,P.needsUpdate=!0,Ko(P,G,j),P.side=Ne):Ko(P,G,j)}this.compile=function(P,G,j=null){j===null&&(j=P),p=Ut.get(j),p.init(G),x.push(p),j.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),P!==j&&P.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const K=new Set;return P.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ht=V.material;if(ht)if(Array.isArray(ht))for(let wt=0;wt<ht.length;wt++){const kt=ht[wt];Nt(kt,j,V),K.add(kt)}else Nt(ht,j,V),K.add(ht)}),p=x.pop(),K},this.compileAsync=function(P,G,j=null){const K=this.compile(P,G,j);return new Promise(V=>{function ht(){if(K.forEach(function(wt){Rt.get(wt).currentProgram.isReady()&&K.delete(wt)}),K.size===0){V(P);return}setTimeout(ht,10)}St.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Bt=null;function Xn(P){Bt&&Bt(P)}function We(){ji.stop()}function Yo(){ji.start()}const ji=new Sm;ji.setAnimationLoop(Xn),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(P){Bt=P,ct.setAnimationLoop(P),P===null?ji.stop():ji.start()},ct.addEventListener("sessionstart",We),ct.addEventListener("sessionend",Yo),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(G),G=ct.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,G,A),p=Ut.get(P,x.length),p.init(G),x.push(p),Z.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ut.setFromProjectionMatrix(Z,zi,G.reversedDepth),X=this.localClippingEnabled,mt=dt.init(this.clippingPlanes,X),m=Q.get(P,w.length),m.init(),w.push(m),ct.enabled===!0&&ct.isPresenting===!0){const ht=y.xr.getDepthSensingMesh();ht!==null&&Ri(ht,G,-1/0,y.sortObjects)}Ri(P,G,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Y,J),Yt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Yt&&It.addToRenderList(m,P),this.info.render.frame++,mt===!0&&dt.beginShadows();const j=p.state.shadowsArray;Pt.render(j,P,G),mt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,V=m.transmissive;if(p.setupLights(),G.isArrayCamera){const ht=G.cameras;if(V.length>0)for(let wt=0,kt=ht.length;wt<kt;wt++){const Et=ht[wt];Zi(K,V,P,Et)}Yt&&It.render(P);for(let wt=0,kt=ht.length;wt<kt;wt++){const Et=ht[wt];Ki(m,P,Et,Et.viewport)}}else V.length>0&&Zi(K,V,P,G),Yt&&It.render(P),Ki(m,P,G);A!==null&&E===0&&(Kt.updateMultisampleRenderTarget(A),Kt.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(y,P,G),vt.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],mt===!0&&dt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Ri(P,G,j,K){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)j=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ut.intersectsSprite(P)){K&&Lt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Z);const wt=W.update(P),kt=P.material;kt.visible&&m.push(P,wt,kt,j,Lt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ut.intersectsObject(P))){const wt=W.update(P),kt=P.material;if(K&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Lt.copy(P.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Lt.copy(wt.boundingSphere.center)),Lt.applyMatrix4(P.matrixWorld).applyMatrix4(Z)),Array.isArray(kt)){const Et=wt.groups;for(let Wt=0,qt=Et.length;Wt<qt;Wt++){const Ot=Et[Wt],se=kt[Ot.materialIndex];se&&se.visible&&m.push(P,wt,se,j,Lt.z,Ot)}}else kt.visible&&m.push(P,wt,kt,j,Lt.z,null)}}const ht=P.children;for(let wt=0,kt=ht.length;wt<kt;wt++)Ri(ht[wt],G,j,K)}function Ki(P,G,j,K){const V=P.opaque,ht=P.transmissive,wt=P.transparent;p.setupLightsView(j),mt===!0&&dt.setGlobalState(y.clippingPlanes,j),K&&_t.viewport(T.copy(K)),V.length>0&&jo(V,G,j),ht.length>0&&jo(ht,G,j),wt.length>0&&jo(wt,G,j),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Zi(P,G,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Wn(1,1,{generateMipmaps:!0,type:St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float")?Ma:Ai,minFilter:pi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const ht=p.state.transmissionRenderTarget[K.id],wt=K.viewport||T;ht.setSize(wt.z*y.transmissionResolutionScale,wt.w*y.transmissionResolutionScale);const kt=y.getRenderTarget(),Et=y.getActiveCubeFace(),Wt=y.getActiveMipmapLevel();y.setRenderTarget(ht),y.getClearColor(N),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),Yt&&It.render(j);const qt=y.toneMapping;y.toneMapping=Hs;const Ot=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),mt===!0&&dt.setGlobalState(y.clippingPlanes,K),jo(P,j,K),Kt.updateMultisampleRenderTarget(ht),Kt.updateRenderTargetMipmap(ht),St.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let we=0,qe=G.length;we<qe;we++){const Re=G[we],Ee=Re.object,Ht=Re.geometry,Oe=Re.material,ue=Re.group;if(Oe.side===Ne&&Ee.layers.test(K.layers)){const Yn=Oe.side;Oe.side=Vn,Oe.needsUpdate=!0,Sf(Ee,j,K,Ht,Oe,ue),Oe.side=Yn,Oe.needsUpdate=!0,se=!0}}se===!0&&(Kt.updateMultisampleRenderTarget(ht),Kt.updateRenderTargetMipmap(ht))}y.setRenderTarget(kt,Et,Wt),y.setClearColor(N,H),Ot!==void 0&&(K.viewport=Ot),y.toneMapping=qt}function jo(P,G,j){const K=G.isScene===!0?G.overrideMaterial:null;for(let V=0,ht=P.length;V<ht;V++){const wt=P[V],kt=wt.object,Et=wt.geometry,Wt=wt.group;let qt=wt.material;qt.allowOverride===!0&&K!==null&&(qt=K),kt.layers.test(j.layers)&&Sf(kt,G,j,Et,qt,Wt)}}function Sf(P,G,j,K,V,ht){P.onBeforeRender(y,G,j,K,V,ht),P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),V.onBeforeRender(y,G,j,K,P,ht),V.transparent===!0&&V.side===Ne&&V.forceSinglePass===!1?(V.side=Vn,V.needsUpdate=!0,y.renderBufferDirect(j,G,K,V,P,ht),V.side=$i,V.needsUpdate=!0,y.renderBufferDirect(j,G,K,V,P,ht),V.side=Ne):y.renderBufferDirect(j,G,K,V,P,ht),P.onAfterRender(y,G,j,K,V,ht)}function Ko(P,G,j){G.isScene!==!0&&(G=Mt);const K=Rt.get(P),V=p.state.lights,ht=p.state.shadowsArray,wt=V.state.version,kt=et.getParameters(P,V.state,ht,G,j),Et=et.getProgramCacheKey(kt);let Wt=K.programs;K.environment=P.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(P.isMeshStandardMaterial?Fe:Ke).get(P.envMap||K.environment),K.envMapRotation=K.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,Wt===void 0&&(P.addEventListener("dispose",st),Wt=new Map,K.programs=Wt);let qt=Wt.get(Et);if(qt!==void 0){if(K.currentProgram===qt&&K.lightsStateVersion===wt)return Tf(P,kt),qt}else kt.uniforms=et.getUniforms(P),P.onBeforeCompile(kt,y),qt=et.acquireProgram(kt,Et),Wt.set(Et,qt),K.uniforms=kt.uniforms;const Ot=K.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ot.clippingPlanes=dt.uniform),Tf(P,kt),K.needsLights=pg(P),K.lightsStateVersion=wt,K.needsLights&&(Ot.ambientLightColor.value=V.state.ambient,Ot.lightProbe.value=V.state.probe,Ot.directionalLights.value=V.state.directional,Ot.directionalLightShadows.value=V.state.directionalShadow,Ot.spotLights.value=V.state.spot,Ot.spotLightShadows.value=V.state.spotShadow,Ot.rectAreaLights.value=V.state.rectArea,Ot.ltc_1.value=V.state.rectAreaLTC1,Ot.ltc_2.value=V.state.rectAreaLTC2,Ot.pointLights.value=V.state.point,Ot.pointLightShadows.value=V.state.pointShadow,Ot.hemisphereLights.value=V.state.hemi,Ot.directionalShadowMap.value=V.state.directionalShadowMap,Ot.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ot.spotShadowMap.value=V.state.spotShadowMap,Ot.spotLightMatrix.value=V.state.spotLightMatrix,Ot.spotLightMap.value=V.state.spotLightMap,Ot.pointShadowMap.value=V.state.pointShadowMap,Ot.pointShadowMatrix.value=V.state.pointShadowMatrix),K.currentProgram=qt,K.uniformsList=null,qt}function Ef(P){if(P.uniformsList===null){const G=P.currentProgram.getUniforms();P.uniformsList=Ul.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function Tf(P,G){const j=Rt.get(P);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function fg(P,G,j,K,V){G.isScene!==!0&&(G=Mt),Kt.resetTextureUnits();const ht=G.fog,wt=K.isMeshStandardMaterial?G.environment:null,kt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:xa,Et=(K.isMeshStandardMaterial?Fe:Ke).get(K.envMap||wt),Wt=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,qt=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ot=!!j.morphAttributes.position,se=!!j.morphAttributes.normal,we=!!j.morphAttributes.color;let qe=Hs;K.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(qe=y.toneMapping);const Re=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ee=Re!==void 0?Re.length:0,Ht=Rt.get(K),Oe=p.state.lights;if(mt===!0&&(X===!0||P!==M)){const Rn=P===M&&K.id===b;dt.setState(K,P,Rn)}let ue=!1;K.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Oe.state.version||Ht.outputColorSpace!==kt||V.isBatchedMesh&&Ht.batching===!1||!V.isBatchedMesh&&Ht.batching===!0||V.isBatchedMesh&&Ht.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ht.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ht.instancing===!1||!V.isInstancedMesh&&Ht.instancing===!0||V.isSkinnedMesh&&Ht.skinning===!1||!V.isSkinnedMesh&&Ht.skinning===!0||V.isInstancedMesh&&Ht.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ht.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ht.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ht.instancingMorph===!1&&V.morphTexture!==null||Ht.envMap!==Et||K.fog===!0&&Ht.fog!==ht||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==dt.numPlanes||Ht.numIntersection!==dt.numIntersection)||Ht.vertexAlphas!==Wt||Ht.vertexTangents!==qt||Ht.morphTargets!==Ot||Ht.morphNormals!==se||Ht.morphColors!==we||Ht.toneMapping!==qe||Ht.morphTargetsCount!==Ee)&&(ue=!0):(ue=!0,Ht.__version=K.version);let Yn=Ht.currentProgram;ue===!0&&(Yn=Ko(K,G,V));let Sa=!1,jn=!1,Ur=!1;const ze=Yn.getUniforms(),ri=Ht.uniforms;if(_t.useProgram(Yn.program)&&(Sa=!0,jn=!0,Ur=!0),K.id!==b&&(b=K.id,jn=!0),Sa||M!==P){_t.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ze.setValue(D,"projectionMatrix",P.projectionMatrix),ze.setValue(D,"viewMatrix",P.matrixWorldInverse);const Nn=ze.map.cameraPosition;Nn!==void 0&&Nn.setValue(D,ft.setFromMatrixPosition(P.matrixWorld)),At.logarithmicDepthBuffer&&ze.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ze.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,jn=!0,Ur=!0)}if(V.isSkinnedMesh){ze.setOptional(D,V,"bindMatrix"),ze.setOptional(D,V,"bindMatrixInverse");const Rn=V.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),ze.setValue(D,"boneTexture",Rn.boneTexture,Kt))}V.isBatchedMesh&&(ze.setOptional(D,V,"batchingTexture"),ze.setValue(D,"batchingTexture",V._matricesTexture,Kt),ze.setOptional(D,V,"batchingIdTexture"),ze.setValue(D,"batchingIdTexture",V._indirectTexture,Kt),ze.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&ze.setValue(D,"batchingColorTexture",V._colorsTexture,Kt));const oi=j.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&lt.update(V,j,Yn),(jn||Ht.receiveShadow!==V.receiveShadow)&&(Ht.receiveShadow=V.receiveShadow,ze.setValue(D,"receiveShadow",V.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ri.envMap.value=Et,ri.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(ri.envMapIntensity.value=G.environmentIntensity),jn&&(ze.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ht.needsLights&&dg(ri,Ur),ht&&K.fog===!0&&at.refreshFogUniforms(ri,ht),at.refreshMaterialUniforms(ri,K,O,U,p.state.transmissionRenderTarget[P.id]),Ul.upload(D,Ef(Ht),ri,Kt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ul.upload(D,Ef(Ht),ri,Kt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ze.setValue(D,"center",V.center),ze.setValue(D,"modelViewMatrix",V.modelViewMatrix),ze.setValue(D,"normalMatrix",V.normalMatrix),ze.setValue(D,"modelMatrix",V.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Rn=K.uniformsGroups;for(let Nn=0,Uc=Rn.length;Nn<Uc;Nn++){const Ks=Rn[Nn];Zt.update(Ks,Yn),Zt.bind(Ks,Yn)}}return Yn}function dg(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function pg(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,G,j){const K=Rt.get(P);K.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Rt.get(P.texture).__webglTexture=G,Rt.get(P.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:j,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,G){const j=Rt.get(P);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0};const mg=D.createFramebuffer();this.setRenderTarget=function(P,G=0,j=0){A=P,S=G,E=j;let K=!0,V=null,ht=!1,wt=!1;if(P){const Et=Rt.get(P);if(Et.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(D.FRAMEBUFFER,null),K=!1;else if(Et.__webglFramebuffer===void 0)Kt.setupRenderTarget(P);else if(Et.__hasExternalTextures)Kt.rebindTextures(P,Rt.get(P.texture).__webglTexture,Rt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ot=P.depthTexture;if(Et.__boundDepthTexture!==Ot){if(Ot!==null&&Rt.has(Ot)&&(P.width!==Ot.image.width||P.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(P)}}const Wt=P.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(wt=!0);const qt=Rt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(qt[G])?V=qt[G][j]:V=qt[G],ht=!0):P.samples>0&&Kt.useMultisampledRTT(P)===!1?V=Rt.get(P).__webglMultisampledFramebuffer:Array.isArray(qt)?V=qt[j]:V=qt,T.copy(P.viewport),C.copy(P.scissor),I=P.scissorTest}else T.copy(tt).multiplyScalar(O).floor(),C.copy(it).multiplyScalar(O).floor(),I=nt;if(j!==0&&(V=mg),_t.bindFramebuffer(D.FRAMEBUFFER,V)&&K&&_t.drawBuffers(P,V),_t.viewport(T),_t.scissor(C),_t.setScissorTest(I),ht){const Et=Rt.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Et.__webglTexture,j)}else if(wt){const Et=G;for(let Wt=0;Wt<P.textures.length;Wt++){const qt=Rt.get(P.textures[Wt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Wt,qt.__webglTexture,j,Et)}}else if(P!==null&&j!==0){const Et=Rt.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Et.__webglTexture,j)}b=-1},this.readRenderTargetPixels=function(P,G,j,K,V,ht,wt,kt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Rt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&wt!==void 0&&(Et=Et[wt]),Et){_t.bindFramebuffer(D.FRAMEBUFFER,Et);try{const Wt=P.textures[kt],qt=Wt.format,Ot=Wt.type;if(!At.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-K&&j>=0&&j<=P.height-V&&(P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+kt),D.readPixels(G,j,K,V,Dt.convert(qt),Dt.convert(Ot),ht))}finally{const Wt=A!==null?Rt.get(A).__webglFramebuffer:null;_t.bindFramebuffer(D.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(P,G,j,K,V,ht,wt,kt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Rt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&wt!==void 0&&(Et=Et[wt]),Et)if(G>=0&&G<=P.width-K&&j>=0&&j<=P.height-V){_t.bindFramebuffer(D.FRAMEBUFFER,Et);const Wt=P.textures[kt],qt=Wt.format,Ot=Wt.type;if(!At.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const se=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,se),D.bufferData(D.PIXEL_PACK_BUFFER,ht.byteLength,D.STREAM_READ),P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+kt),D.readPixels(G,j,K,V,Dt.convert(qt),Dt.convert(Ot),0);const we=A!==null?Rt.get(A).__webglFramebuffer:null;_t.bindFramebuffer(D.FRAMEBUFFER,we);const qe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await av(D,qe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,se),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ht),D.deleteBuffer(se),D.deleteSync(qe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,G=null,j=0){const K=Math.pow(2,-j),V=Math.floor(P.image.width*K),ht=Math.floor(P.image.height*K),wt=G!==null?G.x:0,kt=G!==null?G.y:0;Kt.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,wt,kt,V,ht),_t.unbindTexture()};const gg=D.createFramebuffer(),vg=D.createFramebuffer();this.copyTextureToTexture=function(P,G,j=null,K=null,V=0,ht=null){ht===null&&(V!==0?(Po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=V,V=0):ht=0);let wt,kt,Et,Wt,qt,Ot,se,we,qe;const Re=P.isCompressedTexture?P.mipmaps[ht]:P.image;if(j!==null)wt=j.max.x-j.min.x,kt=j.max.y-j.min.y,Et=j.isBox3?j.max.z-j.min.z:1,Wt=j.min.x,qt=j.min.y,Ot=j.isBox3?j.min.z:0;else{const oi=Math.pow(2,-V);wt=Math.floor(Re.width*oi),kt=Math.floor(Re.height*oi),P.isDataArrayTexture?Et=Re.depth:P.isData3DTexture?Et=Math.floor(Re.depth*oi):Et=1,Wt=0,qt=0,Ot=0}K!==null?(se=K.x,we=K.y,qe=K.z):(se=0,we=0,qe=0);const Ee=Dt.convert(G.format),Ht=Dt.convert(G.type);let Oe;G.isData3DTexture?(Kt.setTexture3D(G,0),Oe=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Kt.setTexture2DArray(G,0),Oe=D.TEXTURE_2D_ARRAY):(Kt.setTexture2D(G,0),Oe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);const ue=D.getParameter(D.UNPACK_ROW_LENGTH),Yn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Sa=D.getParameter(D.UNPACK_SKIP_PIXELS),jn=D.getParameter(D.UNPACK_SKIP_ROWS),Ur=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Re.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Re.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Wt),D.pixelStorei(D.UNPACK_SKIP_ROWS,qt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ot);const ze=P.isDataArrayTexture||P.isData3DTexture,ri=G.isDataArrayTexture||G.isData3DTexture;if(P.isDepthTexture){const oi=Rt.get(P),Rn=Rt.get(G),Nn=Rt.get(oi.__renderTarget),Uc=Rt.get(Rn.__renderTarget);_t.bindFramebuffer(D.READ_FRAMEBUFFER,Nn.__webglFramebuffer),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,Uc.__webglFramebuffer);for(let Ks=0;Ks<Et;Ks++)ze&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.get(P).__webglTexture,V,Ot+Ks),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.get(G).__webglTexture,ht,qe+Ks)),D.blitFramebuffer(Wt,qt,wt,kt,se,we,wt,kt,D.DEPTH_BUFFER_BIT,D.NEAREST);_t.bindFramebuffer(D.READ_FRAMEBUFFER,null),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||P.isRenderTargetTexture||Rt.has(P)){const oi=Rt.get(P),Rn=Rt.get(G);_t.bindFramebuffer(D.READ_FRAMEBUFFER,gg),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,vg);for(let Nn=0;Nn<Et;Nn++)ze?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,oi.__webglTexture,V,Ot+Nn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,oi.__webglTexture,V),ri?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rn.__webglTexture,ht,qe+Nn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Rn.__webglTexture,ht),V!==0?D.blitFramebuffer(Wt,qt,wt,kt,se,we,wt,kt,D.COLOR_BUFFER_BIT,D.NEAREST):ri?D.copyTexSubImage3D(Oe,ht,se,we,qe+Nn,Wt,qt,wt,kt):D.copyTexSubImage2D(Oe,ht,se,we,Wt,qt,wt,kt);_t.bindFramebuffer(D.READ_FRAMEBUFFER,null),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ri?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(Oe,ht,se,we,qe,wt,kt,Et,Ee,Ht,Re.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(Oe,ht,se,we,qe,wt,kt,Et,Ee,Re.data):D.texSubImage3D(Oe,ht,se,we,qe,wt,kt,Et,Ee,Ht,Re):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ht,se,we,wt,kt,Ee,Ht,Re.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ht,se,we,Re.width,Re.height,Ee,Re.data):D.texSubImage2D(D.TEXTURE_2D,ht,se,we,wt,kt,Ee,Ht,Re);D.pixelStorei(D.UNPACK_ROW_LENGTH,ue),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Yn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Sa),D.pixelStorei(D.UNPACK_SKIP_ROWS,jn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ur),ht===0&&G.generateMipmaps&&D.generateMipmap(Oe),_t.unbindTexture()},this.initRenderTarget=function(P){Rt.get(P).__webglFramebuffer===void 0&&Kt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Kt.setTextureCube(P,0):P.isData3DTexture?Kt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Kt.setTexture2DArray(P,0):Kt.setTexture2D(P,0),_t.unbindTexture()},this.resetState=function(){S=0,E=0,A=null,_t.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const pe=6378137,lr=2*Math.PI*pe,ms=Math.PI/180,sn=n=>(n+180)/360,Qe=n=>(1-Math.asinh(Math.tan(n*ms))/Math.PI)/2,_i=n=>n*360-180,bn=n=>Math.atan(Math.sinh(Math.PI*(1-2*n)))/ms,kr=n=>lr*Math.cos(n*ms),qn=n=>n-Math.round(n);function Le(n,t){const e=kr(n.lat);return[qn(sn(t.lon)-sn(n.lon))*e,t.alt-n.alt,(Qe(t.lat)-Qe(n.lat))*e]}function le(n,t,e,i){let s=n.lon+t/(pe*Math.cos(n.lat*ms))/ms;return s>180?s-=360:s<-180&&(s+=360),{lon:s,lat:Math.max(-85,Math.min(85,n.lat-i/pe/ms)),alt:n.alt+e}}const Kl=(n,t)=>Math.hypot(...Le(n,t)),$e=(n,t)=>[n[3]*t[0]+n[0]*t[3]+n[1]*t[2]-n[2]*t[1],n[3]*t[1]-n[0]*t[2]+n[1]*t[3]+n[2]*t[0],n[3]*t[2]+n[0]*t[1]-n[1]*t[0]+n[2]*t[3],n[3]*t[3]-n[0]*t[0]-n[1]*t[1]-n[2]*t[2]],Ye=(n,t)=>{const e=Math.sin(t/2);return[n[0]*e,n[1]*e,n[2]*e,Math.cos(t/2)]},qs=n=>{const t=Math.hypot(...n)||1;return[n[0]/t,n[1]/t,n[2]/t,n[3]/t]};function pa(n,t){const[e,i,s,a]=n,r=2*(i*t[2]-s*t[1]),o=2*(s*t[0]-e*t[2]),l=2*(e*t[1]-i*t[0]);return[t[0]+a*r+i*l-s*o,t[1]+a*o+s*r-e*l,t[2]+a*l+e*o-i*r]}const Ge=n=>pa(n,[0,0,-1]),Un=n=>pa(n,[1,0,0]),ws=n=>pa(n,[0,1,0]),Dn=(n,t=0)=>$e(Ye([0,1,0],-n*ms),Ye([1,0,0],t*ms)),$s=n=>{const t=Ge(n);return(Math.atan2(t[0],-t[2])/ms+360)%360};function xc(n,t,e){const i=n[0]*t[0]+n[1]*t[1]+n[2]*t[2]+n[3]*t[3]<0?-1:1;return qs([n[0]+(t[0]*i-n[0])*e,n[1]+(t[1]*i-n[1])*e,n[2]+(t[2]*i-n[2])*e,n[3]+(t[3]*i-n[3])*e])}const Du=[{id:"stunt",name:"Stunt plane",what:"rolls in a second, turns in a street",wing:4.5,nose:4.3,tail:4.1,belly:1.6,room:0,high:2500,ceiling:6e3,start:78,arcade:{stall:28,slow:36,cruise:95,full:130,boost:250,pitch:1.25,roll:3.4,turn:.6},aero:{mass:870,area:10.7,span:8,chord:1.37,ix:950,iy:1250,iz:2050,cl0:.02,cla:5.1,stall:.35,soft:.04,cd0:.028,e:.75,mdd:.7,cdw:.05,brake:0,cma:-.55,cmq:-9,most:.4,gMax:9,gMin:-8,clb:-.02,clp:-.42,clr:.08,helix:.36,pMax:6.6,spin:1.25,cnb:.07,cnr:-.12,cnp:-.02,adverse:-.006,slip:.4,prop:.05,cyb:-.6,wire:!1,damper:!1,watts:224e3*.8,still:4600,lag:.35,fade:1.8,rated:0}},{id:"cessna",name:"Cessna 172",what:"slow, kind, sees everything",wing:5.5,nose:2.6,tail:5.6,belly:1.4,room:0,high:2500,ceiling:4200,start:58,arcade:{stall:20,slow:26,cruise:62,full:78,boost:120,pitch:.95,roll:1.9,turn:.55},aero:{mass:1043,area:16.2,span:10.9,chord:1.49,ix:1285,iy:1825,iz:2667,cl0:.31,cla:5.1,stall:.295,soft:.035,cd0:.031,e:.77,mdd:.6,cdw:.05,brake:0,cma:-.89,cmq:-12.4,most:.34,gMax:3.8,gMin:-1.5,clb:-.089,clp:-.47,clr:.096,helix:.105,pMax:1.6,spin:1.1,cnb:.065,cnr:-.099,cnp:-.03,adverse:-.012,slip:.22,prop:.035,cyb:-.31,wire:!1,damper:!1,watts:119300*.78,still:2500,lag:.4,fade:1.6,rated:0}},{id:"triplane",name:"Fokker triplane",what:"1917, three wings, turns on a coin",wing:3.6,nose:1.9,tail:3.9,belly:1.6,room:0,high:2500,ceiling:6300,start:44,arcade:{stall:16,slow:22,cruise:50,full:66,boost:100,pitch:1.35,roll:2.8,turn:.75},aero:{mass:586,area:18.7,span:7.2,chord:1,ix:520,iy:640,iz:950,cl0:.25,cla:4.2,stall:.3,soft:.05,cd0:.036,e:.72,mdd:.5,cdw:.05,brake:0,cma:-.45,cmq:-9,most:.34,gMax:6,gMin:-3,clb:-.03,clp:-.4,clr:.1,helix:.26,pMax:2.8,spin:1.3,cnb:.045,cnr:-.09,cnp:-.03,adverse:-.018,slip:.4,prop:.06,cyb:-.4,wire:!1,damper:!1,watts:82e3*.74,still:2100,lag:.3,fade:.9,rated:1800}},{id:"spitfire",name:"Spitfire",what:"1942, and the wing everyone knows",wing:5.6,nose:3.3,tail:6.2,belly:1.7,room:0,high:7e3,ceiling:12500,start:105,arcade:{stall:38,slow:48,cruise:115,full:150,boost:230,pitch:1.1,roll:2.6,turn:.6},aero:{mass:3400,area:22.5,span:11.2,chord:2,ix:9500,iy:11500,iz:18500,cl0:.15,cla:4.9,stall:.32,soft:.04,cd0:.0215,e:.85,mdd:.72,cdw:.06,brake:0,cma:-.45,cmq:-10,most:.36,gMax:8,gMin:-4,clb:-.06,clp:-.4,clr:.13,helix:.135,pMax:1.9,spin:1.2,cnb:.1,cnr:-.15,cnp:-.03,adverse:-.006,slip:.25,prop:.05,cyb:-.7,wire:!1,damper:!1,watts:1178e3*.8,still:15500,lag:.5,fade:.9,rated:2500}},{id:"warthog",name:"A-10 Warthog",what:"slow, low, and built round a gun",wing:8.8,nose:8.3,tail:8,belly:2.2,room:30,high:4e3,ceiling:13500,start:140,arcade:{stall:38,slow:50,cruise:115,full:155,boost:215,pitch:1.1,roll:2.2,turn:.6},aero:{mass:14500,area:47,span:17.5,chord:2.7,ix:11e4,iy:13e4,iz:225e3,cl0:.25,cla:4.9,stall:.33,soft:.04,cd0:.038,e:.8,mdd:.58,cdw:.07,brake:.09,cma:-.7,cmq:-14,most:.36,gMax:7.3,gMin:-3,clb:-.07,clp:-.45,clr:.14,helix:.11,pMax:2.2,spin:1,cnb:.11,cnr:-.2,cnp:-.03,adverse:0,slip:.18,prop:0,cyb:-.8,wire:!1,damper:!0,dry:80600,wet:80600,lag:2.2,fade:.78,rated:0}},{id:"hornet",name:"F/A-18 Hornet",what:"two engines, afterburners, no manners",wing:5.7,nose:9.2,tail:7.9,belly:1.9,room:90,high:12200,ceiling:17500,start:235,arcade:{stall:45,slow:62,cruise:210,full:440,boost:640,pitch:1.2,roll:3.6,turn:.6},aero:{mass:15e3,area:37.2,span:11.4,chord:3.51,ix:3e4,iy:195e3,iz:218e3,cl0:.05,cla:3.6,stall:.6,soft:.07,cd0:.0205,e:.8,mdd:.9,cdw:.0235,brake:.09,cma:-.7,cmq:-7,most:.56,gMax:10,gMin:-3,clb:-.05,clp:-.36,clr:.1,helix:.13,pMax:3.9,spin:.7,cnb:.14,cnr:-.35,cnp:-.02,adverse:0,slip:.16,prop:0,cyb:-.95,wire:!0,damper:!0,dry:97900,wet:157e3,dash:.6,lag:1.1,fade:.8,rated:0}},{id:"raptor",name:"F-22 Raptor",what:"points where it likes and is there first",wing:6.8,nose:9.9,tail:9.1,belly:2.1,room:90,high:15200,ceiling:2e4,start:245,arcade:{stall:44,slow:60,cruise:230,full:500,boost:740,pitch:1.35,roll:3.8,turn:.66},aero:{mass:25500,area:78,span:13.56,chord:6.4,ix:62e3,iy:26e4,iz:31e4,cl0:.02,cla:3.5,stall:.72,soft:.09,cd0:.0145,e:.82,mdd:.92,cdw:.0155,brake:.07,cma:-.55,cmq:-5,most:.68,gMax:9.5,gMin:-3,clb:-.05,clp:-.34,clr:.1,helix:.12,pMax:4,spin:.55,cnb:.14,cnr:-.35,cnp:-.02,adverse:0,slip:.16,prop:0,cyb:-.9,wire:!0,damper:!0,dry:232e3,wet:312e3,dash:.75,lag:.9,fade:.7,rated:0}},{id:"lightning",name:"F-35 Lightning",what:"one enormous engine and a great deal of software",wing:5.4,nose:8.3,tail:7.5,belly:2,room:70,high:12200,ceiling:17e3,start:235,arcade:{stall:46,slow:64,cruise:200,full:400,boost:560,pitch:1.15,roll:3.3,turn:.58},aero:{mass:18e3,area:42.7,span:10.67,chord:4.6,ix:36e3,iy:17e4,iz:195e3,cl0:.04,cla:3.5,stall:.6,soft:.07,cd0:.021,e:.8,mdd:.9,cdw:.03,brake:.07,cma:-.65,cmq:-6,most:.56,gMax:9,gMin:-3,clb:-.05,clp:-.36,clr:.1,helix:.12,pMax:3.7,spin:.7,cnb:.14,cnr:-.35,cnp:-.02,adverse:0,slip:.16,prop:0,cyb:-.95,wire:!0,damper:!0,dry:125e3,wet:191e3,dash:.5,lag:1.2,fade:.83,rated:0}},{id:"felon",name:"Su-57 Felon",what:"very wide, very flat, dances",wing:7.05,nose:10.6,tail:9.6,belly:2.1,room:90,high:14e3,ceiling:19700,start:240,arcade:{stall:42,slow:58,cruise:220,full:470,boost:700,pitch:1.4,roll:3.5,turn:.68},aero:{mass:23500,area:78.8,span:14.1,chord:6.6,ix:75e3,iy:27e4,iz:335e3,cl0:.02,cla:3.5,stall:.78,soft:.1,cd0:.0155,e:.8,mdd:.91,cdw:.0165,brake:.07,cma:-.5,cmq:-4.8,most:.74,gMax:9.5,gMin:-3,clb:-.05,clp:-.34,clr:.1,helix:.11,pMax:3.8,spin:.5,cnb:.12,cnr:-.32,cnp:-.02,adverse:0,slip:.18,prop:0,cyb:-.9,wire:!0,damper:!0,dry:176e3,wet:284e3,dash:.7,lag:1,fade:.72,rated:0}},{id:"blackbird",name:"SR-71 Blackbird",what:"three times the speed of sound, sixteen miles up",wing:8.5,nose:19,tail:13.7,belly:2.3,room:900,high:24400,ceiling:26e3,start:300,arcade:{stall:70,slow:110,cruise:380,full:720,boost:1150,pitch:.75,roll:1.9,turn:.38},aero:{mass:5e4,area:167,span:16.9,chord:11.5,ix:33e4,iy:22e5,iz:245e4,cl0:.02,cla:2.5,stall:.42,soft:.06,cd0:.0105,e:.85,mdd:.93,cdw:.02,sleek:.95,brake:0,cma:-.32,cmq:-2.6,most:.33,gMax:3.5,gMin:-1,clb:-.05,clp:-.24,clr:.08,helix:.055,pMax:1.5,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!0,damper:!0,dry:212e3,wet:302e3,dash:.6,ram:.52,swallow:3.2,lag:1.6,fade:.87,rated:0}},{id:"darkstar",name:"Darkstar",what:"Mach 10. It was only ever in a film",wing:6.1,nose:12.3,tail:9,belly:2.2,room:1200,high:32e3,ceiling:37e3,start:320,arcade:{stall:80,slow:130,cruise:520,full:1300,boost:2600,pitch:.8,roll:2.2,turn:.36},aero:{mass:32e3,area:112,span:12.2,chord:12,ix:13e4,iy:85e4,iz:95e4,cl0:.02,cla:2.3,stall:.42,soft:.06,cd0:.0085,e:.8,mdd:.95,cdw:.017,sleek:1,brake:0,cma:-.3,cmq:-2.6,most:.33,gMax:6,gMin:-2,clb:-.05,clp:-.24,clr:.08,helix:.07,pMax:1.8,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!0,damper:!0,dry:2e5,wet:33e4,dash:.6,ram:.16,swallow:10,lag:1.4,fade:.6,rated:0}},{id:"x15",name:"X-15",what:"a rocket with a seat. Eighty-five seconds, then you glide",wing:3.4,nose:8.4,tail:7.1,belly:1.5,room:300,high:13700,ceiling:24e3,dropped:!0,start:260,arcade:{stall:95,slow:130,cruise:260,full:420,boost:2100,pitch:.95,roll:2.6,turn:.4},aero:{mass:6800,area:18.6,span:6.8,chord:3.13,ix:4950,iy:108e3,iz:111e3,cl0:0,cla:3.3,stall:.46,soft:.06,cd0:.055,e:.6,mdd:.9,cdw:.04,sleek:.9,brake:.09,cma:-.8,cmq:-10,most:.44,gMax:7.3,gMin:-3,clb:-.03,clp:-.3,clr:.05,helix:.05,pMax:2.6,spin:.7,cnb:.35,cnr:-.6,cnp:-.02,adverse:0,slip:.08,prop:0,cyb:-1.2,wire:!1,damper:!0,lag:.5,fade:1,rated:0,rocket:{push:262e3,mouth:.37,secs:85,fuel:8165,least:.3,most:4.5},jets:.5}},{id:"shuttle",name:"Space Shuttle",what:"the orbiter, with tanks it never had. Comes home like a brick",wing:11.9,nose:18.6,tail:18.7,belly:4,room:500,high:16e3,ceiling:24e3,dropped:!0,start:330,arcade:{stall:95,slow:130,cruise:260,full:450,boost:7850,pitch:.6,roll:1.3,turn:.33},aero:{mass:99e3,area:249.9,span:23.8,chord:12.06,ix:123e4,iy:94e5,iz:98e5,cl0:-.02,cla:2.6,stall:.74,soft:.07,cd0:.056,e:.75,mdd:.88,cdw:.045,sleek:.8,brake:.06,cma:-.35,cmq:-5.8,most:.68,gMax:2.5,gMin:-1,clb:-.05,clp:-.28,clr:.08,helix:.055,pMax:.9,spin:.5,cnb:.1,cnr:-.3,cnp:-.02,adverse:0,slip:.08,prop:0,cyb:-.8,wire:!0,damper:!0,lag:.8,fade:1,rated:0,rocket:{push:684e4,mouth:12.4,secs:480,fuel:7e4,least:.6,most:3},jets:.35}},{id:"skylon",name:"Skylon",what:"breathes air to Mach 5, then stops needing it",wing:12.7,nose:44,tail:39,belly:5,room:800,high:2e4,ceiling:27500,start:260,arcade:{stall:85,slow:120,cruise:320,full:700,boost:7850,pitch:.55,roll:1.2,turn:.32},aero:{mass:68e3,area:354,span:25.4,chord:14,ix:26e5,iy:65e6,iz:66e6,cl0:0,cla:2.6,stall:.5,soft:.06,cd0:.0165,e:.75,mdd:.93,cdw:.02,sleek:1,brake:0,cma:-.7,cmq:-9,most:.42,gMax:3,gMin:-1,clb:-.05,clp:-.3,clr:.08,helix:.055,pMax:.8,spin:.6,cnb:.2,cnr:-.6,cnp:-.02,adverse:0,slip:.08,prop:0,cyb:-.8,wire:!0,damper:!0,dry:12e5,wet:27e5,dash:0,ram:.09,swallow:5.2,lag:1.4,fade:.75,rated:0,rocket:{push:39e5,mouth:7,secs:235,fuel:2e5,least:.5,most:3},jets:.35}},{id:"concorde",name:"Concorde",what:"lunch over the Atlantic at Mach 2",wing:12.8,nose:33,tail:28.6,belly:4.4,room:600,high:16500,ceiling:18500,start:200,arcade:{stall:72,slow:95,cruise:220,full:360,boost:650,pitch:.55,roll:1,turn:.33},aero:{mass:12e4,area:358,span:25.6,chord:18,ix:19e5,iy:135e5,iz:15e6,cl0:0,cla:2.3,stall:.42,soft:.06,cd0:.0105,e:.8,mdd:.94,cdw:.0165,sleek:1.5,brake:0,cma:-.3,cmq:-2.4,most:.34,gMax:2.5,gMin:-.5,clb:-.05,clp:-.22,clr:.08,helix:.05,pMax:.8,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!1,damper:!0,dry:557e3,wet:677e3,ram:.36,swallow:2.05,lag:2,fade:.78,rated:0}},{id:"jumbo",name:"Boeing 747",what:"250 tonnes. Think well ahead",wing:32.2,nose:33,tail:37,belly:4.6,room:420,high:10700,ceiling:13800,start:135,arcade:{stall:52,slow:70,cruise:130,full:190,boost:260,pitch:.5,roll:.85,turn:.32},aero:{mass:25e4,area:525,span:64.4,chord:8.32,ix:23e6,iy:42e6,iz:63e6,cl0:.21,cla:4.6,stall:.33,soft:.035,cd0:.0175,e:.8,mdd:.86,cdw:.05,brake:.04,cma:-1,cmq:-21,most:.35,gMax:2.5,gMin:-.5,clb:-.13,clp:-.4,clr:.13,helix:.085,pMax:.42,spin:.9,cnb:.15,cnr:-.25,cnp:-.03,adverse:0,slip:.14,prop:0,cyb:-.95,wire:!1,damper:!0,dry:1104e3,wet:1104e3,lag:2.8,fade:.8,rated:0}},{id:"paper",name:"Paper plane",what:"one sheet, five folds, somebody very large",wing:4,nose:5.2,tail:4.8,belly:1.2,room:0,high:3e3,ceiling:9e3,start:34,arcade:{stall:12,slow:17,cruise:46,full:64,boost:120,pitch:1.25,roll:3,turn:.72},aero:{mass:200,area:27,span:8,chord:6,ix:170,iy:520,iz:650,cl0:.02,cla:2.5,stall:.5,soft:.09,cd0:.02,e:.75,mdd:.6,cdw:.1,brake:0,cma:-.2,cmq:-2.2,most:.5,gMax:5,gMin:-3,clb:-.05,clp:-.24,clr:.08,helix:.3,pMax:3.4,spin:.9,cnb:.07,cnr:-.14,cnp:-.02,adverse:0,slip:.3,prop:0,cyb:-.5,wire:!1,damper:!1,dry:640,wet:640,lag:.4,fade:.9,rated:0}}],Ho=Du[0],Ms=n=>Du.find(t=>t.id===n)??Ho,ko=9.81,Md=[[0,-.0065],[11e3,0],[2e4,.001],[32e3,.0028],[47e3,0],[51e3,-.0028],[71e3,-.002],[86e3,0]],Nl=[];{let n=288.15,t=101325;Md.forEach(([e,i],s)=>{Nl.push({h:e,l:i,t:n,p:t});const a=(Md[s+1]?.[0]??e)-e;t*=i?(1+i*a/n)**(-ko/(287.05*i)):Math.exp(-ko*a/(287.05*n)),n+=i*a})}function tn(n){const t=Math.max(-500,Math.min(4e5,n));let e=0;for(;e+1<Nl.length&&t>=Nl[e+1].h;)e++;const i=Nl[e],s=t-i.h,a=i.t+i.l*s,r=i.p*(i.l?(a/i.t)**(-ko/(287.05*i.l)):Math.exp(e===7?-s/5900:-ko*s/(287.05*a)));return{rho:r/(287.05*a),sound:Math.sqrt(1.4*287.05*a),p:r}}const Uu=(n,t,e)=>t*e*e/1.4+.5*t*n*n,Go=(n,t)=>ko*(pe/(pe+n))**2-t*t/(pe+n),Ln=.8,U0=5500,Zl=9500,dh=[8e3,14e3],Nu=()=>({lit:1,out:!1,burn:0,fuel:1,dry:!1}),Cm=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-.016666666666666666/i));function Pm(n,t,e){t<U0?n.out=!0:t>Zl*1.2&&(n.out=!1),n.lit=Cm(n.lit,n.out?0:1,e,n.out?.4:1.6)}const yM=120;function km(n,t,e,i,s=1){n.fuel<=0&&(n.dry=!0),n.dry&&(!e&&n.fuel>.1||n.fuel>=1)&&(n.dry=!1);const a=e>0&&!n.dry&&s>0;n.burn=Cm(n.burn,a?t.least+(1-t.least)*Math.min(1,e):0,i,.25),!a&&n.burn<.004&&(n.burn=0),n.fuel=a?Math.max(0,n.fuel-n.burn*i/t.secs):n.burn>.05?n.fuel:Math.min(1,n.fuel+i/yM)}function wM(n,t,e,i,s,a){if(!n.rocket)return 0;if(!n.wet)return t<.1?0:t;const r=a?1.15:1;return t>Ln&&(Uu(e,i,s)<MM*r||e/s>(n.swallow??1.75)/r)?(t-Ln)/(1-Ln):0}const MM=15e3,Jl=(n,t,e)=>Math.max(0,Math.min(1,(4e5-n-(t>0?t*t/2/Math.max(2.5,Go(n,e)):0))/8e4))*Math.max(0,Math.min(1,(7950-e)/120)),N0=22,De=60,de=1/De,Lo=9.81,_M={pitch:0,roll:0,yaw:0,throttle:.6,boost:!1,brake:!1},bM=Ho.arcade,SM=.5,EM=1.25,_d=.93,TM=.6,bd=15,AM=5,Lm=(n,t,e=bM.cruise)=>{const i=Ge(t);return{at:{...n},q:[...t],v:[i[0]*e,i[1]*e,i[2]*e],w:[0,0,0],down:!1,tick:0}},ba=n=>Math.hypot(...n.v),ph=.8,RM=1.08,mh=[.94,1.08],CM=2500,PM=7,kM=4.4;function LM(n,t,e,i,s){const a=i.aero.rocket,r=n.at.alt;if(!a&&r<i.ceiling*ph&&(n.hold!==void 0&&n.hold<1&&(n.hold=1),!n.e||n.e.lit>.999&&!n.e.out))return null;const o=e.ground(n.at.lon,n.at.lat),l=Math.max(0,(o>-1/0?o:0)+CM-i.ceiling);n.over=n.over===void 0?l:n.over+(l-n.over)*(1-Math.exp(-de/10));const c=i.ceiling+n.over,h=n.e??=Nu(),u=tn(r).rho/tn(c).rho,f=Math.max(0,Math.min(1,(r/c-ph)/(RM-ph))),d=f*f*(3-2*f),g=u*(s/i.arcade.full)**2,v=1-d*(1-Math.min(1,g));n.hold=v,i.aero.wet&&Pm(h,r>c*1.2?0:r<c?Zl*2:Zl,de),a&&km(h,a,t.boost?1:0,de,Jl(r,n.v[1],Math.hypot(n.v[0],n.v[2])));const m=Math.max(0,Math.min(1,(mh[1]-r/c)/(mh[1]-mh[0])))*h.lit;return{hold:v,high:f>0,bends:d>0?g*PM*Lo/(d*d):1/0,engine:m,drag:a?Math.min(1,u):Math.max(.25,Math.min(1,u)),rocket:a&&h.burn?Math.min(a.most*Lo,h.burn*a.push/(i.aero.mass+a.fuel*h.fuel))*Jl(r,n.v[1],Math.hypot(n.v[0],n.v[2])):0}}function IM(n,t,e,i=Ho){const s=i.arcade,a=i.arcade.pitch,r=i.arcade.roll,o=i.arcade.turn;if(n.tick++,n.down)return[];const l=[];let c=ba(n),h=Ge(n.q);const u=ws(n.q),f=Un(n.q),d=LM(n,t,e,i,c),g=d?d.hold:1,v=i.aero.jets??0,m=Math.max(.15,Math.min(1,(c-s.slow/3)/(s.slow*(2/3))))*(g<1?Math.max(v?.35:.2,g):1),p=Math.atan2(-f[1],u[1]);let w;const x=Math.abs(t.roll)>((n.spin??0)>.5?TM:_d);x?w=Math.sign(t.roll)*r:Math.abs(p)<2&&Math.abs(h[1])<.94?w=Math.max(-r*.7647,Math.min(r*.7647,(t.roll*EM/_d*(1-(n.spin??0))-p)*(t.roll?3.2:2.6))):w=t.roll*r;const y=[t.pitch*a,w,t.yaw*SM],_=1-Math.exp(-de*9);for(let T=0;T<3;T++)n.w[T]+=(y[T]*m-n.w[T])*_;if(g<1&&!v&&(n.w[1]+=Math.sin(n.tick/41)*1.1*g*(1-g)*de*9),n.q=$e(n.q,$e($e(Ye([1,0,0],n.w[0]*de),Ye([0,0,1],-n.w[1]*de)),Ye([0,1,0],-n.w[2]*de))),n.spin=(n.spin??0)+((x?1:0)-(n.spin??0))*(x?.35:1-Math.exp(-de*2)),n.q=qs($e(Ye([0,1,0],f[1]*o*(1-n.spin)*m*g*de*Math.sqrt(Math.max(0,1-h[1]*h[1]))),n.q)),c<s.stall){h=Ge(n.q);const T=Math.hypot(h[0],h[2]);T>.05&&(n.q=qs($e(Ye([h[2]/T,0,-h[0]/T],(s.stall-c)/s.stall*1.4*de*T),n.q)))}h=Ge(n.q);const S=s.slow+(s.full-s.slow)*t.throttle,E=t.brake?s.stall*.93:t.boost&&!i.aero.rocket?s.boost:S;if(d)return DM(n,t,i,d,c,h,E,m),F0(n,le(n.at,n.v[0]*de,n.v[1]*de,n.v[2]*de),e,i,l,!1)||O0(n,e,i,l,!1),l;c=Math.max(4,c+((E-c)*(t.brake?.9:t.boost?.55:.32)-Lo*h[1])*de);const A=1-Math.exp(-de*5*m);let b=[n.v[0]/c,n.v[1]/c,n.v[2]/c];b=[b[0]+(h[0]-b[0])*A,b[1]+(h[1]-b[1])*A,b[2]+(h[2]-b[2])*A];const M=Math.hypot(...b)||1;return n.v=[b[0]/M*c,b[1]/M*c,b[2]/M*c],F0(n,le(n.at,n.v[0]*de,n.v[1]*de,n.v[2]*de),e,i,l,!1)||O0(n,e,i,l,!1),l}function DM(n,t,e,i,s,a,r,o){const l=i.hold,c=e.aero.jets??0,h=e.aero.rocket?e.aero.wet?r:r*Math.min(4,Math.sqrt(tn(0).rho/tn(n.at.alt).rho)):e.arcade.slow+(r-e.arcade.slow)*i.engine,u=t.brake?.9:t.boost&&!e.aero.rocket?.55:.32;let f=(h-s)*u;f*=f>0?i.engine:e.aero.rocket||t.brake?i.drag:i.drag*(.06+.94*i.engine),e.aero.rocket&&(f=Math.max(-N0*1.5-.03*Math.max(0,-n.v[1]),f)*(f<0?1-.9*(n.e?.burn??0):1)),e.aero.rocket&&!e.aero.wet&&(f=Math.min(f,0)-Lo/kM*i.drag*(1-(n.e?.burn??0)));const d=Go(n.at.alt,Math.hypot(n.v[0],n.v[2])),g=Math.max(4,s),v=1-Math.exp(-de*5*o*l),m=Math.max(4,s+(f-Lo*a[1]*l)*de);let p=[n.v[0]/g,n.v[1]/g,n.v[2]/g];const w=Math.min(v,i.bends*de/Math.max(1,Math.hypot(a[0]-p[0],a[1]-p[1],a[2]-p[2])*g));p=[p[0]+(a[0]-p[0])*w,p[1]+(a[1]-p[1])*w,p[2]+(a[2]-p[2])*w];const x=Math.hypot(...p)||1,y=i.rocket*Math.max(0,Math.min(1,(e.arcade.boost-s)/(e.arcade.boost*.04)))*de,_=Math.hypot(n.v[0],n.v[2]),S=1-n.v[1]/(pe+n.at.alt)*de-(t.brake&&c?N0*Math.min(1,_/400)*(1-l)*de/Math.max(1,_):0);n.v=[(p[0]/x*m+a[0]*y)*S,p[1]/x*m+a[1]*y-d*(1-l)*de,(p[2]/x*m+a[2]*y)*S];const E=ba(n)||1,A=[n.v[0]/E,n.v[1]/E,n.v[2]/E],b=[a[1]*A[2]-a[2]*A[1],a[2]*A[0]-a[0]*A[2],a[0]*A[1]-a[1]*A[0]],M=Math.hypot(...b),T=Math.atan2(M,a[0]*A[0]+a[1]*A[1]+a[2]*A[2])*(c?4*l*(1-l):.7*(1-l))*de;if(M>1e-4&&(n.q=qs($e(Ye([b[0]/M,b[1]/M,b[2]/M],T),n.q))),!t.pitch&&i.high&&!e.aero.rocket&&a[1]<0&&l>.5){const C=Math.hypot(a[0],a[2]);C>.1&&(n.q=qs($e(Ye([-a[2]/C,0,a[0]/C],Math.min(.3,-a[1])*(l-.5)*2*Math.min(1,(1-l)*20)*de),n.q)))}}function F0(n,t,e,i,s,a){const r=e.ground(n.at.lon,n.at.lat),o=e.ground(t.lon,t.lat),l=Ge(n.q);if(n.at=t,!(o>-1/0&&t.alt<o+i.belly))return!1;const c=r>-1/0?(o-r)/de:0,h=c-n.v[1],u=Math.hypot(l[0],l[2])||1,f=Un(n.q),d=ws(n.q);return h>(a?AM:bd)||a&&(d[1]<.8||c>12)?(n.down=!0,n.at.alt=Math.max(t.alt,o),s.push({type:"crash",into:"ground"}),!0):(n.at.alt=o+i.belly,n.v[1]=Math.max(n.v[1],Math.min(c,bd)),a?(n.v[0]*=.9996,n.v[2]*=.9996,n.w[1]=-Math.atan2(-f[1],d[1])*4,l[1]<0&&(n.w[0]=Math.max(n.w[0],0),n.q=qs($e(Ye([-l[2]/u,0,l[0]/u],Math.min(1.2*de,-l[1])),n.q)))):(n.v[0]*=.998,n.v[2]*=.998,l[1]<.02&&(n.q=qs($e(Ye([-l[2]/u,0,l[0]/u],1.2*de),n.q)))),s.push({type:"skim"}),!1)}function O0(n,t,e,i,s){const a=t.strike?.(n.at,Un(n.q),Ge(n.q));if(a){if(a.kind==="landmark"){n.down=!0,i.push({type:"crash",into:"landmark",name:a.name});return}if(i.push({type:"smash",strike:a}),s){n.down=!0,i.push({type:"crash",into:"building"});return}for(let r=0;r<3;r++)n.v[r]*=.93;n.w[1]+=(n.tick&1?1:-1)*e.arcade.roll*(.7/3.4)}}const UM=1e5,NM=8e4;function FM(n,t){const e=t.aero,i=n.e,s=n.at.alt;return e.rocket?i?.dry?{text:`Tanks empty: ${e.wet&&!i.out?"on the jets":"glide"}`,bad:!1}:null:i?.out&&e.wet?{text:"Flame-out: go lower",bad:!0}:n.real?s>t.ceiling*1.02||s>t.ceiling*.75&&n.real.aoa>e.stall*.68?{text:"Thin air",bad:!1}:null:(n.hold??1)<.72?{text:"Thin air",bad:!1}:null}const OM=n=>Math.min(1,(tn(n).rho/.0147)**.4),zM=n=>Math.max(0,Math.min(1,1-(tn(n).p/101325)**.25)),BM=n=>{const t=ba(n);return t<900?0:Math.max(0,Math.min(1,(Math.sqrt(tn(n.at.alt).rho)*t**3-4e8)/16e8))},Im=9.81,z0=4,Xe=1/De/z0,Ce=(n,t,e)=>Math.max(t,Math.min(e,n)),Fu=(n,t)=>1/(1+Math.exp((n.stall-Math.abs(t))/n.soft*2.2));function yc(n,t){if(t<=1)return n.cla;const e=n.cla*Math.sqrt(t*t-1)/4;return n.cla/(1+e**4)**.25}const Ou=n=>1.4*Ce((n-3)/5,0,1);function po(n,t,e){const i=yc(n,e),s=Ou(e),a=t-n.cl0;return s?Math.sign(a)*(Math.sqrt(i*i+4*s*Math.abs(a))-i)/(2*s):a/i}const HM=(n,t,e=0)=>{const i=Fu(n,t);return(1-i)*(n.cl0+yc(n,e)*t+Ou(e)*t*Math.abs(t))+i*1.8*Math.sin(t)*Math.cos(t)},GM=.7;function zu(n,t,e=0){const i=Fu(n,t),s=yc(n,e),a=n.cl0+s*t,r=1/(Math.PI*n.e*(n.span*n.span/n.area)),o=r+Math.max(0,GM/s-r)*Ce((e-1)/.6,0,1),l=Ce((e-n.mdd)/.16,0,1);return n.cd0+(1-i)*(o*a*a+Ou(e)*Math.abs(t)**3)+i*1.8*Math.sin(t)**2+n.cdw*l*l*(3-2*l)*(e>1.2?(1.2/e)**(n.sleek??1):1)}const gh=tn(11e3).rho,Sd=.117;function Ql(n,t,e,i,s){if(n.watts){const m=Math.min(1,i/tn(n.rated).rho),p=n.rated?m**n.fade:Math.max(0,m-Sd)/(1-Sd),w=n.watts/n.still;return t*(n.rated?p:p**n.fade)*n.watts/(Math.max(0,e)**4+w**4)**.25}if(!n.dry)return 0;const a=Math.min(1,i/tn(n.rated).rho)**n.fade*Math.min(1,i/gh)**Math.max(0,1-n.fade),r=Uu(e,i,s),o=Ce((r-U0)/(Zl-U0),0,1),l=e/s,c=n.dry,h=n.wet,u=h>c,f=Ce((r-dh[0])/(dh[1]-dh[0]),0,1),d=1+(n.dash??0)*(n.ram?1:Math.min(1,i/gh)**1.5)*Ce((l-.6)/.3,0,1)*Ce((t-Ln)/(1-Ln),0,1),g=o*d*(u?t<=Ln?t/Ln*c:c+(t-Ln)/(1-Ln)*(h-c)*f:t*c);if(n.ram)return g*a*(1+n.ram*Math.min(1,gh/i)**.3*Math.min(l,n.swallow)**2)*(1-Ce((l-n.swallow)/.25,0,.9));const v=Math.min(l,2.05);return g*a*(u?(1-.25*v+.22*v*v)*(1-Ce((l-1.75)/.3,0,.9)):Math.max(.35,1-.75*l+.25*l*l))}const Bu=(n,t=1)=>n.mass+(n.rocket?.fuel??0)*t,VM=(n,t,e,i)=>n.rocket&&t?Math.min(t*(n.rocket.push-n.rocket.mouth*i),n.rocket.most*Im*Bu(n,e)):0;function Dm(n,t,e){const i=n.aero,{rho:s,sound:a}=tn(t),r=.5*s*e*e*i.area,o=Ce(po(i,Bu(i)*Go(t,e)/r,e/a),-.1,i.stall*.85),l=r*zu(i,o,e/a);if(!i.wet&&!i.watts)return{aoa:o,throttle:1};let c=0,h=1;for(let u=0;u<24;u++){const f=(c+h)/2;Ql(i,f,e,s,a)<l?c=f:h=f}return{aoa:o,throttle:h}}function tc(n,t){const e=n.aero,{rho:i,sound:s}=tn(t);let a=0;for(let r=20;r<3600;r+=r<1e3?1:5){const o=.5*i*r*r*e.area,l=po(e,e.mass*Go(t,r)/o,r/s);l<e.stall*.9&&Ql(e,1,r,i,s)>=o*zu(e,l,r/s)&&(a=r)}return a}const WM=(n,t)=>t<2e3||!n.aero.wet&&!n.aero.watts?n.start:Math.max(n.start*.9,Math.min(tc(n,t)*.93,n.start*Math.sqrt(tn(0).rho/tn(t).rho)));function Um(n,t,e,i=n.start){const s=Ge(e),a=Dm(n,t.alt,i);return{at:{...t},q:$e(e,Ye([1,0,0],a.aoa)),v:[s[0]*i,s[1]*i,s[2]*i],w:[0,0,0],down:!1,tick:0,e:Nu(),real:{power:a.throttle,trim:a.aoa,feet:0,s:[0,0,0],g:1,aoa:a.aoa,slip:0,mach:i/tn(t.alt).sound,stalled:0}}}const qM=.12,$M=2;function XM(n,t,e,i=Ho){if(n.tick++,n.down)return[];const s=i.aero,a=n.real??=Um(i,n.at,n.q).real,r=n.e??=Nu(),o=Ce(t.throttle,0,1);a.power+=(o-a.power)*(1-Math.exp(-1/De/s.lag));const l=1-Math.exp(-1/De/.09);a.s[0]+=(Ce(t.pitch,-1,1)-a.s[0])*l,a.s[1]+=(Ce(t.roll,-1,1)-a.s[1])*l,a.s[2]+=(Ce(t.yaw,-1,1)-a.s[2])*l;const{rho:c,sound:h,p:u}=tn(n.at.alt),f=s.span/2,d=Math.hypot(...n.v),g=Go(n.at.alt,Math.hypot(n.v[0],n.v[2])),v=Bu(s,r.fuel),m=v*Math.max(.02,g);s.wet&&Pm(r,Uu(d,c,h),1/De),s.rocket&&km(r,s.rocket,wM(s,a.power,d,c,h,r.burn>0),1/De,Jl(n.at.alt,n.v[1],Math.hypot(n.v[0],n.v[2])));const p=VM(s,r.burn,r.fuel,u)*(r.burn?Jl(n.at.alt,n.v[1],Math.hypot(n.v[0],n.v[2])):1),w=yc(s,d/h),x=s.jets?Ce(1-.5*c*d*d/1500,0,1):0;let y=0;const _=t.pitch===0,S=Math.abs(t.pitch)<=.02;s.prop&&!a.feet&&(a.feet=Ql(s,a.power,Math.hypot(...n.v),c,h)/(.5*c*Math.max(400,n.v[0]**2+n.v[1]**2+n.v[2]**2)*s.area));for(let b=0;b<z0;b++){const M=Ge(n.q),T=Un(n.q),C=ws(n.q),I=Nt=>n.v[0]*Nt[0]+n.v[1]*Nt[1]+n.v[2]*Nt[2],N=I(M),H=I(T),F=-I(C),U=Math.max(6,Math.hypot(...n.v)),O=Math.atan2(F,N),Y=Math.asin(Ce(H/U,-1,1)),J=U/h,tt=.5*c*U*U,it=tt*s.area,nt=Fu(s,O),[ut,mt,X]=n.w,Z=f/U,ft=Ce(Math.abs(mt)/(.35*Math.min(s.pMax,s.helix/Z)),0,1),Lt=T[1]*T[1]+C[1]*C[1],Mt=C[1]/(Math.sqrt(Lt)||1),Yt=Ce((Mt-.3)/.25,0,1),Se=C[1]+(1-ft)*(Mt>.3?Yt*T[1]*T[1]/C[1]:0);a.trim+=(Ce(po(s,Se*m/it,J),-s.stall*.7,s.stall*.85)-a.trim)*(1-Math.exp(-Xe/.07));const D=Math.max(a.trim+.02,Math.min(s.most,po(s,s.gMax*m/it,J))),ce=Math.min(a.trim-.02,Math.max(-s.stall*.8,po(s,s.gMin*m/it,J)));let St=_?a.trim:a.s[0]>0?a.trim+(D-a.trim)*a.s[0]:a.trim+(a.trim-ce)*a.s[0];const At=[n.v[0]/U,n.v[1]/U,n.v[2]/U],_t=_?1:1-Math.min(1,Math.abs(a.s[0])*25);let xe=0;if(!a.to||!S){a.go=ut;const Nt=Math.cos(a.trim),Bt=Math.sin(a.trim);a.to=[M[0]*Nt-C[0]*Bt,M[1]*Nt-C[1]*Bt,M[2]*Nt-C[2]*Bt]}else{const Nt=(a.go??0)*Xe,Bt=a.to;a.go=_?(a.go??0)*Math.exp(-Xe/qM):0;const Xn=Bt;if(Math.abs(Nt)>1e-7){const Ri=Bt[0]*M[0]+Bt[1]*M[1]+Bt[2]*M[2],Ki=Bt[0]*C[0]+Bt[1]*C[1]+Bt[2]*C[2];a.to=[Bt[0]+(C[0]*Ri-M[0]*Ki)*Nt,Bt[1]+(C[1]*Ri-M[1]*Ki)*Nt,Bt[2]+(C[2]*Ri-M[2]*Ki)*Nt];const Zi=Math.hypot(...a.to);a.to=[a.to[0]/Zi,a.to[1]/Zi,a.to[2]/Zi]}const We=a.to,Yo=Math.hypot(We[0],We[2]),ji=Math.hypot(At[0],At[2]);if(Yo>.03&&ji>.03){const Ri=Math.atan2(We[2]*At[0]-We[0]*At[2],We[0]*At[0]+We[2]*At[2])*(1-ft)*(1-Math.exp(-Xe*12)),Ki=Math.cos(Ri),Zi=Math.sin(Ri);a.to=[We[0]*Ki+We[2]*Zi,We[1],We[2]*Ki-We[0]*Zi]}_&&(xe=$M*(ut-((a.to[0]-Xn[0])*C[0]+(a.to[1]-Xn[1])*C[1]+(a.to[2]-Xn[2])*C[2])/Xe)/Math.max(.3,Math.sqrt(-s.cma*it*s.chord/s.iy)))}const Rt=(a.to[0]-At[0])*C[0]+(a.to[1]-At[1])*C[1]+(a.to[2]-At[2])*C[2]-xe,Kt=Ce(St+Rt*_t,Math.max(ce,-s.stall*.8),Math.min(D,s.stall*.9));if(_t>0){if(_t===1&&Math.abs(St+Rt-Kt)>.01){const Nt=1-Math.exp(-Xe*.25);a.to=[a.to[0]+(At[0]-a.to[0])*Nt,a.to[1]+(At[1]-a.to[1])*Nt,a.to[2]+(At[2]-a.to[2])*Nt]}St=Kt}_&&(a.s[0]=Ce(St>a.trim?(St-a.trim)/(D-a.trim):(St-a.trim)/(a.trim-ce),-1,1));const Ke=(s.cl0+w*St)*it/m-1,Fe=s.cmq*s.chord/(2*U)*Ke*g/U/s.cma,k=HM(s,O,J),R=zu(s,O,J)+(t.brake?s.brake:0)+.6*Math.sin(Y)**2,W=Ql(s,a.power,N,c,h)*(s.wet?r.lit:1)+p;a.feet+=(W/it-a.feet)*(1-Math.exp(-Xe/2.5));const et=Math.cos(O),at=Math.sin(O),Q=it*(k*at-R*et)+W,Ut=it*s.cyb*Math.sin(Y),dt=it*(k*et+R*at);y+=dt/(v*Im)/z0;for(let Nt=0;Nt<3;Nt++)n.v[Nt]+=(Q*M[Nt]+Ut*T[Nt]+dt*C[Nt])/v*Xe;n.v[1]-=g*Xe;const Pt=1-n.v[1]/(pe+n.at.alt)*Xe-(x&&t.brake?N0*x*Math.min(1,U/400)*Xe/U:0);n.v[0]*=Pt,n.v[2]*=Pt;const It=s.chord/(2*U),lt=1-.75*nt,yt=Math.min(s.helix,s.pMax*Z),zt=.7*Math.sqrt(-s.cma*it*s.chord*s.iy)*(1-nt),Dt=it*s.chord*s.cma*(Math.sin(O)-Math.sin(St+(O>s.stall?0:Fe)))+zt*((dt*et+Q*at)/v-g*(C[1]*et+M[1]*at))/U,vt=-it*s.chord*s.cmq*It+zt,Zt=it*s.span*(s.clb*Y-s.clp*yt*a.s[1]*lt+s.clr*Z*X),B=-it*s.span*s.clp*Z*(1-s.spin*nt),ct=Math.hypot(T[1],C[1])||1,pt=g*-T[1]/ct/U*(Math.abs(M[1])<.9?1-ft:0)+mt*Math.sin(Ce(O,-.3,.3)),bt=1.5*Math.sqrt(s.cnb*it*s.span*s.iz)*(1-nt*Math.min(1,3*Math.max(_?0:Math.abs(a.s[0]),Math.abs(a.s[2])))),ot=.15+.85*nt,st=Math.min(1,(i.start*1.2)**2/(U*U)),Ct=it*s.span*(s.cnb*(Math.sin(Y)+s.slip*a.s[2]*st)+(s.cnp*Z*mt+s.adverse*a.s[1]*lt)*ot-s.cnr*Z*pt)+bt*pt-it*s.span*s.prop*ot*Ce(W/it-a.feet,-.15,.35),jt=-it*s.span*s.cnr*Z+bt;if(n.w=[(ut+(Dt+(s.iz-s.ix)*mt*X)/s.iy*Xe)/(1+vt/s.iy*Xe),(mt+(Zt+(s.iy-s.iz)*ut*X)/s.ix*Xe)/(1+B/s.ix*Xe),(X+(Ct+(s.ix-s.iy)*mt*ut)/s.iz*Xe)/(1+jt/s.iz*Xe)],x){const Nt=[(_?0:a.s[0])*s.jets*.5,a.s[1]*s.jets,a.s[2]*s.jets*.5];for(let Bt=0;Bt<3;Bt++)n.w[Bt]+=Ce((Nt[Bt]-n.w[Bt])*1.6,-s.jets,s.jets)*x*Xe}for(let Nt=0;Nt<3;Nt++)n.w[Nt]=Ce(n.w[Nt],-9,9);n.q=qs($e(n.q,$e($e(Ye([1,0,0],n.w[0]*Xe),Ye([0,0,1],-n.w[1]*Xe)),Ye([0,1,0],-n.w[2]*Xe)))),a.aoa=O,a.slip=Y,a.stalled=nt,a.mach=J}a.g=y;const E=[],A=le(n.at,n.v[0]/De,n.v[1]/De,n.v[2]/De);return F0(n,A,e,i,E,!0)||O0(n,e,i,E,!0),E}const Ci=(n,t,e,i=1300)=>({name:"a pair of 20 mm cannon it never had",rpm:i,spin:0,speed:860,drag:6e-4,spread:4,bite:.42,kick:0,at:[[n,t,e],[-n,t,e]],meet:350}),Ed={hornet:{name:"M61 Vulcan, 20 mm",rpm:6e3,spin:.3,speed:1050,drag:45e-5,spread:4,bite:.32,kick:17e3,at:[[0,.45,-8.3]]},raptor:{name:"M61A2 Vulcan, 20 mm",rpm:6600,spin:.25,speed:1050,drag:45e-5,spread:4,bite:.32,kick:18500,at:[[1.35,.5,-3.2]]},lightning:{name:"GAU-22 Equalizer, 25 mm",rpm:3300,spin:.4,speed:1040,drag:35e-5,spread:4,bite:.55,kick:15e3,at:[[-1.15,.55,-3.4]]},felon:{name:"GSh-30-1, 30 mm",rpm:1650,spin:0,speed:880,drag:32e-5,spread:4.5,bite:.8,kick:2e4,at:[[1.05,.35,-5.4]]},warthog:{name:"GAU-8 Avenger, 30 mm",rpm:3900,spin:.55,speed:1010,drag:18e-5,spread:5,bite:1,kick:45e3,at:[[-.1,-.5,-8.6]]},spitfire:{name:"two Hispano 20 mm cannon",rpm:1300,spin:0,speed:860,drag:6e-4,spread:4,bite:.32,kick:0,at:[[2.35,-.2,-1.6],[-2.35,-.2,-1.6]],meet:230},triplane:{name:"two LMG 08/15 machine guns, 7.92 mm",rpm:900,spin:0,speed:820,drag:.0011,spread:6,bite:.12,kick:0,at:[[.13,.5,-1.4],[-.13,.5,-1.4]]},stunt:Ci(1.6,-.35,-1.6),cessna:Ci(2.2,.75,-.8),jumbo:Ci(6,-3,-14),concorde:Ci(3,-1.4,-12),blackbird:Ci(1.6,-.3,-14),darkstar:Ci(1.1,-.3,-8),x15:Ci(.9,-.5,-6),shuttle:Ci(1.4,-.4,-16),skylon:Ci(2.4,-1.5,-34),paper:Ci(.8,.1,-3)},Hu=n=>Ed[n]??Ed.stunt,Td=9.81,YM=4;class jM{constructor(t){this.gun=t}turning=0;owed=0;turn=0;rng=625341585;suit(t){this.gun=t,this.turning=this.owed=0}draw(){this.rng=this.rng+1831565813|0;let t=Math.imul(this.rng^this.rng>>>15,1|this.rng);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}pull(t,e,i,s,a){const r=this.gun,o=this.turning;if(this.turning=t?r.spin?Math.min(1,o+e/r.spin):1:r.spin?Math.max(0,o-e/(r.spin*2)):0,!t)return this.owed=0,[];!o&&!r.spin&&(this.owed=1);const l=r.rpm/60*(o+this.turning)*.5;this.owed+=l*e;const c=Ge(s),h=Un(s),u=ws(s),f=[];for(;this.owed>=1;this.owed--){const d=r.at[this.turn++%r.at.length],g=Math.min(e,(this.owed-1)/Math.max(1,l)),v=this.draw()*Math.PI*2,m=r.spread/1794*Math.sqrt(-2*Math.log(1-this.draw()*.9999)),p=Math.cos(v)*m-(r.meet?d[0]/r.meet:0),w=Math.sin(v)*m,x=[0,0,0],y=[0,0,0];for(let _=0;_<3;_++)x[_]=a[_]+r.speed*(c[_]+h[_]*p+u[_]*w),y[_]=h[_]*d[0]+u[_]*d[1]-c[_]*d[2]+(x[_]-a[_])*g;f.push({at:le(i,...y),v:x,age:g,bite:r.bite})}return f}}function B0(n,t,e,i=1){const s=Math.hypot(...n.v),a=1/(1+e*i*s*t);n.at=le(n.at,n.v[0]*t,n.v[1]*t-Td*t*t/2,n.v[2]*t),n.v=[n.v[0]*a,(n.v[1]-Td*t)*a,n.v[2]*a],n.age+=t}function KM(n,t,e,i,s,a=1){const r=Ge(e),o={at:le(t,r[0]*12,r[1]*12,r[2]*12),v:[i[0]+r[0]*n.speed,i[1]+r[1]*n.speed,i[2]+r[2]*n.speed],age:0};let l=null;for(;o.age<3;){if(B0(o,1/90,n.drag,a),s(o.at))return{at:o.at,hit:!0};!l&&o.age>1.5&&(l=o.at)}return{at:l,hit:!1}}class ZM{constructor(t){this.apart=t}open=[];since=0;add(t){for(const e of this.open)if(this.apart(e.at,t.at)<7){e.n++,e.bite+=t.bite;const i=1/e.n;e.at={lon:e.at.lon+(t.at.lon-e.at.lon)*i,lat:e.at.lat+(t.at.lat-e.at.lat)*i,alt:e.at.alt+(t.at.alt-e.at.alt)*i};return}this.open.push({at:{...t.at},v:[...t.v],bite:t.bite,n:1})}take(t){if((this.since+=t)<.1)return[];this.since=0;const e=[];for(let i=this.open.length-1;i>=0;i--){const s=this.open[i];if(s.bite<.8&&s.n<9){this.open.length>40&&this.open.splice(i,1);continue}this.open.splice(i,1),e.push({at:s.at,v:s.v,r:JM(s.bite)})}return e}clear(){this.open.length=0}}const JM=n=>Math.max(4.5,Math.min(10,4.8*Math.cbrt(n))),ro=1.943844,Ja=3.28084,vr=1852,QM=n=>n*ro,Nm=n=>n*Ja,Fm=n=>Math.round(n).toLocaleString("en"),nn=(n,t=1)=>`${Fm(Math.round(Nm(n)/t)*t)} ft`,Fl=n=>n<900?nn(n,n<60?1:10):n<18e3?`${(n/vr).toFixed(1)} nm`:`${Fm(n/vr)} nm`,t_=15,e_=1.1,n_=.55;class i_{constructor(t){this.all=t}back=0;shown=0;from=0;t=1;still=0;get spent(){return this.back>=this.all-1e-6}tap(){this.from=this.shown,this.back=Math.min(this.all,this.back+t_),this.t=0,this.still=0}step(t,e=!0){this.t=Math.min(1,this.t+t/n_);const i=this.t*this.t*(3-2*this.t);return this.shown=this.from+(this.back-this.from)*i,this.t>=1&&(this.still+=t),this.t>=1&&this.still>=e_&&e}}class s_{constructor(t=120){this.most=t}last=-1/0;far=0;back(t,e){return this.far=t-this.last<Math.max(12,this.far*1.5)?Math.min(this.most,Math.max(e,this.far*2)):e,this.last=t,this.far}}const Fs=255,a_=5e3;function r_(n){const t=[];for(const e of n)t.length&&t.at(-1).from===e.from&&t.pop(),t.at(-1)?.dye!==e.dye&&t.push({...e});return t[0]&&(t[0].from=0),t.length>1||t[0]?.dye===Fs?t:void 0}function o_(n,t,e){let i=e;for(const s of n.ink??[]){if(s.from>t)break;i=s.dye}return i}const Ad=3,Om=1e5,l_=1e6,c_=864e3,ec=1e7,zm=20,Bm=1e3;class h_{constructor(t=10){this.hz=t}s=[];ink=[];dye=0;get n(){return this.s.length/7}get seconds(){return Math.max(0,this.n-1)/this.hz}push(t,e){this.ink.at(-1)?.dye!==this.dye&&this.ink.push({from:this.n,dye:this.dye}),this.s.push(t.lon,t.lat,t.alt,...e)}cut(t){this.s.length=Math.max(0,Math.min(this.n,t))*7,this.ink=this.ink.filter(e=>e.from<this.n)}drop(t){this.s.splice(0,Math.max(0,t)*7),this.ink=Hm(this.ink,t)}inkOf(t){let e=this.dye;for(const i of this.ink){if(i.from>t)break;e=i.dye}return e}clear(){this.s.length=0,this.ink=[]}pose(t){const e=t*7,i=this.s;return{at:{lon:i[e],lat:i[e+1],alt:i[e+2]},q:[i[e+3],i[e+4],i[e+5],i[e+6]]}}flight(){return u_(Array.from({length:this.n},(t,e)=>this.pose(e)),this.hz,this.ink)}}const Hm=(n,t)=>{const e=[];for(const i of n)i.from<=t?(e.length=0,e.push({from:0,dye:i.dye})):e.push({from:i.from-t,dye:i.dye});return e};function u_(n,t,e=[]){const i=n.length,s={hz:t,n:i,lon:new Float64Array(i),lat:new Float64Array(i),alt:new Float64Array(i),q:new Float64Array(i*4)};return n.forEach((a,r)=>{s.lon[r]=a.at.lon,s.lat[r]=a.at.lat,s.alt[r]=a.at.alt,s.q.set(a.q,r*4)}),e.length&&(s.ink=e.map(a=>({...a}))),s}const mo=n=>Math.max(0,n.n-1)/n.hz,si=(n,t)=>({at:{lon:n.lon[t],lat:n.lat[t],alt:n.alt[t]},q:[n.q[t*4],n.q[t*4+1],n.q[t*4+2],n.q[t*4+3]]});function vh(n,t,e){t=Math.max(0,Math.min(n.n-1,Math.round(t))),e=Math.max(t,Math.min(n.n-1,Math.round(e)));const i=n.ink&&Hm(n.ink,t).filter(s=>s.from<=e-t);return{...i?{ink:i}:{},hz:n.hz,n:e-t+1,lon:n.lon.slice(t,e+1),lat:n.lat.slice(t,e+1),alt:n.alt.slice(t,e+1),q:n.q.slice(t*4,(e+1)*4)}}const Gu=(n,t)=>n-360*Math.round((n-t)/360);function In(n,t){const e=Math.max(0,Math.min(n.n-1,t*n.hz)),i=Math.min(n.n-2,Math.floor(e));if(n.n<2)return si(n,0);const s=e-i,a=c=>{const h=c(i),u=c(i+1);return r(i?c(i-1):2*h-u,h,u,i+2<n.n?c(i+2):2*u-h)},r=(c,h,u,f)=>h+.5*s*(u-c+s*(2*c-5*h+4*u-f+s*(3*(h-u)+f-c))),o=n.lon[i],l=a(c=>Gu(n.lon[c],o));return{at:{lon:l>180?l-360:l<-180?l+360:l,lat:a(c=>n.lat[c]),alt:a(c=>n.alt[c])},q:xc(si(n,i).q,si(n,i+1).q,s)}}function f_(n){let t=0;for(let e=1;e<n.n;e++)t+=Kl(si(n,e-1).at,si(n,e).at);return t}class d_{b=[];int(t){let e=t<0?-t*2-1:t*2;for(;e>=128;)this.b.push(e%128|128),e=Math.floor(e/128);this.b.push(e)}}class p_{constructor(t,e=0){this.b=t,this.at=e}int(){let t=0,e=1;for(let i=0;i<8;i++){const s=this.b[this.at++];if(s===void 0)throw new Error("flight: ends too soon");if(t+=(s&127)*e,s<128)return t%2?-(t+1)/2:t/2;e*=128}throw new Error("flight: a number too long")}}function m_(n){const t=new d_,e=r_(n.ink??[]),i=n.alt.some(o=>o>Om-1);if(t.b.push(65,67,83,89,i?3:e?2:1),t.int(n.hz),t.int(n.n),i&&!e&&t.int(0),e){t.int(e.length);let o=0;for(const l of e)t.int(l.from-o),t.int(l.dye),o=l.from}const s=(o,l)=>{let c=0,h=0;for(let u=0;u<n.n;u++){const f=Math.round(o[u]*l),d=f-c;t.int(u>1?d-h:d),c=f,h=d}},a=Float64Array.from(n.lon);for(let o=1;o<n.n;o++)a[o]=Gu(a[o],a[o-1]);s(a,ec),s(n.lat,ec),s(n.alt,zm);const r=Float64Array.from(n.q);for(let o=1;o<n.n;o++){let l=0;for(let c=0;c<4;c++)l+=r[o*4+c]*r[o*4-4+c];if(l<0)for(let c=0;c<4;c++)r[o*4+c]*=-1}for(let o=0;o<4;o++){let l=0;for(let c=0;c<n.n;c++){const h=Math.round(r[c*4+o]*Bm);t.int(h-l),l=h}}return Uint8Array.from(t.b)}function g_(n){if(n[0]!==65||n[1]!==67||n[2]!==83||n[3]!==89)throw new Error("flight: not one");if(n[4]!==1&&n[4]!==2&&n[4]!==Ad)throw new Error(`flight: version ${n[4]}, this game reads ${Ad}`);const t=new p_(n,5),e=t.int(),i=t.int();if(e<1||e>60||i<2||i>c_||i*7>n.length)throw new Error("flight: rate or count");let s;if(n[4]>1){const h=t.int();if(h<(n[4]===2?1:0)||h>a_||h>i)throw new Error("flight: its ink");s=[];let u=0;for(let f=0;f<h;f++){const d=t.int(),g=t.int();if(u+=d,(f?d<1:d!==0)||u>=i||g<0||g>255)throw new Error("flight: its ink");s.push({from:u,dye:g})}h||(s=void 0)}const a=h=>{const u=new Float64Array(i);let f=0,d=0;for(let g=0;g<i;g++){const v=g>1?t.int()+d:t.int();f+=v,d=v,u[g]=f/h}return u},r=a(ec),o=a(ec),l=a(zm),c=new Float64Array(i*4);for(let h=0;h<4;h++){let u=0;for(let f=0;f<i;f++)u+=t.int(),c[f*4+h]=u/Bm}for(let h=0;h<i;h++){r[h]=Gu(r[h],0);const u=Math.hypot(c[h*4],c[h*4+1],c[h*4+2],c[h*4+3]);if(!(Math.abs(o[h])<=85.1)||!(l[h]>-1e3&&l[h]<(n[4]===3?l_:Om))||!(u>.5&&u<2))throw new Error("flight: leaves the world");for(let f=0;f<4;f++)c[h*4+f]/=u}return{hz:e,n:i,lon:r,lat:o,alt:l,q:c,...s?{ink:s}:{}}}const Hr=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],cs=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],di=n=>{const t=Math.hypot(...n)||1;return[n[0]/t,n[1]/t,n[2]/t]};function nc(n,t){n=di(n);let e=cs(n,t);Math.hypot(...e)<1e-4&&(e=cs(n,[1,0,0])),e=di(e),t=cs(e,n);const i=[e[0],t[0],-n[0],e[1],t[1],-n[1],e[2],t[2],-n[2]],s=i[0]+i[4]+i[8];if(s>0){const r=Math.sqrt(s+1)*2;return[(i[7]-i[5])/r,(i[2]-i[6])/r,(i[3]-i[1])/r,r/4]}if(i[0]>i[4]&&i[0]>i[8]){const r=Math.sqrt(1+i[0]-i[4]-i[8])*2;return[r/4,(i[1]+i[3])/r,(i[2]+i[6])/r,(i[7]-i[5])/r]}if(i[4]>i[8]){const r=Math.sqrt(1+i[4]-i[0]-i[8])*2;return[(i[1]+i[3])/r,r/4,(i[5]+i[7])/r,(i[2]-i[6])/r]}const a=Math.sqrt(1+i[8]-i[0]-i[4])*2;return[(i[2]+i[6])/a,(i[5]+i[7])/a,a/4,(i[3]-i[1])/a]}const Ol=["chase","far","nose","wing","back","ground"],v_={chase:"Behind",far:"Far behind",nose:"Nose",wing:"Wing tip",back:"Looking back",ground:"Watched go by"},x_={yaw:0,pitch:0};class H0{f=[0,0,-1];u=[0,1,0];fast=0;fresh=!0;was=null;lean=0;calm=1;right=1;size=1;cruise=95;top=250;suit(t,e,i){this.size=Math.max(.95,(t/8.4)**.85),this.cruise=e,this.top=i}reset(){this.fresh=!0}see(t,e,i,s,a=1,r=x_,o){const l=Ge(e),c=ws(e),h=o&&i>8?di(o):l,u=U=>this.fresh?1:1-Math.exp(-s*U),f=U=>{const O=Math.max(0,Math.min(1,U));return O*O*(3-2*O)},d=.6*f((Math.acos(Math.max(-1,Math.min(1,Hr(l,h))))-.07)/.25),g=di([0,1,2].map(U=>h[U]+(l[U]-h[U])*d));let v=0,m=0;if(this.was&&s>0&&!this.fresh){const U=$e([-this.was[0],-this.was[1],-this.was[2],this.was[3]],e),O=U[3]<0?-2:2;m=U[0]*O/s,v=-U[2]*O/s}this.was=[...e];const p=u(5.5);this.f=di([0,1,2].map(U=>this.f[U]+(g[U]-this.f[U])*p));const w=this.f,x=di(cs(w,this.u));this.u=cs(x,w);const y=Math.hypot(w[0],w[2]),_=y>.001?[-w[2]/y,0,w[0]/y]:x,S=cs(_,w),E=Math.atan2(Hr(c,_),Hr(c,S));this.calm+=(1-f((Math.abs(v)-.5)/.9)-this.calm)*u(Math.abs(v)>.9?12:3),this.lean+=(Math.max(-1.2,Math.min(1.2,E))*.36*(1-f((Math.abs(E)-1.35)/.6))*this.calm-this.lean)*u(3.2);const A=Math.atan2(Hr(this.u,_),Hr(this.u,S)),b=Math.abs(A)>1.4&&Math.abs(m)>.15;this.right+=((b?0:1)-this.right)*u(b?20:1.6);const M=Math.atan2(Math.sin(this.lean-A),Math.cos(this.lean-A))*u(4.5*this.right*f((y-.2)/.4)),T=this.fresh?9:2.6*s;this.fresh&&y<.2?this.u=c:this.u=pa(Ye(w,Math.max(-T,Math.min(T,M))),this.u),this.fast+=(Math.max(0,Math.min(1,(i-this.cruise+5)/(this.top-this.cruise+5)))-this.fast)*(this.fresh?1:1-Math.exp(-s*1.5)),this.fresh=!1;let C=this.f,I=di(cs(cs(this.f,this.u),this.f));if(r.yaw||r.pitch){const U=$e(Ye(I,-r.yaw),Ye(di(cs(C,I)),r.pitch));C=pa(U,C),I=pa(U,I)}const N=(19+5*this.fast)*this.size*a,H=5.2*this.size*a;return{at:le(t,-C[0]*N+I[0]*H,-C[1]*N+I[1]*H,-C[2]*N+I[2]*H),q:nc([C[0]-I[0]*.1,C[1]-I[1]*.1,C[2]-I[2]*.1],I),fov:62+16*this.fast}}}class y_{chase=new H0;cam_="chase";from=null;t=1;last=null;spot=null;side=1;held=0;swing={yaw:0,pitch:0};want={yaw:0,pitch:0};shape=[4.5,4.3,4.1];get cam(){return this.cam_}set cam(t){t!==this.cam_&&(this.last&&(this.from={off:Le(this.last.at,this.last.v.at),q:this.last.v.q,fov:this.last.v.fov},this.t=0),this.cam_=t,this.spot=null,this.ahead())}get away(){return Math.abs(this.want.yaw)+Math.abs(this.want.pitch)>.01}look(t,e){this.want.yaw+=t,this.want.pitch=Math.max(-1.3,Math.min(1.3,this.want.pitch+e))}ahead(){this.want.pitch=0,this.want.yaw=0;const t=Math.PI*2;this.swing.yaw-=Math.round(this.swing.yaw/t)*t}reset(){this.chase.reset(),this.spot=null,this.last=null,this.t=1}get inside(){return this.cam_==="nose"?this.t>.7:!!this.from&&this.t<.3&&Math.hypot(...this.from.off)<this.shape[1]*1.5}turned(t){const e=1-Math.exp(-t*14);return this.swing.yaw+=(this.want.yaw-this.swing.yaw)*e,this.swing.pitch+=(this.want.pitch-this.swing.pitch)*e,this.swing}see(t,e,i,s,a){this.turned(s);const r=Math.hypot(...i),o=this.swing,l=this.cam_,[c,h,u]=this.shape,f=(v,m,p)=>{const w=pa(e,[v,m,p]);return le(t,w[0],w[1],w[2])};let d=this.chase.see(t,e,r,s,l==="far"?2.3:1,l==="back"?{yaw:o.yaw+Math.PI,pitch:o.pitch}:o,i);const g=$e(Ye([0,1,0],-o.yaw),Ye([1,0,0],o.pitch));if(l==="nose")d={at:f(0,h*.12+.3,-h*.75),q:$e(e,g),fov:74};else if(l==="wing"){const v=[c*1.35+3,1.2+c*.2,u+c*1.1],m=di([-v[0]*.8,-v[1]*.5,-v[2]-h*1.1]);d={at:f(...v),q:$e($e(e,nc(m,[0,1,0])),g),fov:66}}else if(l==="ground"){if(this.held+=s,!this.spot||Kl(this.spot,t)>Math.max(500,r*4.2)+h*12||this.held>9){const w=Math.hypot(i[0],i[2])||1,x=Math.max(90,r*2.3),y=(14+h*3)*(this.side=-this.side);this.spot=le(t,i[0]/w*x+-i[2]/w*y,i[1]*2.3-4,i[2]/w*x+i[0]/w*y),this.held=0}const v=a(this.spot.lon,this.spot.lat);this.spot.alt<v+3&&(this.spot.alt=v+3);const m=Le(this.spot,t),p=Math.hypot(...m);d={at:this.spot,q:$e(nc(di(m),[0,1,0]),g),fov:Math.max(14,Math.min(62,Math.atan((26+h*4)/p)*360/Math.PI))}}if(this.from&&this.t<1){this.t=Math.min(1,this.t+s/.55);const v=this.t*this.t*(3-2*this.t),m=Le(t,d.at),p=this.from.off;d={at:le(t,p[0]+(m[0]-p[0])*v,p[1]+(m[1]-p[1])*v,p[2]+(m[2]-p[2])*v),q:xc(this.from.q,d.q,v),fov:this.from.fov+(d.fov-this.from.fov)*v}}return this.last={v:d,at:{...t}},d}}class w_{constructor(t,e,i=1){this.f=t,this.floor=e,this.size=i}spot=null;left=0;side=1;n=0;aim=[0,0,-1];see(t,e){const i=In(this.f,t),s=mo(this.f);if(this.left-=e,!this.spot||this.left<=0||Kl(this.spot,i.at)>900*this.size){this.n++,this.side=-this.side,this.left=3.6;const l=In(this.f,Math.min(s,t+1.7)),c=Ge(l.q),h=Math.hypot(c[0],c[2])||1,u=[26,60,34,110][this.n%4]*this.size,f=[4,22,-5,40][this.n%4]*this.size;this.spot=le(l.at,-c[2]/h*u*this.side,f,c[0]/h*u*this.side),this.spot.alt=Math.max(this.spot.alt,this.floor(this.spot.lon,this.spot.lat)+3),this.aim=[0,0,0]}const a=Math.cos(this.spot.lat*Math.PI/180)*111319.49,r=di([((i.at.lon-this.spot.lon+540)%360-180)*a,i.at.alt-this.spot.alt,-(i.at.lat-this.spot.lat)*111319.49]);this.aim=Math.hypot(...this.aim)<.5?r:di([0,1,2].map(l=>this.aim[l]+(r[l]-this.aim[l])*(1-Math.exp(-e*14))));const o=Kl(this.spot,i.at);return{at:this.spot,q:nc(this.aim,[0,1,0]),fov:Math.max(16,Math.min(60,Math.atan(34*this.size/o)*360/Math.PI))}}}const za=(n,t,e)=>({value:new z(n,t,e)}),ic=3,Ft={uSun:{value:new z(-.55,.42,.45).normalize()},uSunAt:{value:new z(-.55,.42,.45).normalize()},uSunlight:za(2.5,2.15,1.65),uSkyUp:za(.42,.54,.74),uSkyDown:za(.3,.27,.24),uZenith:za(.13,.3,.66),uRim:za(.74,.8,.86),uWarm:za(1,.86,.7),uHour:{value:new Xt(1,0,0,0)},uEye:{value:0},uTime:{value:0},uAir:{value:new Xt(1,0,90,0)},uGround:{value:new Gt(0,0)},uSnow:{value:9e3},uLeaves:{value:new Gt(0,0)},uGrain:{value:null},uShadowMap:{value:null},uShadowOf:{value:Array.from({length:ic},()=>new Ae)},uShadowIs:{value:new Xt(0,0,0,0)},uShadowWide:{value:new z(1,1,1)},uCloudMap:{value:null},uCloudAt:{value:new Xt(0,0,1/16e3,0)},uCloudIs:{value:new Xt(1300,2300,0,1)},uCloudKind:{value:new z(.45,0,0)},uSheets:{value:new Xt(0,0,.4,0)},uSheetsAt:{value:new Gt(4600,9600)},uCloudLean:{value:new Gt(0,0)},uBounce:{value:null},uBounceAt:{value:new Xt(0,0,.001,0)},uBounceUp:{value:0},uPlan:{value:0},uSkyKept:{value:null},uSkyFar:{value:null},uSkyIs:{value:new z(1,1,0)},uCity:{value:5600},uNight:{value:null},uNightAt:{value:new Xt(-1,-1,0,0)},uWaters:{value:null},uWatersAt:{value:new Xt(-1,-1,0,0)}},Bi={blending:im,blendSrc:$l,blendDst:Eo,blendSrcAlpha:sm,blendDstAlpha:Eo},Vt=`precision highp float; precision highp int; precision highp sampler2DShadow; precision highp sampler3D;
`,ai=`
vec3 bend(vec3 p) { p.y -= dot(p.xz, p.xz) / 12756274.0; return p; }
`,fn=`
uniform vec3 uSun, uSunAt, uSunlight, uSkyUp, uSkyDown, uZenith, uRim, uWarm; uniform vec4 uHour, uAir; uniform vec2 uGround; uniform float uEye, uTime, uPlan, uSnow; uniform sampler2D uGrain; 
uniform sampler2DShadow uShadowMap; uniform mat4 uShadowOf[${ic}]; uniform vec4 uShadowIs; uniform vec3 uShadowWide;
uniform sampler2D uCloudMap; uniform vec4 uCloudAt, uCloudIs, uSheets; uniform vec3 uCloudKind; uniform vec2 uCloudLean, uSheetsAt; uniform sampler2D uBounce; uniform vec4 uBounceAt; uniform float uBounceUp;
// what a program knows of the point it is painting, once it has said where it is: stand(). How much of the sun gets there, how much of the
// sky it sees, and what is thrown at it by what lies round it
float sunOn = 1.0, skyOn = 1.0; vec3 thrown = vec3(0.0), here = vec3(0.0);
#define SUNLIGHT (uSunlight * sunOn)
#define LAMP vec3(1.0, 0.63, 0.29)
// how many times the air over a beach a look passes through, the eye this high: 1 straight up from the sea, 35 along it. The horizon lies below eye level, the
// more so the higher, and between the two a look dips into thicker air and comes out again: that is the bright band round a black sky
const float LONGEST = 35.0, SCALE_ = 8000.0, RADIUS = 6378137.0;
float along_(float up) { return 1.0 / sqrt(up * up + 1.0 / (LONGEST * LONGEST)); }
float airs(float up) {
  float here_ = exp(-uEye / SCALE_), n = here_ * along_(up); if (up >= 0.0) return n;
  float low = (RADIUS + uEye) * sqrt(max(1.0 - up * up, 0.0)) - RADIUS; return 2.0 * LONGEST * exp(-max(low, 0.0) / SCALE_) - n;
}
// the sky's colour the other side of so much air: the colours are those of a sky seen from the sea, where there is as much; less than there ever is, and it is
// the sky overhead going out, blue last. At 90,000 ft a thirtieth is left, and it is night with the sun in it
vec3 skyBy(float n, vec3 d) {
  float up = sqrt(max(1.0 / (max(n, 1.0) * max(n, 1.0)) - 1.0 / (LONGEST * LONGEST), 0.0)), s = max(dot(d, uSunAt), 0.0), left = min(n, 1.0);
  // beneath the sun the horizon is warm, and at dusk a long way to either side of it
  float side = 0.5 + 0.5 * dot(normalize(d.xz + 1e-5), normalize(uSunAt.xz + 1e-5)), low = 1.0 - smoothstep(0.02, 0.45, uSunAt.y);
  vec3 rim = mix(uRim, uWarm, uHour.x * max(0.55 * pow(s, 3.0), low * pow(side, 2.6) * 0.85)), c = mix(rim, uZenith, 1.0 - pow(1.0 - min(up, 1.0), mix(3.4, 2.7, low)));
  return c * left * vec3(pow(left, 0.45), pow(left, 0.25), 1.0) + left * (uWarm * vec3(1.0, 0.84, 0.62) * uHour.x * (0.30 * pow(s, 9.0) + 0.5 * pow(s, 90.0)) + uHour.z * vec3(0.55, 0.62, 0.85) * (0.4 + 0.6 * (1.0 - min(up, 1.0))));
}
vec3 skyAt(vec3 d) { return skyBy(airs(d.y), d); }
// the mean of what thins out by e in every k metres, between two heights
float mean_(float a, float b) { float e = b - a; return abs(e) < 0.01 ? exp(-a) : (exp(-a) - exp(-b)) / e; }
// how much higher a point lies than its drop below the eye says: what is drawn far off has been let down by as much as the Earth curves away (bend)
float sag(vec3 p) { return dot(p.xz, p.xz) / 12756274.0; }
// how much of the light from a point is lost on its way, and how much of that to fog lying on the ground: each the mean of the air along the way. Dust
// lies low, the air itself goes three times as high; a long look over a round Earth stays lower than a straight line between the ends' heights
float dust_(vec3 p) { return length(p) * 1.45e-5 * uAir.x * mean_(max(uEye, 0.0) / 2600.0, max(uEye + p.y + sag(p), 0.0) / 2600.0); }
float clean_(vec3 p) { float down = sag(p); return length(p) * min(1.0, mean_(max(uEye, 0.0) / SCALE_, max(uEye + p.y + down, 0.0) / SCALE_) * (1.0 + 0.65 * min(down / max(uEye, 500.0), 1.0))); }
float fogged(vec3 p) {
  if (uAir.y <= 1e-6) return 0.0;
  float a = clamp((uEye - uAir.w) / uAir.z, -1.0, 40.0), b = clamp((uEye + p.y + sag(p) - uAir.w) / uAir.z, -1.0, 40.0), e = b - a; return length(p) * uAir.y * (abs(e) < 0.02 ? exp(-0.5 * (a + b)) : (exp(-a) - exp(-b)) / e);
}
float lost(vec3 p, out float fog) { fog = fogged(p); return 1.0 - exp(-dust_(p) - 0.9e-5 * clean_(p) - fog); }
vec3 air(vec3 c, vec3 p) {
  if (uPlan > 0.5) return c;
  float fog = fogged(p), dust = dust_(p), clean = clean_(p); vec3 dir = normalize(p), t = 1.0 - exp(-dust - fog - clean * vec3(0.55e-5, 0.9e-5, 1.45e-5));
  // what is laid over it is the colour of so much air as there is between: blue for a little, white for a lot
  vec3 sky = skyBy(clamp(clean / SCALE_ + dust * 6.0, 1.0, LONGEST), dir);
  // fog is lit by all of the sky, and by the sun it lies in
  vec3 mist = uSkyUp * 0.86 + uSkyDown * 0.22 + uSunlight * (0.10 + 0.28 * pow(max(dot(dir, uSun), 0.0), 6.0)) + uHour.y * LAMP * 0.05;
  return mix(c, mix(sky, mist, fog / (fog + 1e-4 + length(p) * 2.4e-5 * uAir.x)), t);
}
// chance by whole numbers. A hash of fractions is not the same number twice: a phone's compiler folds h(i) and h(i + 1) differently, two
// squares of noise then disagree about the corner they share, and the clouds came out in tiles (an Android phone, 2026-12-28)
float h21(vec2 p) { ivec2 i = ivec2(floor(p)); uint n = uint(i.x) * 1597334677u ^ uint(i.y) * 3812015801u; n = (n ^ (n >> 15u)) * 2246822519u; n ^= n >> 13u; n *= 3266489917u; return float(n >> 8u) / 16777216.0; }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
// how thick the clouds are over a place (metres from the eye), 0 to 1: heaps where their map is above what is not covered. Read twice, turned and at sizes that
// share no period, and a third time ten times as wide for where there are more of them and where fewer: from 100,000 ft one map over and over was tiles
// The second number is how near the heart of a heap this is, 0 at the edge of the thinnest and 1 at the middle of the greatest: asked
// of the map a little blurred, or a tower is a stalagmite
vec2 heap(vec2 p) {
  vec2 q = p * uCloudAt.z + uCloudAt.xy; float cover = clamp(uCloudIs.z + dot(uCloudLean, p), 0.0, 1.0); if (cover < 0.02) return vec2(0.0);
  float m = 0.66 * textureLod(uCloudMap, q, 0.0).r + 0.34 * textureLod(uCloudMap, vec2(q.x * 1.83 - q.y * 1.31, q.x * 1.31 + q.y * 1.83), 0.0).r;
  float wide = 0.6 * textureLod(uCloudMap, vec2(q.x * 0.083 + q.y * 0.031, q.y * 0.083 - q.x * 0.031), 0.0).r + 0.4 * textureLod(uCloudMap, vec2(q.x * 0.17 - q.y * 0.23, q.y * 0.17 + q.x * 0.23), 0.0).r - 0.5;
  cover = clamp(cover + 3.4 * wide * cover * (1.0 - cover), 0.0, 1.0); m += cover * cover - 0.86; return vec2(smoothstep(0.0, 0.30, m), clamp((0.30 * m + 0.70 * (1.25 * textureLod(uCloudMap, q, 3.2).r - 0.985 + cover * cover)) / (cover * cover + 0.08) + 0.6 * wide, 0.0, 1.0));
}
float heaps(vec2 p) { return heap(p).x; }
/** how much of the sun a cloud lets through to a point */
float cloudShade(vec3 p) {
  float h = p.y + uEye + sag(p); if (uCloudIs.z < 0.01 || h > uCloudIs.y) return 1.0;
  float mid = mix(uCloudIs.x, uCloudIs.y, 0.3), up = max(mid - h, 0.0) / max(uSun.y, 0.12);
  float in_ = 1.0 - smoothstep(uCloudIs.x, uCloudIs.y, h);
  return 1.0 - 0.93 * in_ * smoothstep(0.05, 0.7, heaps(p.xz + uSun.xz * up));
}
float shadowIn(int i, vec3 p, float soft) {
  vec4 q = uShadowOf[i] * vec4(p, 1.0); float r = uShadowIs.z * soft;
  // four looks a texel apart, each already the mean of four
  return 0.25 * (texture(uShadowMap, vec3(q.xy + vec2(-0.4, -0.9) * r * vec2(uShadowIs.w, 1.0), q.z)) + texture(uShadowMap, vec3(q.xy + vec2(0.9, -0.4) * r * vec2(uShadowIs.w, 1.0), q.z)) + texture(uShadowMap, vec3(q.xy + vec2(0.4, 0.9) * r * vec2(uShadowIs.w, 1.0), q.z)) + texture(uShadowMap, vec3(q.xy + vec2(-0.9, 0.4) * r * vec2(uShadowIs.w, 1.0), q.z)));
}
// how deep inside square i a point lies: 0 on its edge and past it, 1 well in. A square's far and near faces are edges too: cut dead there, the shade ended
// in a straight line that went over the land as fast as the plane did
float inside_(int i, vec3 p) { vec4 q = uShadowOf[i] * vec4(p, 1.0); float x = q.x * uShadowIs.y - float(i); vec3 e = min(vec3(x, q.yz), 1.0 - vec3(x, q.yz)); return smoothstep(0.0, 1.0, clamp(min(min(e.x, e.y) * 6.0, e.z * 12.0), 0.0, 1.0)); }
/** how much of the sun nothing solid keeps from a point: the finest square that holds it, sliding to the next at its edge */
float shadow(vec3 p, vec3 n) {
  if (uShadowIs.x <= 0.0) return 1.0;
  float left = 1.0, s = 0.0; int count = int(uShadowIs.y + 0.5);
  for (int i = 0; i < ${ic}; i++) {
    if (i >= count || left < 0.01) break;
    vec3 q = p + n * uShadowWide[i] * 2.4 + uSun * uShadowWide[i] * 0.9; float in_ = inside_(i, q); if (in_ <= 0.0) continue;
    s += left * in_ * shadowIn(i, q, 1.0); left *= 1.0 - in_;
  }
  return mix(1.0, s + left, uShadowIs.x);
}
/** To be said first by every program: where it is painting, and which way that faces. */
void stand(vec3 p, vec3 n) {
  here = p; sunOn = (dot(n, uSun) > -0.25 ? shadow(p, n) : 1.0) * cloudShade(p);
  if (uBounceAt.w > 0.0) {
    vec2 q = (p.xz + n.xz * 14.0) * vec2(uBounceAt.z, -uBounceAt.z) + uBounceAt.xy; float in_ = uBounceAt.w * (1.0 - smoothstep(0.42, 0.5, max(abs(q.x - 0.5), abs(q.y - 0.5))));
    if (in_ > 0.0) {
      vec4 t = texture(uBounce, q); float over = max(t.a + uBounceUp - p.y - 2.0, 0.0), shut = over / (over + 17.0);
      // what stands round it takes some of the sky away and gives back what light it has itself
      skyOn = 1.0 - in_ * 0.86 * shut; thrown = in_ * t.rgb * (0.62 * shut * (0.6 + 0.4 * n.y) + 0.42 * (0.5 - 0.5 * n.y) * (1.0 - 0.5 * shut));
    }
  }
}
/** The light that falls on a face, of every kind: sun or moon, sky, ground, what is thrown back, lightning. */
vec3 light(vec3 n) {
  float up = n.y * 0.5 + 0.5; vec3 sky = mix(uSkyDown * (1.0 - 0.55 * uBounceAt.w), uSkyUp, up) * skyOn;
  return SUNLIGHT * max(dot(n, uSun), 0.0) + sky + thrown + uHour.z * vec3(1.1, 1.25, 1.6) * up * (0.35 + 0.65 * skyOn);
}
const vec3 FIRN = vec3(0.83, 0.87, 0.93);
/** Snow where it can lie: what falls now lies everywhere, and above a height it lies by the time of year. */
vec3 snowed(vec3 c, vec3 n, vec2 w) {
  float over = smoothstep(-160.0, 260.0, here.y + sag(here) - uSnow + 260.0 * (noise(w * 0.09) - 0.5)); if (uGround.y < 0.01 && over <= 0.0) return c;
  return mix(c, FIRN, smoothstep(0.35, 0.8, n.y + 0.25 * (noise(w * 0.4) - 0.5)) * max(over * 0.92, smoothstep(0.0, 0.7, uGround.y * 1.4 - 0.6 * noise(w * 0.13)) * 0.94));
}
/** What is written down for a point: light squeezed under one, so that an edge between bright and dim is still smooth; picture.ts opens it again. While the plan is taken, light as it is and how high. */
vec4 film(vec3 c) { if (uPlan > 0.5) return vec4(min(c, vec3(6.0)), here.y); c = max(c, vec3(0.0)); return vec4(c / (1.0 + max(c.r, max(c.g, c.b))), 1.0); }
`,M_=Vt+ai+`uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal, color; out vec3 vP, vN, vC;
void main() { vec4 p = modelMatrix * vec4(position, 1.0); vP = bend(p.xyz); vN = mat3(modelMatrix) * normal; vC = color; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,__=Vt+fn+`uniform float uGhost; in vec3 vP, vN, vC; out vec4 o;
void main() {
  vec3 n = normalize(vN), v = normalize(vP), b = reflect(v, n); if (dot(n, v) > 0.0) n = -n; stand(vP, n);
  float f = 0.05 + 0.55 * pow(1.0 - max(dot(-v, n), 0.0), 4.0);
  vec3 c = vC * light(n) + skyAt(normalize(vec3(b.x, abs(b.y), b.z))) * f + SUNLIGHT * 1.5 * pow(max(dot(b, uSun), 0.0), 60.0) * 0.35;
  if (uGhost > 0.0) { c = vC * 0.6 + skyAt(vec3(0, 1, 0)) * 0.8 + vec3(0.6, 0.9, 1.2) * pow(1.0 - max(dot(-v, n), 0.0), 2.0); o = film(c); o.a = uGhost * smoothstep(3.0, 12.0, length(vP)); return; }
  o = film(air(c, vP));
}`,Rd=[{body:16052714,trim:15021355,belly:2832981},{body:2060241,trim:16765503,belly:16052714},{body:16761902,trim:1842210,belly:1842210},{body:2792815,trim:16052714,belly:1456172}],hs=(n,t,e)=>n+(t-n)*e;class b_{pos=[];col=[];c=new ge;tri(t,e,i,s){this.c.set(s),this.pos.push(...t,...e,...i);for(let a=0;a<3;a++)this.col.push(this.c.r,this.c.g,this.c.b)}quad(t,e,i,s,a){this.tri(t,e,i,a),this.tri(t,i,s,a)}body(t,e,i=20,s=2){const a=(r,o)=>{const l=o/i*Math.PI*2,c=Math.sin(l),h=Math.cos(l),u=2/s;return[(r[5]??0)+Math.sign(c)*Math.abs(c)**u*r[1],r[4]+Math.sign(h)*Math.abs(h)**u*(h>0?r[2]:r[3]),r[0]]};for(let r=0;r+1<t.length;r++)for(let o=0;o<i;o++){const l=Math.cos((o+.5)/i*Math.PI*2),c=typeof e=="number"?e:e(r,l,o<i/2?1:-1);this.quad(a(t[r],o),a(t[r+1],o),a(t[r+1],o+1),a(t[r],o+1),c)}}blade(t,e){const s=(a,r,o,l)=>{const c=r/12,h=Math.min(.98,a[5]),u=c<.6?Math.sin(c/.6*Math.PI*.5*.86)/Math.sin(Math.PI*.43)*h:hs(h,1,(c-.6)/.4),f=Math.cos(Math.min(c,.6)/.6*Math.PI*.43),d=Math.cos(Math.PI*.43),g=c<.6?f:d*(1-(c-.6)/.4)**1.4;return[u*a[1]*l,a[4]+o*(o>0?a[2]:a[3])*g,a[0]]};for(let a=0;a+1<t.length;a++)for(let r=0;r<12;r++)for(const o of[1,-1])for(const l of[1,-1])this.quad(s(t[a],r,o,l),s(t[a+1],r,o,l),s(t[a+1],r+1,o,l),s(t[a],r+1,o,l),typeof e=="number"?e:e(a,(r+.5)/12,o))}wing(t,e,i,s=4){const a=[[0,0],[.04,.55],[.14,.88],[.35,1],[.7,.55],[1,.03]],r=(t.length-1)*s,o=(l,c,h)=>{const u=Math.min(t.length-2,Math.floor(l/s)),f=l/s-u,d=t[u],g=t[u+1],v=w=>hs(d[w],g[w],f),m=a[c],p=m[1]*v(3)*v(4)*h/2;return[v(0)+e[0]*p,v(1)+e[1]*p,v(2)+m[0]*v(3)+e[2]*p]};for(let l=0;l<r;l++)for(let c=0;c+1<a.length;c++)for(const h of[1,-1])this.quad(o(l,c,h),o(l,c+1,h),o(l+1,c+1,h),o(l+1,c,h),typeof i=="number"?i:i((l+.5)/r,(a[c][0]+a[c+1][0])/2,h));for(let l=0;l+1<a.length;l++)this.quad(o(r,l,1),o(r,l+1,1),o(r,l+1,-1),o(r,l,-1),typeof i=="number"?i:i(1,.5,1))}rod(t,e,i,s,a=i,r=8){const o=new z(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),l=new z(0,1,0).cross(o);l.lengthSq()<1e-4&&l.set(1,0,0),l.normalize();const c=l.clone().cross(o),h=(u,f,d)=>{const g=f/r*Math.PI*2,v=Math.cos(g)*d,m=Math.sin(g)*d;return[u[0]+l.x*v+c.x*m,u[1]+l.y*v+c.y*m,u[2]+l.z*v+c.z*m]};for(let u=0;u<r;u++)this.quad(h(t,u,i),h(e,u,a),h(e,u+1,a),h(t,u+1,i),s),this.tri(t,h(t,u,i),h(t,u+1,i),s),this.tri(e,h(e,u+1,a),h(e,u,a),s)}wheel(t,e,i,s,a){this.rod([t-a/2,e,i],[t+a/2,e,i],s,1513756,s,14),this.rod([t-a*.53,e,i],[t+a*.53,e,i],s*.5,12172996,s*.5,10)}target(t,e,i,s,a){s.forEach(([o,l],c)=>{const h=f=>{const d=f/24*Math.PI*2,g=Math.cos(d)*o,v=Math.sin(d)*o,m=c+1;return[t[0]+e[0]*g+i[0]*v+a[0]*m,t[1]+e[1]*g+i[1]*v+a[1]*m,t[2]+e[2]*g+i[2]*v+a[2]*m]},u=[t[0]+a[0]*(c+1),t[1]+a[1]*(c+1),t[2]+a[2]*(c+1)];for(let f=0;f<24;f++)this.tri(u,h(f),h(f+1),l)})}mesh(){const t=new ve,e=this.pos,i=Array.from({length:e.length/3},(o,l)=>l);t.setAttribute("position",new oe(e,3)),t.setAttribute("color",new oe(this.col,3)),t.setIndex(i),t.computeVertexNormals();const s=t.getAttribute("normal"),a=new Map;for(let o=0;o<e.length/3;o++){const l=`${e[o*3].toFixed(3)},${e[o*3+1].toFixed(3)},${e[o*3+2].toFixed(3)}`,c=a.get(l);c?c.push(o):a.set(l,[o])}const r=Float32Array.from(s.array);for(const o of a.values())for(const l of o){let c=0,h=0,u=0;for(const d of o)r[l*3]*r[d*3]+r[l*3+1]*r[d*3+1]+r[l*3+2]*r[d*3+2]>.6&&(c+=r[d*3],h+=r[d*3+1],u+=r[d*3+2]);const f=Math.hypot(c,h,u)||1;s.setXYZ(l,c/f,h/f,u/f)}return t}}const Vu=1054752,Wu=10133672,Gm=[16726832,16749824,16766474,3458905,689407,6184166,12540658];function Vm(n,t){const{body:e,trim:i,belly:s}=t;n.body([[-4.3,.05,.05,.05,0],[-4.05,.42,.42,.42,0],[-3.4,.62,.64,.64,0],[-2.2,.66,.74,.74,.02],[-.6,.6,.74,.74,.05],[1.2,.44,.56,.56,.12],[3,.24,.34,.34,.22],[4.1,.08,.16,.16,.3]],(a,r)=>a<2?i:r<-.35?s:Math.abs(r)<.28&&a>2?i:e),n.body([[-1.7,.05,.05,.05,.7],[-1.2,.34,.36,.36,.72],[-.4,.38,.5,.5,.72],[.5,.3,.36,.36,.66],[1.3,.05,.05,.05,.6]],Vu);for(const a of[-1,1])n.wing([[.4*a,-.25,-1.7,1.75,.14],[4.5*a,.05,-1.35,.95,.14]],[0,1,0],(r,o,l)=>r>.66||l<0?i:e,6),n.wing([[.1*a,.3,3,1.05,.1],[1.7*a,.34,3.35,.6,.1]],[0,1,0],(r,o,l)=>l<0?i:e),n.rod([.55*a,-.5,-1.2],[1.05*a,-1.25,-1.35],.05,e),n.wheel(1.05*a,-1.3,-1.35,.24,.16);return n.wing([[0,.35,2.7,1.3,.09],[0,1.75,3.6,.62,.09]],[1,0,0],i),{props:[[0,0,-4.12,1]]}}function S_(n,t){const{body:e,trim:i}=t,s=1780280;n.body([[-2.45,.1,.1,.1,0],[-2.4,.42,.3,.36,-.02],[-2.1,.5,.38,.46,-.02],[-1.15,.53,.46,.6,-.02],[-.45,.55,.95,.66,0],[.75,.56,1,.66,0],[1.7,.47,.72,.52,.06],[3.2,.27,.4,.3,.2],[5.1,.09,.22,.14,.32]],(a,r)=>a===3&&r>.25||(a===4||a===5)&&r>.28&&r<.93?s:Math.abs(r+.12)<.16?i:e,24,2.7);for(const a of[-1,1])n.wing([[0,.98,-.52,1.63,.13],[2.6*a,1.03,-.52,1.63,.13],[5.5*a,1.12,-.3,1.12,.1]],[0,1,0],(r,o)=>r>.86?i:o>.8?14868440:e,5),n.rod([.5*a,-.42,.05],[2.55*a,.94,.05],.055,e),n.rod([.42*a,-.55,.3],[1.22*a,-1.12,.36],.055,e),n.wheel(1.27*a,-1.17,.36,.22,.16),n.body([[-.1,.03,.03,.03,-1.12,1.27*a],[.12,.13,.14,.16,-1.1,1.27*a],[.5,.12,.13,.15,-1.1,1.27*a],[.95,.02,.02,.02,-1.06,1.27*a]],i,10),n.wing([[.05*a,.34,4.05,1.2,.09],[1.72*a,.34,4.35,.8,.09]],[0,1,0],e);return n.wing([[0,.45,2.7,.3,.1],[0,.6,3.6,1.75,.08],[0,1.68,4.55,.88,.09]],[1,0,0],a=>a>.75?i:e),n.rod([0,-.4,-1.95],[0,-1.1,-2],.045,Wu),n.wheel(0,-1.18,-2,.19,.14),n.body([[-2.75,.02,.02,.02,0],[-2.6,.12,.12,.12,0],[-2.42,.17,.17,.17,0]],i,12),{props:[[0,0,-2.58,.95]]}}function E_(n){const s=(c,h)=>Math.sin(c*1.15+h*.7)+Math.sin(h*1.5-c*.55+1.3)>.1?5069370:7034424,a=[-2.75,-2.2,-1.4,-.5,.35,1.2,2.2,3.2,4.3,5.4,6.1],r=[.3,.4,.43,.44,.43,.41,.35,.27,.18,.09,.03],o=[.32,.42,.47,.52,.58,.62,.52,.42,.32,.22,.08],l=[.36,.5,.62,.68,.68,.6,.48,.36,.25,.15,.06];n.body(a.map((c,h)=>[c,r[h],o[h],l[h],.02+h*.012]),(c,h,u)=>h<-.45?11122868:c===8?13226692:s(u*2+h,a[c]+.4),22,2.2),n.body([[-3.3,.02,.02,.02,0],[-3.05,.19,.19,.19,0],[-2.75,.29,.29,.31,0]],13226692,16),n.body([[.05,.05,.05,.05,.56],[.4,.25,.32,.3,.6],[.9,.28,.38,.3,.62],[1.4,.25,.3,.3,.6],[1.9,.14,.1,.2,.55]],Vu,16);for(const c of[-1,1]){const h=[0,.15,.3,.45,.6,.72,.82,.9,.96,.995].map(f=>{const d=2.55*Math.sqrt(1-f*f);return[5.6*f*c,-.42+.56*f,-.72+(2.55-d)*.33,Math.max(.12,d),.13-.05*f]});n.wing(h,[0,1,0],(f,d,g)=>g<0?11122868:s(f*5.6*c,d*2.4),2),n.target([3.95*c,.075,.27],[1,.1*c,0],[0,0,1],[[.62,2308715],[.24,11023148]],[0,.012,0]),n.target([4*c,-.135,.27],[1,.1*c,0],[0,0,1],[[.6,2308715],[.44,15328986],[.22,11023148]],[0,-.012,0]),n.target([.345*c,.1,2.75],[0,1,0],[-.09*c,0,1],[[.36,14266940],[.31,2308715],[.2,15328986],[.12,11023148]],[.008*c,0,0]),n.body([[.05,.3,.12,.2,-.44,1.55*c],[.9,.3,.1,.22,-.42,1.55*c],[1.4,.26,.05,.05,-.36,1.55*c]],11122868,12,4),n.rod([2.35*c,-.2,-1.35],[2.35*c,-.2,-.4],.05,Wu,.06);for(let f=0;f<6;f++)n.rod([.38*c,.2,-2.1+f*.24],[.5*c,.17,-1.98+f*.24],.045,5917248,.045,6);const u=[0,.4,.7,.9,.99].map(f=>{const d=1.25*Math.sqrt(1-f*f);return[1.6*f*c,.28,4.35+(1.25-d)*.35,Math.max(.08,d),.09]});n.wing(u,[0,1,0],(f,d,g)=>g<0?11122868:s(f*2*c,5+d),2)}return n.wing([[0,.25,4.5,1.5,.08],[0,.8,4.75,1.35,.08],[0,1.3,5.02,.98,.08],[0,1.58,5.3,.5,.08],[0,1.66,5.5,.12,.08]],[1,0,0],(c,h)=>s(1+c*1.5,5+h),3),{props:[[0,0,-2.95,1.64]]}}function T_(n,t){const{trim:r}=t,o=(l,c)=>c>.45?8226963:c<-.3?11844803:10003115;n.body([[-9.2,.03,.03,.03,-.12],[-8.6,.2,.2,.2,-.1],[-7.7,.38,.38,.36,-.06],[-6.6,.5,.5,.48,0],[-5.4,.56,.58,.55,.03],[-3.6,.62,.72,.6,.05],[-1.6,.7,.78,.62,.05],[1.2,.72,.66,.6,.05],[4.2,.6,.42,.5,.02],[5.9,.35,.22,.3,0]],(l,c)=>l<2?9081755:o(l,c),20,2.3),n.body([[-6.7,.05,.03,.05,.46],[-6.1,.33,.36,.2,.5],[-5.2,.4,.58,.2,.52],[-4.2,.4,.56,.2,.56],[-3.2,.3,.32,.2,.66],[-2.4,.1,.1,.1,.74]],2828834,18);for(const l of[-1,1])n.wing([[.55*l,.32,-5.6,7.2,.012],[.95*l,.31,-4.5,6.1,.014],[1.3*l,.3,-2.7,4.3,.022],[1.6*l,.28,-.9,2.6,.04]],[0,1,0],(h,u,f)=>f>0?8226963:11844803,3),n.wing([[1.25*l,.26,-.5,4.1,.05],[5.65*l,.1,1.2,1.9,.04]],[0,1,0],(h,u,f)=>f<0?11844803:u>.82?7371654:h>.97?r:8226963,6),n.body([[-2.1,.4,.42,.5,-.38,.98*l],[-.6,.5,.5,.55,-.34,.98*l],[2.2,.62,.56,.6,-.22,.86*l],[4.8,.6,.56,.56,-.08,.74*l],[6.1,.52,.5,.5,-.02,.64*l]],o,18,3),n.quad([.62*l,.02,-2.115],[1.34*l,.02,-2.115],[1.34*l,-.84,-2.115],[.62*l,-.84,-2.115],1316634),n.body([[6.1,.5,.5,.5,-.02,.64*l],[6.65,.44,.44,.44,0,.62*l],[7.2,.35,.35,.35,.02,.6*l]],h=>h?4867651:3883336,16),n.body([[7.19,.34,.34,.34,.02,.6*l],[6.65,.02,.02,.02,.02,.6*l]],1380623,14),n.wing([[1.15*l,.35,2.55,3,.05],[(1.15+2.75*.36)*l,3,4.85,1.35,.045]],[Math.cos(.35),-Math.sin(.35)*l,0],(h,u)=>h>.82?r:u>.75?7371654:10003115,5),n.wing([[1.05*l,-.02,4.4,2.5,.045],[3.35*l,-.08,6.75,1.12,.04]],[0,1,0],(h,u,f)=>f>0?8226963:11844803,4),n.body([[-.6,.02,.02,.02,.1,5.74*l],[-.35,.065,.065,.065,.1,5.74*l],[2.2,.065,.065,.065,.1,5.74*l],[2.3,.02,.02,.02,.1,5.74*l]],14277855,8),n.wing([[5.7*l,.1,1.8,.5,.05],[5.98*l,.1,2,.3,.05]],[0,1,0],14277855,1);return{burners:[[.6,.02,7.05,.32,5.5],[-.6,.02,7.05,.32,5.5]]}}function A_(n){const a=[[-33.2,.1,.1,.1,-.75],[-32.6,1.05,1,.9,-.7],[-31.2,1.95,1.9,1.7,-.5],[-29,2.7,2.65,2.5,-.25],[-26,3.15,3.1,3.1,-.05],[-22,3.25,3.25,3.35,0],[-10,3.25,3.25,3.4,0],[6,3.25,3.25,3.4,0],[14,3.2,3.25,3.1,.05],[22,2.75,2.95,2.3,.35],[29,1.9,2.2,1.45,.85],[34,1,1.25,.85,1.35],[37.2,.28,.35,.3,1.75]];n.body(a,(r,o)=>o<-.45?12172996:o<-.2&&o>-.35?2060241:16053230,36),n.body([[-32.2,.3,.2,.2,-.1],[-31,1.25,1.25,1,.55],[-29.4,1.85,2,1,1.35],[-27.4,2.2,2.55,1,1.85],[-24,2.35,2.75,1,2],[-12,2.35,2.7,1,2],[-8,2.1,2.1,1,1.75],[-3,1.5,1.3,1,1.7],[2,.6,.5,.5,2.4]],16053230,28);for(const r of[-1,1]){for(let o=0;o<3;o++){const l=[[.05,2.7,-30.15],[.78,2.6,-29.95],[1.42,2.4,-29.3],[1.78,2.35,-28.4]][o],c=[[.05,2.7,-30.15],[.78,2.6,-29.95],[1.42,2.4,-29.3],[1.78,2.35,-28.4]][o+1],h=.62,u=.62;n.quad([l[0]*r,l[1]-.05,l[2]-.14],[c[0]*r-.04*r,c[1]-.05,c[2]-.14],[(c[0]-.1)*r,c[1]+h,c[2]+u-.22],[l[0]*r,l[1]+h,l[2]+u-.22],1845043)}for(let o=-26;o<25;o+=1.02)if(Math.abs(o+11)>.9&&Math.abs(o-9)>.9){const l=o>14?hs(3.2,2.62,(o-14)/11):3.25,c=.62+(o>14?(o-14)*.03:0);n.quad([(l+0)*r,c,o],[(l+0)*r,c,o+.4],[(l-.05)*r,c+.52,o+.4],[(l-.05)*r,c+.52,o],1845043)}for(let o=-26.5;o<-9.5;o+=1.02)n.quad([2.37*r,2.35,o],[2.37*r,2.35,o+.4],[2.3*r,2.85,o+.4],[2.3*r,2.85,o],1845043);n.wing([[2.2*r,-2.3,-12.6,16.6,.13],[11.8*r,-1.35,-4.4,10.4,.1],[31.6*r,.95,13.2,4,.08]],[0,1,0],(o,l,c)=>c<0?10923187:l>.8?10133929:12172996,6),n.wing([[31.6*r,.95,13.4,3.6,.06],[32.2*r,2.75,16.2,1.3,.06]],[1,-.3*r,0],2060241,2);for(const[o,l,c]of[[11.7,-3.55,-9.7],[21.2,-2.45,-.9]])n.body([[c,1.2,1.2,1.2,l,o*r],[c+.35,1.36,1.36,1.36,l,o*r],[c+2.6,1.38,1.38,1.38,l,o*r],[c+4.4,1.05,1.05,1.05,l,o*r]],h=>h?16053230:Wu,22),n.body([[c+.12,1.16,1.16,1.16,l,o*r],[c+.7,.35,.35,.35,l,o*r],[c+.25,.02,.02,.02,l,o*r]],2369581,22),n.body([[c+4.3,.78,.78,.78,l,o*r],[c+5.9,.42,.42,.42,l,o*r],[c+6.8,.06,.06,.06,l,o*r]],7169887,16),n.wing([[o*r,l+1.2,c+1.2,6.4,.06],[o*r,l+2.35,c+4.2,6.2,.06]],[1,0,0],12172996,1);n.wing([[.6*r,1.3,25.4,9.2,.09],[11.1*r,2.6,33.6,2.7,.08]],[0,1,0],12172996,5)}return n.wing([[0,2.9,20.6,13.6,.07],[0,4.6,24.2,10.6,.08],[0,14.6,32.3,4.7,.08]],[1,0,0],r=>r<.28?16053230:Gm[6-Math.min(6,Math.floor((r-.28)/.72*7))],14),{}}function R_(n){n.body([[-1.75,.3,.3,.3,0],[-1.68,.44,.44,.44,0],[-1.05,.46,.46,.46,0],[-1,.42,.44,.46,0],[0,.38,.42,.45,0],[1.2,.3,.3,.36,.02],[2.6,.17,.17,.2,.08],[3.75,.03,.08,.08,.12]],s=>s<2?9212054:11736603,18,2.8),n.body([[-.1,.02,.02,.02,.42],[.1,.2,.06,.02,.42],[.6,.2,.06,.02,.4],[.8,.02,.02,.02,.38]],Vu,12),n.body([[.35,.02,.02,.02,.55],[.45,.12,.14,.1,.58],[.6,.02,.02,.02,.56]],7031343,10);for(const s of[-1,1]){for(const[a,r,o]of[[-.55,2.85,-.75],[.32,3.1,-1.05],[1.28,3.6,-1.35]])n.wing([[0,a,o,1,.13],[r*.94*s,a,o,1,.13],[r*s,a,o+.25,.6,.1]],[0,1,0],(l,c,h)=>h<0?10466493:c>.8?9245719:11736603,3);n.rod([2.35*s,-.55,-.3],[2.35*s,1.28,-.95],.045,14272928);for(const a of[-.9,-.4])n.rod([.38*s,.35,a],[.62*s,1.26,a-.25],.03,9212054);n.rod([.3*s,-.42,-.6],[.78*s,-1.25,-.85],.035,9212054),n.rod([.3*s,-.42,-1],[.78*s,-1.25,-.85],.035,9212054),n.wheel(.84*s,-1.25,-.85,.36,.12),n.rod([.13*s,.5,-1],[.13*s,.5,.05],.045,2237994),n.wing([[.04*s,.16,2.35,1.35,.06],[1.05*s,.16,2.85,.85,.06],[1.4*s,.16,3.2,.4,.05]],[0,1,0],(a,r,o)=>o<0?10466493:11736603,3)}return n.wing([[-.8,-1.25,-1.15,.6,.12],[.8,-1.25,-1.15,.6,.12]],[0,1,0],11736603,2),n.wing([[0,.05,3.3,.55,.06],[0,.5,3.12,.85,.06],[0,.92,3.25,.55,.06],[0,1.04,3.42,.2,.05]],[1,0,0],15789280,3),n.rod([0,-.05,3.3],[0,-.42,3.7],.03,9212054),{props:[[0,0,-1.85,1.3]]}}function C_(n){const s=(o,l)=>l>.2?6845306:9410975;n.body([[-7.75,.12,.1,.16,-.12],[-7.45,.36,.34,.42,-.1],[-6.9,.54,.52,.6,-.06],[-6.2,.62,.62,.7,-.02],[-5.2,.66,.72,.76,0],[-3.2,.68,.8,.8,0],[.5,.66,.76,.76,.02],[3.4,.5,.56,.56,.12],[6,.3,.34,.34,.24],[8,.08,.12,.12,.32]],(o,l)=>o>0&&o<3&&l<-.2&&l>-.62?8264218:s(o,l),26,2.4);const a=-.1,r=-.5;for(let o=0;o<7;o++){const l=o/7*6.283;n.rod([a+Math.cos(l)*.13,r+Math.sin(l)*.13,-8.3],[a+Math.cos(l)*.13,r+Math.sin(l)*.13,-7.1],.035,2764595,.035,6)}n.rod([a,r,-8.05],[a,r,-7.9],.2,2764595,.2,14),n.rod([a,r,-7.5],[a,r,-7],.27,2764595,.3,14);for(const o of[-1,1])for(let l=0;l<6;l++){const c=-7.35+l*.2,h=(.4+Math.min(.24,(c+7.4)*.22))*o,u=(.42+Math.min(.24,(c+7.3)*.22))*o;n.tri([h,-.17,c],[u,-.17,c+.17],[(h+u)/2,-.3,c+.085],15921126),n.tri([h*.97,-.52,c],[u*.97,-.52,c+.17],[(h+u)/2*1.01,-.4,c+.085],15921126)}n.body([[-6.35,.03,.03,.03,.55],[-5.7,.36,.42,.2,.56],[-4.9,.42,.66,.2,.58],[-4.1,.38,.58,.2,.62],[-3.1,.1,.14,.1,.78]],1779248,18);for(const o of[-1,1]){n.wing([[.55*o,-.42,-1.6,3.05,.16],[3.1*o,-.42,-1.6,3.05,.16],[8.3*o,.22,-1.25,2,.13]],[0,1,0],(l,c,h)=>h<0?9410975:c>.78?5989740:6845306,5),n.wing([[8.3*o,.22,-1.25,2,.13],[8.8*o,-.12,-.9,1.4,.1]],[0,1,0],6845306,2);for(const l of[1.5,3.6,4.7,5.9])n.rod([l*o,-.75,-1.5],[l*o,-.75,.7],.08,9410975),l<5&&l>3&&n.body([[-2.2,.02,.02,.02,-1,l*o],[-1.7,.17,.17,.17,-1,l*o],[.4,.17,.17,.17,-1,l*o],[.9,.06,.06,.06,-1,l*o]],5134917,10);n.body([[-2.6,.05,.05,.05,-.85,2.65*o],[-2,.32,.3,.38,-.8,2.65*o],[.4,.32,.3,.38,-.76,2.65*o],[1.6,.05,.05,.05,-.55,2.65*o]],9410975,12),n.wheel(2.65*o,-1.05,-1.3,.36,.22),n.body([[1.35,.72,.72,.72,1.35,1.62*o],[1.7,.82,.82,.82,1.35,1.62*o],[3.4,.82,.82,.82,1.38,1.62*o],[4.5,.68,.68,.68,1.44,1.62*o]],s,22),n.body([[1.45,.7,.7,.7,1.35,1.62*o],[2,.24,.24,.24,1.35,1.62*o],[1.6,.02,.02,.02,1.35,1.62*o]],1382427,20),n.body([[4.4,.52,.52,.52,1.44,1.62*o],[5.2,.4,.4,.4,1.47,1.62*o],[5,.05,.05,.05,1.47,1.62*o]],3815994,16),n.wing([[.4*o,.6,2,2.4,.12],[1.2*o,1,2,2.2,.12]],[0,1,0],6845306,2),n.wing([[0,.26,5.75,2.05,.1],[2.9*o,.26,5.9,1.9,.1]],[0,1,0],(l,c,h)=>h<0?9410975:6845306,3),n.wing([[2.95*o,-.55,5.9,1.9,.09],[2.95*o,.4,5.65,2.2,.09],[2.95*o,2,6.25,1.45,.08]],[1,0,0],l=>l>.85?14201402:6845306,3)}return{}}function P_(n){const a=(r,o,l)=>l>0?1974567:1250585;n.rod([0,0,-19],[0,0,-17.3],.02,4869458,.06),n.blade([[-17.6,.03,.03,.03,0,.9],[-17.1,.3,.16,.12,0,.7],[-16.2,.78,.36,.24,.01,.55],[-15,1.18,.6,.36,.02,.5],[-13.6,1.48,.8,.48,.03,.47],[-12,1.68,.92,.58,.04,.45],[-9,1.84,.96,.68,.03,.43],[-6,1.95,.9,.72,0,.42],[-3,2.05,.86,.72,0,.4],[2,2.05,.84,.72,0,.4],[7,1.95,.76,.66,0,.4],[10.1,1.5,.62,.52,0,.46],[11.6,.85,.42,.36,0,.6],[13.7,.04,.04,.04,0,.9]],a),n.body([[-14.9,.02,.02,.05,.56],[-14,.36,.34,.2,.68],[-13,.46,.5,.2,.72],[-11.4,.44,.48,.2,.74],[-9,.32,.36,.2,.74],[-5,.08,.1,.1,.78]],1974567,16);for(const r of[-1,1]){n.quad([.03*r,1,-14.12],[.31*r,.86,-13.95],[.36*r,1,-13.3],[.03*r,1.21,-13.36],3887717),n.quad([.37*r,.78,-13.86],[.45*r,.75,-13.1],[.42*r,.98,-13],[.37*r,.95,-13.4],3887717),n.quad([.46*r,.76,-12.3],[.46*r,.76,-11.7],[.42*r,.98,-11.75],[.42*r,.98,-12.2],3887717);const o=4.55*r,l=-2.6;n.wing([[1.5*r,0,-5.6,15.7,.026],[2.05*r,0,-4.7,14.8,.026],[3.8*r,0,-1.6,11.75,.03],[4.6*r,0,-.2,10.4,.032]],[0,1,0],(c,h,u)=>u>0&&h>.8&&h<.9?2369325:u>0?1974567:1250585,4),n.wing([[4.5*r,-.02,-2,12.2,.03],[5.45*r,-.02,-1.2,11.4,.026],[5.95*r,-.03,.6,9.6,.026],[6.12*r,-.04,2.7,7.5,.03],[7.4*r,-.08,5.6,4.55,.032],[8.1*r,-.1,7.2,2.85,.032],[8.38*r,-.11,8.1,1.85,.032],[8.47*r,-.12,8.9,.85,.03]],[0,1,0],(c,h,u)=>u>0&&h>.8&&h<.9?2369325:u>0?1974567:1250585,4),n.body([[l,.8,.8,.8,0,o],[-1.8,.92,.92,.92,0,o],[0,1,1,1,0,o],[3,1.04,1.04,1.04,0,o],[8,1.02,1.02,1.02,0,o],[10,.95,.95,.95,0,o],[11.2,.84,.84,.84,0,o]],(c,h)=>h>0?1974567:1250585,26),n.rod([o,0,-4.7],[o,0,-2.2],.02,2500911,.58,24),n.body([[l+.02,.79,.79,.79,0,o],[-1.7,.55,.55,.55,0,o]],526603,22),n.body([[11.18,.83,.83,.83,0,o],[11.75,.72,.72,.72,0,o]],4933183,22),n.body([[11.74,.7,.7,.7,0,o],[10.9,.02,.02,.02,0,o]],2301724,22),n.wing([[o,.75,5.3,5.6,.05],[o-.1*r,1.35,6.2,4.7,.045]],[.96,.27*r,0],1250585,2),n.wing([[o-.1*r,1.37,6.25,4.6,.05],[o-.78*r,4,8.35,2.7,.045]],[.96,.27*r,0],(c,h)=>c>.38&&c<.43&&h>.1&&h<.9?10692138:1974567,6);{const c=[.33,.24],h=[[2.2*r,c[0],-3.2],[3.1*r,c[1],-1.6],[3.1*r,c[1],8.2]];for(const[u,f]of[[h[0],h[1]],[h[1],h[2]]]){const d=f[0]-u[0],g=f[2]-u[2],v=Math.hypot(d,g),m=-g/v*.04,p=d/v*.04;n.quad([u[0]-m,u[1],u[2]-p],[f[0]-m,f[1],f[2]-p],[f[0]+m,f[1],f[2]+p],[u[0]+m,u[1],u[2]+p],10692138)}}}return{burners:[[4.55,0,11.65,.66,11],[-4.55,0,11.65,.66,11]]}}function k_(n){n.body([[-33,.04,.04,.04,-.75],[-31.6,.3,.26,.26,-.68],[-29,.7,.66,.62,-.5],[-26.5,1.02,1.05,.95,-.28],[-23.5,1.28,1.34,1.3,-.1],[-20,1.42,1.5,1.5,0],[10,1.42,1.5,1.5,0],[17,1.25,1.3,1.2,.1],[23,.75,.8,.7,.35],[28.6,.06,.08,.08,.6]],15987695,30);for(const s of[-1,1]){n.quad([.04*s,.62,-26.9],[.62*s,.42,-26.7],[.66*s,.86,-25.3],[.04*s,1.08,-25.4],1845043),n.quad([.66*s,.4,-26.6],[.98*s,.05,-26.1],[1.02*s,.4,-25],[.7*s,.82,-25.2],1845043);for(let r=-19.5;r<14;r+=.95)n.quad([1.425*s,.36,r],[1.425*s,.36,r+.24],[1.4*s,.62,r+.24],[1.4*s,.62,r],1845043);n.wing([[1.1*s,-1,-15.2,29.5,.022],[2.2*s,-1,-10.6,25.2,.024],[3.6*s,-.98,-6.6,21.4,.026],[6.2*s,-.94,-1.2,16,.028],[9.4*s,-.9,5.3,9.4,.03],[11.6*s,-.86,9.8,4.7,.03],[12.6*s,-.84,12.6,1.8,.03],[12.8*s,-.84,13.7,.7,.03]],[0,1,0],(r,o,l)=>l<0?13094097:o>.88?14343388:15987695,3);const a=5.4*s;n.body([[4.6,1.35,.5,.75,-1.65,a],[5.2,1.42,.6,.85,-1.65,a],[14,1.42,.65,.8,-1.6,a],[16.4,1.3,.55,.6,-1.5,a]],13094097,20,7),n.quad([a-1.25,-1.2,4.58],[a+1.25,-1.2,4.58],[a+1.25,-2.3,4.58],[a-1.25,-2.3,4.58],1316634);for(const r of[-.65,.65])n.body([[16.2,.55,.55,.55,-1.5,a+r],[17.3,.46,.46,.46,-1.45,a+r],[16.4,.02,.02,.02,-1.45,a+r]],5722443,14)}return n.wing([[0,1.1,11.5,13.2,.03],[0,3.6,16.6,8.6,.035],[0,7.2,20.9,4.6,.035],[0,8.6,23.2,2.4,.035]],[1,0,0],(s,a)=>a>.72||s<.2?15987695:Gm[6-Math.min(6,Math.floor((s-.2)/.8*7))],7),{burners:[[4.75,-1.45,17.1,.4,4.5],[6.05,-1.45,17.1,.4,4.5],[-4.75,-1.45,17.1,.4,4.5],[-6.05,-1.45,17.1,.4,4.5]]}}function L_(n){for(const o of[-1,1]){for(let l=0;l<60;l++){const c=l/60,h=(l+1)/60,u=hs(-5.2,4.8,c),f=hs(-5.2,4.8,h),d=l%5===4?9418461:16513002,g=(v,m,p)=>[(.05+.18*v+(3.95-.18)*v*m)*o,.05*v+.75*v*m,p];for(const[v,m,p]of[[0,.1,d],[.1,.12,14250618],[.12,1,d]])n.quad(g(c,v,u),g(h,v,f),g(h,m,f),g(c,m,u),p);n.quad([(.05+.18*c)*o,.05*c,u],[(.05+.18*h)*o,.05*h,f],[.02*o,-1.25*h,f],[.02*o,-1.25*c,u],l%5===4?9418461:15657174)}n.tri([.12*o,.03,-5.2+1.4],[.3*o,.12,2.6],[2.3*o,.62,2.9],15657174)}return{}}const zl=(n,t,e)=>{const i=(s,a)=>{const r=Math.sin(s*127.1+a*311.7)*43758.5453;return r-Math.floor(r)};return i(Math.floor(n/e),Math.floor(t/e))*.62+i(Math.floor((n+9)/(e*.5)),Math.floor((t+5)/(e*.5)))*.38};function I_(n){const r=l=>(c,h)=>h<-.25?10462892:zl(c*3,l,2.6)>.5?9081496:8160652,o=[-9.9,-9.2,-8,-6.6,-5,-3,0,4,6.5,7.6];n.body([[-9.9,.03,.03,.03,-.1],[-9.2,.29,.22,.2,-.08],[-8,.58,.42,.36,-.04],[-6.6,.82,.56,.5,0],[-5,1,.66,.6,.02],[-3,1.25,.72,.62,.05],[0,1.5,.72,.62,.05],[4,1.45,.58,.55,.05],[6.5,1.25,.4,.42,.03],[7.6,.95,.24,.28,.02]],(l,c,h)=>l===0?6252398:r(o[l])(h,c),20,1.55),n.body([[-7.3,.04,.03,.04,.4],[-6.7,.36,.38,.2,.42],[-5.8,.46,.62,.2,.44],[-4.8,.46,.6,.2,.46],[-3.7,.34,.36,.2,.55],[-2.6,.08,.1,.1,.72]],4864796,18);for(const l of[-1,1]){n.body([[-3.6,.5,.42,.6,-.12,1.5*l],[-2,.62,.5,.66,-.1,1.55*l],[1.5,.66,.5,.62,-.06,1.45*l],[5,.6,.42,.5,0,1.15*l],[6.6,.55,.36,.4,.02,.85*l]],(h,u)=>u<-.4?10462892:h%2?9081496:8160652,18,5),n.quad([1.02*l,.3,-4.1],[2*l,.3,-3.62],[1.95*l,-.7,-3.3],[1.02*l,-.7,-3.62],1119255),n.quad([1.02*l,.3,-4.1],[2*l,.3,-3.62],[2*l,.32,-3],[1.02*l,.32,-3],9081496),n.quad([2*l,.3,-3.62],[1.95*l,-.7,-3.3],[2*l,-.7,-2.6],[2.05*l,.3,-2.6],8160652),n.wing([[.3*l,-.06,-8.9,6.4,.012],[.95*l,.05,-6.6,5.4,.014],[1.25*l,.14,-4.4,4.4,.016]],[0,1,0],(h,u,f)=>f>0?8160652:10462892,2);const c=(h,u,f)=>u<.05?6252398:f<0?10462892:u>.84?8160652:zl(h*5*l+3,u*5,1.7)>.52?9081496:8160652;n.wing([[1.7*l,.2,-2.6,8.3,.04],[6.3*l,.02,1.75,2.45,.035],[6.78*l,0,2.6,1,.03]],[0,1,0],c,7),n.wing([[1.55*l,.42,1.7,4.3,.045],[2.75*l,2.75,3.25,2.35,.04],[2.95*l,3.1,3.85,1.35,.035]],[.89,-.46*l,0],(h,u)=>u<.05||h>.95?6252398:u>.72?8160652:zl(h*3,u*4+2,1.4)>.5?9081496:8160652,5),n.wing([[1.3*l,.06,4.7,3.7,.035],[3.5*l,.02,6.35,2.75,.03],[4.42*l,0,7.45,.8,.03]],[0,1,0],c,4),n.body([[6.4,.54,.36,.4,.02,.68*l],[7.4,.5,.33,.33,.02,.62*l],[8.2,.44,.14,.14,.02,.6*l]],h=>h?5525579:7170662,16,9),n.quad([.2*l,.14,8.19],[1*l,.14,8.19],[1*l,-.1,8.19],[.2*l,-.1,8.19],1380623)}return{burners:[[.6,.02,8.1,.26,5.5],[-.6,.02,8.1,.26,5.5]]}}function D_(n){const a=(r,o)=>r===1||r===4?9410460:o<-.3?8094601:7305085;n.body([[-8.3,.03,.03,.03,-.16],[-7.6,.3,.25,.24,-.13],[-7.4,.38,.32,.29,-.12],[-6.5,.6,.48,.44,-.06],[-5.2,.8,.62,.62,0],[-4.95,.84,.64,.64,0],[-3.4,1,.84,.78,.02],[-1,1.25,.98,.9,.02],[2.4,1.25,.86,.9,0],[4.8,.95,.66,.72,0],[5.9,.64,.6,.6,0]],a,20,1.75),n.body([[-6.5,.04,.03,.04,.38],[-5.9,.36,.38,.2,.42],[-5,.46,.6,.2,.46],[-4.1,.46,.58,.2,.5],[-3.2,.34,.36,.2,.62]],3813922,18);for(const r of[-1,1]){n.body([[-3.5,.42,.5,.5,-.1,1.2*r],[-1.8,.56,.56,.62,-.1,1.25*r],[1.5,.6,.52,.66,-.12,1.2*r],[4.4,.42,.36,.45,-.05,1.05*r]],(l,c)=>c<-.3?8094601:7305085,18,4),n.quad([.84*r,.38,-4.05],[1.62*r,.3,-3.55],[1.6*r,-.56,-3.3],[.84*r,-.58,-3.6],1119255),n.quad([.84*r,.38,-4.05],[1.62*r,.3,-3.55],[1.68*r,.4,-2.6],[.9*r,.44,-2.6],7305085),n.quad([1.62*r,.3,-3.55],[1.6*r,-.56,-3.3],[1.72*r,-.6,-2.4],[1.75*r,.32,-2.4],7305085),r<0&&n.body([[-3.2,.03,.03,.03,.5,-1.15],[-2.5,.16,.17,.1,.5,-1.15],[-1.2,.18,.16,.1,.48,-1.15],[.4,.03,.03,.03,.45,-1.15]],7305085,12);const o=(l,c,h)=>c<.05?6054761:c>.8&&c<.86?9410460:h<0?8094601:7305085;n.wing([[1.2*r,.24,-2.1,6.3,.045],[5.25*r,.08,1,1.8,.04],[5.33*r,.08,1.2,1.5,.03]],[0,1,0],o,6),n.wing([[1.25*r,.42,2.2,3,.05],[2.25*r,2.45,3.7,1.55,.045]],[.9,-.43*r,0],(l,c)=>c<.05||l>.94?6054761:c>.7&&c<.78?9410460:7305085,4),n.wing([[1*r,.02,4.2,2.8,.04],[3.35*r,0,6,1.45,.035]],[0,1,0],o,4),n.body([[2.5,.3,.2,.3,0,1*r],[5.4,.24,.14,.2,0,.95*r],[6.9,.05,.04,.05,0,.92*r]],7305085,12,3)}return n.body([[5.85,.62,.6,.6,0],[6.5,.56,.56,.56,0],[7.2,.46,.46,.46,0]],r=>r?5722700:6973024,20),n.body([[7.19,.45,.45,.45,0],[6.3,.02,.02,.02,0]],1380623,18),{burners:[[0,0,7,.42,6.5]]}}function U_(n){const a=(o,l)=>{const c=zl(o,l,1.5);return c>.62?5003362:c>.4?7635596:11122365},r=[-10.6,-9.8,-8.4,-6.6,-4.4,-1,3,6.5,9.6];n.body([[-10.6,.03,.03,.03,-.16],[-9.8,.3,.24,.24,-.12],[-8.4,.62,.48,.44,-.05],[-6.6,.84,.66,.58,.02],[-4.4,1,.82,.55,.08],[-1,1.15,.72,.4,.1],[3,1,.5,.32,.1],[6.5,.6,.32,.28,.08],[9.6,.12,.1,.1,.05]],(o,l,c)=>o===0?14146782:l<-.35?12174795:l>.4?5003362:a(c*2,r[o]),20,1.9),n.body([[-7.9,.04,.03,.04,.42],[-7.3,.34,.36,.2,.46],[-6.4,.44,.58,.2,.5],[-5.4,.42,.54,.2,.58],[-4.3,.26,.3,.2,.7]],3878684,18),n.wheel(.18,.72,-8.05,.07,.12);for(const o of[-1,1]){const l=(h,u,f)=>f<0?12174795:u<.04?14146782:a(h*5*o+20,u*8),c=(h,u,f)=>u<.05||h>.97?14146782:f<0?12174795:a(h*5*o+7,u*6+3);n.wing([[.7*o,.12,-6.9,13.2,.02],[1.45*o,.12,-5.3,12.4,.026],[2.4*o,.1,-3.1,10.6,.034],[2.9*o,.09,-2.3,9.2,.04]],[0,1,0],l,3),n.wing([[2.8*o,.09,-2.4,8.7,.042],[6.55*o,0,2.75,2.8,.036],[7.05*o,0,3.8,1.2,.03]],[0,1,0],c,6),n.body([[-3.4,.5,.42,.62,-.42,1.75*o],[-1.5,.62,.52,.7,-.4,1.75*o],[3,.66,.56,.68,-.3,1.72*o],[6,.62,.56,.6,-.14,1.7*o],[7.5,.56,.54,.54,-.06,1.68*o]],(h,u)=>u<0?12174795:7635596,18,3.4),n.quad([1.28*o,.02,-4.1],[2.26*o,.02,-3.6],[2.22*o,-1.02,-3.3],[1.28*o,-1.02,-3.55],1119255),n.quad([2.26*o,.02,-3.6],[2.22*o,-1.02,-3.3],[2.3*o,-1.05,-2.5],[2.33*o,.02,-2.5],11122365),n.quad([1.28*o,.02,-4.1],[1.28*o,-1.02,-3.55],[1.2*o,-1.05,-2.5],[1.2*o,.02,-2.5],11122365),n.body([[7.45,.55,.53,.53,-.06,1.68*o],[8.1,.5,.5,.5,-.04,1.67*o],[8.8,.4,.4,.4,-.02,1.66*o]],h=>h?6116942:8222059,18),n.body([[8.79,.39,.39,.39,-.02,1.66*o],[8,.02,.02,.02,-.02,1.66*o]],1380623,16),n.wing([[2.5*o,.25,4.3,2.9,.05],[3.45*o,2.3,6,1.45,.045]],[.9,-.42*o,0],(h,u)=>u<.06||h>.95?14146782:a(h*3+30,u*4),4),n.wing([[2.4*o,.05,5.7,3.4,.035],[5*o,0,8.1,1.35,.03]],[0,1,0],c,4)}return{burners:[[1.66,-.02,8.6,.38,6],[-1.66,-.02,8.6,.38,6]]}}function N_(n){n.body([[-12.3,.02,.02,.02,-.12],[-10.6,.42,.2,.17,-.1],[-8.6,.88,.42,.32,-.05],[-6.9,1.28,.72,.42,0],[-5.4,1.62,.98,.5,.02],[-3.4,2.1,1.05,.55,.05],[-1,2.75,.98,.55,.05],[1.5,3.1,.82,.5,.05],[4.5,3.05,.62,.42,.05],[7,2.3,.42,.32,.05],[9,.25,.08,.08,.05]],(s,a)=>a>0?2303791:1316379,28,1.12),n.quad([-.06,1.015,-5],[.06,1.015,-5],[.05,1.09,-2.4],[-.05,1.09,-2.4],1316379);for(const s of[-1,1]){n.quad([.4*s,.5,-7.35],[.72*s,.33,-7.15],[.76*s,.4,-6.45],[.42*s,.66,-6.5],4150630),n.wing([[2.3*s,.09,-.4,8,.026],[6*s,.05,2.5,3.7,.026],[6.1*s,.05,2.9,3,.022]],[0,1,0],(r,o,l)=>l>0?2303791:1316379,5);{const o=[[3.5*s,.215,1.9],[5.5*s,.16,3.4],[5.45*s,.145,5.3],[3.5*s,.16999999999999998,6.3]],l=.035;o.forEach((c,h)=>{const u=o[(h+1)%4],f=u[0]-c[0],d=u[2]-c[2],g=Math.hypot(f,d),v=-d/g*l,m=f/g*l;n.quad([c[0]-v,c[1],c[2]-m],[u[0]-v,u[1],u[2]-m],[u[0]+v,u[1],u[2]+m],[c[0]+v,c[1],c[2]+m],5857645)})}const a=2.15*s;n.body([[-.9,.98,.4,.86,-.32,a],[2,.98,.42,.88,-.3,a],[6,.86,.4,.66,-.2,a],[8.2,.62,.34,.4,-.02,a]],(r,o)=>o>.3?2303791:1316379,20,7),n.quad([a-.98*s,.05,-2],[a+1.02*s,.05,-1.3],[a+.86*s,-1.18,-.92],[a-.8*s,-1.18,-.92],395018),n.quad([a-.98*s,.05,-2],[a+1.02*s,.05,-1.3],[a+1*s,.1,-.8],[a-.98*s,.1,-.8],2303791),n.quad([a+1.02*s,.05,-1.3],[a+.86*s,-1.18,-.92],[a+.98*s,-1.18,-.5],[a+1.02*s,.05,-.5],1316379),n.quad([a-.98*s,.05,-2],[a-.8*s,-1.18,-.92],[a-.98*s,-1.18,-.5],[a-.98*s,.05,-.5],1316379),n.body([[-.2,.05,.05,.05,.62,a],[1,.6,.42,.4,.62,a],[2.6,.82,.66,.5,.58,a],[5,.84,.66,.5,.5,a],[7.4,.68,.48,.4,.36,a],[8.6,.5,.36,.34,.26,a]],(r,o)=>o>-.2?2303791:1316379,22),n.wing([[a+.05*s,1,3.5,4.2,.05],[a-.12*s,2.95,5.9,1.75,.045]],[.995,.09*s,0],(r,o)=>o>.74?1316379:2303791,4),n.body([[8.55,.52,.36,.42,.18,a],[8,.02,.02,.02,.18,a]],3814189,18,3)}return{burners:[[2.15,.14,8.4,.42,13],[-2.15,.14,8.4,.42,13]]}}function F_(n){n.body([[-8.4,.05,.05,.05,-.02],[-8.2,.13,.12,.12,-.02],[-7.4,.3,.3,.3,-.01],[-6.2,.5,.5,.5,0],[-5,.63,.64,.64,0],[-3.6,.7,.72,.72,0],[-2,.72,.73,.73,0],[-.9,.72,.73,.73,0],[.4,.72,.73,.73,0],[2.4,.72,.73,.73,0],[6.2,.72,.73,.73,0],[6.92,.66,.66,.66,0]],(l,c)=>l>5&&l<9&&c<-.12?14278368:c<-.3?1053206:1513757,28),n.body([[-6.5,.03,.03,.1,.44],[-5.9,.26,.24,.2,.5],[-5.35,.36,.36,.25,.53],[-4.4,.38,.37,.25,.53],[-3.5,.26,.28,.2,.52],[-2.9,.05,.12,.1,.6]],1513757,18);for(const l of[-1,1])n.quad([.06*l,.72,-6.02],[.3*l,.6,-5.88],[.38*l,.68,-5.25],[.16*l,.9,-5.3],7176070),n.body([[-4.35,.03,.05,.05,.04,.62*l],[-4.05,.16,.2,.2,.05,.64*l],[-3.2,.28,.29,.29,.06,.7*l],[-1.9,.4,.33,.33,.06,.75*l],[0,.43,.34,.34,.06,.75*l],[6,.43,.34,.34,.06,.75*l],[6.02,.02,.02,.02,.06,.75*l]],(c,h)=>h<-.3?1053206:1513757,20,3.2),n.wing([[1.05*l,.05,-.58,3.55,.05],[3.4*l,.05,1.33,.88,.05]],[0,1,0],(c,h,u)=>u<0?1053206:h<.08?4867132:h>.8?1908773:1513757,5),n.wing([[.95*l,-.06,3.5,2.4,.07],[2.68*l,-.53,5.7,.68,.06]],[.26*l,.966,0],(c,h,u)=>u<0?1053206:h<.1?4867132:1513757,4),n.rod([.95*l,.02,5.9],[.95*l,.02,7.1],.04,7828332);const o=(l,c,h,u,f)=>{for(let m=0;m<8;m++){const p=m/8,w=(m+1)/8,x=hs(l,c,p),y=hs(l,c,w),_=hs(h,u,p),S=hs(h,u,w),E=f((p+w)/2);for(const A of[-1,1])n.quad([0,x,_],[0,y,S],[.3*A*.5,y,6.27],[.3*A*.5,x,6.27],E);n.quad([-.3/2,x,6.27],[-.3/2,y,6.27],[.3/2,y,6.27],[.3/2,x,6.27],1053206)}for(const m of[c])n.tri([0,m,u],[-.3/2,m,6.27],[.3/2,m,6.27],1053206)};return o(.6,2.04,3.22,4.08,l=>l>.62&&l<.88?15774499:1513757),o(-.6,-1.78,3.2,3.85,()=>1053206),n.body([[6.9,.64,.64,.64,0],[6.91,.52,.52,.52,0]],2763824,24),n.body([[6.86,.42,.42,.42,0],[7.1,.5,.5,.5,0]],7828332,24),n.body([[7.09,.48,.48,.48,0],[6.7,.1,.1,.1,0]],1775896,24),{burners:[[0,0,7.05,.46,9]]}}function O_(n){n.body([[-18.6,.05,.05,.05,-1.25],[-18.4,.5,.45,.42,-1.25],[-17.8,1.05,.95,.75,-1.2],[-16.8,1.6,1.5,1.05,-1.1],[-15.6,2.02,2.05,1.3,-1],[-14.6,2.25,2.55,1.45,-.9],[-13.6,2.42,3.05,1.6,-.75],[-12.4,2.55,3.25,1.75,-.6],[-10.5,2.62,3.2,1.85,-.5],[9.5,2.62,3.1,1.9,-.45],[14.2,2.7,3,1.85,-.45],[14.6,2.6,2.85,1.75,-.45]],(o,l)=>o<1?3487546:l<-.42?1776928:o<3?l<.35?1776928:15658730:o<6&&l<.05?1776928:15658730,40,2.7),n.body([[14.6,2.6,2.85,1.75,-.45],[14.65,.02,.02,.02,-.2]],12171184,40,2.7);for(const o of[-1,1]){n.quad([0,1.5,-15.08],[.78*o,1.44,-14.95],[.72*o,2.3,-13.9],[0,2.38,-13.92],1776928);for(let l=0;l<9;l++){const c=-9+l*2.05;n.quad([2.66*o,.95,c],[2.66*o,.95,c+.42],[2.67*o,.62,c+.42],[2.67*o,.62,c],4868940)}n.quad([.08*o,1.55,-14.98],[.72*o,1.5,-14.88],[.66*o,2.2,-14],[.08*o,2.28,-14.05],1317408),n.quad([.82*o,1.47,-14.84],[1.4*o,1.27,-14.52],[1.26*o,2.02,-13.78],[.76*o,2.18,-13.96],1317408),n.quad([1.5*o,1.2,-14.42],[1.92*o,.9,-13.78],[1.72*o,1.72,-13.22],[1.36*o,1.97,-13.7],1317408),n.quad([.2*o,2.7,-12.75],[.75*o,2.67,-12.75],[.75*o,2.7,-12.15],[.2*o,2.73,-12.15],1317408),n.wing([[2.2*o,-1.95,-10.2,22.6,.02],[2.75*o,-1.95,-7.6,20.2,.026],[3.7*o,-1.93,-2.2,14.7,.045],[4.6*o,-1.9,1.1,11.3,.075],[6*o,-1.88,2.75,9.55,.085],[11.5*o,-1.75,8.35,3.6,.09],[11.9*o,-1.74,9.3,2.5,.07]],[0,1,0],(l,c,h)=>h<0?1776928:c<.05||l>.55&&c<.12?5593180:c>.985||l>.96?1776928:15658730,4),n.quad([2.8*o,-1.62,10.35],[10.9*o,-1.6,10.05],[10.9*o,-1.6,10.3],[2.8*o,-1.6,10.62],3882304),n.quad([2.2*o,2.12,-10],[2.2*o,2.12,8.2],[2.24*o,2,8.2],[2.24*o,2,-10],10132118),n.body([[8.2,.3,.05,.3,2.1,1.4*o],[8.9,.85,.65,.8,2.1,1.42*o],[10.2,1.18,1.2,1.1,2.15,1.45*o],[12,1.34,1.5,1.3,2.2,1.55*o],[14.8,1.42,1.55,1.4,2.2,1.62*o],[15.6,1.3,1.35,1.3,2.2,1.62*o],[15.65,.05,.05,.05,2.2,1.62*o]],l=>l<1?1776928:l>4?14474454:15658730,24,2.6),n.body([[15.5,.25,.25,.25,2.75,1.75*o],[16.7,.55,.55,.55,2.95,1.75*o]],3815478,18)}n.wing([[0,2.4,7.6,7.3,.075],[0,3.3,9.1,6.5,.08],[0,10.6,15.9,2.75,.08]],[1,0,0],(o,l)=>l<.05||o>.985||l>.6&&l<.68&&o>.3?1776928:o>.3&&l>.68?15132385:15658730,8);for(const[o,l]of[[0,1.75],[1.4,-.7],[-1.4,-.7]]){const c=l>0?.35:.12;n.body([[14.4,.42,.42,.42,l,o],[15,.72,.72,.72,l+c*.3,o],[16.2,1.02,1.02,1.02,l+c*.7,o],[17.5,1.17,1.17,1.17,l+c,o]],h=>h%2?5920080:7038302,26),n.body([[17.48,1.14,1.14,1.14,l+c,o],[15.2,.3,.3,.3,l+c*.3,o]],2170654,24)}return n.wing([[-2.5,-2.05,14.2,2.5,.12],[2.5,-2.05,14.2,2.5,.12]],[0,1,0],(o,l,c)=>c<0?1776928:11842478,2),{burners:[[0,2.1,17.4,1.05,24],[1.4,-.58,17.4,1.05,24],[-1.4,-.58,17.4,1.05,24]]}}function z_(n){n.body([[-44,.04,.04,.04,-.4],[-42.5,.5,.5,.5,-.37],[-39,1.35,1.35,1.35,-.28],[-34,2.2,2.2,2.2,-.15],[-27,2.95,2.95,2.95,-.05],[-19,3.32,3.32,3.32,0],[-11,3.38,3.38,3.38,0],[-3,3.38,3.38,3.38,0],[9,3.36,3.36,3.36,0],[18,3.05,3.05,3.05,.1],[26,2.35,2.35,2.35,.3],[33,1.4,1.4,1.4,.6],[38,.45,.45,.45,.85],[39,.05,.05,.05,.9]],(a,r)=>r<-.25?1382170:a===4&&r>-.1&&r<.12?13620182:1908772,36);for(const a of[-1,1]){n.quad([.03*a,3.4,-3],[.07*a,3.4,-3],[.07*a,3.4,9.4],[.03*a,3.4,9.4],3817285),n.wing([[1.9*a,-.5,-36,4.8,.06],[6.4*a,-.5,-32.2,1.7,.06]],[0,1,0],(o,l,c)=>c<0?1382170:l<.06?3356476:1908772,4),n.wing([[2.6*a,-.7,-7.5,21,.045],[10.6*a,-.7,4,9.2,.05]],[0,1,0],(o,l,c)=>c<0?1382170:l<.05?3356476:l>.84?2369581:1908772,6);const r=10.85*a;n.body([[-8.1,1.42,1.42,1.42,-1.95,r],[-7.6,1.62,1.62,1.62,-1.85,r],[-5,1.8,1.8,1.8,-1.42,r],[0,1.85,1.85,1.85,-.85,r],[6,1.85,1.85,1.85,-.65,r],[12,1.8,1.8,1.8,-.85,r],[15.5,1.68,1.68,1.68,-1.05,r]],(o,l)=>o===0?4014664:l<-.3?1382170:1908772,28),n.body([[-11.6,.02,.02,.02,-2.55,r],[-9.3,.72,.72,.72,-2.13,r],[-7.9,1.12,1.12,1.12,-1.9,r],[-6.4,1.05,1.05,1.05,-1.65,r]],o=>o===0?2764339:2303530,24),n.body([[-8,1.38,1.38,1.38,-1.94,r],[-6.3,1.05,1.05,1.05,-1.65,r]],526602,24),n.body([[15.5,1.68,1.68,1.68,-1.05,r],[15.3,.02,.02,.02,-1.05,r]],2500651,28);for(const[o,l]of[[1,1],[1,-1],[-1,1],[-1,-1]])n.body([[14.6,.24,.24,.24,-1.05+l*.72,r+o*.72],[16.3,.62,.62,.62,-1.05+l*.76,r+o*.76]],13081146,16),n.body([[16.29,.59,.59,.59,-1.05+l*.76,r+o*.76],[15,.15,.15,.15,-1.05+l*.72,r+o*.72]],1644310,16)}return n.wing([[0,1.6,22.5,10.5,.05],[0,10.4,31.5,4,.05]],[1,0,0],(a,r)=>r<.05?3356476:a>.62&&a<.72&&r>.05?13620182:1908772,7),{burners:[-1,1].flatMap(a=>[[1,1],[1,-1],[-1,1],[-1,-1]].map(([r,o])=>[10.85*a+r*.76,-1.05+o*.76,16.25,.55,22]))}}const B_={stunt:Vm,cessna:S_,spitfire:n=>E_(n),hornet:T_,jumbo:n=>A_(n),triplane:n=>R_(n),warthog:n=>C_(n),blackbird:n=>P_(n),concorde:n=>k_(n),raptor:n=>I_(n),lightning:n=>D_(n),felon:n=>U_(n),darkstar:n=>N_(n),paper:n=>L_(n),x15:n=>F_(n),shuttle:n=>O_(n),skylon:n=>z_(n)},Cd=new Map;function G0(n,t=0){const e=`${n} ${t}`;let i=Cd.get(e);if(!i){const s=new b_,a=(B_[n]??Vm)(s,Rd[t]??Rd[0]);Cd.set(e,i={props:[],burners:[],...a,g:s.mesh()})}return i}const Pd=new Map;function H_(n,t,e){const i=`${n} ${e}`,s=Pd.get(i);if(s)return s;const a=G0(n,t).g,r=a.getAttribute("position"),o=a.getAttribute("normal"),l=Ms(n),c=[.12,.38,.66][e],h=[.022,.012,.005][e]*l.nose,u=-.5,f=-.866,d=[];for(let v=0;v<r.count;v+=3){let m=1;for(let p=v;p<v+3;p++)m=Math.min(m,o.getY(p)*u+o.getZ(p)*f);if(!(m<c))for(let p=v;p<v+3;p++){const w=h*Math.min(1,(m-c)*6+.25);d.push(r.getX(p)+o.getX(p)*w,r.getY(p)+o.getY(p)*w,r.getZ(p)+o.getZ(p)*w)}}const g=new ve;return g.setAttribute("position",new oe(d.length?d:[0,0,0,0,0,0,0,0,0],3)),Pd.set(i,g),g}class cr extends hn{constructor(t,e=0,i=0){super(),this.paint=e,this.mesh=new Jt(G0("stunt",e).g,new je({glslVersion:Ve,vertexShader:M_,fragmentShader:__,side:Ne,transparent:i>0,...i>0?Bi:{},depthWrite:i===0,uniforms:{...Ft,uGhost:{value:i}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i?6:2,this.blur=new Ka({color:5857900,transparent:!0,opacity:i?.06:.16,...Bi,depthWrite:!1,side:Ne});for(const s of[15738904,1634400,15790320,16053492,16053492]){const a=new Jt(cr.bulb,new Ka({color:s}));a.frustumCulled=!1,this.lamps.add(a)}if(this.lamps.visible=!1,i&&this.lamps.scale.setScalar(0),this.add(this.mesh,this.spin,this.fire,this.glow,this.lamps),this.glow.visible=!1,!i)for(const s of this.air){const a=new Jt(this.mesh.geometry,s);a.renderOrder=7,a.frustumCulled=!1,this.glow.add(a)}this.become(t)}craft="";mesh;spin=new hn;fire=new hn;burn=0;wide=0;glow=new hn;hotness=0;static disc=new Au(1,40);static flame=new Cu(1,1,16,1,!0).rotateX(Math.PI/2).translate(0,0,.5);static bulb=new ku(1,10,8);lamps=new hn;lampR=.05;blur;hot=[16742954,16763024,10470655].map((t,e)=>new Ka({color:t,transparent:!0,opacity:[.3,.5,.75][e],...Bi,blendDst:$h,depthWrite:!1,side:Ne}));air=[16730652,16747082,16765608].map(t=>new Ka({color:t,transparent:!0,opacity:0,...Bi,blendDst:$h,depthWrite:!1,side:Ne}));become(t){if(t=Ms(t).id,t===this.craft)return;this.craft=t;const e=G0(t,this.paint);this.mesh.geometry=e.g,this.spin.clear(),this.fire.clear(),this.glow.children.forEach((i,s)=>{i.geometry=H_(t,this.paint,s)});{const i=e.g.getAttribute("position"),s=[0,0,0],a=[0,0,0],r=[0,0,0],o=(l,c)=>{l[0]=i.getX(c),l[1]=i.getY(c),l[2]=i.getZ(c)};for(let l=0;l<i.count;l++)i.getX(l)<s[0]&&o(s,l),i.getX(l)>a[0]&&o(a,l),i.getZ(l)>r[2]&&o(r,l);[s,a,r,s,a].forEach((l,c)=>this.lamps.children[c]?.position.set(l[0],l[1],l[2])),this.lampR=Math.max(.06,(a[0]-s[0])*.0065)}for(const[i,s,a,r]of e.props){const o=new Jt(cr.disc,this.blur);o.position.set(i,s,a),o.scale.setScalar(r),o.renderOrder=7,o.frustumCulled=!1,this.spin.add(o)}for(const[i,s,a,r,o]of e.burners)[1,.72,.45].forEach((l,c)=>{const h=new Jt(cr.flame,this.hot[c]);h.position.set(i,s,a),h.scale.set(r*l,r*l,o*l),h.userData.l=o*l,h.userData.r=r*l,h.renderOrder=7,h.frustumCulled=!1,this.fire.add(h)})}lights(t,e){if(this.lamps.visible=t>.02,!this.lamps.visible)return;const i=e%1.3,s=i<.05||i>.16&&i<.21;this.lamps.children.forEach((a,r)=>{a.scale.setScalar(this.lampR*t*(r>2?s?1.7:0:1)+1e-5)})}heat(t,e,i){this.hotness+=(t-this.hotness)*(1-Math.exp(-e*1.5));const s=this.hotness;this.glow.visible=s>.01,this.glow.visible&&this.air.forEach((a,r)=>{a.opacity=[.55,.6,.7][r]*Math.max(0,Math.min(1,s*1.6-r*.3))*(1+.07*Math.sin(i*37+r*2.1)+.05*Math.sin(i*91+r))})}engine(t,e,i,s=0){this.wide+=(s-this.wide)*(1-Math.exp(-e*2));const a=this.wide**2;this.burn+=(t-this.burn)*(1-Math.exp(-e*5)),this.fire.visible=this.burn>.02,this.fire.visible&&(this.fire.children.forEach((r,o)=>{r.scale.z=r.userData.l*this.burn*(1+.08*Math.sin(i*61+o*2))*(1+1.6*a),r.scale.x=r.scale.y=r.userData.r*(1+3.5*a)}),this.hot.forEach((r,o)=>{r.opacity=[.3,.5,.75][o]*(1-.62*a)}))}}const G_=Vt+"in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",Lr=`
uniform sampler2D uDepth; uniform mat4 uUnview; uniform vec4 uLens;
vec3 rayOf(vec2 uv) { return mat3(uUnview) * vec3((uv * 2.0 - 1.0) * uLens.xy, -1.0); }
float depthOf(vec2 uv) { float z = texelFetch(uDepth, ivec2(uv * vec2(textureSize(uDepth, 0))), 0).r; return z >= 0.9999999 ? 1e6 : uLens.z * uLens.w / (uLens.w - z * (uLens.w - uLens.z)); }
`,Wm=`
float before(vec2 at, float d) { if (d > 9e5) return 1.0; vec2 m = exp2(at * 20.0) - 1.0; float w = max(m.y, m.x * 0.12 + 15.0); return smoothstep(m.x - 1.7 * w, m.x + 1.5 * w, d); }
`,wc=Wm+`
uniform sampler2D uSkyKept, uSkyFar; uniform vec3 uSkyIs;
vec3 veil(vec3 c, vec3 p) { if (uSkyIs.z < 0.5) return c; vec2 uv = gl_FragCoord.xy * uSkyIs.xy; vec4 h = texture(uSkyKept, uv); float t = pow(max(h.a, 1e-4), before(texture(uSkyFar, uv).rg, length(p))); return c * t + h.rgb * (1.0 - t) / max(1.0 - h.a, 1e-3); }
`,V_=Vt+fn+Lr+`
in vec2 vUv; layout(location = 0) out vec4 o; layout(location = 1) out vec4 oAt; uniform sampler3D uVol; uniform int uSteps; uniform vec2 uGusts; uniform vec4 uTurn;
float hg(float c, float g) { return (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * c, 1.5) * 0.0796; }
// where a heap stands leans and wanders with height: without this every cloud is a column straight up out of the map
float lean_ = 0.0; void leans(vec3 p) { lean_ = textureLod(uVol, (vec3(p.x, p.y + uEye, p.z) + vec3(uGusts.x, 0.0, uGusts.y)).zxy / 2900.0, 0.0).r - 0.5; }
// the cloud at a point: a heap has a flat foot, and its top is as high as its kind and its place in the map say. h: how high the point is, 0 its foot and 1 its own top
float shape(vec3 p, out float h) {
  float y = (p.y + uEye - uCloudIs.x) / (uCloudIs.y - uCloudIs.x); h = 0.0; if (y <= 0.0 || y >= 1.0) return 0.0;
  vec2 m = heap(p.xz + vec2(1500.0, -1150.0) * lean_ * mix(1.0, 0.45, uCloudKind.y) * (1.0 + 0.9 * uCloudKind.x)); if (m.x <= 0.0) return 0.0;
  // the heart of a heap stands over its shoulders, and the more it is a tower the fewer of them reach the top. A flat sheet has next to no difference
  float top = mix(0.25 + 0.75 * pow(m.x, 0.7), 0.16 + 0.80 * pow(m.y, 1.0 + 2.2 * uCloudKind.x), min(uCloudKind.x * 3.0, 1.0)); h = min(y / top, 1.0);
  float tall = uCloudIs.y - uCloudIs.x, b = min(m.x * mix(1.8, 2.8, uCloudKind.x), 1.0) * smoothstep(0.0, 70.0, y * tall) * (1.0 - smoothstep(top - min(0.42 * top, 750.0 / tall), top, y));
  // what cannot rise any more spreads: a storm's anvil, flat above, thin at its edge
  if (uCloudKind.z > 0.0 && y > 0.70) { float a = uCloudKind.z * smoothstep(0.74, 0.84, m.y) * smoothstep(0.86 - 0.16 * smoothstep(0.76, 0.96, m.y), 0.90, y) * (1.0 - smoothstep(0.93, 0.995, y)); if (a > b) { b = a * 0.85; h = 0.9; } }
  return b;
}
float body(vec3 p, out float h) { leans(p); return shape(p, h); }
float eaten(vec3 p, float b, float h) {
  vec3 q = vec3(p.x, p.y + uEye, p.z) + vec3(uGusts.x, 0.0, uGusts.y);
  float a = textureLod(uVol, q / 1450.0, 0.0).r * 0.62 + textureLod(uVol, q.zxy / 390.0, 0.0).r * 0.38;
  // a tower is made of bigger billows than a puff is
  if (uCloudKind.x > 0.4) a = mix(a, 0.60 * textureLod(uVol, q.yzx / 3700.0, 0.0).r + 0.45 * a, smoothstep(0.4, 0.8, uCloudKind.x));
  // the foot is torn, the top is billows
  return clamp((b - (1.0 - a) * mix(0.70, 1.0, h) * (1.0 - 0.30 * b) * (1.0 - 0.75 * uCloudKind.y)) * 3.2, 0.0, 1.0);
}
// Middle and high cloud is thin for how wide it is: a sheet, as round as the Earth, at its own height over the sea. Where the look crosses it, how much of it is
// there, and how lit; or nothing (w = 1). In front of the heaps or behind them is for main() to say.
float map_(vec2 q, float k, float foot) { return textureLod(uCloudMap, q * k, max(0.0, log2(foot * k / 62.5))).r; }
float mackerel(vec2 q, float foot) {
  // the map less itself blurred is its smallest heaps alone; long slow swells and gaps lie over them
  float m = map_(q, 1.35, foot) - textureLod(uCloudMap, q * 1.35, 4.2).r, n = map_(q.yx + 0.37, 2.1, foot) - textureLod(uCloudMap, (q.yx + 0.37) * 2.1, 4.2).r, swell = sin(dot(q, vec2(31.0, 13.0)) + 5.0 * textureLod(uCloudMap, q * 0.21, 3.0).r), gap = textureLod(uCloudMap, q * 0.33 + 0.71, 2.5).r;
  return smoothstep(0.0, 0.34, 0.80 * m + 0.50 * n + 0.09 * swell + 0.80 * (gap - 0.5) + 0.45 * (uSheets.x - 0.62));
}
float tails(vec2 q, float foot) {
  // ice falling out of the wind: long threads that hook and part, in some places and not in others
  vec2 w = q + 0.34 * vec2(textureLod(uCloudMap, q * 0.11, 3.5).r, textureLod(uCloudMap, q.yx * 0.09 + 0.4, 3.5).r) + 0.035 * vec2(textureLod(uCloudMap, q * 0.7, 2.0).r, textureLod(uCloudMap, q.yx * 0.63 + 0.2, 2.0).r); w = mat2(0.86, 0.51, -0.51, 0.86) * w;
  float place = textureLod(uCloudMap, w * vec2(0.13, 0.21), 2.0).r, a = map_(w * vec2(0.22, 1.3), 1.0, foot), b = map_(w * vec2(0.52, 3.7) + 0.31, 1.0, foot), c = map_(w * vec2(1.3, 9.1) + 0.67, 1.0, foot * 3.0);
  return smoothstep(0.62, 1.25, 0.66 * place + 0.34 * a + 0.30 * b + 0.18 * c + 0.30 * (uSheets.z - 0.45)) * (0.25 + 0.75 * b);
}
vec4 sheet(vec3 d, float px, float height, bool high, out float t) {
  float lo = height - uEye, bow = max((1.0 - d.y * d.y) / 12756274.0, 1e-12), dl = d.y * d.y + 4.0 * bow * lo; t = 0.0; if (dl <= 0.0 || (high ? uSheets.z + uSheets.w : uSheets.x) < 0.005) return vec4(0.0, 0.0, 0.0, 1.0);
  float s = sqrt(dl); if (lo > 0.0) { if (d.y + s <= 0.0) return vec4(0.0, 0.0, 0.0, 1.0); t = 2.0 * lo / (d.y + s); } else { if (d.y >= 0.0) return vec4(0.0, 0.0, 0.0, 1.0); t = 2.0 * -lo / (-d.y + s); }
  vec2 q = (d.xz * t) * uCloudAt.z + uCloudAt.xy; float foot = 0.4 * t * px / sqrt(max(s, 0.03)), mu = dot(d, uSun), much, lit = 1.0, slant = 1.0 / max(s, 0.16);
  if (high) {
    // a veil of ice bends the sun by twenty-two degrees and no less: a ring, red within
    float ring = acos(clamp(mu, -1.0, 1.0)) * 57.2958 - 21.7, v = uSheets.w * (0.20 + 0.16 * textureLod(uCloudMap, q * 0.17, 2.0).r); much = v * slant + 1.25 * uSheets.z * tails(q, foot) * mix(1.0, slant, 0.35);
    lit = 1.0; vec3 c = uSkyUp * 0.75 + uSunlight * (0.26 + 0.16 * pow(max(mu, 0.0), 8.0) + 0.4 * pow(max(mu, 0.0), 60.0)) + uWarm * 0.30 * uHour.x + uHour.z * vec3(0.5, 0.56, 0.7);
    vec3 halo = vec3(exp(-pow(ring / 0.75, 2.0)), exp(-pow((ring - 0.55) / 0.85, 2.0)), exp(-pow((ring - 1.0) / 1.0, 2.0))) * step(-3.0, ring) + 0.35 * smoothstep(-0.3, 0.6, ring) * exp(-max(ring, 0.0) / 4.5);
    c += uSunlight * halo * 0.55 * smoothstep(0.1, 0.8, uSheets.w) * (lo > 0.0 ? 1.0 : 0.0); float T = exp(-much), fog, w = lost(d * t, fog); float near = smoothstep(20.0, 260.0, abs(lo)); T = mix(1.0, T, near); return vec4(mix(c, skyBy(clamp(t / 8000.0, 1.0, 35.0), d), w) * (1.0 - T), T);
  }
  float cells = 0.0, side = 0.0; if (uSheets.y > 0.01) { cells = mackerel(q, foot); side = cells - mackerel(q + uSun.xz * 0.016, foot); }
  float flat_ = uSheets.x * (1.1 + 1.3 * textureLod(uCloudMap, q * 0.21 + 0.13, 2.2).r); much = mix(flat_ * slant, 2.6 * cells * smoothstep(0.0, 0.25, uSheets.x) * mix(1.0, slant, 0.3), uSheets.y);
  // from above all of the sun; from under it what comes through, and the thick of each heap is grey
  float through = lo > 0.0 ? 0.20 + 0.80 * exp(-0.85 * much / slant * mix(1.0, 1.5, uSheets.y)) : 0.92; lit = clamp(through * (1.0 + 1.5 * side), 0.10, 1.5);
  vec3 c = uSkyUp * (lo > 0.0 ? 0.62 : 0.85) + uSkyDown * (lo > 0.0 ? 0.30 : 0.0) + uSunlight * lit * (0.30 + 0.30 * pow(max(mu, 0.0), 10.0)) + uWarm * 0.22 * uHour.x * lit + uHour.z * vec3(0.8, 0.9, 1.15);
  float T = mix(1.0, exp(-much), smoothstep(20.0, 320.0, abs(lo))), fog, w = lost(d * t, fog); return vec4(mix(c, skyBy(clamp(t / 8000.0, 1.0, 35.0), d), w) * (1.0 - T), T);
}
// the heaps along a look: their light, how much is seen through them, how far they are and how deep
vec4 heaps_(vec3 d, out vec2 at) {
  ivec2 c = ivec2(gl_FragCoord.xy) & 3; vec4 none = vec4(0.0, 0.0, 0.0, 1.0); at = vec2(0.0);
  int b = ((c.x ^ c.y) & 1) * 8 + (c.y & 1) * 4 + (((c.x ^ c.y) >> 1) & 1) * 2 + ((c.y >> 1) & 1); float off = fract((float(b) + 0.5) / 16.0 + uTurn.z), mu = dot(d, uSun);
  if (uCloudIs.z <= 0.01) return none;
  // between the clouds' foot and their top, on a round Earth: from under them, from among them or from far above, as far as the horizon
  float lo = uCloudIs.x - uEye, hi = uCloudIs.y - uEye, bow = max((1.0 - d.y * d.y) / 12756274.0, 1e-12), far = 90000.0 + 1.2 * sqrt(12756274.0 * uEye), t0 = 0.0, t1 = 0.0;
  float dl = d.y * d.y + 4.0 * bow * lo, dh = d.y * d.y + 4.0 * bow * hi;
  if (lo > 0.0) { t0 = 2.0 * lo / (d.y + sqrt(dl)); t1 = 2.0 * hi / (d.y + sqrt(dh)); if (d.y + sqrt(dl) <= 0.0) return none; }
  else if (hi < 0.0) { if (d.y >= 0.0 || dh <= 0.0) return none; t0 = 2.0 * -hi / (-d.y + sqrt(dh)); t1 = dl > 0.0 ? 2.0 * -lo / (-d.y + sqrt(dl)) : (-d.y + sqrt(dh)) / (2.0 * bow); }
  else t1 = d.y < 0.0 && dl > 0.0 ? 2.0 * -lo / (-d.y + sqrt(dl)) : (-d.y + sqrt(max(dh, 0.0))) / (2.0 * bow);
  t1 = min(min(t1, t0 + 45000.0 + 0.06 * far), far); if (t1 <= t0) return none;
  // the steps are short near the eye and long far off
  float L = t1 - t0, bend_ = mix(1.0, 2.1, smoothstep(2500.0, 16000.0, L)), mean = 0.0, square = 0.0, sum = 0.0, thick = uCloudIs.w * 0.014; float phase = 0.70 * hg(mu, 0.62) + 0.30 * hg(mu, -0.22) + 0.012;
  float many = min(48.0, float(uSteps) * mix(1.0, 1.9, smoothstep(3500.0, 9000.0, uCloudIs.y - uCloudIs.x))), last = t0; vec3 col = vec3(0.0); float T = 1.0;
  for (int i = 0; i < 48; i++) {
    if (float(i) >= many || T < 0.02) break;
    float next = t0 + L * pow(min((float(i) + 1.0) / many, 1.0), bend_), dt = next - last, from = last; last = next; vec3 p = d * (from + dt * off); p.y += sag(p);
    // nothing about here: on. Something: this step again in four, finer, for its edges
    float h, m = max(body(p, h), body(d * (from + dt * 0.5) + vec3(0.0, sag(p), 0.0), h)); if (m <= 0.0) continue;
    float up, s = -1.0;
    for (int k = 0; k < 4; k++) {
      float t = from + dt * (float(k) + off) * 0.25; p = d * t; p.y += sag(p); m = body(p, h); if (m <= 0.0) continue; m = eaten(p, m, h); if (m <= 0.01) continue;
      // how deep toward the sun it lies, asked where the look first meets something: four looks, each further. At a low sun a tower's shade lies kilometres long over what is lower
      if (s < 0.0) { vec3 q = p; s = 0.0; q += uSun * 90.0; s += shape(q, up) * 160.0; q += uSun * 250.0; s += shape(q, up) * 420.0; q += uSun * 760.0; s += shape(q, up) * 900.0; q += uSun * 1900.0; s += shape(q, up) * 1500.0; }
      float in_ = eaten(p + uSun * 70.0, shape(p + uSun * 70.0, up), up), tau = (s * 0.8 + in_ * 260.0) * thick * 0.62, sun = max(exp(-tau), 0.30 * exp(-tau * 0.20)), g = exp(-m * thick * dt * 0.25), dark = 1.0 - 0.5 * exp(-m * 2.2);
      vec3 l = uSunlight * sun * phase * 9.5 * dark + uSkyUp * (0.26 + 0.40 * h + 0.34 * clamp((p.y + uEye - uCloudIs.x) / (uCloudIs.y - uCloudIs.x), 0.0, 1.0)) * (1.0 - 0.35 * m) + uSkyDown * 0.42 * (1.0 - h) + uHour.z * vec3(1.6, 1.8, 2.3) * (0.35 + 0.65 * h) + LAMP * 0.030 * uHour.y * (1.0 - h);
      float w = T * (1.0 - g); col += w * l; mean += w * t; square += w * t * t; sum += w; T *= g;
    }
  }
  if (sum < 0.0005) return none; mean /= sum; float deep = sqrt(max(square / sum - mean * mean, 0.0));
  float fog, w = lost(d * mean, fog); w = max(w, smoothstep(0.55, 0.95, mean / far)); at = vec2(mean, deep); return vec4(mix(col, skyBy(clamp(mean / 8000.0, 1.0, 35.0), d) * sum, w), T);
}
// b behind a: what is seen of both, and where the most of it is
void behind(inout vec4 a, inout vec2 at, vec4 b, vec2 bt) { if (a.a * (1.0 - b.a) > 1.0 - a.a) at = bt; a = vec4(a.rgb + a.a * b.rgb, a.a * b.a); }
void main() {
  vec3 d = normalize(rayOf(vUv + uTurn.xy)); float px = length(dFdx(d)) + 1e-5; vec2 at, ht; float mt, tt; o = vec4(0.0, 0.0, 0.0, 1.0); at = vec2(6e4, 1e3);
  vec4 h = heaps_(d, ht), m = sheet(d, px, uSheetsAt.x, false, mt), t = sheet(d, px, uSheetsAt.y, true, tt); vec2 ma = vec2(mt, 0.02 * mt), ta = vec2(tt, 0.02 * tt);
  // under a sheet it is behind the heaps, over it before them
  if (uEye > uSheetsAt.y) behind(o, at, t, ta); if (uEye > uSheetsAt.x) behind(o, at, m, ma); behind(o, at, h, ht); if (uEye <= uSheetsAt.x) behind(o, at, m, ma); if (uEye <= uSheetsAt.y) behind(o, at, t, ta);
  oAt = vec4(log2(1.0 + at.x) / 20.0, log2(1.0 + at.y) / 20.0, 0.0, 1.0);
}`,W_=Vt+Lr+`
in vec2 vUv; layout(location = 0) out vec4 o; layout(location = 1) out vec4 oAt; uniform sampler2D uNow, uNowAt, uOld, uOldAt; uniform vec4 uTurn, uWas; uniform mat4 uBack; uniform vec3 uGone; uniform float uShare, uSoft;
// a kept picture is moved every frame, and a plain look between its points would blur it a little each time: four by four, the middle ones sharpened
vec4 sharp(sampler2D t, vec2 uv) {
  vec2 n = vec2(textureSize(t, 0)), p = uv * n, c = floor(p - 0.5) + 0.5, f = p - c, f2 = f * f, f3 = f2 * f, w0 = f2 - 0.5 * (f3 + f), w1 = 1.5 * f3 - 2.5 * f2 + 1.0, w3 = 0.5 * (f3 - f2), w2 = 1.0 - w0 - w1 - w3, s = w1 + w2, m = (c + w2 / s) / n, a = (c - 1.0) / n, b = (c + 2.0) / n;
  vec4 v = texture(t, m) * s.x * s.y + texture(t, vec2(m.x, a.y)) * s.x * w0.y + texture(t, vec2(a.x, m.y)) * w0.x * s.y + texture(t, vec2(b.x, m.y)) * w3.x * s.y + texture(t, vec2(m.x, b.y)) * s.x * w3.y; return v / (s.x * s.y + s.x * w0.y + w0.x * s.y + w3.x * s.y + s.x * w3.y);
}
void main() {
  vec2 n = vec2(textureSize(uNow, 0)), x = vUv * n - uTurn.xy * n; ivec2 b = ivec2(floor(x)); vec4 s = vec4(0.0), m1 = vec4(0.0), m2 = vec4(0.0), at = vec4(0.0); float w = 0.0, wa = 0.0, best = 0.0;
  for (int j = -1; j < 2; j++) for (int i = -1; i < 2; i++) {
    ivec2 q = b + ivec2(i, j); vec2 g = vec2(q) + 0.5 - x; q = clamp(q, ivec2(0), ivec2(n) - 1); vec4 c = texelFetch(uNow, q, 0), t = texelFetch(uNowAt, q, 0); float k = exp(-mix(2.6, 0.5, uSoft) * dot(g, g)), ka = k * (1.0 - c.a + 1e-3);
    s += k * c; w += k; at += ka * t; wa += ka; best = max(best, k); m1 += c; m2 += c * c;
  }
  s /= w; at /= wa; m1 /= 9.0; vec4 off = sqrt(max(m2 / 9.0 - m1 * m1, vec4(0.0))) * 2.6 + 0.006;
  vec3 p = normalize(rayOf(vUv)) * (exp2(at.r * 20.0) - 1.0) + uGone, q = (uBack * vec4(p, 0.0)).xyz; vec2 uv = q.xy / max(-q.z, 1e-3) / uWas.xy * 0.5 + 0.5; float share = min(1.0, uShare * mix(0.35 + 0.95 * best, 1.0, uSoft));
  if (q.z > -0.01 || any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) share = 1.0;
  if (share < 1.0) { vec4 h = clamp(mix(texture(uOld, uv), sharp(uOld, uv), 0.6), m1 - off, m1 + off); s = mix(h, s, share); at = mix(texture(uOldAt, uv), at, share); }
  o = vec4(max(s.rgb, 0.0), clamp(s.a, 0.0, 1.0)); oAt = at;
}`,q_=Vt+fn+Lr+`
in vec2 vUv; out vec4 o; uniform int uShafts; uniform float uShaft;
float hg(float c, float g) { return (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * c, 1.5) * 0.0796; }
void main() {
  vec3 r = rayOf(vUv); float len = length(r), far = depthOf(vUv) * len; vec3 d = r / len, got = vec3(0.0); ivec2 c = ivec2(gl_FragCoord.xy) & 3; float left = 1.0;
  int b = ((c.x ^ c.y) & 1) * 8 + (c.y & 1) * 4 + (((c.x ^ c.y) >> 1) & 1) * 2 + ((c.y >> 1) & 1); float off = (float(b) + 0.5) / 16.0, mu = dot(d, uSun);
  if (uShafts > 0 && uShaft > 0.0) {
    float R = min(far, 5200.0), last = 0.0, light_ = 0.0, dark = 0.0, T = 1.0, phase = 0.82 * hg(mu, 0.76) + 0.18 * hg(mu, 0.1);
    for (int i = 0; i < 24; i++) {
      if (i >= uShafts) break; float u = (float(i) + off) / float(uShafts), t = R * u * u, next = R * pow((float(i) + 1.0) / float(uShafts), 2.0), dt = next - last; last = next; vec3 p = d * t;
      float air_ = 2.1e-5 * uAir.x * exp(-max(uEye + p.y, 0.0) / 2600.0) * 3.2 + uAir.y * exp(-max((uEye + p.y - uAir.w) / uAir.z, -1.0)), on = 1.0;
      if (uShadowIs.x > 0.0) { int n = int(uShadowIs.y + 0.5); for (int k = 0; k < 3; k++) { if (k >= n) break; if (inside_(k, p) > 0.0) { vec4 q = uShadowOf[k] * vec4(p, 1.0); on = mix(1.0, texture(uShadowMap, q.xyz), uShadowIs.x); break; } } }
      on *= cloudShade(p); float g = exp(-air_ * dt); light_ += T * (1.0 - g) * on; dark += T * (1.0 - g) * (1.0 - on); T *= g;
    }
    // what the sun lights in the air is added, and where it is kept out the haze is that much darker
    got = uSunlight * light_ * phase * 4.2 * uShaft; float k = 1.0 - 0.42 * dark * uShaft; left *= k;
  }
  o = vec4(got, left);
}`,$_=Vt+Lr+`
in vec2 vUv; out vec4 o; uniform sampler2D uFrom;
void main() {
  ivec2 n = textureSize(uFrom, 0), at = ivec2(gl_FragCoord.xy); float d = min(depthOf(vUv), 9000.0), w = 0.0; vec4 s = vec4(0.0);
  // a four by four box twice over: the pattern the rays were started in still cancels to nothing, and one ray's luck is a soft blot, not a square
  for (int j = -3; j < 4; j++) for (int i = -3; i < 4; i++) { ivec2 q = clamp(at + ivec2(i, j), ivec2(0), n - 1); float e = min(depthOf((vec2(q) + 0.5) / vec2(n)), 9000.0), k = float((4 - abs(i)) * (4 - abs(j))) * (exp(-4.0 * abs(log(e / d))) + 1e-4); s += k * texelFetch(uFrom, q, 0); w += k; }
  o = s / w;
}`,qm=Wm+`
uniform sampler2D uSkyKept, uSkyFar, uHaze; uniform vec2 uHazy;
vec4 over(vec2 uv, float seen, bool fine) {
  vec4 a = vec4(0.0, 0.0, 0.0, 1.0); float len = length(vec3((uv * 2.0 - 1.0) * uLens.xy, 1.0));
  if (uHazy.y > 0.5) {
    // the light in the near air, from the four small points about this one. Of one that looked further than this, so much as lies before it
    vec2 n = vec2(textureSize(uHaze, 0)), q = uv * n - 0.5, f = fract(q); ivec2 b = ivec2(floor(q)); float d = min(depthOf(uv), 5200.0), w = 0.0; vec4 s = vec4(0.0);
    for (int i = 0; i < 4; i++) { ivec2 o = ivec2(i & 1, i >> 1), p = clamp(b + o, ivec2(0), ivec2(n) - 1); float e = min(depthOf((vec2(p) + 0.5) / n), 5200.0), part = min(d / e, 1.0), k = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y) * (e > d ? 0.05 + 0.95 * part : exp(-8.0 * log(d / e)) + 1e-3) + 1e-6; vec4 h = texelFetch(uHaze, p, 0); s += k * vec4(h.rgb * part, mix(1.0, h.a, part)); w += k; }
    a = s / w;
  }
  if (uHazy.x > 0.5) {
    // an edge is part one thing and part another: how much of the cloud lies before it is asked of what is on either side of it too
    vec4 h = texture(uSkyKept, uv); if (h.a < 0.999) {
      vec2 at = texture(uSkyFar, uv).rg, px = 0.5 / vec2(textureSize(uDepth, 0)); float part = before(at, depthOf(uv) * len);
      if (fine) { for (int i = 0; i < 4; i++) part += before(at, depthOf(uv + px * vec2(float(i & 1) * 2.0 - 1.0, float(i >> 1) * 2.0 - 1.0) * 1.02) * len); part *= 0.2; }
      float t = pow(max(h.a, 1e-4), part); a = vec4(h.rgb * (1.0 - t) / max(1.0 - h.a, 1e-3) + a.rgb * t, a.a * t);
    }
  }
  seen = clamp(seen, 0.0, 1.0); return vec4(a.rgb * seen, mix(1.0, a.a, seen));
}`,Qa=n=>({mx:sn(n.lon),my:Qe(n.lat),alt:n.alt,k:kr(n.lat)});class X_{mx=0;my=0;alt=0;k=1;at={lon:0,lat:0,alt:0};set(t){this.at=t,this.mx=sn(t.lon),this.my=Qe(t.lat),this.alt=t.alt,this.k=kr(t.lat)}see(t){return[qn(sn(t.lon)-this.mx)*this.k,t.alt-this.alt,(Qe(t.lat)-this.my)*this.k]}place(t,e){const i=this.k/e.k;t.position.set(qn(e.mx-this.mx)*this.k,e.alt-this.alt,(e.my-this.my)*this.k),t.scale.set(i,1,i)}}const Sn=[{name:"Rainbow",bands:[16726832,16749824,16766474,3458905,689407,6184166,12540658]},{name:"Sunset",bands:[16769162,16757847,16742989,15877994,10893964,5910415,2827366]},{name:"Sea",bands:[15400949,11071712,6084310,2861529,2061513,1787550,1452646]},{name:"Smoke",bands:[16777215,16053494,15329774,16777215,15329774,16053494,16777215]},{name:"Candy",bands:[16736162,16777215,16736162,16777215,16736162,16777215,16736162]},{name:"Wasp",bands:[16766474,1710618,16766474,1710618,16766474,1710618,16766474]},{name:"Forest",bands:[15333288,11918683,7126858,3119440,1733458,1200191,799532]},{name:"Red",bands:[12785180,14492198,15740976,16071736,15740976,14492198,12785180]},{name:"Orange",bands:[14244864,15757320,16745490,16748576,16745490,15757320,14244864]},{name:"Yellow",bands:[14723072,15908362,16765466,16768060,16765466,15908362,14723072]},{name:"Green",bands:[1542716,2139722,2932826,3985e3,2932826,2139722,1542716]},{name:"Blue",bands:[677304,944854,1736944,3182842,1736944,944854,677304]},{name:"Violet",bands:[5909160,7354566,9063648,10117356,9063648,7354566,5909160]},{name:"Pink",bands:[13904512,15484054,16409260,16742584,16409260,15484054,13904512]},{name:"White",bands:[14212324,15527924,16777215,16777215,16777215,15527924,14212324]},{name:"Ember",bands:[3803652,11017734,16734730,16760896,16734730,11017734,3803652],does:1},{name:"Neon",bands:[16716947,3149884,3149884,58879,3149884,3149884,16716947],does:2},{name:"Aurora",bands:[736604,1212522,3135114,10354608,4638920,5921488,8007582],does:3},{name:"Finish flag",bands:[16777215,16777215,16777215,16777215,16777215,16777215,16777215],does:4},{name:"Gold dust",bands:[9067018,13142552,15250480,16767072,15250480,13142552,9067018],does:5},{name:"Shock wave",bands:[10474751,13166847,15792895,16777215,15792895,13166847,10474751],does:6}],V0=3.2,kd=48,Ld=96,qu=n=>Math.max(V0,n*.5),Y_=Vt+ai+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uPixel, uHalf;
in vec3 position; in vec3 wing; in vec2 at; out vec3 vP; out float vX; out float vT;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float d = length(p);
  // never thinner than a few pixels, however far: the sky is meant to be read from a distance
  float half_ = max(uHalf, d * uPixel * 1.6);
  p += wing * at.x * half_; p = bend(p); vP = p; vX = at.x * 0.5 + 0.5; vT = at.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,j_=Vt+fn+wc+`
uniform vec3 uBands[7]; uniform float uDone, uGlow, uDoes, uLeast; uniform vec2 uNear; in vec3 vP; in float vX; in float vT; out vec4 o;
void main() {
  // how near the eye it is, asked at every point: asked at its corners, which at speed are thirty metres apart, the whole near end of it brightened and
  // paled ten times a second as they went by
  float d = length(vP), edge = smoothstep(0.0, 0.03 + fwidth(vX), vX) * smoothstep(0.0, 0.03 + fwidth(vX), 1.0 - vX), a_ = 0.9 * edge * smoothstep(uNear.x * 0.35, uNear.x, d) * mix(0.55, 1.0, smoothstep(uNear.x, uNear.y, d)) * (1.0 - smoothstep(60000.0, 110000.0, d)); if (a_ < uLeast) discard;
  // patterns are laid by the seconds it was flown in; each goes to its own mean before it is finer than a pixel
  float shift = uDoes == 3.0 ? 1.6 * sin(vT * 0.9 + uTime * 0.7) + 0.8 * sin(vT * 2.3 - uTime * 0.4) : 0.0, fine = 1.0 - smoothstep(0.25, 0.8, fwidth(vT * 10.0));
  float x = clamp(vX * 7.0 + shift, 0.0, 6.999), w = max(fwidth(x), 0.02), i = floor(x), e = clamp((fract(x) - 1.0 + w * 0.5) / w + 0.5, 0.0, 1.0);
  int a = int(clamp(i, 0.0, 6.0)), b = min(a + 1, 6);
  vec3 c = mix(uBands[a], uBands[b], fract(x) > 0.5 ? e : 0.0);
  if (uDoes == 3.0) c = mix(uBands[a], uBands[b], fract(x)) * 1.25;
  if (uDoes == 1.0) c *= 1.2 + 1.3 * mix(0.5, noise(vec2(vX * 5.0, vT * 6.0 - uTime * 3.0)), fine);
  if (uDoes == 2.0) c *= 1.5 + 2.2 * smoothstep(0.75, 1.0, 1.0 - abs(fract(vT * 0.5 + uTime * 0.8) * 2.0 - 1.0));
  if (uDoes == 4.0) { float k = mod(floor(vX * 4.0) + floor(vT * 14.0), 2.0); c = mix(vec3(0.38), vec3(k < 0.5 ? 0.02 : 1.0), fine); }
  if (uDoes == 5.0) { vec2 g = vec2(vX * 9.0, vT * 24.0), n = floor(g); float s = h21(n + 3.0), on_ = pow(max(0.0, sin(uTime * (3.0 + s * 5.0) + s * 40.0)), 8.0); c += vec3(3.0, 2.5, 1.6) * on_ * step(0.6, s) * (1.0 - smoothstep(0.1, 0.5, length(fract(g) - 0.5))) * fine; }
  if (uDoes == 6.0) c = mix(c * 0.55, c * 1.9, smoothstep(0.55, 0.9, 1.0 - abs(fract(vT * 2.0 - uTime * 1.5) * 2.0 - 1.0)));
  // the part already flown burns, the rest waits
  float lit = vT < uDone ? 1.0 : 0.0; c *= 1.15 + uGlow * lit; c += vec3(0.5) * lit * uGlow * 0.4;
  o = film(veil(air(c, vP), vP)); o.a = a_;
}`,Id=n=>(Sn[n]??Sn[0]).bands.map(t=>{const e=new ge(t);return new z(e.r,e.g,e.b)});class Vo{constructor(t=0,e=V0){this.dye=t,this.mat=new je({glslVersion:Ve,vertexShader:Y_,fragmentShader:j_,transparent:!0,...Bi,depthWrite:!1,side:Ne,uniforms:{...Ft,uLeast:{value:.004},uPixel:{value:.001},uHalf:{value:e},uNear:{value:new Gt(4,26)},uDone:{value:-1},uGlow:{value:0},uDoes:{value:0},uBands:{value:[]}}}),this.solid=this.mat.clone(),this.solid.uniforms={...this.mat.uniforms,uLeast:{value:.88}},this.solid.colorWrite=!1,this.solid.depthWrite=!0,this.solid.polygonOffset=!1,this.mat.uniforms.uDoes.value=Sn[t]?.does??0,this.mat.uniforms.uBands.value=Id(t),this.mats.set(t,this.mat)}group=new hn;mat;solid;lengths=[];mats=new Map;static of(t,e,i=V0){const s=new Vo(e,i),a=[],r=3;for(let l=0;l<t.n-1;l++)for(let c=0;c<r;c++)a.push(c?In(t,(l+c/r)/t.hz):si(t,l));a.push(si(t,t.n-1));const o=t.ink??[{from:0,dye:e}];return o.forEach((l,c)=>{const h=Math.min(a.length-1,(o[c+1]?.from??1/0)*r);if(l.dye!==Fs)for(let u=l.from*r;u<h;u+=kd)s.length(a.slice(u,Math.min(u+kd,h)+1),u/r/t.hz,1/r/t.hz,l.dye)}),s}set half(t){this.mat.uniforms.uHalf.value=t}ink(t){let e=this.mats.get(t);return e||(e=this.mat.clone(),e.uniforms={...this.mat.uniforms,uDoes:{value:Sn[t]?.does??0},uBands:{value:Id(t)}},this.mats.set(t,e)),e}paint(t){if(t===this.dye)return;this.dye=t;const e=this.open;e&&(e.l.mesh.geometry.setDrawRange(0,(e.n-1)*6),this.open=null),this.joined=t!==Fs&&!!this.last&&!!e}joined=!1;under(t){const e=new Jt(t.geometry,this.solid);e.renderOrder=4.5,e.frustumCulled=t.frustumCulled,t.add(e)}length(t,e,i,s){const a=Qa(t[0].at),r=[],o=[],l=[],c=[],h=new ve;t.forEach((f,d)=>{const g=((f.at.lon-t[0].at.lon+540)%360-180)/360*a.k,v=(Qa(f.at).my-a.my)*a.k,m=f.at.alt-a.alt,p=Un(f.q);for(const w of[-1,1])r.push(g,m,v),o.push(...p),l.push(w,e+d*i);if(d){const w=d*2;c.push(w-2,w-1,w,w,w-1,w+1)}}),h.setAttribute("position",new oe(r,3)),h.setAttribute("wing",new oe(o,3)),h.setAttribute("at",new oe(l,2)),h.setIndex(c),h.computeBoundingSphere(),h.boundingSphere.radius+=200;const u={mesh:new Jt(h,this.ink(s)),anchor:a};return u.mesh.renderOrder=5,u.mesh.frustumCulled=!0,this.group.add(u.mesh),this.under(u.mesh),this.lengths.push(u),u}push(t,e){if(this.dye===Fs){this.t+=1/e,this.last=null;return}this.joined&&this.last&&(this.joined=!1,this.lay(this.last,this.t)),this.lay(t,this.t+1/e)}follow(t,e){if(this.dye===Fs){this.t+=e,this.since=0,this.last=null;return}this.since+=e,this.joined&&this.last&&(this.joined=!1,this.lay(this.last,this.t)),!this.open||this.since>=.1?this.lay(t,this.t+(this.open?this.since:0)):this.end(t,this.t+this.since)}open=null;t=0;since=0;last=null;lay(t,e){if(this.open&&this.open.n>=Ld){const{l:i,n:s}=this.open;i.mesh.geometry.setDrawRange(0,(s-1)*6),this.open=null,this.last&&this.lay(this.last,this.t)}if(!this.open){const i=new ve,s=(Ld+1)*2,a=[],r=c=>new ie(new Float32Array(s*c),c).setUsage(mr);for(let c=2;c<s;c+=2)a.push(c-2,c-1,c,c,c-1,c+1);i.setAttribute("position",r(3)),i.setAttribute("wing",r(3)),i.setAttribute("at",r(2)),i.setIndex(a);const o=new Jt(i,this.ink(this.dye));o.renderOrder=5,o.frustumCulled=!1,this.group.add(o),this.under(o);const l={mesh:o,anchor:Qa(t.at)};this.lengths.push(l),this.open={l,first:{...t.at},n:0}}this.open.n++,this.put(this.open.n-1,t,e),this.end(t,e),this.t=e,this.since=0,this.last={at:{...t.at},q:[...t.q]}}end(t,e){const i=this.open;this.put(i.n,t,e),i.l.mesh.geometry.setDrawRange(0,i.n*6)}put(t,e,i){const{l:s,first:a}=this.open,r=s.anchor,o=s.mesh.geometry,l=Un(e.q),c=Ge(e.q),h=this.behind?le(e.at,-c[0]*this.behind,-c[1]*this.behind,-c[2]*this.behind):e.at,u=((h.lon-a.lon+540)%360-180)/360*r.k,f=h.alt-r.alt,d=(Qa(h).my-r.my)*r.k,g=o.getAttribute("position"),v=o.getAttribute("wing"),m=o.getAttribute("at");for(const p of[0,1])g.setXYZ(t*2+p,u,f,d),v.setXYZ(t*2+p,...l),m.setXY(t*2+p,p*2-1,i);for(const p of[g,v,m])p.addUpdateRange(t*2*p.itemSize,2*p.itemSize),p.needsUpdate=!0}clearOf(t){this.mat.uniforms.uNear.value.set(t*.3,t*1.05)}behind=0;get tip(){if(!this.open)return null;const{l:t,n:e}=this.open,i=t.mesh.geometry.getAttribute("position"),s=e*2;return le({lon:(t.anchor.mx??0)*360-180,lat:bn(t.anchor.my),alt:t.anchor.alt},i.getX(s),i.getY(s),i.getZ(s))}clear(){for(const t of this.lengths)this.group.remove(t.mesh),t.mesh.geometry.dispose();this.lengths.length=0,this.open=null,this.last=null,this.joined=!1,this.t=this.since=0}update(t,e){this.mat.uniforms.uPixel.value=e;for(const i of this.lengths)t.place(i.mesh,i.anchor)}dispose(){this.clear();for(const t of this.mats.values())t.dispose();this.solid.dispose(),this.mats.clear()}}const tr=8,Mc=4,W0=62,K_=38,Z_=230,J_=16,Q_=15,xh=60,Dd=n=>{n.rng=n.rng+1831565813|0;let t=Math.imul(n.rng^n.rng>>>15,1|n.rng);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function tb(n,t,e,i=1,s=0){const a=[];for(let r=0;r<Mc;r++)for(let o=0;o<tr;o++)a.push({row:r,col:o,alive:!0});return{over:n,floor:t,wave:i,saucers:a,x:0,way:1,down:0,bombs:[],next:60,rng:e|0,score:s,state:"on",tick:0}}const Io=(n,t)=>le(n.over,(t.col-(tr-1)/2)*W0+n.x,(Mc-1-t.row)*K_-n.down,0),sc=n=>n.saucers.reduce((t,e)=>t+(e.alive?1:0),0);function eb(n){if(n.state!=="on")return;n.tick++;const t=sc(n);if(!t){n.state="cleared";return}const e=(16+8*n.wave)*(1+2.6*(1-t/(tr*Mc))**2);n.x+=n.way*e/xh;let i=0,s=1/0;for(const a of n.saucers)a.alive&&(i=Math.max(i,n.way*((a.col-(tr-1)/2)*W0+n.x)),s=Math.min(s,Io(n,a).alt));if(i>Z_+(tr-1)/2*W0&&(n.way=n.way>0?-1:1,n.down+=J_),s<n.floor){n.state="landed";return}if(--n.next<=0){const a=Math.floor(Dd(n)*tr),r=n.saucers.filter(o=>o.alive&&o.col===a).sort((o,l)=>l.row-o.row)[0];if(r){const o=Io(n,r);n.bombs.push({at:{...o,alt:o.alt-6},v:30,age:0})}n.next=Math.round((40+Dd(n)*60)/(1+.25*n.wave))}for(const a of n.bombs)a.v=Math.min(110,a.v+9.81/xh),a.at={...a.at,alt:a.at.alt-a.v/xh},a.age++}function $m(n,t,e=Q_){for(const i of n.saucers){if(!i.alive)continue;const s=Le(Io(n,i),t);if(Math.hypot(s[0],s[1]*1.6,s[2])<e)return i.alive=!1,n.score+=10*(Mc-i.row)*n.wave,i}return null}const nb=Vt+"uniform mat4 viewMatrix, projectionMatrix; in vec3 position, normal, color; in vec4 at; out vec3 vN, vP, vC, vQ; void main() { vQ = position; vN = normal; vC = color; vP = position * at.w + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",ib=Vt+fn+`in vec3 vN, vP, vC, vQ; out vec4 o; void main() { vec3 n = normalize(vN), v = normalize(vP), b = reflect(v, n); b.y = abs(b.y) + 0.05;
  stand(vP, n); vec3 c = vC * light(n) * 0.7 + skyAt(normalize(b)) * 0.3; float a = atan(vQ.z, vQ.x) * 1.9099, r = length(vQ.xz);
  float lamp = (1.0 - smoothstep(0.08, 0.16, length(vec2(fract(a) - 0.5, (r - 11.0) * 0.35)))) * step(vQ.y, 0.2); c += lamp * mix(vec3(0.1, 1.6, 0.5), vec3(1.8, 1.2, 0.1), step(0.5, fract(floor(a) * 0.5 + uTime * 1.5)));
  o = film(air(c, vP)); }`;function Ud(n,t){const e=new Pu(n.map(([a,r])=>new Gt(a,r)),t),i=e.getAttribute("position").count,s=new Float32Array(i*3);for(let a=0;a<i;a++){const r=n[a%n.length][2];s[a*3]=(r>>16&255)/255,s[a*3+1]=(r>>8&255)/255,s[a*3+2]=(r&255)/255}return e.setAttribute("color",new ie(s,3)),e.deleteAttribute("uv"),e}class sb{group=new hn;hulls=this.many(Ud([[.01,-3.2,5922920],[6,-2.8,5922920],[12.5,-.7,9080984],[14,0,12896460],[12.5,.8,11580858],[6.5,2.5,11580858],[6,2.7,10217471],[4.6,5.2,8048880],[.01,6.4,8048880]],28),32);bombs=this.many(Ud([[.01,-2.4,16734768],[1.3,-1,16734768],[1.3,1,3159098],[.6,2,3159098],[1.6,3,3159098],[.01,3,3159098]],10),64);constructor(){this.group.visible=!1,this.group.add(this.hulls,this.bombs)}many(t,e){const i=new Ws;i.index=t.index;for(const a of["position","normal","color"])i.setAttribute(a,t.getAttribute(a));i.setAttribute("at",new kn(new Float32Array(e*4),4)),i.instanceCount=0;const s=new Jt(i,new je({glslVersion:Ve,vertexShader:nb,fragmentShader:ib,uniforms:{...Ft}}));return s.frustumCulled=!1,s}warm(){return[this.hulls,this.bombs].map(t=>{const e=t.geometry.clone();return e.instanceCount=1,new Jt(e,t.material)})}update(t,e,i){if(this.group.visible=!!t&&(sc(t)>0||t.bombs.length>0),!t)return;const s=(a,r)=>{const o=a.geometry.getAttribute("at"),l=Math.min(r.length,o.count);for(let c=0;c<l;c++){const h=e.see(r[c].at);o.setXYZW(c,h[0],h[1],h[2],r[c].s)}o.needsUpdate=!0,a.geometry.instanceCount=l};s(this.hulls,t.saucers.filter(a=>a.alive).map(a=>{const r=Io(t,a);return r.alt+=Math.sin(i*2+a.col*.9+a.row)*1.6,{at:r,s:1}})),s(this.bombs,t.bombs.map(a=>({at:a.at,s:1.3})))}}const yh=640,ab=Vt+ai+`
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
}`,rb=Vt+`in vec2 vC; in float vLong, vHot, vFar; out vec4 o;
void main() { float along = clamp(vC.y, 0.0, vLong), d = length(vec2(vC.x, vC.y - along)), core = (1.0 - smoothstep(0.15, 0.5, d)), glow = max(0.0, 1.0 - d); glow *= glow; float tail = 1.0 - 0.75 * along / max(vLong, 1.0);
  vec3 c = mix(mix(vec3(1.0, 0.82, 0.5), vec3(1.0, 0.36, 0.08), vHot), vec3(1.0, 0.95, 0.8), core * mix(0.5, 0.9, vHot)); o = vec4(c, min(1.0, core + glow * 0.9) * tail * mix(0.6, 1.0, vHot) * smoothstep(3.0, 14.0, vFar) * exp(-vFar / 9000.0)); }`;class ob{mesh;at=new kn(new Float32Array(yh*4),4);back=new kn(new Float32Array(yh*3),3);g=new Ws;m;constructor(){this.g.setAttribute("position",new oe([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),this.g.setIndex([0,1,2,0,2,3]);for(const t of[this.at,this.back])t.setUsage(mr);this.g.setAttribute("at",this.at),this.g.setAttribute("back",this.back),this.g.instanceCount=0,this.m=new je({glslVersion:Ve,vertexShader:ab,fragmentShader:rb,transparent:!0,...Bi,depthWrite:!1,side:Ne,uniforms:{...Ft,uPixel:{value:.002},uWide:{value:1}}}),this.mesh=new Jt(this.g,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}update(t,e,i,s,a){let r=Math.min(yh-1,t.length);const o=t.length-r,l=this.at.array,c=this.back.array;this.m.uniforms.uPixel.value=2/innerHeight,this.m.uniforms.uWide.value=innerWidth/innerHeight;for(let h=0;h<r;h++){const{r:u,hot:f}=t[o+h],d=e.see(u.at),g=Math.min(.016,u.age);l[h*4]=d[0]+u.v[0]*i,l[h*4+1]=d[1]+u.v[1]*i,l[h*4+2]=d[2]+u.v[2]*i,l[h*4+3]=f?1:0;for(let v=0;v<3;v++)c[h*3+v]=-(u.v[v]-s[v])*g-.01}if(a){const h=e.see(a.at),u=.8+Math.random()*2.4;l.set([h[0]+a.f[0]*u,h[1]+a.f[1]*u,h[2]+a.f[2]*u,2],r*4),c.set([-a.f[0]*u,-a.f[1]*u,-a.f[2]*u],r*3),r++}if(this.g.instanceCount=r,this.mesh.visible=r>0,!!r)for(const h of[this.at,this.back])h.clearUpdateRanges(),h.addUpdateRange(0,r*h.itemSize),h.needsUpdate=!0}}const Xm={rings:[],ring:20,ceiling:null,deck:null,over:"sea",line:null},Ym=n=>!n.rings.length&&n.ceiling===null&&n.deck===null&&n.line===null,ac={race:5,trace:4},lb=2,jm=64;function cb(n,t){const e=n.length,i=[];let s=0;for(let a=1;a<=Math.min(t,jm);a++){const r=n[e-1]*a/t;for(;s<e-1&&n[s]<r;)s++;i.at(-1)!==s&&i.push(s)}return i}function hb(n){return!n||Ym(n)?0:[Math.round(n.ring),n.rings.map((t,e)=>t-(n.rings[e-1]??0)),n.ceiling===null?null:Math.round(n.ceiling),n.deck===null?null:Math.round(n.deck),n.over==="ground"?1:0,n.line===null?null:Math.round(n.line)]}function ub(n,t){if(n===0||n===null||n===void 0)return null;const e=()=>{throw new Error("post: limits that are not")};if(!Array.isArray(n)||!t||!Array.isArray(n[1])||n[1].length>jm)return e();const i=(l,c,h)=>typeof l=="number"&&l>=c&&l<=h?l:e(),s=(l,c,h)=>l===null?null:i(l,c,h);let a=0;const r=n[1].map(l=>(a+=i(l,1,t.n),Number.isInteger(a)&&a<t.n?a:e())),o={ring:i(n[0],4,400),rings:r,ceiling:s(n[2],-500,4e4),deck:s(n[3],-500,4e4),over:n[4]===1?"ground":"sea",line:s(n[5],4,1e3)};return o.ceiling!==null&&o.deck!==null&&o.ceiling-o.deck<5?e():Ym(o)?null:o}const Nd={race:60,trace:45},fb=250,db=220,Fd=5;class q0{constructor(t,e,i=null){this.flight=t,this.kind=e,this.limits=i??Xm,this.tolerance=this.limits.line??(this.limits.rings.length?fb:Nd[e]);const s=t.n,a=si(t,0).at;this.mx=sn(a.lon),this.my=Qe(a.lat),this.k=kr(a.lat),this.x=new Float64Array(s),this.y=new Float64Array(s),this.z=new Float64Array(s),this.along=new Float64Array(s);for(let r=0;r<s;r++)[this.x[r],this.y[r],this.z[r]]=this.here(si(t,r).at),r&&(this.along[r]=this.along[r-1]+Math.hypot(this.x[r]-this.x[r-1],this.y[r]-this.y[r-1],this.z[r]-this.z[r-1]));this.length=this.along[s-1],this.par=mo(t);for(const r of this.limits.rings){const o=Math.max(0,r-5),l=Math.min(s-1,r+5),c=[this.x[l]-this.x[o],this.y[l]-this.y[o],this.z[l]-this.z[o]],h=Math.hypot(...c)||1;this.rings.push({i:r,along:this.along[r],at:[this.x[r],this.y[r],this.z[r]],way:[c[0]/h,c[1]/h,c[2]/h]})}}x;y;z;along;length;par;mx;my;k;tolerance;rings=[];limits;here(t){return[qn(sn(t.lon)-this.mx)*this.k,t.alt,(Qe(t.lat)-this.my)*this.k]}placeAt(t){const e=this.along;let i=0,s=e.length-1;for(;i<s-1;){const r=i+s>>1;e[r]<=t?i=r:s=r}const a=Math.max(0,Math.min(1,(t-e[i])/(e[s]-e[i]||1)));return[this.x[i]+(this.x[s]-this.x[i])*a,this.y[i]+(this.y[s]-this.y[i])*a,this.z[i]+(this.z[s]-this.z[i])*a]}nearest(t,e,i){const[s,a,r]=this.here(t),o=this.along;let l=0,c=o.length-1;for(;l<c-1;){const u=l+c>>1;o[u]<=e?l=u:c=u}let h={along:e,off:1/0};for(let u=l;u<o.length-1&&o[u]<=i;u++){const f=this.x[u],d=this.y[u],g=this.z[u],v=this.x[u+1]-f,m=this.y[u+1]-d,p=this.z[u+1]-g,w=v*v+m*m+p*p,x=o[u+1]-o[u],y=x?Math.max(0,(e-o[u])/x):0,_=x?Math.min(1,(i-o[u])/x):0,S=Math.max(y,Math.min(_,w?((s-f)*v+(a-d)*m+(r-g)*p)/w:0)),E=Math.hypot(f+v*S-s,d+m*S-a,g+p*S-r);E<h.off&&(h={along:o[u]+x*S,off:E})}return h}begins(t,e){const[i,s,a]=this.here(t);if(Math.hypot(i-this.x[0],s-this.y[0],a-this.z[0])>Nd[this.kind])return!1;const r=Ge(e),o=Math.min(this.flight.n-1,5),l=[this.x[o]-this.x[0],this.y[o]-this.y[0],this.z[o]-this.z[0]],c=Math.hypot(...l)||1;return(r[0]*l[0]+r[1]*l[1]+r[2]*l[2])/c>.5}medal(t){return this.kind==="race"?t.seconds<this.par?"gold":t.seconds<this.par*1.1?"silver":t.seconds<this.par*1.3?"bronze":"done":t.off<6?"gold":t.off<12?"silver":t.off<22?"bronze":"done"}better(t,e){return this.kind==="race"?t.seconds<e.seconds:t.off<e.off}}class pb{constructor(t,e){this.course=t,this.hz=e}along=0;off=0;on=!0;ticks=0;done=null;lost=!1;next=0;passed=[];breach=null;left=0;why=null;over=0;was=null;sum=0;away=0;get share(){return this.along/this.course.length}get missed(){return this.passed.filter(t=>!t).length}thread(t){const e=this.course.rings[this.next],i=this.was;if(this.was=t,!e||!i)return;const s=o=>(o[0]-e.at[0])*e.way[0]+(o[1]-e.at[1])*e.way[1]+(o[2]-e.at[2])*e.way[2],a=s(i),r=s(t);if(a<0&&r>=0){const o=a/(a-r),l=Math.hypot(i[0]+(t[0]-i[0])*o-e.at[0],i[1]+(t[1]-i[1])*o-e.at[1],i[2]+(t[2]-i[2])*o-e.at[2]),c=this.course.limits.ring;if(l<=c){this.passed.push(!0),this.next++;return}if(l<c*3+60){this.passed.push(!1),this.next++;return}}this.along>e.along+60&&(this.passed.push(!1),this.next++)}level(t,e){const i=this.course.limits,s=i.over==="ground"?t.alt-e:t.alt;return i.over==="ground"&&!(e>-1/0)?null:i.ceiling!==null&&s>i.ceiling?"ceiling":i.deck!==null&&s<i.deck?"deck":null}step(t,e=0){if(this.done||this.lost)return!1;this.ticks++;const i=this.level(t,e);if(this.over=i?this.over+1:0,this.breach=i,this.left=lb-this.over/this.hz,this.left<=0)return this.lost=!0,this.why=i,!1;this.thread(this.course.here(t));const s=this.course,a=s.nearest(t,this.along,Math.min(s.length,this.along+db+this.away/this.hz*(s.length/Math.max(1,s.par))));if(this.off=a.off,this.on=a.off<=s.tolerance,this.away=this.on?0:this.away+1,!this.on)return this.breach||(this.breach="line",this.left=Fd-this.away/this.hz),this.lost=this.away>Fd*this.hz,this.lost&&(this.why="line"),!1;if(this.sum+=a.off*(a.along-this.along),this.along=a.along,this.along<s.length-Math.min(8,s.length*.02))return!1;if(this.next<s.rings.length&&this.was){const l=s.rings[this.next],c=this.was;if((c[0]-l.at[0])*l.way[0]+(c[1]-l.at[1])*l.way[1]+(c[2]-l.at[2])*l.way[2]<0)return!1}for(;this.passed.length<s.rings.length;)this.passed.push(!1);const r=this.missed,o=s.kind==="race";return this.done={seconds:this.ticks/this.hz+(o?r*ac.race:0),off:this.sum/Math.max(1,this.along)+(o?0:r*ac.trace),...s.rings.length?{missed:r}:{}},!0}}const mb=Vt+ai+`uniform mat4 viewMatrix, projectionMatrix; uniform float uPixel;
in vec3 position; in vec4 at; in vec4 way; in vec4 dye; out vec3 vP, vN; out vec4 vDye; out float vA;
void main() {
  // round the hoop by one angle, round its tube by the other; never thinner than a few pixels, so that it is seen from far off
  vec3 f = way.xyz, r = normalize(cross(f, abs(f.y) > 0.99 ? vec3(1, 0, 0) : vec3(0, 1, 0))), u = cross(r, f);
  float d = length(at.xyz), tube = max(way.w, d * uPixel * 1.7), a = position.x, b = position.y;
  vec3 out_ = r * cos(a) + u * sin(a); vN = out_ * cos(b) + f * sin(b);
  vec3 p = bend(at.xyz + out_ * at.w + vN * tube); vP = p; vDye = dye; vA = a; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,gb=Vt+fn+wc+`in vec3 vP, vN; in vec4 vDye; in float vA; out vec4 o;
void main() { vec3 n = normalize(vN), v = normalize(vP); float rim = pow(1.0 - abs(dot(n, v)), 2.0); vec3 c = vDye.rgb * (0.55 + 0.5 * max(dot(n, uSun), 0.0) + 0.9 * rim); o = film(veil(air(c, vP), vP)); o.a = vDye.a; }`,vb=Vt+ai+"uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position; in vec2 where; out vec3 vP; out vec2 vW; void main() { vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; vP = p; vW = where; gl_Position = projectionMatrix * viewMatrix * vec4(bend(p), 1.0); }",xb=Vt+fn+wc+`uniform vec3 uDye; uniform float uNear, uOut, uReach; uniform vec3 uPlane; in vec3 vP; in vec2 vW; out vec4 o;
float line_(vec2 p, float w) { vec2 g = abs(fract(p - 0.5) - 0.5), f = fwidth(p); vec2 l = 1.0 - smoothstep(vec2(w), vec2(w) + f * 1.3, g); return max(l.x, l.y) * clamp(0.6 / max(f.x, f.y), 0.0, 1.0); }
void main() {
  float d = length(vP.xz - uPlane.xz), away = 1.0 - smoothstep(uReach * 0.45, uReach, d), close = 1.0 - smoothstep(0.0, 260.0, d);
  float a = 0.035 + 0.05 * uNear + (0.16 + 0.55 * uNear) * line_(vW / 40.0, 0.012) + 0.4 * uNear * close * line_(vW / 10.0, 0.02);
  // a ring of light where the plane is about to touch it
  float gap = abs(vP.y - uPlane.y); a += uNear * 0.6 * (1.0 - smoothstep(0.0, 3.0, abs(d - gap - 8.0)));
  if (uOut > 0.5) a += 0.14 + 0.10 * sin(uTime * 14.0);
  o = film(veil(air(uDye * 1.25, vP), vP)); o.a = clamp(a * away, 0.0, 0.85);
}`,yb=[1,.72,.1],wb=[.85,.93,1],Mb=[.2,.95,.45],$0=[1,.2,.14],Km=[.35,.85,1],Zm=[1,.62,.1],xn=45,Ba=40,Od=96;class zd{mesh;anchor=null;from=null;wait=0;shown=0;constructor(){const t=new ve,e=[];for(let i=0;i<xn-1;i++)for(let s=0;s<xn-1;s++){const a=i*xn+s;e.push(a,a+1,a+xn,a+1,a+xn+1,a+xn)}t.setAttribute("position",new ie(new Float32Array(xn*xn*3),3)),t.setAttribute("where",new ie(new Float32Array(xn*xn*2),2)),t.setIndex(e),this.mesh=new Jt(t,new je({glslVersion:Ve,vertexShader:vb,fragmentShader:xb,transparent:!0,...Bi,depthWrite:!1,side:Ne,uniforms:{...Ft,uDye:{value:new z},uNear:{value:0},uOut:{value:0},uReach:{value:xn*Ba/2},uPlane:{value:new z}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.visible=!1}update(t,e,i,s,a,r){if(this.shown+=((i===null?0:1)-this.shown)*(1-Math.exp(-r*4)),this.mesh.visible=this.shown>.02&&this.anchor!==null||i!==null,i!==null){this.wait-=r;const o=this.from?Le(this.from,e):null;(!o||Math.hypot(o[0],o[2])>Ba*4||s&&this.wait<0)&&this.lay(e,i,s);const l=s?s(e.lon,e.lat)+i:i,c=Math.abs(e.alt-l),h=this.mesh.material.uniforms;h.uNear.value+=(Math.max(0,1-c/90)-h.uNear.value)*(1-Math.exp(-r*6)),h.uOut.value=a?1:0,h.uDye.value.set(...a?$0:c<20?Zm:Km),h.uPlane.value.set(...t.see(e)),h.uReach.value=(xn-9)*Ba/2}this.anchor&&t.place(this.mesh,this.anchor),i===null&&this.shown<.02&&(this.from=null)}lay(t,e,i){const s=Ba/111319.49,a=s/Math.max(.05,Math.cos(Math.round(t.lat)*Math.PI/180)),r=Math.round(t.lon/a),o=Math.round(t.lat/s),l={lon:r*a,lat:o*s,alt:0},c=this.mesh.geometry,h=c.getAttribute("position"),u=c.getAttribute("where"),f=(xn-1)/2,d=Le(l,{...l,lon:l.lon+a}),g=Le(l,{...l,lat:l.lat+s});let v=e+(i?Math.max(0,t.alt-e):0);for(let m=0;m<xn;m++)for(let p=0;p<xn;p++){const w=m*xn+p,x=p-f,y=m-f,_=i?i(l.lon+x*a,l.lat+y*s):0;_>-1/0&&(v=_+e),h.setXYZ(w,x*d[0],v,y*g[2]),u.setXY(w,(r+x)%4e3*Ba,(o+y)%4e3*Ba)}h.needsUpdate=u.needsUpdate=!0,this.anchor=Qa(l),this.from={...t},this.wait=1.2}}class _b{group=new hn;rings;ceiling=new zd;deck=new zd;of=null;places=[];went=[];hoops=0;constructor(){const t=new Ws,e=72,i=8,s=[],a=[];for(let r=0;r<=e;r++)for(let o=0;o<=i;o++)s.push(r/e*Math.PI*2,o/i*Math.PI*2,0);for(let r=0;r<e;r++)for(let o=0;o<i;o++){const l=r*(i+1)+o;a.push(l,l+i+1,l+1,l+1,l+i+1,l+i+2)}t.setAttribute("position",new oe(s,3)),t.setIndex(a);for(const r of["at","way","dye"])t.setAttribute(r,new kn(new Float32Array(Od*4),4));t.instanceCount=0,this.rings=new Jt(t,new je({glslVersion:Ve,vertexShader:mb,fragmentShader:gb,transparent:!0,...Bi,depthWrite:!0,side:Ne,uniforms:{...Ft,uPixel:{value:.001}}})),this.rings.frustumCulled=!1,this.rings.renderOrder=6,this.group.add(this.ceiling.mesh,this.deck.mesh,this.rings)}update(t,e,i,s,a,r,o,l){e!==this.of&&(this.of=e,this.went=[],this.places=e?e.rings.map(p=>si(e.flight,p.i).at):[]);const c=e?.limits,h=c?.over==="ground"?a:null;this.ceiling.update(t,s,c?.ceiling??null,h,i?.breach==="ceiling",o),this.deck.update(t,s,c?.deck??null,h,i?.breach==="deck",o);const u=this.rings.geometry,f=u.getAttribute("at"),d=u.getAttribute("way"),g=u.getAttribute("dye");let v=0;const m=(p,w,x,y,_,S)=>{v>=Od||S<.01||(f.setXYZW(v,p[0],p[1],p[2],w),d.setXYZW(v,x[0],x[1],x[2],y),g.setXYZW(v,_[0],_[1],_[2],S),v++)};if(e&&c){e.rings.forEach((x,y)=>{const _=t.see(this.places[y]),S=i?i.passed[y]:void 0,E=!i||y===i.next,A=c.ring,b=A*.05;if(S===void 0){const M=y-(i?.next??0);m(_,A,x.way,E&&i?b*(1.45+.35*Math.sin(r*6)):b,E&&i?yb:wb,E?1:Math.max(.3,.85-M*.12))}else{const M=Math.min(1,(this.went[y]=(this.went[y]??0)+o)/.8);M<1&&m(_,S?A*(1+M*.6):A*(1-M*.5),x.way,b*(1.6-M),S?Mb:$0,1-M)}});const p=i?i.off/e.tolerance:0,w=c.line!==null?.35+.6*Math.min(1,p):c.rings.length?0:Math.max(0,Math.min(1,(p-.55)*2.5));if(this.hoops+=(w-this.hoops)*(1-Math.exp(-o*5)),this.hoops>.02){const x=Math.max(45,e.tolerance*1.5),y=Math.ceil((i?.along??0)/x)*x,_=t.see(si(e.flight,0).at),S=p>1?$0:p>.7?Zm:Km;for(let E=y;E<y+x*14&&E<e.length;E+=x){const A=e.placeAt(E),b=e.placeAt(Math.min(e.length,E+4)),M=e.placeAt(0),T=[b[0]-A[0],b[1]-A[1],b[2]-A[2]],C=Math.hypot(...T)||1,I=(E-(i?.along??0))/(x*14);m([_[0]+A[0]-M[0],_[1]+A[1]-M[1],_[2]+A[2]-M[2]],e.tolerance,T.map(N=>N/C),.25,S,this.hoops*(1-I)*Math.min(1,(E-(i?.along??0))/20+.1))}}}f.needsUpdate=d.needsUpdate=g.needsUpdate=!0,u.instanceCount=v,this.rings.visible=v>0,this.rings.material.uniforms.uPixel.value=l}}const bb=60;class Sb{constructor(t){this.root=t,t.innerHTML='<div id="scope" title="where the ribbon is from you"><i class="x"></i><i class="y"></i><b id="dot"></b></div><div id="tape"><b class="c"></b><b class="d"></b><i></i></div><div id="pips"></div><div id="warn"></div><div id="point"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M12 2l8 18-8-4-8 4z" fill="#ffc42e" stroke="#0d1b33" stroke-width="1.2"/></svg><span></span></div><div id="edge"></div>',this.q=e=>t.querySelector(e)}q;pips="";flash=0;v=new Xt;ring(t){this.flash=t?.45:-.45}update(t,e,i,s,a,r,o){if(this.root.hidden=!t,!t){document.body.classList.remove("warned");return}const{a:l}=t,c=l.course,h=c.limits,u=(Y,J,tt)=>Y.classList.toggle(J,tt),f=c.here(e.at),d=c.nearest(e.at,l.along,Math.min(c.length,l.along+60)),g=c.placeAt(d.along),v=Un(e.q),m=ws(e.q),p=[g[0]-f[0],g[1]-f[1],g[2]-f[2]],w=(p[0]*v[0]+p[1]*v[1]+p[2]*v[2])/c.tolerance,x=(p[0]*m[0]+p[1]*m[1]+p[2]*m[2])/c.tolerance,y=Math.max(1,Math.hypot(w,x)),_=this.q("#dot"),S=this.q("#scope");_.style.transform=`translate(${w/y*31}px,${-x/y*31}px)`,u(S,"near",l.off>c.tolerance*.7),u(S,"out",l.off>c.tolerance);const E=h.over==="ground"&&i>-1/0?e.at.alt-i:e.at.alt,A=this.q("#tape");if(A.hidden=h.ceiling===null&&h.deck===null,!A.hidden){const Y=this.q("#tape .c"),J=this.q("#tape .d"),tt=it=>`${50-Math.max(-1,Math.min(1,it/bb))*50}%`;Y.hidden=h.ceiling===null,J.hidden=h.deck===null,h.ceiling!==null&&(Y.style.height=tt(h.ceiling-E),u(Y,"near",h.ceiling-E<20)),h.deck!==null&&(J.style.height=tt(E-h.deck),u(J,"near",E-h.deck<20))}const b=c.rings.map((Y,J)=>l.passed[J]===void 0?J===l.next?"n":"":l.passed[J]?"y":"x").join(",");b!==this.pips&&(this.pips=b,this.q("#pips").innerHTML=c.rings.map((Y,J)=>`<i class="${b.split(",")[J]}"></i>`).join(""));const M=this.q("#point"),T=c.rings[l.next];let C=!1;if(T){const Y=a.see(si(c.flight,T.i).at),J=this.v.set(Y[0],Y[1],Y[2],1).applyMatrix4(s),tt=J.w<=0;let it=J.x/Math.abs(J.w),nt=J.y/Math.abs(J.w);if(tt||Math.abs(it)>.92||Math.abs(nt)>.88){C=!0,tt&&Math.abs(it)<.3&&Math.abs(nt)<.3&&(nt=-1);const ut=Math.max(Math.abs(it)/.84,nt>0?nt/.22:-nt/.34,.001);it/=ut,nt/=ut,M.style.transform=`translate(${(it+1)/2*innerWidth}px,${(1-nt)/2*innerHeight}px)`,this.q("#point svg").style.transform=`rotate(${Math.atan2(it*innerWidth,nt*innerHeight)*180/Math.PI}deg)`,this.q("#point span").textContent=`${Math.round(Math.hypot(...Y)/10)*10} m`}}M.hidden=!C;const I=this.q("#warn"),N=Math.max(0,l.left).toFixed(1),H=h.ceiling===null?1/0:h.ceiling-E,F=h.deck===null?1/0:E-h.deck,U=l.breach==="ceiling"?`TOO HIGH · ${N}`:l.breach==="deck"?`TOO LOW · ${N}`:l.breach==="line"?`OFF THE LINE · ${N}`:H<20?`CEILING ${nn(Math.max(0,H),5)}`:F<20?`DECK ${nn(Math.max(0,F),5)}`:"";I.textContent!==U&&(I.textContent=U),document.body.classList.toggle("warned",!!U),u(I,"out",!!l.breach),this.flash-=Math.sign(this.flash)*Math.min(Math.abs(this.flash),o);const O=this.q("#edge");u(O,"good",this.flash>0),O.style.opacity=String(l.breach?.65+.35*Math.sin(r*12):Math.min(1,Math.abs(this.flash)*2.5))}}const Eb=()=>({far:0,low:0,high:0,upside:0,mach:0,polar:0,pull:0,ribbons:0,medals:0,golds:0,racegold:0,rings:0,kept:0,left:0,read:0,saucers:0,waves:0,felled:0,crashes:0}),Tb=new Set(["high","mach","polar","pull","ribbons","medals","golds","racegold"]),rc=7,ls=n=>String(Math.floor(n)),Bd=n=>`${Math.floor(n)} s`,X0=n=>`${(n/vr).toFixed(n<18520?1:0)} nm`,$u=[{dye:8,feat:"far",need:5*vr,how:"Fly 5 nautical miles",so:X0},{dye:9,feat:"ribbons",need:1,how:"Fly a ribbon to its end"},{dye:10,feat:"kept",need:1,how:"Keep a ribbon of your own"},{dye:11,feat:"high",need:9e3/3.28084,how:"Climb to 9,000 ft",so:n=>`${Math.floor(Nm(n)).toLocaleString("en")} ft`},{dye:12,feat:"left",need:1,how:"Leave a yell"},{dye:13,feat:"medals",need:1,how:"Win any medal"},{dye:14,feat:"pull",need:9,how:"Pull 9 g, flying for real",so:n=>`${n.toFixed(1)} g`},{dye:1,feat:"ribbons",need:3,how:"Fly three ribbons to their ends",so:ls},{dye:2,feat:"far",need:50*vr,how:"Fly 50 nautical miles",so:X0},{dye:3,feat:"upside",need:20,how:"Fly upside down for 20 seconds in all",so:Bd},{dye:4,feat:"read",need:3,how:"Read three messages",so:ls},{dye:5,feat:"saucers",need:25,how:"Shoot down 25 saucers",so:ls},{dye:6,feat:"low",need:60,how:"Fly within 100 ft of the ground for a minute in all",so:Bd},{dye:0,feat:"golds",need:3,how:"Win gold on three ribbons",so:ls},{dye:15,feat:"felled",need:10,how:"Bring down ten buildings",so:ls},{dye:16,feat:"waves",need:3,how:"See off three waves",so:ls},{dye:17,feat:"polar",need:1,how:"Fly inside a polar circle"},{dye:18,feat:"racegold",need:1,how:"Win gold in a race"},{dye:19,feat:"rings",need:25,how:"Go through 25 rings",so:ls},{dye:20,feat:"mach",need:1,how:"Fly faster than sound",so:n=>`Mach ${n.toFixed(2)}`}],oc=[{gear:"wind",name:"Wind back",what:"take back fifteen seconds a tap, as many as you like",feat:"crashes",need:3,how:"Fly into something three times",so:ls},{gear:"pen",name:"The pen",what:"stop and start your ribbon, to write in the sky",feat:"far",need:20*vr,how:"Fly 20 nautical miles",so:X0},{gear:"guns",name:"Guns",what:"each plane has its own",feat:"ribbons",need:2,how:"Fly two ribbons to their ends",so:ls},{gear:"raid",name:"Invasions",what:"saucers over any city you like",feat:"felled",need:1,how:"Bring down a building, with guns to defend the rest"}],Xu=n=>oc.find(t=>t.gear===n),xr=(n,t)=>{const e=Xu(t);return n[e.feat]>=e.need&&(t!=="raid"||xr(n,"guns"))},wh=[rc,...$u.map(n=>n.dye)],Jm=n=>$u.find(t=>t.dye===n)??null,Yu=(n,t)=>{const e=Jm(t);return t===rc||!!e&&n[e.feat]>=e.need};function Ab(n,t,e=1){if(!(e>0))return[];const i=n[t],s=oc.filter(a=>xr(n,a.gear));return n[t]=Tb.has(t)?Math.max(i,e):i+e,[...$u.filter(a=>a.feat===t&&i<a.need&&n[t]>=a.need).map(a=>a.dye),...oc.filter(a=>!s.includes(a)&&xr(n,a.gear)).map(a=>a.gear)]}function Rb(n){const t=Eb();let e=null;try{e=JSON.parse(n)}catch{}if(e&&typeof e=="object")for(const i of Object.keys(t)){const s=e[i];typeof s=="number"&&Number.isFinite(s)&&s>0&&(t[i]=s)}return t}var mn=Uint8Array,ni=Uint16Array,ju=Int32Array,_c=new mn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),bc=new mn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Y0=new mn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Qm=function(n,t){for(var e=new ni(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new ju(e[30]),i=1;i<30;++i)for(var a=e[i];a<e[i+1];++a)s[a]=a-e[i]<<5|i;return{b:e,r:s}},t1=Qm(_c,2),e1=t1.b,j0=t1.r;e1[28]=258,j0[258]=28;var n1=Qm(bc,0),Cb=n1.b,Hd=n1.r,K0=new ni(32768);for(var ke=0;ke<32768;++ke){var Rs=(ke&43690)>>1|(ke&21845)<<1;Rs=(Rs&52428)>>2|(Rs&13107)<<2,Rs=(Rs&61680)>>4|(Rs&3855)<<4,K0[ke]=((Rs&65280)>>8|(Rs&255)<<8)>>1}var Vi=(function(n,t,e){for(var i=n.length,s=0,a=new ni(t);s<i;++s)n[s]&&++a[n[s]-1];var r=new ni(t);for(s=1;s<t;++s)r[s]=r[s-1]+a[s-1]<<1;var o;if(e){o=new ni(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=t-n[s],u=r[n[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[K0[u]>>l]=c}else for(o=new ni(i),s=0;s<i;++s)n[s]&&(o[s]=K0[r[n[s]-1]++]>>15-n[s]);return o}),Xs=new mn(288);for(var ke=0;ke<144;++ke)Xs[ke]=8;for(var ke=144;ke<256;++ke)Xs[ke]=9;for(var ke=256;ke<280;++ke)Xs[ke]=7;for(var ke=280;ke<288;++ke)Xs[ke]=8;var Do=new mn(32);for(var ke=0;ke<32;++ke)Do[ke]=5;var Pb=Vi(Xs,9,0),kb=Vi(Xs,9,1),Lb=Vi(Do,5,0),Ib=Vi(Do,5,1),Mh=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},wi=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},_h=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},Ku=function(n){return(n+7)/8|0},i1=function(n,t,e){return(e==null||e>n.length)&&(e=n.length),new mn(n.subarray(t,e))},Db=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Qn=function(n,t,e){var i=new Error(t||Db[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Qn),!e)throw i;return i},Zu=function(n,t,e,i){var s=n.length,a=i?i.length:0,r=s*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,g=t.d,v=t.m,m=t.n;if(!s||h&&!d)return o?new mn(0):e.subarray(0,t.b||0);o&&(e=new mn(s*3));var p=function(Yt){var Se=e.length;if(Yt>Se){var D=new mn(Math.max(Se*2,Yt));D.set(e),e=D}};do{if(!d){h=wi(n,u,1);var w=wi(n,u+1,3);if(u+=3,w)if(w==1)d=kb,g=Ib,v=9,m=5;else if(w==2){var S=wi(n,u,31)+257,E=wi(n,u+10,15)+4,A=S+wi(n,u+5,31)+1;u+=14;for(var b=new mn(A),M=new mn(19),T=0;T<E;++T)M[Y0[T]]=wi(n,u+T*3,7);u+=E*3;for(var C=Mh(M),I=(1<<C)-1,N=Vi(M,C,1),T=0;T<A;){var H=N[wi(n,u,I)];u+=H&15;var x=H>>4;if(x<16)b[T++]=x;else{var F=0,U=0;for(x==16?(U=3+wi(n,u,3),u+=2,F=b[T-1]):x==17?(U=3+wi(n,u,7),u+=3):x==18&&(U=11+wi(n,u,127),u+=7);U--;)b[T++]=F}}var O=b.subarray(0,S),Y=b.subarray(S);v=Mh(O),m=Mh(Y),d=Vi(O,v,1),g=Vi(Y,m,1)}else Qn(1);else{var x=Ku(u)+4,y=n[x-4]|n[x-3]<<8,_=x+y;if(_>s){l&&Qn(0);break}c&&p(f+y),e.set(n.subarray(x,Math.min(_,x+e.length-f)),f),t.b=f+=y,t.p=u=_*8,t.f=h;continue}if(u>r){l&&Qn(0);break}}c&&p(f+131072);for(var J=(1<<v)-1,tt=(1<<m)-1,it=u;;it=u){var F=d[_h(n,u)&J],nt=F>>4;if(u+=F&15,u>r){l&&Qn(0);break}if(F||Qn(2),nt<256)e[f++]=nt;else if(nt==256){it=u,d=null;break}else{var ut=nt-254;if(nt>264){var T=nt-257,mt=_c[T];ut=wi(n,u,(1<<mt)-1)+e1[T],u+=mt}var X=g[_h(n,u)&tt],Z=X>>4;X||Qn(3),u+=X&15;var Y=Cb[Z];if(Z>3){var mt=bc[Z];Y+=_h(n,u)&(1<<mt)-1,u+=mt}if(u>r){l&&Qn(0);break}c&&p(f+131072);var ft=f+ut;if(f<Y){var Lt=a-Y,Mt=Math.min(Y,ft);for(Lt+f<0&&Qn(3);f<Mt;++f)e[f]=i[Lt+f]}for(;f<ft;++f)e[f]=e[f-Y]}}t.l=d,t.p=it,t.b=f,t.f=h,d&&(h=1,t.m=v,t.d=g,t.n=m)}while(!h&&(c||f<e.length));return f!=e.length&&o?i1(e,0,f):e.subarray(0,f)},is=function(n,t,e){e<<=t&7;var i=t/8|0;n[i]|=e,n[i+1]|=e>>8},Gr=function(n,t,e){e<<=t&7;var i=t/8|0;n[i]|=e,n[i+1]|=e>>8,n[i+2]|=e>>16},bh=function(n,t){for(var e=[],i=0;i<n.length;++i)n[i]&&e.push({s:i,f:n[i]});var s=e.length,a=e.slice();if(s<=1){var r=s&&e[0].s,o=new mn(r+1);return o[r]=1,{t:o,l:1}}e.sort(function(S,E){return S.f-E.f}),e.push({s:-1,f:25001});var l=e[0],c=e[1],h=0,u=1,f=2;for(e[0]={s:-1,f:l.f+c.f,l,r:c};u!=s-1;)l=e[e[h].f<e[f].f?h++:f++],c=e[h!=u&&e[h].f<e[f].f?h++:f++],e[u++]={s:-1,f:l.f+c.f,l,r:c};for(var d=a[0].s,i=1;i<s;++i)a[i].s>d&&(d=a[i].s);var g=new ni(d+1),v=Z0(e[u-1],g,0);if(v>t){var i=0,m=0,p=v-t,w=1<<p;for(a.sort(function(E,A){return g[A.s]-g[E.s]||E.f-A.f});i<s;++i){var x=a[i].s;if(g[x]>t)m+=w-(1<<v-g[x]),g[x]=t;else break}for(m>>=p;m>0;){var y=a[i].s;g[y]<t?m-=1<<t-g[y]++-1:++i}for(;i>=0&&m;--i){var _=a[i].s;g[_]==t&&(--g[_],++m)}v=t}return{t:new mn(g),l:v}},Z0=function(n,t,e){return n.s==-1?Math.max(Z0(n.l,t,e+1),Z0(n.r,t,e+1)):t[n.s]=e},Gd=function(n){for(var t=n.length;t&&!n[--t];);for(var e=new ni(++t),i=0,s=n[0],a=1,r=function(l){e[i++]=l},o=1;o<=t;++o)if(n[o]==s&&o!=t)++a;else{if(!s&&a>2){for(;a>138;a-=138)r(32754);a>2&&(r(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(r(s),--a;a>6;a-=6)r(8304);a>2&&(r(a-3<<5|8208),a=0)}for(;a--;)r(s);a=1,s=n[o]}return{c:e.subarray(0,i),n:t}},Vr=function(n,t){for(var e=0,i=0;i<t.length;++i)e+=n[i]*t[i];return e},s1=function(n,t,e){var i=e.length,s=Ku(t+2);n[s]=i,n[s+1]=i>>8,n[s+2]=n[s]^255,n[s+3]=n[s+1]^255;for(var a=0;a<i;++a)n[s+a+4]=e[a];return(s+4+i)*8},Vd=function(n,t,e,i,s,a,r,o,l,c,h){is(t,h++,e),++s[256];for(var u=bh(s,15),f=u.t,d=u.l,g=bh(a,15),v=g.t,m=g.l,p=Gd(f),w=p.c,x=p.n,y=Gd(v),_=y.c,S=y.n,E=new ni(19),A=0;A<w.length;++A)++E[w[A]&31];for(var A=0;A<_.length;++A)++E[_[A]&31];for(var b=bh(E,7),M=b.t,T=b.l,C=19;C>4&&!M[Y0[C-1]];--C);var I=c+5<<3,N=Vr(s,Xs)+Vr(a,Do)+r,H=Vr(s,f)+Vr(a,v)+r+14+3*C+Vr(E,M)+2*E[16]+3*E[17]+7*E[18];if(l>=0&&I<=N&&I<=H)return s1(t,h,n.subarray(l,l+c));var F,U,O,Y;if(is(t,h,1+(H<N)),h+=2,H<N){F=Vi(f,d,0),U=f,O=Vi(v,m,0),Y=v;var J=Vi(M,T,0);is(t,h,x-257),is(t,h+5,S-1),is(t,h+10,C-4),h+=14;for(var A=0;A<C;++A)is(t,h+3*A,M[Y0[A]]);h+=3*C;for(var tt=[w,_],it=0;it<2;++it)for(var nt=tt[it],A=0;A<nt.length;++A){var ut=nt[A]&31;is(t,h,J[ut]),h+=M[ut],ut>15&&(is(t,h,nt[A]>>5&127),h+=nt[A]>>12)}}else F=Pb,U=Xs,O=Lb,Y=Do;for(var A=0;A<o;++A){var mt=i[A];if(mt>255){var ut=mt>>18&31;Gr(t,h,F[ut+257]),h+=U[ut+257],ut>7&&(is(t,h,mt>>23&31),h+=_c[ut]);var X=mt&31;Gr(t,h,O[X]),h+=Y[X],X>3&&(Gr(t,h,mt>>5&8191),h+=bc[X])}else Gr(t,h,F[mt]),h+=U[mt]}return Gr(t,h,F[256]),h+U[256]},Ub=new ju([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Nb=new mn(0),Fb=function(n,t,e,i,s,a){var r=a.z==null?n.length:a.z,o=new mn(i+r+5*(1+Math.ceil(r/7e3))+s),l=o.subarray(i,o.length-s),c=a.l,h=(a.r||0)&7,u=a.w||0;if(t){h&&(l[0]=a.r>>3);for(var f=Ub[t-1],d=f>>13,g=f&8191,v=(1<<e)-1,m=a.p||new ni(32768),p=a.h||new ni(v+1),w=Math.ceil(e/3),x=2*w,y=function(St){return(n[St]^n[St+1]<<w^n[St+2]<<x)&v},_=new ju(25e3),S=new ni(288),E=new ni(32),A=0,b=0,M=a.i||0,T=0,C=u;M+2<r;++M){var I=y(M),N=M&32767,H=p[I];if(m[N]=H,p[I]=N,u<=M){var F=r-M;if((A>7e3||T>24576)&&(F>423||!c)){h=Vd(n,l,0,_,S,E,b,T,C,M-C,h),T=A=b=0,C=M;for(var U=0;U<286;++U)S[U]=0;for(var U=0;U<30;++U)E[U]=0}var O=2,Y=0,J=g,tt=N-H&32767;if(F>2&&I==y(M-tt))for(var it=Math.min(d,F)-1,nt=Math.min(32767,M),ut=Math.min(258,F);tt<=nt&&--J&&N!=H;){if(n[M+O]==n[M+O-tt]){for(var mt=0;mt<ut&&n[M+mt]==n[M+mt-tt];++mt);if(mt>O){if(O=mt,Y=tt,mt>it)break;for(var X=Math.min(tt,mt-2),Z=0,U=0;U<X;++U){var ft=M-tt+U&32767,Lt=m[ft],Mt=ft-Lt&32767;Mt>Z&&(Z=Mt,H=ft)}}}N=H,H=m[N],tt+=N-H&32767}if(Y){_[T++]=268435456|j0[O]<<18|Hd[Y];var Yt=j0[O]&31,Se=Hd[Y]&31;b+=_c[Yt]+bc[Se],++S[257+Yt],++E[Se],u=M+O,++A}else _[T++]=n[M],++S[n[M]]}}for(M=Math.max(M,u);M<r;++M)_[T++]=n[M],++S[n[M]];h=Vd(n,l,c,_,S,E,b,T,C,M-C,h),c||(a.r=h&7|l[h/8|0]<<3,h-=7,a.h=p,a.p=m,a.i=M)}else{for(var D=Math.max(r,u+c),M=u;M<D;M+=65535){var ce=M+65535;ce>=r&&(l[h/8|0]=c,ce=r),h=s1(l,h+1,n.subarray(M,ce))}a.i=r}return i1(o,0,i+Ku(h)+s)},Ob=function(n,t,e,i,s){if(!s&&(s={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),r=new mn(a.length+n.length);r.set(a),r.set(n,a.length),n=r,s.w=a.length}return Fb(n,t.level==null?6:t.level,t.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+t.mem,e,i,s)},zb=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Qn(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},Bb=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0},Hb=function(n,t){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&Qn(6,"invalid zlib data"),(n[1]>>5&1)==1&&Qn(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function a1(n,t){return Ob(n,t||{},0,0)}function Ju(n,t){return Zu(n,{i:2},t&&t.out,t&&t.dictionary)}function Gb(n,t){var e=zb(n),i=n.length-e-8,s=Bb(n);return(i<0||s>i*1032)&&Qn(6,"invalid gzip data"),Zu(n.subarray(e,-8),{i:2},new mn(s),t)}function Vb(n,t){return Zu(n.subarray(Hb(n),-4),{i:2},t,t)}function Wb(n,t){return n[0]==31&&n[1]==139&&n[2]==8?Gb(n,t):(n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31?Ju(n,t):Vb(n,t)}var qb=typeof TextDecoder<"u"&&new TextDecoder,$b=0;try{qb.decode(Nb,{stream:!0}),$b=1}catch{}class Xb{tiles=new Map;cut(t,e,i){let s=this.tiles.get(t);s||this.tiles.set(t,s=new Map);const a=Math.round(i*10),r=s.get(e);return r!==void 0&&r<=a?!1:(s.set(e,a),!0)}topOf(t,e){const i=this.tiles.get(t)?.get(e);return i===void 0?void 0:i/10}merge(t,e){for(const[i,s]of e)this.cut(t,i,s/10)}get count(){let t=0;for(const e of this.tiles.values())t+=e.size;return t}clear(){this.tiles.clear()}}const Yb=n=>a1(new TextEncoder().encode([...n].sort((t,e)=>t[0]<e[0]?-1:1).map(([t,e])=>`${t} ${e}`).join(`
`)));function jb(n){const t=new Map;for(const e of new TextDecoder().decode(Ju(n,{out:new Uint8Array(4<<20)})).split(`
`)){const i=/^([0-9a-zA-Z-]{1,64}) (-?\d{1,6})$/.exec(e);i&&t.set(i[1],Math.min(t.get(i[1])??1/0,Number(i[2])))}return t}const Kb="airconseeyell",Zb=["posts","best","scars"];let Jb=null;const Qb=()=>Jb??=new Promise((n,t)=>{const e=indexedDB.open(Kb,1);e.onupgradeneeded=()=>{for(const i of Zb)e.result.createObjectStore(i)},e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)}),ss=async(n,t,e)=>{const i=await Qb();return new Promise((s,a)=>{const r=e(i.transaction(n,t).objectStore(n));r.onsuccess=()=>s(r.result),r.onerror=()=>a(r.error)})},Wi={posts:async()=>await ss("posts","readonly",n=>n.getAll()),keepPost:(n,t)=>ss("posts","readwrite",e=>e.put(t,n)),dropPost:n=>ss("posts","readwrite",t=>t.delete(n)),best:async()=>{const[n,t]=[await ss("best","readonly",e=>e.getAllKeys()),await ss("best","readonly",e=>e.getAll())];return new Map(n.map((e,i)=>[String(e),t[i]]))},keepBest:(n,t)=>ss("best","readwrite",e=>e.put(t,n)),scars:async n=>{const t=await ss("scars","readonly",e=>e.get(n));return t?jb(t):null},keepScars:(n,t)=>ss("scars","readwrite",e=>e.put(Yb(t),n)),dropScars:()=>ss("scars","readwrite",n=>n.clear())},Wd="acsy.",$t={get:(n,t)=>{try{return localStorage.getItem(Wd+n)??t}catch{return t}},set:(n,t)=>{try{localStorage.setItem(Wd+n,t)}catch{}}},Xi=Rb($t.get("tally",""));let us=$t.get("luggage","0")==="1",J0=!1;const Bl=n=>us||Yu(Xi,n),Je=n=>us||xr(Xi,n),Sc=n=>{const t=Xu(n);return xr(Xi,n)?`${t.how}: done.`:`${t.how}.${t.so?` So far: ${t.so(Xi[t.feat])}.`:""}`},qd=()=>`<ul class="kit">${oc.map(n=>`<li${Je(n.gear)?"":' class="no"'}><b>${n.name}</b> ${n.what}.<br><small>${Sc(n.gear)}${us&&!xr(Xi,n.gear)?" Out of the luggage for now.":""}</small></li>`).join("")}</ul>`,Qu=()=>{const n=Number($t.get("dye",String(rc)));return Sn[n]&&Bl(n)?n:rc},t3=n=>$t.set("dye",String(n));function e3(n,t=1){const e=Ab(Xi,n,t);return J0=!0,e.length&&tf(),e}function tf(){J0&&(J0=!1,$t.set("tally",JSON.stringify(Xi)))}const Ec=n=>Sn[n].does===4?"repeating-conic-gradient(#111 0 25%, #fff 0 50%) 0 0/22px 22px":`linear-gradient(90deg,${Sn[n].bands.map((e,i)=>`#${e.toString(16).padStart(6,"0")} ${i*100/7}% ${(i+1)*100/7}%`).join(",")})`,n3=n=>{const t=Jm(n),e=`<b>${Sn[n].name}</b>`;return t?Yu(Xi,n)?`${e}. ${t.how}: done.`:`${e}. ${t.how}${t.so?`. So far: ${t.so(Xi[t.feat])}`:""}.${us?" Out of the luggage for now.":""}`:`${e}. Everyone starts with it.`};function i3(n,t,e){const i=wh.filter(a=>Yu(Xi,a)).length;n.innerHTML=`<div class="trails">${wh.map(a=>`<button class="dye" data-dye="${a}" aria-label="${Sn[a].name}${Bl(a)?"":", not earned yet"}" aria-pressed="${a===t}" ${Bl(a)?"":"data-shut"} style="background:${Ec(a)}"></button>`).join("")}</div><p class="earn" role="status">${i} of ${wh.length} trails earned. Tap one to see how.</p>`;const s=n.querySelector(".earn");for(const a of n.querySelectorAll("[data-dye]"))a.onclick=()=>{const r=Number(a.dataset.dye);s.innerHTML=n3(r),Bl(r)&&(t3(r),n.querySelectorAll("[data-dye]").forEach(o=>o.setAttribute("aria-pressed",String(o===a))),e(r))}}const s3=()=>{us=!0};function a3(n,t){const e=(i="")=>{n.innerHTML=us?`<div class="row"><b>Presidential luggage</b><button type="button">Shut it</button></div><p role="status">${i||"Open: every trail, the pen, winding back, the guns and the invasions."}</p>`:`<form class="row"><label for="combo">Presidential luggage</label><input id="combo" type="text" inputmode="numeric" maxlength="9" autocomplete="off" placeholder="combination"><button>Open</button></form><p role="status">${i}</p>`,us?n.querySelector("button").onclick=()=>{us=!1,$t.set("luggage","0"),t(),e()}:n.querySelector("form").onsubmit=s=>{s.preventDefault();const a=n.querySelector("input");if(!a.value.trim()){a.focus();return}if(a.value.replace(/[\s\-.,]/g,"")!=="12345"){n.querySelector("p").textContent="It stays shut.",a.select();return}a.blur(),us=!0,$t.set("luggage","1"),t(),e("1, 2, 3, 4, 5? Amazing. Every trail and every toy is yours to try. Now go and change the combination on your own.")}};e()}function r3(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ef(n,t,e,i,s,a,r,o=.002){const l=2*Math.PI*Math.min(i,e*.45)/e,c=Math.exp(-1/(s*e/6.9)),h=2*c*Math.cos(l),u=-c*c,f=(1-c)*2,d=Math.max(1,Math.round(o*e)),g=Math.min(n.length-t,Math.round(s*e)+d);let v=0,m=0;for(let p=0;p<g;p++){const w=p<d?(r()*2-1)*(1-p/d):0,x=f*w+h*v+u*m;m=v,v=x,n[t+p]+=x*a}}function gs(n,t,e,i,s,a,r,o=0){const l=Math.min(n.length-t,Math.round(i*e)),c=Math.max(1,Math.round(2e-4*e)),h=1-Math.exp(-2*Math.PI*Math.min(a,e*.45)/e),u=o>0?Math.exp(-2*Math.PI*o/e):0,f=Math.exp(-6.9/Math.max(1,i*e));let d=0,g=0,v=0,m=s;for(let p=0;p<l;p++){d+=h*(r()*2-1-d);let w=d;u&&(v=u*(v+w-g),g=w,w=v),n[t+p]+=w*m*(p<c?p/c:1),m*=f}}function Q0(n,t,e,i,s,a,r,o){const l=Math.min(n.length-t,Math.round(a*1.6*e));for(let c=0;c<s.length;c++){const h=i*s[c];if(h>e*.45)continue;const u=2*Math.PI*h/e,f=o()*6.28,d=a/(1+c*.7),g=r/(1+c*.9),v=Math.exp(-1/(d*e)),m=2*v*Math.cos(u),p=v*v;let w=g*Math.sin(f),x=g*v*Math.sin(u+f);l>0&&(n[t]+=w),l>1&&(n[t+1]+=x);for(let y=2;y<l;y++){const _=m*x-p*w;w=x,x=_,n[t+y]+=_}}}function Tc(n,t=.9){let e=0;for(let s=0;s<n.length;s++)e=Math.max(e,Math.abs(n[s]));if(e>0)for(let s=0;s<n.length;s++)n[s]*=t/e;const i=Math.min(n.length>>2,96);for(let s=0;s<i;s++)n[s]*=s/i,n[n.length-1-s]*=s/i;return n}const Gn=(n,t,e)=>t*Math.pow(e/t,n());function*xl(n,t,e,i,s,a,r,o=!1){const l=new Float32Array(Math.round(n*t));let c=0,h=0;for(;c<t;){++h%60===0&&(yield);const u=o?e:e*Math.exp(-c/i);if(c+=-Math.log(1-r()*.999)/Math.max(u,2),c>=t)break;const f=r(),d=f*f*f,g=Math.round(c*n);r()<.16?ef(l,g,n,Gn(r,s,Math.min(a,3e3)),.004+.006*r(),.3+.5*d,r,8e-4):gs(l,g,n,.003+.012*r()+.03*d,.15+.85*d,Gn(r,s,a)*(1-.5*d),r,150),d>.4&&gs(l,g,n,.03+.03*r(),.6*d,Gn(r,250,600),r)}if(!o)for(let u=0;u<3+Math.floor(r()*4);u++)gs(l,Math.round(r()*.1*n),n,.04+.04*r(),1,Gn(r,300,900),r);return Tc(l)}function o3(n,t){const e=new Float32Array(Math.round(n*.3)),i=1+Math.floor(t()*3);for(let s=0;s<i;s++){const a=Math.round(t()*.02*n);gs(e,a,n,.002+.002*t(),1,14e3,t,300);for(let r=0;r<3+Math.floor(t()*3);r++)gs(e,a+Math.round(t()*.006*n),n,.004+.01*t(),.5+.4*t(),Gn(t,2e3,12e3),t,200);ef(e,a,n,Gn(t,160,420),.015,.5,t,.001)}for(let s=0;s<30;s++)gs(e,Math.round((.01+t()*.15)*n),n,.002+.004*t(),.25*t(),Gn(t,3e3,14e3),t,500);return Tc(e)}function*l3(n,t){const e=new Float32Array(Math.round(n*.9));for(let a=0;a<2;a++)gs(e,Math.round(t()*.01*n),n,.05+.03*t(),.25,Gn(t,300,700),t);for(let a=0;a<320;a++){a%40===0&&(yield);const r=.08*Math.pow(t(),1.5);gs(e,Math.round(r*n),n,.002+.008*t(),(.2+.8*t()**2)*(1-r*6),Gn(t,2e3,16e3),t,600)}let i=.04,s=0;for(;i<.85&&(++s%40===0&&(yield),i+=-Math.log(1-t()*.999)/(300*Math.exp(-i/.2)+15),!(i>=.85));)t()<.07?Q0(e,Math.round(i*n),n,Gn(t,2500,9e3),[1,2.32],.006+.01*t(),.1+.15*t(),t):gs(e,Math.round(i*n),n,.002+.01*t(),.1+.5*t()**2,Gn(t,1500,14e3),t,400);return Tc(e)}function c3(n,t){const e=new Float32Array(Math.round(n*.9)),i=Gn(t,160,340),s=.25+.3*t();return Q0(e,0,n,i,[1,2.76,5.4,8.93],s,1,t),Q0(e,0,n,i*1.007,[1,2.76,5.4],s*.8,.5,t),ef(e,0,n,Gn(t,1500,3e3),.02,.8,t,.001),Tc(e)}function*h3(n,t){const i=Math.round(n*2.2),s=[new Float32Array(i),new Float32Array(i)],a=Math.exp(-6.9/2/n),r=Math.pow(.1,32/n/2.2);for(const o of s){let l=0,c=1,h=6e3,u=0;for(let g=0;g<i;g++)(g&31)===0&&(u=1-Math.exp(-2*Math.PI*h/n),h*=r,(g&16383)===0&&(yield)),l+=u*(t()*2-1-l),c*=a,o[g]=l*c*Math.min(1,g/(n*.012));for(let g=0;g<7;g++){const v=Math.round(Gn(t,.04,.48)*n);v<i&&(o[v]+=(.25+.35*t())*Math.exp(-v/n/.5)*(t()<.5?-1:1))}let f=0;for(let g=0;g<i;g++)f+=o[g]*o[g];const d=1/Math.sqrt(f||1);for(let g=0;g<i;g++)o[g]*=d}return s}function*u3(n,t=1){const e=r3(t),i=function*(d,g){const v=[];for(let m=0;m<d;m++){const p=g();v.push(p instanceof Float32Array?p:yield*p),yield}return v},s=yield*h3(n,e),a=yield*i(6,()=>xl(n,.7,180,.15,1200,12e3,e)),r=yield*i(8,()=>o3(n,e)),o=yield*i(6,()=>xl(n,1.3,240,.3,400,7e3,e)),l=yield*i(4,()=>l3(n,e)),c=yield*i(3,()=>c3(n,e)),h=[yield*xl(n,3.7,45,1,200,3e3,e,!0),yield*xl(n,5.3,35,1,150,2400,e,!0)],u={rubble:o,gravel:a,crack:r,glass:l,metal:c,trickle:h,reverb:s};let f=0;for(const d of Object.values(u))for(const g of d)f+=g.byteLength;return{...u,bytes:f}}const Wr={x15:{kind:"rocket",deep:1,loud:1.5},shuttle:{kind:"rocket",deep:.75,loud:1.7},skylon:{kind:"jet",shaft:90,whine:1700,loud:1.4},stunt:{kind:"piston",cylinders:6,blades:3,turns:45,prop:45,loud:1,bright:2600},cessna:{kind:"piston",cylinders:4,blades:2,turns:42,prop:42,loud:.8,bright:1500},spitfire:{kind:"piston",cylinders:12,blades:4,turns:50,prop:24,loud:1.15,bright:3200},hornet:{kind:"jet",shaft:230,whine:2900,loud:1.1},jumbo:{kind:"fan",shaft:55,whine:2050,loud:1},triplane:{kind:"piston",cylinders:9,blades:2,turns:20,prop:20,loud:.95,bright:2100},warthog:{kind:"fan",shaft:118,whine:3300,loud:.9},blackbird:{kind:"jet",shaft:165,whine:2300,loud:1.2},raptor:{kind:"jet",shaft:205,whine:2700,loud:1.2},lightning:{kind:"jet",shaft:180,whine:2400,loud:1.25},felon:{kind:"jet",shaft:215,whine:2600,loud:1.2},darkstar:{kind:"jet",shaft:120,whine:1900,loud:1.3},concorde:{kind:"jet",shaft:150,whine:2500,loud:1.2},paper:{kind:"piston",cylinders:1,blades:1,turns:3,prop:3,loud:0,bright:100}},Sh=340,f3=26,qr=n=>1-n+2*n*Math.random();class ha{constructor(t){this.ctx=t;const e=t,i=e.sampleRate,s=e.createDynamicsCompressor();s.threshold.value=-11,s.knee.value=8,s.ratio.value=12,s.attack.value=.003,s.release.value=.18,this.bus=e.createGain(),this.volume=this.volume_,this.bus.connect(s),s.connect(e.destination),this.fx=e.createGain(),this.fx.connect(this.bus),this.verb=e.createConvolver(),this.verb.normalize=!1,this.wet=e.createGain(),this.wet.gain.value=.55,this.wet.connect(this.verb),this.verb.connect(this.bus);const a=(p,w)=>{const x=e.createBuffer(1,Math.round(i*p),i);return w(x.getChannelData(0)),x};this.white=a(2.7,p=>{for(let w=0;w<p.length;w++)p[w]=Math.random()*2-1}),this.brown=a(4.1,p=>{let w=0,x=0;for(let _=0;_<p.length;_++)w=w*.998+(Math.random()*2-1)*.06,p[_]=w;const y=p[p.length-1]-p[0];for(let _=0;_<p.length;_++)p[_]-=y*_/p.length,x=Math.max(x,Math.abs(p[_]));for(let _=0;_<p.length;_++)p[_]/=x}),this.spit=a(3.3,p=>{let w=0;for(;w<p.length;){w+=Math.round(-Math.log(1-Math.random()*.999)*i*(Math.random()<.7?.004:.03));const x=Math.random()**2.2,y=Math.round(i*(.0012+.003*Math.random()));for(let _=0;_<y&&w+_<p.length;_++)p[w+_]+=x*(1-1.7*_/y)}}),this.curve=new Float32Array(1025);for(let p=0;p<1025;p++){const w=(p/512-1)*3;this.curve[p]=Math.tanh(w+.25)-Math.tanh(.25)}this.hull=e.createGain(),this.mouth=e.createBiquadFilter(),this.mouth.type="lowpass",this.mouth.Q.value=.3,this.side=e.createStereoPanner(),this.hull.gain.value=0,this.hull.connect(this.mouth).connect(this.side).connect(this.bus);const r=(p,w,x,y)=>{const _=this.loop(p),S=e.createBiquadFilter(),E=e.createGain();return S.type=w,S.frequency.value=x,S.Q.value=y,E.gain.value=0,_.connect(S).connect(E).connect(this.bus),{f:S,g:E}},o=r(this.white,"bandpass",500,.5),l=r(this.white,"highpass",3e3,.4);this.wind={...o,hiss:l.f,hg:l.g};const c=r(this.brown,"bandpass",230,.8),h=e.createGain(),u=e.createOscillator(),f=e.createGain();c.g.disconnect(),h.gain.value=.5,f.gain.value=.5,u.frequency.value=12,u.connect(f).connect(h.gain),u.start(),c.g.connect(this.bent(1)).connect(h).connect(this.bus),this.shake={g:c.g,lfo:u};const d=e.createOscillator(),g=e.createOscillator(),v=e.createBiquadFilter(),m=e.createGain();d.type=g.type="sawtooth",v.type="bandpass",v.Q.value=2,m.gain.value=0,d.connect(v),g.connect(v),v.connect(m).connect(this.bus),d.start(),g.start(),this.horn={a:d,b:g,g:m,f:v},this.steps=ha.made?null:u3(i),ha.made&&this.took(ha.made)}bus;fx;verb;wet;white;brown;spit;curve;static made=null;steps;bank=null;mouth;hull;side;engine=null;wind;shake;horn;gun=null;firing=0;ends=[];spool=0;beeped=0;hornAt=0;mach=0;volume_=.7;get volume(){return this.volume_}set volume(t){this.volume_=t,this.bus.gain.setTargetAtTime(t*t*1.45,this.ctx.currentTime,.03)}loop(t){const e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(0,Math.random()*t.duration),e}bent(t){const e=this.ctx.createGain(),i=this.ctx.createWaveShaper(),s=this.ctx.createGain();return e.gain.value=t,i.curve=this.curve,s.gain.value=.6,e.connect(i).connect(s),Object.assign(e,{connect:a=>s.connect(a)})}build(t){const e=this.ctx,i=Wr[t]??Wr.stunt,s=e.createGain(),a=[];s.gain.value=0,s.connect(this.hull);const r=(tt=0)=>{const it=e.createGain();return it.gain.value=tt,it},o=(tt,it,nt=.5)=>{const ut=e.createBiquadFilter();return ut.type=tt,ut.frequency.value=it,ut.Q.value=nt,ut},l=(tt,it)=>{const nt=new Float32Array(tt+1),ut=new Float32Array(tt+1);for(let X=1;X<=tt;X++){const Z=it(X),ft=Math.random()*6.283;nt[X]=Z*Math.cos(ft),ut[X]=Z*Math.sin(ft)}const mt=e.createOscillator();return mt.setPeriodicWave(e.createPeriodicWave(nt,ut)),mt.start(),a.push(mt),mt},c=tt=>{const it=this.loop(tt);return a.push(it),it},h=e.currentTime,u=(tt,it,nt,ut=.06)=>tt.setTargetAtTime(it,nt,nt<=h?5e-4:ut);if(i.kind==="piston"){const tt=i.cylinders,it=l(tt*9,D=>D%tt===0?(D/tt)**-.75:.2*Math.random()*(D/tt+.4)**-.6),nt=l(tt*9,D=>D%tt===0?.6*(D/tt)**-.8:.16*Math.random()),ut=o("lowpass",900),mt=this.bent(1.5),X=r(.5);it.connect(mt),nt.connect(mt),mt.connect(ut),ut.connect(X).connect(s);const Z=l(14,D=>D**-.6),ft=r(),Lt=r(.35),Mt=c(this.white),Yt=o("bandpass",700),Se=r();return Z.connect(ft).connect(s),Z.connect(r(.6)).connect(Lt.gain),Mt.connect(Yt).connect(Lt).connect(Se).connect(s),{craft:t,out:s,stop:()=>a.forEach(D=>D.stop()),set:(D,ce,St)=>{const At=(.62+.3*this.spool+.08*Math.min(1.5,D.brisk))*ce,_t=i.turns/2*At,xe=i.prop*i.blades*At;u(it.frequency,_t,St),u(nt.frequency,_t*1.006,St),u(Z.frequency,xe,St),u(ut.frequency,350+i.bright*this.spool**1.3,St),u(X.gain,.2+.42*this.spool,St),u(ft.gain,.12+.2*this.spool,St),u(Yt.frequency,500+700*this.spool,St),u(Se.gain,.1+.3*this.spool,St),u(s.gain,.3*i.loud,St)}}}const f=i.kind==="rocket",d=i.kind==="jet",g=i.kind==="rocket"?40:i.shaft,v=i.kind==="rocket"?900:i.whine,m=c(this.white),p=o("lowpass",500,.3),w=r(),x=c(this.brown),y=this.bent(2),_=r(),S=c(this.white),E=o("bandpass",2600,.6),A=r();m.connect(p).connect(w).connect(s),x.connect(y),y.connect(_),_.connect(s),S.connect(E).connect(A).connect(s);const b=l(48,tt=>(.3+Math.random())*tt**(d?-.9:-.45)),M=o("lowpass",d?1400:1100),T=r();b.connect(M).connect(T).connect(s);const C=e.createOscillator(),I=e.createOscillator(),N=r();C.connect(N),I.connect(N),N.connect(s),C.start(),I.start(),a.push(C,I);const H=c(this.brown),F=this.bent(3.2),U=r(),O=c(this.spit),Y=o("bandpass",900,.35),J=r();return H.connect(F),F.connect(U),U.connect(s),O.connect(Y).connect(J).connect(s),{craft:t,out:s,stop:()=>a.forEach(tt=>tt.stop()),set:(tt,it,nt)=>{const ut=this.spool,mt=(.55+.45*ut)*it;if(f){const Z=i.kind==="rocket"?i.deep:1;u(p.frequency,(500+1900*ut)*Z*it,nt),u(w.gain,.95*ut,nt),u(_.gain,.62*ut,nt),u(E.frequency,2300*it,nt),u(A.gain,.16*ut*ut,nt),u(U.gain,.75*ut,nt,.05),u(Y.frequency,700*Z,nt),u(J.gain,4.6*ut,nt,.05);for(const ft of[m,x,H,O])u(ft.playbackRate,Math.max(.4,Math.min(2.4,it*(.7+.3*Z))),nt);u(s.gain,.3*i.loud,nt);return}u(p.frequency,(d?420+1500*ut*ut:260+800*ut*ut)*it,nt),u(w.gain,.08+.55*ut*ut,nt),u(_.gain,.1+.26*ut,nt),u(E.frequency,2600*it,nt),u(A.gain,.02+(d?.12:.05)*ut,nt),u(b.frequency,g*mt,nt),u(T.gain,d?.035+.03*ut:.12+.2*ut*ut,nt),u(C.frequency,v*mt,nt),u(I.frequency,v*1.013*mt,nt),u(N.gain,(d?.014:.01)*(.5+ut),nt);const X=Math.max(tt.burn,(tt.rocket??0)*1.5);u(U.gain,.42*X,nt,.12),u(J.gain,2.6*X,nt,.12);for(const Z of[m,x,H,O])u(Z.playbackRate,Math.max(.4,Math.min(2.4,it)),nt);u(s.gain,.3*i.loud,nt)}}}frame(t,e){const i=this.ctx,s=i.currentTime,a=(m,p,w=.06)=>m.setTargetAtTime(p,s,w);if(this.steps){const m=performance.now();do{const p=this.steps.next();if(p.done){this.steps=null,ha.made=p.value,this.took(p.value);break}}while(performance.now()-m<3)}if(this.engine?.craft!==t.craft){const m=this.engine;m&&(m.out.gain.setTargetAtTime(0,s,.08),setTimeout(()=>{m.stop(),m.out.disconnect()},700)),this.engine=this.build(t.craft),this.spool=Wr[t.craft]?.kind==="rocket"?t.rocket??0:t.power,this.mach=t.mach}const r=t.rocket!==void 0&&Wr[t.craft]?.kind==="rocket",o=r?t.rocket:Math.max(t.power*(1-(t.rocket??0)),(t.rocket??0)*.5);this.spool+=(o-this.spool)*(1-Math.exp(-e/.35));const l=Math.max(.55,Math.min(2,Sh/(Sh-Math.max(-260,Math.min(165,t.closing))))),c=Math.max(1,t.far/Math.max(1,t.near)),h=t.still?0:1;this.engine.set(t,l,s),a(this.hull.gain,h*(t.inside?.7:1.15/(.15+c**1.15*.85)),t.still?.12:.05),a(this.mouth.frequency,t.inside?1100:Math.max(300,17e3/(1+(t.far-t.near)/500*(t.far>t.near?1:0))),.1),a(this.side.pan,Math.max(-.8,Math.min(.8,t.pan)),.05);const u=t.air??1;u<1&&!t.inside&&(a(this.hull.gain,h*1.15*Math.max(.14,u)/(.15+c**1.15*.85)),a(this.mouth.frequency,Math.max(420,Math.max(300,17e3/(1+(t.far-t.near)/500*(t.far>t.near?1:0)))*u),.1));const f=Math.min(2,t.brisk)*u,d=c<4?1/c:.1;a(this.wind.f.frequency,260+t.speed*3.6),a(this.wind.g.gain,h*d*(t.inside?.24:.13)*f**1.8),a(this.wind.hiss.frequency,2500+t.speed*6),a(this.wind.hg.gain,h*d*.035*f**2.4);const g=Math.max(0,Math.min(1,(t.edge-.72)/.28)),v=Math.max(0,Math.min(1,(Math.abs(t.g)-3)/6));if(a(this.shake.g.gain,h*d*(.34*g+.24*v)),a(this.shake.lfo.frequency,9+7*g),this.warnings(t,g,h,s),this.shooting(t,h*d,s),h&&this.mach&&(t.mach-1)*(this.mach-1)<0&&Math.abs(t.mach-this.mach)<.2)for(const m of[0,.11])this.thump(s+m,70,26,.5,.9);this.mach=t.mach}shooting(t,e,i){const s=this.ctx,a=t.gun?t.fire??0:0,r=t.gun;if(!a&&!this.gun)return;if(r&&a&&this.gun?.rpm!==r.rpm){this.gun?.s.stop();const l=s.sampleRate,c=Math.max(2,Math.round(r.rpm/60)),h=Math.round(c/(r.rpm/60)*l),u=s.createBuffer(1,h,l),f=u.getChannelData(0),d=Math.cbrt(r.bite);let g=0;for(let y=0;y<c;y++){const _=Math.round((y+(Math.random()-.5)*.06)*h/c),S=qr(.16),E=150/(.6+d)*qr(.06),A=Math.round(l*(.03+.05*d));let b=0;for(let M=0;M<A;M++){const T=M/l;b+=(Math.random()*2-1-b)*(.95-.45*d),f[(_+M+h)%h]+=S*Math.min(1,M/12)*(b*Math.exp(-T/(.005+.008*d))+.22*Math.sin(6.283*E*T*(1-T*3))*Math.exp(-T/(.01+.014*d)))}}for(const y of f)g=Math.max(g,Math.abs(y));for(let y=0;y<h;y++)f[y]/=g;const v=s.createBufferSource(),m=this.bent(1.6),p=s.createBiquadFilter(),w=s.createGain(),x=s.createGain();v.buffer=u,v.loop=!0,p.type="lowpass",w.gain.value=0,x.gain.value=.35,v.connect(m),m.connect(p),p.connect(w).connect(this.fx),w.connect(x).connect(this.wet),v.start(),this.gun={rpm:r.rpm,s:v,g:w,f:p}}const o=this.gun;o.s.playbackRate.setTargetAtTime(Math.max(.3,a),i,.02),o.f.frequency.setTargetAtTime(t.inside?2600:9e3,i,.05),o.g.gain.setTargetAtTime(a*e*.95,i,a?.008:.012),this.firing=a?i:this.firing,!a&&i>this.firing+2&&(o.s.stop(),this.gun=null)}warnings(t,e,i,s){const a=Wr[t.craft]?.kind??"piston",r=this.horn,o=(c,h,u)=>{r.a.frequency.setTargetAtTime(c,s,.03),r.b.frequency.setTargetAtTime(h,s,.03),r.f.frequency.setTargetAtTime(u,s,.03)},l=i&&e>.45;if(a==="piston")o(415*(1+.05*e),421,900),r.g.gain.setTargetAtTime(l?.12*e:0,s,.05);else{const c=a==="fan"?.045:.2-.1*e;o(a==="fan"?95:820,a==="fan"?141:826,a==="fan"?700:1300),l&&s>this.hornAt?(this.hornAt=s+c,r.g.gain.cancelScheduledValues(s),r.g.gain.setValueAtTime(a==="fan"?.3:.1,s),r.g.gain.setValueAtTime(0,s+c*.5)):l||r.g.gain.setTargetAtTime(0,s,.02)}i&&t.warn&&s>this.beeped&&(this.beeped=s+(t.warn>1?.24:.8),this.tone(s,t.warn>1?1180:780,.09,t.warn>1?.13:.08,"square"),t.warn===1&&this.tone(s+.13,780,.09,.08,"square"))}took(t){const e=this.ctx,i=a=>{const r=e.createBuffer(1,a.length,e.sampleRate);return r.copyToChannel(a,0),r};this.bank={rubble:t.rubble.map(i),gravel:t.gravel.map(i),crack:t.crack.map(i),glass:t.glass.map(i),metal:t.metal.map(i)};const s=e.createBuffer(2,t.reverb[0].length,e.sampleRate);t.reverb.forEach((a,r)=>s.copyToChannel(a,r)),this.verb.buffer=s}tone(t,e,i,s,a="sine",r=e,o=this.bus){const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=a,l.frequency.setValueAtTime(e,t),r!==e&&l.frequency.exponentialRampToValueAtTime(r,t+i),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(s,t+.004),c.gain.exponentialRampToValueAtTime(s*.001,t+i),l.connect(c).connect(o),l.start(t),l.stop(t+i+.02)}thump(t,e,i,s,a,r=this.fx){const o=this.ctx.createOscillator(),l=this.ctx.createGain(),c=this.bent(1.6);o.frequency.setValueAtTime(e,t),o.frequency.exponentialRampToValueAtTime(i,t+s),l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(a,t+.006),l.gain.exponentialRampToValueAtTime(a*.001,t+s),o.connect(l).connect(c),c.connect(r),o.start(t),o.stop(t+s+.02)}gust(t,e,i,s,a,r){const o=this.ctx.createBufferSource(),l=this.ctx.createBiquadFilter(),c=this.ctx.createGain();o.buffer=this.white,o.loop=!0,l.type="lowpass",l.frequency.setValueAtTime(e,t),l.frequency.exponentialRampToValueAtTime(i,t+s),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(a,t+Math.min(.02,s*.1)),c.gain.exponentialRampToValueAtTime(a*.001,t+s),o.connect(l).connect(c).connect(r),o.start(t,Math.random()*2),o.stop(t+s+.02)}play(t,e,i,s,a){const r=this.bank?.[t];if(!r)return;const o=this.ctx.createBufferSource(),l=this.ctx.createGain();o.buffer=r[Math.floor(Math.random()*r.length)],o.playbackRate.value=s*qr(.18),l.gain.value=i,o.connect(l).connect(a),o.start(e)}place(t,e,i,s){const a=this.ctx,r=a.currentTime;if(this.ends=this.ends.filter(d=>d>r),this.ends.length>=f3||t>5e3)return null;const o=r+Math.min(4,t/Sh),l=a.createGain(),c=a.createBiquadFilter(),h=a.createStereoPanner(),u=a.createGain(),f=1/(1+t/220);return this.ends.push(o+i),c.type="lowpass",c.frequency.value=Math.max(350,15e3*f**1.3),h.pan.value=Math.max(-.85,Math.min(.85,e)),l.gain.value=s*f,u.gain.value=Math.min(.9,.25+t/900),l.connect(c).connect(h).connect(this.fx),h.connect(u).connect(this.wet),{out:l,t:o}}hit(t,e,i){const s=Math.min(1.6,i/8),a=this.place(t,e,1.3,.55+.4*s);a&&(this.thump(a.t,120/(.7+s*.5),32,.35+.25*s,.42,a.out),this.gust(a.t,6e3,500,.3+.3*s,.8,a.out),this.play("crack",a.t,1.2,.9,a.out),this.play("glass",a.t+.02,1,.95,a.out),this.play("rubble",a.t+.05,1.5,1/(.8+s*.3),a.out))}land(t,e,i){const s=Math.min(2,i/14),a=this.place(t,e,.9,.3+.4*s);a&&(this.thump(a.t,85/(.8+s*.4),30,.3+.3*s,.4,a.out),this.play(Math.random()<.6?"rubble":"gravel",a.t,1.3,.95/(.8+.4*s),a.out))}fall(t,e){const i=this.place(t,e,5,1.3);if(i){this.tone(i.t,74,1.5,.16,"sawtooth",41,i.out),this.gust(i.t+.5,2600,260,4.4,1,i.out);for(let s=0;s<9;s++){const a=i.t+.3+s*.34*qr(.4);this.play("rubble",a,1.5,.76,i.out),s%3===0&&this.thump(a,80,30,.7,.45,i.out),s%4===1&&this.play("metal",a,.35,.6,i.out)}}}crash(){const t=this.ctx.currentTime,e=this.place(0,0,2,1.25);e&&(this.thump(t,160,30,.9,.6,e.out),this.gust(t,9e3,160,1.5,.9,e.out),this.play("metal",t,.8,.75,e.out),this.play("glass",t+.03,.7,.9,e.out),this.play("metal",t+.16,.5,1.1,e.out),this.play("rubble",t+.1,.9,.8,e.out))}thunder(t,e){const i=this.place(Math.min(t,6e3)*.25,e,6,1.1);if(!i)return;const s=i.t+t/340*.6,a=Math.max(0,1-t/2500);a>.05&&this.gust(s,7e3,500,.5,.9*a,i.out);for(let r=0;r<7;r++){const o=s+.08+r*.42*qr(.5);this.gust(o,420-r*30,60,1.5,.75*(1-r*.1),i.out),r%2===0&&this.thump(o,62,26,1.1,.35,i.out)}}pop(t,e){const i=this.place(t,e,.7,.9);i&&(this.tone(i.t,900,.5,.35,"square",90,i.out),this.gust(i.t,7e3,400,.45,.6,i.out),this.thump(i.t,130,40,.4,.8,i.out))}ring(t){const e=this.ctx.currentTime;if(t)for(const[i,s,a]of[[1046.5,.16,0],[2093,.06,0],[1568,.15,.07],[3136,.05,.07]])this.tone(e+a,i,.55,s);else this.tone(e,220,.35,.22,"triangle",140)}finish(t){const e=this.ctx.currentTime,i={gold:5,silver:4,bronze:3}[t]??2;[523.3,659.3,784,1046.5,1318.5].slice(0,i).forEach((s,a)=>{this.tone(e+a*.12,s,.9,.16,"triangle"),this.tone(e+a*.12,s*2,.6,.05)})}begin(){const t=this.ctx.currentTime;this.tone(t,523.3,.25,.14,"triangle"),this.tone(t+.11,784,.45,.14,"triangle")}earned(){const t=this.ctx.currentTime;[784,987.8,1174.7,1568,1975.5].forEach((e,i)=>this.tone(t+i*.06,e,.8,.09))}}class Ac{constructor(t,e){this.volume=t,this.loud=e;const i=()=>{if(!this.ctx){try{this.ctx=new AudioContext({latencyHint:"interactive"}),this.sound=new ha(this.ctx),this.sound.volume=this.volume}catch{return}this.session()}this.ctx.state!=="running"&&!document.hidden&&this.ctx.resume().catch(()=>{})};for(const s of["pointerup","touchend","click","keydown"])window.addEventListener(s,i,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend().catch(()=>{}):this.ctx.resume().catch(()=>{}))})}sound=null;ctx=null;static hasSwitch=typeof navigator<"u"&&"audioSession"in navigator;session(){if(Ac.hasSwitch)try{navigator.audioSession.type=this.loud?"playback":"ambient"}catch{}}set(t,e=this.loud){this.volume=t,this.loud=e,this.sound&&(this.sound.volume=t),this.session()}get state(){return this.ctx?.state??"none"}}const Si={name:60,by:24,message:280},tu=2,r1=["race","trace","note"],d3=1<<20,Os=(n,t)=>[...String(n??"").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g," ").trim()].slice(0,t).join("");function nf(n){const t=new TextEncoder().encode(JSON.stringify([r1.indexOf(n.kind),Os(n.name,Si.name),Os(n.by,Si.by),Os(n.message,Si.message),n.dye,n.day,Os(n.plane??"stunt",16),n.real?1:0,n.flight?hb(n.limits):0,...n.flight?[]:[n.at.lon,n.at.lat,n.at.alt]])),e=n.flight?m_(n.flight):new Uint8Array(0),i=new Uint8Array(3+t.length+e.length);return i[0]=tu,i[1]=t.length&255,i[2]=t.length>>8,i.set(t,3),i.set(e,3+t.length),a1(i,{level:9})}function p3(n){const t=Ju(n,{out:new Uint8Array(d3)}),e=t[0];if(e!==1&&e!==tu)throw new Error(`post: version ${e}, this game reads ${tu}`);const i=t[1]|t[2]<<8,s=JSON.parse(new TextDecoder().decode(t.subarray(3,3+i))),a=r1[s[0]],r=e===1?6:9;if(!Array.isArray(s)||!a)throw new Error("post: not one");const o=a==="note"?null:g_(t.slice(3+i)),l=(h,u,f)=>{if(typeof h!="number"||!(h>=u&&h<=f))throw new Error("post: a number out of range");return h},c=o?si(o,0).at:{lon:l(s[r],-180,180),lat:l(s[r+1],-85,85),alt:l(s[r+2],-1e3,1e6)};return{id:m3(n),kind:a,name:Os(s[1],Si.name),by:Os(s[2],Si.by),message:Os(s[3],Si.message),dye:l(s[4],0,255),day:l(s[5],0,1e6),at:c,flight:o,plane:e===1?"stunt":Os(s[6],16)||"stunt",real:e!==1&&s[7]===1,limits:e===1?null:ub(s[8],o)}}function m3(n){let t=0xcbf29ce484222325n;for(const e of n)t=(t^BigInt(e))*0x100000001b3n&0xffffffffffffffffn;return t.toString(36).padStart(13,"0")}const o1="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function g3(n){let t="";for(let e=0;e<n.length;e+=3){const i=n[e]<<16|(n[e+1]??0)<<8|(n[e+2]??0),s=Math.min(3,n.length-e);for(let a=0;a<=s;a++)t+=o1[i>>18-6*a&63]}return t}function v3(n){const t=new Uint8Array(Math.floor(n.length*3/4));let e=0,i=0,s=0;for(const a of n){const r=o1.indexOf(a);if(r<0)throw new Error("link: a letter that is not ours");e=(e<<6|r)&16777215,i+=6,i>=8&&(i-=8,t[s++]=e>>i&255)}return t}const l1="Imagery: USGS The National Map; Sentinel-2 cloudless 2016 by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016 & 2017), CC BY 4.0",$d=[{name:"usgs",most:16,url:(n,t,e)=>`https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/${n}/${e}/${t}`},{name:"s2",most:14,url:(n,t,e)=>`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/${n}/${e}/${t}.jpg`}],c1=11,x3=[[-125,24.4,-66.8,49.5],[-170,52,-130,71.5],[-160.5,18.8,-154.7,22.3],[-67.4,17.8,-65.1,18.6]];function y3(n,t,e){const i=2**n,s=_i((t+.5)/i),a=bn((e+.5)/i);return n>=c1&&x3.some(([r,o,l,c])=>s>r&&s<l&&a>o&&a<c)}const Bn=16;function Xd(n,t,e,i){if(!n.tones)return null;const s=Math.max(0,Math.min(Bn-1,Math.floor(t*Bn+1e-6))),a=Math.max(0,Math.min(Bn-1,Math.floor(e*Bn+1e-6))),r=Math.max(1,Math.round(i*Bn));let o=0,l=0,c=0,h=0;for(let u=a;u<Math.min(Bn,a+r);u++)for(let f=s;f<Math.min(Bn,s+r);f++){const d=(u*Bn+f)*3;o+=n.tones[d],l+=n.tones[d+1],c+=n.tones[d+2],h++}return[o/h,l/h,c/h]}const w3=Float32Array.from({length:256},(n,t)=>(t/255)**2.2);class h1{constructor(t,e=0){this.renderer=t,this.from=e;const i=new ps(new Uint8Array([92,98,86,255]),1,1);i.colorSpace=Hn,i.needsUpdate=!0,this.grey={key:"grey",tex:i,users:1,z:0,x:0,y:0,at:()=>[0,0,1],tones:null}}had=new Map;small=new OffscreenCanvas(Bn*4,Bn*4).getContext("2d",{willReadFrequently:!0});grey;async get(t,e,i){for(const s of t>=this.from&&y3(t,e,i)?$d:$d.slice(1))for(let a=Math.max(0,t-s.most),r=!1;t-a>=(s.name==="usgs"?c1:4)||a===0;a++,r=!0){const o=await this.one(s,t-a,e>>a,i>>a);if(o==="none")break;if(o!=="not now")return o.users++,r?Object.assign(Object.create(o),{lent:r,of:o}):o}return this.grey}one(t,e,i,s){const a=`${t.name}/${e}/${i}/${s}`;let r=this.had.get(a);return r||this.had.set(a,r=(async()=>{for(let o=0;o<2;o++)try{const l=await fetch(t.url(e,i,s));if(l.status===404||l.status===400)return"none";if(!l.ok)throw new Error(String(l.status));const c=await createImageBitmap(await l.blob()),h=new An(c);return h.flipY=!1,h.colorSpace=Hn,h.wrapS=h.wrapT=Ns,h.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),h.minFilter=pi,h.needsUpdate=!0,{key:a,tex:h,users:0,z:e,x:i,y:s,tones:this.tones(c),at:(u,f,d)=>{const g=2**(u-e);return[f/g-i,d/g-s,1/g]}}}catch{await new Promise(l=>setTimeout(l,500*(o+1)))}return setTimeout(()=>this.had.delete(a),12e3),"not now"})()),r}tones(t){const e=Bn*4,i=this.small,s=new Float32Array(Bn*Bn*3);i.drawImage(t,0,0,e,e);const a=i.getImageData(0,0,e,e).data;for(let r=0;r<e;r++)for(let o=0;o<e;o++){const l=(r*e+o)*4,c=((r>>2)*Bn+(o>>2))*3;for(let h=0;h<3;h++)s[c+h]=s[c+h]+w3[a[l+h]]/16}return s}release(t){t=t.of??t,!(t===this.grey||--t.users>0)&&(t.tex.dispose(),t.tex.image?.close?.(),this.had.delete(t.key))}}const Hi=Math.PI/180,Gi=(n,t)=>{const e=Math.cos(t*Hi);return[e*Math.sin(n*Hi),Math.sin(t*Hi),e*Math.cos(n*Hi)]},go=n=>({lon:Math.atan2(n[0],n[2])/Hi,lat:Math.atan2(n[1],Math.hypot(n[0],n[2]))/Hi}),zs=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],ma=n=>{const t=Math.hypot(...n)||1;return[n[0]/t,n[1]/t,n[2]/t]},dn=(n,t)=>2*Math.asin(Math.min(1,Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2])/2)),eu=n=>((n+180)%360+360)%360-180,Yd=1200;class M3{lon=0;lat=0;h=2e7;w=1;tall=1;cx=.5;cy=.5;freeW=1;freeH=1;f=1;east=[1,0,0];north=[0,1,0];up=[0,0,1];size(t,e,i){this.w=t,this.tall=e,this.cx=i.x+i.w/2,this.cy=i.y+i.h/2,this.freeW=i.w,this.freeH=i.h,this.f=Math.max(t,e)*1.15}set(t){this.lon=eu(t.lon),this.lat=Math.max(-86,Math.min(86,t.lat)),this.h=Math.max(Yd,Math.min(this.whole*1.15,t.h));const e=this.lon*Hi,i=this.lat*Hi;this.up=Gi(this.lon,this.lat),this.east=[Math.cos(e),0,-Math.sin(e)],this.north=[-Math.sin(i)*Math.sin(e),Math.cos(i),-Math.sin(i)*Math.cos(e)]}get spot(){return{lon:this.lon,lat:this.lat,h:this.h}}get whole(){const t=.45*Math.min(this.freeW,this.freeH);return pe/(t/Math.hypot(t,this.f))-pe}get scale(){return this.h/this.f}see(t){const e=this.h/pe,i=[t[0]-this.up[0],t[1]-this.up[1],t[2]-this.up[2]],s=e-zs(i,this.up),a=zs(t,this.up)>1/(1+e);return{x:this.cx+this.f*zs(i,this.east)/s,y:this.cy-this.f*zs(i,this.north)/s,front:a}}under(t,e){const i=(t-this.cx)/this.f,s=-(e-this.cy)/this.f,a=this.h/pe,r=1+i*i+s*s,o=1+a,l=o*o-r*a*(2+a);if(l<0)return null;const c=a*(2+a)/(o+Math.sqrt(l)),h=a-c;return ma([0,1,2].map(u=>this.up[u]+this.up[u]*h+c*(i*this.east[u]+s*this.north[u])))}drag(t,e){const i=this.scale/pe/Hi,s=Math.max(.15,Math.cos(this.lat*Hi));this.set({lon:this.lon-(e[0]-t[0])*i/s,lat:this.lat+(e[1]-t[1])*i,h:this.h})}zoom(t,e=this.cx,i=this.cy){const s=this.under(e,i);if(this.set({...this.spot,h:this.h*t}),!!s)for(let a=0;a<2;a++){const r=this.see(s);r.front&&Math.hypot(r.x-e,r.y-i)<this.freeW&&this.drag([r.x,r.y],[e,i])}}fit(t,e=Yd*2){const i=t.reduce((l,c)=>[l[0]+c[0],l[1]+c[1],l[2]+c[2]],[0,0,0]);if(!t.length||Math.hypot(...i)<1e-6)return{...this.spot,h:this.whole};let s=ma(i);for(let l=0;l<24;l++){const c=t.reduce((h,u)=>dn(s,u)>dn(s,h)?u:h);s=ma([s[0]+(c[0]-s[0])/(l+2),s[1]+(c[1]-s[1])/(l+2),s[2]+(c[2]-s[2])/(l+2)])}const a=Math.min(1.2,Math.max(...t.map(l=>dn(s,l)))),r=.36*Math.min(this.freeW,this.freeH);return{...go(s),h:Math.max(e,Math.min(this.whole,pe*(this.f*Math.sin(a)/r-(1-Math.cos(a)))))}}}function _3(n,t,e){const s=Gi(n.lon,n.lat),a=Gi(t.lon,t.lat),r=dn(s,a),o=r*pe,l=n.h,c=t.h,h=m=>{if(r<1e-9)return{lon:t.lon,lat:t.lat};if(r>3.1){const y=eu(t.lon-n.lon);return{lon:eu(n.lon+y*m),lat:n.lat+(t.lat-n.lat)*m}}const p=Math.sin(r),w=Math.sin((1-m)*r)/p,x=Math.sin(m*r)/p;return go(ma([s[0]*w+a[0]*x,s[1]*w+a[1]*x,s[2]*w+a[2]*x]))},u=m=>m*m*(3-2*m),f=(m,p)=>({secs:Math.max(.45,Math.min(2.4,m*.42)),at:w=>{if(w>=1)return{...t};const[x,y]=p(u(Math.max(0,w))*m);return{...h(x),h:Math.min(Math.max(e,l,c),y)}}});if(o<Math.min(l,c)*.02){const m=Math.abs(Math.log(c/l))/1.4,p=c<l?-1:1;return f(m,w=>[m?w/m:1,l*Math.exp(p*1.4*w)])}const d=1.4**4*o*o,g=-Math.asinh((c*c-l*l+d)/(2*l*1.4*1.4*o)),v=-Math.asinh((c*c-l*l-d)/(2*c*1.4*1.4*o));return f((v-g)/1.4,m=>[Math.max(0,Math.min(1,l/(1.4*1.4)*(Math.cosh(g)*Math.tanh(1.4*m+g)-Math.sinh(g))/o)),l*Math.cosh(g)/Math.cosh(1.4*m+g)])}function b3(n,t){const e=new Int32Array(n.length),i=new Map,s=Math.max(t,1e-9),a=(r,o,l)=>`${r},${o},${l}`;return n.forEach((r,o)=>{const[l,c,h]=r.map(d=>Math.floor(d/s));let u=-1,f=t;for(let d=-1;d<=1;d++)for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++)for(const m of i.get(a(l+d,c+g,h+v))??[]){const p=dn(r,n[m]);p<f&&(f=p,u=m)}if(e[o]=u<0?o:u,u<0){const d=a(l,c,h),g=i.get(d);g?g.push(o):i.set(d,[o])}}),e}function S3(n,t,e){let i=1/0;for(let s=2;s<e.length;s+=2){const a=e[s-2],r=e[s-1],o=e[s]-a,l=e[s+1]-r,c=Math.max(0,Math.min(1,((n-a)*o+(t-r)*l)/(o*o+l*l||1)));i=Math.min(i,Math.hypot(n-a-o*c,t-r-l*c))}return i}const jd=150,E3=10,T3=16,Kd=[.065,.122,.23],A3=[1,1,1],R3=Vt+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal; in vec2 uv; out vec2 vU; out vec3 vN;
void main() { vU = uv; vN = normal; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }`,C3=Vt+`
uniform sampler2D uMap; uniform vec3 uPart, uFlat, uUp; uniform float uA, uHas, uHigh; in vec2 vU; in vec3 vN; out vec4 o;
void main() {
  vec3 c = uFlat; if (uHas > 0.5) { c = texture(uMap, clamp(uPart.xy + vU * uPart.z, 0.002, 0.998)).rgb; c = mix(12.92 * c, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
  c = pow(c, vec3(0.88)); c *= 1.0 - 0.14 * c * c; vec3 n = normalize(vN), v = normalize(uUp * (1.0 + uHigh) - n); float rim = 1.0 - max(dot(n, v), 0.0);
  c = mix(c, vec3(0.42, 0.66, 0.95), (0.06 + 0.6 * pow(rim, 3.0)) * smoothstep(0.02, 0.6, uHigh));
  o = vec4(c, uA);
}`,P3=Vt+`
uniform vec3 uUp, uEast, uNorth; uniform vec4 uLens; uniform float uHigh; out vec4 o;
float h31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
void main() {
  vec2 a = vec2(gl_FragCoord.x - uLens.x, gl_FragCoord.y - uLens.y) / uLens.z; vec3 d = normalize(a.x * uEast + a.y * uNorth - uUp);
  float off = length(cross(uUp * (1.0 + uHigh), d)); vec3 c = mix(vec3(0.02, 0.035, 0.08), vec3(0.05, 0.1, 0.2), exp(-max(off - 1.0, 0.0) * 2.5));
  c += vec3(0.32, 0.6, 1.0) * 0.75 * exp(-max(off - 1.0, 0.0) * 42.0);
  vec3 g = d * 90.0, n = floor(g); float s = h31(n + 200.0); c += step(0.988, s) * (1.0 - smoothstep(0.0, 0.22, length(fract(g) - 0.5))) * (0.35 + 0.65 * h31(n + 71.0));
  o = vec4(c, 1.0);
}`;class k3{scene=new I0;camera=new ti;images;pieces=new Map;under=[];sky;asking=0;tick=0;gone=!1;slack=1;busy=!0;constructor(t){this.images=new h1(t,13),this.camera.matrixAutoUpdate=!1,this.sky=new je({glslVersion:Ve,vertexShader:Vt+"in vec3 position; void main() { gl_Position = vec4(position.xy, 0.5, 1.0); }",fragmentShader:P3,depthTest:!1,depthWrite:!1,uniforms:{uUp:{value:new z},uEast:{value:new z},uNorth:{value:new z},uLens:{value:new Xt},uHigh:{value:1}}});const e=new Jt(new Cr(2,2),this.sky);e.renderOrder=-10,e.frustumCulled=!1,this.scene.add(e);for(const[i,s,a]of[[-90,-84.9,A3],[-85.1,90,Kd]]){const r=Zd(-180,180,l=>i+(s-i)*l,64,48,[0,0,0]),o=new Jt(r,this.material(a));o.renderOrder=-5,o.frustumCulled=!1,this.under.push(o),this.scene.add(o)}}material(t,e,i=0,s=0,a=0){return new je({glslVersion:Ve,vertexShader:R3,fragmentShader:C3,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uMap:{value:e?.tex??null},uHas:{value:e?1:0},uPart:{value:new z(...e?.at(i,s,a)??[0,0,1])},uFlat:{value:new z(...t)},uUp:{value:new z},uA:{value:1},uHigh:{value:1}}})}piece(t,e,i){const s=`${t}/${e}/${i}`,a=this.pieces.get(s);if(a)return a;const r=2**t,o=_i(e/r),l=_i((e+1)/r),c=bn(i/r),h=bn((i+1)/r),u=Gi((o+l)/2,(c+h)/2),f={key:s,z:t,x:e,y:i,mid:u,round:t<2?Math.PI:Math.max(...[[o,c],[l,c],[o,h],[l,h]].map(([d,g])=>dn(u,Gi(d,g)))),mesh:null,mat:null,image:null,a:0,seen:0,asked:!1};return this.pieces.set(s,f),f}wanted(t,e){const i=[],s=t.h/pe,a=Math.acos(1/(1+s)),r=[t.up[0]*(1+s),t.up[1]*(1+s),t.up[2]*(1+s)],o=c=>{if(dn(c.mid,t.up)-c.round>a)return!1;if(c.round>.7)return!0;const h=[c.mid[0]-t.up[0],c.mid[1]-t.up[1],c.mid[2]-t.up[2]],u=zs(h,t.east)*t.f,f=zs(h,t.north)*t.f,d=s-zs(h,t.up);return u+t.cx*d>-c.round*Math.hypot(t.f,t.cx)&&(t.w-t.cx)*d-u>-c.round*Math.hypot(t.f,t.w-t.cx)&&t.cy*d-f>-c.round*Math.hypot(t.f,t.cy)&&f+(t.tall-t.cy)*d>-c.round*Math.hypot(t.f,t.tall-t.cy)},l=(c,h,u)=>{const f=this.piece(c,h,u);if(!o(f))return;const d=[r[0]-f.mid[0],r[1]-f.mid[1],r[2]-f.mid[2]],g=Math.hypot(...d),v=c<3?1:Math.max(.3,Math.min(1,zs(f.mid,d)/g+f.round)),m=2*Math.PI*Math.sqrt(1-Math.min(.999,f.mid[1]**2))/2**c/256,p=t.f*e*m*v/Math.max(s,g-f.round);if(c<2||c<T3&&p>1.9*this.slack)for(let w=0;w<4;w++)l(c+1,h*2+(w&1),u*2+(w>>1));else i.push(f)};return l(0,0,0),i}ask(t){t.asked=!0,this.asking++,this.images.get(t.z,t.x,t.y).then(e=>{if(this.asking--,this.busy=!0,this.gone){this.images.release(e);return}const i=2**t.z,s=Math.max(8,64>>t.z),a=t.y/i,r=t.mat=this.material(Kd,e,t.z,t.x,t.y);t.image=e,t.mesh=new Jt(Zd(_i(t.x/i),_i((t.x+1)/i),o=>bn(a+(1-o)/i),s,s,t.mid),r),t.mesh.renderOrder=t.z,t.mesh.frustumCulled=!1,t.mesh.visible=!1,this.scene.add(t.mesh)})}drop(t){t.mesh&&(this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mat.dispose(),this.images.release(t.image)),this.pieces.delete(t.key)}update(t,e,i){const s=++this.tick,a=this.wanted(t,e);this.slack=Math.max(1,Math.min(4,this.slack*(a.length>90?1.1:a.length<60?.97:1)));const r=new Set(a),o=new Set,l=(m,p)=>{for(let w=m.z-1,x=m.x>>1,y=m.y>>1;w>=0;w--,x>>=1,y>>=1){const _=this.pieces.get(`${w}/${x}/${y}`);if(_&&p(_))return}};this.busy=!1;const c=a.filter(m=>!m.asked).sort((m,p)=>m.z-p.z||dn(m.mid,t.up)-dn(p.mid,t.up));for(const m of c){if(this.asking>=E3)break;this.ask(m)}this.asking&&(this.busy=!0);for(const m of a)m.seen=s,(!m.mesh||m.a<1)&&l(m,p=>p.mesh?(o.add(p),p.seen=s,p.a>=1):!1);for(const m of this.pieces.values()){if(!m.mesh){!m.asked&&s-m.seen>2&&this.pieces.delete(m.key);continue}let p=r.has(m)||o.has(m)?1:0,w=p===1;if(!w){let x=null;l(m,_=>r.has(_)?(x=_,!0):!1);const y=x;y&&(p=y.mesh&&y.a>=1?0:1,w=m.a>0)}w&&m.a!==p&&(m.a=p>m.a?Math.min(1,m.a+i*4):Math.max(0,m.a-i*4),this.busy=!0),m.mesh.visible!==w&&(m.mesh.visible=w),w&&(m.seen=s,m.mat.uniforms.uA.value=m.a,this.put(m.mesh,m.mid,t))}const h=[...this.pieces.values()].filter(m=>m.mesh);if(h.length>jd){h.sort((m,p)=>m.seen-p.seen);for(const m of h.slice(0,h.length-jd))m.seen<s&&this.drop(m)}for(const m of this.under)this.put(m,[0,0,0],t);const u=this.sky.uniforms;u.uUp.value.set(...t.up),u.uEast.value.set(...t.east),u.uNorth.value.set(...t.north),u.uHigh.value=t.h/pe,u.uLens.value.set(t.cx*e,(t.tall-t.cy)*e,t.f*e,0);const f=this.camera,d=Math.max(50,t.h*.05),g=t.h+2.2*pe,v=d/t.f;return f.projectionMatrix.makePerspective(-t.cx*v,(t.w-t.cx)*v,t.cy*v,-(t.tall-t.cy)*v,d,g),f.projectionMatrixInverse.copy(f.projectionMatrix).invert(),f.matrix.makeBasis(Eh(t.east),Eh(t.north),Eh(t.up)),f.matrixWorld.copy(f.matrix),f.matrixWorldInverse.copy(f.matrix).invert(),this.busy}put(t,e,i){const s=i.h/pe;t.position.set((e[0]-i.up[0]-i.up[0]*s)*pe,(e[1]-i.up[1]-i.up[1]*s)*pe,(e[2]-i.up[2]-i.up[2]*s)*pe);const a=t.material.uniforms;a.uUp.value.set(...i.up),a.uHigh.value=s}get count(){let t=0;for(const e of this.pieces.values())e.mesh&&t++;return t}dispose(){this.gone=!0;for(const t of[...this.pieces.values()])this.drop(t);for(const t of this.under)t.geometry.dispose(),t.material.dispose();this.sky.dispose()}}const Eh=n=>new z(...n);function Zd(n,t,e,i,s,a){const r=(i+1)*(s+1),o=new Float32Array(r*3),l=new Float32Array(r*3),c=new Float32Array(r*2),h=[];for(let f=0,d=0;f<=s;f++)for(let g=0;g<=i;g++,d++){const v=ma(Gi(n+(t-n)*g/i,e(f/s)));for(let m=0;m<3;m++)o[d*3+m]=(v[m]-a[m])*pe,l[d*3+m]=v[m];c[d*2]=g/i,c[d*2+1]=1-f/s,f<s&&g<i&&h.push(d,d+1,d+i+2,d,d+i+2,d+i+1)}const u=new ve;return u.setAttribute("position",new ie(o,3)),u.setAttribute("normal",new ie(l,3)),u.setAttribute("uv",new ie(c,2)),u.setIndex(h),u}const yl={all:{name:"All",keep:()=>!0},new:{name:"Not flown",keep:(n,t)=>n.course?!t:!n.found},mine:{name:"Yours",keep:n=>n.mine},notes:{name:"Notes",keep:n=>!n.course}},Th=n=>n.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Cs="#0d1b33",$r="#fffaf0",Xr="#ffc42e",L3=8,I3=40,D3='600 13px "Avenir Next","Futura","Century Gothic","Trebuchet MS",system-ui,sans-serif',Jd=(n,t,e)=>{const i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},wl=n=>n.post.name||(n.found||n.mine?n.post.message:"")||"A note, not found yet";class U3{constructor(t,e,i,s,a={}){this.root=t,this.renderer=e,this.picture=i,this.do_=s,t.innerHTML=`<canvas id="atlas"></canvas><header><h2>Trails</h2><div id="sift" role="group" aria-label="Show"></div><button id="shut" aria-label="Close the map">✕</button></header>
      <div id="zoom"><button data-z="in" aria-label="Nearer">+</button><button data-z="out" aria-label="Further">−</button><button data-z="all" aria-label="The whole Earth"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg></button>${s.you()?'<button data-z="you" aria-label="Where you are"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l7 19-7-4-7 4z"/></svg></button>':""}</div><aside id="seen"></aside>`,t.hidden=!1,this.sky=t.querySelector("#atlas"),this.ctx=this.sky.getContext("2d"),this.list=t.querySelector("#seen"),this.ball=new k3(e);const r=(h,u,f,d)=>{h.addEventListener(u,f,d),this.off.push(()=>h.removeEventListener(u,f,d))};r(window,"resize",()=>this.size()),r(document,"visibilitychange",()=>this.touch()),r(t.querySelector("#shut"),"click",()=>this.do_.back());for(const h of t.querySelectorAll("[data-z]"))h.onclick=()=>this.press(h.dataset.z);const o=this.sky;r(o,"pointerdown",h=>{try{o.setPointerCapture(h.pointerId)}catch{}this.held.size||(this.went=0),this.held.set(h.pointerId,[h.clientX,h.clientY]),this.trip=null,this.slide=[0,0]}),r(o,"pointermove",h=>this.move(h)),r(o,"pointerup",h=>this.lift(h,!0)),r(o,"pointercancel",h=>this.lift(h,!1)),r(o,"lostpointercapture",h=>this.lift(h,!1)),r(o,"wheel",h=>{h.preventDefault(),this.trip=null,this.orb.zoom(Math.exp(Math.max(-.5,Math.min(.5,h.deltaY*(h.deltaMode?30:1)*(h.ctrlKey?.01:.0016)))),h.clientX,h.clientY),this.touch()},{passive:!1}),this.reload(),this.size();const l=s.you()?.at??null,c=this.marks.find(h=>h.id===a.to);this.orb.set(a.from??{lon:l?.lon??-30,lat:(l?.lat??40)*.75,h:this.orb.whole}),c?(this.chosen=c.id,this.go(this.orb.fit(c.line?ep(c):[c.own],4e3))):a.from&&this.go({lon:a.from.lon,lat:a.from.lat*.75,h:this.orb.whole})}orb=new M3;ball;ctx;sky;list;marks=[];filter="all";chosen=null;pin=null;level=-99;trip=null;slide=[0,0];dirty=!0;still=0;listed="";closed=!1;held=new Map;went=0;tapped=null;off=[];ratio=2;touch(){this.dirty=!0,this.still=0}reload(){const t=new Map(this.marks.map(e=>[e.id,e]));this.marks=[...this.do_.all()].sort((e,i)=>Number(i.mine)-Number(e.mine)||(e.post.id<i.post.id?-1:1)).map((e,i)=>{const s=e.post.id,a=t.get(s);if(a)return a.t=e,a.lead=i,a;const r=Gi(e.post.at.lon,e.post.at.lat),o=e.post.flight;let l=null,c=r,h=0;if(o){const u=Math.min(o.n,700);l=new Float64Array(u*3);for(let d=0;d<u;d++){const g=Math.round(d*(o.n-1)/Math.max(1,u-1));l.set(Gi(o.lon[g],o.lat[g]),d*3)}const f=[0,0,0];for(let d=0;d<l.length;d++)f[d%3]+=l[d];c=ma(f);for(let d=0;d<u;d++)h=Math.max(h,dn(c,[l[d*3],l[d*3+1],l[d*3+2]]))}return{id:s,t:e,own:r,now:r,lead:i,line:l,mid:c,wide:h,long:o?f_(o):0,on:0,dot:0,name:0,n:1,px:l&&new Float64Array(l.length/3*2),at:{x:0,y:0,front:!1}}}),this.chosen&&!this.marks.some(e=>e.id===this.chosen)&&(this.chosen=null),this.level=-99,this.listed="",this.sift(),this.touch()}kept(t){return yl[this.filter].keep(t.t,this.do_.best(t.id))}sift(){const t=this.root.querySelector("#sift");t.innerHTML=Object.keys(yl).map(e=>{const i=this.marks.filter(s=>yl[e].keep(s.t,this.do_.best(s.id))).length;return`<button data-f="${e}" aria-pressed="${e===this.filter}">${yl[e].name} <i>${i}</i></button>`}).join("");for(const e of t.querySelectorAll("button"))e.onclick=()=>{this.filter=e.dataset.f,this.chosen=this.pin=null,this.level=-99,this.listed="",this.sift(),this.touch(),t.querySelector(`[data-f="${this.filter}"]`)?.focus({preventScroll:!0})}}size(){const t=innerWidth,e=innerHeight,i=t>=700,s=this.list.getBoundingClientRect(),a=this.root.querySelector("header").getBoundingClientRect().bottom;this.shut=[...this.root.querySelectorAll("#zoom button, header, #seen")].map(l=>{const c=l.getBoundingClientRect();return[c.left-4,c.top,c.right,c.bottom]}),this.ratio=this.renderer.getPixelRatio();const r=Math.min(devicePixelRatio,3);this.sky.width=Math.round(t*r),this.sky.height=Math.round(e*r);const o=this.orb.h/this.orb.whole;this.orb.size(t,e,i?{x:s.right,y:0,w:t-s.right,h:e}:{x:0,y:a,w:t,h:Math.max(120,s.top-a)}),this.orb.set({...this.orb.spot,h:Number.isFinite(o)&&o>.6?o*this.orb.whole:this.orb.h}),this.touch()}go(t,e=null){this.slide=[0,0],this.trip={v:_3(this.orb.spot,t,this.orb.whole),t:0,then:e},this.touch()}press(t){const e=this.orb,i=this.trip?this.trip.v.at(1):e.spot;if(t==="in"||t==="out")this.go({...i,h:Math.max(1200,Math.min(e.whole,i.h*(t==="in"?.4:2.5)))});else if(t==="all")this.chosen=this.pin=null,this.listed="",this.go({lon:i.lon,lat:i.lat*.6,h:e.whole});else{const s=this.do_.you();s&&this.go({lon:s.at.lon,lat:s.at.lat,h:12e3})}}key(t){const e=this.orb,i=this.trip?this.trip.v.at(1):e.spot,s=Math.min(e.freeW,e.freeH)*.3*i.h/e.f/pe/(Math.PI/180),a=Math.max(.15,Math.cos(i.lat*Math.PI/180));if(t==="Escape"||t==="KeyO")this.do_.back();else if(t==="Equal"||t==="NumpadAdd")this.press("in");else if(t==="Minus"||t==="NumpadSubtract")this.press("out");else if(t==="Digit0"||t==="Home")this.press("all");else if(/^Arrow/.test(t))this.go({lon:i.lon+(t==="ArrowRight"?s:t==="ArrowLeft"?-s:0)/a,lat:Math.max(-85,Math.min(85,i.lat+(t==="ArrowUp"?s:t==="ArrowDown"?-s:0))),h:i.h});else return!1;return!0}move(t){const e=this.held.get(t.pointerId);if(!e)return;const i=[t.clientX,t.clientY],s=[i[0]-e[0],i[1]-e[1]];if(this.held.size===1){if(this.went+=Math.hypot(...s),this.went>6){this.orb.drag(e,i);const a=Math.max(.004,(t.timeStamp-(this.moved_??0))/1e3);this.slide=[this.slide[0]*.5+s[0]/a*.5,this.slide[1]*.5+s[1]/a*.5]}}else{const a=[...this.held].find(([l])=>l!==t.pointerId)[1],r=Math.hypot(e[0]-a[0],e[1]-a[1]),o=Math.hypot(i[0]-a[0],i[1]-a[1]);this.went=99,this.orb.drag([(e[0]+a[0])/2,(e[1]+a[1])/2],[(i[0]+a[0])/2,(i[1]+a[1])/2]),this.orb.zoom(Math.max(20,r)/Math.max(20,o),(i[0]+a[0])/2,(i[1]+a[1])/2),this.slide=[0,0]}this.moved_=t.timeStamp,this.held.set(t.pointerId,i),this.touch()}moved_=null;lift(t,e){if(!this.held.delete(t.pointerId)||((t.timeStamp-(this.moved_??0)>60||this.held.size)&&(this.slide=[0,0]),!e||this.held.size||this.went>6))return;const i=t.clientX,s=t.clientY,a=this.tapped;if(this.tapped={t:t.timeStamp,x:i,y:s},a&&t.timeStamp-a.t<320&&Math.hypot(i-a.x,s-a.y)<30){this.tapped=null,this.pin=null,this.listed="";const r=this.orb.under(i,s);r&&this.go({...go(r),h:Math.max(1200,this.orb.h*.35)});return}this.tap(i,s)}tap(t,e){let i=null,s=26;this.pin=null;for(const a of this.marks)if(a.on>.5&&a.dot>.5&&a.at.front){const r=Math.hypot(a.at.x-t,a.at.y-e);r<s&&(s=r,i=a)}if(!i){s=16;for(const a of this.marks)if(a.px&&a.on>.5&&this.big(a)>.5){const r=S3(t,e,a.px);r<s&&(s=r,i=a)}}if(i){const a=this.marks.filter(r=>this.marks[r.lead]===i&&this.kept(r));a.length>1&&this.apart_(a)?(this.chosen=null,this.listed="",this.go(this.orb.fit(a.map(r=>r.own)))):this.pick(i.id);return}this.chosen=null,this.pin=this.orb.under(t,e),this.level=-99,this.listed="",this.still=9,this.dirty=!0}apart_(t){return Math.max(...t.map(e=>dn(t[0].own,e.own)))*pe>60}pick(t,e=!0){const i=this.marks.find(s=>s.id===t);i&&(this.chosen=t,this.pin=null,this.level=-99,this.listed="",e&&this.go(this.orb.fit(i.line?ep(i):[i.own],4e3)),this.still=9,this.touch(),this.still=9)}write(){const t=this.orb,e=innerWidth>=700,i=this.marks.filter(m=>this.kept(m)),s=this.do_.you(),a=i.filter(m=>{const p=t.see(m.own);return p.front&&Math.abs(p.x-t.cx)<t.freeW/2&&Math.abs(p.y-t.cy)<t.freeH/2}),r=m=>m.id===this.chosen?-1:dn(m.own,t.up);a.sort((m,p)=>r(m)-r(p));const o=this.marks.find(m=>m.id===this.chosen);o&&!a.includes(o)&&a.unshift(o);const l=a.slice(0,40),c=`${this.filter}|${this.chosen}|${this.pin?this.pin.join():""}|${l.map(m=>m.id).join()}|${a.length}|${e}|${a.length?"":i.length}`;if(c===this.listed)return;this.listed=c;const h=m=>{const{post:p,course:w}=m.t,x=this.do_.best(m.id),y=m.id===this.chosen,_=Ms(p.plane).name,S=w&&x?w.medal(x):null,E=w?`${Fl(m.long)} · ${this.do_.clock(w.par)} · ${p.kind}`:`A note, ${nn(p.at.alt,10)} up`,A=p.limits?[p.limits.rings.length?`${p.limits.rings.length} rings`:"",p.limits.ceiling!==null?"a ceiling":"",p.limits.deck!==null?"a hard deck":""].filter(Boolean).join(", "):"";return`<li${y?' class="open"':""}><button class="row_" data-pick="${m.id}" aria-expanded="${y}"><i style="background:${w?Ec(Sn[p.dye]?p.dye:0):`radial-gradient(circle at 50%,${Cs} 1.7px,#0000 2.2px) 0 0/7px 26px repeat-x,${Xr}`}"></i><span><b>${Th(wl(m.t))}</b><small>${Th(p.by||"someone")} · ${E}${x?` · <em class="${S}">your best ${this.do_.clock(x.seconds)}${S&&S!=="done"?`, ${S}`:""}</em>`:""}</small></span></button>${y?`<p>${[w?`Flown in the ${_}${p.real?", for real":""}`:"",A,s?`${Fl(dn(m.own,Gi(s.at.lon,s.at.lat))*pe)} from you`:""].filter(Boolean).join(" · ")}</p><div class="acts"><button class="main" data-fly="${m.id}">${w?"Fly it":"Go there"}</button>${w?`<button data-watch="${m.id}">Watch</button>`:""}<button data-share="${m.id}">Share</button>${m.t.mine?`<button data-drop="${m.id}">Delete</button>`:""}</div>`:""}</li>`},u=m=>{const p=m.filter(x=>!x.t.course).length,w=m.length-p;return[w?`${w} ribbon${w===1?"":"s"}`:"",p?`${p} note${p===1?"":"s"}`:""].filter(Boolean).join(" and ")},f=a.length?null:i.reduce((m,p)=>!m||dn(p.own,t.up)<dn(m.own,t.up)?p:m,null),d=this.pin?go(this.pin):null;this.list.innerHTML=`${d?`<div class="spot"><p><b>${Math.abs(d.lat).toFixed(2)}° ${d.lat<0?"S":"N"}, ${Math.abs(d.lon).toFixed(2)}° ${d.lon<0?"W":"E"}</b></p><button class="main" id="there">Fly from here</button></div>`:""}<h3>${a.length?`${u(a)} in view`:i.length?"Nothing in view":"Nothing to show"}</h3>${f?`<p>The nearest is <button class="to" data-pick="${f.id}">${Th(wl(f.t))}</button>, ${Fl(dn(f.own,t.up)*pe)} away.</p>`:""}${i.length?"":`<p>${this.filter==="mine"?"You have kept none yet. Fly something, then press CON.":this.filter==="notes"?"No notes yet. Press YELL in the air to leave one.":"You have flown everything there is."}</p>`}<ul>${l.map(h).join("")}</ul>${a.length>40?`<p>And ${a.length-40} more. Go nearer to see them.</p>`:""}<p class="fine">The game’s own, yours, and those sent to you by link. Nobody else’s show up here yet.</p>`,(this.chosen||d)&&(this.list.scrollTop=0);const g=(m,p)=>this.list.querySelectorAll(`[data-${m}]`).forEach(w=>{w.onclick=()=>p(w.dataset[m],w)});g("pick",m=>{m===this.chosen?(this.chosen=null,this.level=-99,this.listed="",this.write(),this.touch()):this.pick(m),this.write(),this.list.querySelector(`[data-pick="${m}"]`)?.focus({preventScroll:!0})}),g("fly",m=>this.dive(m,()=>this.do_.fly(m))),g("watch",m=>this.dive(m,()=>this.do_.watch(m))),g("share",m=>this.do_.share(m)),g("drop",(m,p)=>{p.dataset.sure?(this.do_.drop(m),this.reload(),this.write()):(p.dataset.sure="1",p.textContent="Delete for good")});const v=this.list.querySelector("#there");v&&d&&(v.onclick=()=>this.go({...d,h:Math.min(this.orb.h,9e3)},()=>this.do_.from(d)))}dive(t,e){const i=this.marks.find(a=>a.id===t);if(!i)return;const s=go(i.own);this.go({...s,h:Math.min(this.orb.h,5e3)},e)}big(t){return t.line?Jd(12,40,t.wide*pe*2/this.orb.scale):0}frame(t,e=!1){if(this.closed)return;const i=this.orb;if(this.trip){const o=this.trip;if(o.t+=t/o.v.secs,i.set(o.v.at(Math.min(1,o.t))),this.dirty=!0,this.still=0,o.t>=1&&(this.trip=null,this.still=9,o.then?.(),this.closed))return}else if(!this.held.size&&Math.hypot(...this.slide)>6){i.drag([0,0],[this.slide[0]*t,this.slide[1]*t]);const o=Math.exp(-t*4.5);this.slide=[this.slide[0]*o,this.slide[1]*o],this.touch()}if(this.still+=t,this.still>.18&&!this.held.size&&this.write(),!this.dirty&&!this.ball.busy)return;this.dirty=!1;const s=Math.round(Math.log2(i.h)*2);if(s!==this.level){this.level=s;const o=this.marks.map((c,h)=>h).filter(c=>this.kept(this.marks[c])&&this.marks[c].id!==this.chosen),l=b3(o.map(c=>this.marks[c].own),Math.min(.5,I3*2**(s/2)/i.f/pe));this.marks.forEach((c,h)=>{c.lead=h,c.n=1}),l.forEach((c,h)=>{this.marks[o[h]].lead=o[c],h!==c&&this.marks[o[c]].n++})}const a=1-Math.exp(-t*9),r=(o,l)=>{const c=o+(l-o)*a;return Math.abs(l-c)<.004?l:(this.dirty=!0,c)};this.marks.forEach((o,l)=>{const c=this.marks[o.lead],h=dn(o.now,c.own)*pe/i.scale;o.on=r(o.on,this.kept(o)?1:0),h>.3?(o.now=ma([o.now[0]+(c.own[0]-o.now[0])*a,o.now[1]+(c.own[1]-o.now[1])*a,o.now[2]+(c.own[2]-o.now[2])*a]),this.dirty=!0):o.now=c.own,o.dot=r(o.dot,o.lead===l||h>3?1:0),o.at=i.see(o.now)}),this.ball.update(i,this.ratio,t),!e&&(this.picture.plain(this.ball.scene,this.ball.camera),this.draw(r))}draw(t){const e=this.ctx,i=this.orb,s=this.sky.width/i.w;e.setTransform(s,0,0,s,0,0),e.clearRect(0,0,i.w,i.tall),e.lineJoin=e.lineCap="round";for(const c of[...this.marks].sort((h,u)=>+(h.id===this.chosen)-+(u.id===this.chosen)))this.line(e,c);const a=this.do_.you();if(a){const c=i.see(Gi(a.at.lon,a.at.lat));c.front&&(e.save(),e.translate(c.x,c.y),e.rotate(a.deg*Math.PI/180),e.beginPath(),e.moveTo(0,-11),e.lineTo(7,8),e.lineTo(0,4),e.lineTo(-7,8),e.closePath(),e.fillStyle=Xr,e.strokeStyle=Cs,e.lineWidth=2,e.stroke(),e.fill(),e.restore())}if(this.pin){const c=i.see(this.pin);e.strokeStyle=Cs,e.lineWidth=6,e.beginPath(),e.arc(c.x,c.y,9,0,7),e.stroke(),e.strokeStyle=Xr,e.lineWidth=3,e.stroke()}const r=this.marks.filter((c,h)=>c.at.front&&c.lead===h&&c.on>.5).map(c=>[c.at.x-11,c.at.y-9,c.at.x+11,c.at.y+9]).concat(this.shut),o=c=>!r.some(h=>h[0]<c[2]&&c[0]<h[2]&&h[1]<c[3]&&c[1]<h[3]);e.font=D3,e.textBaseline="middle";const l=this.marks.map((c,h)=>({m:c,i:h})).sort((c,h)=>+(h.m.id===this.chosen)-+(c.m.id===this.chosen)||h.m.n-c.m.n);for(const{m:c,i:h}of l){if(c.on<.01||!c.at.front){c.name&&(c.name=0);continue}const{x:u,y:f}=c.at,d=c.n>1?14:L3,g=wl(c.t),v=c.n>1?`${Qd(g)} and ${c.n-1} more`:Qd(g);let m=null;if(c.lead===h&&this.kept(c)){const w=e.measureText(v).width,x=[d+6,0],y=[-d-6-w,0],_=[-w/2,-d-13],S=[-w/2,d+13];let E=[x,y,S,_];if(this.big(c)>.3){const A=i.see(c.mid);E=A.x>u?[y,A.y>f?_:S]:[x,A.y>f?_:S]}for(const[A,b]of E){const M=u+A,T=f+b,C=[M-3,T-9,M+w+3,T+9];if(M>6&&M+w<i.w-6&&o(C)){m=[A,b],r.push(C);break}}}c.name=t(c.name,m===null?0:1),m!==null&&this.sat.set(c.id,[...m,v]);const p=this.sat.get(c.id);c.name>.01&&p&&(e.globalAlpha=c.name*c.on,e.lineWidth=4,e.strokeStyle="rgba(13,27,51,.85)",e.strokeText(p[2],u+p[0],f+p[1]),e.fillStyle=$r,e.fillText(p[2],u+p[0],f+p[1])),e.globalAlpha=c.on*c.dot,this.spot(e,c,u,f,d),e.globalAlpha=1}}shut=[];sat=new Map;spot(t,e,i,s,a){const r=e.id===this.chosen;if(t.beginPath(),t.arc(i,s,a+2,0,7),t.fillStyle=Cs,t.fill(),e.n>1){t.beginPath(),t.arc(i,s,a,0,7),t.fillStyle=$r,t.fill(),t.fillStyle=Cs,t.textAlign="center",t.fillText(String(e.n),i,s+.5),t.textAlign="left";return}if(e.t.course){const o=Sn[e.t.post.dye]??Sn[0];t.save(),t.beginPath(),t.arc(i,s,a,0,7),t.clip(),o.bands.forEach((l,c)=>{t.fillStyle=tp(o.does===4?c%2?1118481:16777215:l),t.fillRect(i-a+c*2*a/7,s-a,2*a/7+.5,2*a)}),t.restore()}else{t.beginPath(),t.arc(i,s,a,0,7),t.fillStyle=Xr,t.fill(),t.fillStyle=Cs;for(const o of[-3.5,0,3.5])t.beginPath(),t.arc(i+o,s,1.2,0,7),t.fill()}t.beginPath(),t.arc(i,s,a,0,7),t.lineWidth=r?3:1.6,t.strokeStyle=r?Xr:$r,t.stroke()}line(t,e){const i=this.orb,s=this.big(e)*e.on,a=e.line,r=e.px;if(!a||!r||s<.01)return;const o=i.see(e.mid),l=e.wide*pe/i.scale+30;if(!o.front||o.x+l<0||o.x-l>i.w||o.y+l<0||o.y-l>i.tall){r.fill(1e6);return}const c=e.t.post.flight,h=[],u=a.length/3,f=[];for(let A=0;A<a.length;A+=3){const b=i.see([a[A],a[A+1],a[A+2]]);r[A/3*2]=b.x,r[A/3*2+1]=b.y;const M=f.length;(!M||A===a.length-3||Math.hypot(b.x-f[M-2],b.y-f[M-1])>2.5)&&(f.push(b.x,b.y),h.push(c.ink?o_(c,Math.round(A/3*(c.n-1)/Math.max(1,u-1)),e.t.post.dye):e.t.post.dye))}if(f.length<4)return;const d=f.length/2,g=e.id===this.chosen,v=3+4*Jd(40,260,l*2)+(g?1.5:0),m=[];for(let A=0;A<d;A++){const b=Math.max(0,A-1),M=Math.min(d-1,A+1),T=f[M*2]-f[b*2],C=f[M*2+1]-f[b*2+1],I=Math.hypot(T,C)||1;m.push(-C/I,T/I)}const p=[];for(let A=0;A+1<d;A++){const b=h[A],M=p.at(-1);M&&M[2]===b?M[1]=A+1:p.push([A,A+1,b])}const w=(A,[b,M])=>{t.beginPath();for(let T=b;T<=M;T++){const C=f[T*2]+m[T*2]*A,I=f[T*2+1]+m[T*2+1]*A;T>b?t.lineTo(C,I):t.moveTo(C,I)}t.stroke()};t.globalAlpha=s,t.lineCap="butt";for(const A of p)if(A[2]!==Fs){t.strokeStyle=g?$r:Cs,t.lineWidth=v+(g?4:3),w(0,A);const b=Sn[A[2]]??Sn[0];b.does===4?(t.strokeStyle="#fff",t.lineWidth=v,w(0,A),t.strokeStyle="#111",t.setLineDash([v,v]),w(0,A),t.setLineDash([])):b.bands.forEach((M,T)=>{t.strokeStyle=tp(M),t.lineWidth=v/7+.5,w((T-3)*v/7,A)})}const x=f[d*2-2],y=f[d*2-1],_=m[d*2-1],S=-m[d*2-2],E=v+3;t.beginPath(),t.moveTo(x+_*E*1.5,y+S*E*1.5),t.lineTo(x-S*E,y+_*E),t.lineTo(x+S*E,y-_*E),t.closePath(),t.lineWidth=2,t.strokeStyle=Cs,t.stroke(),t.fillStyle=$r,t.fill(),t.globalAlpha=1,t.lineCap="round"}get state(){return{...this.orb.spot,whole:this.orb.whole,pieces:this.ball.count,busy:this.ball.busy||this.dirty||!!this.trip,chosen:this.chosen,dots:this.marks.filter((t,e)=>t.lead===e&&t.on>.5).map(t=>({id:t.id,name:wl(t.t),n:t.n,...t.at,named:t.name,big:this.big(t)}))}}dispose(){this.closed=!0;for(const t of this.off)t();this.ball.dispose(),this.sky.width=this.sky.height=0,this.root.innerHTML="",this.root.hidden=!0}}const Qd=n=>{const t=[...n];return t.length>26?`${t.slice(0,25).join("")}…`:n},tp=n=>`#${n.toString(16).padStart(6,"0")}`,ep=n=>{const t=[];for(let e=0;e<n.line.length;e+=15)t.push([n.line[e],n.line[e+1],n.line[e+2]]);return t},Pi=Math.PI/180,yn="#fffaf0",ci="#ffc42e",np="#fffaf08c";function N3(n,t){const e=n.aero,i=Math.sqrt(2*e.mass*9.81/(1.225*e.area*(e.cl0+e.cla*e.stall*.93))),s=Math.max(tc(n,300),tc(n,n.high),e.rocket?n.arcade.boost:0)*1.08;return t?{stall:i,normal:Math.min(n.start*1.25,s*.86),end:s}:{stall:n.arcade.stall,normal:n.arcade.full,end:n.arcade.boost*1.08}}const F3=n=>{const t=10**Math.floor(Math.log10(n/5)),e=n/5/t;return(e>5?10:e>2?5:e>1?2:1)*t},ip=n=>Math.atan(n/12)*2/Math.PI;class O3{constructor(t){this.canvas=t,this.g=t.getContext("2d")}now={speed:0,bank:0,pitch:0,alt:0,turn:0,ball:0,course:0,climb:0,mach:0};g;was=null;r=0;px=0;speeds={stall:0,normal:1,end:1};suit(t,e){this.speeds=N3(t,e),this.was=null}read(t,e){const i=this.now,s=Ge(t.q),a=Un(t.q),r=ws(t.q),o=$s(t.q);i.speed=ba(t),i.alt=t.at.alt,i.course=o,i.climb=t.v[1],i.mach=t.real?.mach??i.speed/tn(t.at.alt).sound,i.pitch=Math.asin(Math.max(-1,Math.min(1,s[1])))/Pi,i.bank=Math.atan2(-a[1],r[1])/Pi;const l=this.was===null||e<=0?i.turn:Math.max(-60,Math.min(60,((o-this.was+540)%360-180)/e)),c=1-Math.exp(-e*6);return this.was=o,i.turn+=(l-i.turn)*c,i.ball+=(Math.max(-1,Math.min(1,(t.real?.slip??0)/.2))-i.ball)*c,i}draw(){const t=this.now,e=this.canvas,i=e.clientWidth,s=Math.min(3,devicePixelRatio||1);if(!i)return;this.px!==i*s&&(this.px=i*s,e.width=Math.round(i*s),e.height=Math.round(e.clientHeight*s));const a=this.g,r=i/3,o=this.r=r/2-2;a.setTransform(s,0,0,s,0,0),a.clearRect(0,0,i,e.clientHeight),a.textAlign="center",a.textBaseline="middle";const l=(c,h)=>{a.save(),a.translate(r*(c%3+.5),r*(Math.floor(c/3)+.5)),a.beginPath(),a.arc(0,0,o,0,7),a.fillStyle="#0d1b33cc",a.fill(),h(),a.beginPath(),a.arc(0,0,o,0,7),a.lineWidth=1.4,a.strokeStyle="#fffaf07a",a.stroke(),a.restore()};l(0,()=>this.speed(t)),l(1,()=>this.horizon(t)),l(2,()=>this.height(t)),l(3,()=>this.turning(t)),l(4,()=>this.heading(t)),l(5,()=>this.climb(t))}line(t,e,i,s,a,r){const o=this.g;o.beginPath(),o.moveTo(t,e),o.lineTo(i,s),o.lineWidth=a,o.lineCap="round",o.strokeStyle=r,o.stroke()}ray(t,e,i,s,a){const r=Math.sin(t*Pi)*this.r,o=-Math.cos(t*Pi)*this.r;this.line(r*e,o*e,r*i,o*i,s,a)}figure(t,e,i,s=""){const a=this.g,r=Math.max(8,Math.max(9.5,this.r*.4)*Math.min(1,5.1/Math.max(1,t.length-(t.includes(",")?.5:0))));a.font=`700 ${r}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`;const o=a.measureText(t).width+3;a.fillStyle="#0d1b33d9",a.fillRect(e-o/2,i-r*.52,o,r),a.fillStyle=yn,a.fillText(t,e,i),s&&(a.fillStyle=np,a.font=`600 ${Math.max(6.5,r*.62)}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`,a.fillText(s,e,i+r*.86))}hub(){const t=this.g;t.beginPath(),t.arc(0,0,2,0,7),t.fillStyle=yn,t.fill()}speed(t){const{stall:e,normal:i,end:s}=this.speeds,a=this.g,r=c=>-140+280*Math.min(1,c/s),o=(c,h,u)=>{a.beginPath(),a.arc(0,0,this.r*.9,(r(c)-90)*Pi,(r(h)-90)*Pi),a.lineWidth=this.r*.11,a.lineCap="butt",a.strokeStyle=u,a.stroke()};o(0,e,"#e5352b"),o(e,i,"#34c759"),o(i,s,ci);const l=F3(s*ro);for(let c=0;c<=s*ro;c+=l)this.ray(r(c/ro),.68,.82,1.2,yn);this.ray(r(t.speed),-.12,.76,1.8,yn),this.hub(),this.figure(String(Math.round(t.speed*ro)),0,this.r*.42,t.mach<.75?"kt":`M ${t.mach.toFixed(2)}`)}horizon(t){const e=this.g,i=this.r,s=i/26;e.save(),e.beginPath(),e.arc(0,0,i,0,7),e.clip(),e.rotate(-t.bank*Pi);const a=Math.max(-i*.86,Math.min(i*.86,t.pitch*s));e.fillStyle="#3f8fdc",e.fillRect(-i*2,-i*3,i*4,i*3+a),e.fillStyle="#8a5a34",e.fillRect(-i*2,a,i*4,i*3),this.line(-i*2,a,i*2,a,1.4,yn);for(let r=Math.round(t.pitch/10)-2,o=0;o<5;o++,r++)if(r){const l=r%2?.18:.34,c=(t.pitch-r*10)*s;Math.abs(c)<i*.75&&Math.abs(r)<10&&this.line(-i*l,c,i*l,c,1,"#fffaf0c0")}this.ray(0,.8,1,1.8,yn),e.restore();for(const r of[-60,-30,0,30,60])this.ray(r,.9,1,1.2,r?yn:ci);this.line(-i*.62,0,-i*.24,0,2.4,ci),this.line(i*.24,0,i*.62,0,2.4,ci),e.beginPath(),e.arc(0,0,1.8,0,7),e.fillStyle=ci,e.fill()}height(t){for(let e=0;e<10;e++)e!==5&&this.ray(e*36,.8,.95,e?1:1.8,yn);this.ray(t.alt*Ja/1e4*360,-.1,.46,3,ci),this.ray(t.alt*Ja/1e3*360,-.14,.78,1.7,yn),this.hub(),this.figure((Math.round(t.alt*Ja/10)*10).toLocaleString("en"),0,this.r*.44,"ft")}turning(t){const e=this.g,i=this.r,s=Math.max(-50,Math.min(50,t.turn/3*20));for(const o of[-1,1])this.ray(90*o,.82,.97,1.4,np),this.ray(90*o+20*o,.82,.97,1.8,yn);e.save(),e.translate(0,-i*.1),e.rotate(s*Pi),this.line(-i*.66,0,i*.66,0,2.2,ci),this.line(0,0,0,-i*.24,2,ci),e.beginPath(),e.arc(0,0,i*.12,0,7),e.fillStyle=ci,e.fill(),e.restore();const a=i*.52;e.beginPath(),e.lineCap="round",e.moveTo(-i*.42,a-i*.05),e.quadraticCurveTo(0,a+i*.1,i*.42,a-i*.05),e.lineWidth=i*.27,e.strokeStyle="#fffaf045",e.stroke();for(const o of[-1,1])this.line(o*i*.14,a-i*.12,o*i*.14,a+i*.16,1,yn);const r=t.ball*.42;e.beginPath(),e.arc(r*i,a+i*(.03-.4*r*r),i*.105,0,7),e.fillStyle=yn,e.fill()}heading(t){const e=this.g,i=this.r;e.save(),e.rotate(-t.course*Pi),e.font=`700 ${Math.max(8,i*.32)}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`;for(let s=0;s<360;s+=30)s%90?this.ray(s,.78,.94,1,yn):(e.save(),e.rotate(s*Pi),e.fillStyle=s?yn:ci,e.fillText("NESW"[s/90],0,-i*.72),e.restore());e.restore(),e.beginPath(),e.moveTo(0,-i*.5),e.lineTo(-i*.12,-i*.3),e.lineTo(i*.12,-i*.3),e.closePath(),e.fillStyle=ci,e.fill(),this.figure(String(Math.round(t.course)%360).padStart(3,"0"),0,i*.06)}climb(t){for(const i of[-100,-30,-10,0,10,30,100])this.ray(-90+ip(i)*165,.78,.95,i?1.1:2,i?yn:ci);this.ray(-90+ip(t.climb)*165,-.12,.74,1.8,yn),this.hub();const e=Math.round(t.climb*Ja*60/100)/10;this.figure(`${e>0?"+":e<0?"−":""}${Math.abs(e)<10?Math.abs(e).toFixed(1):Math.round(Math.abs(e))}`,this.r*.4,-this.r*.08,"×1000")}}class z3{constructor(t,e,i,s,a={win:window,doc:document}){this.pad=t,this.knob=e,this.button=i,this.onOdd=s,this.win=a.win,this.doc=a.doc,this.radius=t.clientWidth/2||60,t.addEventListener("pointerdown",this.onDown),t.addEventListener("pointermove",this.onMove),t.addEventListener("pointerup",this.onUp),t.addEventListener("pointercancel",this.onUp),t.addEventListener("lostpointercapture",this.onLost),this.win.addEventListener("pointerup",this.onUpAnywhere,!0),this.win.addEventListener("pointercancel",this.onUpAnywhere,!0);for(const r of["touchstart","touchend","touchcancel"])this.doc.addEventListener(r,this.onTouches,{capture:!0,passive:!0});this.doc.addEventListener("visibilitychange",this.onHidden),this.win.addEventListener("blur",this.onBlur),this.win.addEventListener("pagehide",this.onBlur),i.addEventListener("pointerdown",this.onStompDown),i.addEventListener("pointerup",this.onStompUp),i.addEventListener("pointercancel",this.onStompUp)}x=0;y=0;stomp=!1;pointer=null;finger=!1;radius;onDown=t=>{this.pointer!==null&&this.pointer!==t.pointerId&&this.release("a new touch took the stick"),this.pointer=t.pointerId,this.finger=t.pointerType==="touch";try{this.pad.setPointerCapture(t.pointerId)}catch{}this.move(t)};onMove=t=>{t.pointerId===this.pointer&&this.move(t)};onUp=t=>{t.pointerId===this.pointer&&this.release(t.type==="pointerup"?null:t.type)};onUpAnywhere=t=>{t.pointerId===this.pointer&&t.target!==this.pad&&this.release(`${t.type} off the pad`)};onLost=t=>{t.pointerId===this.pointer&&this.release("lostpointercapture")};onTouches=t=>{if(!(this.pointer===null||!this.finger)){for(let e=0;e<t.touches.length;e++){const i=t.touches[e].target;if(i===this.pad||this.pad.contains(i))return}this.release(`no touch on the pad at ${t.type}`)}};onHidden=()=>{this.doc.visibilityState==="hidden"&&this.letGo("page hidden")};onBlur=()=>this.letGo("window blurred");onStompDown=t=>{t.preventDefault(),this.stomp=!0};onStompUp=()=>{this.stomp=!1};win;doc;release(t){if(this.pointer===null)return;const e=this.pointer;this.pointer=null,this.x=this.y=0,this.knob.style.transform="";try{this.pad.hasPointerCapture(e)&&this.pad.releasePointerCapture(e)}catch{}t&&this.onOdd?.(t)}letGo(t){this.stomp=!1,this.release(t)}move(t){const e=this.pad.getBoundingClientRect();let i=(t.clientX-(e.left+e.width/2))/this.radius,s=(t.clientY-(e.top+e.height/2))/this.radius;const a=Math.hypot(i,s);a>1&&(i/=a,s/=a),this.x=i,this.y=-s,this.knob.style.transform=`translate(${i*this.radius*.6}px, ${s*this.radius*.6}px)`}sample(){return{x:this.x,y:this.y,target:null,confidence:this.pointer===null?0:1,stomp:this.stomp}}dispose(){this.pad.removeEventListener("pointerdown",this.onDown),this.pad.removeEventListener("pointermove",this.onMove),this.pad.removeEventListener("pointerup",this.onUp),this.pad.removeEventListener("pointercancel",this.onUp),this.pad.removeEventListener("lostpointercapture",this.onLost),this.win.removeEventListener("pointerup",this.onUpAnywhere,!0),this.win.removeEventListener("pointercancel",this.onUpAnywhere,!0);for(const t of["touchstart","touchend","touchcancel"])this.doc.removeEventListener(t,this.onTouches,{capture:!0});this.doc.removeEventListener("visibilitychange",this.onHidden),this.win.removeEventListener("blur",this.onBlur),this.win.removeEventListener("pagehide",this.onBlur),this.button.removeEventListener("pointerdown",this.onStompDown),this.button.removeEventListener("pointerup",this.onStompUp),this.button.removeEventListener("pointercancel",this.onStompUp)}}function B3(n,t,e){const i=(l,c)=>Math.sign(l)*Math.min(1,Math.abs(l))**c,s=Math.max(Math.abs(n),Math.abs(t)),a=Math.abs(n)>.5?Math.max(0,Math.min(1,(Math.abs(t/n)-.3)/.35)):1,r=Math.min(1,(Math.abs(n)-.5)/.3),o=1-Math.max(0,r)*(1-a);return[i(n*1.12,1.5),i(s?t*Math.hypot(n,t)/s:0,e?1.2:1.5)*o]}class Ml{x=0;v=0;hold(t){return this.v=0,this.x=t}free(t,e=0){const i=this.x-e,s=this.v+Ah*i,a=Math.exp(-Ah*t);return this.v=(this.v-Ah*t*s)*a,this.x=e+(i+s*t)*a,Math.abs(this.x-e)<.003&&Math.abs(this.v)<.1&&(this.x=e,this.v=0),this.x}pad(t,e){return t*this.x<0||Math.abs(t)>=Math.abs(this.x)?this.hold(t):this.free(e,t)}}const Ah=16;class H3{keys=new Set;held=new Set;stick;throttle=.6;real=!1;lever=.5;feet=0;foot=0;pull=!0;fire=!1;onKey=()=>{};onPad=()=>{};head=[0,0];pressed=[!1,!1];rolls=new Ml;pulls=new Ml;knob=[new Ml,new Ml];drawn="";constructor(t){const e=l=>t.querySelector(l);this.stick=new z3(e("#stick"),document.createElement("i"),document.createElement("button"));const i=e("#stick"),s=e("#knob"),a=(i.clientWidth/2||60)*.6;this.draw=()=>{const l=this.stick.sample(),[c,h]=l.confidence?[l.x,l.y]:[this.knob[0].x,this.knob[1].x],u=c||h?`translate(${(c*a).toFixed(1)}px, ${(-h*a).toFixed(1)}px)`:"";u!==this.drawn&&(s.style.transform=this.drawn=u)},this.slides(e("#rudder"),e("#lever"));const r=l=>/^(INPUT|TEXTAREA|SELECT)$/.test(l.target?.tagName??"");window.addEventListener("keydown",l=>{r(l)||l.metaKey||l.ctrlKey||l.altKey||(/^(Arrow|Space)/.test(l.code)&&l.preventDefault(),l.repeat||this.onKey(l.code),this.keys.add(l.code))}),window.addEventListener("keyup",l=>this.keys.delete(l.code));const o=()=>{this.keys.clear(),this.held.clear(),this.foot=0};window.addEventListener("blur",o),document.addEventListener("visibilitychange",()=>{document.hidden&&o()});for(const l of t.querySelectorAll("[data-hold]")){const c=l.dataset.hold;l.addEventListener("pointerdown",h=>{h.preventDefault(),this.held.add(c),l.classList.add("on");try{l.setPointerCapture(h.pointerId)}catch{}});for(const h of["pointerup","pointercancel","lostpointercapture"])l.addEventListener(h,()=>{this.held.delete(c),l.classList.remove("on")});l.addEventListener("contextmenu",h=>h.preventDefault())}}slides(t,e){const i=(s,a,r)=>{let o=null;s.addEventListener("pointerdown",c=>{c.preventDefault(),o=c.pointerId,s.classList.add("on");try{s.setPointerCapture(o)}catch{}a(c,s.getBoundingClientRect())}),s.addEventListener("pointermove",c=>{c.pointerId===o&&a(c,s.getBoundingClientRect())});const l=()=>{o!==null&&(o=null,s.classList.remove("on"),r())};for(const c of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(c,h=>{h.pointerId===o&&l()});for(const c of["touchend","touchcancel"])window.addEventListener(c,h=>{[...h.touches].some(u=>s.contains(u.target))||l()});window.addEventListener("blur",l),s.addEventListener("contextmenu",c=>c.preventDefault())};i(t,(s,a)=>{const r=Math.max(-1,Math.min(1,((s.clientX-a.left)/a.width-.5)*2.5));this.foot=Math.sign(r)*Math.abs(r)**1.3},()=>{this.foot=0}),i(e,(s,a)=>{this.lever=Math.max(0,Math.min(1,1-(s.clientY-a.top-16)/(a.height-32)))},()=>{}),this.show=()=>{t.style.setProperty("--v",this.feet.toFixed(3)),e.style.setProperty("--v",this.lever.toFixed(3))}}show=()=>{};draw=()=>{};read(t){const e=(...p)=>p.some(w=>this.keys.has(w)),i=this.stick.sample(),s={..._M};let a=(e("ArrowRight","KeyD")?1:0)-(e("ArrowLeft","KeyA")?1:0),r=(e("ArrowUp","KeyW")?1:0)-(e("ArrowDown","KeyS")?1:0),o=(e("KeyE")?1:0)-(e("KeyQ")?1:0),l=(e("KeyC","Period")?1:0)-(e("KeyZ","Comma")?1:0),c=e("ShiftLeft","ShiftRight")||this.held.has("boost"),h=e("KeyX")||this.held.has("brake"),u=e("Space","KeyF")||this.held.has("fire");e("Equal","NumpadAdd")&&(this.throttle=Math.min(1,this.throttle+t*.5)),e("Minus","NumpadSubtract")&&(this.throttle=Math.max(0,this.throttle-t*.5));const f=1-Math.exp(-t*7),d=!!i.confidence;let g=d||!!r;if(d){this.knob[0].hold(i.x),this.knob[1].hold(i.y);const[p,w]=B3(i.x,i.y,this.real);this.rolls.hold(p),this.pulls.hold(w)}else this.knob[0].free(t),this.knob[1].free(t);let v=!1;const m=[...navigator.getGamepads?.()??[]].find(p=>p?.connected);if(m){const p=(y=0)=>Math.abs(y)<.12?0:y,w=p(m.axes[0]),x=p(m.axes[1]);(w||x)&&!d&&(this.rolls.pad(w*.92,t),this.pulls.pad(-x,t),g=!!x,v=!0),l||=p(m.axes[2]),this.real&&(this.lever=Math.max(0,Math.min(1,this.lever+((m.buttons[7]?.value??0)-(m.buttons[6]?.value??0))*t*.7))),o||=(m.buttons[5]?.pressed?1:0)-(m.buttons[4]?.pressed?1:0),c||=(m.buttons[7]?.value??0)>.3,h||=(m.buttons[6]?.value??0)>.3,u||=!!m.buttons[0]?.pressed}if(m){const p=w=>!!m.buttons[w]?.pressed;this.head=[(p(15)?1:0)-(p(14)?1:0),(p(12)?1:0)-(p(13)?1:0)],[[10,"cam"],[11,"ahead"]].forEach(([w,x],y)=>{p(w)&&!this.pressed[y]&&this.onPad(x),this.pressed[y]=p(w)})}if(!d&&!v)for(const[p,w]of[[this.rolls,a*.9],[this.pulls,r]])w?p.hold(p.x+(w-p.x)*f):p.free(t);if(a=this.rolls.x,r=g||!this.real?this.pulls.x:0,s.roll=o||Math.max(-1,Math.min(1,a)),s.pitch=this.pull?-r:r,s.yaw=l,s.throttle=this.throttle,s.boost=c,s.brake=h,this.fire=u,this.real){this.lever=Math.max(0,Math.min(1,this.lever+((e("ShiftLeft","ShiftRight","Equal","NumpadAdd")?1:0)-(e("KeyX","Minus","NumpadSubtract")?1:0))*t*.5));const p=this.foot||l;this.feet+=(p-this.feet)*(1-Math.exp(-t*(this.foot?25:6))),s.yaw=this.feet,s.throttle=this.lever,s.boost=!1,s.brake=e("KeyB")||this.held.has("brake")||!!m?.buttons[1]?.pressed}return s}}const u1="Place search: Nominatim, © OpenStreetMap contributors",G3=84.5,V3=/^\s*(-?\d{1,2}(?:\.\d+)?)\s*°?\s*([NS])?\s*[,\s]\s*(-?\d{1,3}(?:\.\d+)?)\s*°?\s*([EW])?\s*$/i;function W3(n){const t=V3.exec(n);if(!t)return null;const e=Number(t[1])*(/s/i.test(t[2]??"")?-1:1),i=Number(t[3])*(/w/i.test(t[4]??"")?-1:1);return Math.abs(e)<=90&&Math.abs(i)<=180?{label:`${e.toFixed(4)}, ${i.toFixed(4)}`,lat:e,lon:i,wide:0}:null}let sp=0;async function q3(n){const t=W3(n);if(t)return[t];const e=Date.now(),i=Math.max(e,sp+1100);sp=i,i>e&&await new Promise(a=>setTimeout(a,i-e));const s=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=${encodeURIComponent(n)}`,{headers:{Accept:"application/json"},signal:AbortSignal.timeout(2e4)});if(!s.ok)throw new Error(`the place search answered ${s.status}`);return(await s.json()).map(a=>{const r=(a.boundingbox??[]).map(Number),o=Number(a.lat),l=r.length===4&&r.every(Number.isFinite)?Math.hypot((r[1]-r[0])*111320,(r[3]-r[2])*111320*Math.cos(o*Math.PI/180)):0;return{label:a.display_name,lat:o,lon:Number(a.lon),wide:l}}).filter(a=>Number.isFinite(a.lat)&&Number.isFinite(a.lon))}function Rc(){try{return JSON.parse($t.get("went","[]")).filter(n=>typeof n.label=="string"&&Number.isFinite(n.lat)&&Number.isFinite(n.lon))}catch{return[]}}function $3(n){$t.set("went",JSON.stringify([n,...Rc().filter(t=>t.label!==n.label)].slice(0,4)))}const ap=[{name:"San Francisco",what:"under the Golden Gate, down Market Street",at:[-122.4935,37.8105,130,62]},{name:"Manhattan",what:"the canyons of Midtown",at:[-73.9995,40.7305,190,29]},{name:"Paris",what:"the Seine and the Tower",at:[2.319,48.8635,120,253]},{name:"London",what:"up the river to the bridge",at:[-.112,51.5075,110,92]},{name:"Tokyo",what:"low over Minato",at:[139.7565,35.6445,170,330]},{name:"Grand Canyon",what:"below the rim",at:[-112.118,36.078,1750,290]},{name:"Matterhorn",what:"round the horn",at:[7.7105,46.0008,3700,243]},{name:"Rio",what:"past the Sugarloaf",at:[-43.135,-22.9445,260,290]}],bi=Math.PI/180,hr=Math.PI*2,nu=n=>(n%hr+hr)%hr;function f1(n,t,e){const i=Math.sin(e)*Math.sin(t)+Math.cos(e)*Math.cos(t)*Math.cos(n),s=-Math.cos(t)*Math.sin(n),a=Math.cos(e)*Math.sin(t)-Math.sin(e)*Math.cos(t)*Math.cos(n);return{alt:Math.asin(Math.max(-1,Math.min(1,i))),az:nu(Math.atan2(s,a)),hour:nu(n+Math.PI)/hr*24}}function d1(n){const t=n/864e5+24405875e-1-2451545,e=(280.46+.9856474*t)*bi,i=(357.528+.9856003*t)*bi,s=e+(1.915*Math.sin(i)+.02*Math.sin(2*i))*bi,a=(23.439-4e-7*t)*bi;return{ra:Math.atan2(Math.cos(a)*Math.sin(s),Math.cos(s)),dec:Math.asin(Math.sin(a)*Math.sin(s)),d:t}}function Hl(n,t,e){const{ra:i,dec:s,d:a}=d1(n);return f1(nu((280.46062+360.98564737*a+e)*bi-i+Math.PI)-Math.PI,s,t*bi)}function vo(n,t,e){return{...f1((n-12)/24*hr,e===void 0?0:d1(e).dec,(Math.abs(t)<5?t<0?-5:5:t)*bi),hour:n}}const rp=n=>[Math.sin(n.az)*Math.cos(n.alt),Math.sin(n.alt),-Math.cos(n.az)*Math.cos(n.alt)];function X3(n){const t=Math.round(n.alt/bi),e=["north","northeast","east","southeast","south","southwest","west","northwest"][Math.round(n.az/hr*8)%8];return t<-9?"night":t<=0?n.hour<12?"first light":"dusk":`sun ${t}° up in the ${e}`}function _l(n,t,e,i){let s=12,a=i?24:0;if(vo(s,t,e).alt<n*bi)return s;if(vo(a,t,e).alt>n*bi)return a===24?23.99:a;for(let r=0;r<24;r++){const o=(s+a)/2;vo(o,t,e).alt>n*bi?s=o:a=o}return(s+a)/2}const Is=[{name:"Lowest",sharp:.85,msaa:0,shades:0,shade:512,cloud:5,steps:10,shafts:0,bounce:0,reach:1700,plenty:.4,city:3800,drops:500},{name:"Low",sharp:1,msaa:2,shades:2,shade:768,cloud:4,steps:12,shafts:6,bounce:0,reach:2100,plenty:.6,city:4600,drops:900},{name:"Medium",sharp:1.25,msaa:4,shades:3,shade:1024,cloud:4,steps:16,shafts:9,bounce:1,reach:2500,plenty:.8,city:5200,drops:1600},{name:"High",sharp:1.6,msaa:4,shades:3,shade:1536,cloud:4,steps:22,shafts:14,bounce:.6,reach:2800,plenty:1,city:5600,drops:2600},{name:"Ultra",sharp:2,msaa:4,shades:3,shade:2048,cloud:3,steps:32,shafts:22,bounce:.35,reach:3200,plenty:1,city:6400,drops:4e3}];class Y3{constructor(t,e=Is.length-1){this.level=t,this.most=e}frames=[];span=0;bad=0;good=0;burnt=Is.map(()=>-1e9);now=0;frame(t){if(t>400)return this.frames=[],this.span=0,this.level;if(this.frames.push(t),this.span+=t,this.now+=t/1e3,this.span<1500)return this.level;const e=[...this.frames].sort((s,a)=>s-a),i=e[Math.floor(e.length*.66)];return this.frames=[],this.span=0,i>27?(this.good=0,++this.bad>=(i>45?1:2)&&this.level>0&&(this.burnt[this.level]=this.now,this.level--,this.bad=0)):(this.bad=0,i<18.5?++this.good>=10&&this.level<this.most&&this.now-this.burnt[this.level+1]>180&&(this.level++,this.good=0):this.good=0),this.level}}const hi=n=>({cover:0,base:1300,top:2300,thick:1,tower:.45,soft:0,anvil:0,mid:0,cells:1,cirrus:.4,veil:0,haze:1,fog:0,deep:90,rain:0,snow:0,storm:0,wind:6,wet:0,white:0,...n}),iu=[{id:"clear",name:"Clear",w:hi({cirrus:0})},{id:"high",name:"Mares’ tails",w:hi({cirrus:.85})},{id:"veil",name:"A ring round the sun",w:hi({cirrus:.35,veil:1,haze:1.2})},{id:"mackerel",name:"Mackerel sky",w:hi({mid:.7,cirrus:.3})},{id:"fair",name:"Fair",w:hi({cover:.4,top:2700,tower:.35,cirrus:.3})},{id:"towers",name:"Towering cloud",w:hi({cover:.6,base:1100,top:7200,tower:.75,thick:1.2,cirrus:.2,haze:1.3,wind:9})},{id:"broken",name:"Broken cloud",w:hi({cover:.68,base:1100,top:2900,tower:.3,mid:.4,cirrus:.25,haze:1.3,wind:10})},{id:"overcast",name:"Overcast",w:hi({cover:.97,base:900,top:3500,tower:.4,cirrus:.2,haze:2.2,wind:8})},{id:"rain",name:"Rain",w:hi({cover:1,base:1e3,top:5e3,thick:1.3,tower:.25,soft:.6,mid:.7,cells:0,cirrus:0,haze:5,rain:.75,wet:1,wind:11})},{id:"storm",name:"Thunderstorm",w:hi({cover:.95,base:1100,top:11800,thick:1.6,tower:1,anvil:1,cirrus:.4,haze:5,rain:1,storm:1,wet:1,wind:17})},{id:"snow",name:"Snow",w:hi({cover:1,base:900,top:3900,thick:.9,tower:.2,soft:.8,mid:.6,cells:0,cirrus:0,haze:9,snow:1,white:1,wind:5})},{id:"fog",name:"Low fog",w:hi({cover:0,base:1500,cirrus:.5,haze:1.6,fog:.0055,deep:75,wind:2,wet:.25})}];function j3(n){const t=[],e=n.top-n.base;return n.fog>.001&&t.push("fog"),n.cover>.12&&t.push(n.storm>.3||n.anvil>.5?"cumulonimbus":n.rain+n.snow>.25&&n.soft>.3?"nimbostratus":n.soft>.5?"stratus":e>3200&&n.cover<.9?"towering cumulus":n.cover>.62?"stratocumulus":"cumulus"),n.mid>.12&&t.push(n.cells>.5?"altocumulus":"altostratus"),n.veil>.3&&t.push("cirrostratus"),n.cirrus>.12&&t.push("cirrus"),t}const xo=n=>({...(iu.find(t=>t.id===n)??iu.find(t=>t.id==="fair")).w}),K3={wet:9,white:14,cover:7,base:9,top:9,tower:8,soft:8,anvil:9,mid:8,cells:8,cirrus:8,veil:8};function Z3(n,t,e){for(const i of Object.keys(n)){const s=t[i]-n[i];n[i]=Math.abs(s)<1e-6?t[i]:n[i]+s*(1-Math.exp(-e/(K3[i]??5)))}}class J3{constructor(t=7){this.seed=t}flash=0;az=0;far=3e3;next=4;left=0;last=-9;now=0;target=0;roll(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}step(t,e,i=!1){this.now+=e;let s=!1;t>.3&&(this.next-=e)<=0&&(this.left=1+Math.floor(this.roll()*2),this.next=4+this.roll()*11,this.az=this.roll()*6.283,this.far=900+7e3*this.roll()**2,s=!0),this.left>0&&this.now-this.last>.36&&(this.left--,this.last=this.now,this.target=(.55+.45*this.roll())*t*(i?.3:1));const a=this.now-this.last<.1?this.target:0;return this.flash+=(a-this.flash)*(1-Math.exp(-e/(a>this.flash?.05:.16))),s}}const Q3="Weather as it is there: Open-Meteo.com (CC BY 4.0)",t5="weather_code,cloud_cover_low,cloud_cover_mid,cloud_cover_high,visibility,snow_depth,temperature_2m,wind_speed_10m,wind_direction_10m,relative_humidity_2m",qa=.5,Yr=2,op=900,ia=(n,t,e)=>Math.max(t,Math.min(e,n)),lp=n=>qa*2**Math.round(Math.log2(1/Math.max(.09,Math.cos(n*Math.PI/180))));function e5(n){const t=n.current,e=(i,s=0)=>typeof t[i]=="number"&&Number.isFinite(t[i])?t[i]:s;return{code:e("weather_code"),low:e("cloud_cover_low")/100,mid:e("cloud_cover_mid")/100,high:e("cloud_cover_high")/100,sight:e("visibility",25e3),lying:e("snow_depth"),temp:e("temperature_2m",15),wind:e("wind_speed_10m",15)/3.6,from:e("wind_direction_10m",250),damp:e("relative_humidity_2m",60)/100,ground:Number(n.elevation)||0,time:String(t.time??"")}}function n5(n){const t={51:.2,53:.3,55:.42,56:.25,57:.4,61:.42,63:.7,65:1,66:.5,67:.8,80:.45,81:.75,82:1,95:.9,96:1,99:1},e={71:.4,73:.7,75:1,77:.3,85:.5,86:1};return[t[n]??0,e[n]??0,n>=96?1:n===95?.75:0]}function i5(n){const[t,e,i]=n5(n.code),s=n.code>=80&&n.code<=86,a=t+e>.35&&!i&&!s,r=ia((1-n.damp)*100*25,350,2600),o=n.low>.85&&!i&&!s,l=(f,d,g)=>{const v=ia((g-f)/(d-f),0,1);return v*v*(3-2*v)},c=n.low<.04?0:ia(.24+.74*n.low,0,1),h=t+e+i===0,u=n.code===45||n.code===48||h&&n.sight<1500;return{...xo("clear"),cover:s?ia(c,.6,.85):i||a||t>.5?Math.max(c,.92):c,base:r,top:r+(i?10500:s?5600:a?3900:o?2300:1100+1300*n.low),thick:i?1.6:t>.4?1.3:e?.9:1,tower:i?1:s?.75:a?.22:.35,soft:a?.65:o&&n.damp>.92?.7:0,anvil:i?1:0,mid:.9*l(.04,1,n.mid),cells:1-l(.6,.95,n.mid),cirrus:.9*n.high*(1-.4*l(.7,1,n.high)),veil:l(.6,1,n.high),haze:u?1.8:ia(32e3/Math.max(n.sight,1500),.85,11),fog:u?ia(3.9/Math.max(n.sight,120),.0016,.02):0,deep:n.sight<400?130:80,rain:t,snow:e,storm:i,wind:ia(n.wind,.5,25),wet:t>0?1:u?.25:0,white:e*.6}}const s5=[[0,"Clear"],[1,"Mostly clear"],[2,"Some cloud"],[3,"Overcast"],[45,"Fog"],[48,"Freezing fog"],[51,"Drizzle"],[56,"Freezing drizzle"],[61,"Light rain"],[63,"Rain"],[65,"Heavy rain"],[66,"Freezing rain"],[71,"Light snow"],[73,"Snow"],[75,"Heavy snow"],[77,"Snow grains"],[80,"Showers"],[82,"Violent showers"],[85,"Snow showers"],[95,"Thunderstorm"],[96,"Thunderstorm with hail"]];function a5(n){const t=s5.filter(([s])=>s<=n.code).pop()[1],e=Math.round(n.temp),i=n.lying>=.02?`, ${Math.round(n.lying*100)} cm of snow lying`:"";return`${t}, ${e<0?`−${-e}`:e} °C, wind ${Math.round(n.wind*1.944)} kt from ${String(Math.round(n.from)%360).padStart(3,"0")}${i}. Said at ${n.time.slice(11,16)} UTC.`}class r5{constructor(t=async e=>{const i=await fetch(e,{signal:AbortSignal.timeout(9e3)});if(!i.ok)throw new Error(String(i.status));return i.json()}){this.get=t}cells=new Map;busy=!1;again=0;failed=!1;key(t,e,i){return`${t}/${e}/${i}`}at(t,e){const i=lp(t.lat),s=t.lat/qa,a=t.lon/i,r=Math.round(360/i),o=T=>((T+r/2)%r+r)%r-r/2,l=Math.round(s),c=Math.round(a),h=[];for(let T=-Yr;T<=Yr;T++)for(let C=-Yr;C<=Yr;C++){if(Math.abs((l+T)*qa)>90)continue;const I=this.cells.get(this.key(o(c+C),l+T,i));(!I||e-I.at>op)&&h.push([o(c+C),l+T])}!this.busy&&e>=this.again&&h.length&&(h.length>=Yr*2+1||h.some(([T,C])=>Math.abs(C-s)<1.2&&Math.abs(o(T-c))<2))&&this.ask(h,i,e);const u={};let f=0,d=0,g=0,v=null,m=0;const p=Math.floor(a),w=Math.floor(s),x=[];for(let T=0;T<2;T++)for(let C=0;C<2;C++){const I=this.cells.get(this.key(o(p+C),w+T,i))?.r;if(!I)continue;const N=Math.max(1e-4,(C?a-p:1-a+p)*(T?s-w:1-s+w)),H=i5(I),F=(I.from+180)*Math.PI/180;for(const U of Object.keys(H))u[U]=(u[U]??0)+H[U]*N;d+=Math.sin(F)*H.wind*N,g-=Math.cos(F)*H.wind*N,f+=N,x.push({c:H.cover,x:C,y:T}),N>m&&(m=N,v=I)}if(!v)return null;for(const T of Object.keys(u))u[T]=u[T]/f;const y=T=>{const C=x.filter(T);return C.length?C.reduce((I,N)=>I+N.c,0)/C.length:null},_=y(T=>T.x===1),S=y(T=>T.x===0),E=y(T=>T.y===1),A=y(T=>T.y===0),b=111320,M=i*b*Math.max(.05,Math.cos(t.lat*Math.PI/180));return{w:u,way:[d/f,g/f],lean:[_!==null&&S!==null?(_-S)/M:0,E!==null&&A!==null?(A-E)/(qa*b):0],near:v}}round(t,e){const i=[],s=lp(e),a=Math.round(360/s),r=u=>((u+a/2)%a+a)%a-a/2,o=t/s,l=e/qa,c=Math.floor(o),h=Math.floor(l);for(let u=0;u<2;u++)for(let f=0;f<2;f++){const d=this.cells.get(this.key(r(c+f),h+u,s))?.r;d&&i.push({r:d,near:(f?o-c:1-o+c)*(u?l-h:1-l+h)})}return i}told=0;async ask(t,e,i){this.busy=!0,this.again=i+4;const s=a=>{const r=a*e;return r>180?r-360:r<-180?r+360:r};try{const a=await this.get(`https://api.open-meteo.com/v1/forecast?latitude=${t.map(([,o])=>+(o*qa).toFixed(2)).join(",")}&longitude=${t.map(([o])=>+s(o).toFixed(2)).join(",")}&current=${t5}&timezone=UTC`),r=Array.isArray(a)?a:[a];if(t.forEach(([o,l],c)=>{r[c]?.current&&this.cells.set(this.key(o,l,e),{r:e5(r[c]),at:i})}),this.told++,this.failed=!r[0]?.current,this.failed&&(this.again=i+60),this.cells.size>900)for(const[o,l]of this.cells)i-l.at>op&&this.cells.delete(o)}catch{this.failed=!0,this.again=i+60}finally{this.busy=!1}}}const o5="Snow: a line by month from NASA’s MODIS cover",cp=[{id:"now",name:"As it is now"},{id:"winter",name:"Winter"},{id:"spring",name:"Spring"},{id:"summer",name:"Summer"},{id:"autumn",name:"Autumn"}],Ds=720,yo=360,su=(n,t,e)=>Math.max(t,Math.min(e,n));function p1(n,t,e){return n==="now"?e.getUTCMonth()+(e.getUTCDate()-1)/31:({winter:.6,spring:3.7,summer:7.2,autumn:9.9}[n]+(t<0?6:0))%12}function l5(n,t){return t.lying>=.02?Math.min(n,t.ground-60-900*su(t.lying,0,.4)):Math.max(n,t.ground+120+90*su(t.temp,0,25))}class c5{constructor(t){this.get=t}maps=new Map;season="now";said=null;turn=0;set(t){this.season=t,this.turn++}read(t,e,i){const s=this.maps.get(t);if(!s)return this.maps.set(t,"asked"),this.get(t).then(h=>{this.maps.set(t,h),this.turn++},()=>{setTimeout(()=>this.maps.delete(t),2e4)}),null;if(s==="asked")return null;const a=Math.floor(e),r=Math.floor(i),o=e-a,l=i-r,c=(h,u)=>s[su(u,0,yo-1)*Ds+(h%Ds+Ds)%Ds];return((c(a,r)*(1-o)+c(a+1,r)*o)*(1-l)+(c(a,r+1)*(1-o)+c(a+1,r+1)*o)*l)*30-600}at(t,e,i=new Date){const s=p1(this.season,e,i)-.5,a=Math.floor(s),r=s-a,o=(t+180)/360*Ds-.5,l=(90-e)/180*yo-.5,c=this.read((a+12)%12,o,l),h=this.read((a+13)%12,o,l);if(c===null||h===null)return 9e3;let u=c*(1-r)+h*r;if(this.season!=="now"||!this.said)return u;let f=0,d=0;for(const{r:g,near:v}of this.said(t,e))f+=l5(u,g)*v,d+=v;return d>0&&(u=u*(1-Math.min(1,d))+f/d*Math.min(1,d)),u}}async function h5(n){const t=await fetch(`./snow/${String(n+1).padStart(2,"0")}.png`);if(!t.ok)throw new Error(String(t.status));const e=await createImageBitmap(await t.blob(),{colorSpaceConversion:"none"}),i=document.createElement("canvas");i.width=Ds,i.height=yo;const s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(e,0,0),e.close();const a=s.getImageData(0,0,Ds,yo).data,r=new Uint8Array(Ds*yo);for(let o=0;o<r.length;o++)r[o]=a[o*4];return r}const hp=n=>{const t=j3(n),e=t.length>1?`${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`:t[0]??"no cloud";return`${e[0].toUpperCase()}${e.slice(1)}.`},up=[{id:"there",name:"As it is there"},...iu],fp=[["now","As it is there"],["dawn","Dawn"],["day","Day"],["gold","Golden hour"],["dusk","Dusk"],["night","Night"]],jr=(n,t)=>{const e=Date.now();return n==="now"?null:n==="dawn"?_l(2.5,t,e,!1):n==="day"?_l(34,t,e,!0):n==="gold"?_l(6,t,e,!0):n==="dusk"?_l(-4,t,e,!0):n==="night"?23:Number(n)};class u5{constructor(t,e){this.earth=t,this.when=e.get("hour")??$t.get("hour","day"),!fp.some(([s])=>s===this.when)&&!Number.isFinite(Number.parseFloat(this.when))&&(this.when="day"),this.weather=e.get("weather")??$t.get("weather","fair"),up.some(s=>s.id===this.weather)||(this.weather="fair");const i=e.get("season")??$t.get("season","now");t.snow.set(cp.some(s=>s.id===i)?i:"now"),this.grade=e.get("look")??(e.get("test")?"0":$t.get("look","auto")),this.gov=new Y3(Math.min(Is.length-1,Number($t.get("held",matchMedia("(pointer: coarse)").matches?"1":"3"))||0)),t.heavens.become(this.weather,!0),t.heavens.soft=matchMedia("(prefers-reduced-motion: reduce)").matches,this.apply()}when;weather;grade;gov;lat=40;lon=0;level=-1;apply(){const t=this.grade==="auto"?this.gov.level:Math.max(0,Math.min(Is.length-1,Number(this.grade)||0));t!==this.level&&(this.level=t,this.earth.set(Is[t]))}arrive(t,e){this.lat=t,this.lon=e,this.earth.heavens.hour=jr(this.when,t),this.earth.heavens.fresh()}show(t,e,i){this.when=t,this.weather=e,i&&(this.grade=i,this.apply()),this.earth.heavens.become(e,!0),this.arrive(this.lat,this.lon)}frame(t){if(this.grade!=="auto")return;const e=this.gov.level;this.gov.frame(t)!==e&&($t.set("held",String(this.gov.level)),this.apply())}words(){return X3(this.when==="now"?Hl(Date.now(),this.lat,this.lon):vo(jr(this.when,this.lat),this.lat,Date.now()))}html(){const t=(s,a,r,o)=>`<button data-${s}="${a}" aria-pressed="${r}">${o}</button>`,e=jr(this.when,this.lat)??Hl(Date.now(),this.lat,this.lon).hour,i=(s,a,r,o="")=>`<section><h3>${s}</h3><div class="tiles ${a}" role="group" aria-label="${s}">${r}</div>${o}</section>`;return`<div class="skies">${i("Time of day","hours",fp.map(([s,a])=>t("hour",s,s===this.when,a)).join(""),`<label class="clock"><span>Any hour</span><input id="hour" type="range" min="0" max="24" step="0.1" value="${e.toFixed(1)}" aria-label="The sun's hour"><output>${this.words()}</output></label>`)}${i("Weather","odd",up.map(s=>t("weather",s.id,s.id===this.weather,s.name)).join(""),`<p class="said" role="status">${this.said()}</p>`)}${i("Season","odd",cp.map(s=>t("season",s.id,s.id===this.earth.snow.season,s.name)).join(""))}</div>`}said(){const t=this.earth.heavens;return this.weather!=="there"?hp(xo(this.weather)):t.here?`${a5(t.here.near)} ${hp(t.here.w)} <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>`:t.skies?.failed?"No word of the weather there: it stays as it was, and is asked for again.":"Asking about the weather there."}wire(t){const e=t.querySelector(".skies");if(!e)return;const i=(h,u)=>e.querySelectorAll(`[data-${h}]`).forEach(f=>f.setAttribute("aria-pressed",String(f.dataset[h]===u))),s=e.querySelector("#hour"),a=e.querySelector("output"),r=h=>{this.when=h,$t.set("hour",h),this.earth.heavens.hour=jr(h,this.lat),i("hour",h),a.textContent=this.words()};e.querySelectorAll("[data-hour]").forEach(h=>{h.onclick=()=>{r(h.dataset.hour),s.value=String(jr(this.when,this.lat)??Hl(Date.now(),this.lat,this.lon).hour)}}),s.oninput=()=>r(s.value),e.querySelectorAll("[data-weather]").forEach(h=>{h.onclick=()=>{this.weather=h.dataset.weather,$t.set("weather",this.weather),this.earth.heavens.become(this.weather),i("weather",this.weather),l()}}),e.querySelectorAll("[data-season]").forEach(h=>{h.onclick=()=>{const u=h.dataset.season;this.earth.snow.set(u),$t.set("season",u),i("season",u)}});const o=e.querySelector(".said"),l=()=>{const h=this.said();o.innerHTML!==h&&(o.innerHTML=h)},c=setInterval(()=>{o.isConnected?l():clearInterval(c)},400)}grades(){return`<h3>Picture</h3><div class="tiles thirds" id="grades" role="group" aria-label="How much is drawn"><button data-look="auto" aria-pressed="${this.grade==="auto"}">Automatic</button>${Is.map((t,e)=>`<button data-look="${e}" aria-pressed="${this.grade===String(e)}">${t.name}</button>`).join("")}</div><p id="gradenow">${this.now()}</p>`}now(){return`Now: ${Is[this.level].name}.${this.grade==="auto"?" It goes up and down by itself to keep the picture moving.":""}`}wireGrades(t){t.querySelectorAll("[data-look]").forEach(e=>{e.onclick=()=>{this.grade=e.dataset.look,$t.set("look",this.grade),this.apply(),t.querySelectorAll("[data-look]").forEach(i=>i.setAttribute("aria-pressed",String(i===e))),t.querySelector("#gradenow").textContent=this.now()}})}}const f5=900,d5=500,p5=Vt+`uniform mat4 viewMatrix, projectionMatrix; in vec3 position; in vec4 at; in vec3 how; out vec2 vQ; out float vA, vSeed; out vec3 vP;
void main() { vec4 v = viewMatrix * vec4(at.xyz, 1.0); float a = how.y * 6.28 + how.z, c = cos(a), s = sin(a); vQ = position.xy; vec2 q = mat2(c, s, -s, c) * position.xy; v.xy += q * at.w; vA = how.x; vSeed = how.y; vP = at.xyz; gl_Position = projectionMatrix * v; }`,m5=Vt+fn+wc+`in vec2 vQ; in float vA, vSeed; in vec3 vP; out vec4 o;
void main() { float r = length(vQ), n = noise(vQ * 2.2 + vSeed * 50.0) * 0.6 + noise(vQ * 5.0 + vSeed * 90.0) * 0.4, a = (1.0 - smoothstep(0.25, 1.0, r + (n - 0.5) * 0.7)) * vA;
  if (a < 0.01) discard; vec3 c = mix(vec3(0.42, 0.37, 0.32), vec3(0.66, 0.61, 0.54), n); stand(vP, vec3(0.0, 1.0, 0.0)); c *= SUNLIGHT * (0.34 + 0.09 * vQ.y) + (uSkyUp + uSkyDown) * 0.62; o = film(veil(air(c, vP), vP)); o.a = a * smoothstep(2.0, 14.0, length(vP)); }`,g5=Vt+`uniform mat4 viewMatrix, projectionMatrix; in vec3 position, normal; in vec4 at; in vec3 how; out vec3 vN, vP; out float vS;
void main() { float a = how.y * 6.28 + how.z, c = cos(a), s = sin(a); mat3 r = mat3(c, s, 0, -s, c, 0, 0, 0, 1) * mat3(1, 0, 0, 0, c, s, 0, -s, c); vec3 k = vec3(1.0, 0.35 + how.y, 0.5 + 0.5 * fract(how.y * 7.0)); vN = r * normal; vP = at.xyz + r * (position * k) * at.w * how.x; vS = how.y; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,v5=Vt+fn+"in vec3 vN, vP; in float vS; out vec4 o; void main() { vec3 n = normalize(vN); stand(vP, n); vec3 c = mix(vec3(0.5, 0.46, 0.42), vec3(0.45, 0.25, 0.19), step(0.6, vS)); if (vS > 0.85) c = vec3(0.5, 0.62, 0.68); o = film(air(c * light(n), vP)); }";class dp{constructor(t,e,i){this.most=t,this.g=new Ws,this.g.index=e.index;for(const s of["position","normal"])e.getAttribute(s)&&this.g.setAttribute(s,e.getAttribute(s));this.a=new kn(new Float32Array(t*4),4),this.h=new kn(new Float32Array(t*3),3),this.a.setUsage(mr),this.h.setUsage(mr),this.g.setAttribute("at",this.a),this.g.setAttribute("how",this.h),this.g.instanceCount=0,this.mesh=new Jt(this.g,i),this.mesh.frustumCulled=!1}mesh;bits=[];a;h;g;add(t){this.bits.length>=this.most&&this.bits.splice(0,1),this.bits.push(t)}put(t,e,i){const s=this.bits.map(a=>({b:a,p:t.see(a.at)}));i&&s.sort((a,r)=>Math.hypot(...r.p)-Math.hypot(...a.p)),s.forEach(({b:a,p:r},o)=>{this.a.setXYZW(o,r[0],r[1],r[2],a.r),this.h.setXYZ(o,e(a),a.seed,a.spin*a.age)}),this.g.instanceCount=s.length,this.a.needsUpdate=this.h.needsUpdate=!0,this.mesh.visible=s.length>0}}class x5{constructor(t){this.ground=t,this.motes.mesh.renderOrder=7,this.group.add(this.motes.mesh,this.chips.mesh)}group=new hn;motes=new dp(f5,new Cr(2,2),new je({glslVersion:Ve,vertexShader:p5,fragmentShader:m5,transparent:!0,...Bi,depthWrite:!1,uniforms:{...Ft}}));chips=new dp(d5,new Rr(1,1,1),new je({glslVersion:Ve,vertexShader:g5,fragmentShader:v5,uniforms:{...Ft}}));burst(t){const e=Math.random,i=a=>(e()-.5)*2*a,s=t.kind==="chips"?9:Math.max(1,Math.min(7,Math.round(t.r/3.5)));for(let a=0;a<s;a++)this.motes.add({at:le(t.at,i(t.r*.6),i(t.r*.4),i(t.r*.6)),v:[t.v[0]+i(5),t.v[1]+1.5+e()*2.5,t.v[2]+i(5)],r:t.r*(.5+e()*.4),grow:t.r*(.35+e()*.35),age:0,life:3.5+e()*4+t.r*.22,seed:e(),spin:i(.25),a:.8});if(t.kind==="chips")for(let a=0;a<46;a++)this.chips.add({at:le(t.at,i(t.r*.6),i(t.r*.6),i(t.r*.6)),v:[t.v[0]*.4+i(16),t.v[1]*.3+i(10)+6,t.v[2]*.4+i(16)],r:.25+e()*e()*1.5,grow:0,age:0,life:5+e()*4,seed:e(),spin:3+e()*9,a:1})}warm(){return[this.motes.mesh,this.chips.mesh].map(t=>{const e=t.geometry.clone();return e.instanceCount=1,new Jt(e,t.material)})}update(t,e){e=Math.min(e,.1);for(const i of[this.motes,this.chips])i.bits=i.bits.filter(s=>(s.age+=e)<s.life);for(const i of this.motes.bits){const s=Math.exp(-e*1.4);i.v=[i.v[0]*s+.4*e,i.v[1]*s,i.v[2]*s],i.at=le(i.at,i.v[0]*e,i.v[1]*e,i.v[2]*e),i.r+=i.grow*e*Math.exp(-i.age*.5)}for(const i of this.chips.bits){if(!i.spin)continue;i.v[1]-=9.81*e,i.at=le(i.at,i.v[0]*e,i.v[1]*e,i.v[2]*e);const s=this.ground(i.at.lon,i.at.lat);i.at.alt<s+.2&&(i.at.alt=s+.2,i.v=[i.v[0]*.5,-i.v[1]*.25,i.v[2]*.5],Math.hypot(...i.v)<1&&(i.spin=0))}this.motes.put(t,i=>i.a*Math.min(1,i.age*8)*(1-i.age/i.life)**1.3,!0),this.chips.put(t,i=>Math.min(1,(i.life-i.age)*1.5),!1)}}const y5="precision mediump float; out vec4 o; void main() { o = vec4(1.0); }",pp=new WeakMap;function au(n){let t=pp.get(n);return t||pp.set(n,t=new je({glslVersion:Ve,vertexShader:n.vertexShader,fragmentShader:y5,uniforms:n.uniforms,side:Ne,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:2})),t}function lc(n,t,e,i){const s=[];for(const a of t)a.traverseVisible(r=>{const o=r;o.isMesh&&o.material.isRawShaderMaterial&&(s.push([o,o.material]),o.material=i(o.material))});for(const a of t)a.visible&&n.render(a,e);for(const[a,r]of s)a.material=r}const mp=[170,800,3600],w5=[1,3,12],Kr=.24,Rh=1.5,M5=(n,t,e)=>{const i=Math.max(n,t*1.3);if(e>=n&&i<=e&&i*Rh*Rh>e)return e;let s=n;for(;s<i;)s*=Rh;return s},Zr=new z,bl=new z,Jr=new z,wn=new z,gp=new Ae,vp=new Ae;class _5{constructor(t){this.renderer=t,this.cam.matrixAutoUpdate=!1;const e=this.picture(1,2);this.none=e.depthTexture;const i=t.getRenderTarget();t.setRenderTarget(e),t.clear(!0,!0,!1),t.setRenderTarget(i),Ft.uShadowMap.value=this.none}map=null;cam=new Lu;held=Array.from({length:ic},()=>({m:new Ae,x:0,y:0,z:0,half:0,there:!1}));count=0;size=0;frame=0;strong=0;from=new z(0,1,0);none;picture(t,e){const i=new gc(e*t,e,vs);return i.compareFunction=Su,i.minFilter=i.magFilter=Pe,new Wn(e*t,e,{depthTexture:i,format:da,type:Ai,minFilter:Tn,magFilter:Tn,generateMipmaps:!1})}set(t,e){if(!(t===this.count&&e===this.size)){this.count=t,this.size=e,this.map?.dispose(),this.map?.depthTexture?.dispose(),this.map=null;for(const i of this.held)i.there=!1;Ft.uShadowMap.value=this.none,t&&(this.map=this.picture(t,e),this.map.scissorTest=!0)}}update(t,e,i,s,a,r){const o=this.count>0&&a>.004&&Ft.uSun.value.y>.01;if(this.strong+=((o?1:0)-this.strong)*(1-Math.exp(-s*2.5)),Ft.uShadowIs.value.set(this.count&&this.strong>.01?this.strong:0,this.count,1/Math.max(1,this.size),1/Math.max(1,this.count)),!o||!this.map)return;if(this.frame++,wn.copy(Ft.uSun.value),wn.y<Kr){const f=Math.sqrt((1-Kr*Kr)/Math.max(1e-9,wn.x*wn.x+wn.z*wn.z));wn.set(wn.x*f,Kr,wn.z*f)}this.from.angleTo(wn)>9e-4&&this.from.copy(wn),Jr.copy(this.from),Zr.set(0,1,0).cross(Jr).normalize(),bl.copy(Jr).cross(Zr);const l=this.renderer,c=l.getRenderTarget(),h=l.autoClear;let u=!1;for(let f=0;f<this.count;f++){const d=this.held[f],g=f===this.count-1;if(!d.there||(this.frame+f)%(g&&f===1?6:w5[f])===0){const v=d.half=f?M5(mp[f]*(g&&f===1?1.7:1),r,d.half):mp[0],m=2*v/this.size,p=f?v/Kr+1500:2500;Ft.uShadowWide.value.setComponent(f,m),wn.set(e.x,0,e.z).multiplyScalar(v*.72);const w=t[0]+wn.x,x=t[1]-(f?r:Math.min(v*.5,r*.5)),y=t[2]+wn.z,_=I=>{const N=w*I.x+x*I.y+y*I.z;return Math.round(N/m)*m-N},S=w-t[0],E=x-t[1],A=y-t[2],b=_(Zr),M=_(bl);wn.set(S,E,A).addScaledVector(Zr,b).addScaledVector(bl,M).addScaledVector(Jr,p);const T=this.cam;T.left=T.bottom=-v,T.right=T.top=v,T.near=0,T.far=p*2,T.updateProjectionMatrix(),T.matrix.makeBasis(Zr,bl,Jr).setPosition(wn),T.matrixWorld.copy(T.matrix),T.matrixWorldInverse.copy(T.matrix).invert(),T.matrixWorldAutoUpdate=!1,u||(u=!0,l.autoClear=!1),this.map.viewport.set(f*this.size,0,this.size,this.size),this.map.scissor.copy(this.map.viewport),l.setRenderTarget(this.map),l.clear(!0,!0,!1),lc(l,i,T,au);const C=this.count;vp.set(.5/C,0,0,(f+.5)/C,0,.5,0,.5,0,0,.5,.5,0,0,0,1),d.m.multiplyMatrices(vp,gp.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse)),[d.x,d.y,d.z]=t,d.there=!0}Ft.uShadowOf.value[f].copy(d.m).multiply(gp.makeTranslation(t[0]-d.x,t[1]-d.y,t[2]-d.z))}u&&(l.setRenderTarget(c),l.autoClear=h),Ft.uShadowMap.value=this.map.depthTexture}}const Li=900,b5=256,oo=128,Sl=2*Li/oo,S5=Vt+"in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",E5=Vt+`in vec2 vUv; out vec4 o; uniform sampler2D uFrom; uniform vec2 uWay;
void main() { vec4 s = vec4(0.0); float w = 0.0; for (int i = -5; i <= 5; i++) { float g = exp(-float(i * i) / 9.0); s += g * texture(uFrom, vUv + uWay * float(i)); w += g; } o = s / w; }`,T5=new z;class A5{constructor(t,e){this.renderer=t,this.able=e;const i=new ve;i.setAttribute("position",new oe([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new Jt(i,new je({glslVersion:Ve,vertexShader:S5,fragmentShader:E5,depthTest:!1,depthWrite:!1,uniforms:{uFrom:{value:null},uWay:{value:new Gt}}})),this.quad.frustumCulled=!1,this.cam.matrixAutoUpdate=!1,this.cam.matrixWorldAutoUpdate=!1}plan=null;mid=null;soft=null;cam=new Lu(-Li,Li,Li,-Li,0,9e3);quad;every=0;since=1e9;strong=0;x=0;y=0;z=0;there=!1;warm(){const t=this.renderer,e=t.getRenderTarget(),i=new Wn(4,4);t.setRenderTarget(i),t.render(this.quad,this.cam),t.setRenderTarget(e),i.dispose()}set(t){this.every=this.able?t:0}make(){const t=(e,i)=>new Wn(e,e,{type:Ma,depthBuffer:i,minFilter:Pe,magFilter:Pe,generateMipmaps:!1});this.plan=t(b5,!0),this.mid=t(oo,!1),this.soft=t(oo,!1)}update(t,e,i,s){const a=this.every>0&&s;if(this.since+=i,this.strong+=((a&&this.there?1:0)-this.strong)*(1-Math.exp(-i*1.6)),a&&(this.since>this.every||Math.hypot(t[0]-this.x,t[2]-this.z)>Li*.4)){this.plan||this.make(),this.since=0,Math.hypot(t[0]-this.x,t[2]-this.z)>Li&&(this.strong=0);const o=this.renderer,l=o.getRenderTarget(),c=o.autoClear,h=Math.round(t[0]/Sl)*Sl,u=Math.round(t[2]/Sl)*Sl,f=this.cam;f.matrix.makeBasis(T5.set(1,0,0),new z(0,0,-1),new z(0,1,0)).setPosition(h-t[0],4500,u-t[2]),f.matrixWorld.copy(f.matrix),f.matrixWorldInverse.copy(f.matrix).invert(),Ft.uPlan.value=1,o.autoClear=!1,o.setRenderTarget(this.plan),o.clear(!0,!0,!1),lc(o,e,f,v=>v),Ft.uPlan.value=0;const d=this.quad.material.uniforms,g=(v,m,p,w)=>{d.uFrom.value=v.texture,d.uWay.value.set(p,w),o.setRenderTarget(m),o.render(this.quad,f)};g(this.plan,this.mid,1/oo,0),g(this.mid,this.soft,0,1/oo),o.setRenderTarget(l),o.autoClear=c,this.x=h,this.z=u,this.y=t[1],this.there=!0}Ft.uBounce.value=this.soft?.texture??null,Ft.uBounceUp.value=this.y-t[1],Ft.uBounceAt.value.set(.5+(t[0]-this.x)/(2*Li),.5-(t[2]-this.z)/(2*Li),1/(2*Li),this.there&&this.strong>.01?this.strong:0)}}const R5=256,C5=48,El=[[-16,[.085,.115,.19],[.026,.036,.068],[.014,.017,.026],[.004,.008,.026],[.018,.026,.055],[.022,.028,.056],0,1.45],[-9,[.05,.07,.12],[.05,.07,.135],[.026,.03,.045],[.012,.026,.085],[.06,.08,.155],[.23,.13,.12],.05,1.38],[-5,[0,0,0],[.088,.115,.215],[.045,.048,.066],[.026,.055,.165],[.125,.135,.235],[.7,.3,.17],.16,1.28],[-1.5,[.05,.015,.005],[.15,.18,.31],[.085,.08,.092],[.048,.1,.265],[.27,.235,.33],[1.08,.46,.19],.42,1.16],[2,[1.3,.5,.16],[.215,.245,.38],[.14,.122,.118],[.07,.145,.37],[.44,.375,.43],[1.22,.58,.24],.8,1.07],[7,[2.15,1.18,.52],[.29,.345,.505],[.205,.18,.16],[.09,.205,.505],[.61,.58,.61],[1.14,.72,.4],1,1],[16,[2.5,1.82,1.12],[.37,.465,.65],[.265,.238,.21],[.112,.262,.605],[.7,.725,.77],[1.02,.8,.56],1,1],[32,[2.52,2.15,1.62],[.42,.54,.74],[.3,.272,.242],[.125,.298,.665],[.735,.8,.865],[.98,.86,.7],.95,1],[60,[2.66,2.46,2.14],[.44,.57,.78],[.32,.3,.275],[.12,.3,.71],[.71,.805,.9],[.9,.88,.86],.85,.96]],wo=(n,t,e)=>n+(t-n)*e,Qr=(n,t,e)=>[wo(n[0],t[0],e),wo(n[1],t[1],e),wo(n[2],t[2],e)],Tl=n=>n[0]*.3+n[1]*.55+n[2]*.15,Gl=n=>Math.max(0,Math.min(1,n)),to=(n,t,e)=>{const i=Gl((e-n)/(t-n));return i*i*(3-2*i)};function xp(n,t,e=1,i=1){const s=n*180/Math.PI;let a=1;for(;a<El.length-1&&El[a][0]<s;)a++;const r=El[a-1],o=El[a],l=Gl((s-r[0])/(o[0]-r[0])),c=_=>Qr(r[_],o[_],l),h=to(.3,.9,t.mid)*(1-t.cells)*i,u=Math.max(to(.6,.97,t.cover)*e,.7*h),f=1-.42*u-.22*u*Gl((t.top-t.base-1800)/4e3+t.rain*.3),d=(_,S)=>{const E=Tl(_);return Qr(_,[E*.94,E*.99,E*1.07],S)},g=d(c(2),.8*u),v=d(c(5),.85*u),m=c(4),p=Gl((t.haze-1)/9)*e,w=Qr(Qr(m,[Tl(v)*.72,Tl(v)*.76,Tl(v)*.82],.88*u),v,.35*p),x=(_,S)=>[_[0]*S,_[1]*S,_[2]*S],y=Math.max(to(4,-3,s),.75*u*to(16,6,s));return{sun:x(c(1),(1-.72*h)*(1-.22*t.mid*t.cells*i)*(1-.18*t.veil)),moon:s<-5,up:x(g,f*(1+.35*t.white)),down:x(d(c(3),.5*u),f*(1+.9*t.white)),zenith:x(w,f),rim:x(v,f),warm:x(Qr(c(6),v,.9*u),f),glow:wo(r[7],o[7],l)*(1-.92*u),lamps:y,stars:to(-4,-11,s)*(1-u),exposure:wo(r[8],o[8],l)*(1+.22*u)}}const ki=256;class yp{constructor(t,e,i,s){this.url=t,this.level=e,this.across=i,this.says=s}key="";at=[0,0];again=0;sure=0;last=0;texture=null;update(t,e,i,s){const a=2**this.level,r=Math.floor(t.mx*a),o=Math.floor(t.my*a),l=`${r}/${o}`,c=Math.min(.1,Math.max(0,i-this.last));if(this.last=i,e&&l!==this.key&&i>this.again&&(this.key=l,this.load(r,o,l).catch(()=>{this.again=i+20,this.key===l&&(this.key="")})),!this.texture){s.set(-1,-1,0,0);return}this.sure=Math.min(1,this.sure+c/1.5),s.set((t.mx*a-this.at[0])/this.across,(t.my*a-this.at[1])/this.across,a/this.across/t.k,this.sure)}async load(t,e,i){const s=2**this.level,a=this.across,r=(a-1)/2,o=new OffscreenCanvas(ki*a,ki*a),l=o.getContext("2d",{willReadFrequently:!0});let c=0;if(await Promise.all(Array.from({length:a*a},async(d,g)=>{const v=t-r+g%a,m=e-r+Math.floor(g/a);if(m<0||m>=s)return;const p=await fetch(this.url(this.level,(v%s+s)%s,m));p.ok&&(l.drawImage(await createImageBitmap(await p.blob()),g%a*ki,Math.floor(g/a)*ki),c++)})),!c)throw new Error("no answer");if(this.key!==i)return;const h=l.getImageData(0,0,ki*a,ki*a).data,u=new Uint8Array(ki*ki*a*a);for(let d=0;d<u.length;d++)u[d]=h[d*4+3]?this.says(h[d*4]):0;const f=new ps(u,ki*a,ki*a,da);f.minFilter=f.magFilter=Pe,f.needsUpdate=!0,this.texture?.dispose(),this.texture=f,this.at=[t-r,e-r]}}const wp=(n,t)=>(e,i,s)=>`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/${n}/GoogleMapsCompatible_Level${t}/${e}/${s}/${i}.png`,P5="Night lights: NASA Earth Observatory / GIBS",k5="Water: MODIS / SRTM mask, NASA GIBS";class L5{lights=new yp(wp("VIIRS_Black_Marble/default/2016-01-01",8),8,3,t=>t);waters=new yp(wp("MODIS_Water_Mask/default",9),9,5,()=>255);update(t,e,i){this.lights.update(t,e>0,i,Ft.uNightAt.value),Ft.uNight.value=this.lights.texture,this.waters.update(t,!0,i,Ft.uWatersAt.value),Ft.uWaters.value=this.waters.texture}}const m1=`
uniform sampler2D uScene;
vec3 open_(vec3 c) { return c / (1.0 - min(max(c.r, max(c.g, c.b)), 0.965)); }`,I5=Vt+Lr+m1+qm+`in vec2 vUv; out vec4 o; uniform vec2 uTexel; uniform float uFirst; uniform float uExpose;
vec3 look(vec2 uv) { if (uFirst < 0.5) return texture(uScene, uv).rgb; vec4 f = texture(uScene, uv), a = over(uv, f.a, false); vec3 c = open_(f.rgb) * a.a + a.rgb; c = min(c * uExpose, vec3(16.0)); float m = max(c.r, max(c.g, c.b)); return c * smoothstep(1.1, 3.2, m) / (1.0 + 0.07 * m); }
void main() { vec3 c = look(vUv) * 4.0; for (int i = 0; i < 4; i++) c += look(vUv + uTexel * vec2(float(i & 1) * 2.0 - 1.0, float(i >> 1) * 2.0 - 1.0)); o = vec4(c / 8.0, 1.0); }`,D5=Vt+`in vec2 vUv; out vec4 o; uniform sampler2D uScene, uUnder; uniform vec2 uTexel;
void main() { vec3 c = vec3(0.0); for (int i = 0; i < 4; i++) { vec2 s = vec2(float(i & 1) * 2.0 - 1.0, float(i >> 1) * 2.0 - 1.0); c += texture(uUnder, vUv + s * uTexel).rgb * 2.0; c += texture(uUnder, vUv + vec2(i < 2 ? s.x * 2.0 : 0.0, i < 2 ? 0.0 : s.x * 2.0) * uTexel).rgb; } o = vec4(texture(uScene, vUv).rgb + c / 12.0 * 0.92, 1.0); }`,U5=Vt+Lr+m1+qm+`in vec2 vUv; out vec4 o; uniform sampler2D uBloom; uniform float uPlain, uExpose, uSpill;
void main() {
  if (uPlain > 0.5) { o = vec4(texture(uScene, vUv).rgb, 1.0); return; }
  vec4 f = texture(uScene, vUv), a = over(vUv, f.a, true); vec3 c = (open_(f.rgb) * a.a + a.rgb) * uExpose; c += texture(uBloom, vUv).rgb * uSpill;
  vec2 q = vUv - 0.5; c *= 1.0 - 0.34 * dot(q, q) * 1.6;
  c *= 0.62; c = clamp((c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0);
  // film holds more colour in the middle than in its ends, and its shadows lean to blue
  float l = dot(c, vec3(0.27, 0.62, 0.11)); c = clamp(mix(vec3(l), c, 1.09) + (vec3(-0.004, 0.0, 0.008) * (1.0 - l)), 0.0, 1.0);
  c = mix(12.92 * c, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  // a grain finer than a step of the screen's own, or a clear evening sky comes out in bands
  float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5; o = vec4(c + n / 255.0, 1.0);
}`,eo=5,Mp=(n,t)=>{let e=1,i=0;for(;n>0;n=Math.floor(n/t))e/=t,i+=e*(n%t);return i},Ch=16,N5=.6180339887;class F5{constructor(t){this.renderer=t,this.able=t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float"),this.deep=this.able?Ma:Ai;const e=new ve;e.setAttribute("position",new oe([-1,-1,0,3,-1,0,-1,3,0],3));const i=new L0(new Uint8Array(1),1,1,1),s={uDepth:{value:null},uUnview:{value:new Ae},uLens:{value:new Xt}},a={uHaze:{value:null},uHazy:{value:new Gt},uSkyKept:Ft.uSkyKept,uSkyFar:Ft.uSkyFar,uExpose:{value:1},uScene:{value:null}};i.format=da,i.needsUpdate=!0;const r=(l,c)=>new je({glslVersion:Ve,vertexShader:G_,fragmentShader:l,depthTest:!1,depthWrite:!1,uniforms:c}),o={uTurn:{value:new Xt}};this.p={cloud:r(V_,{...Ft,...s,...o,uVol:{value:i},uSteps:{value:0},uGusts:{value:new Gt}}),keep:r(W_,{...s,...o,uNow:{value:null},uNowAt:{value:null},uOld:{value:null},uOldAt:{value:null},uWas:{value:this.was.lens},uBack:{value:new Ae},uGone:{value:new z},uShare:{value:1},uSoft:{value:1}}),shaft:r(q_,{...Ft,...s,uShafts:{value:0},uShaft:{value:0}}),settle:r($_,{...s,uFrom:{value:null}}),down:r(I5,{...s,...a,uTexel:{value:new Gt},uFirst:{value:0}}),up:r(D5,{uScene:{value:null},uUnder:{value:null},uTexel:{value:new Gt}}),last:r(U5,{...s,...a,uScene:{value:null},uBloom:{value:null},uPlain:{value:0},uSpill:{value:.5}})},this.p.down.uniforms.uScene={value:null},this.quad=new Jt(e,this.p.last),this.quad.frustumCulled=!1}scene=null;haze=[];now=null;kept=[];turn=0;held=0;was={turn:new Ae,lens:new Xt};down=[];up=[];quad;flat=new Tu;deep;able;p;begun=!1;w=0;h=0;key="";q=null;eased={shaft:0};exposure=1;clouds(t,e,i,s){const a=new ps(t,e,e,da);a.wrapS=a.wrapT=pr,a.magFilter=Pe,a.minFilter=pi,a.generateMipmaps=!0,a.needsUpdate=!0,Ft.uCloudMap.value=a;const r=new L0(i,s,s,s);r.format=da,r.wrapS=r.wrapT=r.wrapR=pr,r.minFilter=r.magFilter=Pe,r.needsUpdate=!0,this.p.cloud.uniforms.uVol.value=r,this.held=0}set(t){this.q=t,this.key=""}size(){const t=this.renderer.domElement,e=this.renderer.getPixelRatio(),i=this.q,s=Math.min(1,i.sharp/e),a=Math.max(16,Math.round(t.width*s)),r=Math.max(16,Math.round(t.height*s)),o=`${a} ${r} ${i.msaa} ${i.cloud}`;if(o===this.key)return;this.key=o,this.w=a,this.h=r;for(const d of[this.scene,this.now,...this.kept,...this.haze,...this.down,...this.up])d?.depthTexture?.dispose(),d?.dispose();this.down.length=this.up.length=0;const l=(d,g)=>new Wn(Math.max(1,Math.round(d)),Math.max(1,Math.round(g)),{type:this.deep,depthBuffer:!1,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),c=new gc(a,r,vs);c.minFilter=c.magFilter=Tn,this.scene=new Wn(a,r,{type:this.deep,depthTexture:c,samples:i.msaa,minFilter:Pe,magFilter:Pe,generateMipmaps:!1});const h=(d,g)=>new Wn(Math.max(1,Math.round(d)),Math.max(1,Math.round(g)),{count:2,type:this.deep,depthBuffer:!1,minFilter:Pe,magFilter:Pe,generateMipmaps:!1});this.now=h(a/i.cloud,r/i.cloud),this.kept=[h(2*a/i.cloud,2*r/i.cloud),h(2*a/i.cloud,2*r/i.cloud)],this.held=0,Ft.uSkyIs.value.set(1/a,1/r,0),this.haze=[l(a/6,r/6),l(a/6,r/6)];let u=a/2,f=r/2;for(let d=0;d<eo;d++)this.down.push(l(u,f)),d<eo-1&&this.up.push(l(u,f)),u/=2,f/=2}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.quad,this.flat)}plain(t,e){this.size(),this.held=0,Ft.uSkyIs.value.z=0;const i=this.renderer;i.setRenderTarget(this.scene),i.render(t,e);const s=this.p.last.uniforms;s.uPlain.value=1,s.uScene.value=this.scene.texture,s.uBloom.value=null,s.uDepth.value=null,s.uHaze.value=null,this.pass(this.p.last,null)}render(t,e,i,s=null){this.size();const a=this.renderer,r=this.q,o=this.p,l=!this.begun;this.begun=!0,a.setRenderTarget(this.scene),a.render(t,e);const c=Math.tan(e.fov*Math.PI/360),h=o.cloud.uniforms,u=Ft.uSheets.value,f=l||Ft.uCloudIs.value.z>.01||u.x+u.z+u.w>.01,d=l||r.shafts>0;this.eased.shaft+=((r.shafts>0?1:0)-this.eased.shaft)*(1-Math.exp(-i*2));const g=h.uUnview.value,v=h.uLens.value;if(g.copy(e.matrixWorld).setPosition(0,0,0),v.set(c*e.aspect,c,e.near,e.far),h.uDepth.value=this.scene.depthTexture,f){const y=this.now,[_,S]=this.kept,E=o.keep.uniforms,A=this.turn=(this.turn+1)%(Ch*64);h.uTurn.value.set((Mp(A%Ch+1,2)-.5)/y.width,(Mp(A%Ch+1,3)-.5)/y.height,A*N5%1,0),h.uSteps.value=r.steps,this.pass(o.cloud,y),E.uNow.value=y.textures[0],E.uNowAt.value=y.textures[1],E.uOld.value=_.textures[0],E.uOldAt.value=_.textures[1],E.uBack.value.copy(this.was.turn).transpose(),s&&E.uGone.value.fromArray(s),s||(this.held=0);const b=1/(this.held+1);E.uShare.value=Math.max(b,.045,Math.min(.3,1-Math.exp(-i*3.4))),E.uSoft.value=Math.min(1,b*2),this.pass(o.keep,S),this.kept=[S,_],this.held++,Ft.uSkyKept.value=S.textures[0],Ft.uSkyFar.value=S.textures[1]}else this.held=0;if(Ft.uSkyIs.value.z=this.held?1:0,this.was.turn.copy(g),this.was.lens.copy(v),d){const y=o.shaft.uniforms;y.uShafts.value=r.shafts,y.uShaft.value=this.eased.shaft,this.pass(o.shaft,this.haze[0]),o.settle.uniforms.uFrom.value=this.haze[0].texture,this.pass(o.settle,this.haze[1])}const m=o.last.uniforms;m.uHaze.value=this.haze[1].texture,m.uHazy.value.set(f?1:0,d?1:0),m.uExpose.value=this.exposure;let p=this.scene;const w=o.down.uniforms;for(let y=0;y<eo;y++)w.uFirst.value=y?0:1,w.uScene.value=p.texture,w.uTexel.value.set(1/p.width,1/p.height),this.pass(o.down,this.down[y]),p=this.down[y];const x=o.up.uniforms;for(let y=eo-2;y>=0;y--){const _=y===eo-2?this.down[y+1]:this.up[y+1];x.uScene.value=this.down[y].texture,x.uUnder.value=_.texture,x.uTexel.value.set(.5/_.width,.5/_.height),this.pass(o.up,this.up[y])}m.uPlain.value=0,m.uScene.value=this.scene.texture,m.uBloom.value=this.up[0].texture,m.uSpill.value=.16,this.pass(o.last,null)}get sized(){return[this.w,this.h]}}const Ph=4e3,Us=46,O5=Vt+`
uniform mat4 viewMatrix, projectionMatrix; uniform vec3 uGone, uPast; uniform float uSnow, uWide; in vec3 position; in vec4 at; out vec2 vC; out float vA;
void main() {
  vec3 p = mod(at.xyz * ${Us}.0 - uGone, ${Us}.0) - ${Us/2}.0; if (uSnow > 0.5) p += 0.5 * vec3(sin(uWide + at.w * 40.0), 0.0, cos(uWide * 0.8 + at.w * 70.0));
  vec3 s = uPast * (uSnow > 0.5 ? 0.35 : 1.0); float l = length(s), thin = uSnow > 0.5 ? 0.022 + 0.018 * at.w : 0.007; vec3 way = l > 1e-4 ? s / l : vec3(0, 1, 0), side = normalize(cross(way, p) + 1e-6);
  float d = length(p), w = max(thin, d * 0.0011), long_ = max(l, 2.0 * w); vec3 q = p + side * position.x * w + way * position.y * long_ * 0.5; vC = position.xy;
  // a drop smeared long or drawn wider than it is, is that much fainter
  vA = (uSnow > 0.5 ? 1.0 : 0.75) * thin / w * min(1.0, 0.6 / long_ + 0.25) * (1.0 - smoothstep(${(Us*.3).toFixed(1)}, ${(Us*.5).toFixed(1)}, d)) * smoothstep(0.8, 3.0, d);
  gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.0);
}`,z5=Vt+`in vec2 vC; in float vA; out vec4 o; uniform vec3 uSkyUp, uSunlight; uniform vec4 uHour; uniform float uSnow;
void main() { float a = vA * (1.0 - vC.x * vC.x) * (uSnow > 0.5 ? max(0.0, 1.0 - vC.y * vC.y) : 1.0 - abs(vC.y)); vec3 c = uSkyUp * 2.2 + uSunlight * 0.05 + uHour.y * vec3(1.0, 0.63, 0.29) * 0.06 + uHour.z; o = vec4(c / (1.0 + max(c.r, max(c.g, c.b))), min(a, 1.0)); }`;class B5{mesh;most=Ph;gone=[0,0,0];wide=0;constructor(){const t=new Ws,e=new Float32Array(Ph*4);let i=9;for(let s=0;s<e.length;s++)i=Math.imul(i,1664525)+1013904223>>>0,e[s]=i/4294967296;t.setAttribute("position",new oe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute("at",new kn(e,4)),t.instanceCount=0,this.mesh=new Jt(t,new je({glslVersion:Ve,vertexShader:O5,fragmentShader:z5,transparent:!0,...Bi,depthWrite:!1,side:Ne,uniforms:{...Ft,uGone:{value:new z},uPast:{value:new z},uSnow:{value:0},uWide:{value:0}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}update(t,e,i,s,a){const r=i.snow>i.rain,o=Math.max(i.rain,i.snow)*s;if(this.mesh.geometry.instanceCount=Math.min(Ph,Math.round(this.most*o)),this.mesh.visible=o>.02,!this.mesh.visible)return;const l=r?1.6:8.5,c=this.gone,h=this.mesh.material.uniforms,u=f=>(f%Us+Us)%Us;c[0]=u(c[0]-i.wind*.7*a),c[1]=u(c[1]+l*a),c[2]=u(c[2]-i.wind*.3*a),this.wide=(this.wide+a*1.6)%628,h.uGone.value.set(u(t[0])+c[0],u(t[1])+c[1],u(t[2])+c[2]),h.uSnow.value=r?1:0,h.uWide.value=this.wide,h.uPast.value.set(e[0]-i.wind*.7,e[1]+l,e[2]-i.wind*.3).multiplyScalar(.02)}}const no=16e3,H5=9700;class G5{constructor(t,e){this.sky=e,this.picture=new F5(t),this.shadows=new _5(t),this.bounce=new A5(t,this.picture.able),this.look=xp(.5,this.weather),this.set(this.quality)}picture;shadows;bounce;drops=new B5;night=new L5;bolt=new J3(11);weather=xo("fair");to=xo("fair");hour=15.6;soft=!1;sun={alt:.5,az:4,hour:15};look;shown=null;quality=Is[2];roam=[0,0,0];last=null;low=0;settled=!1;gone=[0,0];vel=[0,0,0];since=null;struck=null;noise(t){this.picture.clouds(t.map,R5,t.vol,C5)}set(t){this.quality=t,this.picture.set(t),this.shadows.set(t.shades,t.shade),this.bounce.set(t.bounce),this.drops.most=t.drops}become(t,e=!1){if(this.real=t==="there",this.real){if(this.skies??=new r5,this.found=!1,!e)return;t="fair"}this.to=xo(t),this.lean=[0,0],this.away=[.9*this.to.wind,.35*this.to.wind],e&&(this.weather={...this.to},this.way=[...this.away])}real=!1;skies=null;here=null;found=!1;new_=0;way=[5.4,2.1];away=[5.4,2.1];lean=[0,0];ask(t,e){this.new_+=e;const i=this.here=this.skies.at(t,performance.now()/1e3);i&&(this.to=i.w,this.away=i.way,this.lean=i.lean,this.found||(this.found=!0,this.new_<1.2&&(this.weather={...i.w},this.way=[...i.way],Ft.uCloudLean.value.set(...i.lean))))}lying=0;fresh(){this.settled=!1}update(t,e,i){const s=t.at,a=this.roam,r=this.last?Le(this.last,s):[0,0,0],o=Math.hypot(r[0],r[2])>4e3,l=this.way;if(this.last={...s},o||!this.settled?this.since=null:this.since&&(this.since[0]+=r[0]-l[0]*i,this.since[1]+=s.alt-a[1],this.since[2]+=r[2]-l[1]*i),!o){a[0]+=r[0],a[2]+=r[2];const _=i>0?1/i:0,S=1-Math.exp(-i*8);for(let E=0;E<3;E++)this.vel[E]+=(Math.max(-900,Math.min(900,r[E]*_))-this.vel[E])*S}a[1]=s.alt,(o||!this.settled)&&(this.new_=0,this.found=!1),this.real&&this.ask(s,i),Z3(this.weather,this.to,i);const c=this.weather,h=1-Math.exp(-i/6),u=Ft.uCloudLean.value;for(const _ of[0,1])l[_]+=(this.away[_]-l[_])*h;u.x+=(this.lean[0]-u.x)*h,u.y+=(this.lean[1]-u.y)*h,!this.settled||o?this.low=e:this.low+=(e-this.low)*(1-Math.exp(-i/12));const f=this.hour===null?null:this.hour;if(f!==null)if(this.shown===null||!this.settled)this.shown=f;else{let _=f-this.shown;_>12&&(_-=24),_<-12&&(_+=24),this.shown=(this.shown+_*(1-Math.exp(-i*1.4))+24)%24}this.sun=f===null?Hl(Date.now(),s.lat,s.lon):vo(this.shown,s.lat,Date.now()),this.settled=!0;const d=Math.max(4600,this.low*.6+3600,c.mid>.02&&c.top<6e3?this.low+c.top+500:0),g=this.low+c.base,v=this.low+c.top,m=1-Math.max(0,Math.min(1,(s.alt-g)/Math.max(200,v-g))),p=this.look=xp(this.sun.alt,this.lying>c.white?{...c,white:this.lying}:c,m,s.alt<d?1:1-Math.min(1,(s.alt-d)/900)),w=Ft;w.uSunAt.value.set(...rp(this.sun)),p.moon?w.uSun.value.set(...rp({alt:.72,az:this.sun.az+2.4})):w.uSun.value.copy(w.uSunAt.value).setY(Math.max(w.uSunAt.value.y,.012)).normalize(),w.uSunlight.value.set(...p.sun),w.uSkyUp.value.set(...p.up),w.uSkyDown.value.set(...p.down),w.uZenith.value.set(...p.zenith),w.uRim.value.set(...p.rim),w.uWarm.value.set(...p.warm),this.bolt.step(c.storm,i,this.soft)&&(this.struck={far:this.bolt.far,az:this.bolt.az}),w.uHour.value.set(p.glow,p.lamps,this.bolt.flash*1.6*(p.moon?.5:1),p.stars),w.uAir.value.set(1+(c.haze-1)*(.25+.75*m),c.fog,c.deep,this.low),w.uGround.value.set(c.wet,c.white),this.gone[0]=(this.gone[0]+l[0]*i)%(no*100),this.gone[1]=(this.gone[1]+l[1]*i)%(no*100),w.uCloudIs.value.set(g,v,Math.abs(u.x)+Math.abs(u.y)>3e-6?Math.max(.011,c.cover):c.cover,c.thick),w.uCloudAt.value.set((a[0]-this.gone[0])/no%1e3,(a[2]-this.gone[1])/no%1e3,1/no,0),w.uCloudKind.value.set(c.tower,c.soft,c.anvil),w.uSheets.value.set(c.mid,c.cells,c.cirrus,c.veil),w.uSheetsAt.value.set(d,H5);const x=1450*390*2;this.picture.p.cloud.uniforms.uGusts.value.set((a[0]-this.gone[0]*1.15)%x,(a[2]-this.gone[1]*1.15)%x);const y=this.sky.material.uniforms;y.uMoon.value=p.moon?Math.min(1,(-.09-this.sun.alt)*12)*(1-Math.min(1,c.cover*m)):0,this.night.update(t,p.lamps,performance.now()/1e3),this.picture.exposure=p.exposure,this.drops.update(this.roam,this.vel,c,s.alt<g+300?1:0,i)}show(t,e,i,s,a,r){const o=new z(0,0,-1).applyQuaternion(e.quaternion);o.y=0,o.normalize();const l=this.look.sun;this.shadows.update(this.roam,o,[...i,...s],a,Math.max(l[0],l[2]),Math.max(0,r)),this.bounce.update(this.roam,[...s,...i],a,r<1300),this.picture.render(t,e,a,this.since),this.since=[0,0,0]}}const V5=Vt+`in vec3 position; uniform mat4 projectionMatrix, viewMatrix; out vec3 vD;
void main() { gl_Position = vec4(position.xy, 1.0, 1.0); vec4 v = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0); vD = transpose(mat3(viewMatrix)) * (v.xyz / v.w); }`,W5=Vt+fn+`in vec3 vD; out vec4 o; uniform float uMoon;
// stars on the faces of a cube, a chance of one to a square
vec3 stars(vec3 d) {
  vec3 a = abs(d); vec2 p = a.x > a.y && a.x > a.z ? d.yz / a.x + 3.0 * sign(d.x) : a.y > a.z ? d.xz / a.y + 9.0 * sign(d.y) : d.xy / a.z + 15.0 * sign(d.z);
  p *= 92.0; vec2 i = floor(p), f = fract(p); float r = h21(i), w = max(length(fwidth(p)), 0.05), s = r > 0.90 ? 1.0 : 0.0; vec2 at = 0.25 + 0.5 * vec2(h21(i + 71.0), h21(i + 137.0));
  float l = pow(h21(i + 211.0), 5.0), big = 0.05 + 0.5 * w; vec3 c = mix(vec3(1.0, 0.82, 0.66), vec3(0.72, 0.84, 1.0), h21(i + 17.0));
  return c * s * (0.10 + 1.5 * l) * exp(-dot(f - at, f - at) / (big * big)) * min(1.0, 0.02 / (w * w)) * (0.85 + 0.15 * sin(uTime * (2.0 + 4.0 * r) + r * 60.0));
}
void main() {
  vec3 d = normalize(vD), c = skyAt(d); float n = airs(d.y);
  // where there is next to no air the brightest stars are there by day too. A camera set for the sun would not catch them: a licence, and a small one
  float out_ = max(uHour.w * (1.0 - smoothstep(3.0, 35.0, n)), 0.30 * (1.0 - smoothstep(0.002, 0.05, n)) * (1.0 - smoothstep(0.5, 0.96, dot(d, uSunAt)))); if (out_ > 0.0) c += stars(d) * out_;
  // the sun is half a degree wide and brighter than all of it together; the moon as wide, and one can look at it
  float lie = smoothstep(-0.03, 0.01, uSunAt.y); c += uSunlight * 9.0 * lie * (1.0 - uMoon) * smoothstep(0.999940, 0.999975, dot(d, uSunAt));
  if (uMoon > 0.0) { float m = dot(d, uSun); vec3 x = normalize(cross(vec3(0, 1, 0), uSun)), y = cross(uSun, x); vec2 q = vec2(dot(d, x), dot(d, y)) * 150.0;
    c += uMoon * (vec3(0.9, 0.92, 0.88) * smoothstep(0.999950, 0.999958, m) * (0.62 + 0.38 * smoothstep(0.30, 0.62, noise(q * 1.7 + 4.0) * 0.6 + noise(q * 4.0) * 0.4)) * 1.5 + vec3(0.30, 0.38, 0.55) * 0.10 * pow(max(m, 0.0), 900.0)); }
  o = film(c);
}`;function q5(){const n=new ve;n.setAttribute("position",new oe([-1,-1,0,3,-1,0,-1,3,0],3));const t=new Jt(n,new je({glslVersion:Ve,vertexShader:V5,fragmentShader:W5,depthWrite:!1,depthFunc:va,uniforms:{...Ft,uMoon:{value:0}}}));return t.frustumCulled=!1,t.renderOrder=1,t}const Wo=`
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
    r *= (0.8 + 0.4 * g) * (1.0 - 0.30 * uGround.x); return snowed(r, look, p.xz) * light(look);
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
  float open_ = mix(mix(0.5, 1.0, smoothstep(0.0, kind < 1.0 ? 5.0 : 26.0, h)), 1.0, uBounceAt.w);
  vec3 lit = snowed(wall, look, vec2(along, h)) * light(look) * open_ + wall * LAMP * uHour.y * 0.75 * exp(-max(h - 3.0, 0.0) / 7.0) * (1.0 - 0.6 * uBounceAt.w);
  vec3 b = reflect(v, look); b.y = abs(b.y) + 0.02;
  float f = kind > 1.5 ? 0.42 + 0.5 * pow(1.0 - abs(dot(v, look)), 4.0) : 0.16 + 0.6 * pow(1.0 - abs(dot(v, look)), 4.0);
  vec3 room = mix(vec3(0.025, 0.03, 0.035), vec3(0.16, 0.14, 0.11), r * r) * (kind > 1.5 ? mix(vec3(1.0), paint * 1.6, 0.6) : vec3(1.0));
  vec3 glass = room + skyAt(normalize(b)) * f * (kind > 1.5 ? mix(vec3(1.0), paint * 1.5, 0.45) : vec3(1.0)) + SUNLIGHT * 2.0 * pow(max(dot(normalize(b), uSun), 0.0), 350.0) * f;
  glass *= mix(0.6, 1.0, open_);
  // after dark somebody is in: a home's rooms one by one, an office's by the floor, some of them left on for the cleaners
  if (uHour.y > 0.01) {
    float on = (kind < 1.0 ? 0.34 : kind < 2.0 ? 0.30 : 0.36) * (0.18 + 1.25 * fract(seed * 17.31) * fract(seed * 5.77 + 0.4) + 0.35 * fract(seed * 3.1)), who = h21(floor(q) + seed * 57.0 + 300.0), whole = h21(vec2(floor(q.y), seed * 991.0)); if (kind > 1.5) who = mix(who, whole, 0.45);
    float lamp = mix(on, step(who, on * uHour.y * 1.05), near), tone = mix(0.5, h21(floor(q) + seed * 23.0 + 700.0), near);
    vec3 c = kind > 1.5 ? mix(vec3(1.0, 0.80, 0.55), vec3(0.80, 0.92, 1.0), step(0.55, fract(seed * 7.7)) * 0.85) : mix(vec3(1.0, 0.56, 0.24), vec3(1.0, 0.76, 0.46), tone);
    // brighter near the ceiling, a sill in shadow
    glass += c * lamp * uHour.y * mix(0.30, 0.30 + 1.0 * tone, near) * mix(1.0, 0.65 + 0.7 * fract(q.y), near);
  }
  return mix(lit, glass, win);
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
`;function ua(n,t){this.x=n,this.y=t}ua.prototype={clone(){return new ua(this.x,this.y)},add(n){return this.clone()._add(n)},sub(n){return this.clone()._sub(n)},multByPoint(n){return this.clone()._multByPoint(n)},divByPoint(n){return this.clone()._divByPoint(n)},mult(n){return this.clone()._mult(n)},div(n){return this.clone()._div(n)},rotate(n){return this.clone()._rotate(n)},rotateAround(n,t){return this.clone()._rotateAround(n,t)},matMult(n){return this.clone()._matMult(n)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(n){return this.x===n.x&&this.y===n.y},dist(n){return Math.sqrt(this.distSqr(n))},distSqr(n){const t=n.x-this.x,e=n.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(n){return Math.atan2(this.y-n.y,this.x-n.x)},angleWith(n){return this.angleWithSep(n.x,n.y)},angleWithSep(n,t){return Math.atan2(this.x*t-this.y*n,this.x*n+this.y*t)},_matMult(n){const t=n[0]*this.x+n[1]*this.y,e=n[2]*this.x+n[3]*this.y;return this.x=t,this.y=e,this},_add(n){return this.x+=n.x,this.y+=n.y,this},_sub(n){return this.x-=n.x,this.y-=n.y,this},_mult(n){return this.x*=n,this.y*=n,this},_div(n){return this.x/=n,this.y/=n,this},_multByPoint(n){return this.x*=n.x,this.y*=n.y,this},_divByPoint(n){return this.x/=n.x,this.y/=n.y,this},_unit(){return this._div(this.mag()),this},_perp(){const n=this.y;return this.y=this.x,this.x=-n,this},_rotate(n){const t=Math.cos(n),e=Math.sin(n),i=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=i,this.y=s,this},_rotateAround(n,t){const e=Math.cos(n),i=Math.sin(n),s=t.x+e*(this.x-t.x)-i*(this.y-t.y),a=t.y+i*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=a,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:ua};ua.convert=function(n){if(n instanceof ua)return n;if(Array.isArray(n))return new ua(+n[0],+n[1]);if(n.x!==void 0&&n.y!==void 0)return new ua(+n.x,+n.y);throw new Error("Expected [x, y] or {x, y} point format")};typeof TextDecoder>"u"||new TextDecoder("utf-8");const $5=14,Ii=16384,Jn=8;class ks{constructor(t){this.city=t;const{ring:e,corner:i}=t;for(let s=0;s+1<e.length;s++){let a=1/0,r=-1/0,o=1/0,l=-1/0;for(let c=e[s];c<e[s+1];c++){const h=i[c*2],u=i[c*2+1];a=Math.min(a,h),r=Math.max(r,h),o=Math.min(o,u),l=Math.max(l,u)}for(let c=Math.floor(o/ks.B);c<=Math.floor(l/ks.B);c++)for(let h=Math.floor(a/ks.B);h<=Math.floor(r/ks.B);h++){const u=(c+64)*256+h+64;let f=this.bins.get(u);f||this.bins.set(u,f=[]),f.push(s)}}}bins=new Map;static B=Ii/64;ringOf(t){const{ring:e,corner:i}=this.city,s=[];for(let a=e[t];a<e[t+1];a++)s.push([i[a*2],i[a*2+1]]);return s}at(t,e,i){for(const s of this.bins.get((Math.floor(e/ks.B)+64)*256+Math.floor(t/ks.B)+64)??[]){if(i>this.city.rows[s*Jn+1]||i<this.city.rows[s*Jn])continue;const{ring:a,corner:r}=this.city;let o=!1;for(let l=a[s],c=a[s+1]-1;l<a[s+1];c=l++){const h=r[l*2],u=r[l*2+1],f=r[c*2],d=r[c*2+1];u>e!=d>e&&t<(f-h)*(e-u)/(d-u)+h&&(o=!o)}if(o)return s}return-1}}const Qt=2**$5,Mo=256,er=8,kh=n=>Math.max(0,Math.min(er-1,Math.floor(n/Ii*er))),g1=1500,v1=260,X5=n=>g1+v1*n,Y5=Vt+ai+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform sampler2D uRows; uniform float uUnit, uFar, uUp;
in vec4 vert; out vec3 vP; out vec3 vW; flat out vec3 vCol; flat out float vKind;
void main() {
  int b = int(vert.w) * 2; ivec2 at = ivec2(b % ${Mo}, b / ${Mo});
  vec4 r0 = texelFetch(uRows, at, 0), r1 = texelFetch(uRows, at + ivec2(1, 0), 0);
  float h = r0.y - r0.x;
  // it goes down into the ground with distance before it is dropped, and comes up out of it when its tile arrives
  vec3 mid = (modelMatrix * vec4(r0.z * uUnit, 0.0, r0.w * uUnit, 1.0)).xyz;
  float d = length(mid.xz), up = uUp * (1.0 - smoothstep(0.82, 1.0, d / min(uFar, ${g1.toFixed(1)} + ${v1.toFixed(1)} * h)));
  float y = vert.z > 0.5 ? mix(r0.x, r0.y, up) + (vert.z - 1.0) * 0.1 * up : r0.x;
  vW = vec3(vert.x * uUnit, y - r1.y, vert.y * uUnit);
  vec3 p = (modelMatrix * vec4(vW.x, y, vW.z, 1.0)).xyz;
  p = bend(p); vP = p; vCol = mod(floor(r1.x / vec3(65536.0, 256.0, 1.0)), 256.0) / 255.0; vKind = r1.w;
  gl_Position = up > 0.004 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,j5=Vt+fn+Wo+`
in vec3 vP; in vec3 vW; flat in vec3 vCol; flat in float vKind; out vec4 o;
void main() {
  vec3 dx = dFdx(vP), dy = dFdy(vP), n = normalize(cross(dx, dy)); if (dot(n, vP) > 0.0) n = -n;
  vec3 look = n;
  if (n.y > 0.98) look = n = vec3(0.0, 1.0, 0.0); else if (n.y > 0.3) n = vec3(0.0, 1.0, 0.0); else look = n = normalize(vec3(n.x, 0.0, n.z) + 1e-6);
  stand(vP, look); float px = length(vP) * 0.0011 + 0.5 * max(length(dx), length(dy)) * 0.5;
  // from far off its lit rooms and the street at its foot are in the same pixel as its roof
  o = film(air(facade(vW, n, look, normalize(vP), vCol, vKind, px) + LAMP * uHour.y * 0.018 * smoothstep(1200.0, 6000.0, length(vP)), vP));
}`;class K5{constructor(t,e,i=5600){this.jobs=t,this.regions=e,this.far=i}group=new hn;tiles=new Map;asking=0;wanting=0;buildings=0;triangles=0;bytes=0;onTile=()=>{};update(t,e,i){this.wanting=0,this.triangles=0;const s=[];for(const[a,r]of[[t.at,this.far],[i,this.far*.7]]){const o=sn(a.lon),l=Qe(a.lat),c=r/t.k;for(let h=Math.max(0,Math.floor((l-c)*Qt));h<=Math.min(Qt-1,Math.floor((l+c)*Qt));h++)for(let u=Math.floor((o-c)*Qt);u<=Math.floor((o+c)*Qt);u++){const f=(u%Qt+Qt)%Qt,d=`${f}/${h}`;let g=this.tiles.get(d);const v=lr*Math.cos(bn((h+.5)/Qt)*Math.PI/180)/Qt;g??={x:f,y:h,key:d,city:null,plans:null,mesh:null,rows:null,own:new Map,bins:[],first:null,reach:new Float32Array(0),born:0,unit:v/Ii,width:v,failed:0,asked:!1,dist:0,hidden:new Set},g.dist=this.distance(g,t),!(g.dist>this.far&&a===t.at)&&(this.tiles.set(d,g),g.city||(this.wanting++,!g.asked&&e>g.failed&&!s.includes(g)&&s.push(g)))}}s.sort((a,r)=>a.dist-r.dist);for(const a of s){if(this.asking>=4)break;this.load(a,e)}for(const a of this.tiles.values()){if(a.dist=this.distance(a,t),!a.asked&&a.dist>this.far+a.width*1.6){this.drop(a);continue}const r=a.mesh;if(!r||!a.city)continue;a.born||(a.born=e);let o=0,l=a.reach.length;for(;o<l;){const f=o+l>>1;a.reach[f]>a.dist?o=f+1:l=f}const c=o?a.city.ends[o-1]:0;if(r.visible=c>0&&a.dist<this.far,!r.visible)continue;r.geometry.setDrawRange(0,c),this.triangles+=c/3,t.place(r,{mx:a.x/Qt,my:a.y/Qt,alt:0,k:a.width*Qt});const h=r.material.uniforms,u=Math.min(1,(e-a.born)/1.4);h.uFar.value=Ft.uCity.value=this.far,h.uUp.value=u*u*(3-2*u)}}distance(t,e){const i=e.k/Qt,s=qn((t.x+.5)/Qt-e.mx)*e.k,a=((t.y+.5)/Qt-e.my)*e.k;return Math.hypot(Math.max(0,Math.abs(s)-i/2),Math.max(0,Math.abs(a)-i/2))}async load(t,e){t.asked=!0,this.asking++;try{const i=await this.regions(t.x/Qt,t.y/Qt,(t.x+1)/Qt,(t.y+1)/Qt),s=(await this.jobs.ask({do:"city",x:t.x,y:t.y,regions:i})).city;t.city=s,t.plans=new ks(s),t.first=s.rows.slice(),s.own.forEach((a,r)=>{const o=t.own.get(a);o?o.push(r):t.own.set(a,[r])}),t.bins=Array.from({length:er*er},()=>[]);for(const[a,r]of t.own)t.bins[kh(s.rows[r[0]*Jn+3])*er+kh(s.rows[r[0]*Jn+2])].push(a);if(t.reach=Float32Array.from(s.ids,(a,r)=>X5(s.rows[r*Jn+1]-s.rows[r*Jn])),s.ids.length){const a=new ve,r=Math.max(1,Math.ceil(s.ids.length*2/Mo)),o=new Float32Array(Mo*r*4);o.set(s.rows),s.rows=o,a.setAttribute("vert",new ie(s.vert,4)),a.setIndex(new ie(s.idx,1));let l=1/0,c=-1/0;for(let h=0;h<s.ids.length;h++)l=Math.min(l,s.rows[h*Jn]),c=Math.max(c,s.rows[h*Jn+1]);a.boundingSphere=new _a(new z(t.width/2,(l+c)/2,t.width/2),Math.hypot(t.width*.8,(c-l)/2+20)),t.rows=new ps(o,Mo,r,mi,Oi),t.rows.needsUpdate=!0,t.mesh=new Jt(a,new je({glslVersion:Ve,vertexShader:Y5,fragmentShader:j5,uniforms:{...Ft,uRows:{value:t.rows},uUnit:{value:t.unit},uFar:{value:this.far},uUp:{value:0}}})),t.mesh.visible=!1,this.group.add(t.mesh),this.buildings+=s.ids.length,this.bytes+=s.vert.byteLength+s.idx.byteLength+o.byteLength}this.onTile(t.key)}catch(i){t.failed=e+5,console.warn(`city ${t.key}:`,i.message)}finally{t.asked=!1,this.asking--}}drop(t){t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),t.rows.dispose(),this.buildings-=t.city.ids.length,this.bytes-=t.city.vert.byteLength+t.city.idx.byteLength+t.city.rows.byteLength),this.tiles.delete(t.key)}ready(t){return!!this.tiles.get(this.keyOf(t))?.city}keyOf(t){return`${Math.floor(sn(t.lon)*Qt)}/${Math.floor(Qe(t.lat)*Qt)}`}at(t){const e=sn(t.lon)*Qt,i=Qe(t.lat)*Qt,s=Math.floor(e),a=Math.floor(i),r=e-s,o=i-a,l=.06;for(const c of o<l?[0,-1]:o>1-l?[0,1]:[0])for(const h of r<l?[0,-1]:r>1-l?[0,1]:[0]){const u=this.tiles.get(`${((s+h)%Qt+Qt)%Qt}/${a+c}`),f=u?.plans?.at((r-h)*Ii,(o-c)*Ii,t.alt)??-1;if(f>=0)return{tile:u.key,id:u.city.own[f]}}return null}blocks(t,e,i,s){const a=[];for(let r=Math.floor(e*Qt);r<=Math.floor(s*Qt);r++)for(let o=Math.floor(t*Qt);o<=Math.floor(i*Qt);o++){const l=this.tiles.get(`${(o%Qt+Qt)%Qt}/${r}`),c=l?.city;if(!l||!c)continue;const h=(u,f)=>kh((u*Qt-f)*Ii);for(let u=h(e,r);u<=h(s,r);u++)for(let f=h(t,o);f<=h(i,o);f++)for(const d of l.bins[u*er+f]){const g=l.own.get(d),v=g[0]*Jn,m=(l.x+c.rows[v+2]/Ii)/Qt,p=(l.y+c.rows[v+3]/Ii)/Qt;if(m<t||m>=i||p<e||p>=s)continue;const w=Math.min(...g.map(y=>c.base[y])),x=g.map(y=>({ring:l.plans.ringOf(y).map(([_,S])=>[(l.x+_/Ii)/Qt,(l.y+S/Ii)/Qt]),foot:c.rows[y*Jn],top:c.rows[y*Jn+1]})).filter(y=>y.top>w+1&&y.top>y.foot);x.length&&a.push({id:`${l.key}#${d}`,parts:x,ground:w})}}return a}paint(t,e){const i=this.tiles.get(t),s=i?.own.get(e)?.[0];if(!i?.city||s===void 0)return null;const a=i.city.rows,r=s*Jn,o=a[r+4];return{col:[(o>>16)/255,(o>>8&255)/255,(o&255)/255],kind:a[r+7],x:i.x/Qt,y:i.y/Qt,unit:i.width*Qt,base:a[r+5]}}write(t,e,i){const s=t.city;for(const a of t.own.get(e)??[]){const r=a*Jn,[o,l]=i(t.first[r],t.first[r+1],s.base[a]);s.rows[r]=o,s.rows[r+1]=l}t.rows&&(t.rows.needsUpdate=!0)}hide(t,e){const i=this.tiles.get(t);i?.city&&(i.hidden.add(e),this.write(i,e,(s,a,r)=>[r-40,r-40]))}cut(t,e,i){const s=this.tiles.get(t);s?.city&&(s.hidden.delete(e),this.write(s,e,(a,r,o)=>i<o+1||i<=a?[o-40,o-40]:[a,Math.min(r,i)]))}isHidden(t,e){return!!this.tiles.get(t)?.hidden.has(e)}static geo(t,e,i){return{lon:_i(t),lat:bn(e),alt:i}}}const ru=256,Vl=(n,t,e)=>{let i=Math.imul(n,1597334677)^Math.imul(t,-482951495)^Math.imul(e,668265263);return i=Math.imul(i^i>>>15,-2048144777),i=Math.imul(i^i>>>13,-1028477379),((i^i>>>16)>>>0)/4294967296},yr=(n,t)=>(n%t+t)%t;function _p(n,t,e,i){const s=Math.floor(n),a=Math.floor(t),r=n-s,o=t-a,l=r*r*r*(r*(r*6-15)+10),c=o*o*o*(o*(o*6-15)+10),h=(u,f)=>Vl(yr(s+u,e),yr(a+f,e),i);return(h(0,0)*(1-l)+h(1,0)*l)*(1-c)+(h(0,1)*(1-l)+h(1,1)*l)*c}function bp(n,t,e,i){const s=Math.floor(n),a=Math.floor(t);let r=9;for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++){const c=yr(s+l,e),h=yr(a+o,e),u=s+l+.1+.8*Vl(c,h,i)-n,f=a+o+.1+.8*Vl(c,h,i+1)-t,d=.45+.55*Vl(c,h,i+2);r=Math.min(r,Math.hypot(u,f)/d)}return Math.max(0,1-r)}function Z5(){const n=ru,t=new Float32Array(n*n),e=new Uint8Array(n*n*4),i=new Float32Array(n*n),s=new Float32Array(n*n);for(let u=0;u<n;u++)for(let f=0;f<n;f++){const d=f/n,g=u/n;let v=0,m=1,p=0,w=1;for(const x of[5,11,23,47,95]){const y=1-Math.abs(2*_p(d*x+.3,g*x+.7,x,x)-1),_=y*y*w;v+=_*m,w=Math.min(1,.35+1.1*y),m*=.52}m=.5;for(const x of[4,9,19,41,83])p+=m*_p(d*x,g*x,x,x+200),m*=.62;t[u*n+f]=v,i[u*n+f]=p,s[u*n+f]=Math.max(bp(d*19,g*19,19,7),.75*bp(d*37,g*37,37,17))}const a=u=>{let f=0,d=0;for(const g of u)f+=g;f/=u.length;for(const g of u)d+=(g-f)**2;return[f,Math.sqrt(d/u.length)]},[r,o]=a(i),[l,c]=a(s),h=u=>Math.max(0,Math.min(255,Math.round(u)));for(let u=0;u<n;u++)for(let f=0;f<n;f++){const d=u*n+f,g=(v,m)=>t[yr(u+m,n)*n+yr(f+v,n)];e[d*4]=h(128+(g(1,0)-g(-1,0))*330),e[d*4+1]=h(128+(g(0,1)-g(0,-1))*330),e[d*4+2]=h(128+(i[d]-r)/o*46),e[d*4+3]=h(128+(s[d]-l)/c*46)}return e}const x1={spruce:{h:17,r:2.7,y:"fall",c:3033648},fir:{h:34,r:4,y:"fall",c:2902572},pine:{h:18,r:3.1,y:"fall",c:4612154},ponderosa:{h:24,r:3.5,y:"fall",c:5005880},larch:{h:18,r:2.7,y:"fall",c:7176256},birch:{h:14,r:2.6,y:"fall",c:7178818},aspen:{h:15,r:2.3,y:"fall",c:7639626},oak:{h:14,r:5,y:"fall",c:5073711},beech:{h:21,r:4.4,y:"fall",c:5403700},cypress:{h:14,r:1.2,y:"fall",c:2834472},stonepine:{h:14,r:4.8,y:"fall",c:4678970},olive:{h:5.5,r:2.7,y:"fall",c:7766876},acacia:{h:8,r:5.2,y:"fall",c:7306303},baobab:{h:15,r:5.4,y:"fall",c:6845500},jungle:{h:25,r:4.8,y:"fall",c:3495978},emergent:{h:43,r:9,y:"fall",c:4154160},junglepalm:{h:15,r:3.4,y:"fall",c:5075508},datepalm:{h:13,r:3.6,y:"fall",c:6650440},mangrove:{h:8,r:3.6,y:"fall",c:4153134},eucalypt:{h:19,r:4.2,y:"fall",c:6846284},saguaro:{h:8,r:1.1,y:"fall",c:5795912},joshua:{h:5.5,r:2.2,y:"fall",c:7107656},juniper:{h:4.6,r:2.1,y:"fall",c:5004346},krummholz:{h:1.9,r:2.2,y:"flat",c:3426607},baldcypress:{h:21,r:3.2,y:"fall",c:6123584},bamboo:{h:10,r:2.4,y:"fall",c:7178810},treefern:{h:6,r:2.8,y:"fall",c:4943918},thorn:{h:4.6,r:2.4,y:"fall",c:7041092},snag:{h:10,r:.9,y:"fall",c:8747628},sage:{h:1.1,r:.9,y:"flat",c:8751728},creosote:{h:1.8,r:1.1,y:"flat",c:6713404},shrub:{h:2.4,r:1.6,y:"flat",c:5071668},ocotillo:{h:4,r:1.3,y:"flat",c:7043652},cholla:{h:1.6,r:.8,y:"flat",c:9869922},agave:{h:1,r:.8,y:"flat",c:8031340},fern:{h:.9,r:.9,y:"flat",c:5537850},palmetto:{h:1.6,r:1.3,y:"flat",c:6258242},heather:{h:.5,r:.8,y:"flat",c:7232092},spinifex:{h:.9,r:.9,y:"flat",c:10525274},vine:{h:1.7,r:1,y:"flat",c:6258744},boulder:{h:1.5,r:1.3,y:"kick",c:9275002},slab:{h:2.2,r:1.9,y:"kick",c:9732974},scree:{h:.7,r:1.6,y:"kick",c:9077624},termite:{h:2.6,r:.9,y:"kick",c:10119748},log:{h:.6,r:2.6,y:"kick",c:7628634},tuft:{h:.6,r:.45,y:"flat",c:9211984},tallgrass:{h:1.3,r:.6,y:"flat",c:10130770},reeds:{h:2.3,r:.6,y:"flat",c:8358474},flowers:{h:.45,r:.45,y:"flat",c:8228936},wheat:{h:.9,r:.8,y:"flat",c:12626016},corn:{h:2.4,r:.7,y:"flat",c:7178812},rice:{h:.8,r:.7,y:"flat",c:8823626}},ra=Object.keys(x1);Object.fromEntries(ra.map((n,t)=>[n,t]));const J5="What grows: RESOLVE Ecoregions 2017, CC BY 4.0",Q5=0,Ha=1,Lh=2,Sp=3,Al=4,On=5,tS={spruce:Ha,fir:Ha,pine:Ha,ponderosa:Ha,larch:Ha,baldcypress:Ha,junglepalm:Lh,datepalm:Lh,treefern:Lh,cypress:Sp,saguaro:Sp,acacia:Al,stonepine:Al,baobab:Al,emergent:Al,juniper:On,joshua:On,krummholz:On,sage:On,creosote:On,shrub:On,ocotillo:On,cholla:On,agave:On,palmetto:On,heather:On,mangrove:On,bamboo:On,spinifex:On},eS=new Set(["larch","birch","aspen","oak","beech","baldcypress"]),nS=n=>{const t=n/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},iS=`
// its leaves' colour, and how wide it is to its height
const vec4 PLANT[${ra.length}] = vec4[${ra.length}](${ra.map(n=>{const t=x1[n];return`vec4(${[16,8,0].map(e=>(nS(t.c>>e&255)*.72).toFixed(4)).join(", ")}, ${(t.r/t.h).toFixed(3)})`}).join(", ")});
// its form, and 8 more if it is bare in winter
const int FORM[${ra.length}] = int[${ra.length}](${ra.map(n=>(tS[n]??Q5)+(eS.has(n)?8:0)).join(", ")});
`;function sS(n,t){const e=(t+(n<0?6:0))%12,i=Math.abs(n),s=Math.max(0,Math.min(1,(i-29)/9)),a=Math.max(0,Math.min(1,(48-i)/20)),r=(h,u,f)=>Math.max(0,Math.min(1,(h-u)/(f-u))),o=9+a,l=4.4-a,c=e>7?r(e,o+.9,o+1.8):1-r(e,l-.6,l+.3);return[s*(e>7?r(e,o,o+.8):e<l?1:0),s*c]}const aS=1,Ep=2,Tp=3,rS=4,Ih=5,oS=10,Ap=13,ou=32,Dh=40,y1=64,Uh=3.3,lS=[[.2,.2,.18],[.235,.225,.205],[.072,.118,.034],[.05,.07,.026],[.33,.3,.26],[.06,.15,.038],[.055,.135,.125],[.52,.44,.31],[.27,.205,.14],[.088,.088,.092],[.17,.15,.135],[.26,.235,.2],[.24,.22,.2],[.012,.05,.07],[.3,.16,.1],[.3,.265,.21]],cS=[.066,.067,.071],hS=[.31,.3,.28],Rp=16,Nh=n=>`vec3(${n.map(t=>t.toFixed(4)).join(", ")})`,w1=`
const vec3 KINDS[16] = vec3[16](${lS.map(Nh).join(", ")});
const vec3 ASPHALT = ${Nh(cS)}, WALK = ${Nh(hS)};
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
  float hd = float(lanes) * ${(Uh/2).toFixed(2)}, lane = (a + hd) / ${Uh.toFixed(1)}, soft = 1.0 - smoothstep(0.4, 2.0, px);
  if (abs(a) < hd) c *= 1.0 + soft * (0.10 * cos((lane - 0.5) * 12.566) - 0.02);
  if (px > 1.6) return c;
  float white = 0.0, gold = 0.0, i = floor(lane + 0.5), x = (lane - i) * ${Uh.toFixed(1)}, fade = 1.0 - smoothstep(0.7, 1.6, px);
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
`,nr=1024,lo=512,as=4,M1=`
struct Land { vec3 c; vec3 n; float plant, wood, stone, white, a, b, e; };
// a colour out of the photograph as the ground's own, and what it says the ground is
vec3 tones(vec3 c, float steep, float h, inout Land l) {
  float lum = dot(c, vec3(0.3, 0.55, 0.15)), top = max(c.r, max(c.g, c.b)), low = min(c.r, min(c.g, c.b)), sat = (top - low) / (top + 0.02);
  // here and there a picture has a pixel no ground ever was, blue and green as a neon sign: a bright roof the satellite's colours were not laid square on
  if (h > 2.0) { float odd = smoothstep(0.45, 0.70, sat) * smoothstep(0.06, 0.16, lum) * (1.0 - smoothstep(0.5, 0.75, c.r / (max(c.g, c.b) + 0.001))); c = mix(c, vec3(lum), odd); }
  // a desert is brighter than the camera's red goes: what it lost is told from the other two
  c.r += (max(c.r, min(1.6, c.g * pow(c.g / max(c.b, 0.02), 0.45))) - c.r) * smoothstep(0.80, 0.98, c.r);
  l.white = smoothstep(0.36, 0.56, low) * (1.0 - smoothstep(0.16, 0.32, sat)); l.plant = smoothstep(-0.03, 0.10, (c.g * 1.025 - max(c.r, c.b)) / (top + 0.01)) * (1.0 - l.white); l.wood = l.plant * (1.0 - smoothstep(0.035, 0.085, lum)); l.stone = (1.0 - l.plant * (1.0 - 0.75 * steep)) * (1.0 - l.white);
  // a satellite's picture is developed to be looked at: what is dry in it is twice as yellow as it is
  { float t = max(c.r, max(c.g, c.b)), k = (t - min(c.r, min(c.g, c.b))) / (t + 0.001); c = mix(vec3(t), c, mix(1.0, min(1.0, (0.20 + 0.42 * k) / max(k, 0.01)), 1.0 - l.plant)) * mix(vec3(1.0), vec3(0.84, 0.86, 0.74), smoothstep(0.35, 0.8, k) * (1.0 - l.plant)); }
  // bare rock is grey unless its country is red; leaves are not as yellow as a satellite's picture of them
  float red = smoothstep(1.7, 2.8, c.r / max(c.b, 0.01)); c = mix(c, lum * mix(vec3(1.03, 1.0, 0.94), c / max(lum, 0.003), 0.30 + 0.65 * red), l.stone * (0.30 + 0.55 * steep)); c = mix(c, lum * vec3(0.80, 1.18, 0.62), 0.55 * l.plant);
  return c;
}
`,lu=14,Te=2**lu,rs=32,uS=2300,fS=900,Ga=1e3,Ps=1100,_1=`
uniform float uFront;
// leave: how near a thing is to where it is seen last
float grown(vec3 at, float rank, float near, float far, out float leave) {
  float d = length(at), to = near + (far - near) * pow(1.0 - rank, 2.2); leave = d / to;
  // where streets have only just come they come up a few at a time, over a second and more, and not as a front
  float g = clamp((to - d) / (0.28 * to + 25.0), 0.0, 1.0) * clamp((uFront - length(at.xz) - 900.0 * rank) / 500.0, 0.0, 1.0);
  float b = g - 1.0; return g <= 0.0 ? 0.0 : 1.0 + 2.3 * b * b * b + 1.3 * b * b;
}`,Fh=Vt+ai+_1+iS+M1+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uFar, uTime, uTint, uWide; uniform vec2 uLeaves; uniform sampler2D uMap; uniform vec3 uMapAt, uTone;
in vec3 position; in vec4 at; in vec4 how; out vec3 vP, vN, vQ; flat out vec4 vHow; flat out vec3 vLeaves; out float vLeaf;
void main() {
  vec3 o = (modelMatrix * vec4(at.xyz, 1.0)).xyz; int id = int(how.z * 255.0 + 0.5), form = FORM[id] & 7; vec4 its = PLANT[id]; float leave, g = grown(o, how.x, 420.0, uFar * (form == 5 ? 0.6 : 1.0), leave), h = at.w, seed = how.w, d = length(o), R = h * its.w * (0.88 + 0.26 * seed);
  // position: x the way round, y how far up the crown, z whether it is crown or trunk
  float a = position.x * 6.28318 + seed * 9.0, u = position.y, r, y; vec2 c = vec2(cos(a), sin(a)); vec3 n;
  float wide = 1.0 + 0.3 * smoothstep(400.0, 1800.0, d), lump = 1.0 + 0.26 * sin(a * 2.0 + seed * 40.0 + u * 5.0) * sin(u * 7.0 + seed * 20.0), s = sqrt(max(0.0, 1.0 - (2.0 * u - 1.0) * (2.0 * u - 1.0)));
  if (position.z < 0.5) { r = form == 5 ? 0.0 : h * (form == 2 ? 0.018 : 0.026) * (1.25 - 0.5 * u); y = u * h * (form == 2 ? 0.9 : form == 4 ? 0.8 : 0.45); n = vec3(c.x, 0.0, c.y); }
  else if (form == 0) { r = R * pow(s, 0.8) * lump * (1.12 - 0.3 * u) * wide; y = h * (0.24 + 0.76 * u); n = normalize(vec3(c.x * s, 1.7 * u - 0.62, c.y * s) + 1e-4); }
  else if (form == 1) { r = R * pow(1.0 - u, 0.86) * (1.0 + 0.24 * sin(u * 26.0 + a)) * wide; y = h * (0.09 + 0.91 * u); n = normalize(vec3(c.x, 0.42, c.y)); }
  else if (form == 2) { s = sin(u * 3.14159); r = R * s * (0.42 + 0.58 * abs(cos(a * 2.5))) * 1.15; y = h * (0.80 + 0.17 * u + 0.05 * (1.0 - s)); n = normalize(vec3(c.x * 0.5, u - 0.2, c.y * 0.5)); }
  else if (form == 3) { r = R * pow(s, 0.5) * (1.0 - 0.45 * u) * (1.0 + 0.10 * sin(a * 6.0)); y = h * (0.03 + 0.97 * u); n = normalize(vec3(c.x, 0.9 * u - 0.2, c.y)); }
  else if (form == 4) { r = R * pow(s, 0.6) * (1.0 - 0.25 * u) * lump * wide; y = h * (0.70 + 0.30 * u); n = normalize(vec3(c.x * s * 0.6, 1.8 * u - 0.5, c.y * s * 0.6) + 1e-4); }
  else { r = R * pow(s, 0.7) * lump * (1.1 - 0.3 * u); y = h * (0.92 * u - 0.02); n = normalize(vec3(c.x * s, 1.5 * u - 0.4, c.y * s) + 1e-4); }
  // leaves: this one's own green, turned, then none
  float sheds = (FORM[id] & 8) != 0 ? 1.0 : 0.0, soon = clamp(uLeaves.x * 1.7 - 0.7 * how.y, 0.0, 1.0) * sheds, down = clamp(uLeaves.y * 1.6 - 0.6 * seed, 0.0, 1.0) * sheds;
  vLeaves = mix(vec3(dot(its.rgb, vec3(0.3, 0.55, 0.15))), its.rgb, 0.80) * (0.52 + 0.80 * how.y) * mix(vec3(1.0), vec3(1.35, 1.10, 0.9), step(0.94, seed)); vLeaves = mix(vLeaves, mix(vec3(0.20, 0.105, 0.020), vec3(0.17, 0.045, 0.016), smoothstep(0.55, 0.95, how.y)), soon); vLeaves = mix(vLeaves, vec3(0.074, 0.069, 0.064), down);
  // It stands in the photograph, and is what the photograph's colour there is made of: half that where the picture shows leaves, and wholly by the time it goes,
  // lit then as the ground is, so that a wood does not begin at a line but comes up out of the picture of it
  if (uTint > 0.0) {
    Land l; vec3 pic = tones(textureLod(uMap, uMapAt.xy + at.xz / uWide * uMapAt.z, max(0.0, log2(24.0 / uWide * uMapAt.z * float(textureSize(uMap, 0).x)))).rgb * uTone, 0.0, 50.0, l); float lum = dot(pic, vec3(0.3, 0.55, 0.15)); pic = max(mix(vec3(lum), pic, 1.16), 0.0) * (1.0 - 0.52 * smoothstep(0.10, 0.60, lum));
    float gone = smoothstep(0.35, 1.0, leave); vLeaves = mix(vLeaves, pic * mix(1.25, 1.0, gone), uTint * max(0.5 * l.plant, gone)); n = normalize(mix(n, vec3(0.0, 1.0, 0.0), 0.75 * gone));
  }
  float sway = 0.012 * h * u * u * sin(uTime * 1.3 + seed * 30.0 + o.x * 0.02);
  vec3 q = vec3(c.x * r + sway, y, c.y * r) * g; vQ = vec3(c.x * r, y, c.y * r) + seed * 60.0; vLeaf = position.z; vHow = vec4(form == 2 ? 1.0 : 0.0, down, seed, h);
  vec3 p = bend(o + q); vP = p; vN = n; gl_Position = g > 0.0 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,Cp=Vt+fn+`
in vec3 vP, vN, vQ; flat in vec4 vHow; flat in vec3 vLeaves; in float vLeaf; out vec4 o;
void main() {
  float d = length(vP), fine = 1.0 - smoothstep(120.0, 420.0, d); vec3 n = normalize(vN), v = vP / d, c; stand(vP, vec3(n.x * 0.4, 0.8, n.z * 0.4));
  if (vLeaf < 0.5) c = vec3(0.085, 0.065, 0.048) * light(n);
  else {
    float a = noise(vQ.xz * 1.1 + vQ.y * 0.9), b = noise(vQ.xy * 2.7 + vQ.z * 1.9), leaf = mix(0.5, a * 0.6 + b * 0.4, 0.35 + 0.65 * fine);
    // its edge is leaves, not a line
    if (fine > 0.02 && vHow.x < 0.5 && (abs(dot(n, v)) < 0.42 * fine && b < 0.52 || b < 0.56 * vHow.y * fine)) discard;
    c = vLeaves;
    c *= 0.55 + 0.95 * leaf;
    n = normalize(n + (vec3(a, b, noise(vQ.zy * 1.6)) - 0.5) * 0.9);
    float through = pow(max(dot(v, uSun), 0.0), 3.0) * 0.8, wrap = max(dot(n, uSun) * 0.72 + 0.28, 0.0);
    c = c * (SUNLIGHT * wrap + mix(uSkyDown * vec3(0.55, 0.62, 0.5), uSkyUp, n.y * 0.5 + 0.5) * skyOn + thrown) + c * vec3(0.64, 0.70, 0.30) * SUNLIGHT * through; c = snowed(c, vec3(n.x, n.y * 0.75 + 0.02, n.z), vQ.xz);
  }
  o = film(air(c, vP));
}`,Oh=Vt+ai+_1+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
in vec3 position, normal; in vec4 at; in vec4 how; out vec3 vP, vN, vQ; flat out vec4 vHow;
void main() {
  vec3 o = (modelMatrix * vec4(at.xyz, 1.0)).xyz; float leave, g = grown(o, how.x, 420.0, ${Ps.toFixed(1)}, leave), c = cos(at.w), s = sin(at.w), kind = floor(how.z * 255.0 + 0.5);
  vec3 q = position; if (kind > 0.5 && kind < 1.5) q *= vec3(1.25, 1.45, 1.08); q *= 0.94 + 0.12 * how.w;
  vec3 p = bend(o + vec3(q.x * c - q.z * s, q.y, q.x * s + q.z * c) * g); vP = p; vQ = position; vHow = vec4(how.y, kind, how.w, how.x); vN = vec3(normal.x * c - normal.z * s, normal.y, normal.x * s + normal.z * c);
  gl_Position = g > 0.0 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,zh=Vt+fn+`
in vec3 vP, vN, vQ; flat in vec4 vHow; out vec4 o;
void main() {
  vec3 n = normalize(vN), v = normalize(vP); float h = vHow.x; stand(vP, n);
  vec3 c = vHow.y > 1.5 ? vec3(0.72, 0.42, 0.02) : h < 0.24 ? vec3(0.62) : h < 0.46 ? vec3(0.018, 0.019, 0.022) : h < 0.64 ? vec3(0.17, 0.175, 0.18) : h < 0.76 ? vec3(0.36, 0.37, 0.38) : h < 0.85 ? vec3(0.03, 0.07, 0.20) : h < 0.94 ? vec3(0.30, 0.025, 0.02) : vec3(0.05, 0.12, 0.07);
  bool glass = vQ.y > 0.95 && abs(vN.y) < 0.6; vec3 b = reflect(v, n); b.y = abs(b.y) + 0.03; float f = 0.05 + 0.6 * pow(1.0 - abs(dot(n, v)), 4.0);
  if (glass) c = vec3(0.02, 0.025, 0.03);
  c = c * light(n) + skyAt(normalize(b)) * (glass ? f + 0.12 : f) + SUNLIGHT * 1.6 * pow(max(dot(normalize(b), uSun), 0.0), 90.0) * 0.6;
  if (vQ.y < 0.42) c *= 0.35;
  // lamps, when it is dark enough for them: white ahead, red behind
  if (uHour.y > 0.01 && vHow.w < 2.0 && vQ.y > 0.45 && vQ.y < 0.8 && abs(vQ.z) > 0.42 && abs(vQ.x) > 2.2) c += (vQ.x > 0.0 ? vec3(1.0, 0.93, 0.80) * 9.0 : vec3(1.0, 0.03, 0.01) * 2.6) * uHour.y;
  o = film(air(c, vP));
}`,Pp=Vt+ai+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uFront, uFar; in vec3 position; in vec4 road; out vec3 vP, vW; out vec3 vA; flat out int vCode;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float up = clamp((uFront - length(p.xz)) / 500.0, 0.0, 1.0) * (1.0 - smoothstep(0.84, 0.99, length(p) / uFar)); up = up * up * (3.0 - 2.0 * up);
  p.y -= (1.0 - up) * 70.0; p = bend(p); vP = p; vW = position; vA = road.xyw; vCode = int(road.z + 0.5);
  gl_Position = up > 0.0 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,kp=Vt+fn+Wo+w1+`
in vec3 vP, vW, vA; flat in int vCode; out vec4 o;
void main() {
  vec3 dx = dFdx(vP), dy = dFdy(vP), n = normalize(cross(dx, dy) + 1e-9); if (dot(n, vP) > 0.0) n = -n; float px = max(length(dx), length(dy)); vec3 c; stand(vP, n);
  if (vCode >= ${y1}) { c = painted(asphalt(vW.xz, px), vA.x, vA.z, vA.y, vCode, px); }
  else if (vCode == ${ou}) c = rails(vec3(0.15, 0.135, 0.12), vA.x, vA.y, px);
  else { float fine = 1.0 - smoothstep(0.2, 1.4, px); c = vec3(0.29, 0.28, 0.265) * (0.86 + 0.22 * noise(vec2(vA.y * 0.12, vW.y * 0.3)) + 0.16 * fine * (noise(vec2(vA.y * 1.4, vW.y * 2.0)) - 0.5)); c *= 1.0 - 0.3 * fine * band(vA.y / 12.0, 0.0, 0.02, px / 12.0); }
  // its lamps, what they come to between them
  o = film(air(c * (light(n) + LAMP * uHour.y * 3.2 * max(n.y, 0.0)), vP));
}`;function Lp(n,t){const e=[],i=[],s=(r,o)=>{for(let l=0;l+1<o;l++)for(let c=0;c<n;c++){const h=r+l*(n+1)+c,u=h+n+1;i.push(h,u,h+1,h+1,u,u+1)}};for(const[r,o]of[[1,t],[0,2]]){const l=e.length/3;for(let c=0;c<o;c++)for(let h=0;h<=n;h++)e.push(h/n,c/(o-1),r);s(l,o)}const a=new ve;return a.setAttribute("position",new oe(e,3)),a.setIndex(i),a}function dS(){const n=[],t=[],e=[],i=(a,r,o,l,c,h=a,u=r,f=c)=>{const d=[[a,o,-c],[r,o,-c],[r,o,c],[a,o,c],[h,l,-f],[u,l,-f],[u,l,f],[h,l,f]];for(const[g,v,m,p,w]of[[4,7,6,5,[0,1,0]],[0,4,5,1,[0,0,-1]],[2,6,7,3,[0,0,1]],[1,5,6,2,[1,0,0]],[3,7,4,0,[-1,0,0]]]){const x=n.length/3;for(const y of[g,v,m,p])n.push(...d[y]),t.push(...w);e.push(x,x+1,x+2,x,x+2,x+3)}};i(-2.25,2.25,.22,.92,.9),i(-1.7,.95,.92,1.46,.84,-1.2,.3,.7);const s=new ve;return s.setAttribute("position",new oe(n,3)),s.setAttribute("normal",new oe(t,3)),s.setIndex(e),s}const pS=[[-11,49.5,2,61],[122,24,146,46],[112,-44,180,-10],[68,5,90,36],[16,-35,41,-15],[97,1,106,21],[29,-12,42,5]];class mS{constructor(t,e){this.jobs=t,this.regions=e,this.none=new ps(new Uint8Array(4),1,1),this.none.needsUpdate=!0,this.carAt.setUsage(mr),this.carHow.setUsage(mr),this.cars=new Jt(this.instanced(this.car,this.carAt,this.carHow),this.material(Oh,zh,{value:1e9})),this.cars.frustumCulled=!1,this.group.add(this.cars)}group=new hn;none;gold={value:1};picture=null;was=0;reach={value:2800};tiles=new Map;near=Lp(8,7);far=Lp(5,5);car=dS();cars;carAt=new kn(new Float32Array(Ga*4),4);carHow=new kn(new Uint8Array(Ga*4),4,!0);asking=0;left=!1;cabs=!1;wanting=0;bytes=0;moving=0;ms=[];plenty=1;material(t,e,i,s=$i){return new je({glslVersion:Ve,vertexShader:t,fragmentShader:e,side:s,uniforms:{...Ft,uFront:i,uFar:this.reach,uGold:this.gold}})}tone_=new z;instanced(t,e,i){const s=new Ws;s.index=t.index;for(const a of Object.keys(t.attributes))s.setAttribute(a,t.getAttribute(a));return s.setAttribute("at",e),s.setAttribute("how",i),s.instanceCount=0,s}distance(t,e){const i=e.k/Te,s=qn((t.x+.5)/Te-e.mx)*e.k,a=((t.y+.5)/Te-e.my)*e.k;return Math.hypot(Math.max(0,Math.abs(s)-i/2),Math.max(0,Math.abs(a)-i/2))}update(t,e,i,s){const a=Math.max(0,Math.min(.1,e-this.was));this.was=e,this.wanting=0;const r=this.reach.value,o=[],{lon:l,lat:c}=t.at;if(this.gold.value=l<-30?1:0,this.left=pS.some(([h,u,f,d])=>l>h&&l<f&&c>u&&c<d),this.cabs=l>-74.05&&l<-73.85&&c>40.68&&c<40.9,s<uS&&s>-500)for(const[h,u]of[[t.at,r],[i,r*.5]]){const f=sn(h.lon),d=Qe(h.lat),g=u/t.k;for(let v=Math.max(0,Math.floor((d-g)*Te));v<=Math.min(Te-1,Math.floor((d+g)*Te));v++)for(let m=Math.floor((f-g)*Te);m<=Math.floor((f+g)*Te);m++){const p=(m%Te+Te)%Te,w=`${p}/${v}`;let x=this.tiles.get(w);if(!x){if(x={x:p,y:v,key:w,width:lr*Math.cos(bn((v+.5)/Te)*Math.PI/180)/Te,s:null,field:null,mean:null,deck:null,chunks:[],bins:new Map,born:0,dist:0,asked:!1,failed:0,tint:0,mats:[],bytes:0,lines:[],front:{value:0},low:0,high:0},x.dist=this.distance(x,t),h===t.at&&x.dist>r)continue;this.tiles.set(w,x)}x.s||(this.wanting++,!x.asked&&e>x.failed&&!o.includes(x)&&o.push(x))}}o.sort((h,u)=>this.distance(h,t)-this.distance(u,t));for(const h of o){if(this.asking>=2)break;this.load(h,e)}for(const h of this.tiles.values()){if(h.dist=this.distance(h,t),!h.asked&&h.dist>r+h.width){this.drop(h);continue}if(!h.s)continue;h.born||(h.born=e),h.front.value=Math.max(0,h.dist-100)+(e-h.born)*fS;const u=h.mats[0].uniforms,f=this.picture?.(lu,h.x,h.y)??null;if(f){u.uMap.value=f.tex,u.uMapAt.value.set(...f.at);const p=u.uTone.value;h.tint?p.lerp(this.tone_.set(...f.tone),1-Math.exp(-a/.5)):p.set(...f.tone),h.tint=Math.min(1,h.tint+.01+a)}else h.tint=0,u.uMap.value=this.none;u.uTint.value=h.tint;const d={mx:h.x/Te,my:h.y/Te,alt:0,k:h.width*Te};h.deck&&(h.deck.visible=h.dist<r,t.place(h.deck,d));const g=qn(d.mx-t.mx)*t.k,v=(d.my-t.my)*t.k,m=h.width/as/2;for(const p of h.chunks){const w=Math.hypot(Math.max(0,Math.abs(g+p.x)-m),Math.max(0,s-40),Math.max(0,Math.abs(v+p.z)-m));if(p.trees){const x=this.count(p.ranks,w,420,r);if(p.trees.visible=x>0,x){const y=p.trees.geometry,_=w<500?this.near:this.far;y.index!==_.index&&(y.index=_.index,y.setAttribute("position",_.getAttribute("position"))),y.instanceCount=x,t.place(p.trees,d)}}if(p.cars){const x=this.count(p.carRanks,w,420,Ps);p.cars.visible=x>0,x&&(p.cars.geometry.instanceCount=x,t.place(p.cars,d))}}}this.drive(t,e,s)}count(t,e,i,s){if(e>=s)return 0;const a=(e<=i?1:1-((e-i)/(s-i))**(1/2.2))*255*this.plenty;let r=0,o=t.length;for(;r<o;){const l=r+o>>1;t[l]<=a?r=l+1:o=l}return r}drive(t,e,i){let s=0;const a=this.carAt.array,r=this.carHow.array;if(i<Ps)for(const o of this.tiles.values()){if(!o.s||o.dist>Ps||s>=Ga)continue;const l=qn(o.x/Te-t.mx)*t.k,c=(o.y/Te-t.my)*t.k,h=t.k/(o.width*Te);for(let u=0;u<o.lines.length&&s<Ga;u++){const{r:f,s:d,box:g}=o.lines[u],v=f.p,m=d.length,p=d[m-1],w=Math.floor(p/f.gap);if(!w)continue;const x=Math.max(0,g[0]*h+l,-(g[2]*h+l)),y=Math.max(0,g[1]*h+c,-(g[3]*h+c)),_=x*x+y*y+i*i;if(_>Ps*Ps)continue;const S=_<=420*420?255:255*(1-((Math.sqrt(_)-420)/(Ps-420))**(1/2.2)),E=p/w;for(let A=0;A<f.lanes&&s<Ga;A++){const b=(A+.5)*3.3-f.hd,M=!f.one&&(f.lanes===1?!1:b<0!==this.left),T=e*f.v*(.85+.3*((u*7+A*13)%10/10))*(M?-1:1)+u*37.3+A*11.9,C=Math.floor(T/E),I=T-C*E;for(let N=0;N<w&&s<Ga;N++){const H=((N-C)%w+w)%w,F=(Math.imul(H+1,2654435761)^Math.imul(u+3,1597334677)^Math.imul(A+5,951274213))>>>0,U=F>>>8&255;if(U>S||(F&255)>235-60*(1-this.plenty))continue;const O=I+N*E;let Y=1,J=m-1;for(;Y<J;){const Mt=Y+J>>1;d[Mt]<O?Y=Mt+1:J=Mt}const tt=Math.max(.01,d[Y]-d[Y-1]),it=Math.min(1,(O-d[Y-1])/tt),nt=Y*3-3,ut=(v[nt+3]-v[nt])/tt,mt=(v[nt+5]-v[nt+2])/tt,X=(v[nt]+(v[nt+3]-v[nt])*it-mt*b)*h+l,Z=(v[nt+2]+(v[nt+5]-v[nt+2])*it+ut*b)*h+c,ft=420+(Ps-420)*(1-U/255)**2.2;if(X*X+Z*Z+i*i>ft*ft)continue;const Lt=Math.min(1,Math.min(O,p-O)/14);a[s*4]=X,a[s*4+1]=v[nt+1]+(v[nt+4]-v[nt+1])*it-t.alt+.05-(1-Lt)*2.2,a[s*4+2]=Z,a[s*4+3]=Math.atan2(mt,ut)+(M?Math.PI:0),r[s*4]=U,r[s*4+1]=F>>>15&255,r[s*4+2]=this.cabs&&(F>>>23&7)<3?2:(F>>>26)%8===0?1:0,r[s*4+3]=F>>>3&255,s++}}}}this.moving=s,this.cars.geometry.instanceCount=s,this.cars.visible=s>0,s&&(this.carAt.needsUpdate=this.carHow.needsUpdate=!0)}async load(t,e){t.asked=!0,this.asking++;let i=0;try{const s=await this.jobs.ask({do:"street",x:t.x,y:t.y,regions:await this.regions(t.x/Te,t.y/Te,(t.x+1)/Te,(t.y+1)/Te)}),a=s.street;this.ms.push(s.ms??0),t.field=new ps(a.field,nr,nr),t.field.needsUpdate=!0,t.mean=new ps(a.mean,lo,lo),t.mean.generateMipmaps=!0,t.mean.minFilter=pi,t.mean.magFilter=Pe,t.mean.anisotropy=4,t.mean.needsUpdate=!0;for(const h of[t.field,t.mean])h.onUpdate=()=>{h.image={data:null,width:h.image.width,height:h.image.height},h.onUpdate=null};i+=nr*nr*4+Math.round(lo*lo*16/3);const r=this.material(Fh,Cp,t.front,Ne),o=this.material(Oh,zh,t.front),l=this.material(Pp,kp,t.front,Ne);if(t.mats=[r,o,l],Object.assign(r.uniforms,{uMap:{value:this.none},uMapAt:{value:new z(0,0,1)},uTone:{value:new z(1,1,1)},uTint:{value:0},uWide:{value:t.width}}),a.deck){const h=new ve;h.setAttribute("position",new ie(a.deck.pos,3)),h.setAttribute("road",new ie(a.deck.road,4)),h.setIndex(new ie(a.deck.idx,1)),h.computeBoundingSphere(),h.boundingSphere.radius+=80,t.deck=new Jt(h,l),this.group.add(t.deck),i+=a.deck.pos.byteLength+a.deck.road.byteLength+a.deck.idx.byteLength,t.low=1/0,t.high=-1/0;for(let u=0;u<a.spans.length;u+=7){const f=a.spans,d=f[u+6],g=v=>Math.max(0,Math.min(rs-1,Math.floor(v/t.width*rs)));t.low=Math.min(t.low,f[u+1],f[u+4]),t.high=Math.max(t.high,f[u+1],f[u+4]);for(let v=g(Math.min(f[u+2],f[u+5])-d);v<=g(Math.max(f[u+2],f[u+5])+d);v++)for(let m=g(Math.min(f[u],f[u+3])-d);m<=g(Math.max(f[u],f[u+3])+d);m++){const p=t.bins.get(v*rs+m);p?p.push(u):t.bins.set(v*rs+m,[u])}}}const c=(h,u,f,d)=>{const g=u?h.ends[u-1]:0,v=h.ends[u];if(v<=g)return[null,new Uint8Array(0)];const m=h.at.slice(g*4,v*4),p=h.how.slice(g*4,v*4),w=this.instanced(f,new kn(m,4),new kn(p,4,!0));let x=1/0,y=-1/0;for(let E=1;E<m.length;E+=4)x=Math.min(x,m[E]),y=Math.max(y,m[E]);const _=t.width/as;w.boundingSphere=new _a(new z((u%as+.5)*_,(x+y)/2+6,(Math.floor(u/as)+.5)*_),Math.hypot(_*.71,(y-x)/2+16)+12);const S=new Jt(w,d);return S.visible=!1,this.group.add(S),i+=m.byteLength+p.byteLength,[S,Uint8Array.from({length:v-g},(E,A)=>p[A*4])]};for(let h=0;h<as*as;h++){const[u,f]=c(a.trees,h,this.far,r),[d,g]=c(a.parked,h,this.car,o),v=t.width/as;t.chunks.push({trees:u,cars:d,ranks:f,carRanks:g,x:(h%as+.5)*v,z:(Math.floor(h/as)+.5)*v})}t.lines=a.runs.map(h=>{const u=h.p.length/3,f=new Float32Array(u),d=[1/0,1/0,-1/0,-1/0];for(let g=0;g<u;g++){const v=h.p[g*3],m=h.p[g*3+2];g&&(f[g]=f[g-1]+Math.hypot(v-h.p[g*3-3],m-h.p[g*3-1])),d[0]=Math.min(d[0],v),d[1]=Math.min(d[1],m),d[2]=Math.max(d[2],v),d[3]=Math.max(d[3],m)}return{r:h,s:f,box:d}}),a.field=a.mean=new Uint8Array(0),a.trees=a.parked={at:new Float32Array(0),how:new Uint8Array(0),ends:new Uint32Array(0)},a.deck=null,t.s=a,t.bytes=i,this.bytes+=i}catch(s){t.failed=e+6,console.warn(`street ${t.key}:`,s.message)}finally{t.asked=!1,this.asking--}}drop(t){for(const e of[t.deck,...t.chunks.flatMap(i=>[i.trees,i.cars])])if(e)if(this.group.remove(e),e===t.deck)e.geometry.dispose();else{const i=e.geometry;for(const s of Object.keys(i.attributes))s!=="at"&&s!=="how"&&i.deleteAttribute(s);i.index=null,i.dispose()}this.bytes-=t.bytes,t.field?.dispose(),t.mean?.dispose();for(const e of t.mats)e.dispose();this.tiles.delete(t.key)}of(t,e,i){const s=2**(t-lu),a=this.tiles.get(`${Math.floor(e/s)}/${Math.floor(i/s)}`);return a?.s&&a.field?{field:a.field,mean:a.mean,at:[e/s%1,i/s%1,1/s],front:a.front.value}:null}at(t){const e=sn(t.lon)*Te,i=Qe(t.lat)*Te,s=this.tiles.get(`${Math.floor(e)}/${Math.floor(i)}`);if(!s?.s||!s.deck||t.alt>s.high+1.2||t.alt<s.low-2)return!1;const a=(e-s.x)*s.width,r=(i-s.y)*s.width,o=s.s.spans;for(const l of s.bins.get(Math.min(rs-1,Math.floor(r/s.width*rs))*rs+Math.min(rs-1,Math.floor(a/s.width*rs)))??[]){const c=o[l+3]-o[l],h=o[l+5]-o[l+2],u=Math.max(0,Math.min(1,((a-o[l])*c+(r-o[l+2])*h)/Math.max(.01,c*c+h*h)));if(Math.hypot(a-o[l]-c*u,r-o[l+2]-h*u)<o[l+6]&&Math.abs(o[l+1]+(o[l+4]-o[l+1])*u-.3-t.alt)<1.2)return!0}return!1}ready(t){return!!this.tiles.get(`${Math.floor(sn(t.lon)*Te)}/${Math.floor(Qe(t.lat)*Te)}`)?.s}get count_(){let t=0;for(const e of this.tiles.values())e.s&&t++;return{tiles:t,bytes:this.bytes,moving:this.moving}}warm(){const t=new kn(new Float32Array([0,0,-50,5]),4),e=new kn(new Uint8Array(4),4,!0),i=(a,r,o)=>{const l=this.instanced(a,t,e);return l.instanceCount=1,new Jt(l,this.material(r,o,{value:1e9},r===Fh?Ne:$i))},s=new ve;return s.setAttribute("position",new oe([0,0,-50,1,0,-50,0,1,-50],3)),s.setAttribute("road",new oe(new Float32Array(12),4)),[i(this.near,Fh,Cp),i(this.car,Oh,zh),new Jt(s,this.material(Pp,kp,{value:1e9},Ne))]}}const _n=32,cu=64,_o=cu+2;function gS(){const n=_n+1,t=[];for(let e=0;e<_n;e++)t.push(e);for(let e=0;e<_n;e++)t.push(e*n+_n);for(let e=_n;e>0;e--)t.push(_n*n+e);for(let e=_n;e>0;e--)t.push(e*n);return t}function vS(){const n=_n+1,t=[],e=gS();for(let i=0;i<_n;i++)for(let s=0;s<_n;s++){const a=i*n+s,r=a+1,o=a+n,l=o+1;t.push(a,o,r,r,o,l)}return e.forEach((i,s)=>{const a=e[(s+1)%e.length],r=n*n+s,o=n*n+(s+1)%e.length;t.push(i,a,r,a,o,r)}),Uint16Array.from(t)}function Ip(n,t,e){const i=_n+1,s=Math.max(0,Math.min(_n-1e-6,t*_n)),a=Math.max(0,Math.min(_n-1e-6,e*_n)),r=Math.floor(s),o=Math.floor(a),l=s-r,c=a-o,h=o*i+r;return l+c<=1?n[h]+(n[h+1]-n[h])*l+(n[h+i]-n[h])*c:n[h+i+1]+(n[h+i]-n[h+i+1])*(1-l)+(n[h+1]-n[h+i+1])*(1-c)}const Va=6,Dp=16,Bh=1.9,Up=24576,Np=.7,Fp=4,Wa=(n,t,e)=>n*2**34+t*2**17+e,xS=Vt+ai+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uWidth, uEyeSplit, uFresh; uniform vec4 uCoarse; uniform vec3 uTone[4], uToneUp[4];
in vec4 vert; in vec2 slope; out vec3 vP; out vec2 vUv; out vec2 vSlope; out float vMorph; out float vH; out vec3 vTone, vToneUp;
void main() {
  vec3 p = (modelMatrix * vec4(vert.x * uWidth, 0.0, vert.y * uWidth, 1.0)).xyz;
  float d = length(vec3(p.x, p.y + vert.z, p.z));
  vec2 k = vert.xy; vTone = mix(mix(uTone[0], uTone[1], k.x), mix(uTone[2], uTone[3], k.x), k.y); vToneUp = mix(mix(uToneUp[0], uToneUp[1], k.x), mix(uToneUp[2], uToneUp[3], k.x), k.y);
  vMorph = max(max(smoothstep(0.58, 0.98, d / uEyeSplit), uFresh), mix(mix(uCoarse.x, uCoarse.y, k.x), mix(uCoarse.z, uCoarse.w, k.x), k.y));
  vH = mix(vert.z, vert.w, vMorph); p.y += vH;
  // the skirt is the rim's own ground hung down: it says the rim's height, or a sea has a line of land round every tile of it
  if (gl_VertexID >= ${(_n+1)**2}) vH += max(6.0, uWidth * 0.03);
  p = bend(p); vP = p; vUv = vert.xy; vSlope = slope;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,yS=Vt+fn+Wo+w1+M1+`
uniform sampler2D uField, uMean; uniform vec4 uStreetAt; uniform float uFront, uStreetFar;
uniform float uCity; uniform sampler2D uNight, uWaters; uniform vec4 uNightAt, uWatersAt; uniform sampler2D uMap, uUp; uniform vec4 uMapAt, uUpAt; uniform vec2 uCorner; uniform float uSpan; uniform sampler2D uRelief, uReliefUp; uniform vec3 uReliefAt; uniform vec4 uLine; uniform float uSide;
in vec3 vP; in vec2 vUv; in vec2 vSlope; in float vMorph; in float vH; in vec3 vTone, vToneUp; out vec4 o;
// a kind of ground, up close: grass is mown or not, paving is laid
vec3 kindOf(int k, vec2 w, float px) {
  vec3 c = KINDS[k]; float fine = 1.0 - smoothstep(0.2, 0.9, px), mid = 1.0 - smoothstep(1.0, 5.0, px);
  if (k == ${Ep} || k == ${Tp} || k == ${Ih}) { c *= 1.0 + mid * 0.5 * (noise(w * 0.16) - 0.5) + fine * 0.6 * (noise(w * 2.3) - 0.5); if (k == ${Ih}) c *= 1.0 + 0.16 * mid * (step(0.5, fract(w.x / 11.0)) - 0.5); }
  else if (k == ${aS} || k == ${rS}) c *= 1.0 + mid * 0.42 * (h21(floor(w / 13.0)) - 0.5) + mid * 0.24 * (noise(w * 0.21) - 0.5) + fine * 0.18 * (noise(w * 2.9) - 0.5);
  else c *= 1.0 + mid * 0.3 * (noise(w * 0.2) - 0.5) + fine * 0.3 * (noise(w * 1.9) - 0.5);
  return c;
}
// Ground nobody has built on. The photograph says what colour it is, a pixel to ten metres or to thirty; what it is made of is told from that colour, from how
// it leans and how it lies, and drawn from one small picture (grain.ts) at three sizes, each gone before it could shimmer.
Land wild(vec3 c, vec3 n, vec2 w, float h, float hollow) {
  Land l; float steep = 1.0 - smoothstep(0.64, 0.86, n.y); c = tones(c, steep, h, l);
  vec4 A = texture(uGrain, w / 96.0) * 2.0 - 1.0, B = texture(uGrain, w.yx * vec2(1.0, -1.0) / 768.0) * 2.0 - 1.0, E = texture(uGrain, -w / 6144.0) * 2.0 - 1.0; l.a = A.b; l.b = B.b; l.e = E.b;
  vec2 lean = (A.rg * 0.55 + B.gr * vec2(1.0, -1.0) * 0.75 - E.rg * 0.75) * (l.stone * (0.30 + 0.55 * steep) + 0.42 * l.wood + 0.07 * l.plant + 0.10 * l.white);
  float dark = l.stone * (0.24 + 0.10 * steep) + l.plant * 0.20 + l.white * 0.05; c *= max(0.2, 1.0 + dark * (0.8 * A.b + B.b + 0.8 * E.b) + (0.75 * l.wood + 0.16 * (1.0 - l.white)) * A.a * 0.7 + 0.16 * l.stone * B.a);
  if (steep > 0.01 && l.stone > 0.01) {
    // beds of rock lie level and are cut across by a cliff
    vec2 x = abs(n.zx) / (abs(n.x) + abs(n.z) + 1e-4); vec2 p = vec2(w.x / 1536.0, h / 210.0), q = vec2(w.y / 1536.0 + 0.37, h / 210.0); vec2 dx = vec2(length(dFdx(w)), 0.0) / 1536.0, dy = vec2(0.0, length(vec2(dFdx(h), dFdy(h)))) / 210.0;
    vec4 S = (textureGrad(uGrain, p, dx, dy) * x.x + textureGrad(uGrain, q, dx, dy) * x.y) * 2.0 - 1.0, T = (textureGrad(uGrain, p * vec2(9.0, 5.0), dx * 9.0, dy * 5.0) * x.x + textureGrad(uGrain, q * vec2(9.0, 5.0), dx * 9.0, dy * 5.0) * x.y) * 2.0 - 1.0; float k = steep * l.stone;
    c *= max(0.25, 1.0 + k * (0.24 * S.b + 0.20 * T.b)); lean += k * 0.34 * (S.rg + T.rg); n.y = max(0.02, n.y + k * 0.22 * (S.g + T.g));
  }
  c *= 1.0 - 0.55 * clamp(hollow, 0.0, 0.8) + 0.30 * clamp(-hollow, 0.0, 0.7);
  l.c = c; l.n = normalize(n - vec3(lean.x, 0.0, lean.y)); return l;
}
// the streets of a tile at a point of it: what they make of the photograph's colour, and whether it is water
// pull is what brings what was laid there to the light the photograph has there: whole from far off, so that there the one is the other, a little near by
vec3 street(vec3 photo, vec2 uv, vec2 w, float px, vec3 pull, inout float water, inout float lamp, out float made) {
  vec4 far = texture(uMean, uv); far.rgb /= max(far.a, 0.004); vec3 hue = mix(photo, far.rgb * far.rgb, far.a), c = mix(photo, far.rgb * far.rgb * pull, far.a);
  // from far off a street's lamps are what they come to, wherever it is paved
  // but a square is not lit as a street is, and grass and water are not at all
  lamp = far.a * 0.27 * (1.0 - smoothstep(-0.02, 0.03, max(hue.g * 1.02, hue.b) - max(hue.r, min(hue.g, hue.b) * 1.02))) * (1.0 - 0.82 * smoothstep(0.17, 0.27, hue.r));
  float near = 1.0 - smoothstep(1.2, 3.6, px); made = far.a; { vec3 e = far.rgb * far.rgb - vec3(0.012, 0.050, 0.070); water = far.a * (1.0 - smoothstep(0.0004, 0.002, dot(e, e))); }
  if (near <= 0.0) return c; float laid = 0.0; float lit = 0.0;
  vec2 q = uv * ${nr}.0 - 0.5; ivec2 b = ivec2(floor(q)); vec2 f = q - vec2(b); int at = (f.x > 0.5 ? 1 : 0) + (f.y > 0.5 ? 2 : 0);
  ivec4 t[4]; float share[4];
  for (int i = 0; i < 4; i++) { ivec2 o = ivec2(i & 1, i >> 1); t[i] = ivec4(texelFetch(uField, clamp(b + o, ivec2(0), ivec2(${nr-1})), 0) * 255.0 + 0.5); share[i] = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y); }
  // the kerb lies between texels; what is along and across is the nearest's, helped by those that speak of the same road
  float edge = 0.0, wet = 0.0, a = 0.0, s = 0.0, sum = 0.0; vec3 g = vec3(0.0); ivec4 m = t[at];
  for (int i = 0; i < 4; i++) {
    int k = t[i].w; edge += share[i] * float(t[i].x);
    bool grown = k == 0 || k == ${Ep} || k == ${Tp} || k == ${Ih};
    g += share[i] * (k == 0 ? photo : grown ? photo * kindOf(k, w, px) / KINDS[k] : k >= ${Dh} ? pull * WALK * (1.0 + 0.16 * (1.0 - smoothstep(0.3, 1.4, px)) * (h21(floor(w / 1.5)) - 0.5)) : (k == ${Ap} ? vec3(1.0) : pull) * kindOf(k == ${ou} ? ${oS} : k, w, px)); wet += k == ${Ap} ? share[i] : 0.0; laid += grown ? 0.0 : share[i];
    int along = t[i].z - m.z; along += along > 128 ? -256 : along < -128 ? 256 : 0;
    if (k == m.w && abs(t[i].y - m.y) < 28 && abs(along) < 28) { a += share[i] * float(t[i].y); s += share[i] * float(m.z + along); sum += share[i]; }
  }
  edge = edge / 8.0 - ${Rp}.0; a = a / max(sum, 0.01) / 8.0 - ${Rp}.0; s = s / max(sum, 0.01) / 8.0;
  if (m.w >= ${Dh}) {
    vec3 r = asphalt(w, px) * pull;
    if (m.w >= ${y1}) r = painted(r, a, abs(a) - edge, s, m.w, px); else r = crossing(r, a, s, px);
    float on = clamp(0.5 - edge / max(px, 0.12), 0.0, 1.0), kerb = stroke(edge - 0.1, 0.12, px) * (1.0 - smoothstep(0.4, 1.4, px));
    g = mix(g, r, on); g = mix(g, vec3(0.42, 0.41, 0.39) * pull, kerb * 0.6);
  } else if (m.w == ${ou}) g = rails(g, a, s, px);
  if (uHour.y > 0.01 && m.w >= ${Dh}) {
    // a lamp every thirty-two metres on one kerb, and between them on the other: a pool of light under each
    float hw = abs(a) - edge, far_ = min(s, 32.0 - s), mid_ = abs(s - 16.0), l = a + hw - 0.5, r = a - hw + 0.5;
    lit = exp(-(far_ * far_ + l * l) / 62.0) + exp(-(mid_ * mid_ + r * r) / 62.0); lit = lit * 1.15 + 0.10 * exp(-max(edge, 0.0) / 6.0);
  }
  made = mix(made, laid, near); lamp = mix(lamp, lit, near); water = mix(water, wet, near);
  return mix(c, g, near);
}
// The lamps of a town from a distance: one to a square of the ground, its side doubling as a pixel grows so that there are never too many to draw. Each is no
// smaller than a pixel, and as much dimmer as it is bigger, and stands for all that its square would hold: the mean is 1 from any distance. Left as bright
// as they were near by, they gave thirty times their light by the time they ran together, and Paris wore a gold band where its streets ended (2026-12-29)
// a pixel lies long on ground seen aslant: x and y are what one covers either way, so that a lamp is round on the screen and not a dash on the ground
float glitter(vec2 w, float a, vec2 x, vec2 y, out vec2 g) {
  g = floor(w / a); vec2 at = (w / a - g - 0.25 - 0.5 * vec2(h21(g + 31.0), h21(g + 67.0))) * a; float r = h21(g + 91.0);
  float m = 6.8 + 0.7 * (x.x * x.x + y.x * y.x), n = 6.8 + 0.7 * (x.y * x.y + y.y * y.y), k = 0.7 * (x.x * x.y + y.x * y.y), D = max(m * n - k * k, 1.0);
  return a * a / (3.1416 * sqrt(D)) * exp(-(n * at.x * at.x - 2.0 * k * at.x * at.y + m * at.y * at.y) / D) * r * r * r * 4.0;
}
// and its streets, a crooked net of small ones and a wide one of avenues: lines no thinner than a pixel, that come to 1 as well
float line_(vec2 w, vec2 to, float every, vec2 x, vec2 y) { float px = length(vec2(dot(x, to), dot(y, to))), h = min(max(6.0, 0.6 * px), every * 0.5), d = abs(fract(dot(w, to) / every) - 0.5) * every; return (1.0 - smoothstep(h * 0.5, h * 1.5, d)) * every / (2.0 * h); }
float webbed(vec2 w, vec2 x, vec2 y) {
  // each quarter has its own way of lying
  vec2 q = floor(w / 700.0 + 0.9 * vec2(noise(w * 0.0021), noise(w * 0.0021 + 40.0))); float a = 6.2832 * h21(q + 3.0), b = 0.55 + 0.35 * h21(q + 8.0); vec2 u = vec2(cos(a), sin(a)), v = vec2(-u.y, u.x);
  vec2 big = w + 1500.0 * vec2(noise(w * 0.00031 + 9.0), noise(w * 0.00031 + 70.0)); vec2 k = w + 60.0 * vec2(noise(w * 0.004), noise(w * 0.004 + 20.0));
  float small = 0.5 * (line_(k, u, 105.0, x, y) + line_(k, v, 190.0 * b, x, y)), wide = 0.5 * (line_(big, vec2(0.90, 0.44), 1700.0, x, y) + line_(big, vec2(-0.30, 0.95), 2300.0, x, y));
  return (0.78 * small + 0.22 * min(wide, 14.0)) * (0.35 + 1.3 * noise(w * 0.0021 + 3.0));
}
// A picture, and where its pixels are bigger than the screen's, a smooth surface through them: four looks at it weighed as a spline, or they are so many squares
vec3 pict(sampler2D t, vec2 uv) {
  vec2 n = vec2(textureSize(t, 0)), p = uv * n; vec3 c = texture(t, uv).rgb; float big = 1.0 - smoothstep(0.30, 0.75, max(length(dFdx(p)), length(dFdy(p)))); if (big <= 0.0) return c;
  p -= 0.5; vec2 f = fract(p), i = p - f, e = 1.0 - f, w0 = e * e * e / 6.0, w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0, w3 = f * f * f / 6.0, g0 = w0 + w1, g1 = 1.0 - g0, a = (i - 0.5 + w1 / g0) / n, b = (i + 1.5 + w3 / g1) / n;
  return mix(c, (textureLod(t, a, 0.0).rgb * g0.x + textureLod(t, vec2(b.x, a.y), 0.0).rgb * g1.x) * g0.y + (textureLod(t, vec2(a.x, b.y), 0.0).rgb * g0.x + textureLod(t, b, 0.0).rgb * g1.x) * g1.y, big);
}
void main() {
  vec3 c = mix(pict(uMap, uMapAt.xy + vUv * uMapAt.zw) * vTone, pict(uUp, uUpAt.xy + vUv * uUpAt.zw) * vToneUp, vMorph);
  vec3 n = normalize(vec3(-vSlope.x, 1.0, -vSlope.y)); float d = length(vP), made = 0.0; vec2 rv = (vUv * ${cu}.0 + 1.0) / ${_o}.0;
  // the light's own shape of the ground, finer than the mesh. Where it is all but level a byte is too coarse for it, and the mesh's will do
  vec4 rf = mix(texture(uRelief, rv), texture(uReliefUp, (uReliefAt.xy + vUv * uReliefAt.z) * ${cu/_o} + ${1/_o}), vMorph); vec2 rs = (rf.rg * 255.0 - 127.5) / 127.0; n = normalize(mix(n, vec3(rs.x, sqrt(max(1.0 - dot(rs, rs), 0.01)), rs.y), smoothstep(0.03, 0.10, length(rs)))); float hollow = rf.b * 2.0 - 1.0;
  vec2 w = uCorner + vUv * uSpan; float px = max(length(dFdx(w)), length(dFdy(w))), town = 0.0, water = 0.0, lamp = 0.0; stand(vP, n);
  vec3 bare = c, n0 = n; Land l = wild(c, n, w, vH, hollow); c = l.c;
  if (uStreetAt.w > 0.5) {
    // it spreads out from under the eye, and goes again before its tile does
    float lie = length(vP.xz); town = smoothstep(0.0, 1500.0, uFront - lie + 150.0 * (noise(w * 0.012) - 0.5)) * (1.0 - smoothstep(0.22, 0.97, d / uStreetFar));
    if (town > 0.0) {
      // What the map draws is the photograph with more to it, and not another country. Grass and woods keep the picture's own colour; what is laid is brought to the
      // light that the picture has there over some forty metres, whole from far off, a little near by, where asphalt is asphalt. So there is no line where it begins
      vec2 at = uStreetAt.xy + vUv * uStreetAt.z; float blur = 42.0 / uSpan; vec4 mean = textureLod(uMean, at, max(0.0, log2(blur * uStreetAt.z * ${lo}.0))); vec3 pull = vec3(1.0);
      if (mean.a > 0.01) { Land o_ = l; vec3 low = tones(textureLod(uMap, uMapAt.xy + vUv * uMapAt.zw, max(0.0, log2(blur * uMapAt.z * float(textureSize(uMap, 0).x)))).rgb * vTone, 1.0 - smoothstep(0.64, 0.86, n0.y), vH, o_), m = mean.rgb / mean.a; m *= m; pull = pow(clamp((low + 0.004) / (m + 0.004), 0.12, 3.5), vec3(mix(0.22, 1.0, smoothstep(0.05, 0.50, d / uStreetFar)))); }
      vec3 drawn = street(c, at, w, px, pull, water, lamp, made);
      c = mix(c, drawn, town); made *= town; water *= town;
    }
  }
  n = normalize(mix(l.n, n0, made)); vec3 seen = mix(bare, c, made);
  // the photograph has its own sun in it: ours is laid on lightly
  float damp = uGround.x * (1.0 - smoothstep(4000.0, 9000.0, d)); c *= 1.0 - 0.42 * damp * (0.5 + 0.5 * town);
  { float g = dot(c, vec3(0.3, 0.55, 0.15)); c = max(mix(vec3(g), c, 1.0 + 0.16 * (1.0 - made)), 0.0) * (1.0 - 0.52 * smoothstep(0.10, 0.60, g)); }
  // Snow above its line, and where the photograph shows it already. It lies longer in the hollows and on the side away from the sun, slides off what is steep, and
  // is let through by a wood. On a lake it needs ice, which is a colder place than its shore
  float line = mix(mix(uLine.x, uLine.y, vUv.x), mix(uLine.z, uLine.w, vUv.x), vUv.y), over = vH - line, still = smoothstep(0.55, 0.95, rf.a), hold = smoothstep(0.44, 0.74, mix(n0.y, n.y, 0.5) + 0.07 * l.b + 0.04 * l.a + 0.12 * smoothstep(700.0, 2500.0, over));
  // What the map of waters says here, a share of the three hundred metres round, read through a curve, or its pixels are steps along every shore; and how much there is
  // a map. Low down, nothing is water that is not in it
  vec2 mv = uWatersAt.xy + vP.xz * uWatersAt.z, me = smoothstep(vec2(0.0), vec2(0.06), mv) * smoothstep(vec2(0.0), vec2(0.06), 1.0 - mv); float told = me.x * me.y * uWatersAt.w, mapped = told * pict(uWaters, mv).r, dry = told * (1.0 - smoothstep(0.02, 0.20, mapped)) * (1.0 - smoothstep(2.0, 6.0, vH));
  float blue = smoothstep(-0.004, 0.02, bare.b - bare.r) * (1.0 - smoothstep(0.05, 0.16, max(bare.r, bare.g))), lake = max(still * blue * (1.0 - smoothstep(0.02, 0.05, bare.g - bare.b)) * (1.0 - dry), water), sea = 1.0 - smoothstep(0.2, 1.2, vH);
  float snow = smoothstep(-200.0, 260.0, over + 130.0 * l.b + 110.0 * l.e + 420.0 * hollow - 150.0 * n0.z * uSide) * hold * (1.0 - 0.62 * l.wood) * (1.0 - 0.45 * made * (1.0 - smoothstep(-0.01, 0.02, c.g - max(c.r, c.b)))) * mix(1.0, smoothstep(250.0, 700.0, over) * (1.0 - sea), max(lake, water));
  // salt water does not freeze here, and none lies on it: where the heights have a step in the sea, it was a ring of snow
  float salt = told * smoothstep(0.36, 0.60, mapped) * (1.0 - smoothstep(0.8, 3.0, vH)); snow = max(snow, l.white * (0.35 + 0.65 * hold)) * (1.0 - salt);
  if (snow > 0.0) { c = mix(c, FIRN * (0.86 + 0.05 * l.b + 0.03 * l.a + 0.10 * clamp(-hollow, 0.0, 0.5)) * mix(vec3(1.0), vec3(0.90, 0.97, 1.04), clamp(hollow, 0.0, 0.6)), snow); n = normalize(mix(n, normalize(n0 + (l.n - n0) * 0.28), snow)); lake *= 1.0 - snow; water *= 1.0 - snow; }
  c = snowed(c, n, w);
  // the sun's light is laid on by how much more or less of it a slope gets than flat ground would, or every hill in a photograph would be lit twice; but snow
  // of ours has never been lit
  float flat_ = max(uSun.y, 0.05), sun = max(dot(n, uSun), 0.0), lean = mix(sun, flat_ * clamp(sun / flat_, 0.0, 1.7), mix(0.30, 0.0, snow));
  vec3 lit = c * (SUNLIGHT * (lean * 0.82 + 0.10) + mix(uSkyDown * 0.5, uSkyUp, 0.5 + 0.5 * n.y) * 1.12 * skyOn + thrown + uHour.z * vec3(1.1, 1.25, 1.6));
  // after dark: the lamps' pools near by, and past them what the towns show from space, a point to a lamp until a pixel holds many
  if (uHour.y > 0.01) {
    lit += c * LAMP * lamp * town * uHour.y * 7.5 + LAMP * smoothstep(0.75, 1.1, lamp) * town * uHour.y * 0.5;
    vec2 v = uNightAt.xy + vP.xz * uNightAt.z; float shine = v.x > 0.0 && v.y > 0.0 && v.x < 1.0 && v.y < 1.0 ? texture(uNight, v).r * uNightAt.w : 0.0; shine = max(shine - 0.24, 0.0) * 1.3; shine *= shine * 1.6;
    // none on water, few in parks and woods, as the photograph and the streets tell them
    shine *= (1.0 - 0.94 * smoothstep(0.0, 0.028, max(seen.g, seen.b) - seen.r)) * (1.0 - water);
    if (shine > 0.0005) {
      vec2 x = dFdx(w), y = dFdy(w), b_; float many = sqrt(max(abs(x.x * y.y - x.y * y.x), 1e-4)), L = max(log2(many / 6.6), 0.0), up_ = floor(L), a_ = 46.0 * exp2(up_), far_ = smoothstep(0.35, 0.9, L - up_);
      float dots = glitter(w, a_, x, y, b_), tint = step(0.80, h21(b_ + 113.0)) * (1.0 - smoothstep(4.0, 16.0, many)); if (far_ > 0.0) { vec2 b2; dots = mix(dots, glitter(w + 17.0, a_ * 2.0, x, y, b2), far_); }
      // where the streets are drawn they have lamps of their own, until a pixel is too big to show them
      lit += mix(LAMP, vec3(0.86, 0.92, 1.0), tint) * uHour.y * (1.0 - 0.94 * town * (1.0 - smoothstep(3.0, 9.0, many))) * shine * (0.012 * dots + 0.026 * smoothstep(1.5, 5.0, many) * webbed(w, x, y) + 0.22 * c)
        // what is seen between the buildings is streets, and gives their share of the light too
        * (1.0 + 1.3 * (1.0 - smoothstep(0.6, 1.0, d / uCity)));
    }
  }
  // a wet road is a dull mirror
  if (damp > 0.02 && town > 0.0 && n.y > 0.9) { vec3 v = normalize(vP), m = normalize(vec3((noise(w * 0.9) - 0.5) * 0.10, 1.0, (noise(w * 0.9 + 9.0) - 0.5) * 0.10)), b = reflect(v, m); b.y = abs(b.y); float f = 0.02 + 0.98 * pow(1.0 - max(dot(-v, m), 0.0), 5.0), pud = smoothstep(0.42, 0.72, noise(w * 0.13)); lit += (skyAt(b) * skyOn + LAMP * lamp * uHour.y * 1.4) * f * damp * town * (0.25 + 0.6 * pud); }
  // the sea, and what lies at its level and is darker than any beach
  // land that lies lower than the sea is not under it: a field is green, and water is not
  float wet = sea * (1.0 - smoothstep(0.10, 0.26, max(seen.r, seen.g * 0.8))) * (1.0 - snow) * (1.0 - smoothstep(0.06, 0.24, (seen.g - max(seen.b, seen.r * 0.9)) / (seen.g + 0.004)) * (1.0 - 0.75 * still * (1.0 - smoothstep(0.2, 0.6, abs(vH)))));
  // well under the sea's level and no bluer than it is green, it is a polder; and where the map has said what is water, that is what is
  float low_ = smoothstep(0.4, 1.0, -vH); wet *= 1.0 - low_ * (1.0 - smoothstep(-0.02, 0.14, (seen.b - seen.g) / (seen.b + 0.003))); wet *= 1.0 - low_ * town * (1.0 - water);
  wet *= 1.0 - dry;
  // What the map calls water is water, whatever its photograph shows: the glare of one pass of an aeroplane, the mud of the next, a square with nothing in it. The map
  // is coarse: far from a shore it is believed at the sea's height as it stands, and elsewhere where the ground lies dead level. Past its edge a little, what is level
  // and bluer than it is red is water still. Where the streets' map is here it knows better than either: it has the piers
  float level = max(max(smoothstep(0.84, 0.99, mapped) * max(still, 1.0 - smoothstep(0.8, 3.0, vH)), smoothstep(0.36, 0.60, mapped) * still), smoothstep(0.10, 0.36, mapped) * still * smoothstep(0.05, 0.20, (bare.b - bare.r) / (max(bare.b, bare.g) + 0.004)) * (1.0 - smoothstep(0.5, 1.2, vH))) * told * (1.0 - snow);
  level = mix(level, min(level, water), town); wet = max(wet, level);
  wet = max(wet, max(lake, water * town));
  if (wet > 0.01) {
    // four sets of waves, each half the last and running another way, each let go before a pixel is as long as it is
    vec2 r = vec2(0.0); float t = uTime, k = 0.021, a = 0.115 * (0.7 + 0.05 * uAir.x); mat2 turn = mat2(0.80, 0.60, -0.60, 0.80); vec2 q = w; float rough = 0.0;
    for (int i = 0; i < 5; i++) { float keep = 1.0 - smoothstep(0.18, 0.55, px * k); if (keep > 0.0) { vec2 z = q * k + vec2(t * k * 5.0, t * 0.21); r += keep * a * vec2(noise(z) - noise(z + vec2(0.9, 0.0)), noise(z + 41.0) - noise(z + vec2(41.0, 41.9))); } rough += (1.0 - keep) * a; q = turn * q; k *= 2.25; a *= 0.80; }
    vec3 m = normalize(vec3(r.x, 1.0, r.y)), v = normalize(vP), b = reflect(v, m); b.y = abs(b.y);
    float f = 0.02 + 0.98 * pow(1.0 - max(dot(-v, m), 0.0), 5.0), tight = mix(420.0, 46.0, clamp(rough * 3.2, 0.0, 1.0));
    // its own colour is the photograph's no brighter than deep water is, but where that is turquoise, over sand: then it is as bright as it was. And a river that carries earth is the colour of it
    float teal = min(bare.g, bare.b * 1.15), sand_ = smoothstep(0.45, 0.75, (teal - bare.r) / (teal + 0.004)), much = dot(bare, vec3(0.3, 0.55, 0.15)); vec3 deep_ = mix(vec3(0.010, 0.045, 0.066), bare * 0.7 * min(1.0, mix(0.04, 0.4, sand_) / (much + 0.002)), 0.09 + 0.19 * sand_); deep_ = mix(deep_, bare * 0.62 * min(1.0, 0.13 / (much + 0.002)), 0.8 * smoothstep(0.28, 0.60, (bare.r - bare.b) / (bare.r + 0.004))); vec3 sea = deep_ * (SUNLIGHT * 0.36 * max(uSun.y, 0.0) + uSkyUp * 1.25 * skyOn) + skyAt(normalize(b)) * min(f, 0.72) * (0.35 + 0.65 * skyOn) + SUNLIGHT * (tight * 0.011) * pow(max(dot(normalize(b), uSun), 0.0), tight) * (0.25 + f);
    lit = mix(lit, sea, wet);
  }
  o = film(air(lit, vP));
}`,Op=()=>[0,1,2,3].map(()=>new z(1,1,1));class wS{constructor(t,e,i,s,a=11e4){this.jobs=t,this.renderer=e,this.streets=i,this.snow=s,this.far=a,this.images=new h1(e),i.picture=(r,o,l)=>this.picture(r,o,l)}group=new hn;tiles=new Map;corners=new Map;fine=new Set;last={mx:0,my:0,at:-1,vx:0,vy:0};index=new ie(vS(),1);images;lately=null;frame=0;asking=0;drawn=0;wanting=0;tile(t,e,i,s){const a=Wa(t,e,i);let r=this.tiles.get(a);return r||this.tiles.set(a,r={other:[1,1,1],year:[1,1,1],again:0,id:a,z:t,x:e,y:i,key:`${t}/${e}/${i}`,parent:s,kids:null,mesh:null,data:null,image:null,relief:null,turn:-1,state:"new",failed:0,used:0,born:0,width:lr*Math.cos(bn((i+.5)/2**t)*Math.PI/180)/2**t,dist:0}),r.used=this.frame,r}slide=1;was=0;update(t,e){this.slide=1-Math.exp(-Math.min(1,Math.max(0,e-this.was))/1.4),this.was=e,this.frame++,this.drawn=0,this.wanting=0;const i=[],s=[],a=2**Va,r=f=>{const d=2**f.z,g=t.k/d,v=qn((f.x+.5)/d-t.mx)*t.k,m=((f.y+.5)/d-t.my)*t.k,p=f.data?Math.max(0,f.data.min-t.alt,t.alt-f.data.max):0;return Math.hypot(Math.max(0,Math.abs(v)-g/2),p,Math.max(0,Math.abs(m)-g/2))},o=this.last,l=e-o.at;if(l>.02){const f=o.at<0||l>1?0:1-Math.exp(-l/.5);o.vx+=(qn(t.mx-o.mx)/l-o.vx)*f,o.vy+=((t.my-o.my)/l-o.vy)*f,(!f||Math.hypot(o.vx,o.vy)*t.k>12e3)&&(o.vx=o.vy=0),o.mx=t.mx,o.my=t.my,o.at=e}const c=f=>{const d=2**f.z,g=t.k/d,v=qn((f.x+.5)/d-t.mx-o.vx*Fp)*t.k,m=((f.y+.5)/d-t.my-o.vy*Fp)*t.k,p=f.data?Math.max(0,f.data.min-t.alt,t.alt-f.data.max):0;return Math.hypot(Math.max(0,Math.abs(v)-g/2),p,Math.max(0,Math.abs(m)-g/2))};this.fine.clear();const h=f=>{if(f.dist=r(f),f.state!=="here"){f.state==="new"&&e>f.failed&&i.push(f),this.wanting++;return}this.fine.add(f.id);const d=f.dist<f.width*Bh;if(f.z<Dp&&(d||c(f)<f.width*Bh)){f.kids=[0,1,2,3].map(v=>this.tile(f.z+1,f.x*2+(v&1),f.y*2+(v>>1),f));const g=d&&f.kids.every(v=>v.state==="here");for(const v of f.kids)g?h(v):(v.dist=r(v),v.state==="new"&&e>v.failed&&i.push(v),d&&v.state!=="here"&&this.wanting++);if(g)return}s.push(f)},u=Math.max(this.far,5e4+Math.sqrt(1276e4*Math.max(0,t.alt)))/t.k;for(let f=Math.max(0,Math.floor((t.my-u)*a));f<=Math.min(a-1,Math.floor((t.my+u)*a));f++)for(let d=Math.floor((t.mx-u)*a);d<=Math.floor((t.mx+u)*a);d++)h(this.tile(Va,(d%a+a)%a,f,null));i.sort((f,d)=>f.z-d.z||f.dist-d.dist);for(const f of i){if(this.asking>=10)break;this.load(f,e)}for(const f of this.tiles.values())f.mesh&&(f.mesh.visible=!1);for(const f of s){const d=f.mesh,g=d.material.uniforms;d.visible=!0,this.drawn++,f.born||(f.born=e),t.place(d,{mx:f.x/2**f.z,my:f.y/2**f.z,alt:0,k:lr*Math.cos(bn((f.y+.5)/2**f.z)*Math.PI/180)}),g.uEyeSplit.value=f.parent?f.parent.width*Bh:1e9;const v=f.z>=14?this.streets.of(f.z,f.x,f.y):null;if(v?(g.uField.value=v.field,g.uMean.value=v.mean,g.uStreetAt.value.set(v.at[0],v.at[1],v.at[2],1),g.uFront.value=v.front):g.uStreetAt.value.w=0,f.turn!==this.snow.turn){f.turn=this.snow.turn;const m=2**f.z,p=_i(f.x/m),w=_i((f.x+1)/m),x=bn(f.y/m),y=bn((f.y+1)/m),_=g.uLineTo.value;_.set(this.snow.at(p,x),this.snow.at(w,x),this.snow.at(p,y),this.snow.at(w,y)),g.uSide.value=Math.max(-1,Math.min(1,(x+y)/30)),(!f.born||f.born===e)&&g.uLine.value.copy(_)}g.uLine.value.lerp(g.uLineTo.value,this.slide),g.uFresh.value=f.parent?Math.max(0,1-(e-f.born)/Np):0,this.dress(f,g,l),f.again&&e>f.again&&(f.again=0,this.better(f,e))}if(this.frame%60===0)for(const f of this.tiles.values())f.used<this.frame-400&&f.state!=="asked"&&this.drop(f);if(this.frame%240===0)for(const[f,d]of this.corners)d.frame<this.frame-200&&this.corners.delete(f)}async load(t,e){t.state="asked",this.asking++;try{const[i,s]=await Promise.all([this.jobs.ask({do:"ground",z:t.z,x:t.x,y:t.y}),this.images.get(t.z,t.x,t.y)]);t.data=i.ground,t.image=s,this.tune(t),s.lent&&(t.again=e+15);const a=t.relief=new ps(t.data.relief,_o,_o);a.minFilter=pi,a.magFilter=Pe,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0;const r=new ve;r.setAttribute("vert",new ie(t.data.vert,4)),r.setAttribute("slope",new ie(t.data.slope,2)),r.setIndex(this.index),r.boundingSphere=new _a(new z(t.width/2,(t.data.min+t.data.max)/2-300,t.width/2),Math.hypot(t.width*.75,(t.data.max-t.data.min)/2+400));const o=lr*Math.cos(bn((Math.floor(t.y/2**(t.z-Va))+.5)/2**Va)*Math.PI/180),l=t.parent?.image??s,c=t.parent?[(t.x&1)/2,(t.y&1)/2,.5]:[0,0,1],h=s.at(t.z,t.x,t.y),u=t.parent?l.at(t.parent.z,t.parent.x,t.parent.y):h,f=new je({glslVersion:Ve,vertexShader:xS,fragmentShader:yS,uniforms:{...Ft,uGold:this.streets.gold,uStreetFar:this.streets.reach,uField:{value:this.streets.none},uMean:{value:this.streets.none},uStreetAt:{value:new Xt(0,0,1,0)},uFront:{value:0},uWidth:{value:t.width},uEyeSplit:{value:1e9},uFresh:{value:1},uCoarse:{value:new Xt(1,1,1,1)},uTone:{value:Op()},uToneUp:{value:Op()},uCorner:{value:new Gt(t.x/2**t.z*o%Up,t.y/2**t.z*o%Up)},uSpan:{value:o/2**t.z},uRelief:{value:a},uReliefUp:{value:t.parent?.relief??a},uReliefAt:{value:new z(c[0],c[1],c[2])},uLine:{value:new Xt(9e3,9e3,9e3,9e3)},uLineTo:{value:new Xt(9e3,9e3,9e3,9e3)},uSide:{value:1},uMap:{value:s.tex},uUp:{value:l.tex},uMapAt:{value:new Xt(h[0],h[1],h[2],h[2])},uUpAt:{value:new Xt(u[0]+c[0]*u[2],u[1]+c[1]*u[2],u[2]*c[2],u[2]*c[2])}}});t.mesh=new Jt(r,f),t.mesh.visible=!1,t.mesh.renderOrder=-1,this.group.add(t.mesh),t.state="here",t.born=0}catch(i){t.state="new",t.failed=e+4,console.warn(`ground ${t.key}:`,i.message)}finally{this.asking--}}tune(t){const e=t.parent,i=t.image,s=e?.image;if(!e||!i||!s||i.key===s.key){e&&(t.other=[...e.other],t.year=[...e.year]);return}const a=i.at(t.z,t.x,t.y),r=s.at(t.z,t.x,t.y),o=Xd(i,...a),l=Xd(s,...r);if(!o||!l)return;const c=i.key[0]===s.key[0],h=o.map((u,f)=>Math.max(.4,Math.min(2.5,(l[f]+.002)/(u+.002))));for(const u of[0,1,2])t.other[u]=c?e.other[u]**.55:h[u]*e.other[u]*e.year[u],t.year[u]=c?Math.max(.5,Math.min(2,h[u]*e.year[u]**.9)):1}corner(t,e,i,s){const a=2**t,r=(e%a+a)%a,o=Wa(t,r,i);let l=this.corners.get(o);if(l&&l.frame===this.frame)return l;let c=!0,h=0,u=0,f=0,d=0;for(let g=0;g<4;g++){const v=i-(g>>1);if(v<0||v>=a)continue;const m=Wa(t,(r-(g&1)+a)%a,v),p=this.tiles.get(m);this.fine.has(m)||(c=!1),p?.image&&(h+=p.other[0]*p.year[0],u+=p.other[1]*p.year[1],f+=p.other[2]*p.year[2],d++)}if(d?(h/=d,u/=d,f/=d):h=u=f=1,!l)this.corners.set(o,l={v:1,r:h,g:u,b:f,frame:0});else{const g=1-Math.exp(-Math.min(s,.2)/.5),v=s>0?g:0;l.r+=(h-l.r)*v,l.g+=(u-l.g)*v,l.b+=(f-l.b)*v}return l.v=Math.max(0,Math.min(1,l.v+(c||t===Va?-1:1)*Math.min(s,.1)/Np)),l.frame=this.frame,l}dress(t,e,i){const s=e.uCoarse.value,a=e.uTone.value,r=e.uToneUp.value,o=t.parent,l=[0,0,0,0];for(let u=0;u<4;u++){const f=this.corner(t.z,t.x+(u&1),t.y+(u>>1),i);a[u].set(f.r,f.g,f.b),l[u]=f.v*f.v*(3-2*f.v)}if(s.set(l[0],l[1],l[2],l[3]),!o){for(let u=0;u<4;u++)r[u].copy(a[u]);return}const c=[0,1,2,3].map(u=>this.corner(o.z,o.x+(u&1),o.y+(u>>1),i)),h=this.mix_;for(let u=0;u<4;u++){const f=((t.x&1)+(u&1))/2,d=((t.y&1)+(u>>1))/2;h.set(0,0,0),c.forEach((g,v)=>{const m=(v&1?f:1-f)*(v>>1?d:1-d);h.x+=g.r*m,h.y+=g.g*m,h.z+=g.b*m}),r[u].copy(h)}}mix_=new z;async better(t,e){const i=await this.images.get(t.z,t.x,t.y),s=t.mesh?.material.uniforms;if(i.lent||!s||this.tiles.get(t.id)!==t||!t.image){this.images.release(i),s&&(t.again=e+30);return}const a=t.image,r=i.at(t.z,t.x,t.y);t.image=i,this.tune(t),s.uMap.value=i.tex,s.uMapAt.value.set(r[0],r[1],r[2],r[2]),t.born=e;for(const o of t.kids??[])o.mesh&&this.tiles.get(o.id)===o&&(o.mesh.material.uniforms.uUp.value=i.tex,o.mesh.material.uniforms.uUpAt.value.set(r[0]+(o.x&1)/2*r[2],r[1]+(o.y&1)/2*r[2],r[2]/2,r[2]/2));this.images.release(a)}picture(t,e,i){const s=this.tiles.get(Wa(t,e,i));return s?.image&&s.mesh?{tex:s.image.tex,at:s.image.at(t,e,i),tone:[s.other[0]*s.year[0],s.other[1]*s.year[1],s.other[2]*s.year[2]]}:null}drop(t){for(const e of t.kids??[])if(this.tiles.has(e.id))return;t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose()),t.relief?.dispose(),t.image&&this.images.release(t.image),this.tiles.delete(t.id)}heightAt(t,e){const i=sn(t),s=Qe(e),a=this.lately;if(a&&a.frame===this.frame){const r=2**a.t.z,o=i*r-a.t.x,l=s*r-a.t.y;if(o>=0&&l>=0&&o<1&&l<1)return Ip(a.t.data.h,o,l)}for(let r=Dp;r>=Va;r--){const o=2**r,l=Math.floor(i*o),c=Math.floor(s*o),h=this.tiles.get(Wa(r,l,c));if(h?.data)return this.lately={t:h,frame:this.frame},Ip(h.data.h,i*o-l,s*o-c)}return-1/0}ready(t,e,i=14){const s=2**i;return!!this.tiles.get(Wa(i,Math.floor(sn(t)*s),Math.floor(Qe(e)*s)))?.data}}class MS{n=0;open=new Map;w;constructor(){this.w=[0,1,2].map(()=>{const t=new Worker(new URL(""+new URL("worker-ConhjJWK.js",import.meta.url).href,import.meta.url),{type:"module"});return t.onmessage=e=>{const i=this.open.get(e.data.n);this.open.delete(e.data.n),e.data.error?i?.no(new Error(e.data.error)):i?.ok(e.data)},t.onerror=e=>console.error("worker:",e.message),t})}ask(t){const e=++this.n;return new Promise((i,s)=>{this.open.set(e,{ok:i,no:s}),this.w[t.do==="ground"?0:t.do==="street"?2:1].postMessage({...t,n:e})})}}const Rl=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],_S=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]];function bS(n){const t=n.p,e=n.n,i=t.length/3/e,s=[],a=[],r=[];for(let c=0;c<t.length;c+=3)s.push([t[c],t[c+1],t[c+2]]),a.push([0,0,0]);const o=(c,h,u)=>{const f=_S(Rl(s[h],s[c]),Rl(s[u],s[c]));if(!(Math.sqrt(f[0]*f[0]+f[1]*f[1]+f[2]*f[2])<1e-5)){r.push([c,h,u]);for(const d of[c,h,u])for(let g=0;g<3;g++)a[d][g]+=f[g]}};for(let c=0;c+1<i;c++)for(let h=0;h+1<e;h++){const u=c*e+h,f=u+1,d=u+e+1,g=u+e,v=Math.hypot(...Rl(s[u],s[d])),m=Math.hypot(...Rl(s[f],s[g]));v<=m?(o(u,f,d),o(u,d,g)):(o(u,f,g),o(f,d,g))}const l=new Map;return s.forEach((c,h)=>{const u=c.map(d=>Math.round(d*1e3)).join(),f=l.get(u);if(f)for(let d=0;d<3;d++)f[d]+=a[h][d];else l.set(u,[...a[h]])}),s.forEach((c,h)=>{const u=l.get(c.map(d=>Math.round(d*1e3)).join()),f=Math.sqrt(u[0]*u[0]+u[1]*u[1]+u[2]*u[2])||1;a[h]=[u[0]/f,u[1]/f,u[2]/f]}),{n:e,m:i,at:s,nr:a,tris:r}}function SS(n,t,e,i,s,a){const r=s[0]-i[0],o=s[1]-i[1],l=s[2]-i[2],c=a[0]-i[0],h=a[1]-i[1],u=a[2]-i[2],f=n-i[0],d=t-i[1],g=e-i[2],v=r*f+o*d+l*g,m=c*f+h*d+u*g,p=(F,U)=>{const O=f-r*F-c*U,Y=d-o*F-h*U,J=g-l*F-u*U;return O*O+Y*Y+J*J};if(v<=0&&m<=0)return p(0,0);const w=n-s[0],x=t-s[1],y=e-s[2],_=r*w+o*x+l*y,S=c*w+h*x+u*y;if(_>=0&&S<=_)return p(1,0);const E=v*S-_*m;if(E<=0&&v>=0&&_<=0)return p(v/(v-_),0);const A=n-a[0],b=t-a[1],M=e-a[2],T=r*A+o*b+l*M,C=c*A+h*b+u*M;if(C>=0&&T<=C)return p(0,1);const I=T*m-v*C;if(I<=0&&m>=0&&C<=0)return p(0,m/(m-C));const N=_*C-T*S;if(N<=0&&S-_>=0&&T-C>=0){const F=(S-_)/(S-_+(T-C));return p(1-F,F)}const H=1/(N+I+E);return p(I*H,E*H)}function ES(n){const t=bS(n),e=n.hz??.2,i=[1/0,1/0,1/0,-1/0,-1/0,-1/0],s=[];for(let a=0;a<t.tris.length;a+=6){const r=t.tris.slice(a,a+6).map(([l,c,h])=>[t.at[l],t.at[c],t.at[h]]),o=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const l of r)for(const c of l)for(let h=0;h<3;h++)o[h]=Math.min(o[h],c[h]-e),o[h+3]=Math.max(o[h+3],c[h]+e);for(let l=0;l<3;l++)i[l]=Math.min(i[l],o[l]),i[l+3]=Math.max(i[l+3],o[l+3]);s.push({bb:o,t:r})}return{bb:i,d:(a,r,o)=>{let l=1/0;for(const c of s){const h=c.bb,u=Math.max(h[0]-a,a-h[3],0),f=Math.max(h[1]-r,r-h[4],0),d=Math.max(h[2]-o,o-h[5],0);if(!(u*u+f*f+d*d>l))for(const[g,v,m]of c.t){const p=SS(a,r,o,g,v,m);p<l&&(l=p)}}return Math.sqrt(l)-e}}}const zp=new WeakMap;function TS(n){return n.mesh==="prims"?.03:Math.max(.03,n.res/2)}const b1=2;function hu(n,t,e,i){const s=Math.abs(n)-e,a=Math.abs(t)-i,r=s>0?s:0,o=a>0?a:0;return Math.sqrt(r*r+o*o)+Math.min(Math.max(s,a),0)}function S1(n,t,e,i){const s=Math.hypot(n/e,t/i),a=Math.hypot(n/(e*e),t/(i*i));return a<1e-9?-Math.min(e,i):s*(s-1)/a}function AS(n,t,e){const i=Math.sqrt(3);let s=Math.abs(n)-e,a=t+e/i;if(s+i*a>0){const r=(s-i*a)/2,o=(-i*s-a)/2;s=r,a=o}return s-=Math.min(Math.max(s,-2*e),0),-Math.sqrt(s*s+a*a)*Math.sign(a)}function Bp(n,t,e,i){let s=1/0,a=!1;for(let r=0,o=t-1;r<t;o=r++){const l=n[o*2],c=n[o*2+1],h=n[r*2],u=n[r*2+1],f=h-l,d=u-c,g=e-l,v=i-c,m=Math.max(0,Math.min(1,(g*f+v*d)/(f*f+d*d||1))),p=g-f*m,w=v-d*m,x=p*p+w*w;x<s&&(s=x),c>i!=u>i&&e<f*(i-c)/(d||1e-12)+l&&(a=!a)}return a?-Math.sqrt(s):Math.sqrt(s)}const RS=n=>{const t=Math.min(1,Math.abs(n));return t*t*Math.sqrt(t)};function Hp(n,t,e,i){const s=2*Math.PI/i,a=Math.sqrt(n*n+t*t);let r=Math.atan2(t,n);r-=s*Math.floor(r/s)+s/2;const o=a*Math.sin(r),l=a*Math.cos(r);return{d:l-e*Math.cos(s/2),t:l>1e-6?o/(l*Math.tan(s/2)):0}}function CS(n,t,e,i,s,a){const r=n.yaw??0,o=Math.cos(r),l=Math.sin(r),c=n.lift,h=n.s==="round",u=n.n??0;if(r)for(let m=0;m<e;m++){const p=t[m*5+1],w=t[m*5+2],x=t[m*5+3],y=t[m*5+4],_=h?Math.max(x,y):Math.abs(o)*x+Math.abs(l)*y,S=h?_:Math.abs(l)*x+Math.abs(o)*y;s=m?[Math.min(s[0],p-_),Math.min(s[1],w-S),s[2],Math.max(s[3],p+_),Math.max(s[4],w+S),s[5]]:[p-_,w-S,s[2],p+_,w+S,s[5]]}if(c)for(let m=0;m<e;m++)s=[s[0],s[1],s[2],s[3],s[4],Math.max(s[5],t[m*5]+c[m])];const f=t[0],d=t[(e-1)*5],g=m=>{let p=0;for(;p+2<e&&m>t[(p+1)*5];)p++;return[p,Math.min(1,Math.max(0,(m-t[p*5])/Math.max(1e-6,t[(p+1)*5]-t[p*5])))]},v=(m,p)=>{let w=f+p*c[0];if(m<=w)return m-p*c[0];for(let x=0;x+1<e;x++){const y=t[x*5],_=t[(x+1)*5],S=_+p*c[x+1];if(m<=S&&S>w)return y+(_-y)*(m-w)/(S-w);w=S}return m-p*c[e-1]};return{sub:n.sub===1,k:n.k??0,look:n.look??0,bb:a(s),d:(m,p,w)=>{let x=c?v(w,1):w;for(let y=c?0:4;;y++){const[_,S]=g(x),E=F=>t[_*5+F]+(t[(_+1)*5+F]-t[_*5+F])*S,A=m-E(1),b=p-E(2),M=E(3),T=E(4),C=o*A+l*b,I=-l*A+o*b;if(y<4){const F=Math.abs(C)/Math.max(.001,M),U=Math.abs(I)/Math.max(.001,T),O=u?Hp(C,I*M/Math.max(.001,T),M,u):null,Y=RS(O?O.t:Math.max(F,U)>1e-6?Math.min(F,U)/Math.max(F,U):0),J=O?1+O.d/Math.max(.001,M*Math.cos(Math.PI/u)):Math.max(F,U);x=v(w,Y*Math.min(1,Math.max(0,J)));continue}const N=u&&u<16?Hp(C,I*M/Math.max(.001,T),M,u).d*Math.min(1,T/Math.max(.001,M)):h?S1(C,I,M,T):hu(C,I,M,T),H=co(N*i[_],Math.max(f-x,x-d));return H>0&&i[_]<.5?Math.max(H,ir(s,m,p,w)):H}}}}function co(n,t){return t>0?n>0?Math.sqrt(n*n+t*t):t:n>t?n:t}function PS(n){const t=kS(n),e=n.cut;if(!e?.length)return t;const i=t.d;let s=t.bb[5];for(const[a,r,o,l]of e)o>.05&&(s=Math.min(s,(l-Math.min(a*t.bb[0],a*t.bb[3])-Math.min(r*t.bb[1],r*t.bb[4]))/o));return{...t,bb:[t.bb[0],t.bb[1],t.bb[2],t.bb[3],t.bb[4],Math.max(t.bb[2],s)],d:(a,r,o)=>{let l=i(a,r,o);for(let c=0;c<e.length;c++){const h=e[c],u=h[0]*a+h[1]*r+h[2]*o-h[3];u>l&&(l=u)}return l}}}function kS(n){const t=n.k??0,e=n.look??0,i=n.sub===1,s=n.round??0,a=x=>[x[0]-t,x[1]-t,x[2]-t,x[3]+t,x[4]+t,x[5]+t];if(n.t==="box"){const[x,y,_]=n.c,[S,E,A]=n.e,b=n.yaw??0,M=Math.cos(b),T=Math.sin(b),C=Math.abs(M)*S+Math.abs(T)*E,I=Math.abs(T)*S+Math.abs(M)*E;return{sub:i,k:t,look:e,bb:a([x-C,y-I,_-A,x+C,y+I,_+A]),d:(N,H,F)=>{const U=N-x,O=H-y,Y=M*U+T*O,J=-T*U+M*O,tt=Math.abs(Y)-S,it=Math.abs(J)-E,nt=Math.abs(F-_)-A;return Math.hypot(Math.max(tt,0),Math.max(it,0),Math.max(nt,0))+Math.min(Math.max(tt,it,nt),0)}}}if(n.t==="patch"){const x=ES(n);return{sub:i,k:t,look:e,bb:a(x.bb),d:x.d}}if(n.t==="slab"){const[x,y,_]=n.c,[S,E,A]=n.e,b=n.a,M=Math.hypot(b[0],b[1],b[2])||1,T=n.roll??0,C=[b[0]/M,b[1]/M,b[2]/M];let I=[-C[1],C[0],0];const N=Math.hypot(I[0],I[1]);I=N<1e-6?[0,1,0]:[I[0]/N,I[1]/N,0];const H=[C[1]*I[2]-C[2]*I[1],C[2]*I[0]-C[0]*I[2],C[0]*I[1]-C[1]*I[0]],F=Math.cos(T),U=Math.sin(T),O=[0,1,2].map(tt=>F*I[tt]+U*H[tt]),Y=[0,1,2].map(tt=>-U*I[tt]+F*H[tt]),J=[0,1,2].map(tt=>Math.abs(C[tt])*S+Math.abs(O[tt])*E+Math.abs(Y[tt])*A);return{sub:i,k:t,look:e,bb:a([x-J[0],y-J[1],_-J[2],x+J[0],y+J[1],_+J[2]]),d:(tt,it,nt)=>{const ut=tt-x,mt=it-y,X=nt-_,Z=Math.abs(ut*C[0]+mt*C[1]+X*C[2])-S,ft=Math.abs(ut*O[0]+mt*O[1]+X*O[2])-E,Lt=Math.abs(ut*Y[0]+mt*Y[1]+X*Y[2])-A;return Math.hypot(Math.max(Z,0),Math.max(ft,0),Math.max(Lt,0))+Math.min(Math.max(Z,ft,Lt),0)}}}if(n.t==="ell"){const[x,y,_]=n.c,[S,E,A]=n.e;return{sub:i,k:t,look:e,bb:a([x-S,y-E,_-A,x+S,y+E,_+A]),d:(b,M,T)=>{const C=b-x,I=M-y,N=T-_,H=Math.hypot(C/S,I/E,N/A),F=Math.hypot(C/(S*S),I/(E*E),N/(A*A));return F<1e-9?-Math.min(S,E,A):H*(H-1)/F}}}if(n.t==="loft"){const x=n.p,y=x.length/5;let _=[1/0,1/0,x[0],-1/0,-1/0,x[(y-1)*5]];for(let b=0;b<y;b++){const M=x[b*5+1],T=x[b*5+2],C=x[b*5+3],I=x[b*5+4];_=[Math.min(_[0],M-C),Math.min(_[1],T-I),_[2],Math.max(_[3],M+C),Math.max(_[4],T+I),_[5]]}const S=[];for(let b=0;b+1<y;b++){const M=Math.max(1e-6,x[(b+1)*5]-x[b*5]);let T=0;for(const[C,I]of[[1,3],[2,4]]){const N=x[b*5+C]-x[b*5+I],H=x[(b+1)*5+C]-x[(b+1)*5+I],F=x[b*5+C]+x[b*5+I],U=x[(b+1)*5+C]+x[(b+1)*5+I];T=Math.max(T,Math.abs(H-N)/M,Math.abs(U-F)/M)}S.push(1/Math.sqrt(1+T*T))}const E=x[0],A=x[(y-1)*5];return n.lift||n.n||n.yaw?CS(n,x,y,S,_,a):{sub:i,k:t,look:e,bb:a(_),d:(b,M,T)=>{let C=0;for(;C+2<y&&T>x[(C+1)*5];)C++;const I=x[C*5],N=x[(C+1)*5],H=Math.min(1,Math.max(0,(T-I)/Math.max(1e-6,N-I))),F=nt=>x[C*5+nt]+(x[(C+1)*5+nt]-x[C*5+nt])*H,U=b-F(1),O=M-F(2),Y=F(3),J=F(4),tt=(n.s==="round"?S1(U,O,Y,J):hu(U,O,Y-s,J-s)-s)*S[C],it=co(tt,Math.max(E-T,T-A));return it>0&&S[C]<.5?Math.max(it,ir(_,b,M,T)):it}}}if(n.t==="prism"){const x=n.p,y=x.length/2,[_,S]=n.z;let E=[1/0,1/0,_,-1/0,-1/0,S];for(let b=0;b<y;b++)E=[Math.min(E[0],x[b*2]),Math.min(E[1],x[b*2+1]),_,Math.max(E[3],x[b*2]),Math.max(E[4],x[b*2+1]),S];const A=n.q;if(A){let b=0;for(let C=0;C<y;C++)E=[Math.min(E[0],A[C*2]),Math.min(E[1],A[C*2+1]),_,Math.max(E[3],A[C*2]),Math.max(E[4],A[C*2+1]),S];for(let C=0,I=y-1;C<y;I=C++)for(const N of[x,A]){const H=N[C*2]-N[I*2],F=N[C*2+1]-N[I*2+1],U=Math.hypot(H,F);if(!(U<1e-6))for(const O of[C,I])b=Math.max(b,Math.abs((A[O*2]-x[O*2])*F-(A[O*2+1]-x[O*2+1])*H)/U/Math.max(1e-6,S-_))}const M=1/Math.sqrt(1+b*b),T=new Float64Array(y*2);return{sub:i,k:t,look:e,bb:a(E),d:(C,I,N)=>{const H=Math.min(1,Math.max(0,(N-_)/(S-_)));for(let U=0;U<y*2;U++)T[U]=x[U]+(A[U]-x[U])*H;const F=co(Bp(T,y,C,I)*M,Math.max(_-N,N-S));return F>0&&M<.5?Math.max(F,ir(E,C,I,N)):F}}}return{sub:i,k:t,look:e,bb:a(E),d:(b,M,T)=>co(Bp(x,y,b,M),Math.max(_-T,T-S))}}const r=n.p,o=r.length/4,l=n.s??"square",c=n.hz??0,h=n.frame==="local",u=x=>l==="rect"?Math.hypot(x,c):x*(l==="square"?1.42:l==="tri"?1.16:1);let f=r[(o-1)*4]-r[0],d=r[(o-1)*4+1]-r[1],g=Math.hypot(f,d);g<1e-6&&(f=1,d=0,g=1);const v=[d/g,-f/g,0],m=[];for(let x=0;x+1<o;x++){const y=r[x*4],_=r[x*4+1],S=r[x*4+2],E=r[x*4+4]-y,A=r[x*4+5]-_,b=r[x*4+6]-S,M=Math.hypot(E,A,b);if(M<1e-6)continue;const T=E/M,C=A/M,I=b/M,N=Math.hypot(T,C),H=h&&N>.001?[C/N,-T/N,0]:v,F=H[0]*T+H[1]*C;let U=[H[0]-F*T,H[1]-F*C,-F*I];const O=Math.hypot(U[0],U[1],U[2])||1;U=U.map(J=>J/O);const Y=[U[1]*I-U[2]*C,U[2]*T-U[0]*I,U[0]*C-U[1]*T];m.push({ax:y,ay:_,az:S,tx:T,ty:C,tz:I,len:M,ra:r[x*4+3],rb:r[x*4+7],s1:U,s2:Y,e0:0,e1:0,bb:[0,0,0,0,0,0]})}for(let x=0;x+1<m.length;x++){const y=m[x],_=m[x+1],S=Math.max(-1,Math.min(1,y.tx*_.tx+y.ty*_.ty+y.tz*_.tz)),E=Math.acos(S)/2,A=u(y.rb)*Math.tan(Math.min(E,1.2));y.e1=A,_.e0=A}for(const x of m){const y=u(Math.max(x.ra,x.rb)),_=x.ax+x.tx*(x.len+x.e1),S=x.ay+x.ty*(x.len+x.e1),E=x.az+x.tz*(x.len+x.e1),A=x.ax-x.tx*x.e0,b=x.ay-x.ty*x.e0,M=x.az-x.tz*x.e0;x.bb=[Math.min(A,_)-y,Math.min(b,S)-y,Math.min(M,E)-y,Math.max(A,_)+y,Math.max(b,S)+y,Math.max(M,E)+y]}let p=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let x=0;x<o;x++){const y=u(r[x*4+3]);p=[Math.min(p[0],r[x*4]-y),Math.min(p[1],r[x*4+1]-y),Math.min(p[2],r[x*4+2]-y),Math.max(p[3],r[x*4]+y),Math.max(p[4],r[x*4+1]+y),Math.max(p[5],r[x*4+2]+y)]}for(const x of m)for(let y=0;y<3;y++)p[y]=Math.min(p[y],x.bb[y]),p[y+3]=Math.max(p[y+3],x.bb[y+3]);const w=[];for(let x=0;x<m.length;x+=8){const y=m.slice(x,x+8),_=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const S of y)for(let E=0;E<3;E++)_[E]=Math.min(_[E],S.bb[E]),_[E+3]=Math.max(_[E+3],S.bb[E+3]);w.push({bb:_,segs:y})}return{sub:i,k:t,look:e,bb:a(p),d:(x,y,_)=>{let S=1/0;for(let E=0;E<w.length;E++){const A=w[E];if(!(ir(A.bb,x,y,_)>=S))for(let b=0;b<A.segs.length;b++){const M=A.segs[b];if(S<1e9&&ir(M.bb,x,y,_)>=S)continue;const T=x-M.ax,C=y-M.ay,I=_-M.az,N=T*M.tx+C*M.ty+I*M.tz,H=Math.min(1,Math.max(0,N/M.len)),F=M.ra+(M.rb-M.ra)*H;let U;if(l==="round"){const O=T-M.tx*H*M.len,Y=C-M.ty*H*M.len,J=I-M.tz*H*M.len;U=Math.sqrt(O*O+Y*Y+J*J)-F}else{const O=T*M.s1[0]+C*M.s1[1]+I*M.s1[2],Y=T*M.s2[0]+C*M.s2[1]+I*M.s2[2],J=(l==="tri"?AS(O,Y,F-s*1.732):hu(O,Y,F-s,(l==="rect"?c:F)-s))-s;U=co(J,Math.max(-N-M.e0,N-M.len-M.e1))}U<S&&(S=U)}}return S}}}function E1(n){let t=zp.get(n);if(t)return t;const e=n.prims.map(PS),i=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const o of e)if(!o.sub)for(let l=0;l<3;l++)i[l]=Math.min(i[l],o.bb[l]),i[l+3]=Math.max(i[l+3],o.bb[l+3]);i[2]=Math.max(i[2],-b1);const s=n.clip,a=n.whole?[...n.whole]:[...i];let r;if(s){const o=TS(n);r=[s[0]-o,s[1]-o,s[2]+o,s[3]+o],i[0]=Math.max(i[0],r[0]),i[1]=Math.max(i[1],r[1]),i[3]=Math.min(i[3],r[2]),i[4]=Math.min(i[4],r[3])}return t={prims:e,bb:i,exact:n.prims.every(o=>o.t!=="ell"&&!o.lift&&!(o.t!=="tube"&&o.k)),...s?{clip:s,draw:r,whole:a}:{}},zp.set(n,t),t}function ir(n,t,e,i){const s=n[0]-t>0?n[0]-t:t-n[3]>0?t-n[3]:0,a=n[1]-e>0?n[1]-e:e-n[4]>0?e-n[4]:0,r=n[2]-i>0?n[2]-i:i-n[5]>0?i-n[5]:0;return Math.sqrt(s*s+a*a+r*r)}function LS(n,t,e,i,s){const a=IS(n,t,e,i),r=n.draw;return r?Math.max(a,r[0]-t,t-r[2],r[1]-e,e-r[3]):a}function IS(n,t,e,i,s){let a=1e9;for(const r of n.prims){const o=ir(r.bb,t,e,i);if(r.sub){if(o>Math.abs(a)+r.k)continue;const c=-r.d(t,e,i);if(r.k>0){const h=Math.max(r.k-Math.abs(a-c),0)/r.k;a=Math.max(a,c)+h*h*r.k/4}else a=Math.max(a,c);continue}if(o>a+r.k)continue;const l=r.d(t,e,i);if(r.k>0){const c=Math.max(r.k-Math.abs(a-l),0)/r.k;a=Math.min(a,l)-c*c*r.k/4}else a=Math.min(a,l)}return Math.max(a,-(i+b1))}function DS(n,t,e){const i=t-n.x,s=e-n.y,a=Math.cos(n.yaw),r=Math.sin(n.yaw);return[i*a+s*r,-i*r+s*a]}function US(n,t,e,i){const s=E1(n),[a,r]=DS(n,t,e);return a<s.bb[0]||r<s.bb[1]||i<0||a>s.bb[3]||r>s.bb[4]||i>s.bb[5]?!1:LS(s,a,r,i)<0}const NS=n=>({...n,x:0,y:0,yaw:n.yaw*Math.PI/180}),FS=[...["localhost","127.0.0.1"].includes(globalThis.location?.hostname??"")?["/landmarks/"]:[],"https://chaboud.github.io/pewpew-play/strollzilla/landmarks/"],OS=n=>Math.max(6e3,Math.min(32e3,n?Math.max(n[0],n[1]*.5)*95:9e3)),zS=150,BS=Vt+ai+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uUp, uTall; in vec3 position; in vec3 normal; in vec4 color, glow; out vec3 vP, vN, vW; out vec4 vC, vG;
void main() { vec3 q = position; vec4 p = modelMatrix * vec4(q.x, q.y - (1.0 - uUp) * uTall, q.z, 1.0); vP = bend(p.xyz); vN = normal; vW = position; vC = color; vG = glow; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,HS=Vt+fn+Wo+`
uniform float uFoot, uTall;
in vec3 vP, vN, vW; in vec4 vC, vG; out vec4 o;
void main() {
  vec3 n = normalize(vN), v = normalize(vP), c; float px = length(vP) * 0.0014; stand(vP, dot(n, v) > 0.0 ? -n : n);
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
  if (uHour.y > 0.005) {
    // after dark people light what they are proud of: lamps at its foot that thin out as they climb, and a second set for the top of a tall one. An iron tower
    // is lit from inside, and what gives light of its own gives it
    float up = max(vW.y - uFoot, 0.0), t = up / max(uTall, 1.0), wash = 0.62 * exp(-up / (14.0 + 0.45 * uTall)) + 0.30 * smoothstep(0.55, 1.0, t) * smoothstep(50.0, 120.0, uTall);
    if (vC.a > 0.1 && vC.a < 0.3) c += vC.rgb * vC.rgb * vec3(1.0, 0.62, 0.24) * (1.15 + 0.9 * wash) * (0.7 + 0.6 * noise(vec2(vW.x + vW.z, vW.y) * 0.16)) * uHour.y;
    else if (vC.a < 0.1) c += vC.rgb * vC.rgb * vec3(1.0, 0.76, 0.48) * wash * (0.55 + 0.45 * (1.0 - abs(n.y))) * uHour.y;
    c += vG.rgb * vG.rgb * vG.a * 4.0 * uHour.y * 0.8;
  }
  o = film(air(c, vP));
}`;class GS{constructor(t,e){this.jobs=t,this.heightAt=e}group=new hn;cells=new Map;stands=new Map;mat=()=>new je({glslVersion:Ve,vertexShader:BS,fragmentShader:HS,side:Ne,uniforms:{...Ft,uUp:{value:0},uTall:{value:0},uFoot:{value:0}}});sizes={};list=fetch("./monuments.json").then(t=>t.json()).then(t=>(this.sizes=t.sizes,t.list)).catch(()=>[]);near=[];nearKey="";asking=0;async read(t){for(const e of FS)try{const i=await fetch(e+t);if(i.ok&&i.headers.get("content-type")?.includes("json"))return await i.json()}catch{}return null}cell(t,e){const i=`${t}_${e}`;let s=this.cells.get(i);return s||this.cells.set(i,s=this.read(`near/${i}.json`).then(a=>a??[])),s}around(t,e,i){const s=[];for(let a=Math.floor((e-i)/2);a<=Math.floor((e+i)/2);a++)for(let r=Math.floor((t-i)/2);r<=Math.floor((t+i)/2);r++)s.push(this.cell(r,a));return s}async regions(t,e,i,s){const a=(await Promise.all(this.around(_i((t+i)/2),bn((e+s)/2),.05))).flat(),r=[];for(const o of a){const l=o.region?.map(([c,h])=>[sn(c),Qe(h)]);l?.some(([c,h])=>c>t-2e-5&&c<i+2e-5&&h>e-2e-5&&h<s+2e-5)&&r.push(l)}return r}update(t,e,i){const s=`${Math.floor(t.at.lon*20)}/${Math.floor(t.at.lat*20)}`;s!==this.nearKey&&(this.nearKey=s,Promise.all(this.around(t.at.lon,t.at.lat,Math.min(1.9,.3/Math.cos(t.at.lat*Math.PI/180)))).then(o=>{this.near=o.flat()}));for(const o of this.near){if(this.stands.has(o.id))continue;const l=Math.hypot(qn(sn(o.lon)-t.mx),Qe(o.lat)-t.my)*t.k,c=OS(this.sizes[o.id]);l<c&&this.stands.set(o.id,{e:o,far:c,grown:0,def:null,lm:null,mesh:null,anchor:Qa({lon:o.lon,lat:o.lat,alt:0}),based:!1,reach:0,base:0,asked:!1,failed:0})}const a=[...this.stands.values()].map(o=>({s:o,d:Math.hypot(qn(o.anchor.mx-t.mx),o.anchor.my-t.my)*t.k})).sort((o,l)=>o.d/o.s.far-l.d/l.s.far);let r=0;for(const{s:o,d:l}of a){const c=r++<zS;if(!o.mesh){l>o.far*1.1&&!o.asked?this.stands.delete(o.e.id):c&&!o.asked&&e>o.failed&&this.asking<3&&this.load(o,e);continue}if(l>o.far*1.1||!c&&o.grown<=0){this.group.remove(o.mesh),o.mesh.geometry.dispose(),o.mesh.material.dispose(),this.stands.delete(o.e.id);continue}const h=o.mesh.material.uniforms;if(!o.based){const f=this.heightAt(o.e.lon,o.e.lat);f>-1/0&&(o.base=o.base?o.base+(f-o.base)*Math.min(1,i*3):f,o.anchor.alt=o.base)}o.grown=Math.max(0,Math.min(1,o.grown+(c?i:-i)/1.2));const u=Math.max(0,Math.min(1,(o.far-l)/(.08*o.far)));h.uUp.value=Math.min(o.grown,u*u*(3-2*u)),o.mesh.visible=h.uUp.value>0,t.place(o.mesh,o.anchor)}}async load(t,e){t.asked=!0,this.asking++;try{const i=await this.read(`${t.e.id}.json`);if(!i)throw new Error("not in the store");const s=(await this.jobs.ask({do:"landmark",def:i})).landmark,a=new ve,r=this.mat();a.setAttribute("position",new ie(s.pos,3)),a.setAttribute("normal",new ie(s.nrm,3,!0)),a.setAttribute("color",new ie(s.col,4,!0)),a.setAttribute("glow",new ie(s.glow,4,!0)),a.setIndex(new ie(s.idx,1)),a.computeBoundingSphere(),r.uniforms.uTall.value=i.h,r.uniforms.uFoot.value=s.based?i.base??0:0,t.def=i,t.based=s.based,t.reach=s.reach,t.base=i.base??0,t.lm=NS(i),E1(t.lm),t.mesh=new Jt(a,r),t.mesh.visible=!1,this.group.add(t.mesh)}catch(i){t.failed=e+20,console.warn(`landmark ${t.e.id}:`,i.message)}finally{t.asked=!1,this.asking--}}wide(t){const e=this.sizes[t];return e?3.4*Math.max(e[0],e[1]*.6):0}at(t){for(const e of this.stands.values()){if(!e.lm||!e.def)continue;const i=Le({lon:e.e.lon,lat:e.e.lat,alt:e.base},t);if(!(Math.hypot(...i)>e.reach+5)&&US(e.lm,i[0],-i[2],i[1]))return{id:e.def.id,name:e.def.name}}return null}get count(){let t=0;for(const e of this.stands.values())e.mesh&&t++;return t}get waiting(){let t=0;for(const e of this.stands.values())e.asked&&t++;return t}}const VS=32,Pn=300,Gp=2600,$a=31,Vp=Pn/($a-1);function WS(n,t,e,i){const s=e*Pn,a=i*Pn,r=c=>t.mx+c/t.k,o=c=>t.my-c/t.k,l=new Float32Array($a*$a);for(let c=0;c<$a;c++)for(let h=0;h<$a;h++)l[c*$a+h]=n.ground(r(s+h*Vp),o(a+c*Vp));return{i:e,j:i,h:l,blocks:n.blocks(r(s),o(a+Pn),r(s+Pn),o(a))}}const Wp=14,qS=4,$S=Vt+ai+`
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
}`,XS=Vt+fn+Wo+`
in vec3 vP, vN, vW, vF; flat in float vOut; uniform vec4 uPaint; out vec4 o;
void main() {
  vec3 n = normalize(vN), f = normalize(vF); float px = length(vP) * 0.0011 + 0.25 * max(length(dFdx(vP)), length(dFdy(vP)));
  stand(vP, n); vec3 c = vOut > 0.5 ? facade(vW, f, n, normalize(vP), uPaint.rgb, uPaint.w, px) : inside(vW, n);
  o = film(air(c, vP));
}`,YS=Vt+ai+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position; in vec3 normal; in vec4 wall; out vec3 vP, vN, vW; out float vOut;
void main() { vP = bend((modelMatrix * vec4(position, 1.0)).xyz); vN = mat3(modelMatrix) * normal; vW = wall.xyz; vOut = wall.w; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,jS=Vt+fn+`
in vec3 vP, vN, vW; in float vOut; out vec4 o;
void main() {
  if (vOut < 0.12) discard;
  vec3 n = normalize(vN); float a = noise(vW.xz * 1.1), b = noise(vW.xz * 3.7 + 9.0);
  n = normalize(n + 0.5 * vec3(noise(vW.xz * 2.3) - 0.5, 0.0, noise(vW.zx * 2.3 + 5.0) - 0.5));
  stand(vP, n); o = film(air(mix(vec3(0.30, 0.27, 0.24), vec3(0.52, 0.47, 0.41), a) * (0.6 + 0.7 * b) * light(n), vP));
}`,qp=new ie(new Uint16Array([0,1,2,0,2,3]),1),KS=(()=>{const n=VS+1,t=[];for(let e=0;e<n-1;e++)for(let i=0;i<n-1;i++){const s=e*n+i;t.push(s,s+1,s+n+1,s,s+n+1,s+n)}return new ie(Uint16Array.from(t),1)})();class ZS{constructor(t,e){this.site=t,this.cities=e,this.worker.onmessage=i=>{this.out--,i.data.run===this.run&&this.answer(i.data),this.waiting.splice(0).forEach(s=>s())},this.worker.onerror=i=>console.error("wreck:",i.message),this.group.visible=!1}group=new hn;mat=new je({glslVersion:Ve,vertexShader:$S,fragmentShader:XS,uniforms:{...Ft,uCell:{value:1},uL:{value:new z},uB:{value:new z},uYaw:{value:new Gt(1,0)},uBYaw:{value:new Gt(1,0)},uWall:{value:new Xt},uPaint:{value:new Xt}}});heap=new je({glslVersion:Ve,vertexShader:YS,fragmentShader:jS,uniforms:{...Ft}});grids=new Map;pieces=new Map;heaps=new Map;standing=new Map;poses=new Map;bursts=[];worker=new Worker(new URL(""+new URL("wreck.worker-COkOrWfY.js",import.meta.url).href,import.meta.url),{type:"module"});frame=null;run=0;sent=new Set;queue=[];out=0;owed=0;idle=0;struck=!1;heard={felled:0,landed:[]};busy=!1;ms=0;waiting=[];tell(t){this.worker.postMessage(t)}here(t){const e=this.frame;return[qn(sn(t.lon)-e.mx)*e.k,-(Qe(t.lat)-e.my)*e.k,t.alt]}geo(t,e,i){const s=this.frame;return{lon:_i(s.mx+t/s.k),lat:bn(s.my-e/s.k),alt:i}}left(t){if(!this.frame)return!1;const e=this.here(t);return Math.hypot(e[0],e[1])>Gp}open(t){this.frame={mx:sn(t.lon),my:Qe(t.lat),k:kr(t.lat)},this.run++,this.sent.clear(),this.queue.length=0,this.busy=!1,this.owed=0,this.tell({do:"open",run:this.run,frame:this.frame})}give(t,e){const i=`${t}_${e}`;this.sent.has(i)||(this.sent.add(i),this.tell({do:"patch",patch:WS(this.site,this.frame,t,e)}))}near(t,e){(!this.frame||!this.standing.size&&!this.busy&&!this.struck&&this.left(t))&&this.open(t);const i=this.queue.shift();if(i){this.give(i[0],i[1]);return}const[s,a]=this.here(t),r=Math.floor(s/Pn),o=Math.floor(a/Pn);if(!(Math.hypot(s,a)>Gp*1.4)){for(const[l,c]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]])if(!this.sent.has(`${r+l}_${o+c}`)&&e(this.geo((r+l+.5)*Pn,(o+c+.5)*Pn,0))){this.give(r+l,o+c);return}}}hit(t){this.frame||this.open(t.at);const[e,i]=this.here(t.at),s=Math.floor(e/Pn),a=Math.floor(i/Pn),r=t.r+40;for(let o=a-1;o<=a+1;o++)for(let l=s-1;l<=s+1;l++)this.sent.has(`${l}_${o}`)||(e>l*Pn-r&&e<(l+1)*Pn+r&&i>o*Pn-r&&i<(o+1)*Pn+r?this.give(l,o):this.queue.some(c=>c[0]===l&&c[1]===o)||this.queue.push([l,o]));this.tell({do:"hit",blow:{at:{...t.at},v:[...t.v],r:t.r}}),this.struck=this.busy=!0,this.idle=0,this.bursts.push({at:{...t.at},r:t.r,v:[0,0,0],kind:"chips"})}tick(){this.frame&&this.struck&&(this.busy||this.idle++<30)&&(this.owed=Math.min(this.owed+1,8),this.out<2&&(this.tell({do:"step",ticks:this.owed}),this.out++,this.owed=0));const t=this.heard;return(t.felled||t.landed.length)&&(this.heard={felled:0,landed:[]}),t}async caught(){for(;this.out>0;)await new Promise(t=>this.waiting.push(t))}solid(t){if(!this.standing.size)return null;const[e,i,s]=this.here(t);for(const[a,{solid:r}]of this.standing){if(!r||s<r.oz)continue;const o=Math.cos(r.yaw),l=Math.sin(r.yaw),c=Math.floor((e*o+i*l-r.ox)/r.cell),h=Math.floor((-e*l+i*o-r.oy)/r.cell),u=Math.floor((s-r.oz)/r.cell);if(c>=0&&h>=0&&c<r.nx&&h<r.ny&&u<r.nz&&r.mat[c+r.nx*(h+r.ny*u)])return a}return null}*tops(){for(const t of this.standing.values())yield[t.id,t.top]}get opened(){return this.standing.size>0}answer(t){this.busy=t.busy,t.busy&&(this.idle=0),this.ms+=(t.ms/t.ticks-this.ms)*.08,this.heard.felled+=t.felled.length;for(const e of t.standing){const i=e.id.indexOf("#"),s=!this.standing.has(e.id);this.standing.set(e.id,e),this.put(this.grids,e.id,e.mesh,e.id),s&&this.cities.hide(e.id.slice(0,i),e.id.slice(i+1))}for(const e of t.pieces)this.put(this.pieces,e.id,e.mesh,e.of);for(let e=0;e<t.poses.length;e+=Wp)this.poses.set(t.poses[e],t.poses.subarray(e,e+Wp));for(const e of t.gone)this.put(this.pieces,e,null,""),this.poses.delete(e);for(const e of t.heaps)this.lay(e.key,e.pos,e.nrm,e.wall);for(let e=0;e<t.puffs.length;e+=qS)this.bursts.push({at:this.geo(t.puffs[e],t.puffs[e+1],t.puffs[e+2]),r:t.puffs[e+3],v:[0,0,0],kind:"dust"});for(let e=0;e<t.landed.length;e+=4)this.heard.landed.push({at:this.geo(t.landed[e],t.landed[e+1],t.landed[e+2]),r:t.landed[e+3]})}put(t,e,i,s){const a=t.get(e);if(!i){a&&(this.group.remove(a),a.geometry.dispose(),t.delete(e));return}const r=new Ws;if(r.setIndex(qp),r.setAttribute("face",new kn(i.faces,4)),r.instanceCount=i.faces.length/4,r.boundingSphere=new _a(new z(i.ball[0],i.ball[2],-i.ball[1]),i.ball[3]),a){a.geometry.dispose(),a.geometry=r,Object.assign(a.userData.look,{cell:i.cell}),a.userData.look.l.set(...i.l);return}const o=new Jt(r,this.mat),l=this.look(i,s);o.userData.look=l,o.onBeforeRender=()=>{const c=this.mat.uniforms;c.uCell.value=l.cell,c.uL.value=l.l,c.uB.value=l.b,c.uYaw.value=l.yaw,c.uBYaw.value=l.byaw,c.uWall.value=l.wall,c.uPaint.value=l.paint,this.mat.uniformsNeedUpdate=!0},this.group.add(o),t.set(e,o)}look(t,e){const i=this.frame,s=e.indexOf("#"),a=this.cities.paint(e.slice(0,s),e.slice(s+1))??{col:[.7,.68,.64],kind:1.5,x:i.mx,y:i.my,unit:i.k,base:0};return{cell:t.cell,l:new z(...t.l),b:new z(...t.b),yaw:new Gt(Math.cos(t.yaw),Math.sin(t.yaw)),byaw:new Gt(Math.cos(t.byaw),Math.sin(t.byaw)),wall:new Xt((i.mx-a.x)*a.unit,(i.my-a.y)*a.unit,a.unit/i.k,a.base),paint:new Xt(...a.col,a.kind)}}lay(t,e,i,s){const a=this.heaps.get(t);if(!e){a&&(this.group.remove(a),a.geometry.dispose(),this.heaps.delete(t));return}const r=new ve;if(r.setIndex(KS),r.setAttribute("position",new ie(e,3)),r.setAttribute("normal",new ie(i,3)),r.setAttribute("wall",new ie(s,4)),r.computeBoundingSphere(),a){a.geometry.dispose(),a.geometry=r;return}const o=new Jt(r,this.heap);this.group.add(o),this.heaps.set(t,o)}update(t,e){if(this.group.visible=!!this.frame&&this.standing.size>0,!this.group.visible)return;const i=this.frame;t.place(this.group,{mx:i.mx,my:i.my,alt:0,k:i.k});for(const[s,a]of this.poses){const r=this.pieces.get(s);if(!r)continue;const o=a[13]===1;if(o&&r.userData.still)continue;const l=r.userData.seen?1-Math.exp(-e*22):1;Hh.set(a[1],a[3],-a[2]),r.position.lerp(Hh,l),$p.set(a[4],a[6],-a[5],a[7]),r.quaternion.slerp($p,l),r.userData.seen=!0,r.userData.still=o&&r.position.distanceToSquared(Hh)<1e-4,!o&&a[11]>20&&Math.hypot(a[8],a[9],a[10])>6&&Math.random()<e*5&&this.bursts.push({at:this.geo(a[1],a[2],a[3]),r:Math.min(26,a[12]*1.1),v:[a[8]*.25,a[10]*.2,-a[9]*.25],kind:"dust"})}}drop(){for(const t of[this.grids,this.pieces,this.heaps]){for(const e of t.values())this.group.remove(e),e.geometry.dispose();t.clear()}this.standing.clear(),this.poses.clear(),this.frame=null,this.run++,this.busy=this.struck=!1,this.owed=0,this.tell({do:"drop"})}get counts(){return{grids:this.grids.size,pieces:this.pieces.size,heaps:this.heaps.size}}warm(){const t=new Ws;t.setIndex(qp),t.setAttribute("face",new kn(new Uint16Array(4),4)),t.instanceCount=1;const e=new ve;for(const[i,s]of[["position",3],["normal",3],["wall",4]])e.setAttribute(i,new ie(new Float32Array(3*s),s));return[new Jt(t,this.mat),new Jt(e,this.heap)]}}const $p=new Ar,Hh=new z;class JS{scene=new I0;eye=new X_;jobs=new MS;snow=new c5(h5);ground_;streets;marks;cities;wreck;dust;scars=new Xb;sky=q5();heavens;changed=new Set;recall=async()=>{};last=null;constructor(t){this.heavens=new G5(t,this.sky),this.jobs.ask({do:"clouds"}).then(i=>this.heavens.noise(i.clouds)),this.streets=new mS(this.jobs,(i,s,a,r)=>this.marks.regions(i,s,a,r)),this.ground_=new wS(this.jobs,t,this.streets,this.snow);{const i=new ps(Z5(),ru,ru);i.wrapS=i.wrapT=pr,i.minFilter=pi,i.magFilter=Pe,i.generateMipmaps=!0,i.anisotropy=Math.min(4,t.capabilities.getMaxAnisotropy()),i.needsUpdate=!0,Ft.uGrain.value=i}this.marks=new GS(this.jobs,(i,s)=>this.ground_.heightAt(i,s)),this.cities=new K5(this.jobs,(i,s,a,r)=>this.marks.regions(i,s,a,r));const e=(i,s)=>{const a=this.ground_.heightAt(_i(i),bn(s));return a>-1/0?a:0};this.wreck=new ZS({blocks:(i,s,a,r)=>this.cities.blocks(i,s,a,r),ground:e},this.cities),this.dust=new x5((i,s)=>Math.max(-50,this.ground_.heightAt(i,s))),this.cities.onTile=i=>{this.recall(i).then(()=>this.wear(i))},this.scene.add(this.ground_.group,this.streets.group,this.cities.group,this.marks.group,this.wreck.group,this.sky,this.dust.group,this.heavens.drops.mesh)}set(t){this.heavens.set(t),this.streets.reach.value=t.reach,this.streets.plenty=t.plenty,this.cities.far=t.city}wear(t){for(const[e,i]of this.scars.tiles.get(t)??[])this.cities.isHidden(t,e)||this.cities.cut(t,e,i/10)}ground(t,e){const i=this.ground_.heightAt(t,e);return i>-1/0?Math.max(i,0):i}meets(t){const e=this.marks.at(t);if(e)return{kind:"landmark",id:e.id,name:e.name};if(this.streets.at(t))return{kind:"landmark",id:"bridge",name:"a bridge"};const i=this.wreck.solid(t);if(i)return{kind:"building",id:i};const s=this.cities.at(t);return s?{kind:"building",id:`${s.tile}#${s.id}`}:null}craft=Ho;turn=0;feel(){const t=this.craft,e=[[0,0]],i=Math.ceil(t.wing/6),s=t.nose>6?Math.ceil(t.nose/8):0,a=t.tail>7?Math.ceil(t.tail/9):0;for(let r=1;r<=i;r++)for(const o of[-1,1])e.push([-t.tail*.3*r/i*(t.wing>10?1:0),o*t.wing*r/i]);for(let r=1;r<=s;r++)e.push([t.nose*r/s,0]);for(let r=1;r<=a;r++)e.push([-t.tail*r/a,0]);return e}touches(t,e,i){return this.feel().some(([s,a])=>this.meets(le(t,e[0]*a+i[0]*s,e[1]*a+i[1]*s,e[2]*a+i[2]*s))!==null)}strike(t,e,i){const s=this.feel();this.turn++;for(let a=0;a<s.length;a++){const[r,o]=s[s.length>5?(a+this.turn)%s.length:a],l=r||o?le(t,e[0]*o+i[0]*r,e[1]*o+i[1]*r,e[2]*o+i[2]*r):t,c=this.meets(l);if(c)return c.kind==="landmark"?c:this.last&&Math.hypot(...Le(this.last,t))<5?null:(this.last={...t},s.length>5?{...c,at:l}:c)}return null}hit(t,e,i){this.wreck.left(t)&&this.settle(!0),this.wreck.hit({at:t,v:e,r:i})}settle(t=!1){for(const[e,i]of this.wreck.tops()){const s=e.indexOf("#"),a=e.slice(0,s),r=e.slice(s+1);this.scars.cut(a,r,i)&&this.changed.add(a),t&&this.cities.cut(a,r,this.scars.topOf(a,r)??i)}t&&this.wreck.drop()}mend(){this.wreck.drop();for(const[t,e]of this.scars.tiles){this.changed.add(t);for(const i of e.keys())this.cities.cut(t,i,1/0)}for(const t of this.cities.tiles.values())for(const e of[...t.hidden])this.cities.cut(t.key,e,1/0);this.scars.clear()}tick(){return this.wreck.tick()}ready(t){t.alt-this.ground(t.lon,t.lat)<900&&this.wreck.near(t,e=>this.cities.ready(e)&&this.ground_.ready(e.lon,e.lat,13))}warm(t,e,i=[]){const s=new I0;for(const a of[...this.wreck.warm(),...this.dust.warm(),...this.streets.warm(),...i])a.frustumCulled=!1,s.add(a);lc(t,[s],e,au),this.heavens.bounce.warm(),this.heavens.picture.render(s,e,.01)}primed=!1;prime(t,e){if(this.primed)return;this.primed=!0;const i=this.heavens.picture.renderer,s=new Wn(4,4),a=i.getRenderTarget();i.setRenderTarget(s);const r=e.visible,o=[];e.visible=!0;for(const l of[this.cities.group,this.marks.group,this.ground_.group,e])l.traverse(c=>{c.frustumCulled&&(c.frustumCulled=!1,o.push(c))});lc(i,[this.cities.group,this.marks.group,this.ground_.group,e],t,au),e.visible=r;for(const l of o)l.frustumCulled=!0;i.setRenderTarget(a),s.dispose()}draw(t,e,i,s){this.eye.set(t),Ft.uEye.value=Math.max(0,t.alt),Ft.uTime.value=e%3600;const a=Math.max(0,this.ground_.heightAt(t.lon,t.lat));this.high=t.alt-a,this.lies(t,a,i),this.heavens.update(this.eye,a,i),this.streets.update(this.eye,e,s,this.high),this.ground_.update(this.eye,e),this.cities.update(this.eye,e,s),this.marks.update(this.eye,e,i),this.wreck.update(this.eye,i);for(const r of this.wreck.bursts.splice(0))this.dust.burst(r);this.dust.update(this.eye,i)}lies(t,e,i){const s=this.heavens.real?this.heavens.skies:null,a=s?s.told+1:0;a!==this.heard&&(this.heard=a,this.snow.said=s?(o,l)=>s.round(o,l):null,this.snow.turn++);const r=this.snow.at(t.lon,t.lat);this.line=Math.abs(r-this.line)>4e3||i<=0?r:this.line+(r-this.line)*(1-Math.exp(-i/1.4)),Ft.uSnow.value=this.line-t.alt,Ft.uLeaves.value.set(...sS(t.lat,p1(this.snow.season,t.lat,new Date))),this.heavens.lying=Math.max(0,Math.min(1,(e-this.line)/400+.3))}heard=0;line=9e3;high=0;show(t,e,i){this.heavens.show(this.scene,t,[this.cities.group,this.streets.group,this.marks.group,this.wreck.group,...i],[this.ground_.group],e,this.high)}}const T1="Terrain: Mapterhorn (mapterhorn.com/attribution)";var QS=Object.defineProperty,tE=Math.pow,be=(n,t)=>QS(n,"name",{value:t,configurable:!0}),cn=(n,t,e)=>new Promise((i,s)=>{var a=l=>{try{o(e.next(l))}catch(c){s(c)}},r=l=>{try{o(e.throw(l))}catch(c){s(c)}},o=l=>l.done?i(l.value):Promise.resolve(l.value).then(a,r);o((e=e.apply(n,t)).next())});be((n,t)=>{let e=!1,i="",s=L.GridLayer.extend({createTile:be((a,r)=>{let o=document.createElement("img"),l=new AbortController,c=l.signal;return o.cancel=()=>{l.abort()},e||(n.getHeader().then(h=>{h.tileType===1||h.tileType===6?console.error("Error: archive contains vector tiles, but leafletRasterLayer is for displaying raster tiles. See https://github.com/protomaps/PMTiles/tree/main/js for details."):h.tileType===2?i="image/png":h.tileType===3?i="image/jpeg":h.tileType===4?i="image/webp":h.tileType===5&&(i="image/avif")}),e=!0),n.getZxy(a.z,a.x,a.y,c).then(h=>{if(h){let u=new Blob([h.data],{type:i}),f=window.URL.createObjectURL(u);o.src=f}else o.style.display="none";o.cancel=void 0,r(void 0,o)}).catch(h=>{if(h.name!=="AbortError")throw h}),o},"createTile"),_removeTile:be(function(a){let r=this._tiles[a];r&&(r.el.cancel&&r.el.cancel(),r.el.src&&window.URL.revokeObjectURL(r.el.src),r.el.width=0,r.el.height=0,r.el.deleted=!0,L.DomUtil.remove(r.el),delete this._tiles[a],this.fire("tileunload",{tile:r.el,coords:this._keyToTileCoords(a)}))},"_removeTile")});return new s(t)},"leafletRasterLayer");var eE=be(n=>(t,e)=>{if(e instanceof AbortController)return n(t,e);let i=new AbortController;return n(t,i).then(s=>e(void 0,s.data,s.cacheControl||"",s.expires||""),s=>e(s)).catch(s=>e(s)),{cancel:be(()=>i.abort(),"cancel")}},"v3compat"),nE=class{constructor(t){this.tilev4=be((e,i)=>cn(this,null,function*(){if(e.type==="json"){let d=e.url.substr(10),g=this.tiles.get(d);if(g||(g=new Xp(d),this.tiles.set(d,g)),this.metadata){let m=yield g.getTileJson(e.url);return i.signal.throwIfAborted(),{data:m}}let v=yield g.getHeader();return i.signal.throwIfAborted(),(v.minLon>=v.maxLon||v.minLat>=v.maxLat)&&console.error(`Bounds of PMTiles archive ${v.minLon},${v.minLat},${v.maxLon},${v.maxLat} are not valid.`),{data:{tiles:[`${e.url}/{z}/{x}/{y}`],minzoom:v.minZoom,maxzoom:v.maxZoom,bounds:[v.minLon,v.minLat,v.maxLon,v.maxLat]}}}let s=new RegExp(/pmtiles:\/\/(.+)\/(\d+)\/(\d+)\/(\d+)/),a=e.url.match(s);if(!a)throw new Error("Invalid PMTiles protocol URL");let r=a[1],o=this.tiles.get(r);o||(o=new Xp(r),this.tiles.set(r,o));let l=a[2],c=a[3],h=a[4],u=yield o?.getZxy(+l,+c,+h,i.signal);if(i.signal.throwIfAborted(),u)return{data:new Uint8Array(u.data),cacheControl:u.cacheControl,expires:u.expires};let f=yield o.getHeader();if(f.tileType===1||f.tileType===6){if(this.errorOnMissingTile)throw new Error("Tile not found.");return{data:new Uint8Array}}return{data:null}}),"tilev4"),this.tile=eE(this.tilev4),this.tiles=new Map,this.metadata=t?.metadata||!1,this.errorOnMissingTile=t?.errorOnMissingTile||!1}add(t){this.tiles.set(t.source.getKey(),t)}get(t){return this.tiles.get(t)}};be(nE,"Protocol");function A1(n,t){return(t>>>0)*4294967296+(n>>>0)}be(A1,"toNum");function R1(n,t){let e=t.buf,i=e[t.pos++],s=(i&112)>>4;if(i<128||(i=e[t.pos++],s|=(i&127)<<3,i<128)||(i=e[t.pos++],s|=(i&127)<<10,i<128)||(i=e[t.pos++],s|=(i&127)<<17,i<128)||(i=e[t.pos++],s|=(i&127)<<24,i<128)||(i=e[t.pos++],s|=(i&1)<<31,i<128))return A1(n,s);throw new Error("Expected varint not more than 10 bytes")}be(R1,"readVarintRemainder");function Xa(n){let t=n.buf,e=t[n.pos++],i=e&127;return e<128||(e=t[n.pos++],i|=(e&127)<<7,e<128)||(e=t[n.pos++],i|=(e&127)<<14,e<128)||(e=t[n.pos++],i|=(e&127)<<21,e<128)?i:(e=t[n.pos],i|=(e&15)<<28,R1(i,n))}be(Xa,"readVarint");function sf(n,t,e,i,s){return s===0?i!==0?[n-1-e,n-1-t]:[e,t]:[t,e]}be(sf,"rotate");function C1(n,t,e){if(n>26)throw new Error("Tile zoom level exceeds max safe number limit (26)");if(t>=1<<n||e>=1<<n)throw new Error("tile x/y outside zoom level bounds");let i=((1<<n)*(1<<n)-1)/3,s=n-1,[a,r]=[t,e];for(let o=1<<s;o>0;o>>=1){let l=a&o,c=r&o;i+=(3*l^c)*(1<<s),[a,r]=sf(o,a,r,l,c),s--}return i}be(C1,"zxyToTileId");function P1(n){let t=3*n+1;return t<4294967296?31-Math.clz32(t):63-Math.clz32(t/4294967296)}be(P1,"tileIdToZ");function iE(n){let t=P1(n)>>1;if(t>26)throw new Error("Tile zoom level exceeds max safe number limit (26)");let e=((1<<t)*(1<<t)-1)/3,i=n-e,s=0,a=0,r=1<<t;for(let o=1;o<r;o<<=1){let l=o&i/2,c=o&(i^l);[s,a]=sf(o,s,a,l,c),i=i/2,s+=l,a+=c}return[t,s,a]}be(iE,"tileIdToZxy");var sE=(n=>(n[n.Unknown=0]="Unknown",n[n.None=1]="None",n[n.Gzip=2]="Gzip",n[n.Brotli=3]="Brotli",n[n.Zstd=4]="Zstd",n))(sE||{});function Cc(n,t){return cn(this,null,function*(){if(t===1||t===0)return n;if(t===2){if(typeof globalThis.DecompressionStream>"u")return Wb(new Uint8Array(n));let e=new Response(n).body;if(!e)throw new Error("Failed to read response stream");let i=e.pipeThrough(new globalThis.DecompressionStream("gzip"));return new Response(i).arrayBuffer()}throw new Error("Compression method not supported")})}be(Cc,"defaultDecompress");var aE=(n=>(n[n.Unknown=0]="Unknown",n[n.Mvt=1]="Mvt",n[n.Png=2]="Png",n[n.Jpeg=3]="Jpeg",n[n.Webp=4]="Webp",n[n.Avif=5]="Avif",n[n.Mlt=6]="Mlt",n))(aE||{});function k1(n){return n===1?".mvt":n===2?".png":n===3?".jpg":n===4?".webp":n===5?".avif":n===6?".mlt":""}be(k1,"tileTypeExt");var rE=127;function L1(n,t){let e=0,i=n.length-1;for(;e<=i;){let s=i+e>>1,a=t-n[s].tileId;if(a>0)e=s+1;else if(a<0)i=s-1;else return n[s]}return i>=0&&(n[i].runLength===0||t-n[i].tileId<n[i].runLength)?n[i]:null}be(L1,"findTile");var oE=class{constructor(t){this.file=t}getKey(){return this.file.name}getBytes(t,e){return cn(this,null,function*(){return{data:yield this.file.slice(t,t+e).arrayBuffer()}})}};be(oE,"FileSource");var I1=class{constructor(t,e=new Headers,i=void 0){var s,a;this.url=t,this.customHeaders=e,this.credentials=i,this.mustReload=!1;let r="";"navigator"in globalThis&&(r=(a=(s=globalThis.navigator)==null?void 0:s.userAgent)!=null?a:"");let o=r.indexOf("Windows")>-1,l=/Chrome|Chromium|Edg|OPR|Brave/.test(r);this.chromeWindowsNoCache=!1,o&&l&&(this.chromeWindowsNoCache=!0)}getKey(){return this.url}setHeaders(t){this.customHeaders=t}getBytes(t,e,i,s){return cn(this,null,function*(){let a,r;i?r=i:(a=new AbortController,r=a.signal);let o=new Headers(this.customHeaders);o.set("range",`bytes=${t}-${t+e-1}`);let l;this.mustReload?l="reload":this.chromeWindowsNoCache&&(l="no-store");let c=yield fetch(this.url,{signal:r,cache:l,headers:o,credentials:this.credentials});if(t===0&&c.status===416){let f=c.headers.get("Content-Range");if(!f||!f.startsWith("bytes */"))throw new Error("Missing content-length on 416 response");let d=+f.substr(8);o.set("range",`bytes=0-${d-1}`),c=yield fetch(this.url,{signal:r,cache:"reload",headers:o,credentials:this.credentials})}let h=c.headers.get("Etag");if(h!=null&&h.startsWith("W/")&&(h=null),c.status===416||s&&h&&h!==s)throw this.mustReload=!0,new uu(`Server returned non-matching ETag ${s} after one retry. Check browser extensions and servers for issues that may affect correct ETag headers.`);if(c.status>=300)throw new Error(`Bad response code: ${c.status}`);let u=c.headers.get("Content-Length");if(c.status===200&&(!u||+u>e))throw a&&a.abort(),new Error("Server returned no content-length header or content-length exceeding request. Check that your storage backend supports HTTP Byte Serving.");return{data:yield c.arrayBuffer(),etag:h||void 0,cacheControl:c.headers.get("Cache-Control")||void 0,expires:c.headers.get("Expires")||void 0}})}};be(I1,"FetchSource");var lE=I1;function ui(n,t){let e=n.getUint32(t+4,!0),i=n.getUint32(t+0,!0);return e*tE(2,32)+i}be(ui,"getUint64");function D1(n,t){let e=new DataView(n),i=e.getUint8(7);if(i>3)throw new Error(`Archive is spec version ${i} but this library supports up to spec version 3`);return{specVersion:i,rootDirectoryOffset:ui(e,8),rootDirectoryLength:ui(e,16),jsonMetadataOffset:ui(e,24),jsonMetadataLength:ui(e,32),leafDirectoryOffset:ui(e,40),leafDirectoryLength:ui(e,48),tileDataOffset:ui(e,56),tileDataLength:ui(e,64),numAddressedTiles:ui(e,72),numTileEntries:ui(e,80),numTileContents:ui(e,88),clustered:e.getUint8(96)===1,internalCompression:e.getUint8(97),tileCompression:e.getUint8(98),tileType:e.getUint8(99),minZoom:e.getUint8(100),maxZoom:e.getUint8(101),minLon:e.getInt32(102,!0)/1e7,minLat:e.getInt32(106,!0)/1e7,maxLon:e.getInt32(110,!0)/1e7,maxLat:e.getInt32(114,!0)/1e7,centerZoom:e.getUint8(118),centerLon:e.getInt32(119,!0)/1e7,centerLat:e.getInt32(123,!0)/1e7,etag:t}}be(D1,"bytesToHeader");function af(n){let t={buf:new Uint8Array(n),pos:0},e=Xa(t),i=[],s=0;for(let a=0;a<e;a++){let r=Xa(t);i.push({tileId:s+r,offset:0,length:0,runLength:1}),s+=r}for(let a=0;a<e;a++)i[a].runLength=Xa(t);for(let a=0;a<e;a++)i[a].length=Xa(t);for(let a=0;a<e;a++){let r=Xa(t);r===0&&a>0?i[a].offset=i[a-1].offset+i[a-1].length:i[a].offset=r-1}return i}be(af,"deserializeIndex");var U1=class extends Error{};be(U1,"EtagMismatch");var uu=U1;function rf(n,t){return cn(this,null,function*(){let e=yield n.getBytes(0,16384);if(new DataView(e.data).getUint16(0,!0)!==19792)throw new Error("Wrong magic number for PMTiles archive");let i=e.data.slice(0,rE),s=D1(i,e.etag),a=e.data.slice(s.rootDirectoryOffset,s.rootDirectoryOffset+s.rootDirectoryLength),r=`${n.getKey()}|${s.etag||""}|${s.rootDirectoryOffset}|${s.rootDirectoryLength}`,o=af(yield t(a,s.internalCompression));return[s,[r,o.length,o]]})}be(rf,"getHeaderAndRoot");function of(n,t,e,i,s,a){return cn(this,null,function*(){let r=yield n.getBytes(e,i,a,s.etag),o=yield t(r.data,s.internalCompression),l=af(o);if(l.length===0)throw new Error("Empty directory is invalid");return l})}be(of,"getDirectory");var cE=class{constructor(t=100,e=!0,i=Cc){this.cache=new Map,this.maxCacheEntries=t,this.counter=1,this.decompress=i}getHeader(t){return cn(this,null,function*(){let e=t.getKey(),i=this.cache.get(e);if(i)return i.lastUsed=this.counter++,i.data;let s=yield rf(t,this.decompress);return s[1]&&this.cache.set(s[1][0],{lastUsed:this.counter++,data:s[1][2]}),this.cache.set(e,{lastUsed:this.counter++,data:s[0]}),this.prune(),s[0]})}getDirectory(t,e,i,s,a){return cn(this,null,function*(){let r=`${t.getKey()}|${s.etag||""}|${e}|${i}`,o=this.cache.get(r);if(o)return o.lastUsed=this.counter++,o.data;let l=yield of(t,this.decompress,e,i,s,a);return this.cache.set(r,{lastUsed:this.counter++,data:l}),this.prune(),l})}prune(){if(this.cache.size>this.maxCacheEntries){let t=1/0,e;this.cache.forEach((i,s)=>{i.lastUsed<t&&(t=i.lastUsed,e=s)}),e&&this.cache.delete(e)}}invalidate(t){return cn(this,null,function*(){this.cache.delete(t.getKey())})}};be(cE,"ResolvedValueCache");var N1=class{constructor(t=100,e=!0,i=Cc){this.cache=new Map,this.invalidations=new Map,this.pendingFetches=new Map,this.maxCacheEntries=t,this.counter=1,this.decompress=i}getHeader(t){return cn(this,null,function*(){let e=t.getKey(),i=this.cache.get(e);if(i)return i.lastUsed=this.counter++,yield i.data;let s=new Promise((a,r)=>{rf(t,this.decompress).then(o=>{o[1]&&this.cache.set(o[1][0],{lastUsed:this.counter++,data:Promise.resolve(o[1][2])}),a(o[0]),this.prune()}).catch(o=>{r(o)})});return this.cache.set(e,{lastUsed:this.counter++,data:s}),s})}trackSignal(t,e,i){e.refs++,i.addEventListener("abort",()=>{--e.refs<=0&&this.pendingFetches.get(t)===e&&(e.controller.abort(),this.cache.delete(t),this.pendingFetches.delete(t))},{once:!0})}getDirectory(t,e,i,s,a){return cn(this,null,function*(){let r=`${t.getKey()}|${s.etag||""}|${e}|${i}`,o=this.cache.get(r);if(o){o.lastUsed=this.counter++;let u=this.pendingFetches.get(r);return u&&this.trackSignal(r,u,a??new AbortController().signal),yield o.data}let l=new AbortController,c={controller:l,refs:0};this.trackSignal(r,c,a??new AbortController().signal),this.pendingFetches.set(r,c);let h=new Promise((u,f)=>{of(t,this.decompress,e,i,s,l.signal).then(d=>{this.pendingFetches.delete(r),u(d),this.prune()}).catch(d=>{f(d)})});return this.cache.set(r,{lastUsed:this.counter++,data:h}),h})}prune(){if(this.cache.size>=this.maxCacheEntries){let t=1/0,e;this.cache.forEach((i,s)=>{i.lastUsed<t&&(t=i.lastUsed,e=s)}),e&&this.cache.delete(e)}}invalidate(t){return cn(this,null,function*(){let e=t.getKey();if(this.invalidations.get(e))return yield this.invalidations.get(e);this.cache.delete(t.getKey());let i=new Promise((s,a)=>{this.getHeader(t).then(r=>{s(),this.invalidations.delete(e)}).catch(r=>{a(r)})});this.invalidations.set(e,i)})}};be(N1,"SharedPromiseCache");var hE=N1,F1=class{constructor(t,e,i){typeof t=="string"?this.source=new lE(t):this.source=t,i?this.decompress=i:this.decompress=Cc,e?this.cache=e:this.cache=new hE}getHeader(){return cn(this,null,function*(){return yield this.cache.getHeader(this.source)})}getZxyAttempt(t,e,i,s){return cn(this,null,function*(){let a=C1(t,e,i),r=yield this.cache.getHeader(this.source);if(s?.throwIfAborted(),t<r.minZoom||t>r.maxZoom)return;let o=r.rootDirectoryOffset,l=r.rootDirectoryLength;for(let c=0;c<=3;c++){let h=yield this.cache.getDirectory(this.source,o,l,r,s);s?.throwIfAborted();let u=L1(h,a);if(u){if(u.runLength>0){let f=yield this.source.getBytes(r.tileDataOffset+u.offset,u.length,s,r.etag);return{data:yield this.decompress(f.data,r.tileCompression),cacheControl:f.cacheControl,expires:f.expires}}o=r.leafDirectoryOffset+u.offset,l=u.length}else return}throw new Error("Maximum directory depth exceeded")})}getZxy(t,e,i,s){return cn(this,null,function*(){try{return yield this.getZxyAttempt(t,e,i,s)}catch(a){if(a instanceof uu)return this.cache.invalidate(this.source),yield this.getZxyAttempt(t,e,i,s);throw a}})}getMetadataAttempt(){return cn(this,null,function*(){let t=yield this.cache.getHeader(this.source),e=yield this.source.getBytes(t.jsonMetadataOffset,t.jsonMetadataLength,void 0,t.etag),i=yield this.decompress(e.data,t.internalCompression),s=new TextDecoder("utf-8");return JSON.parse(s.decode(i))})}getMetadata(){return cn(this,null,function*(){try{return yield this.getMetadataAttempt()}catch(t){if(t instanceof uu)return this.cache.invalidate(this.source),yield this.getMetadataAttempt();throw t}})}getTileJson(t){return cn(this,null,function*(){let e=yield this.getHeader(),i=yield this.getMetadata(),s=k1(e.tileType);return{tilejson:"3.0.0",scheme:"xyz",tiles:[`${t}/{z}/{x}/{y}${s}`],vector_layers:i.vector_layers,attribution:i.attribution,description:i.description,name:i.name,version:i.version,bounds:[e.minLon,e.minLat,e.maxLon,e.maxLat],center:[e.centerLon,e.centerLat,e.centerZoom],minzoom:e.minZoom,maxzoom:e.maxZoom}})}};be(F1,"PMTiles");var Xp=F1;const O1="Buildings and streets: © OpenStreetMap contributors, Overture Maps Foundation (ODbL)",q=n=>document.querySelector(n),_e=n=>n.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Ir=new URLSearchParams(location.search),wr=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,Ei=new xM({canvas:q("#view"),antialias:!1,powerPreference:"high-performance"});Ei.outputColorSpace=xa;Ei.setClearColor(10466502);Ei.setPixelRatio(Math.min(devicePixelRatio,Number(Ir.get("dpr"))||2));const zn=new ti(62,1,1.5,16e5),z1=()=>{Ei.setSize(innerWidth,innerHeight,!1),zn.aspect=innerWidth/innerHeight,zn.updateProjectionMatrix()};addEventListener("resize",z1);z1();const rt=new JS(Ei),He=new H3(document.body),ne=new y_,Mr=ne.chase,ya=new u5(rt,Ir),un=new Ac(Number($t.get("volume","0.7")),$t.get("loud","0")==="1"),ae=new h_(10);He.pull=$t.get("pull","1")==="1";const cc=new O3(q("#six"));let ur=$t.get("six","1")==="1";function B1(n){ur=n,$t.set("six",n?"1":"0"),document.body.classList.toggle("six",n)}let gt=Ms(Ir.get("craft")??$t.get("craft","stunt")),ye=(Ir.get("real")??$t.get("real","0"))==="1";const Be=new cr(gt.id),Gs=new cr("stunt",1,.55),$n=new Vo(Qu());Gs.visible=!1;rt.scene.add(Be,Gs,$n.group);const lf=new sb,H1=new _b,G1=new Sb(q("#guide"));rt.scene.add(lf.group,H1.group);let sr=null,Tt="cover",$=Lm({lon:-122.4935,lat:37.8105,alt:130},Dn(62)),En=0,en={at:$.at,q:$.q,fov:62},V1=0,hc=0,wa=0,ca=$t.get("scars","1")==="1";const Vs=[],cf=new ob,Ti=new jM(Hu(gt.id)),Wl=new ZM((n,t)=>Math.hypot(...Le(n,t)));rt.scene.add(cf.mesh);let Ui=!0;const pn=new Map;let _r=new Map;function br(n,t){try{const e=p3(n),i=pn.get(e.id);if(i)return i.mine||=t,i;const s={post:e,bytes:n,mine:t,ribbon:null,course:e.flight&&e.kind!=="note"?new q0(e.flight,e.kind,e.limits):null,mark:null,found:!1};return pn.set(e.id,s),s}catch(e){return console.warn("a post that will not open:",e.message),null}}async function uE(){try{const n=await fetch("ribbons/index.json");if(!n.ok)return;for(const t of await n.json()){const e=await fetch(`ribbons/${t}`);e.ok&&br(new Uint8Array(await e.arrayBuffer()),!1)}}catch{}}const fE=n=>`${location.origin}${location.pathname}#r=${g3(n.bytes)}`,W1=()=>Math.floor(Date.now()/864e5);let hf=0;function an(n,t=3){const e=q("#say");e.innerHTML=n,e.classList.add("on"),hf=En+t}const fu=[];function Ue(n,t=1){const e=e3(n,t);e.length&&(fu.push(...e),Pc())}function Pc(){document.body.classList.toggle("armed",Je("guns")),Je("pen")||(Ui=!0),q("#wind").hidden=!Je("wind"),qo(),sg()}function qo(n){n!==void 0&&(Ui=!0,qi=n);const t=Ui?qi:Fs;$n.paint(t),ae.dye=t;const e=q("#pen");e.hidden=!Je("pen"),e.classList.toggle("up",!Ui),e.setAttribute("aria-pressed",String(!Ui)),e.querySelector("i").style.background=Ec(qi),e.querySelector("span").textContent=Ui?"Lift pen":"Pen down"}let qi=Qu();function kc(){if(!Je("pen")){an(`<b>The pen</b><small>${Sc("pen")}</small>`,3);return}Ui=!Ui,qo()}function q1(){let n=0,t=0,e=0;for(const[i,s]of _r){const a=pn.get(i)?.course;if(!a)continue;const r=a.medal(s);r!=="done"&&n++,r==="gold"&&(t++,a.kind==="race"&&e++)}Ue("ribbons",_r.size),Ue("medals",n),Ue("golds",t),Ue("racegold",e)}let Cl=!1;function dE(n){const t=ba($),e=rt.ground($.at.lon,$.at.lat);Ue("far",t*n),Ue("high",$.at.alt),Ue("mach",$.real?.mach??t/tn($.at.alt).sound),$.real&&Ue("pull",fa),!Cl&&$.at.alt>UM?(Cl=!0,an(`<b>Over the Kármán line: 100 km. This is space.</b><small>${gt.aero.jets?`The stick still turns you. ${ye?"BRAKE":"SLOW"} brings you home.`:"Nothing up here to fly on. You will fall back by yourself."}</small>`,7)):Cl&&$.at.alt<NM&&(Cl=!1),e>-1/0&&$.at.alt-Math.max(0,e)<30&&Ue("low",n),ws($.q)[1]<-.5&&Ue("upside",n),Math.abs($.at.lat)>66.56&&Ue("polar")}function pE(){if(!fu.length||En<hf+.4||Tt!=="fly")return;const n=fu.shift();if(un.sound?.earned(),typeof n=="number"){an(`New trail: <b>${_e(Sn[n].name)}</b><small>Write with it from CON.</small>`,4);return}const t=Xu(n),e=matchMedia("(pointer:coarse)").matches;an(`Earned: <b>${t.name}</b><small>${n==="guns"?`${e?"FIRE":"Space"} shoots. This one has ${Hu(gt.id).name}.`:n==="pen"?`${e?"Its button":"P"} lifts it and puts it down.`:n==="wind"?`${e?"Its button":"T"} takes back fifteen seconds. Tap again for more.`:"Start one from the menu, over any city."}</small>`,5)}function Uo(n){const t=Le(en.at,n),e=Math.hypot(...t)||1,i=Un(en.q);return[e,(t[0]*i[0]+t[1]*i[1]+t[2]*i[2])/e]}let $1=null,du=[0,0,0];function Yp(n,t){const e=un.sound;if(!e)return;const i=Tt==="watch"?Ie:null,s=i?Ms(i.k?.post.plane??gt.id):gt,a=i?du:$.v,r=Math.hypot(...a),[o,l]=Uo(t),c=Le(en.at,t),h=i?null:$.real,u=s.aero.wet>s.aero.dry,f=i?null:$.e,d=f?.lit??1,g=s.aero.rocket?i?0:f?.burn??0:void 0,v=h?h.power:i?.7:ar?.boost?1:ar?.brake?.25:.4+.35*(ar?.throttle??.6),m=i?!ne.away:ne.cam==="ground";e.frame({craft:s.id,power:(h&&u?Math.min(1,v/Ln):v)*d,burn:u?(h?Math.max(0,v-Ln)/(1-Ln):!i&&ar?.boost?1:0)*d:0,rocket:g,air:OM(t.alt),speed:r,brisk:r/Mr.cruise,g:h?.g??1,edge:h?Math.max(h.aoa/s.aero.stall,h.stalled):i?0:Math.max(0,1.9-r/s.arcade.stall),mach:h?.mach??r/340,far:o,near:Mr.size*20,closing:m?-(a[0]*c[0]+a[1]*c[1]+a[2]*c[2])/Math.max(1,o):0,pan:m?l:0,inside:!i&&ne.inside,warn:Tt==="fly"&&document.body.classList.contains("warned")?q("#warn").classList.contains("out")?2:1:0,still:Tt!=="fly"&&Tt!=="watch",gun:Ti.gun,fire:Tt==="fly"&&Je("guns")&&He.fire?Ti.turning:0},n)}ne.cam=(n=>Ol.includes(n)&&n!=="ground"?n:"chase")($t.get("cam","chase"));function uf(){ne.cam=Ol[(Ol.indexOf(ne.cam)+1)%Ol.length],$t.set("cam",ne.cam),an(v_[ne.cam],1.3)}{const n=q("#view");let t=null,e=0,i=0,s=0,a=0;n.addEventListener("pointerdown",o=>{t=o.pointerId,e=o.clientX,i=o.clientY,s=0,a=performance.now();try{n.setPointerCapture(t)}catch{}}),n.addEventListener("pointermove",o=>{if(o.pointerId!==t)return;const l=2.4/Math.min(innerWidth,innerHeight),c=o.clientX-e,h=o.clientY-i;e=o.clientX,i=o.clientY,s+=Math.hypot(c,h),s>7&&ne.look(-c*l,h*l)});const r=o=>{o.pointerId===t&&(t=null,(s<=7&&performance.now()-a<400||Math.abs(ne.want.yaw)+Math.abs(ne.want.pitch)<.2)&&ne.ahead())};for(const o of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(o,r)}q("#ahead").onclick=()=>{ne.ahead(),q("#ahead").blur()};He.onPad=n=>{n==="cam"?uf():ne.ahead()};let me=null,No=null;function mE(n){me={k:n,a:new pb(n.course,De)},Gs.become(n.post.plane),No=n.post.id,un.sound?.begin(),an(`<b>${_e(n.post.name)}</b><small>by ${_e(n.post.by||"someone")}${K1(n)} · ${n.post.kind==="race"?`beat ${wr(n.course.par)}`:"stay on the line"}</small>${gE(n.course.limits)}`,4)}function gE(n){const t=n.over==="ground"?"above the ground":"above the sea",e=[n.rings.length?`${n.rings.length} rings`:"",n.ceiling!==null?`under ${nn(n.ceiling)}${n.deck===null?` ${t}`:""}`:"",n.deck!==null?`over ${nn(n.deck)} ${t}`:"",n.line!==null?`within ${nn(n.line)} of the line`:""].filter(Boolean);return e.length?`<small>${e.join(" · ")}</small>`:""}function Fo(){me?.k.ribbon&&(me.k.ribbon.mat.uniforms.uDone.value=-1),me=null,Gs.visible=!1,q("#run").hidden=!0}function vE(){for(const n of pn.values())if(!(!n.course||me)){if(No===n.post.id){Math.hypot(...Le(n.post.at,$.at))>300&&(No=null);continue}n.course.begins($.at,$.q)&&mE(n)}for(const n of pn.values())n.post.kind==="note"&&!n.found&&Math.hypot(...Le(n.post.at,$.at))<70&&(n.found=!0,Ue("read"),un.sound?.ring(!0),an(`<q>${_e(n.post.message)}</q><small>${_e(n.post.by||"someone")}${n.post.name?`, ${_e(n.post.name)}`:""}</small>`,7))}function xE(){if(!me)return;const{k:n,a:t}=me,e=t.passed.length,i=t.step($.at,rt.ground($.at.lon,$.at.lat));if(t.passed.length>e){const s=t.passed.at(-1);G1.ring(s),un.sound?.ring(s),s&&Ue("rings"),s||an(`Missed a ring<small>${n.course.kind==="race"?`+${ac.race} s`:`+${nn(ac.trace)}`}</small>`,1.6)}if(i){const s=t.done,a=n.course,r=_r.get(n.post.id),o=a.medal(s),l=`${nn(s.off)} off the line${s.missed===void 0?"":` · ${a.rings.length-s.missed} of ${a.rings.length} rings`}`;(!r||a.better(s,r))&&(_r.set(n.post.id,s),Wi.keepBest(n.post.id,s)),an(`<b>${o==="done"?"Flown":o[0].toUpperCase()+o.slice(1)}</b> ${wr(s.seconds)} · ${l}${n.post.message?`<q>${_e(n.post.message)}</q>`:""}<small>${_e(n.post.by||"someone")} flew it in ${wr(a.par)}</small>`,9),n.found=!0,un.sound?.finish(o),q1(),n.post.message&&Ue("read"),Fo();return}t.lost&&(un.sound?.ring(!1),an(`${t.why==="ceiling"?"Through the ceiling.":t.why==="deck"?"Below the hard deck.":"Off the ribbon."} Fly back to its start to try again.`),Fo())}function Sr(n,t,e,i=!1){if(!ye)return Lm(n,t,Math.max(gt.arcade.slow,e??(n.alt>gt.ceiling*.8?gt.arcade.full:gt.arcade.cruise)));const s=WM(gt,n.alt),a=Math.max(s*.75,Math.min(Math.max(s*1.5,tc(gt,n.alt)*.97),e??s));i&&(t=$e(t,Ye([1,0,0],-Dm(gt,n.alt,a).aoa)));const r=Um(gt,n,t,a);return He.lever=r.real.power,r}function ff(n){Mr.suit(n.nose+n.tail,ye?n.start:n.arcade.cruise,ye?n.start*2:n.arcade.boost),ne.shape=[n.wing,n.nose,n.tail],$n.clearOf(Mr.size*20)}function X1(){$t.set("craft",gt.id),$t.set("real",ye?"1":"0"),$t.set("side",Er?"1":"0"),He.real=ye,rt.craft=gt,Ti.suit(Hu(gt.id)),Be.become(gt.id),cc.suit(gt,ye),$n.half=qu(gt.wing),$n.behind=gt.tail*.92,ff(gt),document.body.classList.toggle("real",ye),document.body.classList.toggle("mirror",Er),q("#pads [data-hold=brake]").hidden=ye&&!gt.aero.brake&&!gt.aero.jets,q("#pads [data-hold=brake]").textContent=ye?"BRAKE":"SLOW"}B1(ur);let Er=$t.get("side","0")==="1",ga=$t.get("high","0")==="1";const Y1=n=>ga||gt.dropped?gt.high:n;let Oo=!1;function ho(n){if(n.high!==void 0){if(ga=n.high,$t.set("high",ga?"1":"0"),Tt==="paused"){const i=Math.max(0,rt.ground($.at.lon,$.at.lat));Ys({...$.at,alt:Y1(i+400+gt.room)},Dn($s($.q))),Oo=!0}return}const t=!!$.real,e=n.craft!==void 0||n.real!==void 0;if(gt=Ms(n.craft??gt.id),ye=n.real??ye,Er=n.lefty??Er,e){const i=ba($);n.craft&&gt.dropped&&$.at.alt<gt.high*.6?(Ys({...$.at,alt:gt.high},Dn($s($.q))),Oo=!0):$=Sr($.at,$.q,i,t),me&&Fo()}X1(),ne.reset()}function Ys(n,t=$.q,e){$=Sr(n,t,e),ae.clear(),$n.clear(),ne.reset(),Vs.length=0,Wl.clear(),ei=null,q("#wind").classList.remove("on"),No=null,he=null,Fo()}function df(n=ye?6:3){const t=Math.max(0,ae.n-1-Math.round(n*ae.hz)),e=ae.n?ae.pose(t):{at:le($.at,0,200,0),q:$.q},i=t>0?Math.hypot(...Le(ae.pose(t-1).at,e.at))*ae.hz:void 0;ae.cut(t+1),$=Sr(e.at,e.q,ye?i:void 0,!0),ja={at:$.at,q:$.q},$n.clear();for(let s=Math.max(0,ae.n-600);s<ae.n;s++)$n.paint(ae.inkOf(s)),$n.push(ae.pose(s),ae.hz);qo(),ne.reset(),Be.visible=!0,Tt="fly",me&&(an("Rewound. The course begins again at its start."),Fo())}let ei=null;const yE=new s_;let jp=0;function pf(){if(!Je("wind")){Tt==="fly"&&an(`<b>Wind back</b><small>${Sc("wind")}</small>`,3);return}if(Tt!=="fly"&&Tt!=="down"&&Tt!=="wind"||ae.n<2)return;ei||(ei=new i_((ae.n-1)/ae.hz),Vs.length=0,Tt="wind",q("#wind").classList.add("on")),ei.tap();const n=Math.round(ei.back);an(`<b>${n<60?`${n} s`:`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`} back</b><small>${ei.spent?"That is where it began.":"Tap again for more."}</small>`,2.5)}function wE(){const n=Math.max(0,ae.n-1-ei.shown*ae.hz),t=Math.min(ae.n-2,Math.floor(n)),e=ae.pose(t),i=ae.pose(t+1),s=Le(e.at,i.at),a=n-t;return{at:le(e.at,s[0]*a,s[1]*a,s[2]*a),q:xc(e.q,i.q,a),v:[s[0]*ae.hz,s[1]*ae.hz,s[2]*ae.hz]}}function ME(){const n=ei.back;ei=null,q("#wind").classList.remove("on"),df(n)}function j1(n){Ue("crashes"),Tt="down",V1=1.5,un.sound?.crash(),Be.visible=!1,rt.dust.burst({at:$.at,r:5+gt.wing*.45,v:[$.v[0]*.2,6,$.v[2]*.2],kind:"chips"}),an(n)}function mf(n,t){$1={...n},un.sound?.hit(...Uo(n),t)}let Kp=0,Gh=null,bo=0;function _E(){const n=Je("guns")&&He.fire&&!$.down,t=Ti.pull(n,1/De,$.at,$.q,$.v),e=Ti.gun;if(n&&ye&&e.kick){const s=Ge($.q),a=e.kick*Ti.turning/gt.aero.mass/De;for(let r=0;r<3;r++)$.v[r]-=s[r]*a}const i=Math.max(1,Math.ceil(e.rpm/60/40));for(const s of t){const a={r:s,hot:Kp%4===0,lead:null,met:1/0};Kp++%i===0||!Gh?Gh=a:a.lead=Gh,Vs.push(a)}}let bE=0,uo={at:$.at,q:$.q};function SE(){const n=Ti.gun;if(Tt!=="fly"||!Ti.turning||!He.fire||!Je("guns")||ne.inside)return null;const t=n.at[bE++%n.at.length],e=Ge(uo.q),i=Un(uo.q),s=ws(uo.q);return{at:le(uo.at,i[0]*t[0]+s[0]*t[1]-e[0]*t[2],i[1]*t[0]+s[1]*t[1]-e[1]*t[2],i[2]*t[0]+s[2]*t[1]-e[2]*t[2]),f:e}}function EE(){const n=Ti.gun,t=tn($.at.alt).rho/1.225;bo-=1/De;let e=0;for(const i of Vs){const{r:s}=i;let a=s.age>YM;if(i.lead)B0(s,1/De,n.drag,t),s.age>=i.lead.met&&(a=!0,rt.meets(s.at)?.kind==="building"?Wl.add(s):Math.random()<.3&&Zp(s.at));else{const r=Math.max(2,Math.ceil(Math.hypot(...s.v)/De/6)),o=s.at.alt<rt.ground(s.at.lon,s.at.lat)+1e3;for(let l=0;l<r&&!a;l++){if(B0(s,1/De/r,n.drag,t),he&&$m(he,s.at)){Ue("saucers"),un.sound?.pop(...Uo(s.at)),rt.dust.burst({at:s.at,r:11,v:[0,2,0],kind:"chips"}),a=!0;break}if(!o)continue;const c=rt.meets(s.at);c?.kind==="building"?(Wl.add(s),a=!0,bo<=0&&(bo=.06,rt.dust.burst({at:s.at,r:2+2*s.bite,v:[-s.v[0]*.015,3,-s.v[2]*.015],kind:"chips"}))):(c||s.at.alt<rt.ground(s.at.lon,s.at.lat))&&(Zp(s.at),a=!0)}a&&(i.met=s.age)}a||(Vs[e++]=i)}Vs.length=e;for(const i of Wl.take(1/De))rt.hit(i.at,[i.v[0]*.3,i.v[1]*.3,i.v[2]*.3],i.r),mf(i.at,i.r)}function Zp(n){bo>0||(bo=.05,rt.dust.burst({at:n,r:3.5,v:[0,5,0],kind:"dust"}))}let he=null,gf=0,Jp=0;function vf(n=1,t=0){const e=Ge($.q),i=Math.hypot(e[0],e[2])||1,s=le($.at,e[0]/i*1100,0,e[2]/i*1100),a=Math.max(0,rt.ground(s.lon,s.lat)),r=700/rt.eye.k,o=(s.lon+180)/360,l=Qe(s.lat),c=rt.cities.blocks(o-r,l-r,o+r,l+r).map(u=>Math.max(...u.parts.map(f=>f.top))).sort((u,f)=>f-u),h=c[Math.min(5,c.length-1)]??a+30;n===1&&(gf=wa),he=tb({...s,alt:Math.max(a+260,h+170)},Math.max(a+60,h*.6+a*.4),Math.floor($.at.lon*1e5),n,t),an(`<b>Wave ${n}</b><small>They are over the city. ${matchMedia("(pointer:coarse)").matches?"FIRE":"Space"} shoots.</small>`,4)}function TE(){if(!he)return;if(he.state!=="on"){En>Jp&&(he.state==="cleared"?vf(he.wave+1,he.score):he=null);return}eb(he);for(let t=he.bombs.length-1;t>=0;t--){const e=he.bombs[t],i=rt.meets(e.at),s=rt.ground(e.at.lon,e.at.lat);if(i?.kind==="building")rt.hit(e.at,[0,-30,0],13),mf(e.at,13);else if(i||e.at.alt<s)rt.dust.burst({at:e.at,r:9,v:[0,6,0],kind:"chips"});else if(e.age<1500)continue;he.bombs.splice(t,1)}Tt==="fly"&&$m(he,$.at,13.5+gt.wing)&&(Ue("saucers"),rt.dust.burst({at:$.at,r:12,v:[0,0,0],kind:"chips"}),j1("Into a saucer"));const n=he.state;if(n!=="on"){Jp=En+6,n==="cleared"&&(Ue("waves"),un.sound?.finish("silver"));const t=wa-gf;an(n==="cleared"?`<b>Wave ${he.wave} is gone</b><small>${he.score.toLocaleString()} points · ${t} building${t===1?"":"s"} lost</small>`:`<b>They have landed</b><small>${he.score.toLocaleString()} points, wave ${he.wave} · ${t} building${t===1?"":"s"} lost</small>`,6)}}let fa=1,pu=0,uc=null,ar=null;const AE=n=>ye?XM($,n,rt,gt):IM($,n,rt,gt);function RE(){const n=uc?uc($):He.read(1/De);if(ar=n,Tt==="fly"){for(const e of AE(n))if(e.type==="crash")j1(e.into==="ground"?"Into the ground":e.into==="building"?"Into a building":`Into ${_e(e.name??"a landmark")}`);else if(e.type==="smash"){e.strike.id!=="piece"&&hc++;{const i=Math.max(6.5,4+gt.wing*.35);rt.hit(e.strike.at??$.at,[...$.v],i),mf(e.strike.at??$.at,i)}}$.real&&$.real.g>fa&&(fa=$.real.g,pu=En),$.tick%(De/ae.hz)===0&&!$.down&&(ae.push($.at,$.q),ae.n>9e3&&ae.drop(3e3)),_E(),$.tick%6===0&&vE(),xE()}EE(),TE();const t=rt.tick();for(let e=0;e<t.felled;e++)wa++,Ue("felled"),un.sound?.fall(...Uo($1??$.at));for(const e of t.landed)un.sound?.land(...Uo(e.at),e.r)}let Ie=null;function xf(n,t,e=t?.post.dye??0,i="fly"){const s=Ms(t?.post.plane??gt.id);Be.become(s.id),ff(s),ne.reset(),ne.ahead(),Ie={f:n,t:0,cam:new w_(n,(a,r)=>Math.max(0,rt.ground(a,r)),Math.max(1,(s.nose+s.tail)/14)),k:t,back:i},Tt="watch",Yi(!1),q("#stopwatch").hidden=!1,q("#stopwatch").textContent=i==="globe"?"Back to the trails":"Back to flying",q("#tools").hidden=q("#dials").hidden=q("#six").hidden=!0,t&&an(`<b>${_e(t.post.name)}</b><small>by ${_e(t.post.by||"someone")}${K1(t)}</small>`,4)}function K1(n){return n.post.plane==="stunt"&&!n.post.real?"":`, in the ${Ms(n.post.plane).name}${n.post.real?", for real":""}`}function Z1(){Ie=null,Be.become(gt.id),ff(gt),ne.ahead(),q("#stopwatch").hidden=!0,q("#tools").hidden=q("#dials").hidden=q("#six").hidden=!1,Gs.visible=!1,Be.visible=!0,ne.reset()}function J1(){const n=Ie;if(n?.back==="globe"&&n.k){Xo(n.k.post.id);return}if(Z1(),Tt="fly",n&&Math.hypot(...Le($.at,In(n.f,n.t).at))>8e3){const t=In(n.f,0);Q1(t.at,t.q)}}q("#stopwatch").onclick=J1;function Q1(n,t){const e=Ge(t),i=Math.hypot(e[0],e[2])||1,s=420*Math.max(1,(ye?gt.start:gt.arcade.cruise)/95),a=le(n,-e[0]/i*s,12,-e[2]/i*s);Ys({...a,alt:Math.max(a.alt,rt.ground(a.lon,a.lat)+30)},Dn($s(t)))}function CE(n,t){const e=420*Math.max(1,(ye?gt.start:gt.arcade.cruise)/95),i=Ge(Dn(t)),s=gt.wing+6,a=Un(Dn(t)),r=(l,c)=>{for(let h=0;h<=l+20;h+=12)for(const u of[-s,0,s]){const f=le(n,-i[0]*h+a[0]*u,h*c,-i[2]*h+a[2]*u);if(h>40&&rt.ground(f.lon,f.lat)+gt.belly+6>f.alt||rt.meets(f))return!1}return!0};for(const l of[1,.75,.55,.4,.28])for(const c of[.03,.12,.25]){const h=e*l;if(r(h,c)){const u=le(n,-i[0]*h,h*c,-i[2]*h);$=Sr(u,Dn(t,-Math.atan(c)*57.3));return}}let o=n.alt;for(let l=-e;l<=e*1.5;l+=25)for(const c of[-s,0,s]){const h=le(n,i[0]*l+a[0]*c,0,i[2]*l+a[2]*c),u=rt.ground(h.lon,h.lat);u>o&&(o=u)}$=Sr({...le(n,-i[0]*e,0,-i[2]*e),alt:o+gt.belly+60},Dn(t))}const fi=q("#sheet");function $o(n){fi.innerHTML=n,q("#panel").hidden=!1,Tt==="fly"&&(Tt="paused")}let Ni=null,fs=null;function Yi(n=!0){q("#panel").hidden=!0,Ni&&(rt.scene.remove(Ni.group),Ni.dispose(),Ni=null),fs=null,sr=null,$n.group.visible=!0,n&&Tt==="paused"&&(Tt="fly")}function tg(){$o('<h2>Your ribbon</h2><p style="margin:0 0 6px">From here on you write in this. What you have written stays as it is.</p><div id="dyes"></div><div class="row" id="nib"></div><div class="row end"><button class="main" id="no">Keep flying</button><button id="keepit">Keep what you have flown</button></div>');const n=()=>{q("#nib").innerHTML=Je("pen")?`<button id="up" aria-pressed="${!Ui}">${Ui?"Lift the pen":"The pen is up: put it down"}</button>`:`<p class="earn" style="margin:0;min-height:0"><b>Lift the pen</b>, to leave gaps: not yet. ${Sc("pen")}</p>`;const e=fi.querySelector("#up");e&&(e.onclick=()=>{kc(),n()})};i3(q("#dyes"),qi,e=>{qo(e),n()}),n();const t=q("#keepit");t.disabled=ae.seconds<3,t.disabled&&(t.textContent="Nothing flown to keep yet"),t.onclick=()=>{Yi(),PE()},q("#no").onclick=()=>Yi()}function PE(){if(ae.seconds<3){an("Fly a little first.");return}const n=ae.flight(),t=n.n-1;let e=Math.max(0,t-60*n.hz),i=t,s=!1;const a=()=>{const d=vh(n,e,i),g=(d.ink??[]).filter(v=>v.dye!==Fs);return s||!g.length?(delete d.ink,{cut:d,dye:qi}):{cut:d,dye:g[0].dye}};$o(`<h2>Keep this ribbon</h2><div class="two"><div><label for="ra">From <span id="la"></span></label><input id="ra" type="range" min="0" max="${t}" value="${e}"></div><div><label for="rb">To <span id="lb"></span></label><input id="rb" type="range" min="0" max="${t}" value="${i}"></div>
  <div><label for="rn">Name</label><input id="rn" type="text" maxlength="${Si.name}" placeholder="Under the bridge and up"></div><div><label for="rw">Signed</label><input id="rw" type="text" maxlength="${Si.by}" value="${_e($t.get("by",""))}"></div></div><label for="rm">Whoever flies it to the end gets to read</label><textarea id="rm" maxlength="${Si.message}"></textarea>
  <div class="row"><button data-kind="race" aria-pressed="true">Race: beat my time</button><button data-kind="trace" aria-pressed="false">Trace: stay on my line</button></div>
  <details id="rules"><summary>Rings, ceiling, deck</summary><div class="two">
  <div><label for="gr">Rings <span id="lgr"></span></label><input id="gr" type="range" min="0" max="24" value="0"></div><div><label for="gs">Ring size <span id="lgs"></span></label><input id="gs" type="range" min="8" max="120" step="2" value="${Math.round(Math.max(18,gt.wing*1.9)/2)*2}"></div>
  <div><label for="gc">Hard ceiling <span id="lgc"></span></label><input id="gc" type="range" min="0" max="40" value="40"></div><div><label for="gd">Hard deck <span id="lgd"></span></label><input id="gd" type="range" min="0" max="40" value="0"></div>
  <div><label for="gl">Off the line by at most <span id="lgl"></span></label><input id="gl" type="range" min="2" max="21" value="21"></div><div><label>Heights are above</label><div class="row" style="margin-top:0"><button data-over="sea" aria-pressed="true">the sea</button><button data-over="ground" aria-pressed="false">the ground</button></div></div></div>
  <p style="font-size:13px;margin:6px 0 0">They are set round the way you flew it, so nobody is asked for what has not been done.</p></details><div class="row" id="inks"><button data-plain="0" aria-pressed="true">As I wrote it</button><button data-plain="1" aria-pressed="false">All in <i style="display:inline-block;width:34px;height:13px;border-radius:4px;vertical-align:-1px;background:${Ec(qi)}"></i></button></div>
  <div class="row end"><button class="main" id="keep">Keep it</button><button id="see">Watch it</button><button id="no">Keep flying</button></div>`);let r="race",o="sea",l=Xm;const c=d=>Number(q(d).value),h=()=>{const d=vh(n,e,i);let g=-1/0,v=1/0;for(let E=0;E<d.n;E+=2){const A=In(d,E/d.hz).at,b=o==="ground"?rt.ground(A.lon,A.lat):0;b>-1/0&&(g=Math.max(g,A.alt-b),v=Math.min(v,A.alt-b))}const m=E=>5+E*3+E*E*.4,p=c("#gc"),w=c("#gd"),x=c("#gl"),y=gt.belly+2;l={rings:cb(new q0(d,r).along,c("#gr")),ring:c("#gs"),ceiling:p===40||g===-1/0?null:Math.ceil(g+m(p)),deck:w===0||v===1/0?null:Math.floor(Math.max(o==="ground"?y:-400,v-m(40-w))),over:o,line:x===21?null:x*5},sr=new q0(d,r,l);const _=(E,A)=>{q(E).textContent=A},S=l.over==="ground"?"above ground":"above sea";_("#lgr",l.rings.length?String(l.rings.length):"none"),_("#lgs",nn(l.ring)),_("#lgc",l.ceiling===null?"none":`${nn(l.ceiling)} ${S}`),_("#lgd",l.deck===null?"none":`${nn(l.deck)} ${S}`),_("#lgl",l.line===null?"not set":nn(l.line))},u=d=>{if(fi.classList.toggle("peek",d),d){const g=(e+(i-e)*.3)/n.hz,v=In(n,g),m=new H0;m.suit(gt.nose+gt.tail,95,250),fs=m.see(v.at,v.q,95,0),Be.userData.at=v}};for(const d of["#gr","#gs","#gc","#gd","#gl"]){const g=q(d);g.oninput=h,g.onpointerdown=()=>u(!0),g.onpointerup=g.onpointercancel=g.onblur=()=>u(!1),g.onkeydown=v=>{/^Arrow/.test(v.key)&&u(!0)},g.onkeyup=()=>u(!1)}for(const d of fi.querySelectorAll("[data-over]"))d.onclick=()=>{o=d.dataset.over,fi.querySelectorAll("[data-over]").forEach(g=>g.setAttribute("aria-pressed",String(g===d))),h()};const f=d=>{i-e<20&&(d===e?e=Math.max(0,i-20):i=Math.min(t,e+20)),q("#say").classList.remove("on"),q("#la").textContent=`${((t-e)/n.hz).toFixed(0)} s ago`,q("#lb").textContent=i===t?"now":`${((t-i)/n.hz).toFixed(0)} s ago`,Ni&&(rt.scene.remove(Ni.group),Ni.dispose());const g=a();Ni=Vo.of(g.cut,g.dye,qu(gt.wing)),rt.scene.add(Ni.group),$n.group.visible=!1;const v=In(n,d/n.hz),m=new H0;m.suit(gt.nose+gt.tail,95,250),fs=m.see(v.at,v.q,95,0),Be.userData.at=v,h()};q("#ra").oninput=d=>{e=Number(d.target.value),f(e)},q("#rb").oninput=d=>{i=Number(d.target.value),f(i)};for(const d of fi.querySelectorAll("[data-kind]"))d.onclick=()=>{r=d.dataset.kind,fi.querySelectorAll("[data-kind]").forEach(g=>g.setAttribute("aria-pressed",String(g===d))),h()};q("#inks").hidden=!n.ink||n.ink.length<2&&n.ink[0]?.dye===qi;for(const d of fi.querySelectorAll("[data-plain]"))d.onclick=()=>{s=d.dataset.plain==="1",fi.querySelectorAll("[data-plain]").forEach(g=>g.setAttribute("aria-pressed",String(g===d))),f(i)};q("#no").onclick=()=>Yi(),q("#see").onclick=()=>xf(vh(n,e,i),null),q("#keep").onclick=()=>{const d=q("#rw").value;$t.set("by",d);const{cut:g,dye:v}=a(),m=br(nf({kind:r,name:q("#rn").value.trim()||"A ribbon",by:d,message:q("#rm").value,dye:v,day:W1(),at:In(g,0).at,flight:g,plane:gt.id,real:ye,limits:l}),!0);Wi.keepPost(m.post.id,m.bytes).catch(()=>an("This browser would not store it. Copy its link to keep it.",5)),No=m.post.id,Ue("kept"),yf(m,"Kept")},f(i)}function yf(n,t){const e=fE(n);$o(`<h2>${_e(t)}: ${_e(n.post.name||"a note")}</h2><p>The whole ${n.post.flight?"flight":"note"} is in its link (${(e.length/1e3).toFixed(1)} thousand letters). Whoever opens it can ${n.post.flight?"fly it":"find it"}; nothing is stored anywhere else.</p><div class="row"><button class="main" id="copy">Copy the link</button>${"share"in navigator?'<button id="send">Send it</button>':""}<button id="no">Keep flying</button></div>`),q("#copy").onclick=async()=>{try{await navigator.clipboard.writeText(e),q("#copy").textContent="Copied"}catch{q("#copy").textContent="Could not copy"}};const i=fi.querySelector("#send");i&&(i.onclick=()=>void navigator.share({title:"Air Con See Yell",text:n.post.name,url:e}).catch(()=>{})),q("#no").onclick=()=>Yi(),gi&&(q("#no").textContent="Back to the map")}function eg(){const n={...$.at};$o(`<h2>Yell here</h2><p>It hangs in the air at ${nn(n.alt,10)}, for whoever flies within ${nn(70,10)} of it.</p><label for="ym">Message</label><textarea id="ym" maxlength="${Si.message}"></textarea><label for="yw">Signed</label><input id="yw" type="text" maxlength="${Si.by}" value="${_e($t.get("by",""))}"><div class="row"><button class="main" id="keep">Leave it here</button><button id="no">Keep flying</button></div>`),q("#ym").focus(),q("#no").onclick=()=>Yi(),q("#keep").onclick=()=>{const t=q("#ym").value.trim(),e=q("#yw").value;if($t.set("by",e),!t){q("#ym").focus();return}const i=br(nf({kind:"note",name:"",by:e,message:t,dye:qi,day:W1(),at:n,flight:null,plane:gt.id,real:ye}),!0);i.found=!0,Wi.keepPost(i.post.id,i.bytes).catch(()=>{}),Ue("left"),yf(i,"Left here")}}let gi=null,So=!1;function io(n){const t=q("#veil");t.classList.contains("on")||(t.hidden=!1,t.offsetWidth,t.classList.add("on"),setTimeout(()=>{n(),requestAnimationFrame(()=>t.classList.remove("on")),setTimeout(()=>{t.classList.contains("on")||(t.hidden=!0)},320)},200))}function Xo(n){if(gi)return;const t=Tt==="fly"||Tt==="paused";So=t||So&&!!n,io(()=>{gi||(Ie&&Z1(),mu++,Tt="globe",q("#cover").hidden=q("#hud").hidden=q("#marks").hidden=!0,gi=new U3(q("#globe"),Ei,rt.heavens.picture,{all:()=>pn.values(),best:e=>_r.get(e),clock:wr,back:()=>io(kE),you:()=>So?{at:$.at,deg:$s($.q)}:null,fly:e=>io(()=>{ql(),wf(pn.get(e))}),watch:e=>io(()=>{const i=pn.get(e);ql(),q("#hud").hidden=q("#marks").hidden=!1,xf(i.post.flight,i,i.post.dye,"globe")}),share:e=>yf(pn.get(e),"Share"),drop:e=>{const i=pn.get(e);pn.delete(e),lg(i),Wi.dropPost(e)},from:e=>io(()=>{ql(),Dr({label:`${e.lat.toFixed(4)}, ${e.lon.toFixed(4)}`,...e,wide:0})})},n?{to:n}:t?{from:{lon:$.at.lon,lat:$.at.lat,h:4e4}}:{}))})}function ql(){gi?.dispose(),gi=null}const ng=n=>{for(let t=13,e=n.alt>12e3?Math.max(5,13-Math.ceil(Math.log2(n.alt/6e3))*2):13;t>=e;t--)if(rt.ground_.ready(n.lon,n.lat,t))return!0;return!1};function kE(){gi&&(ql(),So?ng($.at)?(q("#hud").hidden=q("#marks").hidden=!1,Tt="fly"):js():rg())}function wf(n){const t=n.post.flight?In(n.post.flight,0):{at:n.post.at,q:$.q};Q1(t.at,t.q),js({to:t.at,deg:$s(t.q)})}function ig(){const n=rt.scars.count,t=`${hc?`You have struck ${hc} times and brought down ${wa} building${wa===1?"":"s"}. `:""}${n?`${n} building${n===1?" is":"s are"} kept broken here.`:""}`;$o(`<h2>Air Con See Yell</h2><h3>In the air</h3><div class="tiles"><button id="pull" aria-pressed="${He.pull}">Pull back to climb</button><button id="gauges" aria-pressed="${ur}">Six gauges</button><button id="scars" aria-pressed="${ca}">Broken stays broken</button><button id="mend">Mend everything</button><button id="raid" class="wide"${Je("raid")?"":" disabled"}>${he?"Call off the invasion":Je("raid")?"Invade this city":"Invade this city: not earned yet"}</button></div>${t?`<p>${t}</p>`:""}<h3>Things to earn</h3><div id="kit">${qd()}</div>${ya.grades()}<h3><label for="vol">Sound</label></h3><input id="vol" type="range" min="0" max="100" value="${Math.round(Number($t.get("volume","0.7"))*100)}">${Ac.hasSwitch?`<div class="tiles"><button id="loud" class="wide" aria-pressed="${$t.get("loud","0")==="1"}">Play even when the phone is on silent</button></div>`:""}<div id="luggage"></div><div class="row end"><button class="main" id="no">Keep flying</button></div><p style="font-size:12px">${_e(T1)}. ${_e(O1)}. ${_e(l1)}. ${_e(u1)}. Build ${_e("4e23896 · 2026-12-29 09:02Z")}</p>`),a3(q("#luggage"),()=>{qi=Qu(),Pc(),q("#kit").innerHTML=qd();const i=q("#raid");i.disabled=!Je("raid"),he||(i.textContent=Je("raid")?"Invade this city":"Invade this city: not earned yet"),Je("raid")||(he=null)}),q("#vol").oninput=i=>{const s=Number(i.target.value)/100;$t.set("volume",String(s)),un.set(s),un.sound?.ring(!0)};const e=fi.querySelector("#loud");e&&(e.onclick=()=>{const i=e.getAttribute("aria-pressed")!=="true";e.setAttribute("aria-pressed",String(i)),$t.set("loud",i?"1":"0"),un.set(Number($t.get("volume","0.7")),i)}),ya.wireGrades(fi),q("#no").onclick=()=>Yi(),q("#raid").onclick=()=>{Yi(),he?he=null:vf()},q("#pull").onclick=i=>{He.pull=!He.pull,$t.set("pull",He.pull?"1":"0"),i.target.setAttribute("aria-pressed",String(He.pull))},q("#scars").onclick=i=>{ca=!ca,$t.set("scars",ca?"1":"0"),i.target.setAttribute("aria-pressed",String(ca))},q("#gauges").onclick=i=>{B1(!ur),i.target.setAttribute("aria-pressed",String(ur))},q("#mend").onclick=()=>{rt.mend(),Wi.dropScars(),q("#mend").textContent="Mended"}}function Lc(){const n=(e,i,s,a,r="")=>`<button data-${e}="${i}" aria-pressed="${s}">${a}${r?`<small>${r}</small>`:""}</button>`,t=(e,i,s)=>`<section><h3>${e}</h3><div class="pair" role="group" aria-label="${e}">${i}${s}</div></section>`;return`<div class="choices"><section><h3>Aeroplane</h3><div class="tiles planes" role="group" aria-label="Aeroplane">${Du.map(e=>n("craft",e.id,e===gt,e.name,e.what)).join("")}</div></section>
  <div class="pairs">${t("How it flies",n("real","0",!ye,"Arcade"),n("real","1",ye,"Real"))}
  <p class="how">${ye?"The air decides. Let go of the stick and it holds the way it points. Pull too hard or go too slow and the wing lets go; a building ends the flight. Rudder and throttle are yours.":"It goes where you point it, levels itself, and comes out the far side of a building."}</p>
  ${t("Stick",n("side","0",!Er,"Left thumb"),n("side","1",Er,"Right thumb"))}${gt.dropped?t("Start",n("high",String(+ga),!0,`Dropped at ${nn(gt.high,1e3)}`),""):t("Start",n("high","0",!ga,"Low"),n("high","1",ga,`At ${nn(gt.high,1e3)}`))}</div></div>${ya.html()}`}function Ic(n,t=!0){t&&ya.wire(n);const e=n.querySelector(".choices"),i=(s,a)=>e.querySelectorAll(`[data-${s}]`).forEach(r=>{r.onclick=()=>{a(r.dataset[s]);const o=document.createElement("div");o.innerHTML=Lc(),e.replaceWith(o.firstElementChild),Ic(n,!1),sg(),n.querySelector(`[data-${s}="${r.dataset[s]}"]`)?.focus({preventScroll:!0})}});i("craft",s=>ho({craft:s})),i("real",s=>ho({real:s==="1"})),i("side",s=>ho({lefty:s==="1"})),i("high",s=>ho({high:s==="1"}))}function sg(){const n=Je("guns")?"Space fire · ":"",t=`${Je("pen")?"P lift pen · ":""}${Je("wind")?"T wind back · ":""}`;q(".keys").textContent=ye?`Arrows or WASD stick · Z C rudder · Shift X throttle · B air brake · ${n}V camera, drag to look · G where and what · K your ribbon · ${t}Y leave a note`:`Arrows or WASD steer · Q E roll · Shift boost · X slow · ${n}V camera, drag to look · G where and what · K your ribbon · ${t}Y leave a note`}function Mf(){if(Tt!=="fly")return;Tt="paused",Oo=!1,q("#setup").innerHTML=Lc(),Ic(q("#setup")),Dc(Rc()),q("#wait").textContent="";const n=q("#cover");n.classList.add("fly","aloft"),n.hidden=!1,n.scrollTop=0,q("#hud").hidden=q("#marks").hidden=!0}function _f(){const n=q("#cover");if(!(!n.classList.contains("aloft")||n.hidden)){if(n.hidden=!0,n.classList.remove("aloft"),Oo){Oo=!1,js();return}q("#hud").hidden=q("#marks").hidden=!1,Tt==="paused"&&(Tt="fly")}}q("#stay").onclick=_f;q("#pen").onclick=()=>{kc(),q("#pen").blur()};q("#wind").onclick=()=>{pf(),q("#wind").blur()};const ag={air:Mf,con:tg,see:()=>Xo(),yell:eg,menu:ig,cam:uf};for(const n of document.querySelectorAll("#tools [data-do]"))n.onclick=()=>{Tt==="fly"&&ag[n.dataset.do]()};He.onKey=n=>{if(gi&&q("#panel").hidden){gi.key(n);return}if(n==="Escape"){!q("#cover").hidden&&q("#cover").classList.contains("aloft")?_f():Ie?J1():q("#panel").hidden?Tt==="fly"&&ig():Yi();return}Tt==="fly"&&(n==="KeyK"?tg():n==="KeyG"?Mf():n==="KeyP"?kc():n==="KeyO"?Xo():n==="KeyY"?eg():n==="KeyR"?df():n==="KeyV"&&uf()),n==="KeyT"&&pf()};function rg(){Tt="cover",q("#cover").classList.remove("aloft"),q("#setup").innerHTML=Lc(),Ic(q("#setup")),q("#cover").hidden=!1,q("#hud").hidden=!0,q("#marks").hidden=!0,q("#wait").textContent=""}let Fi=null;function og(){q("#places").innerHTML=(Fi?`<button class="go" data-link="1">${_e(Fi.post.name||"A note")}<small>${Fi.post.kind==="note"?"left":"flown"} by ${_e(Fi.post.by||"someone")}, sent to you</small></button>`:"")+ap.map((n,t)=>`<button data-i="${t}">${n.name}<small>${n.what}</small></button>`).join("");for(const n of document.querySelectorAll("#places button"))n.onclick=()=>{if(n.dataset.link)wf(Fi);else{const t=ap[Number(n.dataset.i)].at;Ys({lon:t[0],lat:t[1],alt:Y1(t[2]+gt.room)},Dn(t[3])),js()}}}function Dr(n){if(Math.abs(n.lat)>G3){q("#wait").textContent="The map ends short of the poles. Try somewhere below 84 degrees.";return}$3(n),Dc(Rc());const t=Math.max(900,Math.min(5e3,n.wide*.7))*Math.max(1,(ye?gt.start:gt.arcade.cruise)/95),e={lon:n.lon,lat:n.lat,alt:400};if(ga||gt.dropped){Ys({...le(e,0,0,t*3),alt:gt.high},Dn(0)),js();return}Ys(le(e,0,0,t),Dn(0)),js({to:e,up:220+gt.room*.6})}rt.marks.list.then(n=>{const t=q("#monuments");n.length&&(t.hidden=!1,t.querySelector("small").textContent=`${n.reduce((e,i)=>e+i.of.length,0)} built by hand, from the Pyramids to the Golden Gate`,t.querySelector("div").innerHTML=n.map((e,i)=>`<h3>${_e(e.where)}</h3><div class="set">${e.of.map((s,a)=>`<button type="button" data-m="${i}/${a}">${_e(s.name)}<small>${_e(s.town)}</small></button>`).join("")}</div>`).join(""),t.querySelectorAll("[data-m]").forEach(e=>{e.onclick=()=>{const[i,s]=e.dataset.m.split("/").map(Number),a=n[i].of[s];Dr({label:`${a.name}, ${a.town}`,lon:a.lon,lat:a.lat,wide:rt.marks.wide(a.id)})}}))});function Dc(n){q("#found").innerHTML=n.map((t,e)=>{const[i,...s]=t.label.split(", ");return`<button type="button" data-f="${e}"><b>${_e(/^-?\d/.test(t.label)&&s.length===1?t.label:i)}</b>${s.length>1?` ${_e(s.slice(-3).join(", "))}`:""}</button>`}).join(""),q("#found").querySelectorAll("[data-f]").forEach(t=>{t.onclick=()=>Dr(n[Number(t.dataset.f)])})}q("#seek").onsubmit=async n=>{n.preventDefault();const t=q("#where").value.trim(),e=q("#seek button");if(!(!t||e.disabled)){e.disabled=!0,q("#wait").textContent="Looking for it";try{const i=await q3(t);q("#wait").textContent=i.length?i.length>1?"Which one?":"":`Nothing on the map is called ${t}. Try adding a city or a country.`,i.length===1?Dr(i[0]):i.length&&(Dc(i),q("#found button").focus({preventScroll:!0}))}catch(i){q("#wait").textContent=`The place search did not answer (${i.message}). Coordinates like 36.1, -112.1 work without it.`}finally{e.disabled=!1}}};let mu=0;async function js(n=null){ya.arrive(n?n.to.lat:$.at.lat,n?n.to.lon:$.at.lon);const t=++mu;rg(),q("#cover").classList.add("fly");const e=performance.now(),i=()=>ng($.at),s=()=>i()&&($.at.alt>12e3||rt.cities.ready($.at)&&rt.cities.wanting<6)&&rt.ground_.wanting<12&&rt.marks.waiting===0;for(;!s();){const a=(performance.now()-e)/1e3;if(q("#wait").textContent=`${i()?"Ground is here. Buildings coming":"Fetching the ground"} · ${a.toFixed(0)} s`,a>20&&i()||a>60)break;if(await new Promise(r=>setTimeout(r,120)),t!==mu)return}if(n&&"deg"in n)CE(n.to,n.deg);else if(n){const a=r=>Math.max(0,rt.ground(r.lon,r.lat));$.at.alt=Math.max(a($.at),a(n.to))+n.up}for(;rt.ground($.at.lon,$.at.lat)+25+gt.belly>$.at.alt||rt.touches($.at,Un($.q),Ge($.q));)$.at.alt+=25;q("#cover").hidden=!0,q("#hud").hidden=!1,q("#marks").hidden=!1,ne.reset(),rt.prime(zn,Be),Tt="fly",uc=null}const fc=new Ae,Mn=new Xt;function LE(){for(const n of pn.values()){const t=Le(en.at,n.post.at),e=Math.hypot(...t),i=e<3e4&&Tt!=="cover";if(n.post.flight&&(e<6e4&&!n.ribbon?(n.ribbon=Vo.of(n.post.flight,n.post.dye,qu(Ms(n.post.plane).wing)),rt.scene.add(n.ribbon.group)):e>9e4&&n.ribbon&&lg(n)),Mn.set(t[0],t[1]-(t[0]**2+t[2]**2)/12756274+9,t[2],1).applyMatrix4(fc),!(i&&Mn.w>0&&Math.abs(Mn.x)<Mn.w&&Math.abs(Mn.y)<Mn.w&&me?.k!==n)){n.mark&&(n.mark.hidden=!0);continue}n.mark||(n.mark=document.createElement("div"),n.mark.className="mark",n.mark.style.setProperty("--c",`#${Sn[n.post.dye]?.bands[2]?.toString(16).padStart(6,"0")??"fff"}`),q("#marks").append(n.mark)),n.mark.hidden=!1;const a=`<b>${_e(n.post.kind==="note"?n.found?n.post.message.slice(0,40):"A yell":n.post.name)}</b>${Fl(e)}`;n.mark.dataset.t!==a&&(n.mark.dataset.t=a,n.mark.innerHTML=a),n.mark.style.transform=`translate(${(Mn.x/Mn.w+1)/2*innerWidth}px,${(1-Mn.y/Mn.w)/2*innerHeight}px)`,n.mark.style.opacity=String(Math.max(.35,1-e/4e4))}}function lg(n){n.ribbon&&(rt.scene.remove(n.ribbon.group),n.ribbon.dispose(),n.ribbon=null),pn.has(n.post.id)||(n.mark?.remove(),n.mark=null)}let fo=0,Ya=0,gu=60,cg=!1,dc=!1,Pl=0;const Vh=(n,t,e)=>{const i=rt.eye.see(t);n.position.set(...i),n.quaternion.set(...e)};function hg(n){if(requestAnimationFrame(hg),cg)return;Tt!=="globe"&&n-fo>0&&ya.frame(n-fo);const t=Math.min(.25,Math.max(.001,(n-fo)/1e3));fo=n,ug(t)}let ja={at:$.at,q:$.q},Qp=0;function ug(n){if(He.draw(),En+=n,gu+=(1/n-gu)*.05,Tt==="globe"){gi?.frame(n,dc),Yp(n,$.at);return}if(Tt==="fly"||Tt==="down"||Tt==="watch")for(Ya=Math.min(Ya+n*De,8);Ya>=1;)ja={at:{...$.at},q:[...$.q]},RE(),Ya--;if(Tt==="fly"&&(jp+=n),Tt==="down"&&(V1-=n)<=0&&df(yE.back(jp,ye?6:3)),Tt==="wind"&&ei){const r=ae.pose(Math.max(0,ae.n-1-Math.round(ei.back*ae.hz))).at;if(ei.step(n,rt.ground_.ready(r.lon,r.lat,12)||(Qp+=n)>12))Qp=0,ME();else{const l=wE();$.at=l.at,$.q=l.q,$.v=l.v,ja={at:l.at,q:l.q},ne.reset()}}const t=Math.min(1,Ya),e=Le(ja.at,$.at),i=Math.hypot(...e)<400,s=i?le(ja.at,e[0]*t,e[1]*t,e[2]*t):$.at,a=i?xc(ja.q,$.q,t):$.q;if(Tt==="watch"&&Ie){Ie.t+=n;const r=In(Ie.f,Ie.t),o=Math.min(Ie.t,mo(Ie.f)-.1),l=Le(In(Ie.f,o).at,In(Ie.f,o+.1).at);du=[l[0]*10,l[1]*10,l[2]*10];const c=Ie.cam.see(Math.min(Ie.t,mo(Ie.f)),n);en=ne.away?Mr.see(r.at,r.q,Math.hypot(...du),n,1,ne.turned(n)):c,Ie.t>mo(Ie.f)+1.5&&(Ie.t=0),Wh(n,r.at),Vh(Be,r.at,r.q),Be.visible=!0,Gs.visible=!1}else if(Tt==="cover"){Pl+=n*.05;const r=700;en={at:{...le($.at,Math.sin(Pl)*r,0,Math.cos(Pl)*r),alt:Math.max($.at.alt+160,rt.ground($.at.lon,$.at.lat)+260)},q:Dn(-Pl*180/Math.PI,-14),fov:60},Wh(n,$.at),Be.visible=!1}else{if(fs?en=fs:Tt!=="down"&&((He.head[0]||He.head[1])&&ne.look(He.head[0]*n*2.2,He.head[1]*n*2.2),en=ne.see(s,a,$.v,n,(c,h)=>Math.max(0,rt.ground(c,h))),Tt==="fly"&&$n.follow({at:s,q:a},n)),Be.lights(rt.heavens.look.lamps,En),rt.heavens.struck){const c=rt.heavens.struck;rt.heavens.struck=null;const h=Math.sin(c.az)*Un($.q)[0]-Math.cos(c.az)*Un($.q)[2];un.sound?.thunder(c.far,h*.8)}{const c=$.e,h=(ye&&gt.aero.wet>gt.aero.dry?Math.max(0,($.real?.power??0)-Ln)/(1-Ln):!ye&&gt.aero.wet&&ar?.boost?1:0)*(c?.lit??1),u=gt.aero.rocket?c?.burn??0:0;Be.engine(Math.max(h,u),n,En,u?zM(s.alt):0),Be.heat(Tt==="fly"?BM($):0,n,En)}const r=rt.ground(en.at.lon,en.at.lat);en.at.alt<r+2&&(en={...en,at:{...en.at,alt:r+2}}),uo={at:s,q:a};const o=$.v;Wh(n,le($.at,o[0]*14,0,o[2]*14));const l=fs?Be.userData.at:{at:s,q:a};if(Vh(Be,l.at,l.q),Be.visible=Tt!=="down"&&(!!fs||!ne.inside),me){const c=In(me.k.post.flight,me.a.ticks/De);if(Vh(Gs,c.at,c.q),Gs.visible=me.a.ticks/De<me.k.course.par,me.k.ribbon){const h=me.k.course;let u=0;for(;u<h.along.length-1&&h.along[u]<me.a.along;)u++;me.k.ribbon.mat.uniforms.uDone.value=u/me.k.post.flight.hz,me.k.ribbon.mat.uniforms.uGlow.value=.8}}}Tt==="fly"&&rt.ready($.at),Yp(n,Tt==="watch"&&Ie?In(Ie.f,Ie.t).at:s),LE(),IE(n),dc||rt.show(zn,n,[Be]),DE(n)}function Wh(n,t){zn.quaternion.set(...en.q),Math.abs(zn.fov-en.fov)>.01&&(zn.fov=en.fov*(zn.aspect<.8?1.12:1),zn.updateProjectionMatrix()),zn.updateMatrixWorld(),rt.draw(en.at,En,n,t),fc.multiplyMatrices(zn.projectionMatrix,zn.matrixWorldInverse);const e=2*Math.tan(zn.fov*Math.PI/360)/Ei.domElement.height,i=!me&&!sr&&Tt==="fly"?[...pn.values()].find(r=>r.post.limits&&Math.hypot(...Le($.at,r.post.at))<2500):null,s=sr??me?.k.course??i?.course??null,a=sr&&fs?Be.userData.at.at:$.at;H1.update(rt.eye,Tt==="watch"?Ie?.k?.course??null:s,sr?null:me?.a??null,a,(r,o)=>rt.ground(r,o),En,n,e),G1.update(Tt==="fly"?me:null,$,rt.ground($.at.lon,$.at.lat),fc,rt.eye,En,n),lf.update(he,rt.eye,En),$n.update(rt.eye,e),cf.update(Vs,rt.eye,(Math.min(1,Ya)-1)/De,$.v,SE()),Ni?.update(rt.eye,e);for(const r of pn.values())r.ribbon?.update(rt.eye,e)}let so=null,tm=0;function IE(n){const t=q("#sight"),e=Tt==="fly"&&ne.cam==="nose"&&ne.inside&&Je("guns");if(t.hidden=!e,!e){so=null;return}(!so||(tm-=n)<=0)&&(tm=.05,so=KM(Ti.gun,$.at,$.q,$.v,s=>s.alt<rt.ground(s.lon,s.lat)||rt.meets(s)!==null,tn($.at.alt).rho/1.225));const i=Le(en.at,so.at);if(Mn.set(i[0],i[1],i[2],1).applyMatrix4(fc),Mn.w<=0){t.hidden=!0;return}t.classList.toggle("on",so.hit),t.style.transform=`translate(${(Mn.x/Mn.w+1)/2*innerWidth}px,${(1-Mn.y/Mn.w)/2*innerHeight}px)`}let em=0,qh=0;function DE(n){En>hf&&q("#say").classList.remove("on");{const e=q("#ahead"),i=ne.away&&(Tt==="fly"||Tt==="watch");e.hidden===i&&(e.hidden=!i),i&&e.style.setProperty("--a",`${(-ne.swing.yaw*180/Math.PI).toFixed(1)}deg`)}if(ur&&Tt!=="watch"&&(cc.read($,n),dc||cc.draw()),qh+=n,(em-=n)>0)return;em=.1,Tt==="fly"&&dE(Math.min(.5,qh)),qh=0,pE(),q("#speed").textContent=String(Math.round(QM(ba($)))),q("#height").textContent=(Math.round($.at.alt*Ja/10)*10).toLocaleString(),q("#course").textContent=String(Math.round($s($.q))%360).padStart(3,"0"),He.show();const t=$.real;t&&(q("#power").textContent=String(Math.round(He.lever*100)),q("#gee").textContent=(Math.round(t.g*10)/10+0).toFixed(1),En-pu>5&&(fa=t.g,pu=En),q("#most").textContent=fa>2&&fa>t.g+.2?` max ${fa.toFixed(1)}`:"",q("#aoa").textContent=String(Math.round(t.aoa*180/Math.PI)),q("#lever").classList.toggle("burn",gt.aero.wet>gt.aero.dry&&He.lever>Ln)),q("#stall").hidden=!(t&&Tt==="fly"&&(t.stalled>.35||t.aoa>gt.aero.stall*.88));{const e=Tt==="fly"?FM($,gt):null,i=q("#thin"),s=!!e&&q("#stall").hidden;i.hidden===s&&(i.hidden=!s),e&&i.textContent!==e.text&&(i.textContent=e.text,i.classList.toggle("bad",e.bad))}{const e=gt.aero.rocket?String(Math.round(($.e?.fuel??1)*100)):"";q("#fuel").textContent!==e&&(q("#fuel").textContent=e,q("#fuel").parentElement.hidden=!e)}if(q("#run").hidden=!me&&!he,he&&!me&&(q("#runname").textContent=`Wave ${he.wave} · ${he.score.toLocaleString()}`,q("#bar i").style.width=`${sc(he)/he.saucers.length*100}%`,q("#run").classList.remove("off"),q("#runline").textContent=`${sc(he)} saucers · ${wa-gf} buildings lost`),me){const{a:e,k:i}=me;q("#runname").textContent=i.post.name,q("#bar i").style.width=`${e.share*100}%`,q("#run").classList.toggle("off",!e.on),q("#runline").textContent=e.on?`${wr(e.ticks/De)} of ${wr(i.course.par)} · ${nn(e.off)} off`:`Off the ribbon by ${nn(e.off)}`}}rt.recall=async n=>{if(!ca)return;const t=await Wi.scars(n).catch(()=>null);t&&rt.scars.merge(n,t)};async function bf(){if(ca){rt.settle();for(const n of[...rt.changed]){rt.changed.delete(n);const t=rt.scars.tiles.get(n);t&&await Wi.keepScars(n,t).catch(()=>{})}}}setInterval(()=>{bf(),tf()},8e3);document.addEventListener("visibilitychange",()=>{document.hidden&&(bf(),tf())});rt.warm(Ei,zn,[cf.mesh.clone(),...lf.warm()]);q("#credit").textContent=`${T1} · ${O1} · ${l1} · ${P5} · ${k5} · ${Q3} · ${o5} · ${J5} · ${u1}`;async function UE(){const n=/[#&]r=([\w-]+)/.exec(location.hash);if(n)try{Fi=br(v3(n[1]),!1),Fi||(q("#wait").textContent="That link does not hold a ribbon this game can read.")}catch{q("#wait").textContent="That link is damaged."}Fi&&Wi.keepPost(Fi.post.id,Fi.bytes).catch(()=>{}),await Promise.all([uE(),Wi.posts().then(i=>i.forEach(s=>br(s,!0))).catch(()=>{}),Wi.best().then(i=>{_r=i}).catch(()=>{})]),q1();const t=[...pn.values()].filter(i=>i.mine);t.some(i=>i.post.flight)&&Ue("kept"),t.some(i=>!i.post.flight)&&Ue("left"),gi?.reload(),og();const e=Ir.get("at")?.split(",").map(Number);e&&e.length>=2&&e.every(Number.isFinite)&&(e.length===2?Dr({label:`${e[0]}, ${e[1]}`,lat:e[0],lon:e[1],wide:0}):(Ys({lat:e[0],lon:e[1],alt:e[2]??300},Dn(e[3]??0)),js()))}q("#world").onclick=()=>{So=!1,Xo()};X1();$=Sr($.at,$.q);Pc();q("#setup").innerHTML=Lc();Ic(q("#setup"));Dc(Rc());og();UE();requestAnimationFrame(n=>{fo=n,hg(n)});Ir.get("test")&&Object.assign(window,{__acsy:{sky:ya,get plane(){return $},get mode(){return Tt},get fps(){return gu},earth:rt,known:pn,renderer:Ei,hands:He,rec:ae,trail:$n,place:(n,t,e,i,s=0)=>(Ys({lat:n,lon:t,alt:e},Dn(i,s)),js()),pause:n=>{cg=n},blind:n=>{dc=n},advance:ug,setMode:n=>{Tt=n},setAuto:n=>{uc=n},change:ho,get craft(){return gt},get real(){return ye},jet:Be,chase:Mr,eyes:ne,gauges:cc,speaker:un,Sound:ha,earn:Ue,goTo:Dr,acts:ag,closePanel:Yi,watch:xf,toPost:wf,setView:n=>{fs=n,n&&(Be.userData.at={at:$.at,q:$.q})},heading:Dn,kAt:kr,offset:Le,moved:le,noseOf:Ge,compass:$s,pack:nf,known_:br,get globe(){return gi},see:Xo,run:()=>me,raid:()=>he,invade:vf,arm:()=>{s3(),Pc()},shots:Vs,trigger:Ti,write:qo,lift:kc,wind:pf,get winding(){return ei},aloft:Mf,stay:_f,get ink(){return qi},placeOf:Io,saveScars:bf,fall:async n=>{for(let t=0;t<n;t++)rt.tick(),await rt.wreck.caught()},stats:()=>({broken:hc,felled:wa,...rt.wreck.counts,ms:rt.wreck.ms,buildings:rt.cities.buildings,streets:{...rt.streets.count_,ms:rt.streets.ms.map(Math.round)},cityMB:rt.cities.bytes/1e6,triangles:Ei.info.render.triangles,calls:Ei.info.render.calls,ground:rt.ground_.drawn,marks:rt.marks.count})}});
