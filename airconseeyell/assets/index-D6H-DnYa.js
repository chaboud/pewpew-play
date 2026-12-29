(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zu="180",qg=0,$d=1,$g=2,Em=1,Xg=2,ps=3,Qi=0,Yn=1,Fe=2,qs=0,pr=1,Xd=2,Yd=3,jd=4,Tm=5,fa=100,Yg=101,jg=102,Kg=103,Zg=104,Am=200,l0=201,Jg=202,Qg=203,nc=204,Lo=205,tv=206,ev=207,nv=208,iv=209,sv=210,av=211,rv=212,ov=213,lv=214,c0=0,h0=1,u0=2,ba=3,d0=4,f0=5,p0=6,m0=7,Rm=0,cv=1,hv=2,$s=0,uv=1,dv=2,fv=3,pv=4,mv=5,gv=6,vv=7,Cm=300,Mr=301,_r=302,g0=303,v0=304,Sc=306,br=1e3,Gs=1001,x0=1002,kn=1003,xv=1004,rl=1005,Ie=1006,jc=1007,yi=1008,Ui=1009,km=1010,Pm=1011,Io=1012,Ou=1013,Ss=1014,$i=1015,ka=1016,Bu=1017,Hu=1018,Do=1020,Lm=35902,Im=35899,Dm=1021,Um=1022,wi=1023,Uo=1026,No=1027,ya=1028,Gu=1029,Nm=1030,Vu=1031,Wu=1033,Ol=33776,Bl=33777,Hl=33778,Gl=33779,y0=35840,w0=35841,M0=35842,_0=35843,b0=36196,S0=37492,E0=37496,T0=37808,A0=37809,R0=37810,C0=37811,k0=37812,P0=37813,L0=37814,I0=37815,D0=37816,U0=37817,N0=37818,F0=37819,z0=37820,O0=37821,B0=36492,H0=36494,G0=36495,V0=36283,W0=36284,q0=36285,$0=36286,yv=3200,wv=3201,Mv=0,_v=1,zs="",$n="srgb",Sa="srgb-linear",ic="linear",be="srgb",Ia=7680,Kd=519,bv=512,Sv=513,Ev=514,qu=515,Tv=516,Av=517,Rv=518,Cv=519,Zd=35044,Sr=35048,We="300 es",Xi=2e3,sc=2001;class Ir{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kc=Math.PI/180,X0=180/Math.PI;function jo(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function re(n,t,e){return Math.max(t,Math.min(e,n))}function kv(n,t){return(n%t+t)%t}function Zc(n,t,e){return(1-e)*n+e*t}function Wr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Gn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Vt{constructor(t=0,e=0){Vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Dr{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,a,r,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=a[r+0],f=a[r+1],g=a[r+2],v=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*v,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const w=Math.sqrt(x),S=Math.atan2(w,p*M);m=Math.sin(m*S)/w,o=Math.sin(o*S)/w}const y=o*M;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+v*y,m===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,a,r){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=a[r],d=a[r+1],f=a[r+2],g=a[r+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(a/2),d=l(i/2),f=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-s*o,this._w=r*h-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,a=this._z,r=this._w;let o=r*t._w+i*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,i=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*s,this.y=a[1]*e+a[4]*i+a[7]*s,this.z=a[2]*e+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),h=2*(o*e-a*s),u=2*(a*i-r*e);return this.x=e+l*c+r*u-o*h,this.y=i+l*h+o*c-a*u,this.z=s+l*u+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s,this.y=a[1]*e+a[5]*i+a[9]*s,this.z=a[2]*e+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jc.copy(this).projectOnVector(t),this.sub(Jc)}reflect(t){return this.sub(Jc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jc=new O,Jd=new Dr;class te{constructor(t,e,i,s,a,r,o,l,c){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,r,o,l,c)}set(t,e,i,s,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],M=s[1],x=s[4],y=s[7],w=s[2],S=s[5],E=s[8];return a[0]=r*v+o*M+l*w,a[3]=r*m+o*x+l*S,a[6]=r*p+o*y+l*E,a[1]=c*v+h*M+u*w,a[4]=c*m+h*x+u*S,a[7]=c*p+h*y+u*E,a[2]=d*v+f*M+g*w,a[5]=d*m+f*x+g*S,a[8]=d*p+f*y+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-i*a*h+i*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,d=o*l-h*a,f=c*a-r*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*r)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*a-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Qc.makeScale(t,e)),this}rotate(t){return this.premultiply(Qc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Qc=new te;function Fm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ac(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pv(){const n=ac("canvas");return n.style.display="block",n}const Qd={};function Fo(n){n in Qd||(Qd[n]=!0,console.warn(n))}function Lv(n,t,e){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}const tf=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Iv(){const n={enabled:!0,workingColorSpace:Sa,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===be&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===be&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zs?ic:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Fo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Fo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Sa]:{primaries:t,whitePoint:i,transfer:ic,toXYZ:tf,fromXYZ:ef,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:t,whitePoint:i,transfer:be,toXYZ:tf,fromXYZ:ef,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),n}const de=Iv();function ws(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Da;class Dv{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Da===void 0&&(Da=ac("canvas")),Da.width=t.width,Da.height=t.height;const s=Da.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Da}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ac("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ws(a[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ws(e[i]/255)*255):e[i]=ws(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Uv=0;class $u{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=jo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(th(s[r].image)):a.push(th(s[r]))}else a=th(s);i.url=a}return e||(t.images[this.uuid]=i),i}}function th(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nv=0;const eh=new O;class Pn extends Ir{constructor(t=Pn.DEFAULT_IMAGE,e=Pn.DEFAULT_MAPPING,i=Gs,s=Gs,a=Ie,r=yi,o=wi,l=Ui,c=Pn.DEFAULT_ANISOTROPY,h=zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=jo(),this.name="",this.source=new $u(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(eh).x}get height(){return this.source.getSize(eh).y}get depth(){return this.source.getSize(eh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case br:t.x=t.x-Math.floor(t.x);break;case Gs:t.x=t.x<0?0:1;break;case x0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case br:t.y=t.y-Math.floor(t.y);break;case Gs:t.y=t.y<0?0:1;break;case x0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Cm;Pn.DEFAULT_ANISOTROPY=1;class Xt{constructor(t=0,e=0,i=0,s=1){Xt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,a;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,y=(f+1)/2,w=(p+1)/2,S=(h+d)/4,E=(u+v)/4,A=(g+m)/4;return x>y&&x>w?x<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(x),s=S/i,a=E/i):y>w?y<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),i=S/s,a=A/s):w<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(w),i=E/a,s=A/a),this.set(i,s,a,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fv extends Ir{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Xt(0,0,t,e),this.scissorTest=!1,this.viewport=new Xt(0,0,t,e);const s={width:t,height:e,depth:i.depth},a=new Pn(s);this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Ie,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new $u(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jn extends Fv{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class zm extends Pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Y0 extends Pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ko{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,_i):_i.fromBufferAttribute(a,r),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ol.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ol.copy(i.boundingBox)),ol.applyMatrix4(t.matrixWorld),this.union(ol)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qr),ll.subVectors(this.max,qr),Ua.subVectors(t.a,qr),Na.subVectors(t.b,qr),Fa.subVectors(t.c,qr),Rs.subVectors(Na,Ua),Cs.subVectors(Fa,Na),ia.subVectors(Ua,Fa);let e=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-ia.z,ia.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,ia.z,0,-ia.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-ia.y,ia.x,0];return!nh(e,Ua,Na,Fa,ll)||(e=[1,0,0,0,1,0,0,0,1],!nh(e,Ua,Na,Fa,ll))?!1:(cl.crossVectors(Rs,Cs),e=[cl.x,cl.y,cl.z],nh(e,Ua,Na,Fa,ll))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const rs=[new O,new O,new O,new O,new O,new O,new O,new O],_i=new O,ol=new Ko,Ua=new O,Na=new O,Fa=new O,Rs=new O,Cs=new O,ia=new O,qr=new O,ll=new O,cl=new O,sa=new O;function nh(n,t,e,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){sa.fromArray(n,a);const o=s.x*Math.abs(sa.x)+s.y*Math.abs(sa.y)+s.z*Math.abs(sa.z),l=t.dot(sa),c=e.dot(sa),h=i.dot(sa);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const zv=new Ko,$r=new O,ih=new O;class Pa{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):zv.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$r.subVectors(t,this.center);const e=$r.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector($r,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($r.copy(t.center).add(ih)),this.expandByPoint($r.copy(t.center).sub(ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const os=new O,sh=new O,hl=new O,ks=new O,ah=new O,ul=new O,rh=new O;class Ov{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){sh.copy(t).add(e).multiplyScalar(.5),hl.copy(e).sub(t).normalize(),ks.copy(this.origin).sub(sh);const a=t.distanceTo(e)*.5,r=-this.direction.dot(hl),o=ks.dot(this.direction),l=-ks.dot(hl),c=ks.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-o,d=r*o-l,g=a*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sh).addScaledVector(hl,d),f}intersectSphere(t,e){os.subVectors(t.center,this.origin);const i=os.dot(this.direction),s=os.dot(os)-i*i,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(a=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,i,s,a){ah.subVectors(e,t),ul.subVectors(i,t),rh.crossVectors(ah,ul);let r=this.direction.dot(rh),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ks.subVectors(this.origin,t);const l=o*this.direction.dot(ul.crossVectors(ks,ul));if(l<0)return null;const c=o*this.direction.dot(ah.cross(ks));if(c<0||l+c>r)return null;const h=-o*ks.dot(rh);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Re{constructor(t,e,i,s,a,r,o,l,c,h,u,d,f,g,v,m){Re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,r,o,l,c,h,u,d,f,g,v,m)}set(t,e,i,s,a,r,o,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Re().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/za.setFromMatrixColumn(t,0).length(),a=1/za.setFromMatrixColumn(t,1).length(),r=1/za.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const d=r*h,f=r*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-r*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=r*h,e[9]=v-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*l,f=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bv,t,Hv)}lookAt(t,e,i){const s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Ps.crossVectors(i,ni),Ps.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Ps.crossVectors(i,ni)),Ps.normalize(),dl.crossVectors(ni,Ps),s[0]=Ps.x,s[4]=dl.x,s[8]=ni.x,s[1]=Ps.y,s[5]=dl.y,s[9]=ni.y,s[2]=Ps.z,s[6]=dl.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],x=i[7],y=i[11],w=i[15],S=s[0],E=s[4],A=s[8],b=s[12],_=s[1],T=s[5],C=s[9],I=s[13],U=s[2],H=s[6],F=s[10],N=s[14],z=s[3],X=s[7],J=s[11],Q=s[15];return a[0]=r*S+o*_+l*U+c*z,a[4]=r*E+o*T+l*H+c*X,a[8]=r*A+o*C+l*F+c*J,a[12]=r*b+o*I+l*N+c*Q,a[1]=h*S+u*_+d*U+f*z,a[5]=h*E+u*T+d*H+f*X,a[9]=h*A+u*C+d*F+f*J,a[13]=h*b+u*I+d*N+f*Q,a[2]=g*S+v*_+m*U+p*z,a[6]=g*E+v*T+m*H+p*X,a[10]=g*A+v*C+m*F+p*J,a[14]=g*b+v*I+m*N+p*Q,a[3]=M*S+x*_+y*U+w*z,a[7]=M*E+x*T+y*H+w*X,a[11]=M*A+x*C+y*F+w*J,a[15]=M*b+x*I+y*N+w*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+a*l*u-s*c*u-a*o*d+i*c*d+s*o*f-i*l*f)+v*(+e*l*f-e*c*d+a*r*d-s*r*f+s*c*h-a*l*h)+m*(+e*c*u-e*o*f-a*r*u+i*r*f+a*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*r*u-i*r*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,x=g*d*c-h*m*c-g*l*f+r*m*f+h*l*p-r*d*p,y=h*v*c-g*u*c+g*o*f-r*v*f-h*o*p+r*u*p,w=g*u*l-h*v*l-g*o*d+r*v*d+h*o*m-r*u*m,S=e*M+i*x+s*y+a*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return t[0]=M*E,t[1]=(v*d*a-u*m*a-v*s*f+i*m*f+u*s*p-i*d*p)*E,t[2]=(o*m*a-v*l*a+v*s*c-i*m*c-o*s*p+i*l*p)*E,t[3]=(u*l*a-o*d*a-u*s*c+i*d*c+o*s*f-i*l*f)*E,t[4]=x*E,t[5]=(h*m*a-g*d*a+g*s*f-e*m*f-h*s*p+e*d*p)*E,t[6]=(g*l*a-r*m*a-g*s*c+e*m*c+r*s*p-e*l*p)*E,t[7]=(r*d*a-h*l*a+h*s*c-e*d*c-r*s*f+e*l*f)*E,t[8]=y*E,t[9]=(g*u*a-h*v*a-g*i*f+e*v*f+h*i*p-e*u*p)*E,t[10]=(r*v*a-g*o*a+g*i*c-e*v*c-r*i*p+e*o*p)*E,t[11]=(h*o*a-r*u*a-h*i*c+e*u*c+r*i*f-e*o*f)*E,t[12]=w*E,t[13]=(h*v*s-g*u*s+g*i*d-e*v*d-h*i*m+e*u*m)*E,t[14]=(g*o*s-r*v*s-g*i*l+e*v*l+r*i*m-e*o*m)*E,t[15]=(r*u*s-h*o*s+h*i*l-e*u*l-r*i*d+e*o*d)*E,this}scale(t){const e=this.elements,i=t.x,s=t.y,a=t.z;return e[0]*=i,e[4]*=s,e[8]*=a,e[1]*=i,e[5]*=s,e[9]*=a,e[2]*=i,e[6]*=s,e[10]*=a,e[3]*=i,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,u=o+o,d=a*c,f=a*h,g=a*u,v=r*h,m=r*u,p=o*u,M=l*c,x=l*h,y=l*u,w=i.x,S=i.y,E=i.z;return s[0]=(1-(v+p))*w,s[1]=(f+y)*w,s[2]=(g-x)*w,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+p))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(g+x)*E,s[9]=(m-M)*E,s[10]=(1-(d+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let a=za.set(s[0],s[1],s[2]).length();const r=za.set(s[4],s[5],s[6]).length(),o=za.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],bi.copy(this);const c=1/a,h=1/r,u=1/o;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,e.setFromRotationMatrix(bi),i.x=a,i.y=r,i.z=o,this}makePerspective(t,e,i,s,a,r,o=Xi,l=!1){const c=this.elements,h=2*a/(e-t),u=2*a/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s);let g,v;if(l)g=a/(r-a),v=r*a/(r-a);else if(o===Xi)g=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===sc)g=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,a,r,o=Xi,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s);let g,v;if(l)g=1/(r-a),v=r/(r-a);else if(o===Xi)g=-2/(r-a),v=-(r+a)/(r-a);else if(o===sc)g=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const za=new O,bi=new Re,Bv=new O(0,0,0),Hv=new O(1,1,1),Ps=new O,dl=new O,ni=new O,nf=new Re,sf=new Dr;class Es{constructor(t=0,e=0,i=0,s=Es.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sf.setFromEuler(this),this.setFromQuaternion(sf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Es.DEFAULT_ORDER="XYZ";class Om{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gv=0;const af=new O,Oa=new Dr,ls=new Re,fl=new O,Xr=new O,Vv=new O,Wv=new Dr,rf=new O(1,0,0),of=new O(0,1,0),lf=new O(0,0,1),cf={type:"added"},qv={type:"removed"},Ba={type:"childadded",child:null},oh={type:"childremoved",child:null};class ci extends Ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ci.DEFAULT_UP.clone();const t=new O,e=new Es,i=new Dr,s=new O(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new te}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=ci.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Om,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oa.setFromAxisAngle(t,e),this.quaternion.multiply(Oa),this}rotateOnWorldAxis(t,e){return Oa.setFromAxisAngle(t,e),this.quaternion.premultiply(Oa),this}rotateX(t){return this.rotateOnAxis(rf,t)}rotateY(t){return this.rotateOnAxis(of,t)}rotateZ(t){return this.rotateOnAxis(lf,t)}translateOnAxis(t,e){return af.copy(t).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rf,t)}translateY(t){return this.translateOnAxis(of,t)}translateZ(t){return this.translateOnAxis(lf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fl.copy(t):fl.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(Xr,fl,this.up):ls.lookAt(fl,Xr,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),Oa.setFromRotationMatrix(ls),this.quaternion.premultiply(Oa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cf),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qv),oh.child=t,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ls.multiply(t.parent.matrixWorld)),t.applyMatrix4(ls),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cf),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,Vv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Wv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ci.DEFAULT_UP=new O(0,1,0);ci.DEFAULT_MATRIX_AUTO_UPDATE=!0;ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Si=new O,cs=new O,lh=new O,hs=new O,Ha=new O,Ga=new O,hf=new O,ch=new O,hh=new O,uh=new O,dh=new Xt,fh=new Xt,ph=new Xt;class Ci{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Si.subVectors(t,e),s.cross(Si);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,i,s,a){Si.subVectors(s,e),cs.subVectors(i,e),lh.subVectors(t,e);const r=Si.dot(Si),o=Si.dot(cs),l=Si.dot(lh),c=cs.dot(cs),h=cs.dot(lh),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(r*h-o*l)*d;return a.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(t,e,i,s,a,r,o,l){return this.getBarycoord(t,e,i,s,hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,hs.x),l.addScaledVector(r,hs.y),l.addScaledVector(o,hs.z),l)}static getInterpolatedAttribute(t,e,i,s,a,r){return dh.setScalar(0),fh.setScalar(0),ph.setScalar(0),dh.fromBufferAttribute(t,e),fh.fromBufferAttribute(t,i),ph.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(dh,a.x),r.addScaledVector(fh,a.y),r.addScaledVector(ph,a.z),r}static isFrontFacing(t,e,i,s){return Si.subVectors(i,e),cs.subVectors(t,e),Si.cross(cs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),Si.cross(cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ci.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ci.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,a){return Ci.getInterpolation(t,this.a,this.b,this.c,e,i,s,a)}containsPoint(t){return Ci.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ci.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,a=this.c;let r,o;Ha.subVectors(s,i),Ga.subVectors(a,i),ch.subVectors(t,i);const l=Ha.dot(ch),c=Ga.dot(ch);if(l<=0&&c<=0)return e.copy(i);hh.subVectors(t,s);const h=Ha.dot(hh),u=Ga.dot(hh);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(i).addScaledVector(Ha,r);uh.subVectors(t,a);const f=Ha.dot(uh),g=Ga.dot(uh);if(g>=0&&f<=g)return e.copy(a);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ga,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return hf.subVectors(a,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(hf,o);const p=1/(m+v+d);return r=v*p,o=d*p,e.copy(i).addScaledVector(Ha,r).addScaledVector(Ga,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Bm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},pl={h:0,s:0,l:0};function mh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ge{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=kv(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=mh(r,a,t+1/3),this.g=mh(r,a,t),this.b=mh(r,a,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=$n){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$n){const i=Bm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}copyLinearToSRGB(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$n){return de.workingToColorSpace(Mn.copy(this),t),Math.round(re(Mn.r*255,0,255))*65536+Math.round(re(Mn.g*255,0,255))*256+Math.round(re(Mn.b*255,0,255))}getHexString(t=$n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Mn.copy(this),e);const i=Mn.r,s=Mn.g,a=Mn.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case i:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-i)/u+2;break;case a:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=$n){de.workingToColorSpace(Mn.copy(this),t);const e=Mn.r,i=Mn.g,s=Mn.b;return t!==$n?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ls),this.setHSL(Ls.h+t,Ls.s+e,Ls.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ls),t.getHSL(pl);const i=Zc(Ls.h,pl.h,e),s=Zc(Ls.s,pl.s,e),a=Zc(Ls.l,pl.l,e);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*s,this.g=a[1]*e+a[4]*i+a[7]*s,this.b=a[2]*e+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new ge;ge.NAMES=Bm;let $v=0;class Ec extends Ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=jo(),this.name="",this.type="Material",this.blending=pr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=Lo,this.blendEquation=fa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ia,this.stencilZFail=Ia,this.stencilZPass=Ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==pr&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nc&&(i.blendSrc=this.blendSrc),this.blendDst!==Lo&&(i.blendDst=this.blendDst),this.blendEquation!==fa&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ba&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ia&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ia&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ia&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class sr extends Ec{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.combine=Rm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const nn=new O,ml=new Vt;let Xv=0;class se{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zd,this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ml.fromBufferAttribute(this,e),ml.applyMatrix3(t),this.setXY(e,ml.x,ml.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Wr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Gn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),i=Gn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),i=Gn(i,this.array),s=Gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),i=Gn(i,this.array),s=Gn(s,this.array),a=Gn(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zd&&(t.usage=this.usage),t}}class Hm extends se{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Gm extends se{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class oe extends se{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Yv=0;const fi=new Re,gh=new ci,Va=new O,ii=new Ko,Yr=new Ko,fn=new O;class ye extends Ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fm(t)?Gm:Hm)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new te().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,i){return fi.makeTranslation(t,e,i),this.applyMatrix4(fi),this}scale(t,e,i){return fi.makeScale(t,e,i),this.applyMatrix4(fi),this}lookAt(t){return gh.lookAt(t),gh.updateMatrix(),this.applyMatrix4(gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Va).negate(),this.translate(Va.x,Va.y,Va.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new oe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ko);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const a=e[i];ii.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const i=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(ii.min,Yr.min),ii.expandByPoint(fn),fn.addVectors(ii.max,Yr.max),ii.expandByPoint(fn)):(ii.expandByPoint(Yr.min),ii.expandByPoint(Yr.max))}ii.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)fn.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(fn));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fn.fromBufferAttribute(o,c),l&&(Va.fromBufferAttribute(t,c),fn.add(Va)),s=Math.max(s,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new O,l[A]=new O;const c=new O,h=new O,u=new O,d=new Vt,f=new Vt,g=new Vt,v=new O,m=new O;function p(A,b,_){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),d.fromBufferAttribute(a,A),f.fromBufferAttribute(a,b),g.fromBufferAttribute(a,_),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(T),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(T),o[A].add(v),o[b].add(v),o[_].add(v),l[A].add(m),l[b].add(m),l[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,b=M.length;A<b;++A){const _=M[A],T=_.start,C=_.count;for(let I=T,U=T+C;I<U;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const x=new O,y=new O,w=new O,S=new O;function E(A){w.fromBufferAttribute(s,A),S.copy(w);const b=o[A];x.copy(b),x.sub(w.multiplyScalar(w.dot(b))).normalize(),y.crossVectors(S,b);const T=y.dot(l[A])<0?-1:1;r.setXYZW(A,x.x,x.y,x.z,T)}for(let A=0,b=M.length;A<b;++A){const _=M[A],T=_.start,C=_.count;for(let I=T,U=T+C;I<U;I+=3)E(t.getX(I+0)),E(t.getX(I+1)),E(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new O,a=new O,r=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new se(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uf=new Re,aa=new Ov,gl=new Pa,df=new O,vl=new O,xl=new O,yl=new O,vh=new O,wl=new O,ff=new O,Ml=new O;class Jt extends ci{constructor(t=new ye,e=new sr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){wl.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],u=a[l];h!==0&&(vh.fromBufferAttribute(u,t),r?wl.addScaledVector(vh,h):wl.addScaledVector(vh.sub(e),h))}e.add(wl)}return e}raycast(t,e){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(a),aa.copy(t.ray).recast(t.near),!(gl.containsPoint(aa.origin)===!1&&(aa.intersectSphere(gl,df)===null||aa.origin.distanceToSquared(df)>(t.far-t.near)**2))&&(uf.copy(a).invert(),aa.copy(t.ray).applyMatrix4(uf),!(i.boundingBox!==null&&aa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,aa)))}_computeIntersections(t,e,i){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,w=x;y<w;y+=3){const S=o.getX(y),E=o.getX(y+1),A=o.getX(y+2);s=_l(this,p,t,i,c,h,u,S,E,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=o.getX(m),x=o.getX(m+1),y=o.getX(m+2);s=_l(this,r,t,i,c,h,u,M,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,w=x;y<w;y+=3){const S=y,E=y+1,A=y+2;s=_l(this,p,t,i,c,h,u,S,E,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,x=m+1,y=m+2;s=_l(this,r,t,i,c,h,u,M,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function jv(n,t,e,i,s,a,r,o){let l;if(t.side===Yn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===Qi,o),l===null)return null;Ml.copy(o),Ml.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ml);return c<e.near||c>e.far?null:{distance:c,point:Ml.clone(),object:n}}function _l(n,t,e,i,s,a,r,o,l,c){n.getVertexPosition(o,vl),n.getVertexPosition(l,xl),n.getVertexPosition(c,yl);const h=jv(n,t,e,i,vl,xl,yl,ff);if(h){const u=new O;Ci.getBarycoord(ff,vl,xl,yl,u),s&&(h.uv=Ci.getInterpolatedAttribute(s,o,l,c,u,new Vt)),a&&(h.uv1=Ci.getInterpolatedAttribute(a,o,l,c,u,new Vt)),r&&(h.normal=Ci.getInterpolatedAttribute(r,o,l,c,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new O,materialIndex:0};Ci.getNormal(vl,xl,yl,d.normal),h.face=d,h.barycoord=u}return h}class Ur extends ye{constructor(t=1,e=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,r,a,0),g("z","y","x",1,-1,i,e,-t,r,a,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,a,4),g("x","y","z",-1,-1,t,e,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function g(v,m,p,M,x,y,w,S,E,A,b){const _=y/E,T=w/A,C=y/2,I=w/2,U=S/2,H=E+1,F=A+1;let N=0,z=0;const X=new O;for(let J=0;J<F;J++){const Q=J*T-I;for(let it=0;it<H;it++){const nt=it*_-C;X[v]=nt*M,X[m]=Q*x,X[p]=U,c.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[p]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(it/E),u.push(1-J/A),N+=1}}for(let J=0;J<A;J++)for(let Q=0;Q<E;Q++){const it=d+Q+H*J,nt=d+Q+H*(J+1),ut=d+(Q+1)+H*(J+1),mt=d+(Q+1)+H*J;l.push(it,nt,mt),l.push(nt,ut,mt),z+=6}o.addGroup(f,z,b),f+=z,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ur(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Er(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function In(n){const t={};for(let e=0;e<n.length;e++){const i=Er(n[e]);for(const s in i)t[s]=i[s]}return t}function Kv(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Vm(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const Zv={clone:Er,merge:In};var Jv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ts extends Ec{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jv,this.fragmentShader=Qv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Er(t.uniforms),this.uniformsGroups=Kv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Xu extends ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Is=new O,pf=new Vt,mf=new Vt;class ri extends Xu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=X0*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Kc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return X0*2*Math.atan(Math.tan(Kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Is.x,Is.y).multiplyScalar(-t/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Is.x,Is.y).multiplyScalar(-t/Is.z)}getViewSize(t,e){return this.getViewBounds(t,pf,mf),e.subVectors(mf,pf)}setViewOffset(t,e,i,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Kc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Wa=-90,qa=1;class t2 extends ci{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ri(Wa,qa,t,e);s.layers=this.layers,this.add(s);const a=new ri(Wa,qa,t,e);a.layers=this.layers,this.add(a);const r=new ri(Wa,qa,t,e);r.layers=this.layers,this.add(r);const o=new ri(Wa,qa,t,e);o.layers=this.layers,this.add(o);const l=new ri(Wa,qa,t,e);l.layers=this.layers,this.add(l);const c=new ri(Wa,qa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,a),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Wm extends Pn{constructor(t=[],e=Mr,i,s,a,r,o,l,c,h){super(t,e,i,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class e2 extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Wm(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ur(5,5,5),a=new Ts({name:"CubemapFromEquirect",uniforms:Er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yn,blending:qs});a.uniforms.tEquirect.value=e;const r=new Jt(s,a),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=Ie),new t2(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(a)}}class mn extends ci{constructor(){super(),this.isGroup=!0,this.type="Group"}}const n2={type:"move"};class xh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new mn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class j0 extends ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Es,this.environmentIntensity=1,this.environmentRotation=new Es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ms extends Pn{constructor(t=null,e=1,i=1,s,a,r,o,l,c=kn,h=kn,u,d){super(null,r,o,l,c,h,s,a,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Un extends se{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const yh=new O,i2=new O,s2=new te;class ha{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=yh.subVectors(i,e).cross(i2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(yh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||s2.getNormalMatrix(t),s=this.coplanarPoint(yh).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ra=new Pa,a2=new Vt(.5,.5),bl=new O;class qm{constructor(t=new ha,e=new ha,i=new ha,s=new ha,a=new ha,r=new ha){this.planes=[t,e,i,s,a,r]}set(t,e,i,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Xi,i=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],d=a[6],f=a[7],g=a[8],v=a[9],m=a[10],p=a[11],M=a[12],x=a[13],y=a[14],w=a[15];if(s[0].setComponents(c-r,f-h,p-g,w-M).normalize(),s[1].setComponents(c+r,f+h,p+g,w+M).normalize(),s[2].setComponents(c+o,f+u,p+v,w+x).normalize(),s[3].setComponents(c-o,f-u,p-v,w-x).normalize(),i)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,p-m,w-y).normalize();else if(s[4].setComponents(c-l,f-d,p-m,w-y).normalize(),e===Xi)s[5].setComponents(c+l,f+d,p+m,w+y).normalize();else if(e===sc)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ra.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ra.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ra)}intersectsSprite(t){ra.center.set(0,0,0);const e=a2.distanceTo(t.center);return ra.radius=.7071067811865476+e,ra.applyMatrix4(t.matrixWorld),this.intersectsSphere(ra)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(bl.x=s.normal.x>0?t.max.x:t.min.x,bl.y=s.normal.y>0?t.max.y:t.min.y,bl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bl)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Tc extends Pn{constructor(t,e,i=Ss,s,a,r,o=kn,l=kn,c,h=Uo,u=1){if(h!==Uo&&h!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $u(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class $m extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Yu extends ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new O,h=new Vt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yu(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ju extends ye{constructor(t=1,e=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=i/2;let p=0;M(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function M(){const y=new O,w=new O;let S=0;const E=(e-t)/i;for(let A=0;A<=a;A++){const b=[],_=A/a,T=_*(e-t)+t;for(let C=0;C<=s;C++){const I=C/s,U=I*l+o,H=Math.sin(U),F=Math.cos(U);w.x=T*H,w.y=-_*i+m,w.z=T*F,u.push(w.x,w.y,w.z),y.set(H,E,F).normalize(),d.push(y.x,y.y,y.z),f.push(I,1-_),b.push(g++)}v.push(b)}for(let A=0;A<s;A++)for(let b=0;b<a;b++){const _=v[b][A],T=v[b+1][A],C=v[b+1][A+1],I=v[b][A+1];(t>0||b!==0)&&(h.push(_,T,I),S+=3),(e>0||b!==a-1)&&(h.push(T,C,I),S+=3)}c.addGroup(p,S,0),p+=S}function x(y){const w=g,S=new Vt,E=new O;let A=0;const b=y===!0?t:e,_=y===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;const T=g;for(let C=0;C<=s;C++){const U=C/s*l+o,H=Math.cos(U),F=Math.sin(U);E.x=b*F,E.y=m*_,E.z=b*H,u.push(E.x,E.y,E.z),d.push(0,_,0),S.x=H*.5+.5,S.y=F*.5*_+.5,f.push(S.x,S.y),g++}for(let C=0;C<s;C++){const I=w+C,U=T+C;y===!0?h.push(U,U+1,I):h.push(U+1,U,I),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ju(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ku extends ju{constructor(t=1,e=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Ku(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zu extends ye{constructor(t=[new Vt(0,-.5),new Vt(.5,0),new Vt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);const a=[],r=[],o=[],l=[],c=[],h=1/e,u=new O,d=new Vt,f=new O,g=new O,v=new O;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let M=0;M<=e;M++){const x=i+M*h*s,y=Math.sin(x),w=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*w,r.push(u.x,u.y,u.z),d.x=M/e,d.y=S/(t.length-1),o.push(d.x,d.y);const E=l[3*S+0]*y,A=l[3*S+1],b=l[3*S+0]*w;c.push(E,A,b)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){const y=x+M*t.length,w=y,S=y+t.length,E=y+t.length+1,A=y+1;a.push(w,S,A),a.push(E,A,S)}this.setIndex(a),this.setAttribute("position",new oe(r,3)),this.setAttribute("uv",new oe(o,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zu(t.points,t.segments,t.phiStart,t.phiLength)}}class Nr extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*d-r;for(let x=0;x<c;x++){const y=x*u-a;g.push(y,-M,0),v.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const x=M+c*p,y=M+c*(p+1),w=M+1+c*(p+1),S=M+1+c*p;f.push(x,y,S),f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nr(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ju extends ye{constructor(t=1,e=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new O,d=new O,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const M=[],x=p/i;let y=0;p===0&&r===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){const S=w/e;u.x=-t*Math.cos(s+S*a)*Math.sin(r+x*o),u.y=t*Math.cos(r+x*o),u.z=t*Math.sin(s+S*a)*Math.sin(r+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(S+y,1-x),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){const x=h[p][M+1],y=h[p][M],w=h[p+1][M],S=h[p+1][M+1];(p!==0||r>0)&&f.push(x,y,S),(p!==i-1||l<Math.PI)&&f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ju(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Qe extends Ts{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class r2 extends Ec{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class o2 extends Ec{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Qu extends Xu{constructor(t=-1,e=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class js extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class l2 extends ri{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function gf(n,t,e,i){const s=c2(i);switch(e){case Dm:return n*t;case ya:return n*t/s.components*s.byteLength;case Gu:return n*t/s.components*s.byteLength;case Nm:return n*t*2/s.components*s.byteLength;case Vu:return n*t*2/s.components*s.byteLength;case Um:return n*t*3/s.components*s.byteLength;case wi:return n*t*4/s.components*s.byteLength;case Wu:return n*t*4/s.components*s.byteLength;case Ol:case Bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hl:case Gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case w0:case _0:return Math.max(n,16)*Math.max(t,8)/4;case y0:case M0:return Math.max(n,8)*Math.max(t,8)/2;case b0:case S0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case E0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case T0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case A0:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case R0:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case C0:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case k0:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case P0:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case L0:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case I0:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case D0:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case U0:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case N0:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case F0:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case z0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case O0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case B0:case H0:case G0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case V0:case W0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case q0:case $0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function c2(n){switch(n){case Ui:case km:return{byteLength:1,components:1};case Io:case Pm:case ka:return{byteLength:2,components:1};case Bu:case Hu:return{byteLength:2,components:4};case Ss:case Ou:case $i:return{byteLength:4,components:1};case Lm:case Im:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xm(){let n=null,t=!1,e=null,i=null;function s(a,r){e(a,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function h2(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var u2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d2=`#ifdef USE_ALPHAHASH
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
#endif`,f2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v2=`#ifdef USE_AOMAP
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
#endif`,x2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y2=`#ifdef USE_BATCHING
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
#endif`,w2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S2=`#ifdef USE_IRIDESCENCE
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
#endif`,E2=`#ifdef USE_BUMPMAP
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
#endif`,T2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,D2=`#define PI 3.141592653589793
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
} // validated`,U2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,N2=`vec3 transformedNormal = objectNormal;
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
#endif`,F2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H2="gl_FragColor = linearToOutputTexel( gl_FragColor );",G2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V2=`#ifdef USE_ENVMAP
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
#endif`,W2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,q2=`#ifdef USE_ENVMAP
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
#endif`,$2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X2=`#ifdef USE_ENVMAP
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
#endif`,Y2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J2=`#ifdef USE_GRADIENTMAP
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
}`,Q2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nx=`uniform bool receiveShadow;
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
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lx=`PhysicalMaterial material;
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
#endif`,cx=`struct PhysicalMaterial {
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
}`,hx=`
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
#endif`,ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,dx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wx=`#if defined( USE_POINTS_UV )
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
#endif`,Mx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ax=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ix=`#ifdef USE_NORMALMAP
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
#endif`,Dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jx=`float getShadowMask() {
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
}`,Kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,Jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qx=`#ifdef USE_SKINNING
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
#endif`,ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ey=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ny=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sy=`#ifdef USE_TRANSMISSION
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
#endif`,ay=`#ifdef USE_TRANSMISSION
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uy=`uniform sampler2D t2D;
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,my=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`#include <common>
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
}`,vy=`#if DEPTH_PACKING == 3200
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
}`,xy=`#define DISTANCE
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
}`,yy=`#define DISTANCE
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,My=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`uniform float scale;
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
}`,by=`uniform vec3 diffuse;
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
}`,Sy=`#include <common>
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Ty=`#define LAMBERT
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
}`,Ay=`#define LAMBERT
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
}`,Ry=`#define MATCAP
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
}`,Cy=`#define MATCAP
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
}`,ky=`#define NORMAL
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
}`,Py=`#define NORMAL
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
}`,Ly=`#define PHONG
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
}`,Iy=`#define PHONG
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
}`,Dy=`#define STANDARD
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
}`,Uy=`#define STANDARD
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
}`,Ny=`#define TOON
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
}`,Fy=`#define TOON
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
}`,zy=`uniform float size;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,By=`#include <common>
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
}`,Hy=`uniform vec3 color;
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
}`,Gy=`uniform float rotation;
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
}`,Vy=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:u2,alphahash_pars_fragment:d2,alphamap_fragment:f2,alphamap_pars_fragment:p2,alphatest_fragment:m2,alphatest_pars_fragment:g2,aomap_fragment:v2,aomap_pars_fragment:x2,batching_pars_vertex:y2,batching_vertex:w2,begin_vertex:M2,beginnormal_vertex:_2,bsdfs:b2,iridescence_fragment:S2,bumpmap_pars_fragment:E2,clipping_planes_fragment:T2,clipping_planes_pars_fragment:A2,clipping_planes_pars_vertex:R2,clipping_planes_vertex:C2,color_fragment:k2,color_pars_fragment:P2,color_pars_vertex:L2,color_vertex:I2,common:D2,cube_uv_reflection_fragment:U2,defaultnormal_vertex:N2,displacementmap_pars_vertex:F2,displacementmap_vertex:z2,emissivemap_fragment:O2,emissivemap_pars_fragment:B2,colorspace_fragment:H2,colorspace_pars_fragment:G2,envmap_fragment:V2,envmap_common_pars_fragment:W2,envmap_pars_fragment:q2,envmap_pars_vertex:$2,envmap_physical_pars_fragment:ix,envmap_vertex:X2,fog_vertex:Y2,fog_pars_vertex:j2,fog_fragment:K2,fog_pars_fragment:Z2,gradientmap_pars_fragment:J2,lightmap_pars_fragment:Q2,lights_lambert_fragment:tx,lights_lambert_pars_fragment:ex,lights_pars_begin:nx,lights_toon_fragment:sx,lights_toon_pars_fragment:ax,lights_phong_fragment:rx,lights_phong_pars_fragment:ox,lights_physical_fragment:lx,lights_physical_pars_fragment:cx,lights_fragment_begin:hx,lights_fragment_maps:ux,lights_fragment_end:dx,logdepthbuf_fragment:fx,logdepthbuf_pars_fragment:px,logdepthbuf_pars_vertex:mx,logdepthbuf_vertex:gx,map_fragment:vx,map_pars_fragment:xx,map_particle_fragment:yx,map_particle_pars_fragment:wx,metalnessmap_fragment:Mx,metalnessmap_pars_fragment:_x,morphinstance_vertex:bx,morphcolor_vertex:Sx,morphnormal_vertex:Ex,morphtarget_pars_vertex:Tx,morphtarget_vertex:Ax,normal_fragment_begin:Rx,normal_fragment_maps:Cx,normal_pars_fragment:kx,normal_pars_vertex:Px,normal_vertex:Lx,normalmap_pars_fragment:Ix,clearcoat_normal_fragment_begin:Dx,clearcoat_normal_fragment_maps:Ux,clearcoat_pars_fragment:Nx,iridescence_pars_fragment:Fx,opaque_fragment:zx,packing:Ox,premultiplied_alpha_fragment:Bx,project_vertex:Hx,dithering_fragment:Gx,dithering_pars_fragment:Vx,roughnessmap_fragment:Wx,roughnessmap_pars_fragment:qx,shadowmap_pars_fragment:$x,shadowmap_pars_vertex:Xx,shadowmap_vertex:Yx,shadowmask_pars_fragment:jx,skinbase_vertex:Kx,skinning_pars_vertex:Zx,skinning_vertex:Jx,skinnormal_vertex:Qx,specularmap_fragment:ty,specularmap_pars_fragment:ey,tonemapping_fragment:ny,tonemapping_pars_fragment:iy,transmission_fragment:sy,transmission_pars_fragment:ay,uv_pars_fragment:ry,uv_pars_vertex:oy,uv_vertex:ly,worldpos_vertex:cy,background_vert:hy,background_frag:uy,backgroundCube_vert:dy,backgroundCube_frag:fy,cube_vert:py,cube_frag:my,depth_vert:gy,depth_frag:vy,distanceRGBA_vert:xy,distanceRGBA_frag:yy,equirect_vert:wy,equirect_frag:My,linedashed_vert:_y,linedashed_frag:by,meshbasic_vert:Sy,meshbasic_frag:Ey,meshlambert_vert:Ty,meshlambert_frag:Ay,meshmatcap_vert:Ry,meshmatcap_frag:Cy,meshnormal_vert:ky,meshnormal_frag:Py,meshphong_vert:Ly,meshphong_frag:Iy,meshphysical_vert:Dy,meshphysical_frag:Uy,meshtoon_vert:Ny,meshtoon_frag:Fy,points_vert:zy,points_frag:Oy,shadow_vert:By,shadow_frag:Hy,sprite_vert:Gy,sprite_frag:Vy},xt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Gi={basic:{uniforms:In([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:In([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new ge(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:In([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:In([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:In([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new ge(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:In([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:In([xt.points,xt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:In([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:In([xt.common,xt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:In([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:In([xt.sprite,xt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:In([xt.common,xt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:In([xt.lights,xt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Gi.physical={uniforms:In([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const Sl={r:0,b:0,g:0},oa=new Es,Wy=new Re;function qy(n,t,e,i,s,a,r){const o=new ge(0);let l=a===!0?0:1,c,h,u=null,d=0,f=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const w=g(x);w===null?p(o,l):w&&w.isColor&&(p(w,1),y=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,y){const w=g(y);w&&(w.isCubeTexture||w.mapping===Sc)?(h===void 0&&(h=new Jt(new Ur(1,1,1),new Ts({name:"BackgroundCubeMaterial",uniforms:Er(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),oa.copy(y.backgroundRotation),oa.x*=-1,oa.y*=-1,oa.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(oa.y*=-1,oa.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wy.makeRotationFromEuler(oa)),h.material.toneMapped=de.getTransfer(w.colorSpace)!==be,(u!==w||d!==w.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Jt(new Nr(2,2),new Ts({name:"BackgroundMaterial",uniforms:Er(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=de.getTransfer(w.colorSpace)!==be,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(Sl,Vm(n)),i.buffers.color.setClear(Sl.r,Sl.g,Sl.b,y,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:v,addToRenderList:m,dispose:M}}function $y(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let a=s,r=!1;function o(_,T,C,I,U){let H=!1;const F=u(I,C,T);a!==F&&(a=F,c(a.object)),H=f(_,I,C,U),H&&g(_,I,C,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,y(_,T,C,I),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,T,C){const I=C.wireframe===!0;let U=i[_.id];U===void 0&&(U={},i[_.id]=U);let H=U[T.id];H===void 0&&(H={},U[T.id]=H);let F=H[I];return F===void 0&&(F=d(l()),H[I]=F),F}function d(_){const T=[],C=[],I=[];for(let U=0;U<e;U++)T[U]=0,C[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:C,attributeDivisors:I,object:_,attributes:{},index:null}}function f(_,T,C,I){const U=a.attributes,H=T.attributes;let F=0;const N=C.getAttributes();for(const z in N)if(N[z].location>=0){const J=U[z];let Q=H[z];if(Q===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),J===void 0||J.attribute!==Q||Q&&J.data!==Q.data)return!0;F++}return a.attributesNum!==F||a.index!==I}function g(_,T,C,I){const U={},H=T.attributes;let F=0;const N=C.getAttributes();for(const z in N)if(N[z].location>=0){let J=H[z];J===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(J=_.instanceColor));const Q={};Q.attribute=J,J&&J.data&&(Q.data=J.data),U[z]=Q,F++}a.attributes=U,a.attributesNum=F,a.index=I}function v(){const _=a.newAttributes;for(let T=0,C=_.length;T<C;T++)_[T]=0}function m(_){p(_,0)}function p(_,T){const C=a.newAttributes,I=a.enabledAttributes,U=a.attributeDivisors;C[_]=1,I[_]===0&&(n.enableVertexAttribArray(_),I[_]=1),U[_]!==T&&(n.vertexAttribDivisor(_,T),U[_]=T)}function M(){const _=a.newAttributes,T=a.enabledAttributes;for(let C=0,I=T.length;C<I;C++)T[C]!==_[C]&&(n.disableVertexAttribArray(C),T[C]=0)}function x(_,T,C,I,U,H,F){F===!0?n.vertexAttribIPointer(_,T,C,U,H):n.vertexAttribPointer(_,T,C,I,U,H)}function y(_,T,C,I){v();const U=I.attributes,H=C.getAttributes(),F=T.defaultAttributeValues;for(const N in H){const z=H[N];if(z.location>=0){let X=U[N];if(X===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(X=_.instanceColor)),X!==void 0){const J=X.normalized,Q=X.itemSize,it=t.get(X);if(it===void 0)continue;const nt=it.buffer,ut=it.type,mt=it.bytesPerElement,Y=ut===n.INT||ut===n.UNSIGNED_INT||X.gpuType===Ou;if(X.isInterleavedBufferAttribute){const Z=X.data,dt=Z.stride,Lt=X.offset;if(Z.isInstancedInterleavedBuffer){for(let Mt=0;Mt<z.locationSize;Mt++)p(z.location+Mt,Z.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Mt=0;Mt<z.locationSize;Mt++)m(z.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let Mt=0;Mt<z.locationSize;Mt++)x(z.location+Mt,Q/z.locationSize,ut,J,dt*mt,(Lt+Q/z.locationSize*Mt)*mt,Y)}else{if(X.isInstancedBufferAttribute){for(let Z=0;Z<z.locationSize;Z++)p(z.location+Z,X.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Z=0;Z<z.locationSize;Z++)m(z.location+Z);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let Z=0;Z<z.locationSize;Z++)x(z.location+Z,Q/z.locationSize,ut,J,Q*mt,Q/z.locationSize*Z*mt,Y)}}else if(F!==void 0){const J=F[N];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(z.location,J);break;case 3:n.vertexAttrib3fv(z.location,J);break;case 4:n.vertexAttrib4fv(z.location,J);break;default:n.vertexAttrib1fv(z.location,J)}}}}M()}function w(){A();for(const _ in i){const T=i[_];for(const C in T){const I=T[C];for(const U in I)h(I[U].object),delete I[U];delete T[C]}delete i[_]}}function S(_){if(i[_.id]===void 0)return;const T=i[_.id];for(const C in T){const I=T[C];for(const U in I)h(I[U].object),delete I[U];delete T[C]}delete i[_.id]}function E(_){for(const T in i){const C=i[T];if(C[_.id]===void 0)continue;const I=C[_.id];for(const U in I)h(I[U].object),delete I[U];delete C[_.id]}}function A(){b(),r=!0,a!==s&&(a=s,c(a.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Xy(n,t,e){let i;function s(c){i=c}function a(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function r(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Yy(n,t,e,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(E){return!(E!==wi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const A=E===ka&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Ui&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==$i&&!A)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:w,maxSamples:S}}function jy(n){const t=this;let e=null,i=0,s=!1,a=!1;const r=new ha,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||a&&!m)a?h(null):c();else{const M=a?0:i,x=M*4;let y=p.clippingState||null;l.value=y,y=h(g,d,x,f);for(let w=0;w!==x;++w)y[w]=e[w];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=f;x!==v;++x,y+=4)r.copy(u[x]).applyMatrix4(M,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Ky(n){let t=new WeakMap;function e(r,o){return o===g0?r.mapping=Mr:o===v0&&(r.mapping=_r),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===g0||o===v0)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new e2(l.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}const ar=4,vf=[.125,.215,.35,.446,.526,.582],pa=20,wh=new Qu,xf=new ge;let Mh=null,_h=0,bh=0,Sh=!1;const ua=(1+Math.sqrt(5))/2,$a=1/ua,yf=[new O(-ua,$a,0),new O(ua,$a,0),new O(-$a,0,ua),new O($a,0,ua),new O(0,ua,-$a),new O(0,ua,$a),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Zy=new O;class wf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,a={}){const{size:r=256,position:o=Zy}=a;Mh=this._renderer.getRenderTarget(),_h=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mh,_h,bh),this._renderer.xr.enabled=Sh,t.scissorTest=!1,El(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Mr||t.mapping===_r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mh=this._renderer.getRenderTarget(),_h=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ie,minFilter:Ie,generateMipmaps:!1,type:ka,format:wi,colorSpace:Sa,depthBuffer:!1},s=Mf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mf(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jy(a)),this._blurMaterial=Qy(a,t,e)}return s}_compileMaterial(t){const e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,wh)}_sceneToCubeUV(t,e,i,s,a){const l=new ri(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(xf),u.toneMapping=$s,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new sr({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),m=new Jt(new Ur,v);let p=!1;const M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,p=!0):(v.color.copy(xf),p=!0);for(let x=0;x<6;x++){const y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[x],a.y,a.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[x],a.z)):(l.up.set(0,c[x],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[x]));const w=this._cubeSize;El(s,y*w,x>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Mr||t.mapping===_r;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_f());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new Jt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;El(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,wh)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=yf[(s-a-1)%yf.length];this._blur(t,a-1,a,r,o)}e.autoClear=i}_blur(t,e,i,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",a),this._halfBlur(r,t,i,i,s,"longitudinal",a)}_halfBlur(t,e,i,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Jt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*pa-1),v=a/g,m=isFinite(a)?1+Math.floor(h*v):pa;m>pa&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pa}`);const p=[];let M=0;for(let E=0;E<pa;++E){const A=E/v,b=Math.exp(-A*A/2);p.push(b),E===0?M+=b:E<m&&(M+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;const y=this._sizeLods[s],w=3*y*(s>x-ar?s-x+ar:0),S=4*(this._cubeSize-y);El(e,w,S,3*y,2*y),l.setRenderTarget(e),l.render(u,wh)}}function Jy(n){const t=[],e=[],i=[];let s=n;const a=n-ar+1+vf.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let l=1/o;r>n-ar?l=vf[r-n+ar-1]:r===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),x=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let S=0;S<f;S++){const E=S%3*2/3-1,A=S>2?0:-1,b=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];M.set(b,v*g*S),x.set(d,m*g*S);const _=[S,S,S,S,S,S];y.set(_,p*g*S)}const w=new ye;w.setAttribute("position",new se(M,v)),w.setAttribute("uv",new se(x,m)),w.setAttribute("faceIndex",new se(y,p)),t.push(w),s>ar&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Mf(n,t,e){const i=new jn(n,t,e);return i.texture.mapping=Sc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function El(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Qy(n,t,e){const i=new Float32Array(pa),s=new O(0,1,0);return new Ts({name:"SphericalGaussianBlur",defines:{n:pa,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:td(),fragmentShader:`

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
		`,blending:qs,depthTest:!1,depthWrite:!1})}function _f(){return new Ts({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:td(),fragmentShader:`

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
		`,blending:qs,depthTest:!1,depthWrite:!1})}function bf(){return new Ts({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qs,depthTest:!1,depthWrite:!1})}function td(){return`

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
	`}function tw(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===g0||l===v0,h=l===Mr||l===_r;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new wf(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new wf(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function ew(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Fo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function nw(n,t,e,i){const s={},a=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete s[d.id];const f=a.get(d);f&&(t.remove(f),a.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],n.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let x=0,y=M.length;x<y;x+=3){const w=M[x+0],S=M[x+1],E=M[x+2];d.push(w,S,S,E,E,w)}}else if(g!==void 0){const M=g.array;v=g.version;for(let x=0,y=M.length/3-1;x<y;x+=3){const w=x+0,S=x+1,E=x+2;d.push(w,S,S,E,E,w)}}else return;const m=new(Fm(d)?Gm:Hm)(d,1);m.version=v;const p=a.get(u);p&&t.remove(p),a.set(u,m)}function h(u){const d=a.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function iw(n,t,e){let i;function s(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,f){n.drawElements(i,f,a,d*r),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,a,d*r,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,a,d,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function sw(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=o*(a/3);break;case n.LINES:e.lines+=o*(a/2);break;case n.LINE_STRIP:e.lines+=o*(a-1);break;case n.LINE_LOOP:e.lines+=o*a;break;case n.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function aw(n,t,e){const i=new WeakMap,s=new Xt;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let b=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let y=o.attributes.position.count*x,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const S=new Float32Array(y*w*4*u),E=new zm(S,y,w,u);E.type=$i,E.needsUpdate=!0;const A=x*4;for(let _=0;_<u;_++){const T=m[_],C=p[_],I=M[_],U=y*w*4*_;for(let H=0;H<T.count;H++){const F=H*A;f===!0&&(s.fromBufferAttribute(T,H),S[U+F+0]=s.x,S[U+F+1]=s.y,S[U+F+2]=s.z,S[U+F+3]=0),g===!0&&(s.fromBufferAttribute(C,H),S[U+F+4]=s.x,S[U+F+5]=s.y,S[U+F+6]=s.z,S[U+F+7]=0),v===!0&&(s.fromBufferAttribute(I,H),S[U+F+8]=s.x,S[U+F+9]=s.y,S[U+F+10]=s.z,S[U+F+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new Vt(y,w)},i.set(o,d),o.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:a}}function rw(n,t,e,i){let s=new WeakMap;function a(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function r(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}const Ym=new Pn,Sf=new Tc(1,1),jm=new zm,Km=new Y0,Zm=new Wm,Ef=[],Tf=[],Af=new Float32Array(16),Rf=new Float32Array(9),Cf=new Float32Array(4);function Fr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let a=Ef[s];if(a===void 0&&(a=new Float32Array(s),Ef[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,n[r].toArray(a,o)}return a}function un(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function dn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ac(n,t){let e=Tf[t];e===void 0&&(e=new Int32Array(t),Tf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ow(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function lw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2fv(this.addr,t),dn(e,t)}}function cw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;n.uniform3fv(this.addr,t),dn(e,t)}}function hw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4fv(this.addr,t),dn(e,t)}}function uw(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(un(e,i))return;Cf.set(i),n.uniformMatrix2fv(this.addr,!1,Cf),dn(e,i)}}function dw(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(un(e,i))return;Rf.set(i),n.uniformMatrix3fv(this.addr,!1,Rf),dn(e,i)}}function fw(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(un(e,i))return;Af.set(i),n.uniformMatrix4fv(this.addr,!1,Af),dn(e,i)}}function pw(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function mw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2iv(this.addr,t),dn(e,t)}}function gw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3iv(this.addr,t),dn(e,t)}}function vw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4iv(this.addr,t),dn(e,t)}}function xw(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function yw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2uiv(this.addr,t),dn(e,t)}}function ww(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3uiv(this.addr,t),dn(e,t)}}function Mw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4uiv(this.addr,t),dn(e,t)}}function _w(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(Sf.compareFunction=qu,a=Sf):a=Ym,e.setTexture2D(t||a,s)}function bw(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Km,s)}function Sw(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Zm,s)}function Ew(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||jm,s)}function Tw(n){switch(n){case 5126:return ow;case 35664:return lw;case 35665:return cw;case 35666:return hw;case 35674:return uw;case 35675:return dw;case 35676:return fw;case 5124:case 35670:return pw;case 35667:case 35671:return mw;case 35668:case 35672:return gw;case 35669:case 35673:return vw;case 5125:return xw;case 36294:return yw;case 36295:return ww;case 36296:return Mw;case 35678:case 36198:case 36298:case 36306:case 35682:return _w;case 35679:case 36299:case 36307:return bw;case 35680:case 36300:case 36308:case 36293:return Sw;case 36289:case 36303:case 36311:case 36292:return Ew}}function Aw(n,t){n.uniform1fv(this.addr,t)}function Rw(n,t){const e=Fr(t,this.size,2);n.uniform2fv(this.addr,e)}function Cw(n,t){const e=Fr(t,this.size,3);n.uniform3fv(this.addr,e)}function kw(n,t){const e=Fr(t,this.size,4);n.uniform4fv(this.addr,e)}function Pw(n,t){const e=Fr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Lw(n,t){const e=Fr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Iw(n,t){const e=Fr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Dw(n,t){n.uniform1iv(this.addr,t)}function Uw(n,t){n.uniform2iv(this.addr,t)}function Nw(n,t){n.uniform3iv(this.addr,t)}function Fw(n,t){n.uniform4iv(this.addr,t)}function zw(n,t){n.uniform1uiv(this.addr,t)}function Ow(n,t){n.uniform2uiv(this.addr,t)}function Bw(n,t){n.uniform3uiv(this.addr,t)}function Hw(n,t){n.uniform4uiv(this.addr,t)}function Gw(n,t,e){const i=this.cache,s=t.length,a=Ac(e,s);un(i,a)||(n.uniform1iv(this.addr,a),dn(i,a));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Ym,a[r])}function Vw(n,t,e){const i=this.cache,s=t.length,a=Ac(e,s);un(i,a)||(n.uniform1iv(this.addr,a),dn(i,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Km,a[r])}function Ww(n,t,e){const i=this.cache,s=t.length,a=Ac(e,s);un(i,a)||(n.uniform1iv(this.addr,a),dn(i,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Zm,a[r])}function qw(n,t,e){const i=this.cache,s=t.length,a=Ac(e,s);un(i,a)||(n.uniform1iv(this.addr,a),dn(i,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||jm,a[r])}function $w(n){switch(n){case 5126:return Aw;case 35664:return Rw;case 35665:return Cw;case 35666:return kw;case 35674:return Pw;case 35675:return Lw;case 35676:return Iw;case 5124:case 35670:return Dw;case 35667:case 35671:return Uw;case 35668:case 35672:return Nw;case 35669:case 35673:return Fw;case 5125:return zw;case 36294:return Ow;case 36295:return Bw;case 36296:return Hw;case 35678:case 36198:case 36298:case 36306:case 35682:return Gw;case 35679:case 36299:case 36307:return Vw;case 35680:case 36300:case 36308:case 36293:return Ww;case 36289:case 36303:case 36311:case 36292:return qw}}class Xw{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Tw(e.type)}}class Yw{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$w(e.type)}}class jw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],i)}}}const Eh=/(\w+)(\])?(\[|\.)?/g;function kf(n,t){n.seq.push(t),n.map[t.id]=t}function Kw(n,t,e){const i=n.name,s=i.length;for(Eh.lastIndex=0;;){const a=Eh.exec(i),r=Eh.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){kf(e,c===void 0?new Xw(o,n,t):new Yw(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new jw(o),kf(e,u)),e=u}}}class Vl{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=t.getActiveUniform(e,s),r=t.getUniformLocation(e,a.name);Kw(a,r,this)}}setValue(t,e,i,s){const a=this.map[e];a!==void 0&&a.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Pf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Zw=37297;let Jw=0;function Qw(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const Lf=new te;function tM(n){de._getMatrix(Lf,de.workingColorSpace,n);const t=`mat3( ${Lf.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case ic:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function If(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),a=(n.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+Qw(n.getShaderSource(t),o)}else return a}function eM(n,t){const e=tM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function nM(n,t){let e;switch(t){case uv:e="Linear";break;case dv:e="Reinhard";break;case fv:e="Cineon";break;case pv:e="ACESFilmic";break;case gv:e="AgX";break;case vv:e="Neutral";break;case mv:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Tl=new O;function iM(){de.getLuminanceCoefficients(Tl);const n=Tl.x.toFixed(4),t=Tl.y.toFixed(4),e=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function aM(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function rM(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(t,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:n.getAttribLocation(t,r),locationSize:o}}return e}function po(n){return n!==""}function Df(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const oM=/^[ \t]*#include +<([\w\d./]+)>/gm;function K0(n){return n.replace(oM,cM)}const lM=new Map;function cM(n,t){let e=ee[t];if(e===void 0){const i=lM.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return K0(e)}const hM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(n){return n.replace(hM,uM)}function uM(n,t,e,i){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Ff(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function dM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Em?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xg?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ps&&(t="SHADOWMAP_TYPE_VSM"),t}function fM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Mr:case _r:t="ENVMAP_TYPE_CUBE";break;case Sc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pM(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case _r:t="ENVMAP_MODE_REFRACTION";break}return t}function mM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Rm:t="ENVMAP_BLENDING_MULTIPLY";break;case cv:t="ENVMAP_BLENDING_MIX";break;case hv:t="ENVMAP_BLENDING_ADD";break}return t}function gM(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function vM(n,t,e,i){const s=n.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=dM(e),c=fM(e),h=pM(e),u=mM(e),d=gM(e),f=sM(e),g=aM(a),v=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(po).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(po).join(`
`),p.length>0&&(p+=`
`)):(m=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),p=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$s?"#define TONE_MAPPING":"",e.toneMapping!==$s?ee.tonemapping_pars_fragment:"",e.toneMapping!==$s?nM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,eM("linearToOutputTexel",e.outputColorSpace),iM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(po).join(`
`)),r=K0(r),r=Df(r,e),r=Uf(r,e),o=K0(o),o=Df(o,e),o=Uf(o,e),r=Nf(r),o=Nf(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===We?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===We?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+m+r,y=M+p+o,w=Pf(s,s.VERTEX_SHADER,x),S=Pf(s,s.FRAGMENT_SHADER,y);s.attachShader(v,w),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(T){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(v)||"",I=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(S)||"",H=C.trim(),F=I.trim(),N=U.trim();let z=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,w,S);else{const J=If(s,w,"vertex"),Q=If(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+H+`
`+J+`
`+Q)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(F===""||N==="")&&(X=!1);X&&(T.diagnostics={runnable:z,programLog:H,vertexShader:{log:F,prefix:m},fragmentShader:{log:N,prefix:p}})}s.deleteShader(w),s.deleteShader(S),A=new Vl(s,v),b=rM(s,v)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,Zw)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jw++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=S,this}let xM=0;class yM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new wM(t),e.set(t,i)),i}}class wM{constructor(t){this.id=xM++,this.code=t,this.usedTimes=0}}function MM(n,t,e,i,s,a,r){const o=new Om,l=new yM,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,_,T,C,I){const U=C.fog,H=I.geometry,F=b.isMeshStandardMaterial?C.environment:null,N=(b.isMeshStandardMaterial?e:t).get(b.envMap||F),z=N&&N.mapping===Sc?N.image.height:null,X=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const J=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Q=J!==void 0?J.length:0;let it=0;H.morphAttributes.position!==void 0&&(it=1),H.morphAttributes.normal!==void 0&&(it=2),H.morphAttributes.color!==void 0&&(it=3);let nt,ut,mt,Y;if(X){const Ht=Gi[X];nt=Ht.vertexShader,ut=Ht.fragmentShader}else nt=b.vertexShader,ut=b.fragmentShader,l.update(b),mt=l.getVertexShaderID(b),Y=l.getFragmentShaderID(b);const Z=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),Lt=I.isInstancedMesh===!0,Mt=I.isBatchedMesh===!0,Yt=!!b.map,Ee=!!b.matcap,D=!!N,ce=!!b.aoMap,St=!!b.lightMap,At=!!b.bumpMap,_t=!!b.normalMap,we=!!b.displacementMap,Rt=!!b.emissiveMap,Kt=!!b.metalnessMap,en=!!b.roughnessMap,ze=b.anisotropy>0,P=b.clearcoat>0,R=b.dispersion>0,q=b.iridescence>0,et=b.sheen>0,at=b.transmission>0,tt=ze&&!!b.anisotropyMap,Ut=P&&!!b.clearcoatMap,ft=P&&!!b.clearcoatNormalMap,kt=P&&!!b.clearcoatRoughnessMap,It=q&&!!b.iridescenceMap,lt=q&&!!b.iridescenceThicknessMap,yt=et&&!!b.sheenColorMap,Bt=et&&!!b.sheenRoughnessMap,Dt=!!b.specularMap,vt=!!b.specularColorMap,Zt=!!b.specularIntensityMap,B=at&&!!b.transmissionMap,ct=at&&!!b.thicknessMap,pt=!!b.gradientMap,bt=!!b.alphaMap,ot=b.alphaTest>0,st=!!b.alphaHash,Ct=!!b.extensions;let jt=$s;b.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(jt=n.toneMapping);const Ft={shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:nt,fragmentShader:ut,defines:b.defines,customVertexShaderID:mt,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Mt,batchingColor:Mt&&I._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&I.instanceColor!==null,instancingMorph:Lt&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Sa,alphaToCoverage:!!b.alphaToCoverage,map:Yt,matcap:Ee,envMap:D,envMapMode:D&&N.mapping,envMapCubeUVHeight:z,aoMap:ce,lightMap:St,bumpMap:At,normalMap:_t,displacementMap:d&&we,emissiveMap:Rt,normalMapObjectSpace:_t&&b.normalMapType===_v,normalMapTangentSpace:_t&&b.normalMapType===Mv,metalnessMap:Kt,roughnessMap:en,anisotropy:ze,anisotropyMap:tt,clearcoat:P,clearcoatMap:Ut,clearcoatNormalMap:ft,clearcoatRoughnessMap:kt,dispersion:R,iridescence:q,iridescenceMap:It,iridescenceThicknessMap:lt,sheen:et,sheenColorMap:yt,sheenRoughnessMap:Bt,specularMap:Dt,specularColorMap:vt,specularIntensityMap:Zt,transmission:at,transmissionMap:B,thicknessMap:ct,gradientMap:pt,opaque:b.transparent===!1&&b.blending===pr&&b.alphaToCoverage===!1,alphaMap:bt,alphaTest:ot,alphaHash:st,combine:b.combine,mapUv:Yt&&v(b.map.channel),aoMapUv:ce&&v(b.aoMap.channel),lightMapUv:St&&v(b.lightMap.channel),bumpMapUv:At&&v(b.bumpMap.channel),normalMapUv:_t&&v(b.normalMap.channel),displacementMapUv:we&&v(b.displacementMap.channel),emissiveMapUv:Rt&&v(b.emissiveMap.channel),metalnessMapUv:Kt&&v(b.metalnessMap.channel),roughnessMapUv:en&&v(b.roughnessMap.channel),anisotropyMapUv:tt&&v(b.anisotropyMap.channel),clearcoatMapUv:Ut&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ft&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&v(b.sheenRoughnessMap.channel),specularMapUv:Dt&&v(b.specularMap.channel),specularColorMapUv:vt&&v(b.specularColorMap.channel),specularIntensityMapUv:Zt&&v(b.specularIntensityMap.channel),transmissionMapUv:B&&v(b.transmissionMap.channel),thicknessMapUv:ct&&v(b.thicknessMap.channel),alphaMapUv:bt&&v(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(_t||ze),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(Yt||bt),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:it,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:jt,decodeVideoTexture:Yt&&b.map.isVideoTexture===!0&&de.getTransfer(b.map.colorSpace)===be,decodeVideoTextureEmissive:Rt&&b.emissiveMap.isVideoTexture===!0&&de.getTransfer(b.emissiveMap.colorSpace)===be,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Fe,flipSided:b.side===Yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ct&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&b.extensions.multiDraw===!0||Mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function p(b){const _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(const T in b.defines)_.push(T),_.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(M(_,b),x(_,b),_.push(n.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function M(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function x(b,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){const _=g[b.type];let T;if(_){const C=Gi[_];T=Zv.clone(C.uniforms)}else T=b.uniforms;return T}function w(b,_){let T;for(let C=0,I=h.length;C<I;C++){const U=h[C];if(U.cacheKey===_){T=U,++T.usedTimes;break}}return T===void 0&&(T=new vM(n,_,b,a),h.push(T)),T}function S(b){if(--b.usedTimes===0){const _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:A}}function _M(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:a}}function bM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function zf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Of(){const n=[];let t=0;const e=[],i=[],s=[];function a(){t=0,e.length=0,i.length=0,s.length=0}function r(u,d,f,g,v,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||bM),i.length>1&&i.sort(d||zf),s.length>1&&s.sort(d||zf)}function h(){for(let u=t,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:h,sort:c}}function SM(){let n=new WeakMap;function t(i,s){const a=n.get(i);let r;return a===void 0?(r=new Of,n.set(i,[r])):s>=a.length?(r=new Of,a.push(r)):r=a[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function EM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new ge};break;case"SpotLight":e={position:new O,direction:new O,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function TM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let AM=0;function RM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function CM(n){const t=new EM,e=TM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);const s=new O,a=new Re,r=new Re;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,x=0,y=0,w=0,S=0,E=0;c.sort(RM);for(let b=0,_=c.length;b<_;b++){const T=c[b],C=T.color,I=T.intensity,U=T.distance,H=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=C.r*I,u+=C.g*I,d+=C.b*I;else if(T.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(T.sh.coefficients[F],I);E++}else if(T.isDirectionalLight){const F=t.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const N=T.shadow,z=e.get(T);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,i.directionalShadow[f]=z,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=T.shadow.matrix,M++}i.directional[f]=F,f++}else if(T.isSpotLight){const F=t.get(T);F.position.setFromMatrixPosition(T.matrixWorld),F.color.copy(C).multiplyScalar(I),F.distance=U,F.coneCos=Math.cos(T.angle),F.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),F.decay=T.decay,i.spot[v]=F;const N=T.shadow;if(T.map&&(i.spotLightMap[w]=T.map,w++,N.updateMatrices(T),T.castShadow&&S++),i.spotLightMatrix[v]=N.matrix,T.castShadow){const z=e.get(T);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=H,y++}v++}else if(T.isRectAreaLight){const F=t.get(T);F.color.copy(C).multiplyScalar(I),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=F,m++}else if(T.isPointLight){const F=t.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),F.distance=T.distance,F.decay=T.decay,T.castShadow){const N=T.shadow,z=e.get(T);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,z.shadowCameraNear=N.camera.near,z.shadowCameraFar=N.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=T.shadow.matrix,x++}i.point[g]=F,g++}else if(T.isHemisphereLight){const F=t.get(T);F.skyColor.copy(T.color).multiplyScalar(I),F.groundColor.copy(T.groundColor).multiplyScalar(I),i.hemi[p]=F,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const A=i.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==x||A.numSpotShadows!==y||A.numSpotMaps!==w||A.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+w-S,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,A.directionalLength=f,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=x,A.numSpotShadows=y,A.numSpotMaps=w,A.numLightProbes=E,i.version=AM++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const x=c[p];if(x.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(x.isSpotLight){const y=i.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),r.identity(),a.copy(x.matrixWorld),a.premultiply(m),r.extractRotation(a),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Bf(n){const t=new CM(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function a(h){e.push(h)}function r(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function kM(n){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Bf(n),t.set(s,[o])):a>=r.length?(o=new Bf(n),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const PM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LM=`uniform sampler2D shadow_pass;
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
}`;function IM(n,t,e){let i=new qm;const s=new Vt,a=new Vt,r=new Xt,o=new r2({depthPacking:wv}),l=new o2,c={},h=e.maxTextureSize,u={[Qi]:Yn,[Yn]:Qi,[Fe]:Fe},d=new Ts({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:PM,fragmentShader:LM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ye;g.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Jt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Em;let p=this.type;this.render=function(S,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const b=n.getRenderTarget(),_=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),C=n.state;C.setBlending(qs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const I=p!==ps&&this.type===ps,U=p===ps&&this.type!==ps;for(let H=0,F=S.length;H<F;H++){const N=S[H],z=N.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const X=z.getFrameExtents();if(s.multiply(X),a.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/X.x),s.x=a.x*X.x,z.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/X.y),s.y=a.y*X.y,z.mapSize.y=a.y)),z.map===null||I===!0||U===!0){const Q=this.type!==ps?{minFilter:kn,magFilter:kn}:{};z.map!==null&&z.map.dispose(),z.map=new jn(s.x,s.y,Q),z.map.texture.name=N.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const J=z.getViewportCount();for(let Q=0;Q<J;Q++){const it=z.getViewport(Q);r.set(a.x*it.x,a.y*it.y,a.x*it.z,a.y*it.w),C.viewport(r),z.updateMatrices(N,Q),i=z.getFrustum(),y(E,A,z.camera,N,this.type)}z.isPointLightShadow!==!0&&this.type===ps&&M(z,A),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,_,T)};function M(S,E){const A=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new jn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,A,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,A,f,v,null)}function x(S,E,A,b){let _=null;const T=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)_=T;else if(_=A.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const C=_.uuid,I=E.uuid;let U=c[C];U===void 0&&(U={},c[C]=U);let H=U[I];H===void 0&&(H=_.clone(),U[I]=H,E.addEventListener("dispose",w)),_=H}if(_.visible=E.visible,_.wireframe=E.wireframe,b===ps?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:u[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const C=n.properties.get(_);C.light=A}return _}function y(S,E,A,b,_){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===ps)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);const I=t.update(S),U=S.material;if(Array.isArray(U)){const H=I.groups;for(let F=0,N=H.length;F<N;F++){const z=H[F],X=U[z.materialIndex];if(X&&X.visible){const J=x(S,X,b,_);S.onBeforeShadow(n,S,E,A,I,J,z),n.renderBufferDirect(A,null,I,J,S,z),S.onAfterShadow(n,S,E,A,I,J,z)}}}else if(U.visible){const H=x(S,U,b,_);S.onBeforeShadow(n,S,E,A,I,H,null),n.renderBufferDirect(A,null,I,H,S,null),S.onAfterShadow(n,S,E,A,I,H,null)}}const C=S.children;for(let I=0,U=C.length;I<U;I++)y(C[I],E,A,b,_)}function w(S){S.target.removeEventListener("dispose",w);for(const A in c){const b=c[A],_=S.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}const DM={[c0]:h0,[u0]:p0,[d0]:m0,[ba]:f0,[h0]:c0,[p0]:u0,[m0]:d0,[f0]:ba};function UM(n,t){function e(){let B=!1;const ct=new Xt;let pt=null;const bt=new Xt(0,0,0,0);return{setMask:function(ot){pt!==ot&&!B&&(n.colorMask(ot,ot,ot,ot),pt=ot)},setLocked:function(ot){B=ot},setClear:function(ot,st,Ct,jt,Ft){Ft===!0&&(ot*=jt,st*=jt,Ct*=jt),ct.set(ot,st,Ct,jt),bt.equals(ct)===!1&&(n.clearColor(ot,st,Ct,jt),bt.copy(ct))},reset:function(){B=!1,pt=null,bt.set(-1,0,0,0)}}}function i(){let B=!1,ct=!1,pt=null,bt=null,ot=null;return{setReversed:function(st){if(ct!==st){const Ct=t.get("EXT_clip_control");st?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),ct=st;const jt=ot;ot=null,this.setClear(jt)}},getReversed:function(){return ct},setTest:function(st){st?Z(n.DEPTH_TEST):dt(n.DEPTH_TEST)},setMask:function(st){pt!==st&&!B&&(n.depthMask(st),pt=st)},setFunc:function(st){if(ct&&(st=DM[st]),bt!==st){switch(st){case c0:n.depthFunc(n.NEVER);break;case h0:n.depthFunc(n.ALWAYS);break;case u0:n.depthFunc(n.LESS);break;case ba:n.depthFunc(n.LEQUAL);break;case d0:n.depthFunc(n.EQUAL);break;case f0:n.depthFunc(n.GEQUAL);break;case p0:n.depthFunc(n.GREATER);break;case m0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=st}},setLocked:function(st){B=st},setClear:function(st){ot!==st&&(ct&&(st=1-st),n.clearDepth(st),ot=st)},reset:function(){B=!1,pt=null,bt=null,ot=null,ct=!1}}}function s(){let B=!1,ct=null,pt=null,bt=null,ot=null,st=null,Ct=null,jt=null,Ft=null;return{setTest:function(Ht){B||(Ht?Z(n.STENCIL_TEST):dt(n.STENCIL_TEST))},setMask:function(Ht){ct!==Ht&&!B&&(n.stencilMask(Ht),ct=Ht)},setFunc:function(Ht,Qn,qe){(pt!==Ht||bt!==Qn||ot!==qe)&&(n.stencilFunc(Ht,Qn,qe),pt=Ht,bt=Qn,ot=qe)},setOp:function(Ht,Qn,qe){(st!==Ht||Ct!==Qn||jt!==qe)&&(n.stencilOp(Ht,Qn,qe),st=Ht,Ct=Qn,jt=qe)},setLocked:function(Ht){B=Ht},setClear:function(Ht){Ft!==Ht&&(n.clearStencil(Ht),Ft=Ht)},reset:function(){B=!1,ct=null,pt=null,bt=null,ot=null,st=null,Ct=null,jt=null,Ft=null}}}const a=new e,r=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,x=null,y=null,w=null,S=null,E=new ge(0,0,0),A=0,b=!1,_=null,T=null,C=null,I=null,U=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,N=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=N>=1):z.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=N>=2);let X=null,J={};const Q=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),nt=new Xt().fromArray(Q),ut=new Xt().fromArray(it);function mt(B,ct,pt,bt){const ot=new Uint8Array(4),st=n.createTexture();n.bindTexture(B,st),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<pt;Ct++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(ct+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return st}const Y={};Y[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Z(n.DEPTH_TEST),r.setFunc(ba),At(!1),_t($d),Z(n.CULL_FACE),ce(qs);function Z(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function dt(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function Lt(B,ct){return u[B]!==ct?(n.bindFramebuffer(B,ct),u[B]=ct,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ct),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function Mt(B,ct){let pt=f,bt=!1;if(B){pt=d.get(ct),pt===void 0&&(pt=[],d.set(ct,pt));const ot=B.textures;if(pt.length!==ot.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let st=0,Ct=ot.length;st<Ct;st++)pt[st]=n.COLOR_ATTACHMENT0+st;pt.length=ot.length,bt=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,bt=!0);bt&&n.drawBuffers(pt)}function Yt(B){return g!==B?(n.useProgram(B),g=B,!0):!1}const Ee={[fa]:n.FUNC_ADD,[Yg]:n.FUNC_SUBTRACT,[jg]:n.FUNC_REVERSE_SUBTRACT};Ee[Kg]=n.MIN,Ee[Zg]=n.MAX;const D={[Am]:n.ZERO,[l0]:n.ONE,[Jg]:n.SRC_COLOR,[nc]:n.SRC_ALPHA,[sv]:n.SRC_ALPHA_SATURATE,[nv]:n.DST_COLOR,[tv]:n.DST_ALPHA,[Qg]:n.ONE_MINUS_SRC_COLOR,[Lo]:n.ONE_MINUS_SRC_ALPHA,[iv]:n.ONE_MINUS_DST_COLOR,[ev]:n.ONE_MINUS_DST_ALPHA,[av]:n.CONSTANT_COLOR,[rv]:n.ONE_MINUS_CONSTANT_COLOR,[ov]:n.CONSTANT_ALPHA,[lv]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(B,ct,pt,bt,ot,st,Ct,jt,Ft,Ht){if(B===qs){v===!0&&(dt(n.BLEND),v=!1);return}if(v===!1&&(Z(n.BLEND),v=!0),B!==Tm){if(B!==m||Ht!==b){if((p!==fa||y!==fa)&&(n.blendEquation(n.FUNC_ADD),p=fa,y=fa),Ht)switch(B){case pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xd:n.blendFunc(n.ONE,n.ONE);break;case Yd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xd:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,x=null,w=null,S=null,E.set(0,0,0),A=0,m=B,b=Ht}return}ot=ot||ct,st=st||pt,Ct=Ct||bt,(ct!==p||ot!==y)&&(n.blendEquationSeparate(Ee[ct],Ee[ot]),p=ct,y=ot),(pt!==M||bt!==x||st!==w||Ct!==S)&&(n.blendFuncSeparate(D[pt],D[bt],D[st],D[Ct]),M=pt,x=bt,w=st,S=Ct),(jt.equals(E)===!1||Ft!==A)&&(n.blendColor(jt.r,jt.g,jt.b,Ft),E.copy(jt),A=Ft),m=B,b=!1}function St(B,ct){B.side===Fe?dt(n.CULL_FACE):Z(n.CULL_FACE);let pt=B.side===Yn;ct&&(pt=!pt),At(pt),B.blending===pr&&B.transparent===!1?ce(qs):ce(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),a.setMask(B.colorWrite);const bt=B.stencilWrite;o.setTest(bt),bt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Rt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(B){_!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),_=B)}function _t(B){B!==qg?(Z(n.CULL_FACE),B!==T&&(B===$d?n.cullFace(n.BACK):B===$g?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):dt(n.CULL_FACE),T=B}function we(B){B!==C&&(F&&n.lineWidth(B),C=B)}function Rt(B,ct,pt){B?(Z(n.POLYGON_OFFSET_FILL),(I!==ct||U!==pt)&&(n.polygonOffset(ct,pt),I=ct,U=pt)):dt(n.POLYGON_OFFSET_FILL)}function Kt(B){B?Z(n.SCISSOR_TEST):dt(n.SCISSOR_TEST)}function en(B){B===void 0&&(B=n.TEXTURE0+H-1),X!==B&&(n.activeTexture(B),X=B)}function ze(B,ct,pt){pt===void 0&&(X===null?pt=n.TEXTURE0+H-1:pt=X);let bt=J[pt];bt===void 0&&(bt={type:void 0,texture:void 0},J[pt]=bt),(bt.type!==B||bt.texture!==ct)&&(X!==pt&&(n.activeTexture(pt),X=pt),n.bindTexture(B,ct||Y[B]),bt.type=B,bt.texture=ct)}function P(){const B=J[X];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function kt(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function It(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function yt(B){nt.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),nt.copy(B))}function Bt(B){ut.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),ut.copy(B))}function Dt(B,ct){let pt=c.get(ct);pt===void 0&&(pt=new WeakMap,c.set(ct,pt));let bt=pt.get(B);bt===void 0&&(bt=n.getUniformBlockIndex(ct,B.name),pt.set(B,bt))}function vt(B,ct){const bt=c.get(ct).get(B);l.get(ct)!==bt&&(n.uniformBlockBinding(ct,bt,B.__bindingPointIndex),l.set(ct,bt))}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},X=null,J={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,x=null,y=null,w=null,S=null,E=new ge(0,0,0),A=0,b=!1,_=null,T=null,C=null,I=null,U=null,nt.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Z,disable:dt,bindFramebuffer:Lt,drawBuffers:Mt,useProgram:Yt,setBlending:ce,setMaterial:St,setFlipSided:At,setCullFace:_t,setLineWidth:we,setPolygonOffset:Rt,setScissorTest:Kt,activeTexture:en,bindTexture:ze,unbindTexture:P,compressedTexImage2D:R,compressedTexImage3D:q,texImage2D:It,texImage3D:lt,updateUBOMapping:Dt,uniformBlockBinding:vt,texStorage2D:ft,texStorage3D:kt,texSubImage2D:et,texSubImage3D:at,compressedTexSubImage2D:tt,compressedTexSubImage3D:Ut,scissor:yt,viewport:Bt,reset:Zt}}function NM(n,t,e,i,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,R){return f?new OffscreenCanvas(P,R):ac("canvas")}function v(P,R,q){let et=1;const at=ze(P);if((at.width>q||at.height>q)&&(et=q/Math.max(at.width,at.height)),et<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const tt=Math.floor(et*at.width),Ut=Math.floor(et*at.height);u===void 0&&(u=g(tt,Ut));const ft=R?g(tt,Ut):u;return ft.width=tt,ft.height=Ut,ft.getContext("2d").drawImage(P,0,0,tt,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+tt+"x"+Ut+")."),ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(P,R,q,et,at=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let tt=R;if(R===n.RED&&(q===n.FLOAT&&(tt=n.R32F),q===n.HALF_FLOAT&&(tt=n.R16F),q===n.UNSIGNED_BYTE&&(tt=n.R8)),R===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(tt=n.R8UI),q===n.UNSIGNED_SHORT&&(tt=n.R16UI),q===n.UNSIGNED_INT&&(tt=n.R32UI),q===n.BYTE&&(tt=n.R8I),q===n.SHORT&&(tt=n.R16I),q===n.INT&&(tt=n.R32I)),R===n.RG&&(q===n.FLOAT&&(tt=n.RG32F),q===n.HALF_FLOAT&&(tt=n.RG16F),q===n.UNSIGNED_BYTE&&(tt=n.RG8)),R===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(tt=n.RG8UI),q===n.UNSIGNED_SHORT&&(tt=n.RG16UI),q===n.UNSIGNED_INT&&(tt=n.RG32UI),q===n.BYTE&&(tt=n.RG8I),q===n.SHORT&&(tt=n.RG16I),q===n.INT&&(tt=n.RG32I)),R===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),q===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),q===n.UNSIGNED_INT&&(tt=n.RGB32UI),q===n.BYTE&&(tt=n.RGB8I),q===n.SHORT&&(tt=n.RGB16I),q===n.INT&&(tt=n.RGB32I)),R===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),q===n.UNSIGNED_INT&&(tt=n.RGBA32UI),q===n.BYTE&&(tt=n.RGBA8I),q===n.SHORT&&(tt=n.RGBA16I),q===n.INT&&(tt=n.RGBA32I)),R===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),R===n.RGBA){const Ut=at?ic:de.getTransfer(et);q===n.FLOAT&&(tt=n.RGBA32F),q===n.HALF_FLOAT&&(tt=n.RGBA16F),q===n.UNSIGNED_BYTE&&(tt=Ut===be?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(P,R){let q;return P?R===null||R===Ss||R===Do?q=n.DEPTH24_STENCIL8:R===$i?q=n.DEPTH32F_STENCIL8:R===Io&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ss||R===Do?q=n.DEPTH_COMPONENT24:R===$i?q=n.DEPTH_COMPONENT32F:R===Io&&(q=n.DEPTH_COMPONENT16),q}function w(P,R){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==kn&&P.minFilter!==Ie?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function S(P){const R=P.target;R.removeEventListener("dispose",S),A(R),R.isVideoTexture&&h.delete(R)}function E(P){const R=P.target;R.removeEventListener("dispose",E),_(R)}function A(P){const R=i.get(P);if(R.__webglInit===void 0)return;const q=P.source,et=d.get(q);if(et){const at=et[R.__cacheKey];at.usedTimes--,at.usedTimes===0&&b(P),Object.keys(et).length===0&&d.delete(q)}i.remove(P)}function b(P){const R=i.get(P);n.deleteTexture(R.__webglTexture);const q=P.source,et=d.get(q);delete et[R.__cacheKey],r.memory.textures--}function _(P){const R=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(R.__webglFramebuffer[et]))for(let at=0;at<R.__webglFramebuffer[et].length;at++)n.deleteFramebuffer(R.__webglFramebuffer[et][at]);else n.deleteFramebuffer(R.__webglFramebuffer[et]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[et])}else{if(Array.isArray(R.__webglFramebuffer))for(let et=0;et<R.__webglFramebuffer.length;et++)n.deleteFramebuffer(R.__webglFramebuffer[et]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let et=0;et<R.__webglColorRenderbuffer.length;et++)R.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[et]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const q=P.textures;for(let et=0,at=q.length;et<at;et++){const tt=i.get(q[et]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),r.memory.textures--),i.remove(q[et])}i.remove(P)}let T=0;function C(){T=0}function I(){const P=T;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),T+=1,P}function U(P){const R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function H(P,R){const q=i.get(P);if(P.isVideoTexture&&Kt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){const et=P.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(q,P,R);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+R)}function F(P,R){const q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Y(q,P,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+R)}function N(P,R){const q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Y(q,P,R);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+R)}function z(P,R){const q=i.get(P);if(P.version>0&&q.__version!==P.version){Z(q,P,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+R)}const X={[br]:n.REPEAT,[Gs]:n.CLAMP_TO_EDGE,[x0]:n.MIRRORED_REPEAT},J={[kn]:n.NEAREST,[xv]:n.NEAREST_MIPMAP_NEAREST,[rl]:n.NEAREST_MIPMAP_LINEAR,[Ie]:n.LINEAR,[jc]:n.LINEAR_MIPMAP_NEAREST,[yi]:n.LINEAR_MIPMAP_LINEAR},Q={[bv]:n.NEVER,[Cv]:n.ALWAYS,[Sv]:n.LESS,[qu]:n.LEQUAL,[Ev]:n.EQUAL,[Rv]:n.GEQUAL,[Tv]:n.GREATER,[Av]:n.NOTEQUAL};function it(P,R){if(R.type===$i&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Ie||R.magFilter===jc||R.magFilter===rl||R.magFilter===yi||R.minFilter===Ie||R.minFilter===jc||R.minFilter===rl||R.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,X[R.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,X[R.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,X[R.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,J[R.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,J[R.minFilter]),R.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Q[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===kn||R.minFilter!==rl&&R.minFilter!==yi||R.type===$i&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function nt(P,R){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",S));const et=R.source;let at=d.get(et);at===void 0&&(at={},d.set(et,at));const tt=U(R);if(tt!==P.__cacheKey){at[tt]===void 0&&(at[tt]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,q=!0),at[tt].usedTimes++;const Ut=at[P.__cacheKey];Ut!==void 0&&(at[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&b(R)),P.__cacheKey=tt,P.__webglTexture=at[tt].texture}return q}function ut(P,R,q){return Math.floor(Math.floor(P/q)/R)}function mt(P,R,q,et){const tt=P.updateRanges;if(tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,q,et,R.data);else{tt.sort((lt,yt)=>lt.start-yt.start);let Ut=0;for(let lt=1;lt<tt.length;lt++){const yt=tt[Ut],Bt=tt[lt],Dt=yt.start+yt.count,vt=ut(Bt.start,R.width,4),Zt=ut(yt.start,R.width,4);Bt.start<=Dt+1&&vt===Zt&&ut(Bt.start+Bt.count-1,R.width,4)===vt?yt.count=Math.max(yt.count,Bt.start+Bt.count-yt.start):(++Ut,tt[Ut]=Bt)}tt.length=Ut+1;const ft=n.getParameter(n.UNPACK_ROW_LENGTH),kt=n.getParameter(n.UNPACK_SKIP_PIXELS),It=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let lt=0,yt=tt.length;lt<yt;lt++){const Bt=tt[lt],Dt=Math.floor(Bt.start/4),vt=Math.ceil(Bt.count/4),Zt=Dt%R.width,B=Math.floor(Dt/R.width),ct=vt,pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),e.texSubImage2D(n.TEXTURE_2D,0,Zt,B,ct,pt,q,et,R.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ft),n.pixelStorei(n.UNPACK_SKIP_PIXELS,kt),n.pixelStorei(n.UNPACK_SKIP_ROWS,It)}}function Y(P,R,q){let et=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(et=n.TEXTURE_3D);const at=nt(P,R),tt=R.source;e.bindTexture(et,P.__webglTexture,n.TEXTURE0+q);const Ut=i.get(tt);if(tt.version!==Ut.__version||at===!0){e.activeTexture(n.TEXTURE0+q);const ft=de.getPrimaries(de.workingColorSpace),kt=R.colorSpace===zs?null:de.getPrimaries(R.colorSpace),It=R.colorSpace===zs||ft===kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let lt=v(R.image,!1,s.maxTextureSize);lt=en(R,lt);const yt=a.convert(R.format,R.colorSpace),Bt=a.convert(R.type);let Dt=x(R.internalFormat,yt,Bt,R.colorSpace,R.isVideoTexture);it(et,R);let vt;const Zt=R.mipmaps,B=R.isVideoTexture!==!0,ct=Ut.__version===void 0||at===!0,pt=tt.dataReady,bt=w(R,lt);if(R.isDepthTexture)Dt=y(R.format===No,R.type),ct&&(B?e.texStorage2D(n.TEXTURE_2D,1,Dt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Dt,lt.width,lt.height,0,yt,Bt,null));else if(R.isDataTexture)if(Zt.length>0){B&&ct&&e.texStorage2D(n.TEXTURE_2D,bt,Dt,Zt[0].width,Zt[0].height);for(let ot=0,st=Zt.length;ot<st;ot++)vt=Zt[ot],B?pt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,vt.width,vt.height,yt,Bt,vt.data):e.texImage2D(n.TEXTURE_2D,ot,Dt,vt.width,vt.height,0,yt,Bt,vt.data);R.generateMipmaps=!1}else B?(ct&&e.texStorage2D(n.TEXTURE_2D,bt,Dt,lt.width,lt.height),pt&&mt(R,lt,yt,Bt)):e.texImage2D(n.TEXTURE_2D,0,Dt,lt.width,lt.height,0,yt,Bt,lt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){B&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Dt,Zt[0].width,Zt[0].height,lt.depth);for(let ot=0,st=Zt.length;ot<st;ot++)if(vt=Zt[ot],R.format!==wi)if(yt!==null)if(B){if(pt)if(R.layerUpdates.size>0){const Ct=gf(vt.width,vt.height,R.format,R.type);for(const jt of R.layerUpdates){const Ft=vt.data.subarray(jt*Ct/vt.data.BYTES_PER_ELEMENT,(jt+1)*Ct/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,jt,vt.width,vt.height,1,yt,Ft)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,vt.width,vt.height,lt.depth,yt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,Dt,vt.width,vt.height,lt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,vt.width,vt.height,lt.depth,yt,Bt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,Dt,vt.width,vt.height,lt.depth,0,yt,Bt,vt.data)}else{B&&ct&&e.texStorage2D(n.TEXTURE_2D,bt,Dt,Zt[0].width,Zt[0].height);for(let ot=0,st=Zt.length;ot<st;ot++)vt=Zt[ot],R.format!==wi?yt!==null?B?pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,vt.width,vt.height,yt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,Dt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?pt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,vt.width,vt.height,yt,Bt,vt.data):e.texImage2D(n.TEXTURE_2D,ot,Dt,vt.width,vt.height,0,yt,Bt,vt.data)}else if(R.isDataArrayTexture)if(B){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Dt,lt.width,lt.height,lt.depth),pt)if(R.layerUpdates.size>0){const ot=gf(lt.width,lt.height,R.format,R.type);for(const st of R.layerUpdates){const Ct=lt.data.subarray(st*ot/lt.data.BYTES_PER_ELEMENT,(st+1)*ot/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,st,lt.width,lt.height,1,yt,Bt,Ct)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,yt,Bt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,lt.width,lt.height,lt.depth,0,yt,Bt,lt.data);else if(R.isData3DTexture)B?(ct&&e.texStorage3D(n.TEXTURE_3D,bt,Dt,lt.width,lt.height,lt.depth),pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,yt,Bt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,lt.width,lt.height,lt.depth,0,yt,Bt,lt.data);else if(R.isFramebufferTexture){if(ct)if(B)e.texStorage2D(n.TEXTURE_2D,bt,Dt,lt.width,lt.height);else{let ot=lt.width,st=lt.height;for(let Ct=0;Ct<bt;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,Dt,ot,st,0,yt,Bt,null),ot>>=1,st>>=1}}else if(Zt.length>0){if(B&&ct){const ot=ze(Zt[0]);e.texStorage2D(n.TEXTURE_2D,bt,Dt,ot.width,ot.height)}for(let ot=0,st=Zt.length;ot<st;ot++)vt=Zt[ot],B?pt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,yt,Bt,vt):e.texImage2D(n.TEXTURE_2D,ot,Dt,yt,Bt,vt);R.generateMipmaps=!1}else if(B){if(ct){const ot=ze(lt);e.texStorage2D(n.TEXTURE_2D,bt,Dt,ot.width,ot.height)}pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Bt,lt)}else e.texImage2D(n.TEXTURE_2D,0,Dt,yt,Bt,lt);m(R)&&p(et),Ut.__version=tt.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function Z(P,R,q){if(R.image.length!==6)return;const et=nt(P,R),at=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);const tt=i.get(at);if(at.version!==tt.__version||et===!0){e.activeTexture(n.TEXTURE0+q);const Ut=de.getPrimaries(de.workingColorSpace),ft=R.colorSpace===zs?null:de.getPrimaries(R.colorSpace),kt=R.colorSpace===zs||Ut===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);const It=R.isCompressedTexture||R.image[0].isCompressedTexture,lt=R.image[0]&&R.image[0].isDataTexture,yt=[];for(let st=0;st<6;st++)!It&&!lt?yt[st]=v(R.image[st],!0,s.maxCubemapSize):yt[st]=lt?R.image[st].image:R.image[st],yt[st]=en(R,yt[st]);const Bt=yt[0],Dt=a.convert(R.format,R.colorSpace),vt=a.convert(R.type),Zt=x(R.internalFormat,Dt,vt,R.colorSpace),B=R.isVideoTexture!==!0,ct=tt.__version===void 0||et===!0,pt=at.dataReady;let bt=w(R,Bt);it(n.TEXTURE_CUBE_MAP,R);let ot;if(It){B&&ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Zt,Bt.width,Bt.height);for(let st=0;st<6;st++){ot=yt[st].mipmaps;for(let Ct=0;Ct<ot.length;Ct++){const jt=ot[Ct];R.format!==wi?Dt!==null?B?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct,0,0,jt.width,jt.height,Dt,jt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct,Zt,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct,0,0,jt.width,jt.height,Dt,vt,jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct,Zt,jt.width,jt.height,0,Dt,vt,jt.data)}}}else{if(ot=R.mipmaps,B&&ct){ot.length>0&&bt++;const st=ze(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Zt,st.width,st.height)}for(let st=0;st<6;st++)if(lt){B?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,yt[st].width,yt[st].height,Dt,vt,yt[st].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,yt[st].width,yt[st].height,0,Dt,vt,yt[st].data);for(let Ct=0;Ct<ot.length;Ct++){const Ft=ot[Ct].image[st].image;B?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct+1,0,0,Ft.width,Ft.height,Dt,vt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct+1,Zt,Ft.width,Ft.height,0,Dt,vt,Ft.data)}}else{B?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Dt,vt,yt[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,Dt,vt,yt[st]);for(let Ct=0;Ct<ot.length;Ct++){const jt=ot[Ct];B?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct+1,0,0,Dt,vt,jt.image[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct+1,Zt,Dt,vt,jt.image[st])}}}m(R)&&p(n.TEXTURE_CUBE_MAP),tt.__version=at.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function dt(P,R,q,et,at,tt){const Ut=a.convert(q.format,q.colorSpace),ft=a.convert(q.type),kt=x(q.internalFormat,Ut,ft,q.colorSpace),It=i.get(R),lt=i.get(q);if(lt.__renderTarget=R,!It.__hasExternalTextures){const yt=Math.max(1,R.width>>tt),Bt=Math.max(1,R.height>>tt);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,tt,kt,yt,Bt,R.depth,0,Ut,ft,null):e.texImage2D(at,tt,kt,yt,Bt,0,Ut,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Rt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,at,lt.__webglTexture,0,we(R)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,at,lt.__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(P,R,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),R.depthBuffer){const et=R.depthTexture,at=et&&et.isDepthTexture?et.type:null,tt=y(R.stencilBuffer,at),Ut=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=we(R);Rt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,tt,R.width,R.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,tt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,tt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,P)}else{const et=R.textures;for(let at=0;at<et.length;at++){const tt=et[at],Ut=a.convert(tt.format,tt.colorSpace),ft=a.convert(tt.type),kt=x(tt.internalFormat,Ut,ft,tt.colorSpace),It=we(R);q&&Rt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,It,kt,R.width,R.height):Rt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It,kt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,kt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(P,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=i.get(R.depthTexture);et.__renderTarget=R,(!et.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),H(R.depthTexture,0);const at=et.__webglTexture,tt=we(R);if(R.depthTexture.format===Uo)Rt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(R.depthTexture.format===No)Rt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Yt(P){const R=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){const et=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),et){const at=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,et.removeEventListener("dispose",at)};et.addEventListener("dispose",at),R.__depthDisposeCallback=at}R.__boundDepthTexture=et}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const et=P.texture.mipmaps;et&&et.length>0?Mt(R.__webglFramebuffer[0],P):Mt(R.__webglFramebuffer,P)}else if(q){R.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[et]),R.__webglDepthbuffer[et]===void 0)R.__webglDepthbuffer[et]=n.createRenderbuffer(),Lt(R.__webglDepthbuffer[et],P,!1);else{const at=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=R.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,tt)}}else{const et=P.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),Lt(R.__webglDepthbuffer,P,!1);else{const at=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,tt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(P,R,q){const et=i.get(P);R!==void 0&&dt(et.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Yt(P)}function D(P){const R=P.texture,q=i.get(P),et=i.get(R);P.addEventListener("dispose",E);const at=P.textures,tt=P.isWebGLCubeRenderTarget===!0,Ut=at.length>1;if(Ut||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=R.version,r.memory.textures++),tt){q.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(R.mipmaps&&R.mipmaps.length>0){q.__webglFramebuffer[ft]=[];for(let kt=0;kt<R.mipmaps.length;kt++)q.__webglFramebuffer[ft][kt]=n.createFramebuffer()}else q.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){q.__webglFramebuffer=[];for(let ft=0;ft<R.mipmaps.length;ft++)q.__webglFramebuffer[ft]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let ft=0,kt=at.length;ft<kt;ft++){const It=i.get(at[ft]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),r.memory.textures++)}if(P.samples>0&&Rt(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ft=0;ft<at.length;ft++){const kt=at[ft];q.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ft]);const It=a.convert(kt.format,kt.colorSpace),lt=a.convert(kt.type),yt=x(kt.internalFormat,It,lt,kt.colorSpace,P.isXRRenderTarget===!0),Bt=we(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,yt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,q.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Lt(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),it(n.TEXTURE_CUBE_MAP,R);for(let ft=0;ft<6;ft++)if(R.mipmaps&&R.mipmaps.length>0)for(let kt=0;kt<R.mipmaps.length;kt++)dt(q.__webglFramebuffer[ft][kt],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,kt);else dt(q.__webglFramebuffer[ft],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(R)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let ft=0,kt=at.length;ft<kt;ft++){const It=at[ft],lt=i.get(It);let yt=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(yt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,lt.__webglTexture),it(yt,It),dt(q.__webglFramebuffer,P,It,n.COLOR_ATTACHMENT0+ft,yt,0),m(It)&&p(yt)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,et.__webglTexture),it(ft,R),R.mipmaps&&R.mipmaps.length>0)for(let kt=0;kt<R.mipmaps.length;kt++)dt(q.__webglFramebuffer[kt],P,R,n.COLOR_ATTACHMENT0,ft,kt);else dt(q.__webglFramebuffer,P,R,n.COLOR_ATTACHMENT0,ft,0);m(R)&&p(ft),e.unbindTexture()}P.depthBuffer&&Yt(P)}function ce(P){const R=P.textures;for(let q=0,et=R.length;q<et;q++){const at=R[q];if(m(at)){const tt=M(P),Ut=i.get(at).__webglTexture;e.bindTexture(tt,Ut),p(tt),e.unbindTexture()}}}const St=[],At=[];function _t(P){if(P.samples>0){if(Rt(P)===!1){const R=P.textures,q=P.width,et=P.height;let at=n.COLOR_BUFFER_BIT;const tt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(P),ft=R.length>1;if(ft)for(let It=0;It<R.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const kt=P.texture.mipmaps;kt&&kt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let It=0;It<R.length;It++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);const lt=i.get(R[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,q,et,0,0,q,et,at,n.NEAREST),l===!0&&(St.length=0,At.length=0,St.push(n.COLOR_ATTACHMENT0+It),P.depthBuffer&&P.resolveDepthBuffer===!1&&(St.push(tt),At.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,At)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let It=0;It<R.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);const lt=i.get(R[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const R=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function we(P){return Math.min(s.maxSamples,P.samples)}function Rt(P){const R=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Kt(P){const R=r.render.frame;h.get(P)!==R&&(h.set(P,R),P.update())}function en(P,R){const q=P.colorSpace,et=P.format,at=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Sa&&q!==zs&&(de.getTransfer(q)===be?(et!==wi||at!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),R}function ze(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=C,this.setTexture2D=H,this.setTexture2DArray=F,this.setTexture3D=N,this.setTextureCube=z,this.rebindTextures=Ee,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Rt}function FM(n,t){function e(i,s=zs){let a;const r=de.getTransfer(s);if(i===Ui)return n.UNSIGNED_BYTE;if(i===Bu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Im)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===km)return n.BYTE;if(i===Pm)return n.SHORT;if(i===Io)return n.UNSIGNED_SHORT;if(i===Ou)return n.INT;if(i===Ss)return n.UNSIGNED_INT;if(i===$i)return n.FLOAT;if(i===ka)return n.HALF_FLOAT;if(i===Dm)return n.ALPHA;if(i===Um)return n.RGB;if(i===wi)return n.RGBA;if(i===Uo)return n.DEPTH_COMPONENT;if(i===No)return n.DEPTH_STENCIL;if(i===ya)return n.RED;if(i===Gu)return n.RED_INTEGER;if(i===Nm)return n.RG;if(i===Vu)return n.RG_INTEGER;if(i===Wu)return n.RGBA_INTEGER;if(i===Ol||i===Bl||i===Hl||i===Gl)if(r===be)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Ol)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Ol)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===y0||i===w0||i===M0||i===_0)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===y0)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===w0)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===M0)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_0)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===b0||i===S0||i===E0)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===b0||i===S0)return r===be?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===E0)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===T0||i===A0||i===R0||i===C0||i===k0||i===P0||i===L0||i===I0||i===D0||i===U0||i===N0||i===F0||i===z0||i===O0)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===T0)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===A0)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===R0)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===C0)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===k0)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===P0)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===L0)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===I0)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===D0)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===U0)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===N0)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===F0)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===z0)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===O0)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===B0||i===H0||i===G0)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===B0)return r===be?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===H0)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===G0)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===V0||i===W0||i===q0||i===$0)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===V0)return a.COMPRESSED_RED_RGTC1_EXT;if(i===W0)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===q0)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$0)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Do?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const zM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OM=`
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

}`;class BM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new $m(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ts({vertexShader:zM,fragmentShader:OM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Nr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class HM extends Ir{constructor(t,e){super();const i=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new BM,p={},M=e.getContextAttributes();let x=null,y=null;const w=[],S=[],E=new Vt;let A=null;const b=new ri;b.viewport=new Xt;const _=new ri;_.viewport=new Xt;const T=[b,_],C=new l2;let I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=w[Y];return Z===void 0&&(Z=new xh,w[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=w[Y];return Z===void 0&&(Z=new xh,w[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=w[Y];return Z===void 0&&(Z=new xh,w[Y]=Z),Z.getHandSpace()};function H(Y){const Z=S.indexOf(Y.inputSource);if(Z===-1)return;const dt=w[Z];dt!==void 0&&(dt.update(Y.inputSource,Y.frame,c||r),dt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",N);for(let Y=0;Y<w.length;Y++){const Z=S[Y];Z!==null&&(S[Y]=null,w[Y].disconnect(Z))}I=null,U=null,m.reset();for(const Y in p)delete p[Y];t.setRenderTarget(x),f=null,d=null,u=null,s=null,y=null,mt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",N),M.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Lt=null,Mt=null;M.depth&&(Mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=M.stencil?No:Uo,Lt=M.stencil?Do:Ss);const Yt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new jn(d.textureWidth,d.textureHeight,{format:wi,type:Ui,depthTexture:new Tc(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const dt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new jn(f.framebufferWidth,f.framebufferHeight,{format:wi,type:Ui,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),mt.setContext(s),mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(Y){for(let Z=0;Z<Y.removed.length;Z++){const dt=Y.removed[Z],Lt=S.indexOf(dt);Lt>=0&&(S[Lt]=null,w[Lt].disconnect(dt))}for(let Z=0;Z<Y.added.length;Z++){const dt=Y.added[Z];let Lt=S.indexOf(dt);if(Lt===-1){for(let Yt=0;Yt<w.length;Yt++)if(Yt>=S.length){S.push(dt),Lt=Yt;break}else if(S[Yt]===null){S[Yt]=dt,Lt=Yt;break}if(Lt===-1)break}const Mt=w[Lt];Mt&&Mt.connect(dt)}}const z=new O,X=new O;function J(Y,Z,dt){z.setFromMatrixPosition(Z.matrixWorld),X.setFromMatrixPosition(dt.matrixWorld);const Lt=z.distanceTo(X),Mt=Z.projectionMatrix.elements,Yt=dt.projectionMatrix.elements,Ee=Mt[14]/(Mt[10]-1),D=Mt[14]/(Mt[10]+1),ce=(Mt[9]+1)/Mt[5],St=(Mt[9]-1)/Mt[5],At=(Mt[8]-1)/Mt[0],_t=(Yt[8]+1)/Yt[0],we=Ee*At,Rt=Ee*_t,Kt=Lt/(-At+_t),en=Kt*-At;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(en),Y.translateZ(Kt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Mt[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const ze=Ee+Kt,P=D+Kt,R=we-en,q=Rt+(Lt-en),et=ce*D/P*ze,at=St*D/P*ze;Y.projectionMatrix.makePerspective(R,q,et,at,ze,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Q(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Z=Y.near,dt=Y.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),C.near=_.near=b.near=Z,C.far=_.far=b.far=dt,(I!==C.near||U!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,U=C.far),C.layers.mask=Y.layers.mask|6,b.layers.mask=C.layers.mask&3,_.layers.mask=C.layers.mask&5;const Lt=Y.parent,Mt=C.cameras;Q(C,Lt);for(let Yt=0;Yt<Mt.length;Yt++)Q(Mt[Yt],Lt);Mt.length===2?J(C,b,_):C.projectionMatrix.copy(b.projectionMatrix),it(Y,C,Lt)};function it(Y,Z,dt){dt===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(dt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=X0*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(Y){return p[Y]};let nt=null;function ut(Y,Z){if(h=Z.getViewerPose(c||r),g=Z,h!==null){const dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Lt=!1;dt.length!==C.cameras.length&&(C.cameras.length=0,Lt=!0);for(let D=0;D<dt.length;D++){const ce=dt[D];let St=null;if(f!==null)St=f.getViewport(ce);else{const _t=u.getViewSubImage(d,ce);St=_t.viewport,D===0&&(t.setRenderTargetTextures(y,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(y))}let At=T[D];At===void 0&&(At=new ri,At.layers.enable(D),At.viewport=new Xt,T[D]=At),At.matrix.fromArray(ce.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(ce.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(St.x,St.y,St.width,St.height),D===0&&(C.matrix.copy(At.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Lt===!0&&C.cameras.push(At)}const Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const D=u.getDepthInformation(dt[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(Mt&&Mt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let D=0;D<dt.length;D++){const ce=dt[D].camera;if(ce){let St=p[ce];St||(St=new $m,p[ce]=St);const At=u.getCameraImage(ce);St.sourceTexture=At}}}}for(let dt=0;dt<w.length;dt++){const Lt=S[dt],Mt=w[dt];Lt!==null&&Mt!==void 0&&Mt.update(Lt,Z,c||r)}nt&&nt(Y,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}const mt=new Xm;mt.setAnimationLoop(ut),this.setAnimationLoop=function(Y){nt=Y},this.dispose=function(){}}}const la=new Es,GM=new Re;function VM(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Vm(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),u(m,p)):p.isMeshPhongMaterial?(a(m,p),h(m,p)):p.isMeshStandardMaterial?(a(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),v(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),x=M.envMap,y=M.envMapRotation;x&&(m.envMap.value=x,la.copy(y),la.x*=-1,la.y*=-1,la.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(la.y*=-1,la.z*=-1),m.envMapRotation.value.setFromMatrix4(GM.makeRotationFromEuler(la)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function WM(n,t,e,i){let s={},a={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){const y=x.program;i.uniformBlockBinding(M,y)}function c(M,x){let y=s[M.id];y===void 0&&(g(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",m));const w=x.program;i.updateUBOMapping(M,w);const S=t.render.frame;a[M.id]!==S&&(d(M),a[M.id]=S)}function h(M){const x=u();M.__bindingPointIndex=x;const y=n.createBuffer(),w=M.__size,S=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function u(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const x=s[M.id],y=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let S=0,E=y.length;S<E;S++){const A=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,_=A.length;b<_;b++){const T=A[b];if(f(T,S,b,w)===!0){const C=T.__offset,I=Array.isArray(T.value)?T.value:[T.value];let U=0;for(let H=0;H<I.length;H++){const F=I[H],N=v(F);typeof F=="number"||typeof F=="boolean"?(T.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,C+U,T.__data)):F.isMatrix3?(T.__data[0]=F.elements[0],T.__data[1]=F.elements[1],T.__data[2]=F.elements[2],T.__data[3]=0,T.__data[4]=F.elements[3],T.__data[5]=F.elements[4],T.__data[6]=F.elements[5],T.__data[7]=0,T.__data[8]=F.elements[6],T.__data[9]=F.elements[7],T.__data[10]=F.elements[8],T.__data[11]=0):(F.toArray(T.__data,U),U+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,x,y,w){const S=M.value,E=x+"_"+y;if(w[E]===void 0)return typeof S=="number"||typeof S=="boolean"?w[E]=S:w[E]=S.clone(),!0;{const A=w[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return w[E]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(M){const x=M.uniforms;let y=0;const w=16;for(let E=0,A=x.length;E<A;E++){const b=Array.isArray(x[E])?x[E]:[x[E]];for(let _=0,T=b.length;_<T;_++){const C=b[_],I=Array.isArray(C.value)?C.value:[C.value];for(let U=0,H=I.length;U<H;U++){const F=I[U],N=v(F),z=y%w,X=z%N.boundary,J=z+X;y+=X,J!==0&&w-J<N.storage&&(y+=w-J),C.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=N.storage}}}const S=y%w;return S>0&&(y+=w-S),M.__size=y,M.__cache={},this}function v(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const y=r.indexOf(x.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete a[x.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);r=[],s={},a={}}return{bind:l,update:c,dispose:p}}class qM{constructor(t={}){const{canvas:e=Pv(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let w=!1;this._outputColorSpace=$n;let S=0,E=0,A=null,b=-1,_=null;const T=new Xt,C=new Xt;let I=null;const U=new ge(0);let H=0,F=e.width,N=e.height,z=1,X=null,J=null;const Q=new Xt(0,0,F,N),it=new Xt(0,0,F,N);let nt=!1;const ut=new qm;let mt=!1,Y=!1;const Z=new Re,dt=new O,Lt=new Xt,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function Ee(){return A===null?z:1}let D=i;function ce(k,G){return e.getContext(k,G)}try{const k={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zu}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),D===null){const G="webgl2";if(D=ce(G,k),D===null)throw ce(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let St,At,_t,we,Rt,Kt,en,ze,P,R,q,et,at,tt,Ut,ft,kt,It,lt,yt,Bt,Dt,vt,Zt;function B(){St=new ew(D),St.init(),Dt=new FM(D,St),At=new Yy(D,St,t,Dt),_t=new UM(D,St),At.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),we=new sw(D),Rt=new _M,Kt=new NM(D,St,_t,Rt,At,Dt,we),en=new Ky(y),ze=new tw(y),P=new h2(D),vt=new $y(D,P),R=new nw(D,P,we,vt),q=new rw(D,R,P,we),lt=new aw(D,At,Kt),ft=new jy(Rt),et=new MM(y,en,ze,St,At,vt,ft),at=new VM(y,Rt),tt=new SM,Ut=new kM(St),It=new qy(y,en,ze,_t,q,f,l),kt=new IM(y,q,At),Zt=new WM(D,we,At,_t),yt=new Xy(D,St,we),Bt=new iw(D,St,we),we.programs=et.programs,y.capabilities=At,y.extensions=St,y.properties=Rt,y.renderLists=tt,y.shadowMap=kt,y.state=_t,y.info=we}B();const ct=new HM(y,D);this.xr=ct,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const k=St.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){const k=St.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(k){k!==void 0&&(z=k,this.setSize(F,N,!1))},this.getSize=function(k){return k.set(F,N)},this.setSize=function(k,G,j=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=k,N=G,e.width=Math.floor(k*z),e.height=Math.floor(G*z),j===!0&&(e.style.width=k+"px",e.style.height=G+"px"),this.setViewport(0,0,k,G)},this.getDrawingBufferSize=function(k){return k.set(F*z,N*z).floor()},this.setDrawingBufferSize=function(k,G,j){F=k,N=G,z=j,e.width=Math.floor(k*j),e.height=Math.floor(G*j),this.setViewport(0,0,k,G)},this.getCurrentViewport=function(k){return k.copy(T)},this.getViewport=function(k){return k.copy(Q)},this.setViewport=function(k,G,j,K){k.isVector4?Q.set(k.x,k.y,k.z,k.w):Q.set(k,G,j,K),_t.viewport(T.copy(Q).multiplyScalar(z).round())},this.getScissor=function(k){return k.copy(it)},this.setScissor=function(k,G,j,K){k.isVector4?it.set(k.x,k.y,k.z,k.w):it.set(k,G,j,K),_t.scissor(C.copy(it).multiplyScalar(z).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(k){_t.setScissorTest(nt=k)},this.setOpaqueSort=function(k){X=k},this.setTransparentSort=function(k){J=k},this.getClearColor=function(k){return k.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(k=!0,G=!0,j=!0){let K=0;if(k){let V=!1;if(A!==null){const ht=A.texture.format;V=ht===Wu||ht===Vu||ht===Gu}if(V){const ht=A.texture.type,wt=ht===Ui||ht===Ss||ht===Io||ht===Do||ht===Bu||ht===Hu,Pt=It.getClearColor(),Et=It.getClearAlpha(),qt=Pt.r,$t=Pt.g,Ot=Pt.b;wt?(g[0]=qt,g[1]=$t,g[2]=Ot,g[3]=Et,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=qt,v[1]=$t,v[2]=Ot,v[3]=Et,D.clearBufferiv(D.COLOR,0,v))}else K|=D.COLOR_BUFFER_BIT}G&&(K|=D.DEPTH_BUFFER_BIT),j&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),It.dispose(),tt.dispose(),Ut.dispose(),Rt.dispose(),en.dispose(),ze.dispose(),q.dispose(),vt.dispose(),Zt.dispose(),et.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",qe),ct.removeEventListener("sessionend",il),is.stop()};function pt(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const k=we.autoReset,G=kt.enabled,j=kt.autoUpdate,K=kt.needsUpdate,V=kt.type;B(),we.autoReset=k,kt.enabled=G,kt.autoUpdate=j,kt.needsUpdate=K,kt.type=V}function ot(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function st(k){const G=k.target;G.removeEventListener("dispose",st),Ct(G)}function Ct(k){jt(k),Rt.remove(k)}function jt(k){const G=Rt.get(k).programs;G!==void 0&&(G.forEach(function(j){et.releaseProgram(j)}),k.isShaderMaterial&&et.releaseShaderCache(k))}this.renderBufferDirect=function(k,G,j,K,V,ht){G===null&&(G=Mt);const wt=V.isMesh&&V.matrixWorld.determinant()<0,Pt=Og(k,G,j,K,V);_t.setMaterial(K,wt);let Et=j.index,qt=1;if(K.wireframe===!0){if(Et=R.getWireframeAttribute(j),Et===void 0)return;qt=2}const $t=j.drawRange,Ot=j.attributes.position;let ae=$t.start*qt,_e=($t.start+$t.count)*qt;ht!==null&&(ae=Math.max(ae,ht.start*qt),_e=Math.min(_e,(ht.start+ht.count)*qt)),Et!==null?(ae=Math.max(ae,0),_e=Math.min(_e,Et.count)):Ot!=null&&(ae=Math.max(ae,0),_e=Math.min(_e,Ot.count));const $e=_e-ae;if($e<0||$e===1/0)return;vt.setup(V,K,Pt,j,Et);let Pe,Te=yt;if(Et!==null&&(Pe=P.get(Et),Te=Bt,Te.setIndex(Pe)),V.isMesh)K.wireframe===!0?(_t.setLineWidth(K.wireframeLinewidth*Ee()),Te.setMode(D.LINES)):Te.setMode(D.TRIANGLES);else if(V.isLine){let Gt=K.linewidth;Gt===void 0&&(Gt=1),_t.setLineWidth(Gt*Ee()),V.isLineSegments?Te.setMode(D.LINES):V.isLineLoop?Te.setMode(D.LINE_LOOP):Te.setMode(D.LINE_STRIP)}else V.isPoints?Te.setMode(D.POINTS):V.isSprite&&Te.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Fo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(St.get("WEBGL_multi_draw"))Te.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Gt=V._multiDrawStarts,Oe=V._multiDrawCounts,ue=V._multiDrawCount,ti=Et?P.get(Et).bytesPerElement:1,La=Rt.get(K).currentProgram.getUniforms();for(let ei=0;ei<ue;ei++)La.setValue(D,"_gl_DrawID",ei),Te.render(Gt[ei]/ti,Oe[ei])}else if(V.isInstancedMesh)Te.renderInstances(ae,$e,V.count);else if(j.isInstancedBufferGeometry){const Gt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Oe=Math.min(j.instanceCount,Gt);Te.renderInstances(ae,$e,Oe)}else Te.render(ae,$e)};function Ft(k,G,j){k.transparent===!0&&k.side===Fe&&k.forceSinglePass===!1?(k.side=Yn,k.needsUpdate=!0,al(k,G,j),k.side=Qi,k.needsUpdate=!0,al(k,G,j),k.side=Fe):al(k,G,j)}this.compile=function(k,G,j=null){j===null&&(j=k),p=Ut.get(j),p.init(G),x.push(p),j.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),k!==j&&k.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const K=new Set;return k.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ht=V.material;if(ht)if(Array.isArray(ht))for(let wt=0;wt<ht.length;wt++){const Pt=ht[wt];Ft(Pt,j,V),K.add(Pt)}else Ft(ht,j,V),K.add(ht)}),p=x.pop(),K},this.compileAsync=function(k,G,j=null){const K=this.compile(k,G,j);return new Promise(V=>{function ht(){if(K.forEach(function(wt){Rt.get(wt).currentProgram.isReady()&&K.delete(wt)}),K.size===0){V(k);return}setTimeout(ht,10)}St.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Ht=null;function Qn(k){Ht&&Ht(k)}function qe(){is.stop()}function il(){is.start()}const is=new Xm;is.setAnimationLoop(Qn),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(k){Ht=k,ct.setAnimationLoop(k),k===null?is.stop():is.start()},ct.addEventListener("sessionstart",qe),ct.addEventListener("sessionend",il),this.render=function(k,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(G),G=ct.getCamera()),k.isScene===!0&&k.onBeforeRender(y,k,G,A),p=Ut.get(k,x.length),p.init(G),x.push(p),Z.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ut.setFromProjectionMatrix(Z,Xi,G.reversedDepth),Y=this.localClippingEnabled,mt=ft.init(this.clippingPlanes,Y),m=tt.get(k,M.length),m.init(),M.push(m),ct.enabled===!0&&ct.isPresenting===!0){const ht=y.xr.getDepthSensingMesh();ht!==null&&Ni(ht,G,-1/0,y.sortObjects)}Ni(k,G,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(X,J),Yt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Yt&&It.addToRenderList(m,k),this.info.render.frame++,mt===!0&&ft.beginShadows();const j=p.state.shadowsArray;kt.render(j,k,G),mt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,V=m.transmissive;if(p.setupLights(),G.isArrayCamera){const ht=G.cameras;if(V.length>0)for(let wt=0,Pt=ht.length;wt<Pt;wt++){const Et=ht[wt];as(K,V,k,Et)}Yt&&It.render(k);for(let wt=0,Pt=ht.length;wt<Pt;wt++){const Et=ht[wt];ss(m,k,Et,Et.viewport)}}else V.length>0&&as(K,V,k,G),Yt&&It.render(k),ss(m,k,G);A!==null&&E===0&&(Kt.updateMultisampleRenderTarget(A),Kt.updateRenderTargetMipmap(A)),k.isScene===!0&&k.onAfterRender(y,k,G),vt.resetDefaultState(),b=-1,_=null,x.pop(),x.length>0?(p=x[x.length-1],mt===!0&&ft.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ni(k,G,j,K){if(k.visible===!1)return;if(k.layers.test(G.layers)){if(k.isGroup)j=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(G);else if(k.isLight)p.pushLight(k),k.castShadow&&p.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||ut.intersectsSprite(k)){K&&Lt.setFromMatrixPosition(k.matrixWorld).applyMatrix4(Z);const wt=q.update(k),Pt=k.material;Pt.visible&&m.push(k,wt,Pt,j,Lt.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||ut.intersectsObject(k))){const wt=q.update(k),Pt=k.material;if(K&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Lt.copy(k.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Lt.copy(wt.boundingSphere.center)),Lt.applyMatrix4(k.matrixWorld).applyMatrix4(Z)),Array.isArray(Pt)){const Et=wt.groups;for(let qt=0,$t=Et.length;qt<$t;qt++){const Ot=Et[qt],ae=Pt[Ot.materialIndex];ae&&ae.visible&&m.push(k,wt,ae,j,Lt.z,Ot)}}else Pt.visible&&m.push(k,wt,Pt,j,Lt.z,null)}}const ht=k.children;for(let wt=0,Pt=ht.length;wt<Pt;wt++)Ni(ht[wt],G,j,K)}function ss(k,G,j,K){const V=k.opaque,ht=k.transmissive,wt=k.transparent;p.setupLightsView(j),mt===!0&&ft.setGlobalState(y.clippingPlanes,j),K&&_t.viewport(T.copy(K)),V.length>0&&sl(V,G,j),ht.length>0&&sl(ht,G,j),wt.length>0&&sl(wt,G,j),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function as(k,G,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new jn(1,1,{generateMipmaps:!0,type:St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float")?ka:Ui,minFilter:yi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const ht=p.state.transmissionRenderTarget[K.id],wt=K.viewport||T;ht.setSize(wt.z*y.transmissionResolutionScale,wt.w*y.transmissionResolutionScale);const Pt=y.getRenderTarget(),Et=y.getActiveCubeFace(),qt=y.getActiveMipmapLevel();y.setRenderTarget(ht),y.getClearColor(U),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),Yt&&It.render(j);const $t=y.toneMapping;y.toneMapping=$s;const Ot=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),mt===!0&&ft.setGlobalState(y.clippingPlanes,K),sl(k,j,K),Kt.updateMultisampleRenderTarget(ht),Kt.updateRenderTargetMipmap(ht),St.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let _e=0,$e=G.length;_e<$e;_e++){const Pe=G[_e],Te=Pe.object,Gt=Pe.geometry,Oe=Pe.material,ue=Pe.group;if(Oe.side===Fe&&Te.layers.test(K.layers)){const ti=Oe.side;Oe.side=Yn,Oe.needsUpdate=!0,Vd(Te,j,K,Gt,Oe,ue),Oe.side=ti,Oe.needsUpdate=!0,ae=!0}}ae===!0&&(Kt.updateMultisampleRenderTarget(ht),Kt.updateRenderTargetMipmap(ht))}y.setRenderTarget(Pt,Et,qt),y.setClearColor(U,H),Ot!==void 0&&(K.viewport=Ot),y.toneMapping=$t}function sl(k,G,j){const K=G.isScene===!0?G.overrideMaterial:null;for(let V=0,ht=k.length;V<ht;V++){const wt=k[V],Pt=wt.object,Et=wt.geometry,qt=wt.group;let $t=wt.material;$t.allowOverride===!0&&K!==null&&($t=K),Pt.layers.test(j.layers)&&Vd(Pt,G,j,Et,$t,qt)}}function Vd(k,G,j,K,V,ht){k.onBeforeRender(y,G,j,K,V,ht),k.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),V.onBeforeRender(y,G,j,K,k,ht),V.transparent===!0&&V.side===Fe&&V.forceSinglePass===!1?(V.side=Yn,V.needsUpdate=!0,y.renderBufferDirect(j,G,K,V,k,ht),V.side=Qi,V.needsUpdate=!0,y.renderBufferDirect(j,G,K,V,k,ht),V.side=Fe):y.renderBufferDirect(j,G,K,V,k,ht),k.onAfterRender(y,G,j,K,V,ht)}function al(k,G,j){G.isScene!==!0&&(G=Mt);const K=Rt.get(k),V=p.state.lights,ht=p.state.shadowsArray,wt=V.state.version,Pt=et.getParameters(k,V.state,ht,G,j),Et=et.getProgramCacheKey(Pt);let qt=K.programs;K.environment=k.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(k.isMeshStandardMaterial?ze:en).get(k.envMap||K.environment),K.envMapRotation=K.environment!==null&&k.envMap===null?G.environmentRotation:k.envMapRotation,qt===void 0&&(k.addEventListener("dispose",st),qt=new Map,K.programs=qt);let $t=qt.get(Et);if($t!==void 0){if(K.currentProgram===$t&&K.lightsStateVersion===wt)return qd(k,Pt),$t}else Pt.uniforms=et.getUniforms(k),k.onBeforeCompile(Pt,y),$t=et.acquireProgram(Pt,Et),qt.set(Et,$t),K.uniforms=Pt.uniforms;const Ot=K.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Ot.clippingPlanes=ft.uniform),qd(k,Pt),K.needsLights=Hg(k),K.lightsStateVersion=wt,K.needsLights&&(Ot.ambientLightColor.value=V.state.ambient,Ot.lightProbe.value=V.state.probe,Ot.directionalLights.value=V.state.directional,Ot.directionalLightShadows.value=V.state.directionalShadow,Ot.spotLights.value=V.state.spot,Ot.spotLightShadows.value=V.state.spotShadow,Ot.rectAreaLights.value=V.state.rectArea,Ot.ltc_1.value=V.state.rectAreaLTC1,Ot.ltc_2.value=V.state.rectAreaLTC2,Ot.pointLights.value=V.state.point,Ot.pointLightShadows.value=V.state.pointShadow,Ot.hemisphereLights.value=V.state.hemi,Ot.directionalShadowMap.value=V.state.directionalShadowMap,Ot.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ot.spotShadowMap.value=V.state.spotShadowMap,Ot.spotLightMatrix.value=V.state.spotLightMatrix,Ot.spotLightMap.value=V.state.spotLightMap,Ot.pointShadowMap.value=V.state.pointShadowMap,Ot.pointShadowMatrix.value=V.state.pointShadowMatrix),K.currentProgram=$t,K.uniformsList=null,$t}function Wd(k){if(k.uniformsList===null){const G=k.currentProgram.getUniforms();k.uniformsList=Vl.seqWithValue(G.seq,k.uniforms)}return k.uniformsList}function qd(k,G){const j=Rt.get(k);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Og(k,G,j,K,V){G.isScene!==!0&&(G=Mt),Kt.resetTextureUnits();const ht=G.fog,wt=K.isMeshStandardMaterial?G.environment:null,Pt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Sa,Et=(K.isMeshStandardMaterial?ze:en).get(K.envMap||wt),qt=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,$t=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ot=!!j.morphAttributes.position,ae=!!j.morphAttributes.normal,_e=!!j.morphAttributes.color;let $e=$s;K.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&($e=y.toneMapping);const Pe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Te=Pe!==void 0?Pe.length:0,Gt=Rt.get(K),Oe=p.state.lights;if(mt===!0&&(Y===!0||k!==_)){const Ln=k===_&&K.id===b;ft.setState(K,k,Ln)}let ue=!1;K.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Oe.state.version||Gt.outputColorSpace!==Pt||V.isBatchedMesh&&Gt.batching===!1||!V.isBatchedMesh&&Gt.batching===!0||V.isBatchedMesh&&Gt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Gt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Gt.instancing===!1||!V.isInstancedMesh&&Gt.instancing===!0||V.isSkinnedMesh&&Gt.skinning===!1||!V.isSkinnedMesh&&Gt.skinning===!0||V.isInstancedMesh&&Gt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Gt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Gt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Gt.instancingMorph===!1&&V.morphTexture!==null||Gt.envMap!==Et||K.fog===!0&&Gt.fog!==ht||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ft.numPlanes||Gt.numIntersection!==ft.numIntersection)||Gt.vertexAlphas!==qt||Gt.vertexTangents!==$t||Gt.morphTargets!==Ot||Gt.morphNormals!==ae||Gt.morphColors!==_e||Gt.toneMapping!==$e||Gt.morphTargetsCount!==Te)&&(ue=!0):(ue=!0,Gt.__version=K.version);let ti=Gt.currentProgram;ue===!0&&(ti=al(K,G,V));let La=!1,ei=!1,Vr=!1;const Be=ti.getUniforms(),ui=Gt.uniforms;if(_t.useProgram(ti.program)&&(La=!0,ei=!0,Vr=!0),K.id!==b&&(b=K.id,ei=!0),La||_!==k){_t.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Be.setValue(D,"projectionMatrix",k.projectionMatrix),Be.setValue(D,"viewMatrix",k.matrixWorldInverse);const Hn=Be.map.cameraPosition;Hn!==void 0&&Hn.setValue(D,dt.setFromMatrixPosition(k.matrixWorld)),At.logarithmicDepthBuffer&&Be.setValue(D,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Be.setValue(D,"isOrthographic",k.isOrthographicCamera===!0),_!==k&&(_=k,ei=!0,Vr=!0)}if(V.isSkinnedMesh){Be.setOptional(D,V,"bindMatrix"),Be.setOptional(D,V,"bindMatrixInverse");const Ln=V.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),Be.setValue(D,"boneTexture",Ln.boneTexture,Kt))}V.isBatchedMesh&&(Be.setOptional(D,V,"batchingTexture"),Be.setValue(D,"batchingTexture",V._matricesTexture,Kt),Be.setOptional(D,V,"batchingIdTexture"),Be.setValue(D,"batchingIdTexture",V._indirectTexture,Kt),Be.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&Be.setValue(D,"batchingColorTexture",V._colorsTexture,Kt));const di=j.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&lt.update(V,j,ti),(ei||Gt.receiveShadow!==V.receiveShadow)&&(Gt.receiveShadow=V.receiveShadow,Be.setValue(D,"receiveShadow",V.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ui.envMap.value=Et,ui.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(ui.envMapIntensity.value=G.environmentIntensity),ei&&(Be.setValue(D,"toneMappingExposure",y.toneMappingExposure),Gt.needsLights&&Bg(ui,Vr),ht&&K.fog===!0&&at.refreshFogUniforms(ui,ht),at.refreshMaterialUniforms(ui,K,z,N,p.state.transmissionRenderTarget[k.id]),Vl.upload(D,Wd(Gt),ui,Kt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Vl.upload(D,Wd(Gt),ui,Kt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Be.setValue(D,"center",V.center),Be.setValue(D,"modelViewMatrix",V.modelViewMatrix),Be.setValue(D,"normalMatrix",V.normalMatrix),Be.setValue(D,"modelMatrix",V.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Ln=K.uniformsGroups;for(let Hn=0,Yc=Ln.length;Hn<Yc;Hn++){const na=Ln[Hn];Zt.update(na,ti),Zt.bind(na,ti)}}return ti}function Bg(k,G){k.ambientLightColor.needsUpdate=G,k.lightProbe.needsUpdate=G,k.directionalLights.needsUpdate=G,k.directionalLightShadows.needsUpdate=G,k.pointLights.needsUpdate=G,k.pointLightShadows.needsUpdate=G,k.spotLights.needsUpdate=G,k.spotLightShadows.needsUpdate=G,k.rectAreaLights.needsUpdate=G,k.hemisphereLights.needsUpdate=G}function Hg(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(k,G,j){const K=Rt.get(k);K.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Rt.get(k.texture).__webglTexture=G,Rt.get(k.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:j,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,G){const j=Rt.get(k);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0};const Gg=D.createFramebuffer();this.setRenderTarget=function(k,G=0,j=0){A=k,S=G,E=j;let K=!0,V=null,ht=!1,wt=!1;if(k){const Et=Rt.get(k);if(Et.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(D.FRAMEBUFFER,null),K=!1;else if(Et.__webglFramebuffer===void 0)Kt.setupRenderTarget(k);else if(Et.__hasExternalTextures)Kt.rebindTextures(k,Rt.get(k.texture).__webglTexture,Rt.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){const Ot=k.depthTexture;if(Et.__boundDepthTexture!==Ot){if(Ot!==null&&Rt.has(Ot)&&(k.width!==Ot.image.width||k.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(k)}}const qt=k.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(wt=!0);const $t=Rt.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray($t[G])?V=$t[G][j]:V=$t[G],ht=!0):k.samples>0&&Kt.useMultisampledRTT(k)===!1?V=Rt.get(k).__webglMultisampledFramebuffer:Array.isArray($t)?V=$t[j]:V=$t,T.copy(k.viewport),C.copy(k.scissor),I=k.scissorTest}else T.copy(Q).multiplyScalar(z).floor(),C.copy(it).multiplyScalar(z).floor(),I=nt;if(j!==0&&(V=Gg),_t.bindFramebuffer(D.FRAMEBUFFER,V)&&K&&_t.drawBuffers(k,V),_t.viewport(T),_t.scissor(C),_t.setScissorTest(I),ht){const Et=Rt.get(k.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Et.__webglTexture,j)}else if(wt){const Et=G;for(let qt=0;qt<k.textures.length;qt++){const $t=Rt.get(k.textures[qt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+qt,$t.__webglTexture,j,Et)}}else if(k!==null&&j!==0){const Et=Rt.get(k.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Et.__webglTexture,j)}b=-1},this.readRenderTargetPixels=function(k,G,j,K,V,ht,wt,Pt=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Rt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&wt!==void 0&&(Et=Et[wt]),Et){_t.bindFramebuffer(D.FRAMEBUFFER,Et);try{const qt=k.textures[Pt],$t=qt.format,Ot=qt.type;if(!At.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=k.width-K&&j>=0&&j<=k.height-V&&(k.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Pt),D.readPixels(G,j,K,V,Dt.convert($t),Dt.convert(Ot),ht))}finally{const qt=A!==null?Rt.get(A).__webglFramebuffer:null;_t.bindFramebuffer(D.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(k,G,j,K,V,ht,wt,Pt=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Rt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&wt!==void 0&&(Et=Et[wt]),Et)if(G>=0&&G<=k.width-K&&j>=0&&j<=k.height-V){_t.bindFramebuffer(D.FRAMEBUFFER,Et);const qt=k.textures[Pt],$t=qt.format,Ot=qt.type;if(!At.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ae),D.bufferData(D.PIXEL_PACK_BUFFER,ht.byteLength,D.STREAM_READ),k.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Pt),D.readPixels(G,j,K,V,Dt.convert($t),Dt.convert(Ot),0);const _e=A!==null?Rt.get(A).__webglFramebuffer:null;_t.bindFramebuffer(D.FRAMEBUFFER,_e);const $e=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Lv(D,$e,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ae),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ht),D.deleteBuffer(ae),D.deleteSync($e),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,G=null,j=0){const K=Math.pow(2,-j),V=Math.floor(k.image.width*K),ht=Math.floor(k.image.height*K),wt=G!==null?G.x:0,Pt=G!==null?G.y:0;Kt.setTexture2D(k,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,wt,Pt,V,ht),_t.unbindTexture()};const Vg=D.createFramebuffer(),Wg=D.createFramebuffer();this.copyTextureToTexture=function(k,G,j=null,K=null,V=0,ht=null){ht===null&&(V!==0?(Fo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=V,V=0):ht=0);let wt,Pt,Et,qt,$t,Ot,ae,_e,$e;const Pe=k.isCompressedTexture?k.mipmaps[ht]:k.image;if(j!==null)wt=j.max.x-j.min.x,Pt=j.max.y-j.min.y,Et=j.isBox3?j.max.z-j.min.z:1,qt=j.min.x,$t=j.min.y,Ot=j.isBox3?j.min.z:0;else{const di=Math.pow(2,-V);wt=Math.floor(Pe.width*di),Pt=Math.floor(Pe.height*di),k.isDataArrayTexture?Et=Pe.depth:k.isData3DTexture?Et=Math.floor(Pe.depth*di):Et=1,qt=0,$t=0,Ot=0}K!==null?(ae=K.x,_e=K.y,$e=K.z):(ae=0,_e=0,$e=0);const Te=Dt.convert(G.format),Gt=Dt.convert(G.type);let Oe;G.isData3DTexture?(Kt.setTexture3D(G,0),Oe=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Kt.setTexture2DArray(G,0),Oe=D.TEXTURE_2D_ARRAY):(Kt.setTexture2D(G,0),Oe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);const ue=D.getParameter(D.UNPACK_ROW_LENGTH),ti=D.getParameter(D.UNPACK_IMAGE_HEIGHT),La=D.getParameter(D.UNPACK_SKIP_PIXELS),ei=D.getParameter(D.UNPACK_SKIP_ROWS),Vr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Pe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,qt),D.pixelStorei(D.UNPACK_SKIP_ROWS,$t),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ot);const Be=k.isDataArrayTexture||k.isData3DTexture,ui=G.isDataArrayTexture||G.isData3DTexture;if(k.isDepthTexture){const di=Rt.get(k),Ln=Rt.get(G),Hn=Rt.get(di.__renderTarget),Yc=Rt.get(Ln.__renderTarget);_t.bindFramebuffer(D.READ_FRAMEBUFFER,Hn.__webglFramebuffer),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,Yc.__webglFramebuffer);for(let na=0;na<Et;na++)Be&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.get(k).__webglTexture,V,Ot+na),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.get(G).__webglTexture,ht,$e+na)),D.blitFramebuffer(qt,$t,wt,Pt,ae,_e,wt,Pt,D.DEPTH_BUFFER_BIT,D.NEAREST);_t.bindFramebuffer(D.READ_FRAMEBUFFER,null),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||k.isRenderTargetTexture||Rt.has(k)){const di=Rt.get(k),Ln=Rt.get(G);_t.bindFramebuffer(D.READ_FRAMEBUFFER,Vg),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,Wg);for(let Hn=0;Hn<Et;Hn++)Be?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,di.__webglTexture,V,Ot+Hn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,di.__webglTexture,V),ui?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ln.__webglTexture,ht,$e+Hn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ln.__webglTexture,ht),V!==0?D.blitFramebuffer(qt,$t,wt,Pt,ae,_e,wt,Pt,D.COLOR_BUFFER_BIT,D.NEAREST):ui?D.copyTexSubImage3D(Oe,ht,ae,_e,$e+Hn,qt,$t,wt,Pt):D.copyTexSubImage2D(Oe,ht,ae,_e,qt,$t,wt,Pt);_t.bindFramebuffer(D.READ_FRAMEBUFFER,null),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ui?k.isDataTexture||k.isData3DTexture?D.texSubImage3D(Oe,ht,ae,_e,$e,wt,Pt,Et,Te,Gt,Pe.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(Oe,ht,ae,_e,$e,wt,Pt,Et,Te,Pe.data):D.texSubImage3D(Oe,ht,ae,_e,$e,wt,Pt,Et,Te,Gt,Pe):k.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ht,ae,_e,wt,Pt,Te,Gt,Pe.data):k.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ht,ae,_e,Pe.width,Pe.height,Te,Pe.data):D.texSubImage2D(D.TEXTURE_2D,ht,ae,_e,wt,Pt,Te,Gt,Pe);D.pixelStorei(D.UNPACK_ROW_LENGTH,ue),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ti),D.pixelStorei(D.UNPACK_SKIP_PIXELS,La),D.pixelStorei(D.UNPACK_SKIP_ROWS,ei),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Vr),ht===0&&G.generateMipmaps&&D.generateMipmap(Oe),_t.unbindTexture()},this.initRenderTarget=function(k){Rt.get(k).__webglFramebuffer===void 0&&Kt.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?Kt.setTextureCube(k,0):k.isData3DTexture?Kt.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?Kt.setTexture2DArray(k,0):Kt.setTexture2D(k,0),_t.unbindTexture()},this.resetState=function(){S=0,E=0,A=null,_t.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}const me=6378137,gr=2*Math.PI*me,_s=Math.PI/180,hn=n=>(n+180)/360,rn=n=>(1-Math.asinh(Math.tan(n*_s))/Math.PI)/2,ki=n=>n*360-180,An=n=>Math.atan(Math.sinh(Math.PI*(1-2*n)))/_s,zr=n=>gr*Math.cos(n*_s),Kn=n=>n-Math.round(n);function Me(n,t){const e=zr(n.lat);return[Kn(hn(t.lon)-hn(n.lon))*e,t.alt-n.alt,(rn(t.lat)-rn(n.lat))*e]}function le(n,t,e,i){let s=n.lon+t/(me*Math.cos(n.lat*_s))/_s;return s>180?s-=360:s<-180&&(s+=360),{lon:s,lat:Math.max(-85,Math.min(85,n.lat-i/me/_s)),alt:n.alt+e}}const rc=(n,t)=>Math.hypot(...Me(n,t)),Ye=(n,t)=>[n[3]*t[0]+n[0]*t[3]+n[1]*t[2]-n[2]*t[1],n[3]*t[1]-n[0]*t[2]+n[1]*t[3]+n[2]*t[0],n[3]*t[2]+n[0]*t[1]-n[1]*t[0]+n[2]*t[3],n[3]*t[3]-n[0]*t[0]-n[1]*t[1]-n[2]*t[2]],Ze=(n,t)=>{const e=Math.sin(t/2);return[n[0]*e,n[1]*e,n[2]*e,Math.cos(t/2)]},Ks=n=>{const t=Math.hypot(...n)||1;return[n[0]/t,n[1]/t,n[2]/t,n[3]/t]};function wa(n,t){const[e,i,s,a]=n,r=2*(i*t[2]-s*t[1]),o=2*(s*t[0]-e*t[2]),l=2*(e*t[1]-i*t[0]);return[t[0]+a*r+i*l-s*o,t[1]+a*o+s*r-e*l,t[2]+a*l+e*o-i*r]}const Ve=n=>wa(n,[0,0,-1]),Bn=n=>wa(n,[1,0,0]),As=n=>wa(n,[0,1,0]),zn=(n,t=0)=>Ye(Ze([0,1,0],-n*_s),Ze([1,0,0],t*_s)),Zs=n=>{const t=Ve(n);return(Math.atan2(t[0],-t[2])/_s+360)%360};function Rc(n,t,e){const i=n[0]*t[0]+n[1]*t[1]+n[2]*t[2]+n[3]*t[3]<0?-1:1;return Ks([n[0]+(t[0]*i-n[0])*e,n[1]+(t[1]*i-n[1])*e,n[2]+(t[2]*i-n[2])*e,n[3]+(t[3]*i-n[3])*e])}const ed=[{id:"stunt",name:"Stunt plane",what:"rolls in a second, turns in a street",wing:4.5,nose:4.3,tail:4.1,belly:1.6,room:0,high:2500,ceiling:6e3,start:78,arcade:{stall:28,slow:36,cruise:95,full:130,boost:250,pitch:1.25,roll:3.4,turn:.6},aero:{mass:870,area:10.7,span:8,chord:1.37,ix:950,iy:1250,iz:2050,cl0:.02,cla:5.1,stall:.35,soft:.04,cd0:.028,e:.75,mdd:.7,cdw:.05,brake:0,cma:-.55,cmq:-9,most:.4,gMax:9,gMin:-8,clb:-.02,clp:-.42,clr:.08,helix:.36,pMax:6.6,spin:1.25,cnb:.07,cnr:-.12,cnp:-.02,adverse:-.006,slip:.4,prop:.05,cyb:-.6,wire:!1,damper:!1,watts:224e3*.8,still:4600,lag:.35,fade:1.8,rated:0}},{id:"cessna",name:"Cessna 172",what:"slow, kind, sees everything",wing:5.5,nose:2.6,tail:5.6,belly:1.4,room:0,high:2500,ceiling:4200,start:58,arcade:{stall:20,slow:26,cruise:62,full:78,boost:120,pitch:.95,roll:1.9,turn:.55},aero:{mass:1043,area:16.2,span:10.9,chord:1.49,ix:1285,iy:1825,iz:2667,cl0:.31,cla:5.1,stall:.295,soft:.035,cd0:.031,e:.77,mdd:.6,cdw:.05,brake:0,cma:-.89,cmq:-12.4,most:.34,gMax:3.8,gMin:-1.5,clb:-.089,clp:-.47,clr:.096,helix:.105,pMax:1.6,spin:1.1,cnb:.065,cnr:-.099,cnp:-.03,adverse:-.012,slip:.22,prop:.035,cyb:-.31,wire:!1,damper:!1,watts:119300*.78,still:2500,lag:.4,fade:1.6,rated:0}},{id:"triplane",name:"Fokker triplane",what:"1917, three wings, turns on a coin",wing:3.6,nose:1.9,tail:3.9,belly:1.6,room:0,high:2500,ceiling:6300,start:44,arcade:{stall:16,slow:22,cruise:50,full:66,boost:100,pitch:1.35,roll:2.8,turn:.75},aero:{mass:586,area:18.7,span:7.2,chord:1,ix:520,iy:640,iz:950,cl0:.25,cla:4.2,stall:.3,soft:.05,cd0:.036,e:.72,mdd:.5,cdw:.05,brake:0,cma:-.45,cmq:-9,most:.34,gMax:6,gMin:-3,clb:-.03,clp:-.4,clr:.1,helix:.26,pMax:2.8,spin:1.3,cnb:.045,cnr:-.09,cnp:-.03,adverse:-.018,slip:.4,prop:.06,cyb:-.4,wire:!1,damper:!1,watts:82e3*.74,still:2100,lag:.3,fade:.9,rated:1800}},{id:"spitfire",name:"Spitfire",what:"1942, and the wing everyone knows",wing:5.6,nose:3.3,tail:6.2,belly:1.7,room:0,high:7e3,ceiling:12500,start:105,arcade:{stall:38,slow:48,cruise:115,full:150,boost:230,pitch:1.1,roll:2.6,turn:.6},aero:{mass:3400,area:22.5,span:11.2,chord:2,ix:9500,iy:11500,iz:18500,cl0:.15,cla:4.9,stall:.32,soft:.04,cd0:.0215,e:.85,mdd:.72,cdw:.06,brake:0,cma:-.45,cmq:-10,most:.36,gMax:8,gMin:-4,clb:-.06,clp:-.4,clr:.13,helix:.135,pMax:1.9,spin:1.2,cnb:.1,cnr:-.15,cnp:-.03,adverse:-.006,slip:.25,prop:.05,cyb:-.7,wire:!1,damper:!1,watts:1178e3*.8,still:15500,lag:.5,fade:.9,rated:2500}},{id:"warthog",name:"A-10 Warthog",what:"slow, low, and built round a gun",wing:8.8,nose:8.3,tail:8,belly:2.2,room:30,high:4e3,ceiling:13500,start:140,arcade:{stall:38,slow:50,cruise:115,full:155,boost:215,pitch:1.1,roll:2.2,turn:.6},aero:{mass:14500,area:47,span:17.5,chord:2.7,ix:11e4,iy:13e4,iz:225e3,cl0:.25,cla:4.9,stall:.33,soft:.04,cd0:.038,e:.8,mdd:.58,cdw:.07,brake:.09,cma:-.7,cmq:-14,most:.36,gMax:7.3,gMin:-3,clb:-.07,clp:-.45,clr:.14,helix:.11,pMax:2.2,spin:1,cnb:.11,cnr:-.2,cnp:-.03,adverse:0,slip:.18,prop:0,cyb:-.8,wire:!1,damper:!0,dry:80600,wet:80600,lag:2.2,fade:.78,rated:0}},{id:"hornet",name:"F/A-18 Hornet",what:"two engines, afterburners, no manners",wing:5.7,nose:9.2,tail:7.9,belly:1.9,room:90,high:12200,ceiling:17500,start:235,arcade:{stall:45,slow:62,cruise:210,full:440,boost:640,pitch:1.2,roll:3.6,turn:.6},aero:{mass:15e3,area:37.2,span:11.4,chord:3.51,ix:3e4,iy:195e3,iz:218e3,cl0:.05,cla:3.6,stall:.6,soft:.07,cd0:.0205,e:.8,mdd:.9,cdw:.0235,brake:.09,cma:-.7,cmq:-7,most:.56,gMax:10,gMin:-3,clb:-.05,clp:-.36,clr:.1,helix:.13,pMax:3.9,spin:.7,cnb:.14,cnr:-.35,cnp:-.02,adverse:0,slip:.16,prop:0,cyb:-.95,wire:!0,damper:!0,dry:97900,wet:157e3,dash:.6,lag:1.1,fade:.8,rated:0}},{id:"raptor",name:"F-22 Raptor",what:"points where it likes and is there first",wing:6.8,nose:9.9,tail:9.1,belly:2.1,room:90,high:15200,ceiling:2e4,start:245,arcade:{stall:44,slow:60,cruise:230,full:500,boost:740,pitch:1.35,roll:3.8,turn:.66},aero:{mass:25500,area:78,span:13.56,chord:6.4,ix:62e3,iy:26e4,iz:31e4,cl0:.02,cla:3.5,stall:.72,soft:.09,cd0:.0145,e:.82,mdd:.92,cdw:.0155,brake:.07,cma:-.55,cmq:-5,most:.68,gMax:9.5,gMin:-3,clb:-.05,clp:-.34,clr:.1,helix:.12,pMax:4,spin:.55,cnb:.14,cnr:-.35,cnp:-.02,adverse:0,slip:.16,prop:0,cyb:-.9,wire:!0,damper:!0,dry:232e3,wet:312e3,dash:.75,lag:.9,fade:.7,rated:0}},{id:"lightning",name:"F-35 Lightning",what:"one enormous engine and a great deal of software",wing:5.4,nose:8.3,tail:7.5,belly:2,room:70,high:12200,ceiling:17e3,start:235,arcade:{stall:46,slow:64,cruise:200,full:400,boost:560,pitch:1.15,roll:3.3,turn:.58},aero:{mass:18e3,area:42.7,span:10.67,chord:4.6,ix:36e3,iy:17e4,iz:195e3,cl0:.04,cla:3.5,stall:.6,soft:.07,cd0:.021,e:.8,mdd:.9,cdw:.03,brake:.07,cma:-.65,cmq:-6,most:.56,gMax:9,gMin:-3,clb:-.05,clp:-.36,clr:.1,helix:.12,pMax:3.7,spin:.7,cnb:.14,cnr:-.35,cnp:-.02,adverse:0,slip:.16,prop:0,cyb:-.95,wire:!0,damper:!0,dry:125e3,wet:191e3,dash:.5,lag:1.2,fade:.83,rated:0}},{id:"felon",name:"Su-57 Felon",what:"very wide, very flat, dances",wing:7.05,nose:10.6,tail:9.6,belly:2.1,room:90,high:14e3,ceiling:19700,start:240,arcade:{stall:42,slow:58,cruise:220,full:470,boost:700,pitch:1.4,roll:3.5,turn:.68},aero:{mass:23500,area:78.8,span:14.1,chord:6.6,ix:75e3,iy:27e4,iz:335e3,cl0:.02,cla:3.5,stall:.78,soft:.1,cd0:.0155,e:.8,mdd:.91,cdw:.0165,brake:.07,cma:-.5,cmq:-4.8,most:.74,gMax:9.5,gMin:-3,clb:-.05,clp:-.34,clr:.1,helix:.11,pMax:3.8,spin:.5,cnb:.12,cnr:-.32,cnp:-.02,adverse:0,slip:.18,prop:0,cyb:-.9,wire:!0,damper:!0,dry:176e3,wet:284e3,dash:.7,lag:1,fade:.72,rated:0}},{id:"blackbird",name:"SR-71 Blackbird",what:"three times the speed of sound, sixteen miles up",wing:8.5,nose:19,tail:13.7,belly:2.3,room:900,high:24400,ceiling:26e3,start:300,arcade:{stall:70,slow:110,cruise:380,full:720,boost:1150,pitch:.75,roll:1.9,turn:.38},aero:{mass:5e4,area:167,span:16.9,chord:11.5,ix:33e4,iy:22e5,iz:245e4,cl0:.02,cla:2.5,stall:.42,soft:.06,cd0:.0105,e:.85,mdd:.93,cdw:.02,sleek:.95,brake:0,cma:-.32,cmq:-2.6,most:.33,gMax:3.5,gMin:-1,clb:-.05,clp:-.24,clr:.08,helix:.055,pMax:1.5,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!0,damper:!0,dry:212e3,wet:302e3,dash:.6,ram:.52,swallow:3.2,lag:1.6,fade:.87,rated:0}},{id:"darkstar",name:"Darkstar",what:"Mach 10. It was only ever in a film",wing:6.1,nose:12.3,tail:9,belly:2.2,room:1200,high:32e3,ceiling:37e3,start:320,arcade:{stall:80,slow:130,cruise:520,full:1300,boost:2600,pitch:.8,roll:2.2,turn:.36},aero:{mass:32e3,area:112,span:12.2,chord:12,ix:13e4,iy:85e4,iz:95e4,cl0:.02,cla:2.3,stall:.42,soft:.06,cd0:.0085,e:.8,mdd:.95,cdw:.017,sleek:1,brake:0,cma:-.3,cmq:-2.6,most:.33,gMax:6,gMin:-2,clb:-.05,clp:-.24,clr:.08,helix:.07,pMax:1.8,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!0,damper:!0,dry:2e5,wet:33e4,dash:.6,ram:.16,swallow:10,lag:1.4,fade:.6,rated:0}},{id:"x15",name:"X-15",what:"a rocket with a seat. Eighty-five seconds, then you glide",wing:3.4,nose:8.4,tail:7.1,belly:1.5,room:300,high:13700,ceiling:24e3,dropped:!0,start:260,arcade:{stall:95,slow:130,cruise:260,full:420,boost:2100,pitch:.95,roll:2.6,turn:.4},aero:{mass:6800,area:18.6,span:6.8,chord:3.13,ix:4950,iy:108e3,iz:111e3,cl0:0,cla:3.3,stall:.46,soft:.06,cd0:.055,e:.6,mdd:.9,cdw:.04,sleek:.9,brake:.09,cma:-.8,cmq:-10,most:.44,gMax:7.3,gMin:-3,clb:-.03,clp:-.3,clr:.05,helix:.05,pMax:2.6,spin:.7,cnb:.35,cnr:-.6,cnp:-.02,adverse:0,slip:.08,prop:0,cyb:-1.2,wire:!1,damper:!0,lag:.5,fade:1,rated:0,rocket:{push:262e3,mouth:.37,secs:85,fuel:8165,least:.3,most:4.5},jets:.5}},{id:"shuttle",name:"Space Shuttle",what:"the orbiter, with tanks it never had. Comes home like a brick",wing:11.9,nose:18.6,tail:18.7,belly:4,room:500,high:16e3,ceiling:24e3,dropped:!0,start:330,arcade:{stall:95,slow:130,cruise:260,full:450,boost:7850,pitch:.6,roll:1.3,turn:.33},aero:{mass:99e3,area:249.9,span:23.8,chord:12.06,ix:123e4,iy:94e5,iz:98e5,cl0:-.02,cla:2.6,stall:.74,soft:.07,cd0:.056,e:.75,mdd:.88,cdw:.045,sleek:.8,brake:.06,cma:-.35,cmq:-5.8,most:.68,gMax:2.5,gMin:-1,clb:-.05,clp:-.28,clr:.08,helix:.055,pMax:.9,spin:.5,cnb:.1,cnr:-.3,cnp:-.02,adverse:0,slip:.08,prop:0,cyb:-.8,wire:!0,damper:!0,lag:.8,fade:1,rated:0,rocket:{push:684e4,mouth:12.4,secs:480,fuel:7e4,least:.6,most:3},jets:.35}},{id:"skylon",name:"Skylon",what:"breathes air to Mach 5, then stops needing it",wing:12.7,nose:44,tail:39,belly:5,room:800,high:2e4,ceiling:27500,start:260,arcade:{stall:85,slow:120,cruise:320,full:700,boost:7850,pitch:.55,roll:1.2,turn:.32},aero:{mass:68e3,area:354,span:25.4,chord:14,ix:26e5,iy:65e6,iz:66e6,cl0:0,cla:2.6,stall:.5,soft:.06,cd0:.0165,e:.75,mdd:.93,cdw:.02,sleek:1,brake:0,cma:-.7,cmq:-9,most:.42,gMax:3,gMin:-1,clb:-.05,clp:-.3,clr:.08,helix:.055,pMax:.8,spin:.6,cnb:.2,cnr:-.6,cnp:-.02,adverse:0,slip:.08,prop:0,cyb:-.8,wire:!0,damper:!0,dry:12e5,wet:27e5,dash:0,ram:.09,swallow:5.2,lag:1.4,fade:.75,rated:0,rocket:{push:39e5,mouth:7,secs:235,fuel:2e5,least:.5,most:3},jets:.35}},{id:"concorde",name:"Concorde",what:"lunch over the Atlantic at Mach 2",wing:12.8,nose:33,tail:28.6,belly:4.4,room:600,high:16500,ceiling:18500,start:200,arcade:{stall:72,slow:95,cruise:220,full:360,boost:650,pitch:.55,roll:1,turn:.33},aero:{mass:12e4,area:358,span:25.6,chord:18,ix:19e5,iy:135e5,iz:15e6,cl0:0,cla:2.3,stall:.42,soft:.06,cd0:.0105,e:.8,mdd:.94,cdw:.0165,sleek:1.5,brake:0,cma:-.3,cmq:-2.4,most:.34,gMax:2.5,gMin:-.5,clb:-.05,clp:-.22,clr:.08,helix:.05,pMax:.8,spin:.7,cnb:.09,cnr:-.25,cnp:-.02,adverse:0,slip:.1,prop:0,cyb:-.6,wire:!1,damper:!0,dry:557e3,wet:677e3,ram:.36,swallow:2.05,lag:2,fade:.78,rated:0}},{id:"jumbo",name:"Boeing 747",what:"250 tonnes. Think well ahead",wing:32.2,nose:33,tail:37,belly:4.6,room:420,high:10700,ceiling:13800,start:135,arcade:{stall:52,slow:70,cruise:130,full:190,boost:260,pitch:.5,roll:.85,turn:.32},aero:{mass:25e4,area:525,span:64.4,chord:8.32,ix:23e6,iy:42e6,iz:63e6,cl0:.21,cla:4.6,stall:.33,soft:.035,cd0:.0175,e:.8,mdd:.86,cdw:.05,brake:.04,cma:-1,cmq:-21,most:.35,gMax:2.5,gMin:-.5,clb:-.13,clp:-.4,clr:.13,helix:.085,pMax:.42,spin:.9,cnb:.15,cnr:-.25,cnp:-.03,adverse:0,slip:.14,prop:0,cyb:-.95,wire:!1,damper:!0,dry:1104e3,wet:1104e3,lag:2.8,fade:.8,rated:0}},{id:"paper",name:"Paper plane",what:"one sheet, five folds, somebody very large",wing:4,nose:5.2,tail:4.8,belly:1.2,room:0,high:3e3,ceiling:9e3,start:34,arcade:{stall:12,slow:17,cruise:46,full:64,boost:120,pitch:1.25,roll:3,turn:.72},aero:{mass:200,area:27,span:8,chord:6,ix:170,iy:520,iz:650,cl0:.02,cla:2.5,stall:.5,soft:.09,cd0:.02,e:.75,mdd:.6,cdw:.1,brake:0,cma:-.2,cmq:-2.2,most:.5,gMax:5,gMin:-3,clb:-.05,clp:-.24,clr:.08,helix:.3,pMax:3.4,spin:.9,cnb:.07,cnr:-.14,cnp:-.02,adverse:0,slip:.3,prop:0,cyb:-.5,wire:!1,damper:!1,dry:640,wet:640,lag:.4,fade:.9,rated:0}}],Zo=ed[0],ns=n=>ed.find(t=>t.id===n)??Zo,zo=9.81,Hf=[[0,-.0065],[11e3,0],[2e4,.001],[32e3,.0028],[47e3,0],[51e3,-.0028],[71e3,-.002],[86e3,0]],Wl=[];{let n=288.15,t=101325;Hf.forEach(([e,i],s)=>{Wl.push({h:e,l:i,t:n,p:t});const a=(Hf[s+1]?.[0]??e)-e;t*=i?(1+i*a/n)**(-zo/(287.05*i)):Math.exp(-zo*a/(287.05*n)),n+=i*a})}function tn(n){const t=Math.max(-500,Math.min(4e5,n));let e=0;for(;e+1<Wl.length&&t>=Wl[e+1].h;)e++;const i=Wl[e],s=t-i.h,a=i.t+i.l*s,r=i.p*(i.l?(a/i.t)**(-zo/(287.05*i.l)):Math.exp(e===7?-s/5900:-zo*s/(287.05*a)));return{rho:r/(287.05*a),sound:Math.sqrt(1.4*287.05*a),p:r}}const nd=(n,t,e)=>t*e*e/1.4+.5*t*n*n,Jo=(n,t)=>zo*(me/(me+n))**2-t*t/(me+n),Nn=.8,Z0=5500,oc=9500,Th=[8e3,14e3],id=()=>({lit:1,out:!1,burn:0,fuel:1,dry:!1}),Jm=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-.016666666666666666/i));function Qm(n,t,e){t<Z0?n.out=!0:t>oc*1.2&&(n.out=!1),n.lit=Jm(n.lit,n.out?0:1,e,n.out?.4:1.6)}const $M=120;function t1(n,t,e,i,s=1){n.fuel<=0&&(n.dry=!0),n.dry&&(!e&&n.fuel>.1||n.fuel>=1)&&(n.dry=!1);const a=e>0&&!n.dry&&s>0;n.burn=Jm(n.burn,a?t.least+(1-t.least)*Math.min(1,e):0,i,.25),!a&&n.burn<.004&&(n.burn=0),n.fuel=a?Math.max(0,n.fuel-n.burn*i/t.secs):n.burn>.05?n.fuel:Math.min(1,n.fuel+i/$M)}function XM(n,t,e,i,s,a){if(!n.rocket)return 0;if(!n.wet)return t<.1?0:t;const r=a?1.15:1;return t>Nn&&(nd(e,i,s)<YM*r||e/s>(n.swallow??1.75)/r)?(t-Nn)/(1-Nn):0}const YM=15e3,lc=(n,t,e)=>Math.max(0,Math.min(1,(4e5-n-(t>0?t*t/2/Math.max(2.5,Jo(n,e)):0))/8e4))*Math.max(0,Math.min(1,(7950-e)/120)),J0=22,Ne=60,pe=1/Ne,Oo=9.81,jM={pitch:0,roll:0,yaw:0,throttle:.6,boost:!1,brake:!1},KM=Zo.arcade,ZM=.5,JM=1.25,Gf=.93,QM=.6,Vf=15,t_=5,e1=(n,t,e=KM.cruise)=>{const i=Ve(t);return{at:{...n},q:[...t],v:[i[0]*e,i[1]*e,i[2]*e],w:[0,0,0],down:!1,tick:0}},ea=n=>Math.hypot(...n.v),Ah=.8,e_=1.08,Rh=[.94,1.08],n_=2500,i_=7,s_=4.4;function a_(n,t,e,i,s){const a=i.aero.rocket,r=n.at.alt;if(!a&&r<i.ceiling*Ah&&(n.hold!==void 0&&n.hold<1&&(n.hold=1),!n.e||n.e.lit>.999&&!n.e.out))return null;const o=e.ground(n.at.lon,n.at.lat),l=Math.max(0,(o>-1/0?o:0)+n_-i.ceiling);n.over=n.over===void 0?l:n.over+(l-n.over)*(1-Math.exp(-pe/10));const c=i.ceiling+n.over,h=n.e??=id(),u=tn(r).rho/tn(c).rho,d=Math.max(0,Math.min(1,(r/c-Ah)/(e_-Ah))),f=d*d*(3-2*d),g=u*(s/i.arcade.full)**2,v=1-f*(1-Math.min(1,g));n.hold=v,i.aero.wet&&Qm(h,r>c*1.2?0:r<c?oc*2:oc,pe),a&&t1(h,a,t.boost?1:0,pe,lc(r,n.v[1],Math.hypot(n.v[0],n.v[2])));const m=Math.max(0,Math.min(1,(Rh[1]-r/c)/(Rh[1]-Rh[0])))*h.lit;return{hold:v,high:d>0,bends:f>0?g*i_*Oo/(f*f):1/0,engine:m,drag:a?Math.min(1,u):Math.max(.25,Math.min(1,u)),rocket:a&&h.burn?Math.min(a.most*Oo,h.burn*a.push/(i.aero.mass+a.fuel*h.fuel))*lc(r,n.v[1],Math.hypot(n.v[0],n.v[2])):0}}function r_(n,t,e,i=Zo){const s=i.arcade,a=i.arcade.pitch,r=i.arcade.roll,o=i.arcade.turn;if(n.tick++,n.down)return[];const l=[];let c=ea(n),h=Ve(n.q);const u=As(n.q),d=Bn(n.q),f=a_(n,t,e,i,c),g=f?f.hold:1,v=i.aero.jets??0,m=Math.max(.15,Math.min(1,(c-s.slow/3)/(s.slow*(2/3))))*(g<1?Math.max(v?.35:.2,g):1),p=Math.atan2(-d[1],u[1]);let M;const x=Math.abs(t.roll)>((n.spin??0)>.5?QM:Gf);x?M=Math.sign(t.roll)*r:Math.abs(p)<2&&Math.abs(h[1])<.94?M=Math.max(-r*.7647,Math.min(r*.7647,(t.roll*JM/Gf*(1-(n.spin??0))-p)*(t.roll?3.2:2.6))):M=t.roll*r;const y=[t.pitch*a,M,t.yaw*ZM],w=1-Math.exp(-pe*9);for(let T=0;T<3;T++)n.w[T]+=(y[T]*m-n.w[T])*w;if(g<1&&!v&&(n.w[1]+=Math.sin(n.tick/41)*1.1*g*(1-g)*pe*9),n.q=Ye(n.q,Ye(Ye(Ze([1,0,0],n.w[0]*pe),Ze([0,0,1],-n.w[1]*pe)),Ze([0,1,0],-n.w[2]*pe))),n.spin=(n.spin??0)+((x?1:0)-(n.spin??0))*(x?.35:1-Math.exp(-pe*2)),n.q=Ks(Ye(Ze([0,1,0],d[1]*o*(1-n.spin)*m*g*pe*Math.sqrt(Math.max(0,1-h[1]*h[1]))),n.q)),c<s.stall){h=Ve(n.q);const T=Math.hypot(h[0],h[2]);T>.05&&(n.q=Ks(Ye(Ze([h[2]/T,0,-h[0]/T],(s.stall-c)/s.stall*1.4*pe*T),n.q)))}h=Ve(n.q);const S=s.slow+(s.full-s.slow)*t.throttle,E=t.brake?s.stall*.93:t.boost&&!i.aero.rocket?s.boost:S;if(f)return o_(n,t,i,f,c,h,E,m),Q0(n,le(n.at,n.v[0]*pe,n.v[1]*pe,n.v[2]*pe),e,i,l,!1)||tu(n,e,i,l,!1),l;c=Math.max(4,c+((E-c)*(t.brake?.9:t.boost?.55:.32)-Oo*h[1])*pe);const A=1-Math.exp(-pe*5*m);let b=[n.v[0]/c,n.v[1]/c,n.v[2]/c];b=[b[0]+(h[0]-b[0])*A,b[1]+(h[1]-b[1])*A,b[2]+(h[2]-b[2])*A];const _=Math.hypot(...b)||1;return n.v=[b[0]/_*c,b[1]/_*c,b[2]/_*c],Q0(n,le(n.at,n.v[0]*pe,n.v[1]*pe,n.v[2]*pe),e,i,l,!1)||tu(n,e,i,l,!1),l}function o_(n,t,e,i,s,a,r,o){const l=i.hold,c=e.aero.jets??0,h=e.aero.rocket?e.aero.wet?r:r*Math.min(4,Math.sqrt(tn(0).rho/tn(n.at.alt).rho)):e.arcade.slow+(r-e.arcade.slow)*i.engine,u=t.brake?.9:t.boost&&!e.aero.rocket?.55:.32;let d=(h-s)*u;d*=d>0?i.engine:e.aero.rocket||t.brake?i.drag:i.drag*(.06+.94*i.engine),e.aero.rocket&&(d=Math.max(-J0*1.5-.03*Math.max(0,-n.v[1]),d)*(d<0?1-.9*(n.e?.burn??0):1)),e.aero.rocket&&!e.aero.wet&&(d=Math.min(d,0)-Oo/s_*i.drag*(1-(n.e?.burn??0)));const f=Jo(n.at.alt,Math.hypot(n.v[0],n.v[2])),g=Math.max(4,s),v=1-Math.exp(-pe*5*o*l),m=Math.max(4,s+(d-Oo*a[1]*l)*pe);let p=[n.v[0]/g,n.v[1]/g,n.v[2]/g];const M=Math.min(v,i.bends*pe/Math.max(1,Math.hypot(a[0]-p[0],a[1]-p[1],a[2]-p[2])*g));p=[p[0]+(a[0]-p[0])*M,p[1]+(a[1]-p[1])*M,p[2]+(a[2]-p[2])*M];const x=Math.hypot(...p)||1,y=i.rocket*Math.max(0,Math.min(1,(e.arcade.boost-s)/(e.arcade.boost*.04)))*pe,w=Math.hypot(n.v[0],n.v[2]),S=1-n.v[1]/(me+n.at.alt)*pe-(t.brake&&c?J0*Math.min(1,w/400)*(1-l)*pe/Math.max(1,w):0);n.v=[(p[0]/x*m+a[0]*y)*S,p[1]/x*m+a[1]*y-f*(1-l)*pe,(p[2]/x*m+a[2]*y)*S];const E=ea(n)||1,A=[n.v[0]/E,n.v[1]/E,n.v[2]/E],b=[a[1]*A[2]-a[2]*A[1],a[2]*A[0]-a[0]*A[2],a[0]*A[1]-a[1]*A[0]],_=Math.hypot(...b),T=Math.atan2(_,a[0]*A[0]+a[1]*A[1]+a[2]*A[2])*(c?4*l*(1-l):.7*(1-l))*pe;if(_>1e-4&&(n.q=Ks(Ye(Ze([b[0]/_,b[1]/_,b[2]/_],T),n.q))),!t.pitch&&i.high&&!e.aero.rocket&&a[1]<0&&l>.5){const C=Math.hypot(a[0],a[2]);C>.1&&(n.q=Ks(Ye(Ze([-a[2]/C,0,a[0]/C],Math.min(.3,-a[1])*(l-.5)*2*Math.min(1,(1-l)*20)*pe),n.q)))}}function Q0(n,t,e,i,s,a){const r=e.ground(n.at.lon,n.at.lat),o=e.ground(t.lon,t.lat),l=Ve(n.q);if(n.at=t,!(o>-1/0&&t.alt<o+i.belly))return!1;const c=r>-1/0?(o-r)/pe:0,h=c-n.v[1],u=Math.hypot(l[0],l[2])||1,d=Bn(n.q),f=As(n.q);return h>(a?t_:Vf)||a&&(f[1]<.8||c>12)?(n.down=!0,n.at.alt=Math.max(t.alt,o),s.push({type:"crash",into:"ground"}),!0):(n.at.alt=o+i.belly,n.v[1]=Math.max(n.v[1],Math.min(c,Vf)),a?(n.v[0]*=.9996,n.v[2]*=.9996,n.w[1]=-Math.atan2(-d[1],f[1])*4,l[1]<0&&(n.w[0]=Math.max(n.w[0],0),n.q=Ks(Ye(Ze([-l[2]/u,0,l[0]/u],Math.min(1.2*pe,-l[1])),n.q)))):(n.v[0]*=.998,n.v[2]*=.998,l[1]<.02&&(n.q=Ks(Ye(Ze([-l[2]/u,0,l[0]/u],1.2*pe),n.q)))),s.push({type:"skim"}),!1)}function tu(n,t,e,i,s){const a=t.strike?.(n.at,Bn(n.q),Ve(n.q));if(a){if(a.kind==="landmark"){n.down=!0,i.push({type:"crash",into:"landmark",name:a.name});return}if(i.push({type:"smash",strike:a}),s){n.down=!0,i.push({type:"crash",into:"building"});return}for(let r=0;r<3;r++)n.v[r]*=.93;n.w[1]+=(n.tick&1?1:-1)*e.arcade.roll*(.7/3.4)}}const l_=1e5,c_=8e4;function h_(n,t){const e=t.aero,i=n.e,s=n.at.alt;return e.rocket?i?.dry?{text:`Tanks empty: ${e.wet&&!i.out?"on the jets":"glide"}`,bad:!1}:null:i?.out&&e.wet?{text:"Flame-out: go lower",bad:!0}:n.real?s>t.ceiling*1.02||s>t.ceiling*.75&&n.real.aoa>e.stall*.68?{text:"Thin air",bad:!1}:null:(n.hold??1)<.72?{text:"Thin air",bad:!1}:null}function u_(n,t){const e=n.real,i=t.aero;if(!e||!(e.stalled>.35||e.aoa>i.stall*.88))return!1;const{rho:s}=tn(n.at.alt),a=ea(n);return s>.002||.5*s*a*a*i.area>i.mass*.98}const d_=n=>Math.min(1,(tn(n).rho/.0147)**.4),f_=n=>Math.max(0,Math.min(1,1-(tn(n).p/101325)**.25)),p_=n=>{const t=ea(n);return t<900?0:Math.max(0,Math.min(1,(Math.sqrt(tn(n.at.alt).rho)*t**3-4e8)/16e8))},n1=9.81,eu=4,Ke=1/Ne/eu,Le=(n,t,e)=>Math.max(t,Math.min(e,n)),sd=(n,t)=>1/(1+Math.exp((n.stall-Math.abs(t))/n.soft*2.2));function Cc(n,t){if(t<=1)return n.cla;const e=n.cla*Math.sqrt(t*t-1)/4;return n.cla/(1+e**4)**.25}const ad=n=>1.4*Le((n-3)/5,0,1);function _o(n,t,e){const i=Cc(n,e),s=ad(e),a=t-n.cl0;return s?Math.sign(a)*(Math.sqrt(i*i+4*s*Math.abs(a))-i)/(2*s):a/i}const m_=(n,t,e=0)=>{const i=sd(n,t);return(1-i)*(n.cl0+Cc(n,e)*t+ad(e)*t*Math.abs(t))+i*1.8*Math.sin(t)*Math.cos(t)},g_=.7;function rd(n,t,e=0){const i=sd(n,t),s=Cc(n,e),a=n.cl0+s*t,r=1/(Math.PI*n.e*(n.span*n.span/n.area)),o=r+Math.max(0,g_/s-r)*Le((e-1)/.6,0,1),l=Le((e-n.mdd)/.16,0,1);return n.cd0+(1-i)*(o*a*a+ad(e)*Math.abs(t)**3)+i*1.8*Math.sin(t)**2+n.cdw*l*l*(3-2*l)*(e>1.2?(1.2/e)**(n.sleek??1):1)}const Ch=tn(11e3).rho,Wf=.117;function cc(n,t,e,i,s){if(n.watts){const m=Math.min(1,i/tn(n.rated).rho),p=n.rated?m**n.fade:Math.max(0,m-Wf)/(1-Wf),M=n.watts/n.still;return t*(n.rated?p:p**n.fade)*n.watts/(Math.max(0,e)**4+M**4)**.25}if(!n.dry)return 0;const a=Math.min(1,i/tn(n.rated).rho)**n.fade*Math.min(1,i/Ch)**Math.max(0,1-n.fade),r=nd(e,i,s),o=Le((r-Z0)/(oc-Z0),0,1),l=e/s,c=n.dry,h=n.wet,u=h>c,d=Le((r-Th[0])/(Th[1]-Th[0]),0,1),f=1+(n.dash??0)*(n.ram?1:Math.min(1,i/Ch)**1.5)*Le((l-.6)/.3,0,1)*Le((t-Nn)/(1-Nn),0,1),g=o*f*(u?t<=Nn?t/Nn*c:c+(t-Nn)/(1-Nn)*(h-c)*d:t*c);if(n.ram)return g*a*(1+n.ram*Math.min(1,Ch/i)**.3*Math.min(l,n.swallow)**2)*(1-Le((l-n.swallow)/.25,0,.9));const v=Math.min(l,2.05);return g*a*(u?(1-.25*v+.22*v*v)*(1-Le((l-1.75)/.3,0,.9)):Math.max(.35,1-.75*l+.25*l*l))}const od=(n,t=1)=>n.mass+(n.rocket?.fuel??0)*t,v_=(n,t,e,i)=>n.rocket&&t?Math.min(t*(n.rocket.push-n.rocket.mouth*i),n.rocket.most*n1*od(n,e)):0;function i1(n,t,e){const i=n.aero,{rho:s,sound:a}=tn(t),r=.5*s*e*e*i.area,o=Le(_o(i,od(i)*Jo(t,e)/r,e/a),-.1,i.stall*.85),l=r*rd(i,o,e/a);if(!i.wet&&!i.watts)return{aoa:o,throttle:1};let c=0,h=1;for(let u=0;u<24;u++){const d=(c+h)/2;cc(i,d,e,s,a)<l?c=d:h=d}return{aoa:o,throttle:h}}function hc(n,t){const e=n.aero,{rho:i,sound:s}=tn(t);let a=0;for(let r=20;r<3600;r+=r<1e3?1:5){const o=.5*i*r*r*e.area,l=_o(e,e.mass*Jo(t,r)/o,r/s);l<e.stall*.9&&cc(e,1,r,i,s)>=o*rd(e,l,r/s)&&(a=r)}return a}const x_=(n,t)=>t<2e3||!n.aero.wet&&!n.aero.watts?n.start:Math.max(n.start*.9,Math.min(hc(n,t)*.93,n.start*Math.sqrt(tn(0).rho/tn(t).rho)));function s1(n,t,e,i=n.start){const s=Ve(e),a=i1(n,t.alt,i);return{at:{...t},q:Ye(e,Ze([1,0,0],a.aoa)),v:[s[0]*i,s[1]*i,s[2]*i],w:[0,0,0],down:!1,tick:0,e:id(),real:{power:a.throttle,trim:a.aoa,feet:0,s:[0,0,0],g:1,aoa:a.aoa,slip:0,mach:i/tn(t.alt).sound,stalled:0}}}const y_=.12,w_=2;function M_(n,t,e,i=Zo){if(n.tick++,n.down)return[];const s=i.aero,a=n.real??=s1(i,n.at,n.q).real,r=n.e??=id(),o=Le(t.throttle,0,1);a.power+=(o-a.power)*(1-Math.exp(-1/Ne/s.lag));const l=1-Math.exp(-1/Ne/.09);a.s[0]+=(Le(t.pitch,-1,1)-a.s[0])*l,a.s[1]+=(Le(t.roll,-1,1)-a.s[1])*l,a.s[2]+=(Le(t.yaw,-1,1)-a.s[2])*l;const{rho:c,sound:h,p:u}=tn(n.at.alt),d=s.span/2,f=Math.hypot(...n.v),g=Jo(n.at.alt,Math.hypot(n.v[0],n.v[2])),v=od(s,r.fuel),m=v*Math.max(.02,g);s.wet&&Qm(r,nd(f,c,h),1/Ne),s.rocket&&t1(r,s.rocket,XM(s,a.power,f,c,h,r.burn>0),1/Ne,lc(n.at.alt,n.v[1],Math.hypot(n.v[0],n.v[2])));const p=v_(s,r.burn,r.fuel,u)*(r.burn?lc(n.at.alt,n.v[1],Math.hypot(n.v[0],n.v[2])):1),M=Cc(s,f/h),x=s.jets?Le(1-.5*c*f*f/1500,0,1):0;let y=0;const w=t.pitch===0,S=Math.abs(t.pitch)<=.02;s.prop&&!a.feet&&(a.feet=cc(s,a.power,Math.hypot(...n.v),c,h)/(.5*c*Math.max(400,n.v[0]**2+n.v[1]**2+n.v[2]**2)*s.area));for(let b=0;b<eu;b++){const _=Ve(n.q),T=Bn(n.q),C=As(n.q),I=Ft=>n.v[0]*Ft[0]+n.v[1]*Ft[1]+n.v[2]*Ft[2],U=I(_),H=I(T),F=-I(C),N=Math.max(6,Math.hypot(...n.v)),z=Math.atan2(F,U),X=Math.asin(Le(H/N,-1,1)),J=N/h,Q=.5*c*N*N,it=Q*s.area,nt=sd(s,z),[ut,mt,Y]=n.w,Z=d/N,dt=Le(Math.abs(mt)/(.35*Math.min(s.pMax,s.helix/Z)),0,1),Lt=T[1]*T[1]+C[1]*C[1],Mt=C[1]/(Math.sqrt(Lt)||1),Yt=Le((Mt-.3)/.25,0,1),Ee=C[1]+(1-dt)*(Mt>.3?Yt*T[1]*T[1]/C[1]:0);a.trim+=(Le(_o(s,Ee*m/it,J),-s.stall*.7,s.stall*.85)-a.trim)*(1-Math.exp(-Ke/.07));const D=Math.max(a.trim+.02,Math.min(s.most,_o(s,s.gMax*m/it,J))),ce=Math.min(a.trim-.02,Math.max(-s.stall*.8,_o(s,s.gMin*m/it,J)));let St=w?a.trim:a.s[0]>0?a.trim+(D-a.trim)*a.s[0]:a.trim+(a.trim-ce)*a.s[0];const At=[n.v[0]/N,n.v[1]/N,n.v[2]/N],_t=w?1:1-Math.min(1,Math.abs(a.s[0])*25);let we=0;if(!a.to||!S){a.go=ut;const Ft=Math.cos(a.trim),Ht=Math.sin(a.trim);a.to=[_[0]*Ft-C[0]*Ht,_[1]*Ft-C[1]*Ht,_[2]*Ft-C[2]*Ht]}else{const Ft=(a.go??0)*Ke,Ht=a.to;a.go=w?(a.go??0)*Math.exp(-Ke/y_):0;const Qn=Ht;if(Math.abs(Ft)>1e-7){const Ni=Ht[0]*_[0]+Ht[1]*_[1]+Ht[2]*_[2],ss=Ht[0]*C[0]+Ht[1]*C[1]+Ht[2]*C[2];a.to=[Ht[0]+(C[0]*Ni-_[0]*ss)*Ft,Ht[1]+(C[1]*Ni-_[1]*ss)*Ft,Ht[2]+(C[2]*Ni-_[2]*ss)*Ft];const as=Math.hypot(...a.to);a.to=[a.to[0]/as,a.to[1]/as,a.to[2]/as]}const qe=a.to,il=Math.hypot(qe[0],qe[2]),is=Math.hypot(At[0],At[2]);if(il>.03&&is>.03){const Ni=Math.atan2(qe[2]*At[0]-qe[0]*At[2],qe[0]*At[0]+qe[2]*At[2])*(1-dt)*(1-Math.exp(-Ke*12)),ss=Math.cos(Ni),as=Math.sin(Ni);a.to=[qe[0]*ss+qe[2]*as,qe[1],qe[2]*ss-qe[0]*as]}w&&(we=w_*(ut-((a.to[0]-Qn[0])*C[0]+(a.to[1]-Qn[1])*C[1]+(a.to[2]-Qn[2])*C[2])/Ke)/Math.max(.3,Math.sqrt(-s.cma*it*s.chord/s.iy)))}const Rt=(a.to[0]-At[0])*C[0]+(a.to[1]-At[1])*C[1]+(a.to[2]-At[2])*C[2]-we,Kt=Le(St+Rt*_t,Math.max(ce,-s.stall*.8),Math.min(D,s.stall*.9));if(_t>0){if(_t===1&&Math.abs(St+Rt-Kt)>.01){const Ft=1-Math.exp(-Ke*.25);a.to=[a.to[0]+(At[0]-a.to[0])*Ft,a.to[1]+(At[1]-a.to[1])*Ft,a.to[2]+(At[2]-a.to[2])*Ft]}St=Kt}w&&(a.s[0]=Le(St>a.trim?(St-a.trim)/(D-a.trim):(St-a.trim)/(a.trim-ce),-1,1));const en=(s.cl0+M*St)*it/m-1,ze=s.cmq*s.chord/(2*N)*en*g/N/s.cma,P=m_(s,z,J),R=rd(s,z,J)+(t.brake?s.brake:0)+.6*Math.sin(X)**2,q=cc(s,a.power,U,c,h)*(s.wet?r.lit:1)+p;a.feet+=(q/it-a.feet)*(1-Math.exp(-Ke/2.5));const et=Math.cos(z),at=Math.sin(z),tt=it*(P*at-R*et)+q,Ut=it*s.cyb*Math.sin(X),ft=it*(P*et+R*at);y+=ft/(v*n1)/eu;for(let Ft=0;Ft<3;Ft++)n.v[Ft]+=(tt*_[Ft]+Ut*T[Ft]+ft*C[Ft])/v*Ke;n.v[1]-=g*Ke;const kt=1-n.v[1]/(me+n.at.alt)*Ke-(x&&t.brake?J0*x*Math.min(1,N/400)*Ke/N:0);n.v[0]*=kt,n.v[2]*=kt;const It=s.chord/(2*N),lt=1-.75*nt,yt=Math.min(s.helix,s.pMax*Z),Bt=.7*Math.sqrt(-s.cma*it*s.chord*s.iy)*(1-nt),Dt=it*s.chord*s.cma*(Math.sin(z)-Math.sin(St+(z>s.stall?0:ze)))+Bt*((ft*et+tt*at)/v-g*(C[1]*et+_[1]*at))/N,vt=-it*s.chord*s.cmq*It+Bt,Zt=it*s.span*(s.clb*X-s.clp*yt*a.s[1]*lt+s.clr*Z*Y),B=-it*s.span*s.clp*Z*(1-s.spin*nt),ct=Math.hypot(T[1],C[1])||1,pt=g*-T[1]/ct/N*(Math.abs(_[1])<.9?1-dt:0)+mt*Math.sin(Le(z,-.3,.3)),bt=1.5*Math.sqrt(s.cnb*it*s.span*s.iz)*(1-nt*Math.min(1,3*Math.max(w?0:Math.abs(a.s[0]),Math.abs(a.s[2])))),ot=.15+.85*nt,st=Math.min(1,(i.start*1.2)**2/(N*N)),Ct=it*s.span*(s.cnb*(Math.sin(X)+s.slip*a.s[2]*st)+(s.cnp*Z*mt+s.adverse*a.s[1]*lt)*ot-s.cnr*Z*pt)+bt*pt-it*s.span*s.prop*ot*Le(q/it-a.feet,-.15,.35),jt=-it*s.span*s.cnr*Z+bt;if(n.w=[(ut+(Dt+(s.iz-s.ix)*mt*Y)/s.iy*Ke)/(1+vt/s.iy*Ke),(mt+(Zt+(s.iy-s.iz)*ut*Y)/s.ix*Ke)/(1+B/s.ix*Ke),(Y+(Ct+(s.ix-s.iy)*mt*ut)/s.iz*Ke)/(1+jt/s.iz*Ke)],x){const Ft=[(w?0:a.s[0])*s.jets*.5,a.s[1]*s.jets,a.s[2]*s.jets*.5];for(let Ht=0;Ht<3;Ht++)n.w[Ht]+=Le((Ft[Ht]-n.w[Ht])*1.6,-s.jets,s.jets)*x*Ke}for(let Ft=0;Ft<3;Ft++)n.w[Ft]=Le(n.w[Ft],-9,9);n.q=Ks(Ye(n.q,Ye(Ye(Ze([1,0,0],n.w[0]*Ke),Ze([0,0,1],-n.w[1]*Ke)),Ze([0,1,0],-n.w[2]*Ke)))),a.aoa=z,a.slip=X,a.stalled=nt,a.mach=J}a.g=y;const E=[],A=le(n.at,n.v[0]/Ne,n.v[1]/Ne,n.v[2]/Ne);return Q0(n,A,e,i,E,!0)||tu(n,e,i,E,!0),E}const Fi=(n,t,e,i=1300)=>({name:"a pair of 20 mm cannon it never had",rpm:i,spin:0,speed:860,drag:6e-4,spread:4,bite:.42,kick:0,at:[[n,t,e],[-n,t,e]],meet:350}),qf={hornet:{name:"M61 Vulcan, 20 mm",rpm:6e3,spin:.3,speed:1050,drag:45e-5,spread:4,bite:.32,kick:17e3,at:[[0,.45,-8.3]]},raptor:{name:"M61A2 Vulcan, 20 mm",rpm:6600,spin:.25,speed:1050,drag:45e-5,spread:4,bite:.32,kick:18500,at:[[1.35,.5,-3.2]]},lightning:{name:"GAU-22 Equalizer, 25 mm",rpm:3300,spin:.4,speed:1040,drag:35e-5,spread:4,bite:.55,kick:15e3,at:[[-1.15,.55,-3.4]]},felon:{name:"GSh-30-1, 30 mm",rpm:1650,spin:0,speed:880,drag:32e-5,spread:4.5,bite:.8,kick:2e4,at:[[1.05,.35,-5.4]]},warthog:{name:"GAU-8 Avenger, 30 mm",rpm:3900,spin:.55,speed:1010,drag:18e-5,spread:5,bite:1,kick:45e3,at:[[-.1,-.5,-8.6]]},spitfire:{name:"two Hispano 20 mm cannon",rpm:1300,spin:0,speed:860,drag:6e-4,spread:4,bite:.32,kick:0,at:[[2.35,-.2,-1.6],[-2.35,-.2,-1.6]],meet:230},triplane:{name:"two LMG 08/15 machine guns, 7.92 mm",rpm:900,spin:0,speed:820,drag:.0011,spread:6,bite:.12,kick:0,at:[[.13,.5,-1.4],[-.13,.5,-1.4]]},stunt:Fi(1.6,-.35,-1.6),cessna:Fi(2.2,.75,-.8),jumbo:Fi(6,-3,-14),concorde:Fi(3,-1.4,-12),blackbird:Fi(1.6,-.3,-14),darkstar:Fi(1.1,-.3,-8),x15:Fi(.9,-.5,-6),shuttle:Fi(1.4,-.4,-16),skylon:Fi(2.4,-1.5,-34),paper:Fi(.8,.1,-3)},ld=n=>qf[n]??qf.stunt,$f=9.81,__=4;class b_{constructor(t){this.gun=t}turning=0;owed=0;turn=0;rng=625341585;suit(t){this.gun=t,this.turning=this.owed=0}draw(){this.rng=this.rng+1831565813|0;let t=Math.imul(this.rng^this.rng>>>15,1|this.rng);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}pull(t,e,i,s,a){const r=this.gun,o=this.turning;if(this.turning=t?r.spin?Math.min(1,o+e/r.spin):1:r.spin?Math.max(0,o-e/(r.spin*2)):0,!t)return this.owed=0,[];!o&&!r.spin&&(this.owed=1);const l=r.rpm/60*(o+this.turning)*.5;this.owed+=l*e;const c=Ve(s),h=Bn(s),u=As(s),d=[];for(;this.owed>=1;this.owed--){const f=r.at[this.turn++%r.at.length],g=Math.min(e,(this.owed-1)/Math.max(1,l)),v=this.draw()*Math.PI*2,m=r.spread/1794*Math.sqrt(-2*Math.log(1-this.draw()*.9999)),p=Math.cos(v)*m-(r.meet?f[0]/r.meet:0),M=Math.sin(v)*m,x=[0,0,0],y=[0,0,0];for(let w=0;w<3;w++)x[w]=a[w]+r.speed*(c[w]+h[w]*p+u[w]*M),y[w]=h[w]*f[0]+u[w]*f[1]-c[w]*f[2]+(x[w]-a[w])*g;d.push({at:le(i,...y),v:x,age:g,bite:r.bite})}return d}}function nu(n,t,e,i=1){const s=Math.hypot(...n.v),a=1/(1+e*i*s*t);n.at=le(n.at,n.v[0]*t,n.v[1]*t-$f*t*t/2,n.v[2]*t),n.v=[n.v[0]*a,(n.v[1]-$f*t)*a,n.v[2]*a],n.age+=t}function S_(n,t,e,i,s,a=1){const r=Ve(e),o={at:le(t,r[0]*12,r[1]*12,r[2]*12),v:[i[0]+r[0]*n.speed,i[1]+r[1]*n.speed,i[2]+r[2]*n.speed],age:0};let l=null;for(;o.age<3;){if(nu(o,1/90,n.drag,a),s(o.at))return{at:o.at,hit:!0};!l&&o.age>1.5&&(l=o.at)}return{at:l,hit:!1}}class E_{constructor(t){this.apart=t}open=[];since=0;add(t){for(const e of this.open)if(this.apart(e.at,t.at)<7){e.n++,e.bite+=t.bite;const i=1/e.n;e.at={lon:e.at.lon+(t.at.lon-e.at.lon)*i,lat:e.at.lat+(t.at.lat-e.at.lat)*i,alt:e.at.alt+(t.at.alt-e.at.alt)*i};return}this.open.push({at:{...t.at},v:[...t.v],bite:t.bite,n:1})}take(t){if((this.since+=t)<.1)return[];this.since=0;const e=[];for(let i=this.open.length-1;i>=0;i--){const s=this.open[i];if(s.bite<.8&&s.n<9){this.open.length>40&&this.open.splice(i,1);continue}this.open.splice(i,1),e.push({at:s.at,v:s.v,r:T_(s.bite)})}return e}clear(){this.open.length=0}}const T_=n=>Math.max(4.5,Math.min(10,4.8*Math.cbrt(n))),mo=1.943844,rr=3.28084,Tr=1852,A_=n=>n*mo,a1=n=>n*rr,r1=n=>Math.round(n).toLocaleString("en"),ln=(n,t=1)=>`${r1(Math.round(a1(n)/t)*t)} ft`,ql=n=>n<900?ln(n,n<60?1:10):n<18e3?`${(n/Tr).toFixed(1)} nm`:`${r1(n/Tr)} nm`,R_=15,C_=1.1,k_=.55;class P_{constructor(t){this.all=t}back=0;shown=0;from=0;t=1;still=0;get spent(){return this.back>=this.all-1e-6}tap(){this.from=this.shown,this.back=Math.min(this.all,this.back+R_),this.t=0,this.still=0}step(t,e=!0){this.t=Math.min(1,this.t+t/k_);const i=this.t*this.t*(3-2*this.t);return this.shown=this.from+(this.back-this.from)*i,this.t>=1&&(this.still+=t),this.t>=1&&this.still>=C_&&e}}class L_{constructor(t=120){this.most=t}last=-1/0;far=0;back(t,e){return this.far=t-this.last<Math.max(12,this.far*1.5)?Math.min(this.most,Math.max(e,this.far*2)):e,this.last=t,this.far}}const Vi=255,I_=5e3;function D_(n){const t=[];for(const e of n)t.length&&t.at(-1).from===e.from&&t.pop(),t.at(-1)?.dye!==e.dye&&t.push({...e});return t[0]&&(t[0].from=0),t.length>1||t[0]?.dye===Vi?t:void 0}function U_(n,t,e){let i=e;for(const s of n.ink??[]){if(s.from>t)break;i=s.dye}return i}const Xf=3,o1=1e5,N_=1e6,F_=864e3,uc=1e7,l1=20,c1=1e3;class z_{constructor(t=10){this.hz=t}s=[];ink=[];dye=0;get n(){return this.s.length/7}get seconds(){return Math.max(0,this.n-1)/this.hz}push(t,e){this.ink.at(-1)?.dye!==this.dye&&this.ink.push({from:this.n,dye:this.dye}),this.s.push(t.lon,t.lat,t.alt,...e)}cut(t){this.s.length=Math.max(0,Math.min(this.n,t))*7,this.ink=this.ink.filter(e=>e.from<this.n)}drop(t){this.s.splice(0,Math.max(0,t)*7),this.ink=iu(this.ink,t)}inkOf(t){let e=this.dye;for(const i of this.ink){if(i.from>t)break;e=i.dye}return e}clear(){this.s.length=0,this.ink=[]}pose(t){const e=t*7,i=this.s;return{at:{lon:i[e],lat:i[e+1],alt:i[e+2]},q:[i[e+3],i[e+4],i[e+5],i[e+6]]}}part(t,e){const i=e-t+1,s={hz:this.hz,n:i,lon:new Float64Array(i),lat:new Float64Array(i),alt:new Float64Array(i),q:new Float64Array(i*4)},a=this.s;for(let o=0,l=t*7;o<i;o++,l+=7){s.lon[o]=a[l],s.lat[o]=a[l+1],s.alt[o]=a[l+2];for(let c=0;c<4;c++)s.q[o*4+c]=a[l+3+c]}const r=iu(this.ink,t).filter(o=>o.from<i);return r.length&&(s.ink=r),s}flight(){return O_(Array.from({length:this.n},(t,e)=>this.pose(e)),this.hz,this.ink)}}const iu=(n,t)=>{const e=[];for(const i of n)i.from<=t?(e.length=0,e.push({from:0,dye:i.dye})):e.push({from:i.from-t,dye:i.dye});return e};function O_(n,t,e=[]){const i=n.length,s={hz:t,n:i,lon:new Float64Array(i),lat:new Float64Array(i),alt:new Float64Array(i),q:new Float64Array(i*4)};return n.forEach((a,r)=>{s.lon[r]=a.at.lon,s.lat[r]=a.at.lat,s.alt[r]=a.at.alt,s.q.set(a.q,r*4)}),e.length&&(s.ink=e.map(a=>({...a}))),s}const vr=n=>Math.max(0,n.n-1)/n.hz,je=(n,t)=>({at:{lon:n.lon[t],lat:n.lat[t],alt:n.alt[t]},q:[n.q[t*4],n.q[t*4+1],n.q[t*4+2],n.q[t*4+3]]});function B_(n,t=.3,e=40){const i=new Set((n.ink??[]).map(o=>o.from)),s=[0],a=(o,l)=>Me(je(n,o).at,je(n,l).at);let r=0;for(;r<n.n-1;){const o=a(r,r+1),l=Math.hypot(...o)||1;let c=r+1;for(;c<n.n-1&&c-r<e&&!i.has(c);){const h=a(c,c+1),u=Math.hypot(...h)||1,d=Math.acos(Math.min(1,(h[0]*o[0]+h[1]*o[1]+h[2]*o[2])/u/l)),f=r*4,g=(c+1)*4;let v=0;for(let m=0;m<4;m++)v+=n.q[f+m]*n.q[g+m];if(d*l*(c+1-r)>t*8||Math.abs(v)<.9986)break;c++}s.push(c),r=c}return s}function $l(n,t,e){t=Math.max(0,Math.min(n.n-1,Math.round(t))),e=Math.max(t,Math.min(n.n-1,Math.round(e)));const i=n.ink&&iu(n.ink,t).filter(s=>s.from<=e-t);return{...i?{ink:i}:{},hz:n.hz,n:e-t+1,lon:n.lon.slice(t,e+1),lat:n.lat.slice(t,e+1),alt:n.alt.slice(t,e+1),q:n.q.slice(t*4,(e+1)*4)}}const cd=(n,t)=>n-360*Math.round((n-t)/360);function Fn(n,t){const e=Math.max(0,Math.min(n.n-1,t*n.hz)),i=Math.min(n.n-2,Math.floor(e));if(n.n<2)return je(n,0);const s=e-i,a=c=>{const h=c(i),u=c(i+1);return r(i?c(i-1):2*h-u,h,u,i+2<n.n?c(i+2):2*u-h)},r=(c,h,u,d)=>h+.5*s*(u-c+s*(2*c-5*h+4*u-d+s*(3*(h-u)+d-c))),o=n.lon[i],l=a(c=>cd(n.lon[c],o));return{at:{lon:l>180?l-360:l<-180?l+360:l,lat:a(c=>n.lat[c]),alt:a(c=>n.alt[c])},q:Rc(je(n,i).q,je(n,i+1).q,s)}}function H_(n){let t=0;for(let e=1;e<n.n;e++)t+=rc(je(n,e-1).at,je(n,e).at);return t}class G_{b=[];int(t){let e=t<0?-t*2-1:t*2;for(;e>=128;)this.b.push(e%128|128),e=Math.floor(e/128);this.b.push(e)}}class V_{constructor(t,e=0){this.b=t,this.at=e}int(){let t=0,e=1;for(let i=0;i<8;i++){const s=this.b[this.at++];if(s===void 0)throw new Error("flight: ends too soon");if(t+=(s&127)*e,s<128)return t%2?-(t+1)/2:t/2;e*=128}throw new Error("flight: a number too long")}}function W_(n){const t=new G_,e=D_(n.ink??[]),i=n.alt.some(o=>o>o1-1);if(t.b.push(65,67,83,89,i?3:e?2:1),t.int(n.hz),t.int(n.n),i&&!e&&t.int(0),e){t.int(e.length);let o=0;for(const l of e)t.int(l.from-o),t.int(l.dye),o=l.from}const s=(o,l)=>{let c=0,h=0;for(let u=0;u<n.n;u++){const d=Math.round(o[u]*l),f=d-c;t.int(u>1?f-h:f),c=d,h=f}},a=Float64Array.from(n.lon);for(let o=1;o<n.n;o++)a[o]=cd(a[o],a[o-1]);s(a,uc),s(n.lat,uc),s(n.alt,l1);const r=Float64Array.from(n.q);for(let o=1;o<n.n;o++){let l=0;for(let c=0;c<4;c++)l+=r[o*4+c]*r[o*4-4+c];if(l<0)for(let c=0;c<4;c++)r[o*4+c]*=-1}for(let o=0;o<4;o++){let l=0;for(let c=0;c<n.n;c++){const h=Math.round(r[c*4+o]*c1);t.int(h-l),l=h}}return Uint8Array.from(t.b)}function q_(n){if(n[0]!==65||n[1]!==67||n[2]!==83||n[3]!==89)throw new Error("flight: not one");if(n[4]!==1&&n[4]!==2&&n[4]!==Xf)throw new Error(`flight: version ${n[4]}, this game reads ${Xf}`);const t=new V_(n,5),e=t.int(),i=t.int();if(e<1||e>60||i<2||i>F_||i*7>n.length)throw new Error("flight: rate or count");let s;if(n[4]>1){const h=t.int();if(h<(n[4]===2?1:0)||h>I_||h>i)throw new Error("flight: its ink");s=[];let u=0;for(let d=0;d<h;d++){const f=t.int(),g=t.int();if(u+=f,(d?f<1:f!==0)||u>=i||g<0||g>255)throw new Error("flight: its ink");s.push({from:u,dye:g})}h||(s=void 0)}const a=h=>{const u=new Float64Array(i);let d=0,f=0;for(let g=0;g<i;g++){const v=g>1?t.int()+f:t.int();d+=v,f=v,u[g]=d/h}return u},r=a(uc),o=a(uc),l=a(l1),c=new Float64Array(i*4);for(let h=0;h<4;h++){let u=0;for(let d=0;d<i;d++)u+=t.int(),c[d*4+h]=u/c1}for(let h=0;h<i;h++){r[h]=cd(r[h],0);const u=Math.hypot(c[h*4],c[h*4+1],c[h*4+2],c[h*4+3]);if(!(Math.abs(o[h])<=85.1)||!(l[h]>-1e3&&l[h]<(n[4]===3?N_:o1))||!(u>.5&&u<2))throw new Error("flight: leaves the world");for(let d=0;d<4;d++)c[h*4+d]/=u}return{hz:e,n:i,lon:r,lat:o,alt:l,q:c,...s?{ink:s}:{}}}const jr=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],gs=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],xi=n=>{const t=Math.hypot(...n)||1;return[n[0]/t,n[1]/t,n[2]/t]};function dc(n,t){n=xi(n);let e=gs(n,t);Math.hypot(...e)<1e-4&&(e=gs(n,[1,0,0])),e=xi(e),t=gs(e,n);const i=[e[0],t[0],-n[0],e[1],t[1],-n[1],e[2],t[2],-n[2]],s=i[0]+i[4]+i[8];if(s>0){const r=Math.sqrt(s+1)*2;return[(i[7]-i[5])/r,(i[2]-i[6])/r,(i[3]-i[1])/r,r/4]}if(i[0]>i[4]&&i[0]>i[8]){const r=Math.sqrt(1+i[0]-i[4]-i[8])*2;return[r/4,(i[1]+i[3])/r,(i[2]+i[6])/r,(i[7]-i[5])/r]}if(i[4]>i[8]){const r=Math.sqrt(1+i[4]-i[0]-i[8])*2;return[(i[1]+i[3])/r,r/4,(i[5]+i[7])/r,(i[2]-i[6])/r]}const a=Math.sqrt(1+i[8]-i[0]-i[4])*2;return[(i[2]+i[6])/a,(i[5]+i[7])/a,a/4,(i[3]-i[1])/a]}const Xl=["chase","far","nose","wing","back","ground"],$_={chase:"Behind",far:"Far behind",nose:"Nose",wing:"Wing tip",back:"Looking back",ground:"Watched go by"},X_={yaw:0,pitch:0};class su{f=[0,0,-1];u=[0,1,0];fast=0;fresh=!0;was=null;lean=0;calm=1;right=1;size=1;cruise=95;top=250;suit(t,e,i){this.size=Math.max(.95,(t/8.4)**.85),this.cruise=e,this.top=i}reset(){this.fresh=!0}see(t,e,i,s,a=1,r=X_,o){const l=Ve(e),c=As(e),h=o&&i>8?xi(o):l,u=N=>this.fresh?1:1-Math.exp(-s*N),d=N=>{const z=Math.max(0,Math.min(1,N));return z*z*(3-2*z)},f=.6*d((Math.acos(Math.max(-1,Math.min(1,jr(l,h))))-.07)/.25),g=xi([0,1,2].map(N=>h[N]+(l[N]-h[N])*f));let v=0,m=0;if(this.was&&s>0&&!this.fresh){const N=Ye([-this.was[0],-this.was[1],-this.was[2],this.was[3]],e),z=N[3]<0?-2:2;m=N[0]*z/s,v=-N[2]*z/s}this.was=[...e];const p=u(5.5);this.f=xi([0,1,2].map(N=>this.f[N]+(g[N]-this.f[N])*p));const M=this.f,x=xi(gs(M,this.u));this.u=gs(x,M);const y=Math.hypot(M[0],M[2]),w=y>.001?[-M[2]/y,0,M[0]/y]:x,S=gs(w,M),E=Math.atan2(jr(c,w),jr(c,S));this.calm+=(1-d((Math.abs(v)-.5)/.9)-this.calm)*u(Math.abs(v)>.9?12:3),this.lean+=(Math.max(-1.2,Math.min(1.2,E))*.36*(1-d((Math.abs(E)-1.35)/.6))*this.calm-this.lean)*u(3.2);const A=Math.atan2(jr(this.u,w),jr(this.u,S)),b=Math.abs(A)>1.4&&Math.abs(m)>.15;this.right+=((b?0:1)-this.right)*u(b?20:1.6);const _=Math.atan2(Math.sin(this.lean-A),Math.cos(this.lean-A))*u(4.5*this.right*d((y-.2)/.4)),T=this.fresh?9:2.6*s;this.fresh&&y<.2?this.u=c:this.u=wa(Ze(M,Math.max(-T,Math.min(T,_))),this.u),this.fast+=(Math.max(0,Math.min(1,(i-this.cruise+5)/(this.top-this.cruise+5)))-this.fast)*(this.fresh?1:1-Math.exp(-s*1.5)),this.fresh=!1;let C=this.f,I=xi(gs(gs(this.f,this.u),this.f));if(r.yaw||r.pitch){const N=Ye(Ze(I,-r.yaw),Ze(xi(gs(C,I)),r.pitch));C=wa(N,C),I=wa(N,I)}const U=(19+5*this.fast)*this.size*a,H=5.2*this.size*a;return{at:le(t,-C[0]*U+I[0]*H,-C[1]*U+I[1]*H,-C[2]*U+I[2]*H),q:dc([C[0]-I[0]*.1,C[1]-I[1]*.1,C[2]-I[2]*.1],I),fov:62+16*this.fast}}}class Y_{chase=new su;cam_="chase";from=null;t=1;last=null;spot=null;side=1;held=0;swing={yaw:0,pitch:0};want={yaw:0,pitch:0};shape=[4.5,4.3,4.1];get cam(){return this.cam_}set cam(t){t!==this.cam_&&(this.last&&(this.from={off:Me(this.last.at,this.last.v.at),q:this.last.v.q,fov:this.last.v.fov},this.t=0),this.cam_=t,this.spot=null,this.ahead())}get away(){return Math.abs(this.want.yaw)+Math.abs(this.want.pitch)>.01}look(t,e){this.want.yaw+=t,this.want.pitch=Math.max(-1.3,Math.min(1.3,this.want.pitch+e))}ahead(){this.want.pitch=0,this.want.yaw=0;const t=Math.PI*2;this.swing.yaw-=Math.round(this.swing.yaw/t)*t}reset(){this.chase.reset(),this.spot=null,this.last=null,this.t=1}get inside(){return this.cam_==="nose"?this.t>.7:!!this.from&&this.t<.3&&Math.hypot(...this.from.off)<this.shape[1]*1.5}turned(t){const e=1-Math.exp(-t*14);return this.swing.yaw+=(this.want.yaw-this.swing.yaw)*e,this.swing.pitch+=(this.want.pitch-this.swing.pitch)*e,this.swing}see(t,e,i,s,a){this.turned(s);const r=Math.hypot(...i),o=this.swing,l=this.cam_,[c,h,u]=this.shape,d=(v,m,p)=>{const M=wa(e,[v,m,p]);return le(t,M[0],M[1],M[2])};let f=this.chase.see(t,e,r,s,l==="far"?2.3:1,l==="back"?{yaw:o.yaw+Math.PI,pitch:o.pitch}:o,i);const g=Ye(Ze([0,1,0],-o.yaw),Ze([1,0,0],o.pitch));if(l==="nose")f={at:d(0,h*.12+.3,-h*.75),q:Ye(e,g),fov:74};else if(l==="wing"){const v=[c*1.35+3,1.2+c*.2,u+c*1.1],m=xi([-v[0]*.8,-v[1]*.5,-v[2]-h*1.1]);f={at:d(...v),q:Ye(Ye(e,dc(m,[0,1,0])),g),fov:66}}else if(l==="ground"){if(this.held+=s,!this.spot||rc(this.spot,t)>Math.max(500,r*4.2)+h*12||this.held>9){const M=Math.hypot(i[0],i[2])||1,x=Math.max(90,r*2.3),y=(14+h*3)*(this.side=-this.side);this.spot=le(t,i[0]/M*x+-i[2]/M*y,i[1]*2.3-4,i[2]/M*x+i[0]/M*y),this.held=0}const v=a(this.spot.lon,this.spot.lat);this.spot.alt<v+3&&(this.spot.alt=v+3);const m=Me(this.spot,t),p=Math.hypot(...m);f={at:this.spot,q:Ye(dc(xi(m),[0,1,0]),g),fov:Math.max(14,Math.min(62,Math.atan((26+h*4)/p)*360/Math.PI))}}if(this.from&&this.t<1){this.t=Math.min(1,this.t+s/.55);const v=this.t*this.t*(3-2*this.t),m=Me(t,f.at),p=this.from.off;f={at:le(t,p[0]+(m[0]-p[0])*v,p[1]+(m[1]-p[1])*v,p[2]+(m[2]-p[2])*v),q:Rc(this.from.q,f.q,v),fov:this.from.fov+(f.fov-this.from.fov)*v}}return this.last={v:f,at:{...t}},f}}class j_{constructor(t,e,i=1){this.f=t,this.floor=e,this.size=i}spot=null;left=0;side=1;n=0;aim=[0,0,-1];see(t,e){const i=Fn(this.f,t),s=vr(this.f);if(this.left-=e,!this.spot||this.left<=0||rc(this.spot,i.at)>900*this.size){this.n++,this.side=-this.side,this.left=3.6;const l=Fn(this.f,Math.min(s,t+1.7)),c=Ve(l.q),h=Math.hypot(c[0],c[2])||1,u=[26,60,34,110][this.n%4]*this.size,d=[4,22,-5,40][this.n%4]*this.size;this.spot=le(l.at,-c[2]/h*u*this.side,d,c[0]/h*u*this.side),this.spot.alt=Math.max(this.spot.alt,this.floor(this.spot.lon,this.spot.lat)+3),this.aim=[0,0,0]}const a=Math.cos(this.spot.lat*Math.PI/180)*111319.49,r=xi([((i.at.lon-this.spot.lon+540)%360-180)*a,i.at.alt-this.spot.alt,-(i.at.lat-this.spot.lat)*111319.49]);this.aim=Math.hypot(...this.aim)<.5?r:xi([0,1,2].map(l=>this.aim[l]+(r[l]-this.aim[l])*(1-Math.exp(-e*14))));const o=rc(this.spot,i.at);return{at:this.spot,q:dc(this.aim,[0,1,0]),fov:Math.max(16,Math.min(60,Math.atan(34*this.size/o)*360/Math.PI))}}}const Xa=(n,t,e)=>({value:new O(n,t,e)}),fc=3,zt={uSun:{value:new O(-.55,.42,.45).normalize()},uSunAt:{value:new O(-.55,.42,.45).normalize()},uSunlight:Xa(2.5,2.15,1.65),uSkyUp:Xa(.42,.54,.74),uSkyDown:Xa(.3,.27,.24),uZenith:Xa(.13,.3,.66),uRim:Xa(.74,.8,.86),uWarm:Xa(1,.86,.7),uHour:{value:new Xt(1,0,0,0)},uEye:{value:0},uTime:{value:0},uAir:{value:new Xt(1,0,90,0)},uGround:{value:new Vt(0,0)},uSnow:{value:9e3},uLeaves:{value:new Vt(0,0)},uGrain:{value:null},uShadowMap:{value:null},uShadowOf:{value:Array.from({length:fc},()=>new Re)},uShadowIs:{value:new Xt(0,0,0,0)},uShadowWide:{value:new O(1,1,1)},uCloudMap:{value:null},uCloudAt:{value:new Xt(0,0,1/16e3,0)},uCloudIs:{value:new Xt(1300,2300,0,1)},uCloudKind:{value:new O(.45,0,0)},uSheets:{value:new Xt(0,0,.4,0)},uSheetsAt:{value:new Vt(4600,9600)},uCloudLean:{value:new Vt(0,0)},uBounce:{value:null},uBounceAt:{value:new Xt(0,0,.001,0)},uBounceUp:{value:0},uPlan:{value:0},uSkyKept:{value:null},uSkyFar:{value:null},uSkyIs:{value:new O(1,1,0)},uCity:{value:5600},uNight:{value:null},uNightAt:{value:new Xt(-1,-1,0,0)},uWaters:{value:null},uWatersAt:{value:new Xt(-1,-1,0,0)}},Yi={blending:Tm,blendSrc:nc,blendDst:Lo,blendSrcAlpha:Am,blendDstAlpha:Lo},Wt=`precision highp float; precision highp int; precision highp sampler2DShadow; precision highp sampler3D;
`,hi=`
vec3 bend(vec3 p) { p.y -= dot(p.xz, p.xz) / 12756274.0; return p; }
`,vn=`
uniform vec3 uSun, uSunAt, uSunlight, uSkyUp, uSkyDown, uZenith, uRim, uWarm; uniform vec4 uHour, uAir; uniform vec2 uGround; uniform float uEye, uTime, uPlan, uSnow; uniform sampler2D uGrain; 
uniform sampler2DShadow uShadowMap; uniform mat4 uShadowOf[${fc}]; uniform vec4 uShadowIs; uniform vec3 uShadowWide;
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
// What the sky does over a hundred kilometres, asked once for a stretch and good for all of it: how much more or less cloud there is here than all over (wide_),
// and which piece of the cloud map lies here. The map is sixteen kilometres wide and tiles; laid down over and over it was a weave from orbit (the founder's
// iPhone at 670,000 ft, 2026-12-29). So it is cut in patches the size of itself, their edges where a slow noise says, each patch from somewhere else in the map,
// one faded into the next. The noise is hashed and has no period; and what is smaller than a pixel is read blurred
float wide_ = 0.0, blend_ = 0.0, foot_ = 0.0; vec4 patch_ = vec4(0.0);
void field(vec2 p, float dist) {
  vec2 q = p * uCloudAt.z + uCloudAt.xy; float k = 7.0 * noise(q * 0.37 + 5.3) + 5.0 * noise(q * 0.11), i = floor(k), f = k - i;
  // whole patches apart in the map, never the same twice running
  patch_ = fract(vec4(0.7549, 0.5698, 0.7549, 0.5698) * vec4(i, i, i + 1.0, i + 1.0) + 0.31); blend_ = smoothstep(0.30, 0.70, f); foot_ = max(0.0, log2(dist * 1.9e-5));
  wide_ = 0.40 * textureLod(uCloudMap, vec2(q.x * 0.083 + q.y * 0.031, q.y * 0.083 - q.x * 0.031) + patch_.xy, 3.0).r * (1.0 - blend_) + 0.40 * textureLod(uCloudMap, vec2(q.x * 0.083 + q.y * 0.031, q.y * 0.083 - q.x * 0.031) + patch_.zw, 3.0).r * blend_
    + 0.75 * noise(vec2(q.x * 0.047 - q.y * 0.021, q.y * 0.047 + q.x * 0.021)) + 0.50 * noise(vec2(q.x * 0.10 + q.y * 0.09, q.y * 0.10 - q.x * 0.09) + 17.0) - 0.825;
}
float piece(vec2 t, float lod) { lod = max(lod, foot_); return blend_ <= 0.0 ? textureLod(uCloudMap, t + patch_.xy, lod).r : blend_ >= 1.0 ? textureLod(uCloudMap, t + patch_.zw, lod).r : mix(textureLod(uCloudMap, t + patch_.xy, lod).r, textureLod(uCloudMap, t + patch_.zw, lod).r, blend_); }
// how thick the clouds are over a place (metres from the eye), 0 to 1: heaps where their map is above what is not covered. Read twice, turned and at another size.
// The second number is how near the heart of a heap this is, 0 at the edge of the thinnest and 1 at the middle of the greatest: asked
// of the map a little blurred, or a tower is a stalagmite. field() first
vec2 heap(vec2 p) {
  vec2 q = p * uCloudAt.z + uCloudAt.xy; float cover = clamp(uCloudIs.z + dot(uCloudLean, p), 0.0, 1.0); if (cover < 0.02) return vec2(0.0);
  float m = 0.66 * piece(q, 0.0) + 0.34 * piece(vec2(q.x * 1.83 - q.y * 1.31, q.x * 1.31 + q.y * 1.83), 0.0);
  cover = clamp(cover + 3.4 * wide_ * cover * (1.0 - cover), 0.0, 1.0); m += cover * cover - 0.86; return vec2(smoothstep(0.0, 0.30, m), clamp((0.30 * m + 0.70 * (1.25 * piece(q, 3.2) - 0.985 + cover * cover)) / (cover * cover + 0.08) + 0.6 * wide_, 0.0, 1.0));
}
/** how much of the sun a cloud lets through to a point */
float cloudShade(vec3 p) {
  float h = p.y + uEye + sag(p); if (uCloudIs.z < 0.01 || h > uCloudIs.y) return 1.0;
  float mid = mix(uCloudIs.x, uCloudIs.y, 0.3), up = max(mid - h, 0.0) / max(uSun.y, 0.12);
  float in_ = 1.0 - smoothstep(uCloudIs.x, uCloudIs.y, h);
  // from far off a cloud and its shade are a few pixels, and the shade of what is too thin to be seen is specks with nothing over them
  vec2 q = p.xz + uSun.xz * up; field(q, length(p)); float far = min(foot_ * 0.4, 1.0); return 1.0 - (0.93 - 0.30 * far) * in_ * smoothstep(0.05 + 0.33 * far, 0.7 + 0.28 * far, heap(q).x);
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
  for (int i = 0; i < ${fc}; i++) {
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
`,K_=Wt+hi+`uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal, color; out vec3 vP, vN, vC;
void main() { vec4 p = modelMatrix * vec4(position, 1.0); vP = bend(p.xyz); vN = mat3(modelMatrix) * normal; vC = color; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,Z_=Wt+vn+`uniform float uGhost; in vec3 vP, vN, vC; out vec4 o;
void main() {
  vec3 n = normalize(vN), v = normalize(vP), b = reflect(v, n); if (dot(n, v) > 0.0) n = -n; stand(vP, n);
  float f = 0.05 + 0.55 * pow(1.0 - max(dot(-v, n), 0.0), 4.0);
  vec3 c = vC * light(n) + skyAt(normalize(vec3(b.x, abs(b.y), b.z))) * f + SUNLIGHT * 1.5 * pow(max(dot(b, uSun), 0.0), 60.0) * 0.35;
  if (uGhost > 0.0) { c = vC * 0.6 + skyAt(vec3(0, 1, 0)) * 0.8 + vec3(0.6, 0.9, 1.2) * pow(1.0 - max(dot(-v, n), 0.0), 2.0); o = film(c); o.a = uGhost * smoothstep(3.0, 12.0, length(vP)); return; }
  o = film(air(c, vP));
}`,Yf=[{body:16052714,trim:15021355,belly:2832981},{body:2060241,trim:16765503,belly:16052714},{body:16761902,trim:1842210,belly:1842210},{body:2792815,trim:16052714,belly:1456172}],vs=(n,t,e)=>n+(t-n)*e;class J_{pos=[];col=[];c=new ge;tri(t,e,i,s){this.c.set(s),this.pos.push(...t,...e,...i);for(let a=0;a<3;a++)this.col.push(this.c.r,this.c.g,this.c.b)}quad(t,e,i,s,a){this.tri(t,e,i,a),this.tri(t,i,s,a)}body(t,e,i=20,s=2){const a=(r,o)=>{const l=o/i*Math.PI*2,c=Math.sin(l),h=Math.cos(l),u=2/s;return[(r[5]??0)+Math.sign(c)*Math.abs(c)**u*r[1],r[4]+Math.sign(h)*Math.abs(h)**u*(h>0?r[2]:r[3]),r[0]]};for(let r=0;r+1<t.length;r++)for(let o=0;o<i;o++){const l=Math.cos((o+.5)/i*Math.PI*2),c=typeof e=="number"?e:e(r,l,o<i/2?1:-1);this.quad(a(t[r],o),a(t[r+1],o),a(t[r+1],o+1),a(t[r],o+1),c)}}blade(t,e){const s=(a,r,o,l)=>{const c=r/12,h=Math.min(.98,a[5]),u=c<.6?Math.sin(c/.6*Math.PI*.5*.86)/Math.sin(Math.PI*.43)*h:vs(h,1,(c-.6)/.4),d=Math.cos(Math.min(c,.6)/.6*Math.PI*.43),f=Math.cos(Math.PI*.43),g=c<.6?d:f*(1-(c-.6)/.4)**1.4;return[u*a[1]*l,a[4]+o*(o>0?a[2]:a[3])*g,a[0]]};for(let a=0;a+1<t.length;a++)for(let r=0;r<12;r++)for(const o of[1,-1])for(const l of[1,-1])this.quad(s(t[a],r,o,l),s(t[a+1],r,o,l),s(t[a+1],r+1,o,l),s(t[a],r+1,o,l),typeof e=="number"?e:e(a,(r+.5)/12,o))}wing(t,e,i,s=4){const a=[[0,0],[.04,.55],[.14,.88],[.35,1],[.7,.55],[1,.03]],r=(t.length-1)*s,o=(l,c,h)=>{const u=Math.min(t.length-2,Math.floor(l/s)),d=l/s-u,f=t[u],g=t[u+1],v=M=>vs(f[M],g[M],d),m=a[c],p=m[1]*v(3)*v(4)*h/2;return[v(0)+e[0]*p,v(1)+e[1]*p,v(2)+m[0]*v(3)+e[2]*p]};for(let l=0;l<r;l++)for(let c=0;c+1<a.length;c++)for(const h of[1,-1])this.quad(o(l,c,h),o(l,c+1,h),o(l+1,c+1,h),o(l+1,c,h),typeof i=="number"?i:i((l+.5)/r,(a[c][0]+a[c+1][0])/2,h));for(let l=0;l+1<a.length;l++)this.quad(o(r,l,1),o(r,l+1,1),o(r,l+1,-1),o(r,l,-1),typeof i=="number"?i:i(1,.5,1))}rod(t,e,i,s,a=i,r=8){const o=new O(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),l=new O(0,1,0).cross(o);l.lengthSq()<1e-4&&l.set(1,0,0),l.normalize();const c=l.clone().cross(o),h=(u,d,f)=>{const g=d/r*Math.PI*2,v=Math.cos(g)*f,m=Math.sin(g)*f;return[u[0]+l.x*v+c.x*m,u[1]+l.y*v+c.y*m,u[2]+l.z*v+c.z*m]};for(let u=0;u<r;u++)this.quad(h(t,u,i),h(e,u,a),h(e,u+1,a),h(t,u+1,i),s),this.tri(t,h(t,u,i),h(t,u+1,i),s),this.tri(e,h(e,u+1,a),h(e,u,a),s)}wheel(t,e,i,s,a){this.rod([t-a/2,e,i],[t+a/2,e,i],s,1513756,s,14),this.rod([t-a*.53,e,i],[t+a*.53,e,i],s*.5,12172996,s*.5,10)}target(t,e,i,s,a){s.forEach(([o,l],c)=>{const h=d=>{const f=d/24*Math.PI*2,g=Math.cos(f)*o,v=Math.sin(f)*o,m=c+1;return[t[0]+e[0]*g+i[0]*v+a[0]*m,t[1]+e[1]*g+i[1]*v+a[1]*m,t[2]+e[2]*g+i[2]*v+a[2]*m]},u=[t[0]+a[0]*(c+1),t[1]+a[1]*(c+1),t[2]+a[2]*(c+1)];for(let d=0;d<24;d++)this.tri(u,h(d),h(d+1),l)})}mesh(){const t=new ye,e=this.pos,i=Array.from({length:e.length/3},(o,l)=>l);t.setAttribute("position",new oe(e,3)),t.setAttribute("color",new oe(this.col,3)),t.setIndex(i),t.computeVertexNormals();const s=t.getAttribute("normal"),a=new Map;for(let o=0;o<e.length/3;o++){const l=`${e[o*3].toFixed(3)},${e[o*3+1].toFixed(3)},${e[o*3+2].toFixed(3)}`,c=a.get(l);c?c.push(o):a.set(l,[o])}const r=Float32Array.from(s.array);for(const o of a.values())for(const l of o){let c=0,h=0,u=0;for(const f of o)r[l*3]*r[f*3]+r[l*3+1]*r[f*3+1]+r[l*3+2]*r[f*3+2]>.6&&(c+=r[f*3],h+=r[f*3+1],u+=r[f*3+2]);const d=Math.hypot(c,h,u)||1;s.setXYZ(l,c/d,h/d,u/d)}return t}}const hd=1054752,ud=10133672,h1=[16726832,16749824,16766474,3458905,689407,6184166,12540658];function u1(n,t){const{body:e,trim:i,belly:s}=t;n.body([[-4.3,.05,.05,.05,0],[-4.05,.42,.42,.42,0],[-3.4,.62,.64,.64,0],[-2.2,.66,.74,.74,.02],[-.6,.6,.74,.74,.05],[1.2,.44,.56,.56,.12],[3,.24,.34,.34,.22],[4.1,.08,.16,.16,.3]],(a,r)=>a<2?i:r<-.35?s:Math.abs(r)<.28&&a>2?i:e),n.body([[-1.7,.05,.05,.05,.7],[-1.2,.34,.36,.36,.72],[-.4,.38,.5,.5,.72],[.5,.3,.36,.36,.66],[1.3,.05,.05,.05,.6]],hd);for(const a of[-1,1])n.wing([[.4*a,-.25,-1.7,1.75,.14],[4.5*a,.05,-1.35,.95,.14]],[0,1,0],(r,o,l)=>r>.66||l<0?i:e,6),n.wing([[.1*a,.3,3,1.05,.1],[1.7*a,.34,3.35,.6,.1]],[0,1,0],(r,o,l)=>l<0?i:e),n.rod([.55*a,-.5,-1.2],[1.05*a,-1.25,-1.35],.05,e),n.wheel(1.05*a,-1.3,-1.35,.24,.16);return n.wing([[0,.35,2.7,1.3,.09],[0,1.75,3.6,.62,.09]],[1,0,0],i),{props:[[0,0,-4.12,1]]}}function Q_(n,t){const{body:e,trim:i}=t,s=1780280;n.body([[-2.45,.1,.1,.1,0],[-2.4,.42,.3,.36,-.02],[-2.1,.5,.38,.46,-.02],[-1.15,.53,.46,.6,-.02],[-.45,.55,.95,.66,0],[.75,.56,1,.66,0],[1.7,.47,.72,.52,.06],[3.2,.27,.4,.3,.2],[5.1,.09,.22,.14,.32]],(a,r)=>a===3&&r>.25||(a===4||a===5)&&r>.28&&r<.93?s:Math.abs(r+.12)<.16?i:e,24,2.7);for(const a of[-1,1])n.wing([[0,.98,-.52,1.63,.13],[2.6*a,1.03,-.52,1.63,.13],[5.5*a,1.12,-.3,1.12,.1]],[0,1,0],(r,o)=>r>.86?i:o>.8?14868440:e,5),n.rod([.5*a,-.42,.05],[2.55*a,.94,.05],.055,e),n.rod([.42*a,-.55,.3],[1.22*a,-1.12,.36],.055,e),n.wheel(1.27*a,-1.17,.36,.22,.16),n.body([[-.1,.03,.03,.03,-1.12,1.27*a],[.12,.13,.14,.16,-1.1,1.27*a],[.5,.12,.13,.15,-1.1,1.27*a],[.95,.02,.02,.02,-1.06,1.27*a]],i,10),n.wing([[.05*a,.34,4.05,1.2,.09],[1.72*a,.34,4.35,.8,.09]],[0,1,0],e);return n.wing([[0,.45,2.7,.3,.1],[0,.6,3.6,1.75,.08],[0,1.68,4.55,.88,.09]],[1,0,0],a=>a>.75?i:e),n.rod([0,-.4,-1.95],[0,-1.1,-2],.045,ud),n.wheel(0,-1.18,-2,.19,.14),n.body([[-2.75,.02,.02,.02,0],[-2.6,.12,.12,.12,0],[-2.42,.17,.17,.17,0]],i,12),{props:[[0,0,-2.58,.95]]}}function tb(n){const s=(c,h)=>Math.sin(c*1.15+h*.7)+Math.sin(h*1.5-c*.55+1.3)>.1?5069370:7034424,a=[-2.75,-2.2,-1.4,-.5,.35,1.2,2.2,3.2,4.3,5.4,6.1],r=[.3,.4,.43,.44,.43,.41,.35,.27,.18,.09,.03],o=[.32,.42,.47,.52,.58,.62,.52,.42,.32,.22,.08],l=[.36,.5,.62,.68,.68,.6,.48,.36,.25,.15,.06];n.body(a.map((c,h)=>[c,r[h],o[h],l[h],.02+h*.012]),(c,h,u)=>h<-.45?11122868:c===8?13226692:s(u*2+h,a[c]+.4),22,2.2),n.body([[-3.3,.02,.02,.02,0],[-3.05,.19,.19,.19,0],[-2.75,.29,.29,.31,0]],13226692,16),n.body([[.05,.05,.05,.05,.56],[.4,.25,.32,.3,.6],[.9,.28,.38,.3,.62],[1.4,.25,.3,.3,.6],[1.9,.14,.1,.2,.55]],hd,16);for(const c of[-1,1]){const h=[0,.15,.3,.45,.6,.72,.82,.9,.96,.995].map(d=>{const f=2.55*Math.sqrt(1-d*d);return[5.6*d*c,-.42+.56*d,-.72+(2.55-f)*.33,Math.max(.12,f),.13-.05*d]});n.wing(h,[0,1,0],(d,f,g)=>g<0?11122868:s(d*5.6*c,f*2.4),2),n.target([3.95*c,.075,.27],[1,.1*c,0],[0,0,1],[[.62,2308715],[.24,11023148]],[0,.012,0]),n.target([4*c,-.135,.27],[1,.1*c,0],[0,0,1],[[.6,2308715],[.44,15328986],[.22,11023148]],[0,-.012,0]),n.target([.345*c,.1,2.75],[0,1,0],[-.09*c,0,1],[[.36,14266940],[.31,2308715],[.2,15328986],[.12,11023148]],[.008*c,0,0]),n.body([[.05,.3,.12,.2,-.44,1.55*c],[.9,.3,.1,.22,-.42,1.55*c],[1.4,.26,.05,.05,-.36,1.55*c]],11122868,12,4),n.rod([2.35*c,-.2,-1.35],[2.35*c,-.2,-.4],.05,ud,.06);for(let d=0;d<6;d++)n.rod([.38*c,.2,-2.1+d*.24],[.5*c,.17,-1.98+d*.24],.045,5917248,.045,6);const u=[0,.4,.7,.9,.99].map(d=>{const f=1.25*Math.sqrt(1-d*d);return[1.6*d*c,.28,4.35+(1.25-f)*.35,Math.max(.08,f),.09]});n.wing(u,[0,1,0],(d,f,g)=>g<0?11122868:s(d*2*c,5+f),2)}return n.wing([[0,.25,4.5,1.5,.08],[0,.8,4.75,1.35,.08],[0,1.3,5.02,.98,.08],[0,1.58,5.3,.5,.08],[0,1.66,5.5,.12,.08]],[1,0,0],(c,h)=>s(1+c*1.5,5+h),3),{props:[[0,0,-2.95,1.64]]}}function eb(n,t){const{trim:r}=t,o=(l,c)=>c>.45?8226963:c<-.3?11844803:10003115;n.body([[-9.2,.03,.03,.03,-.12],[-8.6,.2,.2,.2,-.1],[-7.7,.38,.38,.36,-.06],[-6.6,.5,.5,.48,0],[-5.4,.56,.58,.55,.03],[-3.6,.62,.72,.6,.05],[-1.6,.7,.78,.62,.05],[1.2,.72,.66,.6,.05],[4.2,.6,.42,.5,.02],[5.9,.35,.22,.3,0]],(l,c)=>l<2?9081755:o(l,c),20,2.3),n.body([[-6.7,.05,.03,.05,.46],[-6.1,.33,.36,.2,.5],[-5.2,.4,.58,.2,.52],[-4.2,.4,.56,.2,.56],[-3.2,.3,.32,.2,.66],[-2.4,.1,.1,.1,.74]],2828834,18);for(const l of[-1,1])n.wing([[.55*l,.32,-5.6,7.2,.012],[.95*l,.31,-4.5,6.1,.014],[1.3*l,.3,-2.7,4.3,.022],[1.6*l,.28,-.9,2.6,.04]],[0,1,0],(h,u,d)=>d>0?8226963:11844803,3),n.wing([[1.25*l,.26,-.5,4.1,.05],[5.65*l,.1,1.2,1.9,.04]],[0,1,0],(h,u,d)=>d<0?11844803:u>.82?7371654:h>.97?r:8226963,6),n.body([[-2.1,.4,.42,.5,-.38,.98*l],[-.6,.5,.5,.55,-.34,.98*l],[2.2,.62,.56,.6,-.22,.86*l],[4.8,.6,.56,.56,-.08,.74*l],[6.1,.52,.5,.5,-.02,.64*l]],o,18,3),n.quad([.62*l,.02,-2.115],[1.34*l,.02,-2.115],[1.34*l,-.84,-2.115],[.62*l,-.84,-2.115],1316634),n.body([[6.1,.5,.5,.5,-.02,.64*l],[6.65,.44,.44,.44,0,.62*l],[7.2,.35,.35,.35,.02,.6*l]],h=>h?4867651:3883336,16),n.body([[7.19,.34,.34,.34,.02,.6*l],[6.65,.02,.02,.02,.02,.6*l]],1380623,14),n.wing([[1.15*l,.35,2.55,3,.05],[(1.15+2.75*.36)*l,3,4.85,1.35,.045]],[Math.cos(.35),-Math.sin(.35)*l,0],(h,u)=>h>.82?r:u>.75?7371654:10003115,5),n.wing([[1.05*l,-.02,4.4,2.5,.045],[3.35*l,-.08,6.75,1.12,.04]],[0,1,0],(h,u,d)=>d>0?8226963:11844803,4),n.body([[-.6,.02,.02,.02,.1,5.74*l],[-.35,.065,.065,.065,.1,5.74*l],[2.2,.065,.065,.065,.1,5.74*l],[2.3,.02,.02,.02,.1,5.74*l]],14277855,8),n.wing([[5.7*l,.1,1.8,.5,.05],[5.98*l,.1,2,.3,.05]],[0,1,0],14277855,1);return{burners:[[.6,.02,7.05,.32,5.5],[-.6,.02,7.05,.32,5.5]]}}function nb(n){const a=[[-33.2,.1,.1,.1,-.75],[-32.6,1.05,1,.9,-.7],[-31.2,1.95,1.9,1.7,-.5],[-29,2.7,2.65,2.5,-.25],[-26,3.15,3.1,3.1,-.05],[-22,3.25,3.25,3.35,0],[-10,3.25,3.25,3.4,0],[6,3.25,3.25,3.4,0],[14,3.2,3.25,3.1,.05],[22,2.75,2.95,2.3,.35],[29,1.9,2.2,1.45,.85],[34,1,1.25,.85,1.35],[37.2,.28,.35,.3,1.75]];n.body(a,(r,o)=>o<-.45?12172996:o<-.2&&o>-.35?2060241:16053230,36),n.body([[-32.2,.3,.2,.2,-.1],[-31,1.25,1.25,1,.55],[-29.4,1.85,2,1,1.35],[-27.4,2.2,2.55,1,1.85],[-24,2.35,2.75,1,2],[-12,2.35,2.7,1,2],[-8,2.1,2.1,1,1.75],[-3,1.5,1.3,1,1.7],[2,.6,.5,.5,2.4]],16053230,28);for(const r of[-1,1]){for(let o=0;o<3;o++){const l=[[.05,2.7,-30.15],[.78,2.6,-29.95],[1.42,2.4,-29.3],[1.78,2.35,-28.4]][o],c=[[.05,2.7,-30.15],[.78,2.6,-29.95],[1.42,2.4,-29.3],[1.78,2.35,-28.4]][o+1],h=.62,u=.62;n.quad([l[0]*r,l[1]-.05,l[2]-.14],[c[0]*r-.04*r,c[1]-.05,c[2]-.14],[(c[0]-.1)*r,c[1]+h,c[2]+u-.22],[l[0]*r,l[1]+h,l[2]+u-.22],1845043)}for(let o=-26;o<25;o+=1.02)if(Math.abs(o+11)>.9&&Math.abs(o-9)>.9){const l=o>14?vs(3.2,2.62,(o-14)/11):3.25,c=.62+(o>14?(o-14)*.03:0);n.quad([(l+0)*r,c,o],[(l+0)*r,c,o+.4],[(l-.05)*r,c+.52,o+.4],[(l-.05)*r,c+.52,o],1845043)}for(let o=-26.5;o<-9.5;o+=1.02)n.quad([2.37*r,2.35,o],[2.37*r,2.35,o+.4],[2.3*r,2.85,o+.4],[2.3*r,2.85,o],1845043);n.wing([[2.2*r,-2.3,-12.6,16.6,.13],[11.8*r,-1.35,-4.4,10.4,.1],[31.6*r,.95,13.2,4,.08]],[0,1,0],(o,l,c)=>c<0?10923187:l>.8?10133929:12172996,6),n.wing([[31.6*r,.95,13.4,3.6,.06],[32.2*r,2.75,16.2,1.3,.06]],[1,-.3*r,0],2060241,2);for(const[o,l,c]of[[11.7,-3.55,-9.7],[21.2,-2.45,-.9]])n.body([[c,1.2,1.2,1.2,l,o*r],[c+.35,1.36,1.36,1.36,l,o*r],[c+2.6,1.38,1.38,1.38,l,o*r],[c+4.4,1.05,1.05,1.05,l,o*r]],h=>h?16053230:ud,22),n.body([[c+.12,1.16,1.16,1.16,l,o*r],[c+.7,.35,.35,.35,l,o*r],[c+.25,.02,.02,.02,l,o*r]],2369581,22),n.body([[c+4.3,.78,.78,.78,l,o*r],[c+5.9,.42,.42,.42,l,o*r],[c+6.8,.06,.06,.06,l,o*r]],7169887,16),n.wing([[o*r,l+1.2,c+1.2,6.4,.06],[o*r,l+2.35,c+4.2,6.2,.06]],[1,0,0],12172996,1);n.wing([[.6*r,1.3,25.4,9.2,.09],[11.1*r,2.6,33.6,2.7,.08]],[0,1,0],12172996,5)}return n.wing([[0,2.9,20.6,13.6,.07],[0,4.6,24.2,10.6,.08],[0,14.6,32.3,4.7,.08]],[1,0,0],r=>r<.28?16053230:h1[6-Math.min(6,Math.floor((r-.28)/.72*7))],14),{}}function ib(n){n.body([[-1.75,.3,.3,.3,0],[-1.68,.44,.44,.44,0],[-1.05,.46,.46,.46,0],[-1,.42,.44,.46,0],[0,.38,.42,.45,0],[1.2,.3,.3,.36,.02],[2.6,.17,.17,.2,.08],[3.75,.03,.08,.08,.12]],s=>s<2?9212054:11736603,18,2.8),n.body([[-.1,.02,.02,.02,.42],[.1,.2,.06,.02,.42],[.6,.2,.06,.02,.4],[.8,.02,.02,.02,.38]],hd,12),n.body([[.35,.02,.02,.02,.55],[.45,.12,.14,.1,.58],[.6,.02,.02,.02,.56]],7031343,10);for(const s of[-1,1]){for(const[a,r,o]of[[-.55,2.85,-.75],[.32,3.1,-1.05],[1.28,3.6,-1.35]])n.wing([[0,a,o,1,.13],[r*.94*s,a,o,1,.13],[r*s,a,o+.25,.6,.1]],[0,1,0],(l,c,h)=>h<0?10466493:c>.8?9245719:11736603,3);n.rod([2.35*s,-.55,-.3],[2.35*s,1.28,-.95],.045,14272928);for(const a of[-.9,-.4])n.rod([.38*s,.35,a],[.62*s,1.26,a-.25],.03,9212054);n.rod([.3*s,-.42,-.6],[.78*s,-1.25,-.85],.035,9212054),n.rod([.3*s,-.42,-1],[.78*s,-1.25,-.85],.035,9212054),n.wheel(.84*s,-1.25,-.85,.36,.12),n.rod([.13*s,.5,-1],[.13*s,.5,.05],.045,2237994),n.wing([[.04*s,.16,2.35,1.35,.06],[1.05*s,.16,2.85,.85,.06],[1.4*s,.16,3.2,.4,.05]],[0,1,0],(a,r,o)=>o<0?10466493:11736603,3)}return n.wing([[-.8,-1.25,-1.15,.6,.12],[.8,-1.25,-1.15,.6,.12]],[0,1,0],11736603,2),n.wing([[0,.05,3.3,.55,.06],[0,.5,3.12,.85,.06],[0,.92,3.25,.55,.06],[0,1.04,3.42,.2,.05]],[1,0,0],15789280,3),n.rod([0,-.05,3.3],[0,-.42,3.7],.03,9212054),{props:[[0,0,-1.85,1.3]]}}function sb(n){const s=(o,l)=>l>.2?6845306:9410975;n.body([[-7.75,.12,.1,.16,-.12],[-7.45,.36,.34,.42,-.1],[-6.9,.54,.52,.6,-.06],[-6.2,.62,.62,.7,-.02],[-5.2,.66,.72,.76,0],[-3.2,.68,.8,.8,0],[.5,.66,.76,.76,.02],[3.4,.5,.56,.56,.12],[6,.3,.34,.34,.24],[8,.08,.12,.12,.32]],(o,l)=>o>0&&o<3&&l<-.2&&l>-.62?8264218:s(o,l),26,2.4);const a=-.1,r=-.5;for(let o=0;o<7;o++){const l=o/7*6.283;n.rod([a+Math.cos(l)*.13,r+Math.sin(l)*.13,-8.3],[a+Math.cos(l)*.13,r+Math.sin(l)*.13,-7.1],.035,2764595,.035,6)}n.rod([a,r,-8.05],[a,r,-7.9],.2,2764595,.2,14),n.rod([a,r,-7.5],[a,r,-7],.27,2764595,.3,14);for(const o of[-1,1])for(let l=0;l<6;l++){const c=-7.35+l*.2,h=(.4+Math.min(.24,(c+7.4)*.22))*o,u=(.42+Math.min(.24,(c+7.3)*.22))*o;n.tri([h,-.17,c],[u,-.17,c+.17],[(h+u)/2,-.3,c+.085],15921126),n.tri([h*.97,-.52,c],[u*.97,-.52,c+.17],[(h+u)/2*1.01,-.4,c+.085],15921126)}n.body([[-6.35,.03,.03,.03,.55],[-5.7,.36,.42,.2,.56],[-4.9,.42,.66,.2,.58],[-4.1,.38,.58,.2,.62],[-3.1,.1,.14,.1,.78]],1779248,18);for(const o of[-1,1]){n.wing([[.55*o,-.42,-1.6,3.05,.16],[3.1*o,-.42,-1.6,3.05,.16],[8.3*o,.22,-1.25,2,.13]],[0,1,0],(l,c,h)=>h<0?9410975:c>.78?5989740:6845306,5),n.wing([[8.3*o,.22,-1.25,2,.13],[8.8*o,-.12,-.9,1.4,.1]],[0,1,0],6845306,2);for(const l of[1.5,3.6,4.7,5.9])n.rod([l*o,-.75,-1.5],[l*o,-.75,.7],.08,9410975),l<5&&l>3&&n.body([[-2.2,.02,.02,.02,-1,l*o],[-1.7,.17,.17,.17,-1,l*o],[.4,.17,.17,.17,-1,l*o],[.9,.06,.06,.06,-1,l*o]],5134917,10);n.body([[-2.6,.05,.05,.05,-.85,2.65*o],[-2,.32,.3,.38,-.8,2.65*o],[.4,.32,.3,.38,-.76,2.65*o],[1.6,.05,.05,.05,-.55,2.65*o]],9410975,12),n.wheel(2.65*o,-1.05,-1.3,.36,.22),n.body([[1.35,.72,.72,.72,1.35,1.62*o],[1.7,.82,.82,.82,1.35,1.62*o],[3.4,.82,.82,.82,1.38,1.62*o],[4.5,.68,.68,.68,1.44,1.62*o]],s,22),n.body([[1.45,.7,.7,.7,1.35,1.62*o],[2,.24,.24,.24,1.35,1.62*o],[1.6,.02,.02,.02,1.35,1.62*o]],1382427,20),n.body([[4.4,.52,.52,.52,1.44,1.62*o],[5.2,.4,.4,.4,1.47,1.62*o],[5,.05,.05,.05,1.47,1.62*o]],3815994,16),n.wing([[.4*o,.6,2,2.4,.12],[1.2*o,1,2,2.2,.12]],[0,1,0],6845306,2),n.wing([[0,.26,5.75,2.05,.1],[2.9*o,.26,5.9,1.9,.1]],[0,1,0],(l,c,h)=>h<0?9410975:6845306,3),n.wing([[2.95*o,-.55,5.9,1.9,.09],[2.95*o,.4,5.65,2.2,.09],[2.95*o,2,6.25,1.45,.08]],[1,0,0],l=>l>.85?14201402:6845306,3)}return{}}function ab(n){const a=(r,o,l)=>l>0?1974567:1250585;n.rod([0,0,-19],[0,0,-17.3],.02,4869458,.06),n.blade([[-17.6,.03,.03,.03,0,.9],[-17.1,.3,.16,.12,0,.7],[-16.2,.78,.36,.24,.01,.55],[-15,1.18,.6,.36,.02,.5],[-13.6,1.48,.8,.48,.03,.47],[-12,1.68,.92,.58,.04,.45],[-9,1.84,.96,.68,.03,.43],[-6,1.95,.9,.72,0,.42],[-3,2.05,.86,.72,0,.4],[2,2.05,.84,.72,0,.4],[7,1.95,.76,.66,0,.4],[10.1,1.5,.62,.52,0,.46],[11.6,.85,.42,.36,0,.6],[13.7,.04,.04,.04,0,.9]],a),n.body([[-14.9,.02,.02,.05,.56],[-14,.36,.34,.2,.68],[-13,.46,.5,.2,.72],[-11.4,.44,.48,.2,.74],[-9,.32,.36,.2,.74],[-5,.08,.1,.1,.78]],1974567,16);for(const r of[-1,1]){n.quad([.03*r,1,-14.12],[.31*r,.86,-13.95],[.36*r,1,-13.3],[.03*r,1.21,-13.36],3887717),n.quad([.37*r,.78,-13.86],[.45*r,.75,-13.1],[.42*r,.98,-13],[.37*r,.95,-13.4],3887717),n.quad([.46*r,.76,-12.3],[.46*r,.76,-11.7],[.42*r,.98,-11.75],[.42*r,.98,-12.2],3887717);const o=4.55*r,l=-2.6;n.wing([[1.5*r,0,-5.6,15.7,.026],[2.05*r,0,-4.7,14.8,.026],[3.8*r,0,-1.6,11.75,.03],[4.6*r,0,-.2,10.4,.032]],[0,1,0],(c,h,u)=>u>0&&h>.8&&h<.9?2369325:u>0?1974567:1250585,4),n.wing([[4.5*r,-.02,-2,12.2,.03],[5.45*r,-.02,-1.2,11.4,.026],[5.95*r,-.03,.6,9.6,.026],[6.12*r,-.04,2.7,7.5,.03],[7.4*r,-.08,5.6,4.55,.032],[8.1*r,-.1,7.2,2.85,.032],[8.38*r,-.11,8.1,1.85,.032],[8.47*r,-.12,8.9,.85,.03]],[0,1,0],(c,h,u)=>u>0&&h>.8&&h<.9?2369325:u>0?1974567:1250585,4),n.body([[l,.8,.8,.8,0,o],[-1.8,.92,.92,.92,0,o],[0,1,1,1,0,o],[3,1.04,1.04,1.04,0,o],[8,1.02,1.02,1.02,0,o],[10,.95,.95,.95,0,o],[11.2,.84,.84,.84,0,o]],(c,h)=>h>0?1974567:1250585,26),n.rod([o,0,-4.7],[o,0,-2.2],.02,2500911,.58,24),n.body([[l+.02,.79,.79,.79,0,o],[-1.7,.55,.55,.55,0,o]],526603,22),n.body([[11.18,.83,.83,.83,0,o],[11.75,.72,.72,.72,0,o]],4933183,22),n.body([[11.74,.7,.7,.7,0,o],[10.9,.02,.02,.02,0,o]],2301724,22),n.wing([[o,.75,5.3,5.6,.05],[o-.1*r,1.35,6.2,4.7,.045]],[.96,.27*r,0],1250585,2),n.wing([[o-.1*r,1.37,6.25,4.6,.05],[o-.78*r,4,8.35,2.7,.045]],[.96,.27*r,0],(c,h)=>c>.38&&c<.43&&h>.1&&h<.9?10692138:1974567,6);{const c=[.33,.24],h=[[2.2*r,c[0],-3.2],[3.1*r,c[1],-1.6],[3.1*r,c[1],8.2]];for(const[u,d]of[[h[0],h[1]],[h[1],h[2]]]){const f=d[0]-u[0],g=d[2]-u[2],v=Math.hypot(f,g),m=-g/v*.04,p=f/v*.04;n.quad([u[0]-m,u[1],u[2]-p],[d[0]-m,d[1],d[2]-p],[d[0]+m,d[1],d[2]+p],[u[0]+m,u[1],u[2]+p],10692138)}}}return{burners:[[4.55,0,11.65,.66,11],[-4.55,0,11.65,.66,11]]}}function rb(n){n.body([[-33,.04,.04,.04,-.75],[-31.6,.3,.26,.26,-.68],[-29,.7,.66,.62,-.5],[-26.5,1.02,1.05,.95,-.28],[-23.5,1.28,1.34,1.3,-.1],[-20,1.42,1.5,1.5,0],[10,1.42,1.5,1.5,0],[17,1.25,1.3,1.2,.1],[23,.75,.8,.7,.35],[28.6,.06,.08,.08,.6]],15987695,30);for(const s of[-1,1]){n.quad([.04*s,.62,-26.9],[.62*s,.42,-26.7],[.66*s,.86,-25.3],[.04*s,1.08,-25.4],1845043),n.quad([.66*s,.4,-26.6],[.98*s,.05,-26.1],[1.02*s,.4,-25],[.7*s,.82,-25.2],1845043);for(let r=-19.5;r<14;r+=.95)n.quad([1.425*s,.36,r],[1.425*s,.36,r+.24],[1.4*s,.62,r+.24],[1.4*s,.62,r],1845043);n.wing([[1.1*s,-1,-15.2,29.5,.022],[2.2*s,-1,-10.6,25.2,.024],[3.6*s,-.98,-6.6,21.4,.026],[6.2*s,-.94,-1.2,16,.028],[9.4*s,-.9,5.3,9.4,.03],[11.6*s,-.86,9.8,4.7,.03],[12.6*s,-.84,12.6,1.8,.03],[12.8*s,-.84,13.7,.7,.03]],[0,1,0],(r,o,l)=>l<0?13094097:o>.88?14343388:15987695,3);const a=5.4*s;n.body([[4.6,1.35,.5,.75,-1.65,a],[5.2,1.42,.6,.85,-1.65,a],[14,1.42,.65,.8,-1.6,a],[16.4,1.3,.55,.6,-1.5,a]],13094097,20,7),n.quad([a-1.25,-1.2,4.58],[a+1.25,-1.2,4.58],[a+1.25,-2.3,4.58],[a-1.25,-2.3,4.58],1316634);for(const r of[-.65,.65])n.body([[16.2,.55,.55,.55,-1.5,a+r],[17.3,.46,.46,.46,-1.45,a+r],[16.4,.02,.02,.02,-1.45,a+r]],5722443,14)}return n.wing([[0,1.1,11.5,13.2,.03],[0,3.6,16.6,8.6,.035],[0,7.2,20.9,4.6,.035],[0,8.6,23.2,2.4,.035]],[1,0,0],(s,a)=>a>.72||s<.2?15987695:h1[6-Math.min(6,Math.floor((s-.2)/.8*7))],7),{burners:[[4.75,-1.45,17.1,.4,4.5],[6.05,-1.45,17.1,.4,4.5],[-4.75,-1.45,17.1,.4,4.5],[-6.05,-1.45,17.1,.4,4.5]]}}function ob(n){for(const o of[-1,1]){for(let l=0;l<60;l++){const c=l/60,h=(l+1)/60,u=vs(-5.2,4.8,c),d=vs(-5.2,4.8,h),f=l%5===4?9418461:16513002,g=(v,m,p)=>[(.05+.18*v+(3.95-.18)*v*m)*o,.05*v+.75*v*m,p];for(const[v,m,p]of[[0,.1,f],[.1,.12,14250618],[.12,1,f]])n.quad(g(c,v,u),g(h,v,d),g(h,m,d),g(c,m,u),p);n.quad([(.05+.18*c)*o,.05*c,u],[(.05+.18*h)*o,.05*h,d],[.02*o,-1.25*h,d],[.02*o,-1.25*c,u],l%5===4?9418461:15657174)}n.tri([.12*o,.03,-5.2+1.4],[.3*o,.12,2.6],[2.3*o,.62,2.9],15657174)}return{}}const Yl=(n,t,e)=>{const i=(s,a)=>{const r=Math.sin(s*127.1+a*311.7)*43758.5453;return r-Math.floor(r)};return i(Math.floor(n/e),Math.floor(t/e))*.62+i(Math.floor((n+9)/(e*.5)),Math.floor((t+5)/(e*.5)))*.38};function lb(n){const r=l=>(c,h)=>h<-.25?10462892:Yl(c*3,l,2.6)>.5?9081496:8160652,o=[-9.9,-9.2,-8,-6.6,-5,-3,0,4,6.5,7.6];n.body([[-9.9,.03,.03,.03,-.1],[-9.2,.29,.22,.2,-.08],[-8,.58,.42,.36,-.04],[-6.6,.82,.56,.5,0],[-5,1,.66,.6,.02],[-3,1.25,.72,.62,.05],[0,1.5,.72,.62,.05],[4,1.45,.58,.55,.05],[6.5,1.25,.4,.42,.03],[7.6,.95,.24,.28,.02]],(l,c,h)=>l===0?6252398:r(o[l])(h,c),20,1.55),n.body([[-7.3,.04,.03,.04,.4],[-6.7,.36,.38,.2,.42],[-5.8,.46,.62,.2,.44],[-4.8,.46,.6,.2,.46],[-3.7,.34,.36,.2,.55],[-2.6,.08,.1,.1,.72]],4864796,18);for(const l of[-1,1]){n.body([[-3.6,.5,.42,.6,-.12,1.5*l],[-2,.62,.5,.66,-.1,1.55*l],[1.5,.66,.5,.62,-.06,1.45*l],[5,.6,.42,.5,0,1.15*l],[6.6,.55,.36,.4,.02,.85*l]],(h,u)=>u<-.4?10462892:h%2?9081496:8160652,18,5),n.quad([1.02*l,.3,-4.1],[2*l,.3,-3.62],[1.95*l,-.7,-3.3],[1.02*l,-.7,-3.62],1119255),n.quad([1.02*l,.3,-4.1],[2*l,.3,-3.62],[2*l,.32,-3],[1.02*l,.32,-3],9081496),n.quad([2*l,.3,-3.62],[1.95*l,-.7,-3.3],[2*l,-.7,-2.6],[2.05*l,.3,-2.6],8160652),n.wing([[.3*l,-.06,-8.9,6.4,.012],[.95*l,.05,-6.6,5.4,.014],[1.25*l,.14,-4.4,4.4,.016]],[0,1,0],(h,u,d)=>d>0?8160652:10462892,2);const c=(h,u,d)=>u<.05?6252398:d<0?10462892:u>.84?8160652:Yl(h*5*l+3,u*5,1.7)>.52?9081496:8160652;n.wing([[1.7*l,.2,-2.6,8.3,.04],[6.3*l,.02,1.75,2.45,.035],[6.78*l,0,2.6,1,.03]],[0,1,0],c,7),n.wing([[1.55*l,.42,1.7,4.3,.045],[2.75*l,2.75,3.25,2.35,.04],[2.95*l,3.1,3.85,1.35,.035]],[.89,-.46*l,0],(h,u)=>u<.05||h>.95?6252398:u>.72?8160652:Yl(h*3,u*4+2,1.4)>.5?9081496:8160652,5),n.wing([[1.3*l,.06,4.7,3.7,.035],[3.5*l,.02,6.35,2.75,.03],[4.42*l,0,7.45,.8,.03]],[0,1,0],c,4),n.body([[6.4,.54,.36,.4,.02,.68*l],[7.4,.5,.33,.33,.02,.62*l],[8.2,.44,.14,.14,.02,.6*l]],h=>h?5525579:7170662,16,9),n.quad([.2*l,.14,8.19],[1*l,.14,8.19],[1*l,-.1,8.19],[.2*l,-.1,8.19],1380623)}return{burners:[[.6,.02,8.1,.26,5.5],[-.6,.02,8.1,.26,5.5]]}}function cb(n){const a=(r,o)=>r===1||r===4?9410460:o<-.3?8094601:7305085;n.body([[-8.3,.03,.03,.03,-.16],[-7.6,.3,.25,.24,-.13],[-7.4,.38,.32,.29,-.12],[-6.5,.6,.48,.44,-.06],[-5.2,.8,.62,.62,0],[-4.95,.84,.64,.64,0],[-3.4,1,.84,.78,.02],[-1,1.25,.98,.9,.02],[2.4,1.25,.86,.9,0],[4.8,.95,.66,.72,0],[5.9,.64,.6,.6,0]],a,20,1.75),n.body([[-6.5,.04,.03,.04,.38],[-5.9,.36,.38,.2,.42],[-5,.46,.6,.2,.46],[-4.1,.46,.58,.2,.5],[-3.2,.34,.36,.2,.62]],3813922,18);for(const r of[-1,1]){n.body([[-3.5,.42,.5,.5,-.1,1.2*r],[-1.8,.56,.56,.62,-.1,1.25*r],[1.5,.6,.52,.66,-.12,1.2*r],[4.4,.42,.36,.45,-.05,1.05*r]],(l,c)=>c<-.3?8094601:7305085,18,4),n.quad([.84*r,.38,-4.05],[1.62*r,.3,-3.55],[1.6*r,-.56,-3.3],[.84*r,-.58,-3.6],1119255),n.quad([.84*r,.38,-4.05],[1.62*r,.3,-3.55],[1.68*r,.4,-2.6],[.9*r,.44,-2.6],7305085),n.quad([1.62*r,.3,-3.55],[1.6*r,-.56,-3.3],[1.72*r,-.6,-2.4],[1.75*r,.32,-2.4],7305085),r<0&&n.body([[-3.2,.03,.03,.03,.5,-1.15],[-2.5,.16,.17,.1,.5,-1.15],[-1.2,.18,.16,.1,.48,-1.15],[.4,.03,.03,.03,.45,-1.15]],7305085,12);const o=(l,c,h)=>c<.05?6054761:c>.8&&c<.86?9410460:h<0?8094601:7305085;n.wing([[1.2*r,.24,-2.1,6.3,.045],[5.25*r,.08,1,1.8,.04],[5.33*r,.08,1.2,1.5,.03]],[0,1,0],o,6),n.wing([[1.25*r,.42,2.2,3,.05],[2.25*r,2.45,3.7,1.55,.045]],[.9,-.43*r,0],(l,c)=>c<.05||l>.94?6054761:c>.7&&c<.78?9410460:7305085,4),n.wing([[1*r,.02,4.2,2.8,.04],[3.35*r,0,6,1.45,.035]],[0,1,0],o,4),n.body([[2.5,.3,.2,.3,0,1*r],[5.4,.24,.14,.2,0,.95*r],[6.9,.05,.04,.05,0,.92*r]],7305085,12,3)}return n.body([[5.85,.62,.6,.6,0],[6.5,.56,.56,.56,0],[7.2,.46,.46,.46,0]],r=>r?5722700:6973024,20),n.body([[7.19,.45,.45,.45,0],[6.3,.02,.02,.02,0]],1380623,18),{burners:[[0,0,7,.42,6.5]]}}function hb(n){const a=(o,l)=>{const c=Yl(o,l,1.5);return c>.62?5003362:c>.4?7635596:11122365},r=[-10.6,-9.8,-8.4,-6.6,-4.4,-1,3,6.5,9.6];n.body([[-10.6,.03,.03,.03,-.16],[-9.8,.3,.24,.24,-.12],[-8.4,.62,.48,.44,-.05],[-6.6,.84,.66,.58,.02],[-4.4,1,.82,.55,.08],[-1,1.15,.72,.4,.1],[3,1,.5,.32,.1],[6.5,.6,.32,.28,.08],[9.6,.12,.1,.1,.05]],(o,l,c)=>o===0?14146782:l<-.35?12174795:l>.4?5003362:a(c*2,r[o]),20,1.9),n.body([[-7.9,.04,.03,.04,.42],[-7.3,.34,.36,.2,.46],[-6.4,.44,.58,.2,.5],[-5.4,.42,.54,.2,.58],[-4.3,.26,.3,.2,.7]],3878684,18),n.wheel(.18,.72,-8.05,.07,.12);for(const o of[-1,1]){const l=(h,u,d)=>d<0?12174795:u<.04?14146782:a(h*5*o+20,u*8),c=(h,u,d)=>u<.05||h>.97?14146782:d<0?12174795:a(h*5*o+7,u*6+3);n.wing([[.7*o,.12,-6.9,13.2,.02],[1.45*o,.12,-5.3,12.4,.026],[2.4*o,.1,-3.1,10.6,.034],[2.9*o,.09,-2.3,9.2,.04]],[0,1,0],l,3),n.wing([[2.8*o,.09,-2.4,8.7,.042],[6.55*o,0,2.75,2.8,.036],[7.05*o,0,3.8,1.2,.03]],[0,1,0],c,6),n.body([[-3.4,.5,.42,.62,-.42,1.75*o],[-1.5,.62,.52,.7,-.4,1.75*o],[3,.66,.56,.68,-.3,1.72*o],[6,.62,.56,.6,-.14,1.7*o],[7.5,.56,.54,.54,-.06,1.68*o]],(h,u)=>u<0?12174795:7635596,18,3.4),n.quad([1.28*o,.02,-4.1],[2.26*o,.02,-3.6],[2.22*o,-1.02,-3.3],[1.28*o,-1.02,-3.55],1119255),n.quad([2.26*o,.02,-3.6],[2.22*o,-1.02,-3.3],[2.3*o,-1.05,-2.5],[2.33*o,.02,-2.5],11122365),n.quad([1.28*o,.02,-4.1],[1.28*o,-1.02,-3.55],[1.2*o,-1.05,-2.5],[1.2*o,.02,-2.5],11122365),n.body([[7.45,.55,.53,.53,-.06,1.68*o],[8.1,.5,.5,.5,-.04,1.67*o],[8.8,.4,.4,.4,-.02,1.66*o]],h=>h?6116942:8222059,18),n.body([[8.79,.39,.39,.39,-.02,1.66*o],[8,.02,.02,.02,-.02,1.66*o]],1380623,16),n.wing([[2.5*o,.25,4.3,2.9,.05],[3.45*o,2.3,6,1.45,.045]],[.9,-.42*o,0],(h,u)=>u<.06||h>.95?14146782:a(h*3+30,u*4),4),n.wing([[2.4*o,.05,5.7,3.4,.035],[5*o,0,8.1,1.35,.03]],[0,1,0],c,4)}return{burners:[[1.66,-.02,8.6,.38,6],[-1.66,-.02,8.6,.38,6]]}}function ub(n){n.body([[-12.3,.02,.02,.02,-.12],[-10.6,.42,.2,.17,-.1],[-8.6,.88,.42,.32,-.05],[-6.9,1.28,.72,.42,0],[-5.4,1.62,.98,.5,.02],[-3.4,2.1,1.05,.55,.05],[-1,2.75,.98,.55,.05],[1.5,3.1,.82,.5,.05],[4.5,3.05,.62,.42,.05],[7,2.3,.42,.32,.05],[9,.25,.08,.08,.05]],(s,a)=>a>0?2303791:1316379,28,1.12),n.quad([-.06,1.015,-5],[.06,1.015,-5],[.05,1.09,-2.4],[-.05,1.09,-2.4],1316379);for(const s of[-1,1]){n.quad([.4*s,.5,-7.35],[.72*s,.33,-7.15],[.76*s,.4,-6.45],[.42*s,.66,-6.5],4150630),n.wing([[2.3*s,.09,-.4,8,.026],[6*s,.05,2.5,3.7,.026],[6.1*s,.05,2.9,3,.022]],[0,1,0],(r,o,l)=>l>0?2303791:1316379,5);{const o=[[3.5*s,.215,1.9],[5.5*s,.16,3.4],[5.45*s,.145,5.3],[3.5*s,.16999999999999998,6.3]],l=.035;o.forEach((c,h)=>{const u=o[(h+1)%4],d=u[0]-c[0],f=u[2]-c[2],g=Math.hypot(d,f),v=-f/g*l,m=d/g*l;n.quad([c[0]-v,c[1],c[2]-m],[u[0]-v,u[1],u[2]-m],[u[0]+v,u[1],u[2]+m],[c[0]+v,c[1],c[2]+m],5857645)})}const a=2.15*s;n.body([[-.9,.98,.4,.86,-.32,a],[2,.98,.42,.88,-.3,a],[6,.86,.4,.66,-.2,a],[8.2,.62,.34,.4,-.02,a]],(r,o)=>o>.3?2303791:1316379,20,7),n.quad([a-.98*s,.05,-2],[a+1.02*s,.05,-1.3],[a+.86*s,-1.18,-.92],[a-.8*s,-1.18,-.92],395018),n.quad([a-.98*s,.05,-2],[a+1.02*s,.05,-1.3],[a+1*s,.1,-.8],[a-.98*s,.1,-.8],2303791),n.quad([a+1.02*s,.05,-1.3],[a+.86*s,-1.18,-.92],[a+.98*s,-1.18,-.5],[a+1.02*s,.05,-.5],1316379),n.quad([a-.98*s,.05,-2],[a-.8*s,-1.18,-.92],[a-.98*s,-1.18,-.5],[a-.98*s,.05,-.5],1316379),n.body([[-.2,.05,.05,.05,.62,a],[1,.6,.42,.4,.62,a],[2.6,.82,.66,.5,.58,a],[5,.84,.66,.5,.5,a],[7.4,.68,.48,.4,.36,a],[8.6,.5,.36,.34,.26,a]],(r,o)=>o>-.2?2303791:1316379,22),n.wing([[a+.05*s,1,3.5,4.2,.05],[a-.12*s,2.95,5.9,1.75,.045]],[.995,.09*s,0],(r,o)=>o>.74?1316379:2303791,4),n.body([[8.55,.52,.36,.42,.18,a],[8,.02,.02,.02,.18,a]],3814189,18,3)}return{burners:[[2.15,.14,8.4,.42,13],[-2.15,.14,8.4,.42,13]]}}function db(n){n.body([[-8.4,.05,.05,.05,-.02],[-8.2,.13,.12,.12,-.02],[-7.4,.3,.3,.3,-.01],[-6.2,.5,.5,.5,0],[-5,.63,.64,.64,0],[-3.6,.7,.72,.72,0],[-2,.72,.73,.73,0],[-.9,.72,.73,.73,0],[.4,.72,.73,.73,0],[2.4,.72,.73,.73,0],[6.2,.72,.73,.73,0],[6.92,.66,.66,.66,0]],(l,c)=>l>5&&l<9&&c<-.12?14278368:c<-.3?1053206:1513757,28),n.body([[-6.5,.03,.03,.1,.44],[-5.9,.26,.24,.2,.5],[-5.35,.36,.36,.25,.53],[-4.4,.38,.37,.25,.53],[-3.5,.26,.28,.2,.52],[-2.9,.05,.12,.1,.6]],1513757,18);for(const l of[-1,1])n.quad([.06*l,.72,-6.02],[.3*l,.6,-5.88],[.38*l,.68,-5.25],[.16*l,.9,-5.3],7176070),n.body([[-4.35,.03,.05,.05,.04,.62*l],[-4.05,.16,.2,.2,.05,.64*l],[-3.2,.28,.29,.29,.06,.7*l],[-1.9,.4,.33,.33,.06,.75*l],[0,.43,.34,.34,.06,.75*l],[6,.43,.34,.34,.06,.75*l],[6.02,.02,.02,.02,.06,.75*l]],(c,h)=>h<-.3?1053206:1513757,20,3.2),n.wing([[1.05*l,.05,-.58,3.55,.05],[3.4*l,.05,1.33,.88,.05]],[0,1,0],(c,h,u)=>u<0?1053206:h<.08?4867132:h>.8?1908773:1513757,5),n.wing([[.95*l,-.06,3.5,2.4,.07],[2.68*l,-.53,5.7,.68,.06]],[.26*l,.966,0],(c,h,u)=>u<0?1053206:h<.1?4867132:1513757,4),n.rod([.95*l,.02,5.9],[.95*l,.02,7.1],.04,7828332);const o=(l,c,h,u,d)=>{for(let m=0;m<8;m++){const p=m/8,M=(m+1)/8,x=vs(l,c,p),y=vs(l,c,M),w=vs(h,u,p),S=vs(h,u,M),E=d((p+M)/2);for(const A of[-1,1])n.quad([0,x,w],[0,y,S],[.3*A*.5,y,6.27],[.3*A*.5,x,6.27],E);n.quad([-.3/2,x,6.27],[-.3/2,y,6.27],[.3/2,y,6.27],[.3/2,x,6.27],1053206)}for(const m of[c])n.tri([0,m,u],[-.3/2,m,6.27],[.3/2,m,6.27],1053206)};return o(.6,2.04,3.22,4.08,l=>l>.62&&l<.88?15774499:1513757),o(-.6,-1.78,3.2,3.85,()=>1053206),n.body([[6.9,.64,.64,.64,0],[6.91,.52,.52,.52,0]],2763824,24),n.body([[6.86,.42,.42,.42,0],[7.1,.5,.5,.5,0]],7828332,24),n.body([[7.09,.48,.48,.48,0],[6.7,.1,.1,.1,0]],1775896,24),{burners:[[0,0,7.05,.46,9]]}}function fb(n){n.body([[-18.6,.05,.05,.05,-1.25],[-18.4,.5,.45,.42,-1.25],[-17.8,1.05,.95,.75,-1.2],[-16.8,1.6,1.5,1.05,-1.1],[-15.6,2.02,2.05,1.3,-1],[-14.6,2.25,2.55,1.45,-.9],[-13.6,2.42,3.05,1.6,-.75],[-12.4,2.55,3.25,1.75,-.6],[-10.5,2.62,3.2,1.85,-.5],[9.5,2.62,3.1,1.9,-.45],[14.2,2.7,3,1.85,-.45],[14.6,2.6,2.85,1.75,-.45]],(o,l)=>o<1?3487546:l<-.42?1776928:o<3?l<.35?1776928:15658730:o<6&&l<.05?1776928:15658730,40,2.7),n.body([[14.6,2.6,2.85,1.75,-.45],[14.65,.02,.02,.02,-.2]],12171184,40,2.7);for(const o of[-1,1]){n.quad([0,1.5,-15.08],[.78*o,1.44,-14.95],[.72*o,2.3,-13.9],[0,2.38,-13.92],1776928);for(let l=0;l<9;l++){const c=-9+l*2.05;n.quad([2.66*o,.95,c],[2.66*o,.95,c+.42],[2.67*o,.62,c+.42],[2.67*o,.62,c],4868940)}n.quad([.08*o,1.55,-14.98],[.72*o,1.5,-14.88],[.66*o,2.2,-14],[.08*o,2.28,-14.05],1317408),n.quad([.82*o,1.47,-14.84],[1.4*o,1.27,-14.52],[1.26*o,2.02,-13.78],[.76*o,2.18,-13.96],1317408),n.quad([1.5*o,1.2,-14.42],[1.92*o,.9,-13.78],[1.72*o,1.72,-13.22],[1.36*o,1.97,-13.7],1317408),n.quad([.2*o,2.7,-12.75],[.75*o,2.67,-12.75],[.75*o,2.7,-12.15],[.2*o,2.73,-12.15],1317408),n.wing([[2.2*o,-1.95,-10.2,22.6,.02],[2.75*o,-1.95,-7.6,20.2,.026],[3.7*o,-1.93,-2.2,14.7,.045],[4.6*o,-1.9,1.1,11.3,.075],[6*o,-1.88,2.75,9.55,.085],[11.5*o,-1.75,8.35,3.6,.09],[11.9*o,-1.74,9.3,2.5,.07]],[0,1,0],(l,c,h)=>h<0?1776928:c<.05||l>.55&&c<.12?5593180:c>.985||l>.96?1776928:15658730,4),n.quad([2.8*o,-1.62,10.35],[10.9*o,-1.6,10.05],[10.9*o,-1.6,10.3],[2.8*o,-1.6,10.62],3882304),n.quad([2.2*o,2.12,-10],[2.2*o,2.12,8.2],[2.24*o,2,8.2],[2.24*o,2,-10],10132118),n.body([[8.2,.3,.05,.3,2.1,1.4*o],[8.9,.85,.65,.8,2.1,1.42*o],[10.2,1.18,1.2,1.1,2.15,1.45*o],[12,1.34,1.5,1.3,2.2,1.55*o],[14.8,1.42,1.55,1.4,2.2,1.62*o],[15.6,1.3,1.35,1.3,2.2,1.62*o],[15.65,.05,.05,.05,2.2,1.62*o]],l=>l<1?1776928:l>4?14474454:15658730,24,2.6),n.body([[15.5,.25,.25,.25,2.75,1.75*o],[16.7,.55,.55,.55,2.95,1.75*o]],3815478,18)}n.wing([[0,2.4,7.6,7.3,.075],[0,3.3,9.1,6.5,.08],[0,10.6,15.9,2.75,.08]],[1,0,0],(o,l)=>l<.05||o>.985||l>.6&&l<.68&&o>.3?1776928:o>.3&&l>.68?15132385:15658730,8);for(const[o,l]of[[0,1.75],[1.4,-.7],[-1.4,-.7]]){const c=l>0?.35:.12;n.body([[14.4,.42,.42,.42,l,o],[15,.72,.72,.72,l+c*.3,o],[16.2,1.02,1.02,1.02,l+c*.7,o],[17.5,1.17,1.17,1.17,l+c,o]],h=>h%2?5920080:7038302,26),n.body([[17.48,1.14,1.14,1.14,l+c,o],[15.2,.3,.3,.3,l+c*.3,o]],2170654,24)}return n.wing([[-2.5,-2.05,14.2,2.5,.12],[2.5,-2.05,14.2,2.5,.12]],[0,1,0],(o,l,c)=>c<0?1776928:11842478,2),{burners:[[0,2.1,17.4,1.05,24],[1.4,-.58,17.4,1.05,24],[-1.4,-.58,17.4,1.05,24]]}}function pb(n){n.body([[-44,.04,.04,.04,-.4],[-42.5,.5,.5,.5,-.37],[-39,1.35,1.35,1.35,-.28],[-34,2.2,2.2,2.2,-.15],[-27,2.95,2.95,2.95,-.05],[-19,3.32,3.32,3.32,0],[-11,3.38,3.38,3.38,0],[-3,3.38,3.38,3.38,0],[9,3.36,3.36,3.36,0],[18,3.05,3.05,3.05,.1],[26,2.35,2.35,2.35,.3],[33,1.4,1.4,1.4,.6],[38,.45,.45,.45,.85],[39,.05,.05,.05,.9]],(a,r)=>r<-.25?1382170:a===4&&r>-.1&&r<.12?13620182:1908772,36);for(const a of[-1,1]){n.quad([.03*a,3.4,-3],[.07*a,3.4,-3],[.07*a,3.4,9.4],[.03*a,3.4,9.4],3817285),n.wing([[1.9*a,-.5,-36,4.8,.06],[6.4*a,-.5,-32.2,1.7,.06]],[0,1,0],(o,l,c)=>c<0?1382170:l<.06?3356476:1908772,4),n.wing([[2.6*a,-.7,-7.5,21,.045],[10.6*a,-.7,4,9.2,.05]],[0,1,0],(o,l,c)=>c<0?1382170:l<.05?3356476:l>.84?2369581:1908772,6);const r=10.85*a;n.body([[-8.1,1.42,1.42,1.42,-1.95,r],[-7.6,1.62,1.62,1.62,-1.85,r],[-5,1.8,1.8,1.8,-1.42,r],[0,1.85,1.85,1.85,-.85,r],[6,1.85,1.85,1.85,-.65,r],[12,1.8,1.8,1.8,-.85,r],[15.5,1.68,1.68,1.68,-1.05,r]],(o,l)=>o===0?4014664:l<-.3?1382170:1908772,28),n.body([[-11.6,.02,.02,.02,-2.55,r],[-9.3,.72,.72,.72,-2.13,r],[-7.9,1.12,1.12,1.12,-1.9,r],[-6.4,1.05,1.05,1.05,-1.65,r]],o=>o===0?2764339:2303530,24),n.body([[-8,1.38,1.38,1.38,-1.94,r],[-6.3,1.05,1.05,1.05,-1.65,r]],526602,24),n.body([[15.5,1.68,1.68,1.68,-1.05,r],[15.3,.02,.02,.02,-1.05,r]],2500651,28);for(const[o,l]of[[1,1],[1,-1],[-1,1],[-1,-1]])n.body([[14.6,.24,.24,.24,-1.05+l*.72,r+o*.72],[16.3,.62,.62,.62,-1.05+l*.76,r+o*.76]],13081146,16),n.body([[16.29,.59,.59,.59,-1.05+l*.76,r+o*.76],[15,.15,.15,.15,-1.05+l*.72,r+o*.72]],1644310,16)}return n.wing([[0,1.6,22.5,10.5,.05],[0,10.4,31.5,4,.05]],[1,0,0],(a,r)=>r<.05?3356476:a>.62&&a<.72&&r>.05?13620182:1908772,7),{burners:[-1,1].flatMap(a=>[[1,1],[1,-1],[-1,1],[-1,-1]].map(([r,o])=>[10.85*a+r*.76,-1.05+o*.76,16.25,.55,22]))}}const mb={stunt:u1,cessna:Q_,spitfire:n=>tb(n),hornet:eb,jumbo:n=>nb(n),triplane:n=>ib(n),warthog:n=>sb(n),blackbird:n=>ab(n),concorde:n=>rb(n),raptor:n=>lb(n),lightning:n=>cb(n),felon:n=>hb(n),darkstar:n=>ub(n),paper:n=>ob(n),x15:n=>db(n),shuttle:n=>fb(n),skylon:n=>pb(n)},jf=new Map;function au(n,t=0){const e=`${n} ${t}`;let i=jf.get(e);if(!i){const s=new J_,a=(mb[n]??u1)(s,Yf[t]??Yf[0]);jf.set(e,i={props:[],burners:[],...a,g:s.mesh()})}return i}const Kf=new Map;function gb(n,t,e){const i=`${n} ${e}`,s=Kf.get(i);if(s)return s;const a=au(n,t).g,r=a.getAttribute("position"),o=a.getAttribute("normal"),l=ns(n),c=[.12,.38,.66][e],h=[.022,.012,.005][e]*l.nose,u=-.5,d=-.866,f=[];for(let v=0;v<r.count;v+=3){let m=1;for(let p=v;p<v+3;p++)m=Math.min(m,o.getY(p)*u+o.getZ(p)*d);if(!(m<c))for(let p=v;p<v+3;p++){const M=h*Math.min(1,(m-c)*6+.25);f.push(r.getX(p)+o.getX(p)*M,r.getY(p)+o.getY(p)*M,r.getZ(p)+o.getZ(p)*M)}}const g=new ye;return g.setAttribute("position",new oe(f.length?f:[0,0,0,0,0,0,0,0,0],3)),Kf.set(i,g),g}class xr extends mn{constructor(t,e=0,i=0){super(),this.paint=e,this.mesh=new Jt(au("stunt",e).g,new Qe({glslVersion:We,vertexShader:K_,fragmentShader:Z_,side:Fe,transparent:i>0,...i>0?Yi:{},depthWrite:i===0,uniforms:{...zt,uGhost:{value:i}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i?6:2,this.blur=new sr({color:5857900,transparent:!0,opacity:i?.06:.16,...Yi,depthWrite:!1,side:Fe});for(const s of[15738904,1634400,15790320,16053492,16053492]){const a=new Jt(xr.bulb,new sr({color:s}));a.frustumCulled=!1,this.lamps.add(a)}if(this.lamps.visible=!1,i&&this.lamps.scale.setScalar(0),this.add(this.mesh,this.spin,this.fire,this.glow,this.lamps),this.glow.visible=!1,!i)for(const s of this.air){const a=new Jt(this.mesh.geometry,s);a.renderOrder=7,a.frustumCulled=!1,this.glow.add(a)}this.become(t)}craft="";mesh;spin=new mn;fire=new mn;burn=0;wide=0;glow=new mn;hotness=0;static disc=new Yu(1,40);static flame=new Ku(1,1,16,1,!0).rotateX(Math.PI/2).translate(0,0,.5);static bulb=new Ju(1,10,8);lamps=new mn;lampR=.05;blur;hot=[16742954,16763024,10470655].map((t,e)=>new sr({color:t,transparent:!0,opacity:[.3,.5,.75][e],...Yi,blendDst:l0,depthWrite:!1,side:Fe}));air=[16730652,16747082,16765608].map(t=>new sr({color:t,transparent:!0,opacity:0,...Yi,blendDst:l0,depthWrite:!1,side:Fe}));become(t){if(t=ns(t).id,t===this.craft)return;this.craft=t;const e=au(t,this.paint);this.mesh.geometry=e.g,this.spin.clear(),this.fire.clear(),this.glow.children.forEach((i,s)=>{i.geometry=gb(t,this.paint,s)});{const i=e.g.getAttribute("position"),s=[0,0,0],a=[0,0,0],r=[0,0,0],o=(l,c)=>{l[0]=i.getX(c),l[1]=i.getY(c),l[2]=i.getZ(c)};for(let l=0;l<i.count;l++)i.getX(l)<s[0]&&o(s,l),i.getX(l)>a[0]&&o(a,l),i.getZ(l)>r[2]&&o(r,l);[s,a,r,s,a].forEach((l,c)=>this.lamps.children[c]?.position.set(l[0],l[1],l[2])),this.lampR=Math.max(.06,(a[0]-s[0])*.0065)}for(const[i,s,a,r]of e.props){const o=new Jt(xr.disc,this.blur);o.position.set(i,s,a),o.scale.setScalar(r),o.renderOrder=7,o.frustumCulled=!1,this.spin.add(o)}for(const[i,s,a,r,o]of e.burners)[1,.72,.45].forEach((l,c)=>{const h=new Jt(xr.flame,this.hot[c]);h.position.set(i,s,a),h.scale.set(r*l,r*l,o*l),h.userData.l=o*l,h.userData.r=r*l,h.renderOrder=7,h.frustumCulled=!1,this.fire.add(h)})}lights(t,e){if(this.lamps.visible=t>.02,!this.lamps.visible)return;const i=e%1.3,s=i<.05||i>.16&&i<.21;this.lamps.children.forEach((a,r)=>{a.scale.setScalar(this.lampR*t*(r>2?s?1.7:0:1)+1e-5)})}heat(t,e,i){this.hotness+=(t-this.hotness)*(1-Math.exp(-e*1.5));const s=this.hotness;this.glow.visible=s>.01,this.glow.visible&&this.air.forEach((a,r)=>{a.opacity=[.55,.6,.7][r]*Math.max(0,Math.min(1,s*1.6-r*.3))*(1+.07*Math.sin(i*37+r*2.1)+.05*Math.sin(i*91+r))})}engine(t,e,i,s=0){this.wide+=(s-this.wide)*(1-Math.exp(-e*2));const a=this.wide**2;this.burn+=(t-this.burn)*(1-Math.exp(-e*5)),this.fire.visible=this.burn>.02,this.fire.visible&&(this.fire.children.forEach((r,o)=>{r.scale.z=r.userData.l*this.burn*(1+.08*Math.sin(i*61+o*2))*(1+1.6*a),r.scale.x=r.scale.y=r.userData.r*(1+3.5*a)}),this.hot.forEach((r,o)=>{r.opacity=[.3,.5,.75][o]*(1-.62*a)}))}}const vb=Wt+"in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",Or=`
uniform sampler2D uDepth; uniform mat4 uUnview; uniform vec4 uLens;
vec3 rayOf(vec2 uv) { return mat3(uUnview) * vec3((uv * 2.0 - 1.0) * uLens.xy, -1.0); }
float depthOf(vec2 uv) { float z = texelFetch(uDepth, ivec2(uv * vec2(textureSize(uDepth, 0))), 0).r; return z >= 0.9999999 ? 1e6 : uLens.z * uLens.w / (uLens.w - z * (uLens.w - uLens.z)); }
`,d1=`
float before(vec2 at, float d) { if (d > 9e5) return 1.0; vec2 m = exp2(at * 20.0) - 1.0; float w = max(m.y, m.x * 0.12 + 15.0); return smoothstep(m.x - 1.7 * w, m.x + 1.5 * w, d); }
`,kc=d1+`
uniform sampler2D uSkyKept, uSkyFar; uniform vec3 uSkyIs;
vec3 veil(vec3 c, vec3 p) { if (uSkyIs.z < 0.5) return c; vec2 uv = gl_FragCoord.xy * uSkyIs.xy; vec4 h = texture(uSkyKept, uv); float t = pow(max(h.a, 1e-4), before(texture(uSkyFar, uv).rg, length(p))); return c * t + h.rgb * (1.0 - t) / max(1.0 - h.a, 1e-3); }
`,xb=Wt+vn+Or+`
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
float map_(vec2 q, float k, float foot) { return piece(q * k, max(0.0, log2(foot * k / 62.5))); }
float mackerel(vec2 q, float foot) {
  // the map less itself blurred is its smallest heaps alone; long slow swells and gaps lie over them, and where the weather is thin there are none
  float m = map_(q, 1.35, foot) - piece(q * 1.35, 4.2), n = map_(q.yx + 0.37, 2.1, foot) - piece((q.yx + 0.37) * 2.1, 4.2), swell = sin(dot(q, vec2(31.0, 13.0)) + 5.0 * piece(q * 0.21, 3.0) + 9.0 * wide_) * (1.0 - smoothstep(150.0, 500.0, foot)), gap = piece(q * 0.33 + 0.71, 2.5);
  return smoothstep(0.0, 0.34, 0.80 * m + 0.50 * n + 0.09 * swell + 0.80 * (gap - 0.5) + 0.9 * wide_ + 0.45 * (uSheets.x - 0.62));
}
float tails(vec2 q, float foot) {
  // ice falling out of the wind: long threads that hook and part, in some places and not in others
  vec2 w = q + 0.34 * vec2(piece(q * 0.11, 3.5), piece(q.yx * 0.09 + 0.4, 3.5)) + 0.035 * vec2(piece(q * 0.7, 2.0), piece(q.yx * 0.63 + 0.2, 2.0)); w = mat2(0.86, 0.51, -0.51, 0.86) * w;
  float place = piece(w * vec2(0.13, 0.21), 2.0), a = map_(w * vec2(0.22, 1.3), 1.0, foot), b = map_(w * vec2(0.52, 3.7) + 0.31, 1.0, foot), c = map_(w * vec2(1.3, 9.1) + 0.67, 1.0, foot * 3.0);
  return smoothstep(0.62, 1.25, 0.66 * place + 0.34 * a + 0.30 * b + 0.18 * c + 0.45 * wide_ + 0.30 * (uSheets.z - 0.45)) * (0.25 + 0.75 * b);
}
vec4 sheet(vec3 d, float px, float height, bool high, out float t) {
  float lo = height - uEye, bow = max((1.0 - d.y * d.y) / 12756274.0, 1e-12), dl = d.y * d.y + 4.0 * bow * lo; t = 0.0; if (dl <= 0.0 || (high ? uSheets.z + uSheets.w : uSheets.x) < 0.005) return vec4(0.0, 0.0, 0.0, 1.0);
  float s = sqrt(dl); if (lo > 0.0) { if (d.y + s <= 0.0) return vec4(0.0, 0.0, 0.0, 1.0); t = 2.0 * lo / (d.y + s); } else { if (d.y >= 0.0) return vec4(0.0, 0.0, 0.0, 1.0); t = 2.0 * -lo / (-d.y + s); }
  field(d.xz * t, 0.0); vec2 q = (d.xz * t) * uCloudAt.z + uCloudAt.xy; float foot = 0.4 * t * px / sqrt(max(s, 0.03)), mu = dot(d, uSun), much, lit = 1.0, slant = 1.0 / max(s, 0.16);
  if (high) {
    // a veil of ice bends the sun by twenty-two degrees and no less: a ring, red within
    float ring = acos(clamp(mu, -1.0, 1.0)) * 57.2958 - 21.7, v = uSheets.w * (0.20 + 0.16 * piece(q * 0.17, 2.0)); much = v * slant + 1.25 * uSheets.z * tails(q, foot) * mix(1.0, slant, 0.35);
    lit = 1.0; vec3 c = uSkyUp * 0.75 + uSunlight * (0.26 + 0.16 * pow(max(mu, 0.0), 8.0) + 0.4 * pow(max(mu, 0.0), 60.0)) + uWarm * 0.30 * uHour.x + uHour.z * vec3(0.5, 0.56, 0.7);
    vec3 halo = vec3(exp(-pow(ring / 0.75, 2.0)), exp(-pow((ring - 0.55) / 0.85, 2.0)), exp(-pow((ring - 1.0) / 1.0, 2.0))) * step(-3.0, ring) + 0.35 * smoothstep(-0.3, 0.6, ring) * exp(-max(ring, 0.0) / 4.5);
    c += uSunlight * halo * 0.55 * smoothstep(0.1, 0.8, uSheets.w) * (lo > 0.0 ? 1.0 : 0.0); float T = exp(-much), fog, w = lost(d * t, fog); float near = smoothstep(20.0, 260.0, abs(lo)); T = mix(1.0, T, near); return vec4(mix(c, skyBy(clamp(t / 8000.0, 1.0, 35.0), d), w) * (1.0 - T), T);
  }
  float cells = 0.0, side = 0.0; if (uSheets.y > 0.01) { cells = mackerel(q, foot); side = cells - mackerel(q + uSun.xz * 0.016, foot); }
  float flat_ = uSheets.x * max(0.0, 1.1 + 1.3 * piece(q * 0.21 + 0.13, 2.2) + 1.6 * wide_); much = mix(flat_ * slant, 2.6 * cells * smoothstep(0.0, 0.25, uSheets.x) * mix(1.0, slant, 0.3), uSheets.y);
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
    float next = t0 + L * pow(min((float(i) + 1.0) / many, 1.0), bend_), dt = next - last, from = last; last = next; vec3 p = d * (from + dt * off); p.y += sag(p); field(p.xz, from + dt * off);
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
}`,yb=Wt+Or+`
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
}`,wb=Wt+vn+Or+`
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
}`,Mb=Wt+Or+`
in vec2 vUv; out vec4 o; uniform sampler2D uFrom;
void main() {
  ivec2 n = textureSize(uFrom, 0), at = ivec2(gl_FragCoord.xy); float d = min(depthOf(vUv), 9000.0), w = 0.0; vec4 s = vec4(0.0);
  // a four by four box twice over: the pattern the rays were started in still cancels to nothing, and one ray's luck is a soft blot, not a square
  for (int j = -3; j < 4; j++) for (int i = -3; i < 4; i++) { ivec2 q = clamp(at + ivec2(i, j), ivec2(0), n - 1); float e = min(depthOf((vec2(q) + 0.5) / vec2(n)), 9000.0), k = float((4 - abs(i)) * (4 - abs(j))) * (exp(-4.0 * abs(log(e / d))) + 1e-4); s += k * texelFetch(uFrom, q, 0); w += k; }
  o = s / w;
}`,f1=d1+`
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
}`,or=n=>({mx:hn(n.lon),my:rn(n.lat),alt:n.alt,k:zr(n.lat)});class _b{mx=0;my=0;alt=0;k=1;at={lon:0,lat:0,alt:0};set(t){this.at=t,this.mx=hn(t.lon),this.my=rn(t.lat),this.alt=t.alt,this.k=zr(t.lat)}see(t){return[Kn(hn(t.lon)-this.mx)*this.k,t.alt-this.alt,(rn(t.lat)-this.my)*this.k]}place(t,e){const i=this.k/e.k;t.position.set(Kn(e.mx-this.mx)*this.k,e.alt-this.alt,(e.my-this.my)*this.k),t.scale.set(i,1,i)}}const Rn=[{name:"Rainbow",bands:[16726832,16749824,16766474,3458905,689407,6184166,12540658]},{name:"Sunset",bands:[16769162,16757847,16742989,15877994,10893964,5910415,2827366]},{name:"Sea",bands:[15400949,11071712,6084310,2861529,2061513,1787550,1452646]},{name:"Smoke",bands:[16777215,16053494,15329774,16777215,15329774,16053494,16777215]},{name:"Candy",bands:[16736162,16777215,16736162,16777215,16736162,16777215,16736162]},{name:"Wasp",bands:[16766474,1710618,16766474,1710618,16766474,1710618,16766474]},{name:"Forest",bands:[15333288,11918683,7126858,3119440,1733458,1200191,799532]},{name:"Red",bands:[12785180,14492198,15740976,16071736,15740976,14492198,12785180]},{name:"Orange",bands:[14244864,15757320,16745490,16748576,16745490,15757320,14244864]},{name:"Yellow",bands:[14723072,15908362,16765466,16768060,16765466,15908362,14723072]},{name:"Green",bands:[1542716,2139722,2932826,3985e3,2932826,2139722,1542716]},{name:"Blue",bands:[677304,944854,1736944,3182842,1736944,944854,677304]},{name:"Violet",bands:[5909160,7354566,9063648,10117356,9063648,7354566,5909160]},{name:"Pink",bands:[13904512,15484054,16409260,16742584,16409260,15484054,13904512]},{name:"White",bands:[14212324,15527924,16777215,16777215,16777215,15527924,14212324]},{name:"Ember",bands:[3803652,11017734,16734730,16760896,16734730,11017734,3803652],does:1},{name:"Neon",bands:[16716947,3149884,3149884,58879,3149884,3149884,16716947],does:2},{name:"Aurora",bands:[736604,1212522,3135114,10354608,4638920,5921488,8007582],does:3},{name:"Finish flag",bands:[16777215,16777215,16777215,16777215,16777215,16777215,16777215],does:4},{name:"Gold dust",bands:[9067018,13142552,15250480,16767072,15250480,13142552,9067018],does:5},{name:"Shock wave",bands:[10474751,13166847,15792895,16777215,15792895,13166847,10474751],does:6}],ru=3.2,kh=48,Zf=96,Jf=600,Pc=n=>Math.max(ru,n*.5),bb=Wt+hi+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uPixel, uHalf;
in vec3 position; in vec3 wing; in vec2 at; out vec3 vP; out float vX; out float vT;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float d = length(p);
  // never thinner than a few pixels, however far: the sky is meant to be read from a distance
  float half_ = max(uHalf, d * uPixel * 1.6);
  p += wing * at.x * half_; p = bend(p); vP = p; vX = at.x * 0.5 + 0.5; vT = at.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,Sb=Wt+vn+kc+`
uniform vec3 uBands[7]; uniform float uDone, uGlow, uDoes, uLeast, uShow; uniform vec2 uNear; in vec3 vP; in float vX; in float vT; out vec4 o;
void main() {
  // how near the eye it is, asked at every point: asked at its corners, which at speed are thirty metres apart, the whole near end of it brightened and
  // paled ten times a second as they went by
  float d = length(vP), edge = smoothstep(0.0, 0.03 + fwidth(vX), vX) * smoothstep(0.0, 0.03 + fwidth(vX), 1.0 - vX), a_ = 0.9 * uShow * edge * smoothstep(uNear.x * 0.35, uNear.x, d) * mix(0.55, 1.0, smoothstep(uNear.x, uNear.y, d)) * (1.0 - smoothstep(60000.0, 110000.0, d)); if (a_ < uLeast) discard;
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
}`,Qf=n=>(Rn[n]??Rn[0]).bands.map(t=>{const e=new ge(t);return new O(e.r,e.g,e.b)});class Ea{constructor(t=0,e=ru,i=!1){this.dye=t,this.thin=i,this.mat=new Qe({glslVersion:We,vertexShader:bb,fragmentShader:Sb,transparent:!0,...Yi,depthWrite:!1,side:Fe,uniforms:{...zt,uLeast:{value:.004},uShow:{value:1},uPixel:{value:.001},uHalf:{value:e},uNear:{value:new Vt(4,26)},uDone:{value:-1},uGlow:{value:0},uDoes:{value:0},uBands:{value:[]}}}),this.solid=this.mat.clone(),this.solid.uniforms={...this.mat.uniforms,uLeast:{value:.88}},this.solid.colorWrite=!1,this.solid.depthWrite=!0,this.solid.polygonOffset=!1,this.mat.uniforms.uDoes.value=Rn[t]?.does??0,this.mat.uniforms.uBands.value=Qf(t),this.mats.set(t,this.mat)}group=new mn;mat;solid;lengths=[];mats=new Map;static of(t,e,i=ru){const s=new Ea(e,i),a=[],r=3;for(let l=0;l<t.n-1;l++)for(let c=0;c<r;c++)a.push(c?Fn(t,(l+c/r)/t.hz):je(t,l));a.push(je(t,t.n-1));const o=t.ink??[{from:0,dye:e}];return o.forEach((l,c)=>{const h=Math.min(a.length-1,(o[c+1]?.from??1/0)*r);if(l.dye!==Vi)for(let u=l.from*r;u<h;u+=kh)s.length(a.slice(u,Math.min(u+kh,h)+1),u/r/t.hz,1/r/t.hz,l.dye)}),s}*grow(t){for(let e=0;e<t.n-1;e+=Jf){const i=$l(t,e,e+Jf),s=B_(i),a=i.ink??[{from:0,dye:this.dye}];let r=0;a.forEach((o,l)=>{const c=Math.min(i.n-1,a[l+1]?.from??1/0);for(;s[r]<o.from;)r++;for(;r<s.length-1&&s[r]<c;){const h=[s[r]];let u=0;for(;r<s.length-1&&s[r]<c&&h.length<=kh&&u<15e3;)u+=Math.hypot(...Me(je(i,s[r]).at,je(i,s[r+1]).at)),h.push(s[++r]);o.dye!==Vi&&this.length(h.map(d=>je(i,d)),0,0,o.dye,h.map(d=>(e+d)/t.hz))}}),yield}}get show(){return this.mat.uniforms.uShow.value}set show(t){this.mat.uniforms.uShow.value=t,this.group.visible=t>.004}set half(t){this.mat.uniforms.uHalf.value=t}ink(t){let e=this.mats.get(t);return e||(e=this.mat.clone(),e.uniforms={...this.mat.uniforms,uDoes:{value:Rn[t]?.does??0},uBands:{value:Qf(t)}},this.mats.set(t,e)),e}paint(t){if(t===this.dye)return;this.dye=t;const e=this.open;e&&(e.l.mesh.geometry.setDrawRange(0,(e.n-1)*6),this.open=null),this.joined=t!==Vi&&!!this.last&&!!e}joined=!1;under(t){if(this.thin){t.renderOrder=4;return}const e=new Jt(t.geometry,this.solid);e.renderOrder=4.5,e.frustumCulled=t.frustumCulled,t.add(e)}length(t,e,i,s,a){const r=or(t[0].at),o=[],l=[],c=[],h=[],u=new ye;t.forEach((f,g)=>{const v=((f.at.lon-t[0].at.lon+540)%360-180)/360*r.k,m=(or(f.at).my-r.my)*r.k,p=f.at.alt-r.alt,M=Bn(f.q);for(const x of[-1,1])o.push(v,p,m),l.push(...M),c.push(x,a?a[g]:e+g*i);if(g){const x=g*2;h.push(x-2,x-1,x,x,x-1,x+1)}}),u.setAttribute("position",new oe(o,3)),u.setAttribute("wing",new oe(l,3)),u.setAttribute("at",new oe(c,2)),u.setIndex(h),u.computeBoundingSphere(),u.boundingSphere.radius+=200;const d={mesh:new Jt(u,this.ink(s)),anchor:r};return d.mesh.renderOrder=5,d.mesh.frustumCulled=!0,this.group.add(d.mesh),this.under(d.mesh),this.lengths.push(d),d}push(t,e){if(this.dye===Vi){this.t+=1/e,this.last=null;return}this.joined&&this.last&&(this.joined=!1,this.lay(this.last,this.t)),this.lay(t,this.t+1/e)}follow(t,e){if(this.dye===Vi){this.t+=e,this.since=0,this.last=null;return}this.since+=e,this.joined&&this.last&&(this.joined=!1,this.lay(this.last,this.t)),!this.open||this.since>=.1?this.lay(t,this.t+(this.open?this.since:0)):this.end(t,this.t+this.since)}open=null;t=0;since=0;last=null;lay(t,e){if(this.open&&this.open.n>=Zf){const{l:i,n:s}=this.open;i.mesh.geometry.setDrawRange(0,(s-1)*6),this.open=null,this.last&&this.lay(this.last,this.t)}if(!this.open){const i=new ye,s=(Zf+1)*2,a=[],r=c=>new se(new Float32Array(s*c),c).setUsage(Sr);for(let c=2;c<s;c+=2)a.push(c-2,c-1,c,c,c-1,c+1);i.setAttribute("position",r(3)),i.setAttribute("wing",r(3)),i.setAttribute("at",r(2)),i.setIndex(a);const o=new Jt(i,this.ink(this.dye));o.renderOrder=5,o.frustumCulled=!1,this.group.add(o),this.under(o);const l={mesh:o,anchor:or(t.at)};this.lengths.push(l),this.open={l,first:{...t.at},n:0}}this.open.n++,this.put(this.open.n-1,t,e),this.end(t,e),this.t=e,this.since=0,this.last={at:{...t.at},q:[...t.q]}}end(t,e){const i=this.open;this.put(i.n,t,e),i.l.mesh.geometry.setDrawRange(0,i.n*6)}put(t,e,i){const{l:s,first:a}=this.open,r=s.anchor,o=s.mesh.geometry,l=Bn(e.q),c=Ve(e.q),h=this.behind?le(e.at,-c[0]*this.behind,-c[1]*this.behind,-c[2]*this.behind):e.at,u=((h.lon-a.lon+540)%360-180)/360*r.k,d=h.alt-r.alt,f=(or(h).my-r.my)*r.k,g=o.getAttribute("position"),v=o.getAttribute("wing"),m=o.getAttribute("at");for(const p of[0,1])g.setXYZ(t*2+p,u,d,f),v.setXYZ(t*2+p,...l),m.setXY(t*2+p,p*2-1,i);for(const p of[g,v,m])p.addUpdateRange(t*2*p.itemSize,2*p.itemSize),p.needsUpdate=!0}clearOf(t){this.mat.uniforms.uNear.value.set(t*.3,t*1.05)}behind=0;get tip(){if(!this.open)return null;const{l:t,n:e}=this.open,i=t.mesh.geometry.getAttribute("position"),s=e*2;return le({lon:(t.anchor.mx??0)*360-180,lat:An(t.anchor.my),alt:t.anchor.alt},i.getX(s),i.getY(s),i.getZ(s))}clear(){for(const t of this.lengths)this.group.remove(t.mesh),t.mesh.geometry.dispose();this.lengths.length=0,this.open=null,this.last=null,this.joined=!1,this.t=this.since=0}update(t,e){this.mat.uniforms.uPixel.value=e;for(const i of this.lengths)t.place(i.mesh,i.anchor)}dispose(){this.clear();for(const t of this.mats.values())t.dispose();this.solid.dispose(),this.mats.clear()}}const lr=8,Lc=4,ou=62,Eb=38,Tb=230,Ab=16,Rb=15,Ph=60,tp=n=>{n.rng=n.rng+1831565813|0;let t=Math.imul(n.rng^n.rng>>>15,1|n.rng);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function Cb(n,t,e,i=1,s=0){const a=[];for(let r=0;r<Lc;r++)for(let o=0;o<lr;o++)a.push({row:r,col:o,alive:!0});return{over:n,floor:t,wave:i,saucers:a,x:0,way:1,down:0,bombs:[],next:60,rng:e|0,score:s,state:"on",tick:0}}const Bo=(n,t)=>le(n.over,(t.col-(lr-1)/2)*ou+n.x,(Lc-1-t.row)*Eb-n.down,0),pc=n=>n.saucers.reduce((t,e)=>t+(e.alive?1:0),0);function kb(n){if(n.state!=="on")return;n.tick++;const t=pc(n);if(!t){n.state="cleared";return}const e=(16+8*n.wave)*(1+2.6*(1-t/(lr*Lc))**2);n.x+=n.way*e/Ph;let i=0,s=1/0;for(const a of n.saucers)a.alive&&(i=Math.max(i,n.way*((a.col-(lr-1)/2)*ou+n.x)),s=Math.min(s,Bo(n,a).alt));if(i>Tb+(lr-1)/2*ou&&(n.way=n.way>0?-1:1,n.down+=Ab),s<n.floor){n.state="landed";return}if(--n.next<=0){const a=Math.floor(tp(n)*lr),r=n.saucers.filter(o=>o.alive&&o.col===a).sort((o,l)=>l.row-o.row)[0];if(r){const o=Bo(n,r);n.bombs.push({at:{...o,alt:o.alt-6},v:30,age:0})}n.next=Math.round((40+tp(n)*60)/(1+.25*n.wave))}for(const a of n.bombs)a.v=Math.min(110,a.v+9.81/Ph),a.at={...a.at,alt:a.at.alt-a.v/Ph},a.age++}function p1(n,t,e=Rb){for(const i of n.saucers){if(!i.alive)continue;const s=Me(Bo(n,i),t);if(Math.hypot(s[0],s[1]*1.6,s[2])<e)return i.alive=!1,n.score+=10*(Lc-i.row)*n.wave,i}return null}const Pb=Wt+"uniform mat4 viewMatrix, projectionMatrix; in vec3 position, normal, color; in vec4 at; out vec3 vN, vP, vC, vQ; void main() { vQ = position; vN = normal; vC = color; vP = position * at.w + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",Lb=Wt+vn+`in vec3 vN, vP, vC, vQ; out vec4 o; void main() { vec3 n = normalize(vN), v = normalize(vP), b = reflect(v, n); b.y = abs(b.y) + 0.05;
  stand(vP, n); vec3 c = vC * light(n) * 0.7 + skyAt(normalize(b)) * 0.3; float a = atan(vQ.z, vQ.x) * 1.9099, r = length(vQ.xz);
  float lamp = (1.0 - smoothstep(0.08, 0.16, length(vec2(fract(a) - 0.5, (r - 11.0) * 0.35)))) * step(vQ.y, 0.2); c += lamp * mix(vec3(0.1, 1.6, 0.5), vec3(1.8, 1.2, 0.1), step(0.5, fract(floor(a) * 0.5 + uTime * 1.5)));
  o = film(air(c, vP)); }`;function ep(n,t){const e=new Zu(n.map(([a,r])=>new Vt(a,r)),t),i=e.getAttribute("position").count,s=new Float32Array(i*3);for(let a=0;a<i;a++){const r=n[a%n.length][2];s[a*3]=(r>>16&255)/255,s[a*3+1]=(r>>8&255)/255,s[a*3+2]=(r&255)/255}return e.setAttribute("color",new se(s,3)),e.deleteAttribute("uv"),e}class Ib{group=new mn;hulls=this.many(ep([[.01,-3.2,5922920],[6,-2.8,5922920],[12.5,-.7,9080984],[14,0,12896460],[12.5,.8,11580858],[6.5,2.5,11580858],[6,2.7,10217471],[4.6,5.2,8048880],[.01,6.4,8048880]],28),32);bombs=this.many(ep([[.01,-2.4,16734768],[1.3,-1,16734768],[1.3,1,3159098],[.6,2,3159098],[1.6,3,3159098],[.01,3,3159098]],10),64);constructor(){this.group.visible=!1,this.group.add(this.hulls,this.bombs)}many(t,e){const i=new js;i.index=t.index;for(const a of["position","normal","color"])i.setAttribute(a,t.getAttribute(a));i.setAttribute("at",new Un(new Float32Array(e*4),4)),i.instanceCount=0;const s=new Jt(i,new Qe({glslVersion:We,vertexShader:Pb,fragmentShader:Lb,uniforms:{...zt}}));return s.frustumCulled=!1,s}warm(){return[this.hulls,this.bombs].map(t=>{const e=t.geometry.clone();return e.instanceCount=1,new Jt(e,t.material)})}update(t,e,i){if(this.group.visible=!!t&&(pc(t)>0||t.bombs.length>0),!t)return;const s=(a,r)=>{const o=a.geometry.getAttribute("at"),l=Math.min(r.length,o.count);for(let c=0;c<l;c++){const h=e.see(r[c].at);o.setXYZW(c,h[0],h[1],h[2],r[c].s)}o.needsUpdate=!0,a.geometry.instanceCount=l};s(this.hulls,t.saucers.filter(a=>a.alive).map(a=>{const r=Bo(t,a);return r.alt+=Math.sin(i*2+a.col*.9+a.row)*1.6,{at:r,s:1}})),s(this.bombs,t.bombs.map(a=>({at:a.at,s:1.3})))}}const Lh=640,Db=Wt+hi+`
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
}`,Ub=Wt+`in vec2 vC; in float vLong, vHot, vFar; out vec4 o;
void main() { float along = clamp(vC.y, 0.0, vLong), d = length(vec2(vC.x, vC.y - along)), core = (1.0 - smoothstep(0.15, 0.5, d)), glow = max(0.0, 1.0 - d); glow *= glow; float tail = 1.0 - 0.75 * along / max(vLong, 1.0);
  vec3 c = mix(mix(vec3(1.0, 0.82, 0.5), vec3(1.0, 0.36, 0.08), vHot), vec3(1.0, 0.95, 0.8), core * mix(0.5, 0.9, vHot)); o = vec4(c, min(1.0, core + glow * 0.9) * tail * mix(0.6, 1.0, vHot) * smoothstep(3.0, 14.0, vFar) * exp(-vFar / 9000.0)); }`;class Nb{mesh;at=new Un(new Float32Array(Lh*4),4);back=new Un(new Float32Array(Lh*3),3);g=new js;m;constructor(){this.g.setAttribute("position",new oe([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),this.g.setIndex([0,1,2,0,2,3]);for(const t of[this.at,this.back])t.setUsage(Sr);this.g.setAttribute("at",this.at),this.g.setAttribute("back",this.back),this.g.instanceCount=0,this.m=new Qe({glslVersion:We,vertexShader:Db,fragmentShader:Ub,transparent:!0,...Yi,depthWrite:!1,side:Fe,uniforms:{...zt,uPixel:{value:.002},uWide:{value:1}}}),this.mesh=new Jt(this.g,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}update(t,e,i,s,a){let r=Math.min(Lh-1,t.length);const o=t.length-r,l=this.at.array,c=this.back.array;this.m.uniforms.uPixel.value=2/innerHeight,this.m.uniforms.uWide.value=innerWidth/innerHeight;for(let h=0;h<r;h++){const{r:u,hot:d}=t[o+h],f=e.see(u.at),g=Math.min(.016,u.age);l[h*4]=f[0]+u.v[0]*i,l[h*4+1]=f[1]+u.v[1]*i,l[h*4+2]=f[2]+u.v[2]*i,l[h*4+3]=d?1:0;for(let v=0;v<3;v++)c[h*3+v]=-(u.v[v]-s[v])*g-.01}if(a){const h=e.see(a.at),u=.8+Math.random()*2.4;l.set([h[0]+a.f[0]*u,h[1]+a.f[1]*u,h[2]+a.f[2]*u,2],r*4),c.set([-a.f[0]*u,-a.f[1]*u,-a.f[2]*u],r*3),r++}if(this.g.instanceCount=r,this.mesh.visible=r>0,!!r)for(const h of[this.at,this.back])h.clearUpdateRanges(),h.addUpdateRange(0,r*h.itemSize),h.needsUpdate=!0}}const m1={rings:[],ring:20,ceiling:null,deck:null,over:"sea",line:null},g1=n=>!n.rings.length&&n.ceiling===null&&n.deck===null&&n.line===null,mc={race:5,trace:4},Fb=2,v1=64;function zb(n,t){const e=n.length,i=[];let s=0;for(let a=1;a<=Math.min(t,v1);a++){const r=n[e-1]*a/t;for(;s<e-1&&n[s]<r;)s++;i.at(-1)!==s&&i.push(s)}return i}function Ob(n){return!n||g1(n)?0:[Math.round(n.ring),n.rings.map((t,e)=>t-(n.rings[e-1]??0)),n.ceiling===null?null:Math.round(n.ceiling),n.deck===null?null:Math.round(n.deck),n.over==="ground"?1:0,n.line===null?null:Math.round(n.line)]}function Bb(n,t){if(n===0||n===null||n===void 0)return null;const e=()=>{throw new Error("post: limits that are not")};if(!Array.isArray(n)||!t||!Array.isArray(n[1])||n[1].length>v1)return e();const i=(l,c,h)=>typeof l=="number"&&l>=c&&l<=h?l:e(),s=(l,c,h)=>l===null?null:i(l,c,h);let a=0;const r=n[1].map(l=>(a+=i(l,1,t.n),Number.isInteger(a)&&a<t.n?a:e())),o={ring:i(n[0],4,400),rings:r,ceiling:s(n[2],-500,4e4),deck:s(n[3],-500,4e4),over:n[4]===1?"ground":"sea",line:s(n[5],4,1e3)};return o.ceiling!==null&&o.deck!==null&&o.ceiling-o.deck<5?e():g1(o)?null:o}const np={race:60,trace:45},Hb=250,Gb=220,ip=5;class lu{constructor(t,e,i=null){this.flight=t,this.kind=e,this.limits=i??m1,this.tolerance=this.limits.line??(this.limits.rings.length?Hb:np[e]);const s=t.n,a=je(t,0).at;this.mx=hn(a.lon),this.my=rn(a.lat),this.k=zr(a.lat),this.x=new Float64Array(s),this.y=new Float64Array(s),this.z=new Float64Array(s),this.along=new Float64Array(s);for(let r=0;r<s;r++)[this.x[r],this.y[r],this.z[r]]=this.here(je(t,r).at),r&&(this.along[r]=this.along[r-1]+Math.hypot(this.x[r]-this.x[r-1],this.y[r]-this.y[r-1],this.z[r]-this.z[r-1]));this.length=this.along[s-1],this.par=vr(t);for(const r of this.limits.rings){const o=Math.max(0,r-5),l=Math.min(s-1,r+5),c=[this.x[l]-this.x[o],this.y[l]-this.y[o],this.z[l]-this.z[o]],h=Math.hypot(...c)||1;this.rings.push({i:r,along:this.along[r],at:[this.x[r],this.y[r],this.z[r]],way:[c[0]/h,c[1]/h,c[2]/h]})}}x;y;z;along;length;par;mx;my;k;tolerance;rings=[];limits;here(t){return[Kn(hn(t.lon)-this.mx)*this.k,t.alt,(rn(t.lat)-this.my)*this.k]}placeAt(t){const e=this.along;let i=0,s=e.length-1;for(;i<s-1;){const r=i+s>>1;e[r]<=t?i=r:s=r}const a=Math.max(0,Math.min(1,(t-e[i])/(e[s]-e[i]||1)));return[this.x[i]+(this.x[s]-this.x[i])*a,this.y[i]+(this.y[s]-this.y[i])*a,this.z[i]+(this.z[s]-this.z[i])*a]}nearest(t,e,i){const[s,a,r]=this.here(t),o=this.along;let l=0,c=o.length-1;for(;l<c-1;){const u=l+c>>1;o[u]<=e?l=u:c=u}let h={along:e,off:1/0};for(let u=l;u<o.length-1&&o[u]<=i;u++){const d=this.x[u],f=this.y[u],g=this.z[u],v=this.x[u+1]-d,m=this.y[u+1]-f,p=this.z[u+1]-g,M=v*v+m*m+p*p,x=o[u+1]-o[u],y=x?Math.max(0,(e-o[u])/x):0,w=x?Math.min(1,(i-o[u])/x):0,S=Math.max(y,Math.min(w,M?((s-d)*v+(a-f)*m+(r-g)*p)/M:0)),E=Math.hypot(d+v*S-s,f+m*S-a,g+p*S-r);E<h.off&&(h={along:o[u]+x*S,off:E})}return h}begins(t,e){const[i,s,a]=this.here(t);if(Math.hypot(i-this.x[0],s-this.y[0],a-this.z[0])>np[this.kind])return!1;const r=Ve(e),o=Math.min(this.flight.n-1,5),l=[this.x[o]-this.x[0],this.y[o]-this.y[0],this.z[o]-this.z[0]],c=Math.hypot(...l)||1;return(r[0]*l[0]+r[1]*l[1]+r[2]*l[2])/c>.5}medal(t){return this.kind==="race"?t.seconds<this.par?"gold":t.seconds<this.par*1.1?"silver":t.seconds<this.par*1.3?"bronze":"done":t.off<6?"gold":t.off<12?"silver":t.off<22?"bronze":"done"}better(t,e){return this.kind==="race"?t.seconds<e.seconds:t.off<e.off}}class Vb{constructor(t,e){this.course=t,this.hz=e}along=0;off=0;on=!0;ticks=0;done=null;lost=!1;next=0;passed=[];breach=null;left=0;why=null;over=0;was=null;sum=0;away=0;get share(){return this.along/this.course.length}get missed(){return this.passed.filter(t=>!t).length}thread(t){const e=this.course.rings[this.next],i=this.was;if(this.was=t,!e||!i)return;const s=o=>(o[0]-e.at[0])*e.way[0]+(o[1]-e.at[1])*e.way[1]+(o[2]-e.at[2])*e.way[2],a=s(i),r=s(t);if(a<0&&r>=0){const o=a/(a-r),l=Math.hypot(i[0]+(t[0]-i[0])*o-e.at[0],i[1]+(t[1]-i[1])*o-e.at[1],i[2]+(t[2]-i[2])*o-e.at[2]),c=this.course.limits.ring;if(l<=c){this.passed.push(!0),this.next++;return}if(l<c*3+60){this.passed.push(!1),this.next++;return}}this.along>e.along+60&&(this.passed.push(!1),this.next++)}level(t,e){const i=this.course.limits,s=i.over==="ground"?t.alt-e:t.alt;return i.over==="ground"&&!(e>-1/0)?null:i.ceiling!==null&&s>i.ceiling?"ceiling":i.deck!==null&&s<i.deck?"deck":null}step(t,e=0){if(this.done||this.lost)return!1;this.ticks++;const i=this.level(t,e);if(this.over=i?this.over+1:0,this.breach=i,this.left=Fb-this.over/this.hz,this.left<=0)return this.lost=!0,this.why=i,!1;this.thread(this.course.here(t));const s=this.course,a=s.nearest(t,this.along,Math.min(s.length,this.along+Gb+this.away/this.hz*(s.length/Math.max(1,s.par))));if(this.off=a.off,this.on=a.off<=s.tolerance,this.away=this.on?0:this.away+1,!this.on)return this.breach||(this.breach="line",this.left=ip-this.away/this.hz),this.lost=this.away>ip*this.hz,this.lost&&(this.why="line"),!1;if(this.sum+=a.off*(a.along-this.along),this.along=a.along,this.along<s.length-Math.min(8,s.length*.02))return!1;if(this.next<s.rings.length&&this.was){const l=s.rings[this.next],c=this.was;if((c[0]-l.at[0])*l.way[0]+(c[1]-l.at[1])*l.way[1]+(c[2]-l.at[2])*l.way[2]<0)return!1}for(;this.passed.length<s.rings.length;)this.passed.push(!1);const r=this.missed,o=s.kind==="race";return this.done={seconds:this.ticks/this.hz+(o?r*mc.race:0),off:this.sum/Math.max(1,this.along)+(o?0:r*mc.trace),...s.rings.length?{missed:r}:{}},!0}}const Wb=Wt+hi+`uniform mat4 viewMatrix, projectionMatrix; uniform float uPixel;
in vec3 position; in vec4 at; in vec4 way; in vec4 dye; out vec3 vP, vN; out vec4 vDye; out float vA;
void main() {
  // round the hoop by one angle, round its tube by the other; never thinner than a few pixels, so that it is seen from far off
  vec3 f = way.xyz, r = normalize(cross(f, abs(f.y) > 0.99 ? vec3(1, 0, 0) : vec3(0, 1, 0))), u = cross(r, f);
  float d = length(at.xyz), tube = max(way.w, d * uPixel * 1.7), a = position.x, b = position.y;
  vec3 out_ = r * cos(a) + u * sin(a); vN = out_ * cos(b) + f * sin(b);
  vec3 p = bend(at.xyz + out_ * at.w + vN * tube); vP = p; vDye = dye; vA = a; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,qb=Wt+vn+kc+`in vec3 vP, vN; in vec4 vDye; in float vA; out vec4 o;
void main() { vec3 n = normalize(vN), v = normalize(vP); float rim = pow(1.0 - abs(dot(n, v)), 2.0); vec3 c = vDye.rgb * (0.55 + 0.5 * max(dot(n, uSun), 0.0) + 0.9 * rim); o = film(veil(air(c, vP), vP)); o.a = vDye.a; }`,$b=Wt+hi+"uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position; in vec2 where; out vec3 vP; out vec2 vW; void main() { vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; vP = p; vW = where; gl_Position = projectionMatrix * viewMatrix * vec4(bend(p), 1.0); }",Xb=Wt+vn+kc+`uniform vec3 uDye; uniform float uNear, uOut, uReach; uniform vec3 uPlane; in vec3 vP; in vec2 vW; out vec4 o;
float line_(vec2 p, float w) { vec2 g = abs(fract(p - 0.5) - 0.5), f = fwidth(p); vec2 l = 1.0 - smoothstep(vec2(w), vec2(w) + f * 1.3, g); return max(l.x, l.y) * clamp(0.6 / max(f.x, f.y), 0.0, 1.0); }
void main() {
  float d = length(vP.xz - uPlane.xz), away = 1.0 - smoothstep(uReach * 0.45, uReach, d), close = 1.0 - smoothstep(0.0, 260.0, d);
  float a = 0.035 + 0.05 * uNear + (0.16 + 0.55 * uNear) * line_(vW / 40.0, 0.012) + 0.4 * uNear * close * line_(vW / 10.0, 0.02);
  // a ring of light where the plane is about to touch it
  float gap = abs(vP.y - uPlane.y); a += uNear * 0.6 * (1.0 - smoothstep(0.0, 3.0, abs(d - gap - 8.0)));
  if (uOut > 0.5) a += 0.14 + 0.10 * sin(uTime * 14.0);
  o = film(veil(air(uDye * 1.25, vP), vP)); o.a = clamp(a * away, 0.0, 0.85);
}`,Yb=[1,.72,.1],jb=[.85,.93,1],Kb=[.2,.95,.45],cu=[1,.2,.14],x1=[.35,.85,1],y1=[1,.62,.1],_n=45,Ya=40,sp=96;class ap{mesh;anchor=null;from=null;wait=0;shown=0;constructor(){const t=new ye,e=[];for(let i=0;i<_n-1;i++)for(let s=0;s<_n-1;s++){const a=i*_n+s;e.push(a,a+1,a+_n,a+1,a+_n+1,a+_n)}t.setAttribute("position",new se(new Float32Array(_n*_n*3),3)),t.setAttribute("where",new se(new Float32Array(_n*_n*2),2)),t.setIndex(e),this.mesh=new Jt(t,new Qe({glslVersion:We,vertexShader:$b,fragmentShader:Xb,transparent:!0,...Yi,depthWrite:!1,side:Fe,uniforms:{...zt,uDye:{value:new O},uNear:{value:0},uOut:{value:0},uReach:{value:_n*Ya/2},uPlane:{value:new O}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.visible=!1}update(t,e,i,s,a,r){if(this.shown+=((i===null?0:1)-this.shown)*(1-Math.exp(-r*4)),this.mesh.visible=this.shown>.02&&this.anchor!==null||i!==null,i!==null){this.wait-=r;const o=this.from?Me(this.from,e):null;(!o||Math.hypot(o[0],o[2])>Ya*4||s&&this.wait<0)&&this.lay(e,i,s);const l=s?s(e.lon,e.lat)+i:i,c=Math.abs(e.alt-l),h=this.mesh.material.uniforms;h.uNear.value+=(Math.max(0,1-c/90)-h.uNear.value)*(1-Math.exp(-r*6)),h.uOut.value=a?1:0,h.uDye.value.set(...a?cu:c<20?y1:x1),h.uPlane.value.set(...t.see(e)),h.uReach.value=(_n-9)*Ya/2}this.anchor&&t.place(this.mesh,this.anchor),i===null&&this.shown<.02&&(this.from=null)}lay(t,e,i){const s=Ya/111319.49,a=s/Math.max(.05,Math.cos(Math.round(t.lat)*Math.PI/180)),r=Math.round(t.lon/a),o=Math.round(t.lat/s),l={lon:r*a,lat:o*s,alt:0},c=this.mesh.geometry,h=c.getAttribute("position"),u=c.getAttribute("where"),d=(_n-1)/2,f=Me(l,{...l,lon:l.lon+a}),g=Me(l,{...l,lat:l.lat+s});let v=e+(i?Math.max(0,t.alt-e):0);for(let m=0;m<_n;m++)for(let p=0;p<_n;p++){const M=m*_n+p,x=p-d,y=m-d,w=i?i(l.lon+x*a,l.lat+y*s):0;w>-1/0&&(v=w+e),h.setXYZ(M,x*f[0],v,y*g[2]),u.setXY(M,(r+x)%4e3*Ya,(o+y)%4e3*Ya)}h.needsUpdate=u.needsUpdate=!0,this.anchor=or(l),this.from={...t},this.wait=1.2}}class Zb{group=new mn;rings;ceiling=new ap;deck=new ap;of=null;places=[];went=[];hoops=0;constructor(){const t=new js,e=72,i=8,s=[],a=[];for(let r=0;r<=e;r++)for(let o=0;o<=i;o++)s.push(r/e*Math.PI*2,o/i*Math.PI*2,0);for(let r=0;r<e;r++)for(let o=0;o<i;o++){const l=r*(i+1)+o;a.push(l,l+i+1,l+1,l+1,l+i+1,l+i+2)}t.setAttribute("position",new oe(s,3)),t.setIndex(a);for(const r of["at","way","dye"])t.setAttribute(r,new Un(new Float32Array(sp*4),4));t.instanceCount=0,this.rings=new Jt(t,new Qe({glslVersion:We,vertexShader:Wb,fragmentShader:qb,transparent:!0,...Yi,depthWrite:!0,side:Fe,uniforms:{...zt,uPixel:{value:.001}}})),this.rings.frustumCulled=!1,this.rings.renderOrder=6,this.group.add(this.ceiling.mesh,this.deck.mesh,this.rings)}update(t,e,i,s,a,r,o,l){e!==this.of&&(this.of=e,this.went=[],this.places=e?e.rings.map(p=>je(e.flight,p.i).at):[]);const c=e?.limits,h=c?.over==="ground"?a:null;this.ceiling.update(t,s,c?.ceiling??null,h,i?.breach==="ceiling",o),this.deck.update(t,s,c?.deck??null,h,i?.breach==="deck",o);const u=this.rings.geometry,d=u.getAttribute("at"),f=u.getAttribute("way"),g=u.getAttribute("dye");let v=0;const m=(p,M,x,y,w,S)=>{v>=sp||S<.01||(d.setXYZW(v,p[0],p[1],p[2],M),f.setXYZW(v,x[0],x[1],x[2],y),g.setXYZW(v,w[0],w[1],w[2],S),v++)};if(e&&c){e.rings.forEach((x,y)=>{const w=t.see(this.places[y]),S=i?i.passed[y]:void 0,E=!i||y===i.next,A=c.ring,b=A*.05;if(S===void 0){const _=y-(i?.next??0);m(w,A,x.way,E&&i?b*(1.45+.35*Math.sin(r*6)):b,E&&i?Yb:jb,E?1:Math.max(.3,.85-_*.12))}else{const _=Math.min(1,(this.went[y]=(this.went[y]??0)+o)/.8);_<1&&m(w,S?A*(1+_*.6):A*(1-_*.5),x.way,b*(1.6-_),S?Kb:cu,1-_)}});const p=i?i.off/e.tolerance:0,M=c.line!==null?.35+.6*Math.min(1,p):c.rings.length?0:Math.max(0,Math.min(1,(p-.55)*2.5));if(this.hoops+=(M-this.hoops)*(1-Math.exp(-o*5)),this.hoops>.02){const x=Math.max(45,e.tolerance*1.5),y=Math.ceil((i?.along??0)/x)*x,w=t.see(je(e.flight,0).at),S=p>1?cu:p>.7?y1:x1;for(let E=y;E<y+x*14&&E<e.length;E+=x){const A=e.placeAt(E),b=e.placeAt(Math.min(e.length,E+4)),_=e.placeAt(0),T=[b[0]-A[0],b[1]-A[1],b[2]-A[2]],C=Math.hypot(...T)||1,I=(E-(i?.along??0))/(x*14);m([w[0]+A[0]-_[0],w[1]+A[1]-_[1],w[2]+A[2]-_[2]],e.tolerance,T.map(U=>U/C),.25,S,this.hoops*(1-I)*Math.min(1,(E-(i?.along??0))/20+.1))}}}d.needsUpdate=f.needsUpdate=g.needsUpdate=!0,u.instanceCount=v,this.rings.visible=v>0,this.rings.material.uniforms.uPixel.value=l}}const Jb=60;class Qb{constructor(t){this.root=t,t.innerHTML='<div id="scope" title="where the ribbon is from you"><i class="x"></i><i class="y"></i><b id="dot"></b></div><div id="tape"><b class="c"></b><b class="d"></b><i></i></div><div id="pips"></div><div id="warn"></div><div id="point"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M12 2l8 18-8-4-8 4z" fill="#ffc42e" stroke="#0d1b33" stroke-width="1.2"/></svg><span></span></div><div id="edge"></div>',this.q=e=>t.querySelector(e)}q;pips="";flash=0;v=new Xt;ring(t){this.flash=t?.45:-.45}update(t,e,i,s,a,r,o){if(this.root.hidden=!t,!t){document.body.classList.remove("warned");return}const{a:l}=t,c=l.course,h=c.limits,u=(X,J,Q)=>X.classList.toggle(J,Q),d=c.here(e.at),f=c.nearest(e.at,l.along,Math.min(c.length,l.along+60)),g=c.placeAt(f.along),v=Bn(e.q),m=As(e.q),p=[g[0]-d[0],g[1]-d[1],g[2]-d[2]],M=(p[0]*v[0]+p[1]*v[1]+p[2]*v[2])/c.tolerance,x=(p[0]*m[0]+p[1]*m[1]+p[2]*m[2])/c.tolerance,y=Math.max(1,Math.hypot(M,x)),w=this.q("#dot"),S=this.q("#scope");w.style.transform=`translate(${M/y*31}px,${-x/y*31}px)`,u(S,"near",l.off>c.tolerance*.7),u(S,"out",l.off>c.tolerance);const E=h.over==="ground"&&i>-1/0?e.at.alt-i:e.at.alt,A=this.q("#tape");if(A.hidden=h.ceiling===null&&h.deck===null,!A.hidden){const X=this.q("#tape .c"),J=this.q("#tape .d"),Q=it=>`${50-Math.max(-1,Math.min(1,it/Jb))*50}%`;X.hidden=h.ceiling===null,J.hidden=h.deck===null,h.ceiling!==null&&(X.style.height=Q(h.ceiling-E),u(X,"near",h.ceiling-E<20)),h.deck!==null&&(J.style.height=Q(E-h.deck),u(J,"near",E-h.deck<20))}const b=c.rings.map((X,J)=>l.passed[J]===void 0?J===l.next?"n":"":l.passed[J]?"y":"x").join(",");b!==this.pips&&(this.pips=b,this.q("#pips").innerHTML=c.rings.map((X,J)=>`<i class="${b.split(",")[J]}"></i>`).join(""));const _=this.q("#point"),T=c.rings[l.next];let C=!1;if(T){const X=a.see(je(c.flight,T.i).at),J=this.v.set(X[0],X[1],X[2],1).applyMatrix4(s),Q=J.w<=0;let it=J.x/Math.abs(J.w),nt=J.y/Math.abs(J.w);if(Q||Math.abs(it)>.92||Math.abs(nt)>.88){C=!0,Q&&Math.abs(it)<.3&&Math.abs(nt)<.3&&(nt=-1);const ut=Math.max(Math.abs(it)/.84,nt>0?nt/.22:-nt/.34,.001);it/=ut,nt/=ut,_.style.transform=`translate(${(it+1)/2*innerWidth}px,${(1-nt)/2*innerHeight}px)`,this.q("#point svg").style.transform=`rotate(${Math.atan2(it*innerWidth,nt*innerHeight)*180/Math.PI}deg)`,this.q("#point span").textContent=`${Math.round(Math.hypot(...X)/10)*10} m`}}_.hidden=!C;const I=this.q("#warn"),U=Math.max(0,l.left).toFixed(1),H=h.ceiling===null?1/0:h.ceiling-E,F=h.deck===null?1/0:E-h.deck,N=l.breach==="ceiling"?`TOO HIGH · ${U}`:l.breach==="deck"?`TOO LOW · ${U}`:l.breach==="line"?`OFF THE LINE · ${U}`:H<20?`CEILING ${ln(Math.max(0,H),5)}`:F<20?`DECK ${ln(Math.max(0,F),5)}`:"";I.textContent!==N&&(I.textContent=N),document.body.classList.toggle("warned",!!N),u(I,"out",!!l.breach),this.flash-=Math.sign(this.flash)*Math.min(Math.abs(this.flash),o);const z=this.q("#edge");u(z,"good",this.flash>0),z.style.opacity=String(l.breach?.65+.35*Math.sin(r*12):Math.min(1,Math.abs(this.flash)*2.5))}}const t3=()=>({far:0,low:0,high:0,upside:0,mach:0,polar:0,pull:0,ribbons:0,medals:0,golds:0,racegold:0,rings:0,kept:0,left:0,read:0,saucers:0,waves:0,felled:0,crashes:0}),e3=new Set(["high","mach","polar","pull","ribbons","medals","golds","racegold"]),gc=7,ms=n=>String(Math.floor(n)),rp=n=>`${Math.floor(n)} s`,hu=n=>`${(n/Tr).toFixed(n<18520?1:0)} nm`,dd=[{dye:8,feat:"far",need:5*Tr,how:"Fly 5 nautical miles",so:hu},{dye:9,feat:"ribbons",need:1,how:"Fly a ribbon to its end"},{dye:10,feat:"kept",need:1,how:"Keep a ribbon of your own"},{dye:11,feat:"high",need:9e3/3.28084,how:"Climb to 9,000 ft",so:n=>`${Math.floor(a1(n)).toLocaleString("en")} ft`},{dye:12,feat:"left",need:1,how:"Leave a yell"},{dye:13,feat:"medals",need:1,how:"Win any medal"},{dye:14,feat:"pull",need:9,how:"Pull 9 g, flying for real",so:n=>`${n.toFixed(1)} g`},{dye:1,feat:"ribbons",need:3,how:"Fly three ribbons to their ends",so:ms},{dye:2,feat:"far",need:50*Tr,how:"Fly 50 nautical miles",so:hu},{dye:3,feat:"upside",need:20,how:"Fly upside down for 20 seconds in all",so:rp},{dye:4,feat:"read",need:3,how:"Read three messages",so:ms},{dye:5,feat:"saucers",need:25,how:"Shoot down 25 saucers",so:ms},{dye:6,feat:"low",need:60,how:"Fly within 100 ft of the ground for a minute in all",so:rp},{dye:0,feat:"golds",need:3,how:"Win gold on three ribbons",so:ms},{dye:15,feat:"felled",need:10,how:"Bring down ten buildings",so:ms},{dye:16,feat:"waves",need:3,how:"See off three waves",so:ms},{dye:17,feat:"polar",need:1,how:"Fly inside a polar circle"},{dye:18,feat:"racegold",need:1,how:"Win gold in a race"},{dye:19,feat:"rings",need:25,how:"Go through 25 rings",so:ms},{dye:20,feat:"mach",need:1,how:"Fly faster than sound",so:n=>`Mach ${n.toFixed(2)}`}],vc=[{gear:"wind",name:"Wind back",what:"take back fifteen seconds a tap, as many as you like",feat:"crashes",need:3,how:"Fly into something three times",so:ms},{gear:"pen",name:"The pen",what:"stop and start your ribbon, to write in the sky",feat:"far",need:20*Tr,how:"Fly 20 nautical miles",so:hu},{gear:"guns",name:"Guns",what:"each plane has its own",feat:"ribbons",need:2,how:"Fly two ribbons to their ends",so:ms},{gear:"raid",name:"Invasions",what:"saucers over any city you like",feat:"felled",need:1,how:"Bring down a building, with guns to defend the rest"}],fd=n=>vc.find(t=>t.gear===n),Ar=(n,t)=>{const e=fd(t);return n[e.feat]>=e.need&&(t!=="raid"||Ar(n,"guns"))},Ih=[gc,...dd.map(n=>n.dye)],w1=n=>dd.find(t=>t.dye===n)??null,pd=(n,t)=>{const e=w1(t);return t===gc||!!e&&n[e.feat]>=e.need};function n3(n,t,e=1){if(!(e>0))return[];const i=n[t],s=vc.filter(a=>Ar(n,a.gear));return n[t]=e3.has(t)?Math.max(i,e):i+e,[...dd.filter(a=>a.feat===t&&i<a.need&&n[t]>=a.need).map(a=>a.dye),...vc.filter(a=>!s.includes(a)&&Ar(n,a.gear)).map(a=>a.gear)]}function i3(n){const t=t3();let e=null;try{e=JSON.parse(n)}catch{}if(e&&typeof e=="object")for(const i of Object.keys(t)){const s=e[i];typeof s=="number"&&Number.isFinite(s)&&s>0&&(t[i]=s)}return t}var yn=Uint8Array,li=Uint16Array,md=Int32Array,Ic=new yn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Dc=new yn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),uu=new yn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),M1=function(n,t){for(var e=new li(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new md(e[30]),i=1;i<30;++i)for(var a=e[i];a<e[i+1];++a)s[a]=a-e[i]<<5|i;return{b:e,r:s}},_1=M1(Ic,2),b1=_1.b,du=_1.r;b1[28]=258,du[258]=28;var S1=M1(Dc,0),s3=S1.b,op=S1.r,fu=new li(32768);for(var Ue=0;Ue<32768;++Ue){var Ds=(Ue&43690)>>1|(Ue&21845)<<1;Ds=(Ds&52428)>>2|(Ds&13107)<<2,Ds=(Ds&61680)>>4|(Ds&3855)<<4,fu[Ue]=((Ds&65280)>>8|(Ds&255)<<8)>>1}var Zi=(function(n,t,e){for(var i=n.length,s=0,a=new li(t);s<i;++s)n[s]&&++a[n[s]-1];var r=new li(t);for(s=1;s<t;++s)r[s]=r[s-1]+a[s-1]<<1;var o;if(e){o=new li(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=t-n[s],u=r[n[s]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[fu[u]>>l]=c}else for(o=new li(i),s=0;s<i;++s)n[s]&&(o[s]=fu[r[n[s]-1]++]>>15-n[s]);return o}),Js=new yn(288);for(var Ue=0;Ue<144;++Ue)Js[Ue]=8;for(var Ue=144;Ue<256;++Ue)Js[Ue]=9;for(var Ue=256;Ue<280;++Ue)Js[Ue]=7;for(var Ue=280;Ue<288;++Ue)Js[Ue]=8;var Ho=new yn(32);for(var Ue=0;Ue<32;++Ue)Ho[Ue]=5;var a3=Zi(Js,9,0),r3=Zi(Js,9,1),o3=Zi(Ho,5,0),l3=Zi(Ho,5,1),Dh=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},Ei=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},Uh=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},gd=function(n){return(n+7)/8|0},E1=function(n,t,e){return(e==null||e>n.length)&&(e=n.length),new yn(n.subarray(t,e))},c3=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ai=function(n,t,e){var i=new Error(t||c3[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,ai),!e)throw i;return i},vd=function(n,t,e,i){var s=n.length,a=i?i.length:0,r=s*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,u=t.p||0,d=t.b||0,f=t.l,g=t.d,v=t.m,m=t.n;if(!s||h&&!f)return o?new yn(0):e.subarray(0,t.b||0);o&&(e=new yn(s*3));var p=function(Yt){var Ee=e.length;if(Yt>Ee){var D=new yn(Math.max(Ee*2,Yt));D.set(e),e=D}};do{if(!f){h=Ei(n,u,1);var M=Ei(n,u+1,3);if(u+=3,M)if(M==1)f=r3,g=l3,v=9,m=5;else if(M==2){var S=Ei(n,u,31)+257,E=Ei(n,u+10,15)+4,A=S+Ei(n,u+5,31)+1;u+=14;for(var b=new yn(A),_=new yn(19),T=0;T<E;++T)_[uu[T]]=Ei(n,u+T*3,7);u+=E*3;for(var C=Dh(_),I=(1<<C)-1,U=Zi(_,C,1),T=0;T<A;){var H=U[Ei(n,u,I)];u+=H&15;var x=H>>4;if(x<16)b[T++]=x;else{var F=0,N=0;for(x==16?(N=3+Ei(n,u,3),u+=2,F=b[T-1]):x==17?(N=3+Ei(n,u,7),u+=3):x==18&&(N=11+Ei(n,u,127),u+=7);N--;)b[T++]=F}}var z=b.subarray(0,S),X=b.subarray(S);v=Dh(z),m=Dh(X),f=Zi(z,v,1),g=Zi(X,m,1)}else ai(1);else{var x=gd(u)+4,y=n[x-4]|n[x-3]<<8,w=x+y;if(w>s){l&&ai(0);break}c&&p(d+y),e.set(n.subarray(x,Math.min(w,x+e.length-d)),d),t.b=d+=y,t.p=u=w*8,t.f=h;continue}if(u>r){l&&ai(0);break}}c&&p(d+131072);for(var J=(1<<v)-1,Q=(1<<m)-1,it=u;;it=u){var F=f[Uh(n,u)&J],nt=F>>4;if(u+=F&15,u>r){l&&ai(0);break}if(F||ai(2),nt<256)e[d++]=nt;else if(nt==256){it=u,f=null;break}else{var ut=nt-254;if(nt>264){var T=nt-257,mt=Ic[T];ut=Ei(n,u,(1<<mt)-1)+b1[T],u+=mt}var Y=g[Uh(n,u)&Q],Z=Y>>4;Y||ai(3),u+=Y&15;var X=s3[Z];if(Z>3){var mt=Dc[Z];X+=Uh(n,u)&(1<<mt)-1,u+=mt}if(u>r){l&&ai(0);break}c&&p(d+131072);var dt=d+ut;if(d<X){var Lt=a-X,Mt=Math.min(X,dt);for(Lt+d<0&&ai(3);d<Mt;++d)e[d]=i[Lt+d]}for(;d<dt;++d)e[d]=e[d-X]}}t.l=f,t.p=it,t.b=d,t.f=h,f&&(h=1,t.m=v,t.d=g,t.n=m)}while(!h&&(c||d<e.length));return d!=e.length&&o?E1(e,0,d):e.subarray(0,d)},us=function(n,t,e){e<<=t&7;var i=t/8|0;n[i]|=e,n[i+1]|=e>>8},Kr=function(n,t,e){e<<=t&7;var i=t/8|0;n[i]|=e,n[i+1]|=e>>8,n[i+2]|=e>>16},Nh=function(n,t){for(var e=[],i=0;i<n.length;++i)n[i]&&e.push({s:i,f:n[i]});var s=e.length,a=e.slice();if(s<=1){var r=s&&e[0].s,o=new yn(r+1);return o[r]=1,{t:o,l:1}}e.sort(function(S,E){return S.f-E.f}),e.push({s:-1,f:25001});var l=e[0],c=e[1],h=0,u=1,d=2;for(e[0]={s:-1,f:l.f+c.f,l,r:c};u!=s-1;)l=e[e[h].f<e[d].f?h++:d++],c=e[h!=u&&e[h].f<e[d].f?h++:d++],e[u++]={s:-1,f:l.f+c.f,l,r:c};for(var f=a[0].s,i=1;i<s;++i)a[i].s>f&&(f=a[i].s);var g=new li(f+1),v=pu(e[u-1],g,0);if(v>t){var i=0,m=0,p=v-t,M=1<<p;for(a.sort(function(E,A){return g[A.s]-g[E.s]||E.f-A.f});i<s;++i){var x=a[i].s;if(g[x]>t)m+=M-(1<<v-g[x]),g[x]=t;else break}for(m>>=p;m>0;){var y=a[i].s;g[y]<t?m-=1<<t-g[y]++-1:++i}for(;i>=0&&m;--i){var w=a[i].s;g[w]==t&&(--g[w],++m)}v=t}return{t:new yn(g),l:v}},pu=function(n,t,e){return n.s==-1?Math.max(pu(n.l,t,e+1),pu(n.r,t,e+1)):t[n.s]=e},lp=function(n){for(var t=n.length;t&&!n[--t];);for(var e=new li(++t),i=0,s=n[0],a=1,r=function(l){e[i++]=l},o=1;o<=t;++o)if(n[o]==s&&o!=t)++a;else{if(!s&&a>2){for(;a>138;a-=138)r(32754);a>2&&(r(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(r(s),--a;a>6;a-=6)r(8304);a>2&&(r(a-3<<5|8208),a=0)}for(;a--;)r(s);a=1,s=n[o]}return{c:e.subarray(0,i),n:t}},Zr=function(n,t){for(var e=0,i=0;i<t.length;++i)e+=n[i]*t[i];return e},T1=function(n,t,e){var i=e.length,s=gd(t+2);n[s]=i,n[s+1]=i>>8,n[s+2]=n[s]^255,n[s+3]=n[s+1]^255;for(var a=0;a<i;++a)n[s+a+4]=e[a];return(s+4+i)*8},cp=function(n,t,e,i,s,a,r,o,l,c,h){us(t,h++,e),++s[256];for(var u=Nh(s,15),d=u.t,f=u.l,g=Nh(a,15),v=g.t,m=g.l,p=lp(d),M=p.c,x=p.n,y=lp(v),w=y.c,S=y.n,E=new li(19),A=0;A<M.length;++A)++E[M[A]&31];for(var A=0;A<w.length;++A)++E[w[A]&31];for(var b=Nh(E,7),_=b.t,T=b.l,C=19;C>4&&!_[uu[C-1]];--C);var I=c+5<<3,U=Zr(s,Js)+Zr(a,Ho)+r,H=Zr(s,d)+Zr(a,v)+r+14+3*C+Zr(E,_)+2*E[16]+3*E[17]+7*E[18];if(l>=0&&I<=U&&I<=H)return T1(t,h,n.subarray(l,l+c));var F,N,z,X;if(us(t,h,1+(H<U)),h+=2,H<U){F=Zi(d,f,0),N=d,z=Zi(v,m,0),X=v;var J=Zi(_,T,0);us(t,h,x-257),us(t,h+5,S-1),us(t,h+10,C-4),h+=14;for(var A=0;A<C;++A)us(t,h+3*A,_[uu[A]]);h+=3*C;for(var Q=[M,w],it=0;it<2;++it)for(var nt=Q[it],A=0;A<nt.length;++A){var ut=nt[A]&31;us(t,h,J[ut]),h+=_[ut],ut>15&&(us(t,h,nt[A]>>5&127),h+=nt[A]>>12)}}else F=a3,N=Js,z=o3,X=Ho;for(var A=0;A<o;++A){var mt=i[A];if(mt>255){var ut=mt>>18&31;Kr(t,h,F[ut+257]),h+=N[ut+257],ut>7&&(us(t,h,mt>>23&31),h+=Ic[ut]);var Y=mt&31;Kr(t,h,z[Y]),h+=X[Y],Y>3&&(Kr(t,h,mt>>5&8191),h+=Dc[Y])}else Kr(t,h,F[mt]),h+=N[mt]}return Kr(t,h,F[256]),h+N[256]},h3=new md([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),u3=new yn(0),d3=function(n,t,e,i,s,a){var r=a.z==null?n.length:a.z,o=new yn(i+r+5*(1+Math.ceil(r/7e3))+s),l=o.subarray(i,o.length-s),c=a.l,h=(a.r||0)&7,u=a.w||0;if(t){h&&(l[0]=a.r>>3);for(var d=h3[t-1],f=d>>13,g=d&8191,v=(1<<e)-1,m=a.p||new li(32768),p=a.h||new li(v+1),M=Math.ceil(e/3),x=2*M,y=function(St){return(n[St]^n[St+1]<<M^n[St+2]<<x)&v},w=new md(25e3),S=new li(288),E=new li(32),A=0,b=0,_=a.i||0,T=0,C=u;_+2<r;++_){var I=y(_),U=_&32767,H=p[I];if(m[U]=H,p[I]=U,u<=_){var F=r-_;if((A>7e3||T>24576)&&(F>423||!c)){h=cp(n,l,0,w,S,E,b,T,C,_-C,h),T=A=b=0,C=_;for(var N=0;N<286;++N)S[N]=0;for(var N=0;N<30;++N)E[N]=0}var z=2,X=0,J=g,Q=U-H&32767;if(F>2&&I==y(_-Q))for(var it=Math.min(f,F)-1,nt=Math.min(32767,_),ut=Math.min(258,F);Q<=nt&&--J&&U!=H;){if(n[_+z]==n[_+z-Q]){for(var mt=0;mt<ut&&n[_+mt]==n[_+mt-Q];++mt);if(mt>z){if(z=mt,X=Q,mt>it)break;for(var Y=Math.min(Q,mt-2),Z=0,N=0;N<Y;++N){var dt=_-Q+N&32767,Lt=m[dt],Mt=dt-Lt&32767;Mt>Z&&(Z=Mt,H=dt)}}}U=H,H=m[U],Q+=U-H&32767}if(X){w[T++]=268435456|du[z]<<18|op[X];var Yt=du[z]&31,Ee=op[X]&31;b+=Ic[Yt]+Dc[Ee],++S[257+Yt],++E[Ee],u=_+z,++A}else w[T++]=n[_],++S[n[_]]}}for(_=Math.max(_,u);_<r;++_)w[T++]=n[_],++S[n[_]];h=cp(n,l,c,w,S,E,b,T,C,_-C,h),c||(a.r=h&7|l[h/8|0]<<3,h-=7,a.h=p,a.p=m,a.i=_)}else{for(var D=Math.max(r,u+c),_=u;_<D;_+=65535){var ce=_+65535;ce>=r&&(l[h/8|0]=c,ce=r),h=T1(l,h+1,n.subarray(_,ce))}a.i=r}return E1(o,0,i+gd(h)+s)},f3=function(n,t,e,i,s){if(!s&&(s={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),r=new yn(a.length+n.length);r.set(a),r.set(n,a.length),n=r,s.w=a.length}return d3(n,t.level==null?6:t.level,t.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+t.mem,e,i,s)},p3=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&ai(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},m3=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0},g3=function(n,t){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&ai(6,"invalid zlib data"),(n[1]>>5&1)==1&&ai(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function A1(n,t){return f3(n,t||{},0,0)}function xd(n,t){return vd(n,{i:2},t&&t.out,t&&t.dictionary)}function v3(n,t){var e=p3(n),i=n.length-e-8,s=m3(n);return(i<0||s>i*1032)&&ai(6,"invalid gzip data"),vd(n.subarray(e,-8),{i:2},new yn(s),t)}function x3(n,t){return vd(n.subarray(g3(n),-4),{i:2},t,t)}function y3(n,t){return n[0]==31&&n[1]==139&&n[2]==8?v3(n,t):(n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31?xd(n,t):x3(n,t)}var w3=typeof TextDecoder<"u"&&new TextDecoder,M3=0;try{w3.decode(u3,{stream:!0}),M3=1}catch{}class _3{tiles=new Map;cut(t,e,i){let s=this.tiles.get(t);s||this.tiles.set(t,s=new Map);const a=Math.round(i*10),r=s.get(e);return r!==void 0&&r<=a?!1:(s.set(e,a),!0)}topOf(t,e){const i=this.tiles.get(t)?.get(e);return i===void 0?void 0:i/10}merge(t,e){for(const[i,s]of e)this.cut(t,i,s/10)}get count(){let t=0;for(const e of this.tiles.values())t+=e.size;return t}clear(){this.tiles.clear()}}const b3=n=>A1(new TextEncoder().encode([...n].sort((t,e)=>t[0]<e[0]?-1:1).map(([t,e])=>`${t} ${e}`).join(`
`)));function S3(n){const t=new Map;for(const e of new TextDecoder().decode(xd(n,{out:new Uint8Array(4<<20)})).split(`
`)){const i=/^([0-9a-zA-Z-]{1,64}) (-?\d{1,6})$/.exec(e);i&&t.set(i[1],Math.min(t.get(i[1])??1/0,Number(i[2])))}return t}const E3="airconseeyell",T3=["posts","best","scars","about","pages"];let hp=null;const R1=()=>hp??=new Promise((n,t)=>{const e=indexedDB.open(E3,2);e.onupgradeneeded=()=>{for(const i of T3)e.result.objectStoreNames.contains(i)||e.result.createObjectStore(i)},e.onsuccess=()=>{e.result.onversionchange=()=>{e.result.close(),hp=null},n(e.result)},e.onerror=()=>t(e.error)}),Ti=async(n,t,e)=>{const i=await R1();return new Promise((s,a)=>{const r=e(i.transaction(n,t).objectStore(n));r.onsuccess=()=>s(r.result),r.onerror=()=>a(r.error)})},Fh=async n=>{const t=await R1();return new Promise((e,i)=>{const s=t.transaction(n,"readonly"),a=s.objectStore(n).getAllKeys(),r=s.objectStore(n).getAll();s.oncomplete=()=>e(new Map(a.result.map((o,l)=>[String(o),r.result[l]]))),s.onerror=s.onabort=()=>i(s.error)})},Li={posts:async()=>await Ti("posts","readonly",n=>n.getAll()),keepPost:(n,t)=>Ti("posts","readwrite",e=>e.put(t,n)),dropPost:n=>Ti("posts","readwrite",t=>t.delete(n)),about:()=>Fh("about"),keepAbout:(n,t)=>Ti("about","readwrite",e=>e.put(t,n)),dropAbout:n=>Ti("about","readwrite",t=>t.delete(n)),pages:()=>Fh("pages"),keepPage:n=>Ti("pages","readwrite",t=>t.put(n,n.key)),dropPage:n=>Ti("pages","readwrite",t=>t.delete(n)),best:()=>Fh("best"),keepBest:(n,t)=>Ti("best","readwrite",e=>e.put(t,n)),scars:async n=>{const t=await Ti("scars","readonly",e=>e.get(n));return t?S3(t):null},keepScars:(n,t)=>Ti("scars","readwrite",e=>e.put(b3(t),n)),dropScars:()=>Ti("scars","readwrite",n=>n.clear())},up="acsy.",Nt={get:(n,t)=>{try{return localStorage.getItem(up+n)??t}catch{return t}},set:(n,t)=>{try{localStorage.setItem(up+n,t)}catch{}}},ts=i3(Nt.get("tally",""));let xs=Nt.get("luggage","0")==="1",mu=!1;const jl=n=>xs||pd(ts,n),an=n=>xs||Ar(ts,n),Uc=n=>{const t=fd(n);return Ar(ts,n)?`${t.how}: done.`:`${t.how}.${t.so?` So far: ${t.so(ts[t.feat])}.`:""}`},dp=()=>`<ul class="kit">${vc.map(n=>`<li${an(n.gear)?"":' class="no"'}><b>${n.name}</b> ${n.what}.<br><small>${Uc(n.gear)}${xs&&!Ar(ts,n.gear)?" Out of the luggage for now.":""}</small></li>`).join("")}</ul>`,yd=()=>{const n=Number(Nt.get("dye",String(gc)));return Rn[n]&&jl(n)?n:gc},A3=n=>Nt.set("dye",String(n));function R3(n,t=1){const e=n3(ts,n,t);return mu=!0,e.length&&wd(),e}function wd(){mu&&(mu=!1,Nt.set("tally",JSON.stringify(ts)))}const Nc=n=>Rn[n].does===4?"repeating-conic-gradient(#111 0 25%, #fff 0 50%) 0 0/22px 22px":`linear-gradient(90deg,${Rn[n].bands.map((e,i)=>`#${e.toString(16).padStart(6,"0")} ${i*100/7}% ${(i+1)*100/7}%`).join(",")})`,C3=n=>{const t=w1(n),e=`<b>${Rn[n].name}</b>`;return t?pd(ts,n)?`${e}. ${t.how}: done.`:`${e}. ${t.how}${t.so?`. So far: ${t.so(ts[t.feat])}`:""}.${xs?" Out of the luggage for now.":""}`:`${e}. Everyone starts with it.`};function k3(n,t,e){const i=Ih.filter(a=>pd(ts,a)).length;n.innerHTML=`<div class="trails">${Ih.map(a=>`<button class="dye" data-dye="${a}" aria-label="${Rn[a].name}${jl(a)?"":", not earned yet"}" aria-pressed="${a===t}" ${jl(a)?"":"data-shut"} style="background:${Nc(a)}"></button>`).join("")}</div><p class="earn" role="status">${i} of ${Ih.length} trails earned. Tap one to see how.</p>`;const s=n.querySelector(".earn");for(const a of n.querySelectorAll("[data-dye]"))a.onclick=()=>{const r=Number(a.dataset.dye);s.innerHTML=C3(r),jl(r)&&(A3(r),n.querySelectorAll("[data-dye]").forEach(o=>o.setAttribute("aria-pressed",String(o===a))),e(r))}}const P3=()=>{xs=!0};function L3(n,t){const e=(i="")=>{n.innerHTML=xs?`<div class="row"><b>Presidential luggage</b><button type="button">Shut it</button></div><p role="status">${i||"Open: every trail, the pen, winding back, the guns and the invasions."}</p>`:`<form class="row"><label for="combo">Presidential luggage</label><input id="combo" type="text" inputmode="numeric" maxlength="9" autocomplete="off" placeholder="combination"><button>Open</button></form><p role="status">${i}</p>`,xs?n.querySelector("button").onclick=()=>{xs=!1,Nt.set("luggage","0"),t(),e()}:n.querySelector("form").onsubmit=s=>{s.preventDefault();const a=n.querySelector("input");if(!a.value.trim()){a.focus();return}if(a.value.replace(/[\s\-.,]/g,"")!=="12345"){n.querySelector("p").textContent="It stays shut.",a.select();return}a.blur(),xs=!0,Nt.set("luggage","1"),t(),e("1, 2, 3, 4, 5? Amazing. Every trail and every toy is yours to try. Now go and change the combination on your own.")}};e()}function I3(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Md(n,t,e,i,s,a,r,o=.002){const l=2*Math.PI*Math.min(i,e*.45)/e,c=Math.exp(-1/(s*e/6.9)),h=2*c*Math.cos(l),u=-c*c,d=(1-c)*2,f=Math.max(1,Math.round(o*e)),g=Math.min(n.length-t,Math.round(s*e)+f);let v=0,m=0;for(let p=0;p<g;p++){const M=p<f?(r()*2-1)*(1-p/f):0,x=d*M+h*v+u*m;m=v,v=x,n[t+p]+=x*a}}function bs(n,t,e,i,s,a,r,o=0){const l=Math.min(n.length-t,Math.round(i*e)),c=Math.max(1,Math.round(2e-4*e)),h=1-Math.exp(-2*Math.PI*Math.min(a,e*.45)/e),u=o>0?Math.exp(-2*Math.PI*o/e):0,d=Math.exp(-6.9/Math.max(1,i*e));let f=0,g=0,v=0,m=s;for(let p=0;p<l;p++){f+=h*(r()*2-1-f);let M=f;u&&(v=u*(v+M-g),g=M,M=v),n[t+p]+=M*m*(p<c?p/c:1),m*=d}}function gu(n,t,e,i,s,a,r,o){const l=Math.min(n.length-t,Math.round(a*1.6*e));for(let c=0;c<s.length;c++){const h=i*s[c];if(h>e*.45)continue;const u=2*Math.PI*h/e,d=o()*6.28,f=a/(1+c*.7),g=r/(1+c*.9),v=Math.exp(-1/(f*e)),m=2*v*Math.cos(u),p=v*v;let M=g*Math.sin(d),x=g*v*Math.sin(u+d);l>0&&(n[t]+=M),l>1&&(n[t+1]+=x);for(let y=2;y<l;y++){const w=m*x-p*M;M=x,x=w,n[t+y]+=w}}}function Fc(n,t=.9){let e=0;for(let s=0;s<n.length;s++)e=Math.max(e,Math.abs(n[s]));if(e>0)for(let s=0;s<n.length;s++)n[s]*=t/e;const i=Math.min(n.length>>2,96);for(let s=0;s<i;s++)n[s]*=s/i,n[n.length-1-s]*=s/i;return n}const Xn=(n,t,e)=>t*Math.pow(e/t,n());function*Al(n,t,e,i,s,a,r,o=!1){const l=new Float32Array(Math.round(n*t));let c=0,h=0;for(;c<t;){++h%60===0&&(yield);const u=o?e:e*Math.exp(-c/i);if(c+=-Math.log(1-r()*.999)/Math.max(u,2),c>=t)break;const d=r(),f=d*d*d,g=Math.round(c*n);r()<.16?Md(l,g,n,Xn(r,s,Math.min(a,3e3)),.004+.006*r(),.3+.5*f,r,8e-4):bs(l,g,n,.003+.012*r()+.03*f,.15+.85*f,Xn(r,s,a)*(1-.5*f),r,150),f>.4&&bs(l,g,n,.03+.03*r(),.6*f,Xn(r,250,600),r)}if(!o)for(let u=0;u<3+Math.floor(r()*4);u++)bs(l,Math.round(r()*.1*n),n,.04+.04*r(),1,Xn(r,300,900),r);return Fc(l)}function D3(n,t){const e=new Float32Array(Math.round(n*.3)),i=1+Math.floor(t()*3);for(let s=0;s<i;s++){const a=Math.round(t()*.02*n);bs(e,a,n,.002+.002*t(),1,14e3,t,300);for(let r=0;r<3+Math.floor(t()*3);r++)bs(e,a+Math.round(t()*.006*n),n,.004+.01*t(),.5+.4*t(),Xn(t,2e3,12e3),t,200);Md(e,a,n,Xn(t,160,420),.015,.5,t,.001)}for(let s=0;s<30;s++)bs(e,Math.round((.01+t()*.15)*n),n,.002+.004*t(),.25*t(),Xn(t,3e3,14e3),t,500);return Fc(e)}function*U3(n,t){const e=new Float32Array(Math.round(n*.9));for(let a=0;a<2;a++)bs(e,Math.round(t()*.01*n),n,.05+.03*t(),.25,Xn(t,300,700),t);for(let a=0;a<320;a++){a%40===0&&(yield);const r=.08*Math.pow(t(),1.5);bs(e,Math.round(r*n),n,.002+.008*t(),(.2+.8*t()**2)*(1-r*6),Xn(t,2e3,16e3),t,600)}let i=.04,s=0;for(;i<.85&&(++s%40===0&&(yield),i+=-Math.log(1-t()*.999)/(300*Math.exp(-i/.2)+15),!(i>=.85));)t()<.07?gu(e,Math.round(i*n),n,Xn(t,2500,9e3),[1,2.32],.006+.01*t(),.1+.15*t(),t):bs(e,Math.round(i*n),n,.002+.01*t(),.1+.5*t()**2,Xn(t,1500,14e3),t,400);return Fc(e)}function N3(n,t){const e=new Float32Array(Math.round(n*.9)),i=Xn(t,160,340),s=.25+.3*t();return gu(e,0,n,i,[1,2.76,5.4,8.93],s,1,t),gu(e,0,n,i*1.007,[1,2.76,5.4],s*.8,.5,t),Md(e,0,n,Xn(t,1500,3e3),.02,.8,t,.001),Fc(e)}function*F3(n,t){const i=Math.round(n*2.2),s=[new Float32Array(i),new Float32Array(i)],a=Math.exp(-6.9/2/n),r=Math.pow(.1,32/n/2.2);for(const o of s){let l=0,c=1,h=6e3,u=0;for(let g=0;g<i;g++)(g&31)===0&&(u=1-Math.exp(-2*Math.PI*h/n),h*=r,(g&16383)===0&&(yield)),l+=u*(t()*2-1-l),c*=a,o[g]=l*c*Math.min(1,g/(n*.012));for(let g=0;g<7;g++){const v=Math.round(Xn(t,.04,.48)*n);v<i&&(o[v]+=(.25+.35*t())*Math.exp(-v/n/.5)*(t()<.5?-1:1))}let d=0;for(let g=0;g<i;g++)d+=o[g]*o[g];const f=1/Math.sqrt(d||1);for(let g=0;g<i;g++)o[g]*=f}return s}function*z3(n,t=1){const e=I3(t),i=function*(f,g){const v=[];for(let m=0;m<f;m++){const p=g();v.push(p instanceof Float32Array?p:yield*p),yield}return v},s=yield*F3(n,e),a=yield*i(6,()=>Al(n,.7,180,.15,1200,12e3,e)),r=yield*i(8,()=>D3(n,e)),o=yield*i(6,()=>Al(n,1.3,240,.3,400,7e3,e)),l=yield*i(4,()=>U3(n,e)),c=yield*i(3,()=>N3(n,e)),h=[yield*Al(n,3.7,45,1,200,3e3,e,!0),yield*Al(n,5.3,35,1,150,2400,e,!0)],u={rubble:o,gravel:a,crack:r,glass:l,metal:c,trickle:h,reverb:s};let d=0;for(const f of Object.values(u))for(const g of f)d+=g.byteLength;return{...u,bytes:d}}const Jr={x15:{kind:"rocket",deep:1,loud:1.5},shuttle:{kind:"rocket",deep:.75,loud:1.7},skylon:{kind:"jet",shaft:90,whine:1700,loud:1.4},stunt:{kind:"piston",cylinders:6,blades:3,turns:45,prop:45,loud:1,bright:2600},cessna:{kind:"piston",cylinders:4,blades:2,turns:42,prop:42,loud:.8,bright:1500},spitfire:{kind:"piston",cylinders:12,blades:4,turns:50,prop:24,loud:1.15,bright:3200},hornet:{kind:"jet",shaft:230,whine:2900,loud:1.1},jumbo:{kind:"fan",shaft:55,whine:2050,loud:1},triplane:{kind:"piston",cylinders:9,blades:2,turns:20,prop:20,loud:.95,bright:2100},warthog:{kind:"fan",shaft:118,whine:3300,loud:.9},blackbird:{kind:"jet",shaft:165,whine:2300,loud:1.2},raptor:{kind:"jet",shaft:205,whine:2700,loud:1.2},lightning:{kind:"jet",shaft:180,whine:2400,loud:1.25},felon:{kind:"jet",shaft:215,whine:2600,loud:1.2},darkstar:{kind:"jet",shaft:120,whine:1900,loud:1.3},concorde:{kind:"jet",shaft:150,whine:2500,loud:1.2},paper:{kind:"piston",cylinders:1,blades:1,turns:3,prop:3,loud:0,bright:100}},zh=340,O3=26,Qr=n=>1-n+2*n*Math.random();class ga{constructor(t){this.ctx=t;const e=t,i=e.sampleRate,s=e.createDynamicsCompressor();s.threshold.value=-11,s.knee.value=8,s.ratio.value=12,s.attack.value=.003,s.release.value=.18,this.bus=e.createGain(),this.volume=this.volume_,this.bus.connect(s),s.connect(e.destination),this.fx=e.createGain(),this.fx.connect(this.bus),this.verb=e.createConvolver(),this.verb.normalize=!1,this.wet=e.createGain(),this.wet.gain.value=.55,this.wet.connect(this.verb),this.verb.connect(this.bus);const a=(p,M)=>{const x=e.createBuffer(1,Math.round(i*p),i);return M(x.getChannelData(0)),x};this.white=a(2.7,p=>{for(let M=0;M<p.length;M++)p[M]=Math.random()*2-1}),this.brown=a(4.1,p=>{let M=0,x=0;for(let w=0;w<p.length;w++)M=M*.998+(Math.random()*2-1)*.06,p[w]=M;const y=p[p.length-1]-p[0];for(let w=0;w<p.length;w++)p[w]-=y*w/p.length,x=Math.max(x,Math.abs(p[w]));for(let w=0;w<p.length;w++)p[w]/=x}),this.spit=a(3.3,p=>{let M=0;for(;M<p.length;){M+=Math.round(-Math.log(1-Math.random()*.999)*i*(Math.random()<.7?.004:.03));const x=Math.random()**2.2,y=Math.round(i*(.0012+.003*Math.random()));for(let w=0;w<y&&M+w<p.length;w++)p[M+w]+=x*(1-1.7*w/y)}}),this.curve=new Float32Array(1025);for(let p=0;p<1025;p++){const M=(p/512-1)*3;this.curve[p]=Math.tanh(M+.25)-Math.tanh(.25)}this.hull=e.createGain(),this.mouth=e.createBiquadFilter(),this.mouth.type="lowpass",this.mouth.Q.value=.3,this.side=e.createStereoPanner(),this.hull.gain.value=0,this.hull.connect(this.mouth).connect(this.side).connect(this.bus);const r=(p,M,x,y)=>{const w=this.loop(p),S=e.createBiquadFilter(),E=e.createGain();return S.type=M,S.frequency.value=x,S.Q.value=y,E.gain.value=0,w.connect(S).connect(E).connect(this.bus),{f:S,g:E}},o=r(this.white,"bandpass",500,.5),l=r(this.white,"highpass",3e3,.4);this.wind={...o,hiss:l.f,hg:l.g};const c=r(this.brown,"bandpass",230,.8),h=e.createGain(),u=e.createOscillator(),d=e.createGain();c.g.disconnect(),h.gain.value=.5,d.gain.value=.5,u.frequency.value=12,u.connect(d).connect(h.gain),u.start(),c.g.connect(this.bent(1)).connect(h).connect(this.bus),this.shake={g:c.g,lfo:u};const f=e.createOscillator(),g=e.createOscillator(),v=e.createBiquadFilter(),m=e.createGain();f.type=g.type="sawtooth",v.type="bandpass",v.Q.value=2,m.gain.value=0,f.connect(v),g.connect(v),v.connect(m).connect(this.bus),f.start(),g.start(),this.horn={a:f,b:g,g:m,f:v},this.steps=ga.made?null:z3(i),ga.made&&this.took(ga.made)}bus;fx;verb;wet;white;brown;spit;curve;static made=null;steps;bank=null;mouth;hull;side;engine=null;wind;shake;horn;gun=null;firing=0;ends=[];spool=0;beeped=0;hornAt=0;mach=0;volume_=.7;get volume(){return this.volume_}set volume(t){this.volume_=t,this.bus.gain.setTargetAtTime(t*t*1.45,this.ctx.currentTime,.03)}loop(t){const e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(0,Math.random()*t.duration),e}bent(t){const e=this.ctx.createGain(),i=this.ctx.createWaveShaper(),s=this.ctx.createGain();return e.gain.value=t,i.curve=this.curve,s.gain.value=.6,e.connect(i).connect(s),Object.assign(e,{connect:a=>s.connect(a)})}build(t){const e=this.ctx,i=Jr[t]??Jr.stunt,s=e.createGain(),a=[];s.gain.value=0,s.connect(this.hull);const r=(Q=0)=>{const it=e.createGain();return it.gain.value=Q,it},o=(Q,it,nt=.5)=>{const ut=e.createBiquadFilter();return ut.type=Q,ut.frequency.value=it,ut.Q.value=nt,ut},l=(Q,it)=>{const nt=new Float32Array(Q+1),ut=new Float32Array(Q+1);for(let Y=1;Y<=Q;Y++){const Z=it(Y),dt=Math.random()*6.283;nt[Y]=Z*Math.cos(dt),ut[Y]=Z*Math.sin(dt)}const mt=e.createOscillator();return mt.setPeriodicWave(e.createPeriodicWave(nt,ut)),mt.start(),a.push(mt),mt},c=Q=>{const it=this.loop(Q);return a.push(it),it},h=e.currentTime,u=(Q,it,nt,ut=.06)=>Q.setTargetAtTime(it,nt,nt<=h?5e-4:ut);if(i.kind==="piston"){const Q=i.cylinders,it=l(Q*9,D=>D%Q===0?(D/Q)**-.75:.2*Math.random()*(D/Q+.4)**-.6),nt=l(Q*9,D=>D%Q===0?.6*(D/Q)**-.8:.16*Math.random()),ut=o("lowpass",900),mt=this.bent(1.5),Y=r(.5);it.connect(mt),nt.connect(mt),mt.connect(ut),ut.connect(Y).connect(s);const Z=l(14,D=>D**-.6),dt=r(),Lt=r(.35),Mt=c(this.white),Yt=o("bandpass",700),Ee=r();return Z.connect(dt).connect(s),Z.connect(r(.6)).connect(Lt.gain),Mt.connect(Yt).connect(Lt).connect(Ee).connect(s),{craft:t,out:s,stop:()=>a.forEach(D=>D.stop()),set:(D,ce,St)=>{const At=(.62+.3*this.spool+.08*Math.min(1.5,D.brisk))*ce,_t=i.turns/2*At,we=i.prop*i.blades*At;u(it.frequency,_t,St),u(nt.frequency,_t*1.006,St),u(Z.frequency,we,St),u(ut.frequency,350+i.bright*this.spool**1.3,St),u(Y.gain,.2+.42*this.spool,St),u(dt.gain,.12+.2*this.spool,St),u(Yt.frequency,500+700*this.spool,St),u(Ee.gain,.1+.3*this.spool,St),u(s.gain,.3*i.loud,St)}}}const d=i.kind==="rocket",f=i.kind==="jet",g=i.kind==="rocket"?40:i.shaft,v=i.kind==="rocket"?900:i.whine,m=c(this.white),p=o("lowpass",500,.3),M=r(),x=c(this.brown),y=this.bent(2),w=r(),S=c(this.white),E=o("bandpass",2600,.6),A=r();m.connect(p).connect(M).connect(s),x.connect(y),y.connect(w),w.connect(s),S.connect(E).connect(A).connect(s);const b=l(48,Q=>(.3+Math.random())*Q**(f?-.9:-.45)),_=o("lowpass",f?1400:1100),T=r();b.connect(_).connect(T).connect(s);const C=e.createOscillator(),I=e.createOscillator(),U=r();C.connect(U),I.connect(U),U.connect(s),C.start(),I.start(),a.push(C,I);const H=c(this.brown),F=this.bent(3.2),N=r(),z=c(this.spit),X=o("bandpass",900,.35),J=r();return H.connect(F),F.connect(N),N.connect(s),z.connect(X).connect(J).connect(s),{craft:t,out:s,stop:()=>a.forEach(Q=>Q.stop()),set:(Q,it,nt)=>{const ut=this.spool,mt=(.55+.45*ut)*it;if(d){const Z=i.kind==="rocket"?i.deep:1;u(p.frequency,(500+1900*ut)*Z*it,nt),u(M.gain,.95*ut,nt),u(w.gain,.62*ut,nt),u(E.frequency,2300*it,nt),u(A.gain,.16*ut*ut,nt),u(N.gain,.75*ut,nt,.05),u(X.frequency,700*Z,nt),u(J.gain,4.6*ut,nt,.05);for(const dt of[m,x,H,z])u(dt.playbackRate,Math.max(.4,Math.min(2.4,it*(.7+.3*Z))),nt);u(s.gain,.3*i.loud,nt);return}u(p.frequency,(f?420+1500*ut*ut:260+800*ut*ut)*it,nt),u(M.gain,.08+.55*ut*ut,nt),u(w.gain,.1+.26*ut,nt),u(E.frequency,2600*it,nt),u(A.gain,.02+(f?.12:.05)*ut,nt),u(b.frequency,g*mt,nt),u(T.gain,f?.035+.03*ut:.12+.2*ut*ut,nt),u(C.frequency,v*mt,nt),u(I.frequency,v*1.013*mt,nt),u(U.gain,(f?.014:.01)*(.5+ut),nt);const Y=Math.max(Q.burn,(Q.rocket??0)*1.5);u(N.gain,.42*Y,nt,.12),u(J.gain,2.6*Y,nt,.12);for(const Z of[m,x,H,z])u(Z.playbackRate,Math.max(.4,Math.min(2.4,it)),nt);u(s.gain,.3*i.loud,nt)}}}frame(t,e){const i=this.ctx,s=i.currentTime,a=(m,p,M=.06)=>m.setTargetAtTime(p,s,M);if(this.steps){const m=performance.now();do{const p=this.steps.next();if(p.done){this.steps=null,ga.made=p.value,this.took(p.value);break}}while(performance.now()-m<3)}if(this.engine?.craft!==t.craft){const m=this.engine;m&&(m.out.gain.setTargetAtTime(0,s,.08),setTimeout(()=>{m.stop(),m.out.disconnect()},700)),this.engine=this.build(t.craft),this.spool=Jr[t.craft]?.kind==="rocket"?t.rocket??0:t.power,this.mach=t.mach}const r=t.rocket!==void 0&&Jr[t.craft]?.kind==="rocket",o=r?t.rocket:Math.max(t.power*(1-(t.rocket??0)),(t.rocket??0)*.5);this.spool+=(o-this.spool)*(1-Math.exp(-e/.35));const l=Math.max(.55,Math.min(2,zh/(zh-Math.max(-260,Math.min(165,t.closing))))),c=Math.max(1,t.far/Math.max(1,t.near)),h=t.still?0:1;this.engine.set(t,l,s),a(this.hull.gain,h*(t.inside?.7:1.15/(.15+c**1.15*.85)),t.still?.12:.05),a(this.mouth.frequency,t.inside?1100:Math.max(300,17e3/(1+(t.far-t.near)/500*(t.far>t.near?1:0))),.1),a(this.side.pan,Math.max(-.8,Math.min(.8,t.pan)),.05);const u=t.air??1;u<1&&!t.inside&&(a(this.hull.gain,h*1.15*Math.max(.14,u)/(.15+c**1.15*.85)),a(this.mouth.frequency,Math.max(420,Math.max(300,17e3/(1+(t.far-t.near)/500*(t.far>t.near?1:0)))*u),.1));const d=Math.min(2,t.brisk)*u,f=c<4?1/c:.1;a(this.wind.f.frequency,260+t.speed*3.6),a(this.wind.g.gain,h*f*(t.inside?.24:.13)*d**1.8),a(this.wind.hiss.frequency,2500+t.speed*6),a(this.wind.hg.gain,h*f*.035*d**2.4);const g=Math.max(0,Math.min(1,(t.edge-.72)/.28)),v=Math.max(0,Math.min(1,(Math.abs(t.g)-3)/6));if(a(this.shake.g.gain,h*f*(.34*g+.24*v)),a(this.shake.lfo.frequency,9+7*g),this.warnings(t,g,h,s),this.shooting(t,h*f,s),h&&this.mach&&(t.mach-1)*(this.mach-1)<0&&Math.abs(t.mach-this.mach)<.2)for(const m of[0,.11])this.thump(s+m,70,26,.5,.9);this.mach=t.mach}shooting(t,e,i){const s=this.ctx,a=t.gun?t.fire??0:0,r=t.gun;if(!a&&!this.gun)return;if(r&&a&&this.gun?.rpm!==r.rpm){this.gun?.s.stop();const l=s.sampleRate,c=Math.max(2,Math.round(r.rpm/60)),h=Math.round(c/(r.rpm/60)*l),u=s.createBuffer(1,h,l),d=u.getChannelData(0),f=Math.cbrt(r.bite);let g=0;for(let y=0;y<c;y++){const w=Math.round((y+(Math.random()-.5)*.06)*h/c),S=Qr(.16),E=150/(.6+f)*Qr(.06),A=Math.round(l*(.03+.05*f));let b=0;for(let _=0;_<A;_++){const T=_/l;b+=(Math.random()*2-1-b)*(.95-.45*f),d[(w+_+h)%h]+=S*Math.min(1,_/12)*(b*Math.exp(-T/(.005+.008*f))+.22*Math.sin(6.283*E*T*(1-T*3))*Math.exp(-T/(.01+.014*f)))}}for(const y of d)g=Math.max(g,Math.abs(y));for(let y=0;y<h;y++)d[y]/=g;const v=s.createBufferSource(),m=this.bent(1.6),p=s.createBiquadFilter(),M=s.createGain(),x=s.createGain();v.buffer=u,v.loop=!0,p.type="lowpass",M.gain.value=0,x.gain.value=.35,v.connect(m),m.connect(p),p.connect(M).connect(this.fx),M.connect(x).connect(this.wet),v.start(),this.gun={rpm:r.rpm,s:v,g:M,f:p}}const o=this.gun;o.s.playbackRate.setTargetAtTime(Math.max(.3,a),i,.02),o.f.frequency.setTargetAtTime(t.inside?2600:9e3,i,.05),o.g.gain.setTargetAtTime(a*e*.95,i,a?.008:.012),this.firing=a?i:this.firing,!a&&i>this.firing+2&&(o.s.stop(),this.gun=null)}warnings(t,e,i,s){const a=Jr[t.craft]?.kind??"piston",r=this.horn,o=(c,h,u)=>{r.a.frequency.setTargetAtTime(c,s,.03),r.b.frequency.setTargetAtTime(h,s,.03),r.f.frequency.setTargetAtTime(u,s,.03)},l=i&&e>.45;if(a==="piston")o(415*(1+.05*e),421,900),r.g.gain.setTargetAtTime(l?.12*e:0,s,.05);else{const c=a==="fan"?.045:.2-.1*e;o(a==="fan"?95:820,a==="fan"?141:826,a==="fan"?700:1300),l&&s>this.hornAt?(this.hornAt=s+c,r.g.gain.cancelScheduledValues(s),r.g.gain.setValueAtTime(a==="fan"?.3:.1,s),r.g.gain.setValueAtTime(0,s+c*.5)):l||r.g.gain.setTargetAtTime(0,s,.02)}i&&t.warn&&s>this.beeped&&(this.beeped=s+(t.warn>1?.24:.8),this.tone(s,t.warn>1?1180:780,.09,t.warn>1?.13:.08,"square"),t.warn===1&&this.tone(s+.13,780,.09,.08,"square"))}took(t){const e=this.ctx,i=a=>{const r=e.createBuffer(1,a.length,e.sampleRate);return r.copyToChannel(a,0),r};this.bank={rubble:t.rubble.map(i),gravel:t.gravel.map(i),crack:t.crack.map(i),glass:t.glass.map(i),metal:t.metal.map(i)};const s=e.createBuffer(2,t.reverb[0].length,e.sampleRate);t.reverb.forEach((a,r)=>s.copyToChannel(a,r)),this.verb.buffer=s}tone(t,e,i,s,a="sine",r=e,o=this.bus){const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=a,l.frequency.setValueAtTime(e,t),r!==e&&l.frequency.exponentialRampToValueAtTime(r,t+i),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(s,t+.004),c.gain.exponentialRampToValueAtTime(s*.001,t+i),l.connect(c).connect(o),l.start(t),l.stop(t+i+.02)}thump(t,e,i,s,a,r=this.fx){const o=this.ctx.createOscillator(),l=this.ctx.createGain(),c=this.bent(1.6);o.frequency.setValueAtTime(e,t),o.frequency.exponentialRampToValueAtTime(i,t+s),l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(a,t+.006),l.gain.exponentialRampToValueAtTime(a*.001,t+s),o.connect(l).connect(c),c.connect(r),o.start(t),o.stop(t+s+.02)}gust(t,e,i,s,a,r){const o=this.ctx.createBufferSource(),l=this.ctx.createBiquadFilter(),c=this.ctx.createGain();o.buffer=this.white,o.loop=!0,l.type="lowpass",l.frequency.setValueAtTime(e,t),l.frequency.exponentialRampToValueAtTime(i,t+s),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(a,t+Math.min(.02,s*.1)),c.gain.exponentialRampToValueAtTime(a*.001,t+s),o.connect(l).connect(c).connect(r),o.start(t,Math.random()*2),o.stop(t+s+.02)}play(t,e,i,s,a){const r=this.bank?.[t];if(!r)return;const o=this.ctx.createBufferSource(),l=this.ctx.createGain();o.buffer=r[Math.floor(Math.random()*r.length)],o.playbackRate.value=s*Qr(.18),l.gain.value=i,o.connect(l).connect(a),o.start(e)}place(t,e,i,s){const a=this.ctx,r=a.currentTime;if(this.ends=this.ends.filter(f=>f>r),this.ends.length>=O3||t>5e3)return null;const o=r+Math.min(4,t/zh),l=a.createGain(),c=a.createBiquadFilter(),h=a.createStereoPanner(),u=a.createGain(),d=1/(1+t/220);return this.ends.push(o+i),c.type="lowpass",c.frequency.value=Math.max(350,15e3*d**1.3),h.pan.value=Math.max(-.85,Math.min(.85,e)),l.gain.value=s*d,u.gain.value=Math.min(.9,.25+t/900),l.connect(c).connect(h).connect(this.fx),h.connect(u).connect(this.wet),{out:l,t:o}}hit(t,e,i){const s=Math.min(1.6,i/8),a=this.place(t,e,1.3,.55+.4*s);a&&(this.thump(a.t,120/(.7+s*.5),32,.35+.25*s,.42,a.out),this.gust(a.t,6e3,500,.3+.3*s,.8,a.out),this.play("crack",a.t,1.2,.9,a.out),this.play("glass",a.t+.02,1,.95,a.out),this.play("rubble",a.t+.05,1.5,1/(.8+s*.3),a.out))}land(t,e,i){const s=Math.min(2,i/14),a=this.place(t,e,.9,.3+.4*s);a&&(this.thump(a.t,85/(.8+s*.4),30,.3+.3*s,.4,a.out),this.play(Math.random()<.6?"rubble":"gravel",a.t,1.3,.95/(.8+.4*s),a.out))}fall(t,e){const i=this.place(t,e,5,1.3);if(i){this.tone(i.t,74,1.5,.16,"sawtooth",41,i.out),this.gust(i.t+.5,2600,260,4.4,1,i.out);for(let s=0;s<9;s++){const a=i.t+.3+s*.34*Qr(.4);this.play("rubble",a,1.5,.76,i.out),s%3===0&&this.thump(a,80,30,.7,.45,i.out),s%4===1&&this.play("metal",a,.35,.6,i.out)}}}crash(){const t=this.ctx.currentTime,e=this.place(0,0,2,1.25);e&&(this.thump(t,160,30,.9,.6,e.out),this.gust(t,9e3,160,1.5,.9,e.out),this.play("metal",t,.8,.75,e.out),this.play("glass",t+.03,.7,.9,e.out),this.play("metal",t+.16,.5,1.1,e.out),this.play("rubble",t+.1,.9,.8,e.out))}thunder(t,e){const i=this.place(Math.min(t,6e3)*.25,e,6,1.1);if(!i)return;const s=i.t+t/340*.6,a=Math.max(0,1-t/2500);a>.05&&this.gust(s,7e3,500,.5,.9*a,i.out);for(let r=0;r<7;r++){const o=s+.08+r*.42*Qr(.5);this.gust(o,420-r*30,60,1.5,.75*(1-r*.1),i.out),r%2===0&&this.thump(o,62,26,1.1,.35,i.out)}}pop(t,e){const i=this.place(t,e,.7,.9);i&&(this.tone(i.t,900,.5,.35,"square",90,i.out),this.gust(i.t,7e3,400,.45,.6,i.out),this.thump(i.t,130,40,.4,.8,i.out))}ring(t){const e=this.ctx.currentTime;if(t)for(const[i,s,a]of[[1046.5,.16,0],[2093,.06,0],[1568,.15,.07],[3136,.05,.07]])this.tone(e+a,i,.55,s);else this.tone(e,220,.35,.22,"triangle",140)}finish(t){const e=this.ctx.currentTime,i={gold:5,silver:4,bronze:3}[t]??2;[523.3,659.3,784,1046.5,1318.5].slice(0,i).forEach((s,a)=>{this.tone(e+a*.12,s,.9,.16,"triangle"),this.tone(e+a*.12,s*2,.6,.05)})}begin(){const t=this.ctx.currentTime;this.tone(t,523.3,.25,.14,"triangle"),this.tone(t+.11,784,.45,.14,"triangle")}earned(){const t=this.ctx.currentTime;[784,987.8,1174.7,1568,1975.5].forEach((e,i)=>this.tone(t+i*.06,e,.8,.09))}}class zc{constructor(t,e){this.volume=t,this.loud=e;const i=()=>{if(!this.ctx){try{this.ctx=new AudioContext({latencyHint:"interactive"}),this.sound=new ga(this.ctx),this.sound.volume=this.volume}catch{return}this.session()}this.ctx.state!=="running"&&!document.hidden&&this.ctx.resume().catch(()=>{})};for(const s of["pointerup","touchend","click","keydown"])window.addEventListener(s,i,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend().catch(()=>{}):this.ctx.resume().catch(()=>{}))})}sound=null;ctx=null;static hasSwitch=typeof navigator<"u"&&"audioSession"in navigator;session(){if(zc.hasSwitch)try{navigator.audioSession.type=this.loud?"playback":"ambient"}catch{}}set(t,e=this.loud){this.volume=t,this.loud=e,this.sound&&(this.sound.volume=t),this.session()}get state(){return this.ctx?.state??"none"}}const Zn={name:60,by:24,message:280},vu=2,C1=["race","trace","note"],B3=1<<20,Vs=(n,t)=>[...String(n??"").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g," ").trim()].slice(0,t).join("");function Oc(n){const t=new TextEncoder().encode(JSON.stringify([C1.indexOf(n.kind),Vs(n.name,Zn.name),Vs(n.by,Zn.by),Vs(n.message,Zn.message),n.dye,n.day,Vs(n.plane??"stunt",16),n.real?1:0,n.flight?Ob(n.limits):0,...n.flight?[]:[n.at.lon,n.at.lat,n.at.alt]])),e=n.flight?W_(n.flight):new Uint8Array(0),i=new Uint8Array(3+t.length+e.length);return i[0]=vu,i[1]=t.length&255,i[2]=t.length>>8,i.set(t,3),i.set(e,3+t.length),A1(i,{level:9})}function H3(n){const t=xd(n,{out:new Uint8Array(B3)}),e=t[0];if(e!==1&&e!==vu)throw new Error(`post: version ${e}, this game reads ${vu}`);const i=t[1]|t[2]<<8,s=JSON.parse(new TextDecoder().decode(t.subarray(3,3+i))),a=C1[s[0]],r=e===1?6:9;if(!Array.isArray(s)||!a)throw new Error("post: not one");const o=a==="note"?null:q_(t.slice(3+i)),l=(h,u,d)=>{if(typeof h!="number"||!(h>=u&&h<=d))throw new Error("post: a number out of range");return h},c=o?je(o,0).at:{lon:l(s[r],-180,180),lat:l(s[r+1],-85,85),alt:l(s[r+2],-1e3,1e6)};return{id:G3(n),kind:a,name:Vs(s[1],Zn.name),by:Vs(s[2],Zn.by),message:Vs(s[3],Zn.message),dye:l(s[4],0,255),day:l(s[5],0,1e6),at:c,flight:o,plane:e===1?"stunt":Vs(s[6],16)||"stunt",real:e!==1&&s[7]===1,limits:e===1?null:Bb(s[8],o)}}function G3(n){let t=0xcbf29ce484222325n;for(const e of n)t=(t^BigInt(e))*0x100000001b3n&0xffffffffffffffffn;return t.toString(36).padStart(13,"0")}const k1="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function V3(n){let t="";for(let e=0;e<n.length;e+=3){const i=n[e]<<16|(n[e+1]??0)<<8|(n[e+2]??0),s=Math.min(3,n.length-e);for(let a=0;a<=s;a++)t+=k1[i>>18-6*a&63]}return t}function W3(n){const t=new Uint8Array(Math.floor(n.length*3/4));let e=0,i=0,s=0;for(const a of n){const r=k1.indexOf(a);if(r<0)throw new Error("link: a letter that is not ours");e=(e<<6|r)&16777215,i+=6,i>=8&&(i-=8,t[s++]=e>>i&255)}return t}const P1=["you","friends","stars","all"],on=86400,es=100,L1=n=>n>=es?1/0:3600*8760**(Math.max(0,n)/(es-1));function xu(n){const t=L1(n),e=(i,s)=>Math.round(i)===1?`The last ${s}`:`The last ${Math.round(i)} ${s}s`;return t===1/0?"Since the beginning":t<1.4*on?e(t/3600,"hour"):t<13.5*on?e(t/on,"day"):t<59*on?e(t/on/7,"week"):t<350*on?e(t/on/30.44,"month"):"The last year"}const Kl={who:"all",stars:3,back:es},Ai=n=>n.normalize("NFKC").toLowerCase().replace(/\s+/g," ").trim(),q3=.4;function $3(n,t,e){const i=L1(n.back);return!(t.age<=i)||n.who==="you"&&!t.mine||n.who==="friends"&&(t.mine||!t.by||!e.has(Ai(t.by)))||n.who==="stars"&&!(t.stars!==null&&t.stars>=n.stars-.05)?0:i===1/0?1:1-(1-q3)*Math.max(0,t.age/i)**1.5}const X3=(n,t,e)=>Math.max(0,t!==void 0?n-t:n-(e+1)*on*1e3)/1e3;function Y3(n,t=!1){if(t&&n<13*on)return n<=0?"today":n<on?"yesterday":`${Math.floor(n/on)+1} days ago`;const e=(i,s)=>`${Math.floor(i)} ${s}${Math.floor(i)===1?"":"s"} ago`;return n<90?"just now":n<5400?e(n/60,"minute"):n<1.5*on?e(n/3600,"hour"):n<14*on?e(n/on,"day"):n<60*on?e(n/on/7,"week"):n<700*on?e(n/on/30.44,"month"):e(n/on/365.25,"year")}function j3(n){const t={you:"yours",friends:"your friends’",stars:`those with ${n.stars} star${n.stars===1?"":"s"} or more`,all:"everybody’s"}[n.who],e=xu(n.back);return`${t}${n.back>=es?"":`, ${e.toLowerCase()}`}`}const _d=n=>`${n.who}.${n.stars}.${n.back}`;function K3(n){const[t,e,i]=n.split("."),s=P1.includes(t)?t:Kl.who,a=Number(e),r=Number(i);return{who:s,stars:Number.isInteger(a)&&a>=1&&a<=Go?a:Kl.stars,back:i&&Number.isInteger(r)&&r>=0&&r<=es?r:Kl.back}}const Go=5,Z3=/^[a-z0-9]{6,16}$/;function J3(n,t,e){const i={...n};return!Z3.test(t)||!Number.isInteger(e)||e<0||e>Go||(e?i[t]=e:delete i[t]),i}function Q3(n){const t=Object.values(n??{});return t.length?t.reduce((e,i)=>e+i,0)/t.length:null}const t5=(n,t)=>t?`&s=${t}.${n}`:"";function e5(n){const t=/[#&]s=([1-5])\.([a-z0-9]{6,16})(?:&|$)/.exec(n);return t?{n:Number(t[1]),who:t[2]}:null}const I1="Imagery: USGS The National Map; Sentinel-2 cloudless 2016 by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016 & 2017), CC BY 4.0",fp=[{name:"usgs",most:16,url:(n,t,e)=>`https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/${n}/${e}/${t}`},{name:"s2",most:14,url:(n,t,e)=>`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/${n}/${e}/${t}.jpg`}],D1=11,n5=[[-125,24.4,-66.8,49.5],[-170,52,-130,71.5],[-160.5,18.8,-154.7,22.3],[-67.4,17.8,-65.1,18.6]];function i5(n,t,e){const i=2**n,s=ki((t+.5)/i),a=An((e+.5)/i);return n>=D1&&n5.some(([r,o,l,c])=>s>r&&s<l&&a>o&&a<c)}const qn=16;function pp(n,t,e,i){if(!n.tones)return null;const s=Math.max(0,Math.min(qn-1,Math.floor(t*qn+1e-6))),a=Math.max(0,Math.min(qn-1,Math.floor(e*qn+1e-6))),r=Math.max(1,Math.round(i*qn));let o=0,l=0,c=0,h=0;for(let u=a;u<Math.min(qn,a+r);u++)for(let d=s;d<Math.min(qn,s+r);d++){const f=(u*qn+d)*3;o+=n.tones[f],l+=n.tones[f+1],c+=n.tones[f+2],h++}return[o/h,l/h,c/h]}const s5=Float32Array.from({length:256},(n,t)=>(t/255)**2.2);class U1{constructor(t,e=0){this.renderer=t,this.from=e;const i=new Ms(new Uint8Array([92,98,86,255]),1,1);i.colorSpace=$n,i.needsUpdate=!0,this.grey={key:"grey",tex:i,users:1,z:0,x:0,y:0,at:()=>[0,0,1],tones:null}}had=new Map;small=new OffscreenCanvas(qn*4,qn*4).getContext("2d",{willReadFrequently:!0});grey;async get(t,e,i){for(const s of t>=this.from&&i5(t,e,i)?fp:fp.slice(1))for(let a=Math.max(0,t-s.most),r=!1;t-a>=(s.name==="usgs"?D1:4)||a===0;a++,r=!0){const o=await this.one(s,t-a,e>>a,i>>a);if(o==="none")break;if(o!=="not now")return o.users++,r?Object.assign(Object.create(o),{lent:r,of:o}):o}return this.grey}one(t,e,i,s){const a=`${t.name}/${e}/${i}/${s}`;let r=this.had.get(a);return r||this.had.set(a,r=(async()=>{for(let o=0;o<2;o++)try{const l=await fetch(t.url(e,i,s));if(l.status===404||l.status===400)return"none";if(!l.ok)throw new Error(String(l.status));const c=await createImageBitmap(await l.blob()),h=new Pn(c);return h.flipY=!1,h.colorSpace=$n,h.wrapS=h.wrapT=Gs,h.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),h.minFilter=yi,h.needsUpdate=!0,{key:a,tex:h,users:0,z:e,x:i,y:s,tones:this.tones(c),at:(u,d,f)=>{const g=2**(u-e);return[d/g-i,f/g-s,1/g]}}}catch{await new Promise(l=>setTimeout(l,500*(o+1)))}return setTimeout(()=>this.had.delete(a),12e3),"not now"})()),r}tones(t){const e=qn*4,i=this.small,s=new Float32Array(qn*qn*3);i.drawImage(t,0,0,e,e);const a=i.getImageData(0,0,e,e).data;for(let r=0;r<e;r++)for(let o=0;o<e;o++){const l=(r*e+o)*4,c=((r>>2)*qn+(o>>2))*3;for(let h=0;h<3;h++)s[c+h]=s[c+h]+s5[a[l+h]]/16}return s}release(t){t=t.of??t,!(t===this.grey||--t.users>0)&&(t.tex.dispose(),t.tex.image?.close?.(),this.had.delete(t.key))}}const ji=Math.PI/180,Ki=(n,t)=>{const e=Math.cos(t*ji);return[e*Math.sin(n*ji),Math.sin(t*ji),e*Math.cos(n*ji)]},bo=n=>({lon:Math.atan2(n[0],n[2])/ji,lat:Math.atan2(n[1],Math.hypot(n[0],n[2]))/ji}),Ws=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Ma=n=>{const t=Math.hypot(...n)||1;return[n[0]/t,n[1]/t,n[2]/t]},xn=(n,t)=>2*Math.asin(Math.min(1,Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2])/2)),yu=n=>((n+180)%360+360)%360-180,mp=1200;class a5{lon=0;lat=0;h=2e7;w=1;tall=1;cx=.5;cy=.5;freeW=1;freeH=1;f=1;east=[1,0,0];north=[0,1,0];up=[0,0,1];size(t,e,i){this.w=t,this.tall=e,this.cx=i.x+i.w/2,this.cy=i.y+i.h/2,this.freeW=i.w,this.freeH=i.h,this.f=Math.max(t,e)*1.15}set(t){this.lon=yu(t.lon),this.lat=Math.max(-86,Math.min(86,t.lat)),this.h=Math.max(mp,Math.min(this.whole*1.15,t.h));const e=this.lon*ji,i=this.lat*ji;this.up=Ki(this.lon,this.lat),this.east=[Math.cos(e),0,-Math.sin(e)],this.north=[-Math.sin(i)*Math.sin(e),Math.cos(i),-Math.sin(i)*Math.cos(e)]}get spot(){return{lon:this.lon,lat:this.lat,h:this.h}}get whole(){const t=.45*Math.min(this.freeW,this.freeH);return me/(t/Math.hypot(t,this.f))-me}get scale(){return this.h/this.f}see(t){const e=this.h/me,i=[t[0]-this.up[0],t[1]-this.up[1],t[2]-this.up[2]],s=e-Ws(i,this.up),a=Ws(t,this.up)>1/(1+e);return{x:this.cx+this.f*Ws(i,this.east)/s,y:this.cy-this.f*Ws(i,this.north)/s,front:a}}under(t,e){const i=(t-this.cx)/this.f,s=-(e-this.cy)/this.f,a=this.h/me,r=1+i*i+s*s,o=1+a,l=o*o-r*a*(2+a);if(l<0)return null;const c=a*(2+a)/(o+Math.sqrt(l)),h=a-c;return Ma([0,1,2].map(u=>this.up[u]+this.up[u]*h+c*(i*this.east[u]+s*this.north[u])))}drag(t,e){const i=this.scale/me/ji,s=Math.max(.15,Math.cos(this.lat*ji));this.set({lon:this.lon-(e[0]-t[0])*i/s,lat:this.lat+(e[1]-t[1])*i,h:this.h})}zoom(t,e=this.cx,i=this.cy){const s=this.under(e,i);if(this.set({...this.spot,h:this.h*t}),!!s)for(let a=0;a<2;a++){const r=this.see(s);r.front&&Math.hypot(r.x-e,r.y-i)<this.freeW&&this.drag([r.x,r.y],[e,i])}}fit(t,e=mp*2){const i=t.reduce((l,c)=>[l[0]+c[0],l[1]+c[1],l[2]+c[2]],[0,0,0]);if(!t.length||Math.hypot(...i)<1e-6)return{...this.spot,h:this.whole};let s=Ma(i);for(let l=0;l<24;l++){const c=t.reduce((h,u)=>xn(s,u)>xn(s,h)?u:h);s=Ma([s[0]+(c[0]-s[0])/(l+2),s[1]+(c[1]-s[1])/(l+2),s[2]+(c[2]-s[2])/(l+2)])}const a=Math.min(1.2,Math.max(...t.map(l=>xn(s,l)))),r=.36*Math.min(this.freeW,this.freeH);return{...bo(s),h:Math.max(e,Math.min(this.whole,me*(this.f*Math.sin(a)/r-(1-Math.cos(a)))))}}}function r5(n,t,e){const s=Ki(n.lon,n.lat),a=Ki(t.lon,t.lat),r=xn(s,a),o=r*me,l=n.h,c=t.h,h=m=>{if(r<1e-9)return{lon:t.lon,lat:t.lat};if(r>3.1){const y=yu(t.lon-n.lon);return{lon:yu(n.lon+y*m),lat:n.lat+(t.lat-n.lat)*m}}const p=Math.sin(r),M=Math.sin((1-m)*r)/p,x=Math.sin(m*r)/p;return bo(Ma([s[0]*M+a[0]*x,s[1]*M+a[1]*x,s[2]*M+a[2]*x]))},u=m=>m*m*(3-2*m),d=(m,p)=>({secs:Math.max(.45,Math.min(2.4,m*.42)),at:M=>{if(M>=1)return{...t};const[x,y]=p(u(Math.max(0,M))*m);return{...h(x),h:Math.min(Math.max(e,l,c),y)}}});if(o<Math.min(l,c)*.02){const m=Math.abs(Math.log(c/l))/1.4,p=c<l?-1:1;return d(m,M=>[m?M/m:1,l*Math.exp(p*1.4*M)])}const f=1.4**4*o*o,g=-Math.asinh((c*c-l*l+f)/(2*l*1.4*1.4*o)),v=-Math.asinh((c*c-l*l-f)/(2*c*1.4*1.4*o));return d((v-g)/1.4,m=>[Math.max(0,Math.min(1,l/(1.4*1.4)*(Math.cosh(g)*Math.tanh(1.4*m+g)-Math.sinh(g))/o)),l*Math.cosh(g)/Math.cosh(1.4*m+g)])}function o5(n,t){const e=new Int32Array(n.length),i=new Map,s=Math.max(t,1e-9),a=(r,o,l)=>`${r},${o},${l}`;return n.forEach((r,o)=>{const[l,c,h]=r.map(f=>Math.floor(f/s));let u=-1,d=t;for(let f=-1;f<=1;f++)for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++)for(const m of i.get(a(l+f,c+g,h+v))??[]){const p=xn(r,n[m]);p<d&&(d=p,u=m)}if(e[o]=u<0?o:u,u<0){const f=a(l,c,h),g=i.get(f);g?g.push(o):i.set(f,[o])}}),e}function l5(n,t,e){let i=1/0;for(let s=2;s<e.length;s+=2){const a=e[s-2],r=e[s-1],o=e[s]-a,l=e[s+1]-r,c=Math.max(0,Math.min(1,((n-a)*o+(t-r)*l)/(o*o+l*l||1)));i=Math.min(i,Math.hypot(n-a-o*c,t-r-l*c))}return i}const gp=150,c5=10,h5=16,vp=[.065,.122,.23],u5=[1,1,1],d5=Wt+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal; in vec2 uv; out vec2 vU; out vec3 vN;
void main() { vU = uv; vN = normal; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }`,f5=Wt+`
uniform sampler2D uMap; uniform vec3 uPart, uFlat, uUp; uniform float uA, uHas, uHigh; in vec2 vU; in vec3 vN; out vec4 o;
void main() {
  vec3 c = uFlat; if (uHas > 0.5) { c = texture(uMap, clamp(uPart.xy + vU * uPart.z, 0.002, 0.998)).rgb; c = mix(12.92 * c, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
  c = pow(c, vec3(0.88)); c *= 1.0 - 0.14 * c * c; vec3 n = normalize(vN), v = normalize(uUp * (1.0 + uHigh) - n); float rim = 1.0 - max(dot(n, v), 0.0);
  c = mix(c, vec3(0.42, 0.66, 0.95), (0.06 + 0.6 * pow(rim, 3.0)) * smoothstep(0.02, 0.6, uHigh));
  o = vec4(c, uA);
}`,p5=Wt+`
uniform vec3 uUp, uEast, uNorth; uniform vec4 uLens; uniform float uHigh; out vec4 o;
float h31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
void main() {
  vec2 a = vec2(gl_FragCoord.x - uLens.x, gl_FragCoord.y - uLens.y) / uLens.z; vec3 d = normalize(a.x * uEast + a.y * uNorth - uUp);
  float off = length(cross(uUp * (1.0 + uHigh), d)); vec3 c = mix(vec3(0.02, 0.035, 0.08), vec3(0.05, 0.1, 0.2), exp(-max(off - 1.0, 0.0) * 2.5));
  c += vec3(0.32, 0.6, 1.0) * 0.75 * exp(-max(off - 1.0, 0.0) * 42.0);
  vec3 g = d * 90.0, n = floor(g); float s = h31(n + 200.0); c += step(0.988, s) * (1.0 - smoothstep(0.0, 0.22, length(fract(g) - 0.5))) * (0.35 + 0.65 * h31(n + 71.0));
  o = vec4(c, 1.0);
}`;class m5{scene=new j0;camera=new ri;images;pieces=new Map;under=[];sky;asking=0;tick=0;gone=!1;slack=1;busy=!0;constructor(t){this.images=new U1(t,13),this.camera.matrixAutoUpdate=!1,this.sky=new Qe({glslVersion:We,vertexShader:Wt+"in vec3 position; void main() { gl_Position = vec4(position.xy, 0.5, 1.0); }",fragmentShader:p5,depthTest:!1,depthWrite:!1,uniforms:{uUp:{value:new O},uEast:{value:new O},uNorth:{value:new O},uLens:{value:new Xt},uHigh:{value:1}}});const e=new Jt(new Nr(2,2),this.sky);e.renderOrder=-10,e.frustumCulled=!1,this.scene.add(e);for(const[i,s,a]of[[-90,-84.9,u5],[-85.1,90,vp]]){const r=xp(-180,180,l=>i+(s-i)*l,64,48,[0,0,0]),o=new Jt(r,this.material(a));o.renderOrder=-5,o.frustumCulled=!1,this.under.push(o),this.scene.add(o)}}material(t,e,i=0,s=0,a=0){return new Qe({glslVersion:We,vertexShader:d5,fragmentShader:f5,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uMap:{value:e?.tex??null},uHas:{value:e?1:0},uPart:{value:new O(...e?.at(i,s,a)??[0,0,1])},uFlat:{value:new O(...t)},uUp:{value:new O},uA:{value:1},uHigh:{value:1}}})}piece(t,e,i){const s=`${t}/${e}/${i}`,a=this.pieces.get(s);if(a)return a;const r=2**t,o=ki(e/r),l=ki((e+1)/r),c=An(i/r),h=An((i+1)/r),u=Ki((o+l)/2,(c+h)/2),d={key:s,z:t,x:e,y:i,mid:u,round:t<2?Math.PI:Math.max(...[[o,c],[l,c],[o,h],[l,h]].map(([f,g])=>xn(u,Ki(f,g)))),mesh:null,mat:null,image:null,a:0,seen:0,asked:!1};return this.pieces.set(s,d),d}wanted(t,e){const i=[],s=t.h/me,a=Math.acos(1/(1+s)),r=[t.up[0]*(1+s),t.up[1]*(1+s),t.up[2]*(1+s)],o=c=>{if(xn(c.mid,t.up)-c.round>a)return!1;if(c.round>.7)return!0;const h=[c.mid[0]-t.up[0],c.mid[1]-t.up[1],c.mid[2]-t.up[2]],u=Ws(h,t.east)*t.f,d=Ws(h,t.north)*t.f,f=s-Ws(h,t.up);return u+t.cx*f>-c.round*Math.hypot(t.f,t.cx)&&(t.w-t.cx)*f-u>-c.round*Math.hypot(t.f,t.w-t.cx)&&t.cy*f-d>-c.round*Math.hypot(t.f,t.cy)&&d+(t.tall-t.cy)*f>-c.round*Math.hypot(t.f,t.tall-t.cy)},l=(c,h,u)=>{const d=this.piece(c,h,u);if(!o(d))return;const f=[r[0]-d.mid[0],r[1]-d.mid[1],r[2]-d.mid[2]],g=Math.hypot(...f),v=c<3?1:Math.max(.3,Math.min(1,Ws(d.mid,f)/g+d.round)),m=2*Math.PI*Math.sqrt(1-Math.min(.999,d.mid[1]**2))/2**c/256,p=t.f*e*m*v/Math.max(s,g-d.round);if(c<2||c<h5&&p>1.9*this.slack)for(let M=0;M<4;M++)l(c+1,h*2+(M&1),u*2+(M>>1));else i.push(d)};return l(0,0,0),i}ask(t){t.asked=!0,this.asking++,this.images.get(t.z,t.x,t.y).then(e=>{if(this.asking--,this.busy=!0,this.gone){this.images.release(e);return}const i=2**t.z,s=Math.max(8,64>>t.z),a=t.y/i,r=t.mat=this.material(vp,e,t.z,t.x,t.y);t.image=e,t.mesh=new Jt(xp(ki(t.x/i),ki((t.x+1)/i),o=>An(a+(1-o)/i),s,s,t.mid),r),t.mesh.renderOrder=t.z,t.mesh.frustumCulled=!1,t.mesh.visible=!1,this.scene.add(t.mesh)})}drop(t){t.mesh&&(this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mat.dispose(),this.images.release(t.image)),this.pieces.delete(t.key)}update(t,e,i){const s=++this.tick,a=this.wanted(t,e);this.slack=Math.max(1,Math.min(4,this.slack*(a.length>90?1.1:a.length<60?.97:1)));const r=new Set(a),o=new Set,l=(m,p)=>{for(let M=m.z-1,x=m.x>>1,y=m.y>>1;M>=0;M--,x>>=1,y>>=1){const w=this.pieces.get(`${M}/${x}/${y}`);if(w&&p(w))return}};this.busy=!1;const c=a.filter(m=>!m.asked).sort((m,p)=>m.z-p.z||xn(m.mid,t.up)-xn(p.mid,t.up));for(const m of c){if(this.asking>=c5)break;this.ask(m)}this.asking&&(this.busy=!0);for(const m of a)m.seen=s,(!m.mesh||m.a<1)&&l(m,p=>p.mesh?(o.add(p),p.seen=s,p.a>=1):!1);for(const m of this.pieces.values()){if(!m.mesh){!m.asked&&s-m.seen>2&&this.pieces.delete(m.key);continue}let p=r.has(m)||o.has(m)?1:0,M=p===1;if(!M){let x=null;l(m,w=>r.has(w)?(x=w,!0):!1);const y=x;y&&(p=y.mesh&&y.a>=1?0:1,M=m.a>0)}M&&m.a!==p&&(m.a=p>m.a?Math.min(1,m.a+i*4):Math.max(0,m.a-i*4),this.busy=!0),m.mesh.visible!==M&&(m.mesh.visible=M),M&&(m.seen=s,m.mat.uniforms.uA.value=m.a,this.put(m.mesh,m.mid,t))}const h=[...this.pieces.values()].filter(m=>m.mesh);if(h.length>gp){h.sort((m,p)=>m.seen-p.seen);for(const m of h.slice(0,h.length-gp))m.seen<s&&this.drop(m)}for(const m of this.under)this.put(m,[0,0,0],t);const u=this.sky.uniforms;u.uUp.value.set(...t.up),u.uEast.value.set(...t.east),u.uNorth.value.set(...t.north),u.uHigh.value=t.h/me,u.uLens.value.set(t.cx*e,(t.tall-t.cy)*e,t.f*e,0);const d=this.camera,f=Math.max(50,t.h*.05),g=t.h+2.2*me,v=f/t.f;return d.projectionMatrix.makePerspective(-t.cx*v,(t.w-t.cx)*v,t.cy*v,-(t.tall-t.cy)*v,f,g),d.projectionMatrixInverse.copy(d.projectionMatrix).invert(),d.matrix.makeBasis(Oh(t.east),Oh(t.north),Oh(t.up)),d.matrixWorld.copy(d.matrix),d.matrixWorldInverse.copy(d.matrix).invert(),this.busy}put(t,e,i){const s=i.h/me;t.position.set((e[0]-i.up[0]-i.up[0]*s)*me,(e[1]-i.up[1]-i.up[1]*s)*me,(e[2]-i.up[2]-i.up[2]*s)*me);const a=t.material.uniforms;a.uUp.value.set(...i.up),a.uHigh.value=s}get count(){let t=0;for(const e of this.pieces.values())e.mesh&&t++;return t}dispose(){this.gone=!0;for(const t of[...this.pieces.values()])this.drop(t);for(const t of this.under)t.geometry.dispose(),t.material.dispose();this.sky.dispose()}}const Oh=n=>new O(...n);function xp(n,t,e,i,s,a){const r=(i+1)*(s+1),o=new Float32Array(r*3),l=new Float32Array(r*3),c=new Float32Array(r*2),h=[];for(let d=0,f=0;d<=s;d++)for(let g=0;g<=i;g++,f++){const v=Ma(Ki(n+(t-n)*g/i,e(d/s)));for(let m=0;m<3;m++)o[f*3+m]=(v[m]-a[m])*me,l[f*3+m]=v[m];c[f*2]=g/i,c[f*2+1]=1-d/s,d<s&&g<i&&h.push(f,f+1,f+i+2,f,f+i+2,f+i+1)}const u=new ye;return u.setAttribute("position",new se(o,3)),u.setAttribute("normal",new se(l,3)),u.setAttribute("uv",new se(c,2)),u.setIndex(h),u}const Bh={all:{name:"All",keep:()=>!0},new:{name:"Not flown",keep:(n,t)=>n.post.flight?!n.page&&!t:!n.found},notes:{name:"Notes",keep:n=>!n.post.flight}},g5={you:"You",friends:"Friends",stars:"",all:"Everyone"},v5={you:"Fly somewhere: every flight writes itself down here.",friends:"Open a trail that somebody made and choose its pilot as a friend.",stars:"Open somebody’s trail and give it stars. Those that come with a link count too.",all:""},Hh=n=>n.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Us="#0d1b33",to="#fffaf0",eo="#ffc42e",x5=8,y5=40,w5='600 13px "Avenir Next","Futura","Century Gothic","Trebuchet MS",system-ui,sans-serif',yp=(n,t,e)=>{const i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},Rl=n=>n.post.name||(n.found||n.mine?n.post.message:"")||"A note, not found yet";class M5{constructor(t,e,i,s,a={}){this.root=t,this.renderer=e,this.picture=i,this.do_=s,t.innerHTML=`<canvas id="atlas"></canvas><header><h2>Trails</h2><div id="sift" role="group" aria-label="Whose"></div><button id="shut" aria-label="Close the map">✕</button><div id="far"><label for="ago">How far back</label><output for="ago"></output><div id="when"><span></span><input id="ago" type="range" min="0" max="${es}" step="1"></div><div id="least" role="group" aria-label="The fewest stars"></div></div></header>
      <div id="zoom"><button data-z="in" aria-label="Nearer">+</button><button data-z="out" aria-label="Further">−</button><button data-z="all" aria-label="The whole Earth"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg></button>${s.you()?'<button data-z="you" aria-label="Where you are"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l7 19-7-4-7 4z"/></svg></button>':""}</div><aside id="seen"></aside>`,t.hidden=!1,this.sky=t.querySelector("#atlas"),this.ctx=this.sky.getContext("2d"),this.list=t.querySelector("#seen"),this.ball=new m5(e);const r=(u,d,f,g)=>{u.addEventListener(d,f,g),this.off.push(()=>u.removeEventListener(d,f,g))};r(window,"resize",()=>this.size()),r(document,"visibilitychange",()=>this.touch()),r(t.querySelector("#shut"),"click",()=>this.do_.back());for(const u of t.querySelectorAll("[data-z]"))u.onclick=()=>this.press(u.dataset.z);const o=this.sky;r(o,"pointerdown",u=>{try{o.setPointerCapture(u.pointerId)}catch{}this.held.size||(this.went=0),this.held.set(u.pointerId,[u.clientX,u.clientY]),this.trip=null,this.slide=[0,0]}),r(o,"pointermove",u=>this.move(u)),r(o,"pointerup",u=>this.lift(u,!0)),r(o,"pointercancel",u=>this.lift(u,!1)),r(o,"lostpointercapture",u=>this.lift(u,!1)),r(o,"wheel",u=>{u.preventDefault(),this.trip=null,this.orb.zoom(Math.exp(Math.max(-.5,Math.min(.5,u.deltaY*(u.deltaMode?30:1)*(u.ctrlKey?.01:.0016)))),u.clientX,u.clientY),this.touch()},{passive:!1});const l=t.querySelector("#ago");l.value=String(s.people.horizon.back),l.oninput=()=>{s.people.look({back:Number(l.value)}),this.resift()},this.reload(),this.size();const c=s.you()?.at??null,h=this.marks.find(u=>u.id===a.to);this.orb.set(a.from??{lon:c?.lon??-30,lat:(c?.lat??40)*.75,h:this.orb.whole}),h?(this.chosen=h.id,this.go(this.orb.fit(h.line?bp(h):[h.own],4e3))):a.from&&this.go({lon:a.from.lon,lat:a.from.lat*.75,h:this.orb.whole})}orb=new a5;ball;ctx;sky;list;marks=[];filter="all";chosen=null;pin=null;level=-99;trip=null;slide=[0,0];dirty=!0;still=0;listed="";closed=!1;held=new Map;went=0;tapped=null;off=[];ratio=2;touch(){this.dirty=!0,this.still=0}reload(){const t=new Map(this.marks.map(i=>[i.id,i])),e=new Map(this.marks.filter(i=>i.t.page).map(i=>[i.t.page,i]));this.marks=[...this.do_.all()].sort((i,s)=>Number(s.mine)-Number(i.mine)||(i.post.id<s.post.id?-1:1)).map((i,s)=>{const a=i.post.id,r=t.get(a);if(r)return r.t=i,r.lead=s,r;const o=Ki(i.post.at.lon,i.post.at.lat),l=i.post.flight;let c=null,h=o,u=0;if(l){const f=Math.min(l.n,i.page?300:700);c=new Float64Array(f*3);for(let v=0;v<f;v++){const m=Math.round(v*(l.n-1)/Math.max(1,f-1));c.set(Ki(l.lon[m],l.lat[m]),v*3)}const g=[0,0,0];for(let v=0;v<c.length;v++)g[v%3]+=c[v];h=Ma(g);for(let v=0;v<f;v++)u=Math.max(u,xn(h,[c[v*3],c[v*3+1],c[v*3+2]]))}const d=i.page?e.get(i.page):void 0;return d&&this.chosen===d.id&&(this.chosen=a),{id:a,t:i,own:o,now:o,lead:s,line:c,mid:h,wide:u,long:l?H_(l):0,on:d?.on??0,dot:d?.dot??0,name:d?.name??0,glow:d?.glow??0,n:1,px:c&&new Float64Array(c.length/3*2),at:{x:0,y:0,front:!1}}}),this.chosen&&!this.marks.some(i=>i.id===this.chosen)&&(this.chosen=null),this.level=-99,this.listed="",this.sift(),this.touch()}strong(t){return this.do_.people.strength(t.t,this.do_.when(t.t))}kept(t){return this.strong(t)>0&&Bh[this.filter].keep(t.t,this.do_.best(t.id))}resift(){if(this.chosen){const t=this.marks.find(e=>e.id===this.chosen);(!t||!this.kept(t))&&(this.chosen=null)}this.pin=null,this.level=-99,this.listed="",this.sift(),this.touch()}sift(){const t=l=>this.root.querySelector(l),e=this.do_.people,i=e.horizon,s=t("#sift"),a=document.activeElement?.dataset.w,r=l=>{e.horizon={...i,who:l};const c=this.marks.filter(h=>this.kept(h)).length;return e.horizon=i,c};s.innerHTML=P1.map(l=>`<button data-w="${l}" aria-pressed="${l===i.who}"${l==="stars"?` aria-label="${i.stars} stars or more"`:""}>${l==="stars"?`★ ${i.stars}${i.stars<Go?"+":""}`:g5[l]} <i>${r(l)}</i></button>`).join("");for(const l of s.querySelectorAll("button"))l.onclick=()=>{e.look({who:l.dataset.w}),this.chosen=null,this.resift(),this.size(),this.write()};a&&s.querySelector(`[data-w="${a}"]`)?.focus({preventScroll:!0}),t("#far output").textContent=xu(i.back),t("#ago").setAttribute("aria-valuetext",xu(i.back)),t("#when span").innerHTML=[...new Set(this.marks.map(l=>Math.round(_5(e.age(l.t,this.do_.when(l.t))))))].map(l=>`<i style="left:${l}%"></i>`).join("");const o=t("#least");o.hidden=i.who!=="stars",o.innerHTML=`${wp(i.stars,"data-least")}<span>${i.stars<Go?"or more":"and nothing less"}</span>`;for(const l of o.querySelectorAll("button"))l.onclick=()=>{e.look({stars:Number(l.dataset.least)}),this.resift(),this.write(),o.querySelector(`[data-least="${e.horizon.stars}"]`)?.focus({preventScroll:!0})}}size(){const t=innerWidth,e=innerHeight,i=t>=700,s=this.list.getBoundingClientRect(),a=this.root.querySelector("header").getBoundingClientRect().bottom;this.shut=[...this.root.querySelectorAll("#zoom button, header, #seen")].map(l=>{const c=l.getBoundingClientRect();return[c.left-4,c.top,c.right,c.bottom]}),this.ratio=this.renderer.getPixelRatio();const r=Math.min(devicePixelRatio,3);this.sky.width=Math.round(t*r),this.sky.height=Math.round(e*r);const o=this.orb.h/this.orb.whole;this.orb.size(t,e,i?{x:s.right,y:0,w:t-s.right,h:e}:{x:0,y:a,w:t,h:Math.max(120,s.top-a)}),this.orb.set({...this.orb.spot,h:Number.isFinite(o)&&o>.6?o*this.orb.whole:this.orb.h}),this.touch()}go(t,e=null){this.slide=[0,0],this.trip={v:r5(this.orb.spot,t,this.orb.whole),t:0,then:e},this.touch()}press(t){const e=this.orb,i=this.trip?this.trip.v.at(1):e.spot;if(t==="in"||t==="out")this.go({...i,h:Math.max(1200,Math.min(e.whole,i.h*(t==="in"?.4:2.5)))});else if(t==="all")this.chosen=this.pin=null,this.listed="",this.go({lon:i.lon,lat:i.lat*.6,h:e.whole});else{const s=this.do_.you();s&&this.go({lon:s.at.lon,lat:s.at.lat,h:12e3})}}key(t){const e=this.orb,i=this.trip?this.trip.v.at(1):e.spot,s=Math.min(e.freeW,e.freeH)*.3*i.h/e.f/me/(Math.PI/180),a=Math.max(.15,Math.cos(i.lat*Math.PI/180));if(t==="Escape"||t==="KeyO")this.do_.back();else if(t==="Equal"||t==="NumpadAdd")this.press("in");else if(t==="Minus"||t==="NumpadSubtract")this.press("out");else if(t==="Digit0"||t==="Home")this.press("all");else if(/^Arrow/.test(t))this.go({lon:i.lon+(t==="ArrowRight"?s:t==="ArrowLeft"?-s:0)/a,lat:Math.max(-85,Math.min(85,i.lat+(t==="ArrowUp"?s:t==="ArrowDown"?-s:0))),h:i.h});else return!1;return!0}move(t){const e=this.held.get(t.pointerId);if(!e)return;const i=[t.clientX,t.clientY],s=[i[0]-e[0],i[1]-e[1]];if(this.held.size===1){if(this.went+=Math.hypot(...s),this.went>6){this.orb.drag(e,i);const a=Math.max(.004,(t.timeStamp-(this.moved_??0))/1e3);this.slide=[this.slide[0]*.5+s[0]/a*.5,this.slide[1]*.5+s[1]/a*.5]}}else{const a=[...this.held].find(([l])=>l!==t.pointerId)[1],r=Math.hypot(e[0]-a[0],e[1]-a[1]),o=Math.hypot(i[0]-a[0],i[1]-a[1]);this.went=99,this.orb.drag([(e[0]+a[0])/2,(e[1]+a[1])/2],[(i[0]+a[0])/2,(i[1]+a[1])/2]),this.orb.zoom(Math.max(20,r)/Math.max(20,o),(i[0]+a[0])/2,(i[1]+a[1])/2),this.slide=[0,0]}this.moved_=t.timeStamp,this.held.set(t.pointerId,i),this.touch()}moved_=null;lift(t,e){if(!this.held.delete(t.pointerId)||((t.timeStamp-(this.moved_??0)>60||this.held.size)&&(this.slide=[0,0]),!e||this.held.size||this.went>6))return;const i=t.clientX,s=t.clientY,a=this.tapped;if(this.tapped={t:t.timeStamp,x:i,y:s},a&&t.timeStamp-a.t<320&&Math.hypot(i-a.x,s-a.y)<30){this.tapped=null,this.pin=null,this.listed="";const r=this.orb.under(i,s);r&&this.go({...bo(r),h:Math.max(1200,this.orb.h*.35)});return}this.tap(i,s)}tap(t,e){let i=null,s=26;this.pin=null;for(const a of this.marks)if(a.on>.5&&a.dot>.5&&a.at.front){const r=Math.hypot(a.at.x-t,a.at.y-e);r<s&&(s=r,i=a)}if(!i){s=16;for(const a of this.marks)if(a.px&&a.on>.5&&this.big(a)>.5){const r=l5(t,e,a.px);r<s&&(s=r,i=a)}}if(i){const a=this.marks.filter(r=>this.marks[r.lead]===i&&this.kept(r));a.length>1&&this.apart_(a)?(this.chosen=null,this.listed="",this.go(this.orb.fit(a.map(r=>r.own)))):this.pick(i.id);return}this.chosen=null,this.pin=this.orb.under(t,e),this.level=-99,this.listed="",this.still=9,this.dirty=!0}apart_(t){return Math.max(...t.map(e=>xn(t[0].own,e.own)))*me>60}pick(t,e=!0){const i=this.marks.find(s=>s.id===t);i&&(this.chosen=t,this.pin=null,this.level=-99,this.listed="",e&&this.go(this.orb.fit(i.line?bp(i):[i.own],4e3)),this.still=9,this.touch(),this.still=9)}write(){const t=this.orb,e=innerWidth>=700,i=this.marks.filter(w=>this.kept(w)),s=this.do_.you(),a=i.filter(w=>{const S=t.see(w.own);return S.front&&Math.abs(S.x-t.cx)<t.freeW/2&&Math.abs(S.y-t.cy)<t.freeH/2}),r=w=>w.id===this.chosen?-1:xn(w.own,t.up);a.sort((w,S)=>r(w)-r(S));const o=this.marks.find(w=>w.id===this.chosen);o&&!a.includes(o)&&a.unshift(o);const l=a.slice(0,40),c=`${this.filter}|${this.do_.people.horizon.who}|${this.chosen}|${this.pin?this.pin.join():""}|${l.map(w=>w.id).join()}|${a.length}|${e}|${a.length?"":i.length}`;if(c===this.listed)return;this.listed=c;const h=w=>{const{post:S,mine:E,page:A}=w.t,b=S.flight,_=this.do_.people,T=this.do_.best(w.id),C=w.id===this.chosen,I=ns(S.plane).name,U=b&&T?w.t.course.medal(T):null,H=_.stars(w.id),F=b?`${ql(w.long)} · ${this.do_.clock(vr(b))}${A?"":` · ${S.kind}`}`:`A note, ${ln(S.at.alt,10)} up`,N=S.limits?[S.limits.rings.length?`${S.limits.rings.length} rings`:"",S.limits.ceiling!==null?"a ceiling":"",S.limits.deck!==null?"a hard deck":""].filter(Boolean).join(", "):"",z=`<button class="row_" data-pick="${w.id}" aria-expanded="${C}"><i style="background:${b?Nc(Rn[S.dye]?S.dye:0):`radial-gradient(circle at 50%,${Us} 1.7px,#0000 2.2px) 0 0/7px 26px repeat-x,${eo}`}"></i><span><b>${Hh(Rl(w.t))}</b><small>${E?"You":Hh(S.by||"someone")}, ${_.ago(w.t,this.do_.when(w.t))} · ${F}${H.mean===null?"":` · <em>★ ${H.mean.toFixed(1)}</em>`}${T?` · <em class="${U}">your best ${this.do_.clock(T.seconds)}${U&&U!=="done"?`, ${U}`:""}</em>`:""}</small></span></button>`,X=`<li class="${C?"open":""}${this.were.has(w.id)?"":" new"}">`;if(!C)return`${X}${z}</li>`;const J=[b?`Flown in the ${I}${S.real?", for real":""}`:"",N,A?"It wrote itself down: name it to keep it":"",E&&H.many?`${H.many} gave it stars`:"",s?`${ql(xn(w.own,Ki(s.at.lon,s.at.lat))*me)} from you`:""].filter(Boolean).join(" · "),Q=E?"":`<div class="rate"><span>Your stars</span>${wp(H.mine,"data-star")}${S.by.trim()?`<button class="pal" data-pal="${w.id}" aria-pressed="${_.isFriend(S.by)}">${_.isFriend(S.by)?"✓ Friend":"+ Friend"}</button>`:""}</div>`;return`${X}${z}<p>${J}</p>${Q}<div class="acts"><button class="main" data-fly="${w.id}">${b?"Fly it":"Go there"}</button>${b?`<button data-watch="${w.id}">Watch</button>`:""}${A?`<button data-keep="${w.id}">Name it</button>`:""}<button data-share="${w.id}">Share</button>${A||E||this.do_.kept(w.id)?`<button data-drop="${w.id}">Delete</button>`:""}</div></li>`},u=w=>{const S=w.filter(A=>!A.t.post.flight).length,E=w.length-S;return[E?`${E} ribbon${E===1?"":"s"}`:"",S?`${S} note${S===1?"":"s"}`:""].filter(Boolean).join(" and ")},d=a.length?null:i.reduce((w,S)=>!w||xn(S.own,t.up)<xn(w.own,t.up)?S:w,null),f=this.pin?bo(this.pin):null,g=`<div id="kinds" role="group" aria-label="What kind">${Object.keys(Bh).map(w=>`<button data-f="${w}" aria-pressed="${w===this.filter}">${Bh[w].name}</button>`).join("")}</div>`,v=this.do_.people.horizon,m=i.length?"":this.filter==="notes"?"No notes here. Press YELL in the air to leave one.":this.filter==="new"?"You have flown everything there is here.":v.back<es?"Nothing that recent. Slide further back.":v5[v.who];this.list.innerHTML=`${f?`<div class="spot"><p><b>${Math.abs(f.lat).toFixed(2)}° ${f.lat<0?"S":"N"}, ${Math.abs(f.lon).toFixed(2)}° ${f.lon<0?"W":"E"}</b></p><button class="main" id="there">Fly from here</button></div>`:""}<h3>${a.length?`${u(a)} in view`:i.length?"Nothing in view":"Nothing to show"}</h3>${g}${m?`<p>${m}</p>`:""}${d?`<p>The nearest is <button class="to" data-pick="${d.id}">${Hh(Rl(d.t))}</button>, ${ql(xn(d.own,t.up)*me)} away.</p>`:""}<ul>${l.map(h).join("")}</ul>${a.length>40?`<p>And ${a.length-40} more. Go nearer to see them.</p>`:""}<p class="fine">Here are the game’s own, yours, and those sent to you by link. There is nowhere yet for everybody’s to meet.</p>`,this.were=new Set(l.map(w=>w.id)),(this.chosen!==this.was||f)&&(this.list.scrollTop=0),this.was=this.chosen;const p=(w,S)=>this.list.querySelectorAll(`[data-${w}]`).forEach(E=>{E.onclick=()=>S(E.dataset[w],E)});p("pick",w=>{w===this.chosen?(this.chosen=null,this.level=-99,this.listed="",this.write(),this.touch()):this.pick(w),this.write(),this.list.querySelector(`[data-pick="${w}"]`)?.focus({preventScroll:!0})}),p("fly",w=>this.dive(w,()=>this.do_.fly(w))),p("watch",w=>this.dive(w,()=>this.do_.watch(w))),p("share",w=>this.do_.share(w)),p("keep",w=>this.do_.keep(w)),p("f",w=>{this.filter=w,this.resift(),this.write(),this.list.querySelector(`[data-f="${w}"]`)?.focus({preventScroll:!0})});const M=this.do_.people,x=w=>{this.listed="",this.level=-99,this.sift(),this.write(),this.touch(),this.list.querySelector(w)?.focus({preventScroll:!0})};p("star",w=>{const S=this.chosen;S&&(M.rate(S,M.stars(S).mine===Number(w)?0:Number(w)),x(`[data-star="${w}"]`))}),p("pal",w=>{const S=this.marks.find(E=>E.id===w).t.post.by;M.befriend(S,!M.isFriend(S)),x("[data-pal]")}),p("drop",(w,S)=>{S.dataset.sure?(this.do_.drop(w),this.reload(),this.write()):(S.dataset.sure="1",S.textContent="Delete for good")});const y=this.list.querySelector("#there");y&&f&&(y.onclick=()=>this.go({...f,h:Math.min(this.orb.h,9e3)},()=>this.do_.from(f)))}were=new Set;was=null;dive(t,e){const i=this.marks.find(a=>a.id===t);if(!i)return;const s=bo(i.own);this.go({...s,h:Math.min(this.orb.h,5e3)},e)}big(t){return t.line?yp(12,40,t.wide*me*2/this.orb.scale):0}frame(t,e=!1){if(this.closed)return;const i=this.orb;if(this.trip){const o=this.trip;if(o.t+=t/o.v.secs,i.set(o.v.at(Math.min(1,o.t))),this.dirty=!0,this.still=0,o.t>=1&&(this.trip=null,this.still=9,o.then?.(),this.closed))return}else if(!this.held.size&&Math.hypot(...this.slide)>6){i.drag([0,0],[this.slide[0]*t,this.slide[1]*t]);const o=Math.exp(-t*4.5);this.slide=[this.slide[0]*o,this.slide[1]*o],this.touch()}if(this.still+=t,this.still>.18&&!this.held.size&&this.write(),!this.dirty&&!this.ball.busy)return;this.dirty=!1;const s=Math.round(Math.log2(i.h)*2);if(s!==this.level){this.level=s;const o=this.marks.map((c,h)=>h).filter(c=>this.kept(this.marks[c])&&this.marks[c].id!==this.chosen),l=o5(o.map(c=>this.marks[c].own),Math.min(.5,y5*2**(s/2)/i.f/me));this.marks.forEach((c,h)=>{c.lead=h,c.n=1}),l.forEach((c,h)=>{this.marks[o[h]].lead=o[c],h!==c&&this.marks[o[c]].n++})}const a=1-Math.exp(-t*9),r=(o,l)=>{const c=o+(l-o)*a;return Math.abs(l-c)<.004?l:(this.dirty=!0,c)};this.marks.forEach((o,l)=>{const c=this.marks[o.lead],h=xn(o.now,c.own)*me/i.scale;o.on=r(o.on,this.kept(o)?1:0),o.glow=r(o.glow,this.strong(o)||o.glow),h>.3?(o.now=Ma([o.now[0]+(c.own[0]-o.now[0])*a,o.now[1]+(c.own[1]-o.now[1])*a,o.now[2]+(c.own[2]-o.now[2])*a]),this.dirty=!0):o.now=c.own,o.dot=r(o.dot,o.lead===l||h>3?1:0),o.at=i.see(o.now)}),this.ball.update(i,this.ratio,t),!e&&(this.picture.plain(this.ball.scene,this.ball.camera),this.draw(r))}draw(t){const e=this.ctx,i=this.orb,s=this.sky.width/i.w;e.setTransform(s,0,0,s,0,0),e.clearRect(0,0,i.w,i.tall),e.lineJoin=e.lineCap="round";for(const c of[...this.marks].sort((h,u)=>+(h.id===this.chosen)-+(u.id===this.chosen)))this.line(e,c);const a=this.do_.you();if(a){const c=i.see(Ki(a.at.lon,a.at.lat));c.front&&(e.save(),e.translate(c.x,c.y),e.rotate(a.deg*Math.PI/180),e.beginPath(),e.moveTo(0,-11),e.lineTo(7,8),e.lineTo(0,4),e.lineTo(-7,8),e.closePath(),e.fillStyle=eo,e.strokeStyle=Us,e.lineWidth=2,e.stroke(),e.fill(),e.restore())}if(this.pin){const c=i.see(this.pin);e.strokeStyle=Us,e.lineWidth=6,e.beginPath(),e.arc(c.x,c.y,9,0,7),e.stroke(),e.strokeStyle=eo,e.lineWidth=3,e.stroke()}const r=this.marks.filter((c,h)=>c.at.front&&c.lead===h&&c.on>.5).map(c=>[c.at.x-11,c.at.y-9,c.at.x+11,c.at.y+9]).concat(this.shut),o=c=>!r.some(h=>h[0]<c[2]&&c[0]<h[2]&&h[1]<c[3]&&c[1]<h[3]);e.font=w5,e.textBaseline="middle";const l=this.marks.map((c,h)=>({m:c,i:h})).sort((c,h)=>+(h.m.id===this.chosen)-+(c.m.id===this.chosen)||h.m.n-c.m.n);for(const{m:c,i:h}of l){if(c.on<.01||!c.at.front){c.name&&(c.name=0);continue}const{x:u,y:d}=c.at,f=c.n>1?14:x5,g=Rl(c.t),v=c.n>1?`${Mp(g)} and ${c.n-1} more`:Mp(g);let m=null;if(c.lead===h&&this.kept(c)){const M=e.measureText(v).width,x=[f+6,0],y=[-f-6-M,0],w=[-M/2,-f-13],S=[-M/2,f+13];let E=[x,y,S,w];if(this.big(c)>.3){const A=i.see(c.mid);E=A.x>u?[y,A.y>d?w:S]:[x,A.y>d?w:S]}for(const[A,b]of E){const _=u+A,T=d+b,C=[_-3,T-9,_+M+3,T+9];if(_>6&&_+M<i.w-6&&o(C)){m=[A,b],r.push(C);break}}}c.name=t(c.name,m===null?0:1),m!==null&&this.sat.set(c.id,[...m,v]);const p=this.sat.get(c.id);c.name>.01&&p&&(e.globalAlpha=c.name*c.on*Math.max(.7,c.glow),e.lineWidth=4,e.strokeStyle="rgba(13,27,51,.85)",e.strokeText(p[2],u+p[0],d+p[1]),e.fillStyle=to,e.fillText(p[2],u+p[0],d+p[1])),e.globalAlpha=c.on*c.dot*c.glow,this.spot(e,c,u,d,f),e.globalAlpha=1}}shut=[];sat=new Map;spot(t,e,i,s,a){const r=e.id===this.chosen;if(t.beginPath(),t.arc(i,s,a+2,0,7),t.fillStyle=Us,t.fill(),e.n>1){t.beginPath(),t.arc(i,s,a,0,7),t.fillStyle=to,t.fill(),t.fillStyle=Us,t.textAlign="center",t.fillText(String(e.n),i,s+.5),t.textAlign="left";return}if(e.t.post.flight){const o=Rn[e.t.post.dye]??Rn[0];t.save(),t.beginPath(),t.arc(i,s,a,0,7),t.clip(),o.bands.forEach((l,c)=>{t.fillStyle=_p(o.does===4?c%2?1118481:16777215:l),t.fillRect(i-a+c*2*a/7,s-a,2*a/7+.5,2*a)}),t.restore()}else{t.beginPath(),t.arc(i,s,a,0,7),t.fillStyle=eo,t.fill(),t.fillStyle=Us;for(const o of[-3.5,0,3.5])t.beginPath(),t.arc(i+o,s,1.2,0,7),t.fill()}t.beginPath(),t.arc(i,s,a,0,7),t.lineWidth=r?3:1.6,t.strokeStyle=r?eo:to,t.stroke()}line(t,e){const i=this.orb,s=this.big(e)*e.on*(e.id===this.chosen?1:e.glow),a=e.line,r=e.px;if(!a||!r||s<.01)return;const o=i.see(e.mid),l=e.wide*me/i.scale+30;if(!o.front||o.x+l<0||o.x-l>i.w||o.y+l<0||o.y-l>i.tall){r.fill(1e6);return}const c=e.t.post.flight,h=[],u=a.length/3,d=[];for(let A=0;A<a.length;A+=3){const b=i.see([a[A],a[A+1],a[A+2]]);r[A/3*2]=b.x,r[A/3*2+1]=b.y;const _=d.length;(!_||A===a.length-3||Math.hypot(b.x-d[_-2],b.y-d[_-1])>2.5)&&(d.push(b.x,b.y),h.push(c.ink?U_(c,Math.round(A/3*(c.n-1)/Math.max(1,u-1)),e.t.post.dye):e.t.post.dye))}if(d.length<4)return;const f=d.length/2,g=e.id===this.chosen,v=3+4*yp(40,260,l*2)+(g?1.5:0),m=[];for(let A=0;A<f;A++){const b=Math.max(0,A-1),_=Math.min(f-1,A+1),T=d[_*2]-d[b*2],C=d[_*2+1]-d[b*2+1],I=Math.hypot(T,C)||1;m.push(-C/I,T/I)}const p=[];for(let A=0;A+1<f;A++){const b=h[A],_=p.at(-1);_&&_[2]===b?_[1]=A+1:p.push([A,A+1,b])}const M=(A,[b,_])=>{t.beginPath();for(let T=b;T<=_;T++){const C=d[T*2]+m[T*2]*A,I=d[T*2+1]+m[T*2+1]*A;T>b?t.lineTo(C,I):t.moveTo(C,I)}t.stroke()};t.globalAlpha=s,t.lineCap="butt";for(const A of p)if(A[2]!==Vi){t.strokeStyle=g?to:Us,t.lineWidth=v+(g?4:3),M(0,A);const b=Rn[A[2]]??Rn[0];b.does===4?(t.strokeStyle="#fff",t.lineWidth=v,M(0,A),t.strokeStyle="#111",t.setLineDash([v,v]),M(0,A),t.setLineDash([])):b.bands.forEach((_,T)=>{t.strokeStyle=_p(_),t.lineWidth=v/7+.5,M((T-3)*v/7,A)})}const x=d[f*2-2],y=d[f*2-1],w=m[f*2-1],S=-m[f*2-2],E=v+3;t.beginPath(),t.moveTo(x+w*E*1.5,y+S*E*1.5),t.lineTo(x-S*E,y+w*E),t.lineTo(x+S*E,y-w*E),t.closePath(),t.lineWidth=2,t.strokeStyle=Us,t.stroke(),t.fillStyle=to,t.fill(),t.globalAlpha=1,t.lineCap="round"}get state(){return{...this.orb.spot,whole:this.orb.whole,pieces:this.ball.count,busy:this.ball.busy||this.dirty||!!this.trip,chosen:this.chosen,dots:this.marks.filter((t,e)=>t.lead===e&&t.on>.5).map(t=>({id:t.id,name:Rl(t.t),n:t.n,...t.at,named:t.name,big:this.big(t)}))}}dispose(){this.closed=!0;for(const t of this.off)t();this.ball.dispose(),this.sky.width=this.sky.height=0,this.root.innerHTML="",this.root.hidden=!0}}const _5=n=>Math.max(0,Math.min(es,(es-1)*Math.log(Math.max(1,n/3600))/Math.log(8760))),wp=(n,t)=>`<span class="stars">${Array.from({length:Go},(e,i)=>`<button ${t}="${i+1}" aria-pressed="${i<n}" aria-label="${i+1} star${i?"s":""}">★</button>`).join("")}</span>`,Mp=n=>{const t=[...n];return t.length>26?`${t.slice(0,25).join("")}…`:n},_p=n=>`#${n.toString(16).padStart(6,"0")}`,bp=n=>{const t=[];for(let e=0;e<n.line.length;e+=15)t.push([n.line[e],n.line[e+1],n.line[e+2]]);return t};class wu{constructor(t,e,i,s=null){this.post=t,this.bytes=e,this.mine=i,this.page=s}ribbon=null;mark=null;found=!1;grow=null;shown=0;made;lay(){return this.grow?.next().done&&(this.grow=null),!!this.grow}get course(){return this.made===void 0&&(this.made=this.post.flight&&this.post.kind!=="note"?new lu(this.post.flight,this.post.kind,this.post.limits):null),this.made}}const b5=6e3,N1=150;class S5{constructor(t,e=b5,i=N1){this.name=t,this.long=e,this.short=i}legs=[];n=0;step(t){this.n=t;const e=this.legs.at(-1);return e?t-1-e.from<this.long?null:(this.legs.push({key:this.name(),from:t-1}),{...e,to:t-1,over:!0}):(t>0&&this.legs.push({key:this.name(),from:t-1}),null)}get now(){const t=this.legs.at(-1);return t&&this.n-t.from>=this.short?{...t,to:this.n-1,over:!1}:null}get key(){return this.legs.at(-1)?.key??null}turn(){const t=this.now;return this.legs=this.n?[{key:this.name(),from:this.n-1}]:[],t&&{...t,over:!0}}cut(t){this.n=t;const e=[];for(;this.legs.length&&this.legs.at(-1).from>=Math.max(1,t-1);)e.push(this.legs.pop().key);return e}drop(t){this.n=Math.max(0,this.n-t),this.legs=this.legs.map(e=>({...e,from:e.from-t})).filter((e,i,s)=>e.from>=0||i===s.length-1).map(e=>({...e,from:Math.max(0,e.from)}))}end(){const t=this.now;return this.legs=[],this.n=0,t&&{...t,over:!0}}}function E5(n,t=100,e=3e5){const i=[];let s=0,a=0;for(const r of[...n].sort((o,l)=>l.when-o.when))s++,a+=r.n,(s>t||a>e&&s>1)&&i.push(r.key);return i}const T5=6e4,A5=8e4,R5=12,C5=600;class k5{constructor(t,e,i,s,a,r){this.rec=t,this.known=e,this.facts=i,this.drop=s,this.changed=a,this.refused=r,this.worker.onmessage=o=>this.told(o.data),this.ask({do:"read"})}on=Nt.get("log","1")==="1";book=new S5(()=>`${Date.now().toString(36)}-${Math.floor(Math.random()*1e9).toString(36)}`);sheets=new Map;fresh=new Set;seq=0;since=0;turn=0;worker=new Worker(new URL(""+new URL("pages.worker-dSDUU0Ra.js",import.meta.url).href,import.meta.url),{type:"module"});ask(t){this.worker.postMessage(t)}ready=!1;get count(){return this.sheets.size}when(t){return t.page===null?void 0:this.sheets.get(t.page)?.when}told(t){if(t.did==="all"){this.ready=!0,this.changed();return}if(t.did==="read"){if(!this.sheets.has(t.key)){const a=t.post.flight;if(!a)return;this.sheets.set(t.key,{key:t.key,when:t.when,n:a.n,seq:0,id:t.post.id,marks:Sp(a),near:1/0}),this.known.set(t.post.id,new wu(t.post,t.bytes,!0,t.key))}return}!t.kept&&!this.told_&&(this.told_=!0,this.refused());const e=this.sheets.get(t.key),i=this.wait.get(t.seq);if(this.wait.delete(t.seq),!e||!i||e.seq!==t.seq)return;const s=e.id?this.known.get(e.id):void 0;s&&(this.known.delete(s.post.id),this.drop(s)),e.id=t.id,this.known.set(t.id,new wu({...i,id:t.id},t.bytes,!0,t.key)),this.changed()}told_=!1;wait=new Map;step(){if(!this.on)return;const t=this.book.step(this.rec.n);t?this.write(t):++this.since>=C5&&this.now()}now(){const t=this.book.now;t&&this.since>0&&this.write(t)}write(t){this.since=0;const e=this.rec.part(t.from,t.to),i=this.facts(),s=(e.ink??[]).filter(h=>h.dye!==Vi);if(!s.length)return;const a=s[0].dye;e.ink.length===1&&delete e.ink;const r=je(e,0).at,o=Date.now(),l=++this.seq,c={kind:"trace",name:i.name(r,je(e,e.n-1).at),by:i.by,message:"",dye:a,day:Math.floor(o/864e5),at:r,flight:e,plane:i.plane,real:i.real,limits:null};this.sheets.set(t.key,{key:t.key,when:o,n:e.n,seq:l,id:this.sheets.get(t.key)?.id??null,marks:Sp(e),near:1/0}),this.fresh.add(t.key),this.wait.set(l,c),this.ask({do:"write",key:t.key,seq:l,when:o,post:c});for(const h of E5([...this.sheets.values()]))this.tear(h)}other(){if(this.on){const t=this.book.turn();t&&this.since>0&&this.write(t)}}end(){const t=this.book.end();t&&this.on&&this.since>0&&this.write(t),this.fresh.clear(),this.since=0}cut(t){for(const e of this.book.cut(t))this.tear(e);this.since=Math.max(1,this.since)}forgot(t){this.book.drop(t)}tear(t){const e=this.sheets.get(t);if(!e)return;this.sheets.delete(t),this.fresh.delete(t),this.ask({do:"drop",key:t});const i=e.id?this.known.get(e.id):void 0;i&&(this.known.delete(i.post.id),this.drop(i),this.changed())}out(t){t===this.book.key&&(this.book.turn(),this.since=0),this.tear(t)}clear(){for(const t of[...this.sheets.keys()])this.out(t)}turnOn(t){this.on=t,Nt.set("log",t?"1":"0"),t||this.book.end(),this.since=0}hang(t,e,i,s,a,r){const o=[...this.sheets.values()];if(!o.length)return;const l=o[this.turn=(this.turn+1)%o.length];l.near=l.marks.reduce((d,f)=>Math.min(d,Math.hypot(...Me(t,f))),1/0);const c=o.map(d=>({s:d,k:d.id?this.known.get(d.id):void 0})).filter(d=>!!d.k),h=new Set(c.filter(({s:d,k:f})=>!this.fresh.has(d.key)&&d.near<(f.ribbon?A5:T5)&&i(f)>0).sort((d,f)=>f.s.when-d.s.when).slice(0,R5).map(d=>d.k));s?.page&&h.add(s);let u=!1;for(const{k:d}of c){const f=h.has(d);if(!f&&!d.ribbon)continue;if(!d.ribbon){const v=ns(d.post.plane),m=new Ea(d.post.dye,Pc(v.wing),!0);d.ribbon=m,d.shown=0,e.add(m.group),d.grow=m.grow(d.post.flight)}d.grow&&!u&&(u=!0,d.lay());const g=f?d===s?1:i(d):0;d.shown+=(g-d.shown)*(1-Math.exp(-a*2.5)),Math.abs(g-d.shown)<.01&&(d.shown=g),d.ribbon.show=d.shown,d.ribbon.clearOf(r*7),!g&&!d.shown&&this.drop(d)}}get state(){return{pages:[...this.sheets.values()].map(t=>({key:t.key,id:t.id,n:t.n,near:t.near,up:!!(t.id&&this.known.get(t.id)?.ribbon),growing:!!(t.id&&this.known.get(t.id)?.grow)})),book:this.book.now,least:N1}}}const Sp=n=>{const t=[],e=Math.max(20,Math.ceil(n.n/120));for(let i=0;i<n.n;i+=e)t.push(je(n,i).at);return t.push(je(n,n.n-1).at),t};class P5{about=new Map;friends=new Map;signed=new Set;me;horizon=K3(Nt.get("horizon",""))??Kl;constructor(){let t=Nt.get("me","");/^[a-z0-9]{10}$/.test(t)||(t=[...crypto.getRandomValues(new Uint8Array(10))].map(e=>"abcdefghijklmnopqrstuvwxyz0123456789"[e%36]).join(""),Nt.set("me",t)),this.me=t;try{for(const e of JSON.parse(Nt.get("friends","[]")))typeof e=="string"&&Ai(e)&&this.friends.set(Ai(e),e.slice(0,24))}catch{}for(const e of Nt.get("signed",Nt.get("by","")).split(`
`))Ai(e)&&this.signed.add(Ai(e))}async load(){this.about=await Li.about().catch(()=>new Map)}sign(t){Nt.set("by",t),Ai(t)&&this.signed.add(Ai(t)),Nt.set("signed",[...this.signed].join(`
`))}owns(t,e){return this.about.get(t)?.mine??(!Ai(e)||this.signed.has(Ai(e)))}meet(t,e){const i=this.about.get(t);i&&(i.mine||!e)||this.put(t,{...i,when:i?.when??Date.now(),mine:e})}put(t,e){this.about.set(t,e),Li.keepAbout(t,e).catch(()=>{})}dated(t,e){const i=this.about.get(t);i&&e!==void 0&&this.put(t,{...i,when:e})}forget(t){this.about.delete(t),Li.dropAbout(t).catch(()=>{})}befriend(t,e){const i=Ai(t);i&&(e?this.friends.set(i,t):this.friends.delete(i),Nt.set("friends",JSON.stringify([...this.friends.values()])))}isFriend(t){return this.friends.has(Ai(t))}stars(t){const e=this.about.get(t)?.stars??{};return{mine:e[this.me]??0,mean:Q3(e),many:Object.keys(e).length}}rate(t,e,i=this.me){const s=this.about.get(t);this.put(t,{when:s?.when??Date.now(),mine:s?.mine??!1,stars:J3(s?.stars,i,e)})}age(t,e,i=Date.now()){const s=this.about.get(t.post.id);return X3(i,e??(s?.mine?s.when:void 0),t.post.day)}ago(t,e){const i=e!==void 0||!!this.about.get(t.post.id)?.mine;return Y3(this.age(t,e),!i)}strength(t,e){return $3(this.horizon,{mine:t.mine,by:t.post.by,stars:this.stars(t.post.id).mean,age:this.age(t,e)},this.friends)}look(t){this.horizon={...this.horizon,...t},Nt.set("horizon",_d(this.horizon))}get wide(){return this.horizon.who==="all"&&this.horizon.back>=es}}const zi=Math.PI/180,bn="#fffaf0",pi="#ffc42e",Ep="#fffaf08c";function L5(n,t){const e=n.aero,i=Math.sqrt(2*e.mass*9.81/(1.225*e.area*(e.cl0+e.cla*e.stall*.93))),s=Math.max(hc(n,300),hc(n,n.high),e.rocket?n.arcade.boost:0)*1.08;return t?{stall:i,normal:Math.min(n.start*1.25,s*.86),end:s}:{stall:n.arcade.stall,normal:n.arcade.full,end:n.arcade.boost*1.08}}const I5=n=>{const t=10**Math.floor(Math.log10(n/5)),e=n/5/t;return(e>5?10:e>2?5:e>1?2:1)*t},Tp=n=>Math.atan(n/12)*2/Math.PI;class D5{constructor(t){this.canvas=t,this.g=t.getContext("2d")}now={speed:0,bank:0,pitch:0,alt:0,turn:0,ball:0,course:0,climb:0,mach:0};g;was=null;r=0;px=0;speeds={stall:0,normal:1,end:1};suit(t,e){this.speeds=L5(t,e),this.was=null}read(t,e){const i=this.now,s=Ve(t.q),a=Bn(t.q),r=As(t.q),o=Zs(t.q);i.speed=ea(t),i.alt=t.at.alt,i.course=o,i.climb=t.v[1],i.mach=t.real?.mach??i.speed/tn(t.at.alt).sound,i.pitch=Math.asin(Math.max(-1,Math.min(1,s[1])))/zi,i.bank=Math.atan2(-a[1],r[1])/zi;const l=this.was===null||e<=0?i.turn:Math.max(-60,Math.min(60,((o-this.was+540)%360-180)/e)),c=1-Math.exp(-e*6);return this.was=o,i.turn+=(l-i.turn)*c,i.ball+=(Math.max(-1,Math.min(1,(t.real?.slip??0)/.2))-i.ball)*c,i}draw(){const t=this.now,e=this.canvas,i=e.clientWidth,s=Math.min(3,devicePixelRatio||1);if(!i)return;this.px!==i*s&&(this.px=i*s,e.width=Math.round(i*s),e.height=Math.round(e.clientHeight*s));const a=this.g,r=i/3,o=this.r=r/2-2;a.setTransform(s,0,0,s,0,0),a.clearRect(0,0,i,e.clientHeight),a.textAlign="center",a.textBaseline="middle";const l=(c,h)=>{a.save(),a.translate(r*(c%3+.5),r*(Math.floor(c/3)+.5)),a.beginPath(),a.arc(0,0,o,0,7),a.fillStyle="#0d1b33cc",a.fill(),h(),a.beginPath(),a.arc(0,0,o,0,7),a.lineWidth=1.4,a.strokeStyle="#fffaf07a",a.stroke(),a.restore()};l(0,()=>this.speed(t)),l(1,()=>this.horizon(t)),l(2,()=>this.height(t)),l(3,()=>this.turning(t)),l(4,()=>this.heading(t)),l(5,()=>this.climb(t))}line(t,e,i,s,a,r){const o=this.g;o.beginPath(),o.moveTo(t,e),o.lineTo(i,s),o.lineWidth=a,o.lineCap="round",o.strokeStyle=r,o.stroke()}ray(t,e,i,s,a){const r=Math.sin(t*zi)*this.r,o=-Math.cos(t*zi)*this.r;this.line(r*e,o*e,r*i,o*i,s,a)}figure(t,e,i,s=""){const a=this.g,r=Math.max(8,Math.max(9.5,this.r*.4)*Math.min(1,5.1/Math.max(1,t.length-(t.includes(",")?.5:0))));a.font=`700 ${r}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`;const o=a.measureText(t).width+3;a.fillStyle="#0d1b33d9",a.fillRect(e-o/2,i-r*.52,o,r),a.fillStyle=bn,a.fillText(t,e,i),s&&(a.fillStyle=Ep,a.font=`600 ${Math.max(6.5,r*.62)}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`,a.fillText(s,e,i+r*.86))}hub(){const t=this.g;t.beginPath(),t.arc(0,0,2,0,7),t.fillStyle=bn,t.fill()}speed(t){const{stall:e,normal:i,end:s}=this.speeds,a=this.g,r=c=>-140+280*Math.min(1,c/s),o=(c,h,u)=>{a.beginPath(),a.arc(0,0,this.r*.9,(r(c)-90)*zi,(r(h)-90)*zi),a.lineWidth=this.r*.11,a.lineCap="butt",a.strokeStyle=u,a.stroke()};o(0,e,"#e5352b"),o(e,i,"#34c759"),o(i,s,pi);const l=I5(s*mo);for(let c=0;c<=s*mo;c+=l)this.ray(r(c/mo),.68,.82,1.2,bn);this.ray(r(t.speed),-.12,.76,1.8,bn),this.hub(),this.figure(String(Math.round(t.speed*mo)),0,this.r*.42,t.mach<.75?"kt":`M ${t.mach.toFixed(2)}`)}horizon(t){const e=this.g,i=this.r,s=i/26;e.save(),e.beginPath(),e.arc(0,0,i,0,7),e.clip(),e.rotate(-t.bank*zi);const a=Math.max(-i*.86,Math.min(i*.86,t.pitch*s));e.fillStyle="#3f8fdc",e.fillRect(-i*2,-i*3,i*4,i*3+a),e.fillStyle="#8a5a34",e.fillRect(-i*2,a,i*4,i*3),this.line(-i*2,a,i*2,a,1.4,bn);for(let r=Math.round(t.pitch/10)-2,o=0;o<5;o++,r++)if(r){const l=r%2?.18:.34,c=(t.pitch-r*10)*s;Math.abs(c)<i*.75&&Math.abs(r)<10&&this.line(-i*l,c,i*l,c,1,"#fffaf0c0")}this.ray(0,.8,1,1.8,bn),e.restore();for(const r of[-60,-30,0,30,60])this.ray(r,.9,1,1.2,r?bn:pi);this.line(-i*.62,0,-i*.24,0,2.4,pi),this.line(i*.24,0,i*.62,0,2.4,pi),e.beginPath(),e.arc(0,0,1.8,0,7),e.fillStyle=pi,e.fill()}height(t){for(let e=0;e<10;e++)e!==5&&this.ray(e*36,.8,.95,e?1:1.8,bn);this.ray(t.alt*rr/1e4*360,-.1,.46,3,pi),this.ray(t.alt*rr/1e3*360,-.14,.78,1.7,bn),this.hub(),this.figure((Math.round(t.alt*rr/10)*10).toLocaleString("en"),0,this.r*.44,"ft")}turning(t){const e=this.g,i=this.r,s=Math.max(-50,Math.min(50,t.turn/3*20));for(const o of[-1,1])this.ray(90*o,.82,.97,1.4,Ep),this.ray(90*o+20*o,.82,.97,1.8,bn);e.save(),e.translate(0,-i*.1),e.rotate(s*zi),this.line(-i*.66,0,i*.66,0,2.2,pi),this.line(0,0,0,-i*.24,2,pi),e.beginPath(),e.arc(0,0,i*.12,0,7),e.fillStyle=pi,e.fill(),e.restore();const a=i*.52;e.beginPath(),e.lineCap="round",e.moveTo(-i*.42,a-i*.05),e.quadraticCurveTo(0,a+i*.1,i*.42,a-i*.05),e.lineWidth=i*.27,e.strokeStyle="#fffaf045",e.stroke();for(const o of[-1,1])this.line(o*i*.14,a-i*.12,o*i*.14,a+i*.16,1,bn);const r=t.ball*.42;e.beginPath(),e.arc(r*i,a+i*(.03-.4*r*r),i*.105,0,7),e.fillStyle=bn,e.fill()}heading(t){const e=this.g,i=this.r;e.save(),e.rotate(-t.course*zi),e.font=`700 ${Math.max(8,i*.32)}px "Avenir Next","Trebuchet MS",system-ui,sans-serif`;for(let s=0;s<360;s+=30)s%90?this.ray(s,.78,.94,1,bn):(e.save(),e.rotate(s*zi),e.fillStyle=s?bn:pi,e.fillText("NESW"[s/90],0,-i*.72),e.restore());e.restore(),e.beginPath(),e.moveTo(0,-i*.5),e.lineTo(-i*.12,-i*.3),e.lineTo(i*.12,-i*.3),e.closePath(),e.fillStyle=pi,e.fill(),this.figure(String(Math.round(t.course)%360).padStart(3,"0"),0,i*.06)}climb(t){for(const i of[-100,-30,-10,0,10,30,100])this.ray(-90+Tp(i)*165,.78,.95,i?1.1:2,i?bn:pi);this.ray(-90+Tp(t.climb)*165,-.12,.74,1.8,bn),this.hub();const e=Math.round(t.climb*rr*60/100)/10;this.figure(`${e>0?"+":e<0?"−":""}${Math.abs(e)<10?Math.abs(e).toFixed(1):Math.round(Math.abs(e))}`,this.r*.4,-this.r*.08,"×1000")}}class U5{constructor(t,e,i,s,a={win:window,doc:document}){this.pad=t,this.knob=e,this.button=i,this.onOdd=s,this.win=a.win,this.doc=a.doc,this.radius=t.clientWidth/2||60,t.addEventListener("pointerdown",this.onDown),t.addEventListener("pointermove",this.onMove),t.addEventListener("pointerup",this.onUp),t.addEventListener("pointercancel",this.onUp),t.addEventListener("lostpointercapture",this.onLost),this.win.addEventListener("pointerup",this.onUpAnywhere,!0),this.win.addEventListener("pointercancel",this.onUpAnywhere,!0);for(const r of["touchstart","touchend","touchcancel"])this.doc.addEventListener(r,this.onTouches,{capture:!0,passive:!0});this.doc.addEventListener("visibilitychange",this.onHidden),this.win.addEventListener("blur",this.onBlur),this.win.addEventListener("pagehide",this.onBlur),i.addEventListener("pointerdown",this.onStompDown),i.addEventListener("pointerup",this.onStompUp),i.addEventListener("pointercancel",this.onStompUp)}x=0;y=0;stomp=!1;pointer=null;finger=!1;radius;onDown=t=>{this.pointer!==null&&this.pointer!==t.pointerId&&this.release("a new touch took the stick"),this.pointer=t.pointerId,this.finger=t.pointerType==="touch";try{this.pad.setPointerCapture(t.pointerId)}catch{}this.move(t)};onMove=t=>{t.pointerId===this.pointer&&this.move(t)};onUp=t=>{t.pointerId===this.pointer&&this.release(t.type==="pointerup"?null:t.type)};onUpAnywhere=t=>{t.pointerId===this.pointer&&t.target!==this.pad&&this.release(`${t.type} off the pad`)};onLost=t=>{t.pointerId===this.pointer&&this.release("lostpointercapture")};onTouches=t=>{if(!(this.pointer===null||!this.finger)){for(let e=0;e<t.touches.length;e++){const i=t.touches[e].target;if(i===this.pad||this.pad.contains(i))return}this.release(`no touch on the pad at ${t.type}`)}};onHidden=()=>{this.doc.visibilityState==="hidden"&&this.letGo("page hidden")};onBlur=()=>this.letGo("window blurred");onStompDown=t=>{t.preventDefault(),this.stomp=!0};onStompUp=()=>{this.stomp=!1};win;doc;release(t){if(this.pointer===null)return;const e=this.pointer;this.pointer=null,this.x=this.y=0,this.knob.style.transform="";try{this.pad.hasPointerCapture(e)&&this.pad.releasePointerCapture(e)}catch{}t&&this.onOdd?.(t)}letGo(t){this.stomp=!1,this.release(t)}move(t){const e=this.pad.getBoundingClientRect();let i=(t.clientX-(e.left+e.width/2))/this.radius,s=(t.clientY-(e.top+e.height/2))/this.radius;const a=Math.hypot(i,s);a>1&&(i/=a,s/=a),this.x=i,this.y=-s,this.knob.style.transform=`translate(${i*this.radius*.6}px, ${s*this.radius*.6}px)`}sample(){return{x:this.x,y:this.y,target:null,confidence:this.pointer===null?0:1,stomp:this.stomp}}dispose(){this.pad.removeEventListener("pointerdown",this.onDown),this.pad.removeEventListener("pointermove",this.onMove),this.pad.removeEventListener("pointerup",this.onUp),this.pad.removeEventListener("pointercancel",this.onUp),this.pad.removeEventListener("lostpointercapture",this.onLost),this.win.removeEventListener("pointerup",this.onUpAnywhere,!0),this.win.removeEventListener("pointercancel",this.onUpAnywhere,!0);for(const t of["touchstart","touchend","touchcancel"])this.doc.removeEventListener(t,this.onTouches,{capture:!0});this.doc.removeEventListener("visibilitychange",this.onHidden),this.win.removeEventListener("blur",this.onBlur),this.win.removeEventListener("pagehide",this.onBlur),this.button.removeEventListener("pointerdown",this.onStompDown),this.button.removeEventListener("pointerup",this.onStompUp),this.button.removeEventListener("pointercancel",this.onStompUp)}}function N5(n,t,e){const i=(l,c)=>Math.sign(l)*Math.min(1,Math.abs(l))**c,s=Math.max(Math.abs(n),Math.abs(t)),a=Math.abs(n)>.5?Math.max(0,Math.min(1,(Math.abs(t/n)-.3)/.35)):1,r=Math.min(1,(Math.abs(n)-.5)/.3),o=1-Math.max(0,r)*(1-a);return[i(n*1.12,1.5),i(s?t*Math.hypot(n,t)/s:0,e?1.2:1.5)*o]}class Cl{x=0;v=0;hold(t){return this.v=0,this.x=t}free(t,e=0){const i=this.x-e,s=this.v+Gh*i,a=Math.exp(-Gh*t);return this.v=(this.v-Gh*t*s)*a,this.x=e+(i+s*t)*a,Math.abs(this.x-e)<.003&&Math.abs(this.v)<.1&&(this.x=e,this.v=0),this.x}pad(t,e){return t*this.x<0||Math.abs(t)>=Math.abs(this.x)?this.hold(t):this.free(e,t)}}const Gh=16;class F5{keys=new Set;held=new Set;stick;throttle=.6;real=!1;lever=.5;feet=0;foot=0;pull=!0;fire=!1;onKey=()=>{};onPad=()=>{};head=[0,0];pressed=[!1,!1];rolls=new Cl;pulls=new Cl;knob=[new Cl,new Cl];drawn="";constructor(t){const e=l=>t.querySelector(l);this.stick=new U5(e("#stick"),document.createElement("i"),document.createElement("button"));const i=e("#stick"),s=e("#knob"),a=(i.clientWidth/2||60)*.6;this.draw=()=>{const l=this.stick.sample(),[c,h]=l.confidence?[l.x,l.y]:[this.knob[0].x,this.knob[1].x],u=c||h?`translate(${(c*a).toFixed(1)}px, ${(-h*a).toFixed(1)}px)`:"";u!==this.drawn&&(s.style.transform=this.drawn=u)},this.slides(e("#rudder"),e("#lever"));const r=l=>/^(INPUT|TEXTAREA|SELECT)$/.test(l.target?.tagName??"");window.addEventListener("keydown",l=>{r(l)||l.metaKey||l.ctrlKey||l.altKey||(/^(Arrow|Space)/.test(l.code)&&l.preventDefault(),l.repeat||this.onKey(l.code),this.keys.add(l.code))}),window.addEventListener("keyup",l=>this.keys.delete(l.code));const o=()=>{this.keys.clear(),this.held.clear(),this.foot=0};window.addEventListener("blur",o),document.addEventListener("visibilitychange",()=>{document.hidden&&o()});for(const l of t.querySelectorAll("[data-hold]")){const c=l.dataset.hold;l.addEventListener("pointerdown",h=>{h.preventDefault(),this.held.add(c),l.classList.add("on");try{l.setPointerCapture(h.pointerId)}catch{}});for(const h of["pointerup","pointercancel","lostpointercapture"])l.addEventListener(h,()=>{this.held.delete(c),l.classList.remove("on")});l.addEventListener("contextmenu",h=>h.preventDefault())}}slides(t,e){const i=(s,a,r)=>{let o=null;s.addEventListener("pointerdown",c=>{c.preventDefault(),o=c.pointerId,s.classList.add("on");try{s.setPointerCapture(o)}catch{}a(c,s.getBoundingClientRect())}),s.addEventListener("pointermove",c=>{c.pointerId===o&&a(c,s.getBoundingClientRect())});const l=()=>{o!==null&&(o=null,s.classList.remove("on"),r())};for(const c of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(c,h=>{h.pointerId===o&&l()});for(const c of["touchend","touchcancel"])window.addEventListener(c,h=>{[...h.touches].some(u=>s.contains(u.target))||l()});window.addEventListener("blur",l),s.addEventListener("contextmenu",c=>c.preventDefault())};i(t,(s,a)=>{const r=Math.max(-1,Math.min(1,((s.clientX-a.left)/a.width-.5)*2.5));this.foot=Math.sign(r)*Math.abs(r)**1.3},()=>{this.foot=0}),i(e,(s,a)=>{this.lever=Math.max(0,Math.min(1,1-(s.clientY-a.top-16)/(a.height-32)))},()=>{}),this.show=()=>{t.style.setProperty("--v",this.feet.toFixed(3)),e.style.setProperty("--v",this.lever.toFixed(3))}}show=()=>{};draw=()=>{};read(t){const e=(...p)=>p.some(M=>this.keys.has(M)),i=this.stick.sample(),s={...jM};let a=(e("ArrowRight","KeyD")?1:0)-(e("ArrowLeft","KeyA")?1:0),r=(e("ArrowUp","KeyW")?1:0)-(e("ArrowDown","KeyS")?1:0),o=(e("KeyE")?1:0)-(e("KeyQ")?1:0),l=(e("KeyC","Period")?1:0)-(e("KeyZ","Comma")?1:0),c=e("ShiftLeft","ShiftRight")||this.held.has("boost"),h=e("KeyX")||this.held.has("brake"),u=e("Space","KeyF")||this.held.has("fire");e("Equal","NumpadAdd")&&(this.throttle=Math.min(1,this.throttle+t*.5)),e("Minus","NumpadSubtract")&&(this.throttle=Math.max(0,this.throttle-t*.5));const d=1-Math.exp(-t*7),f=!!i.confidence;let g=f||!!r;if(f){this.knob[0].hold(i.x),this.knob[1].hold(i.y);const[p,M]=N5(i.x,i.y,this.real);this.rolls.hold(p),this.pulls.hold(M)}else this.knob[0].free(t),this.knob[1].free(t);let v=!1;const m=[...navigator.getGamepads?.()??[]].find(p=>p?.connected);if(m){const p=(y=0)=>Math.abs(y)<.12?0:y,M=p(m.axes[0]),x=p(m.axes[1]);(M||x)&&!f&&(this.rolls.pad(M*.92,t),this.pulls.pad(-x,t),g=!!x,v=!0),l||=p(m.axes[2]),this.real&&(this.lever=Math.max(0,Math.min(1,this.lever+((m.buttons[7]?.value??0)-(m.buttons[6]?.value??0))*t*.7))),o||=(m.buttons[5]?.pressed?1:0)-(m.buttons[4]?.pressed?1:0),c||=(m.buttons[7]?.value??0)>.3,h||=(m.buttons[6]?.value??0)>.3,u||=!!m.buttons[0]?.pressed}if(m){const p=M=>!!m.buttons[M]?.pressed;this.head=[(p(15)?1:0)-(p(14)?1:0),(p(12)?1:0)-(p(13)?1:0)],[[10,"cam"],[11,"ahead"]].forEach(([M,x],y)=>{p(M)&&!this.pressed[y]&&this.onPad(x),this.pressed[y]=p(M)})}if(!f&&!v)for(const[p,M]of[[this.rolls,a*.9],[this.pulls,r]])M?p.hold(p.x+(M-p.x)*d):p.free(t);if(a=this.rolls.x,r=g||!this.real?this.pulls.x:0,s.roll=o||Math.max(-1,Math.min(1,a)),s.pitch=this.pull?-r:r,s.yaw=l,s.throttle=this.throttle,s.boost=c,s.brake=h,this.fire=u,this.real){this.lever=Math.max(0,Math.min(1,this.lever+((e("ShiftLeft","ShiftRight","Equal","NumpadAdd")?1:0)-(e("KeyX","Minus","NumpadSubtract")?1:0))*t*.5));const p=this.foot||l;this.feet+=(p-this.feet)*(1-Math.exp(-t*(this.foot?25:6))),s.yaw=this.feet,s.throttle=this.lever,s.boost=!1,s.brake=e("KeyB")||this.held.has("brake")||!!m?.buttons[1]?.pressed}return s}}const F1="Place search: Nominatim, © OpenStreetMap contributors",z5=84.5,O5=/^\s*(-?\d{1,2}(?:\.\d+)?)\s*°?\s*([NS])?\s*[,\s]\s*(-?\d{1,3}(?:\.\d+)?)\s*°?\s*([EW])?\s*$/i;function B5(n){const t=O5.exec(n);if(!t)return null;const e=Number(t[1])*(/s/i.test(t[2]??"")?-1:1),i=Number(t[3])*(/w/i.test(t[4]??"")?-1:1);return Math.abs(e)<=90&&Math.abs(i)<=180?{label:`${e.toFixed(4)}, ${i.toFixed(4)}`,lat:e,lon:i,wide:0}:null}let Ap=0;async function H5(n){const t=B5(n);if(t)return[t];const e=Date.now(),i=Math.max(e,Ap+1100);Ap=i,i>e&&await new Promise(a=>setTimeout(a,i-e));const s=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=${encodeURIComponent(n)}`,{headers:{Accept:"application/json"},signal:AbortSignal.timeout(2e4)});if(!s.ok)throw new Error(`the place search answered ${s.status}`);return(await s.json()).map(a=>{const r=(a.boundingbox??[]).map(Number),o=Number(a.lat),l=r.length===4&&r.every(Number.isFinite)?Math.hypot((r[1]-r[0])*111320,(r[3]-r[2])*111320*Math.cos(o*Math.PI/180)):0;return{label:a.display_name,lat:o,lon:Number(a.lon),wide:l}}).filter(a=>Number.isFinite(a.lat)&&Number.isFinite(a.lon))}function Qo(){try{return JSON.parse(Nt.get("went","[]")).filter(n=>typeof n.label=="string"&&Number.isFinite(n.lat)&&Number.isFinite(n.lon))}catch{return[]}}function G5(n){Nt.set("went",JSON.stringify([n,...Qo().filter(t=>t.label!==n.label)].slice(0,4)))}const Mu=[{name:"San Francisco",what:"under the Golden Gate, down Market Street",at:[-122.4935,37.8105,130,62]},{name:"Manhattan",what:"the canyons of Midtown",at:[-73.9995,40.7305,190,29]},{name:"Paris",what:"the Seine and the Tower",at:[2.319,48.8635,120,253]},{name:"London",what:"up the river to the bridge",at:[-.112,51.5075,110,92]},{name:"Tokyo",what:"low over Minato",at:[139.7565,35.6445,170,330]},{name:"Grand Canyon",what:"below the rim",at:[-112.118,36.078,1750,290]},{name:"Matterhorn",what:"round the horn",at:[7.7105,46.0008,3700,243]},{name:"Rio",what:"past the Sugarloaf",at:[-43.135,-22.9445,260,290]}],Pi=Math.PI/180,yr=Math.PI*2,_u=n=>(n%yr+yr)%yr;function z1(n,t,e){const i=Math.sin(e)*Math.sin(t)+Math.cos(e)*Math.cos(t)*Math.cos(n),s=-Math.cos(t)*Math.sin(n),a=Math.cos(e)*Math.sin(t)-Math.sin(e)*Math.cos(t)*Math.cos(n);return{alt:Math.asin(Math.max(-1,Math.min(1,i))),az:_u(Math.atan2(s,a)),hour:_u(n+Math.PI)/yr*24}}function O1(n){const t=n/864e5+24405875e-1-2451545,e=(280.46+.9856474*t)*Pi,i=(357.528+.9856003*t)*Pi,s=e+(1.915*Math.sin(i)+.02*Math.sin(2*i))*Pi,a=(23.439-4e-7*t)*Pi;return{ra:Math.atan2(Math.cos(a)*Math.sin(s),Math.cos(s)),dec:Math.asin(Math.sin(a)*Math.sin(s)),d:t}}function Zl(n,t,e){const{ra:i,dec:s,d:a}=O1(n);return z1(_u((280.46062+360.98564737*a+e)*Pi-i+Math.PI)-Math.PI,s,t*Pi)}function So(n,t,e){return{...z1((n-12)/24*yr,e===void 0?0:O1(e).dec,(Math.abs(t)<5?t<0?-5:5:t)*Pi),hour:n}}const Rp=n=>[Math.sin(n.az)*Math.cos(n.alt),Math.sin(n.alt),-Math.cos(n.az)*Math.cos(n.alt)];function V5(n){const t=Math.round(n.alt/Pi),e=["north","northeast","east","southeast","south","southwest","west","northwest"][Math.round(n.az/yr*8)%8];return t<-9?"night":t<=0?n.hour<12?"first light":"dusk":`sun ${t}° up in the ${e}`}function kl(n,t,e,i){let s=12,a=i?24:0;if(So(s,t,e).alt<n*Pi)return s;if(So(a,t,e).alt>n*Pi)return a===24?23.99:a;for(let r=0;r<24;r++){const o=(s+a)/2;So(o,t,e).alt>n*Pi?s=o:a=o}return(s+a)/2}const Os=[{name:"Lowest",sharp:.85,msaa:0,shades:0,shade:512,cloud:5,steps:10,shafts:0,bounce:0,reach:1700,plenty:.4,city:3800,drops:500},{name:"Low",sharp:1,msaa:2,shades:2,shade:768,cloud:4,steps:12,shafts:6,bounce:0,reach:2100,plenty:.6,city:4600,drops:900},{name:"Medium",sharp:1.25,msaa:4,shades:3,shade:1024,cloud:4,steps:16,shafts:9,bounce:1,reach:2500,plenty:.8,city:5200,drops:1600},{name:"High",sharp:1.6,msaa:4,shades:3,shade:1536,cloud:4,steps:22,shafts:14,bounce:.6,reach:2800,plenty:1,city:5600,drops:2600},{name:"Ultra",sharp:2,msaa:4,shades:3,shade:2048,cloud:3,steps:32,shafts:22,bounce:.35,reach:3200,plenty:1,city:6400,drops:4e3}];class W5{constructor(t,e=Os.length-1){this.level=t,this.most=e}frames=[];span=0;bad=0;good=0;burnt=Os.map(()=>-1e9);now=0;frame(t){if(t>400)return this.frames=[],this.span=0,this.level;if(this.frames.push(t),this.span+=t,this.now+=t/1e3,this.span<1500)return this.level;const e=[...this.frames].sort((s,a)=>s-a),i=e[Math.floor(e.length*.66)];return this.frames=[],this.span=0,i>27?(this.good=0,++this.bad>=(i>45?1:2)&&this.level>0&&(this.burnt[this.level]=this.now,this.level--,this.bad=0)):(this.bad=0,i<18.5?++this.good>=10&&this.level<this.most&&this.now-this.burnt[this.level+1]>180&&(this.level++,this.good=0):this.good=0),this.level}}const mi=n=>({cover:0,base:1300,top:2300,thick:1,tower:.45,soft:0,anvil:0,mid:0,cells:1,cirrus:.4,veil:0,haze:1,fog:0,deep:90,rain:0,snow:0,storm:0,wind:6,wet:0,white:0,...n}),bu=[{id:"clear",name:"Clear",w:mi({cirrus:0})},{id:"high",name:"Mares’ tails",w:mi({cirrus:.85})},{id:"veil",name:"A ring round the sun",w:mi({cirrus:.35,veil:1,haze:1.2})},{id:"mackerel",name:"Mackerel sky",w:mi({mid:.7,cirrus:.3})},{id:"fair",name:"Fair",w:mi({cover:.4,top:2700,tower:.35,cirrus:.3})},{id:"towers",name:"Towering cloud",w:mi({cover:.6,base:1100,top:7200,tower:.75,thick:1.2,cirrus:.2,haze:1.3,wind:9})},{id:"broken",name:"Broken cloud",w:mi({cover:.68,base:1100,top:2900,tower:.3,mid:.4,cirrus:.25,haze:1.3,wind:10})},{id:"overcast",name:"Overcast",w:mi({cover:.97,base:900,top:3500,tower:.4,cirrus:.2,haze:2.2,wind:8})},{id:"rain",name:"Rain",w:mi({cover:1,base:1e3,top:5e3,thick:1.3,tower:.25,soft:.6,mid:.7,cells:0,cirrus:0,haze:5,rain:.75,wet:1,wind:11})},{id:"storm",name:"Thunderstorm",w:mi({cover:.95,base:1100,top:11800,thick:1.6,tower:1,anvil:1,cirrus:.4,haze:5,rain:1,storm:1,wet:1,wind:17})},{id:"snow",name:"Snow",w:mi({cover:1,base:900,top:3900,thick:.9,tower:.2,soft:.8,mid:.6,cells:0,cirrus:0,haze:9,snow:1,white:1,wind:5})},{id:"fog",name:"Low fog",w:mi({cover:0,base:1500,cirrus:.5,haze:1.6,fog:.0055,deep:75,wind:2,wet:.25})}];function q5(n){const t=[],e=n.top-n.base;return n.fog>.001&&t.push("fog"),n.cover>.12&&t.push(n.storm>.3||n.anvil>.5?"cumulonimbus":n.rain+n.snow>.25&&n.soft>.3?"nimbostratus":n.soft>.5?"stratus":e>3200&&n.cover<.9?"towering cumulus":n.cover>.62?"stratocumulus":"cumulus"),n.mid>.12&&t.push(n.cells>.5?"altocumulus":"altostratus"),n.veil>.3&&t.push("cirrostratus"),n.cirrus>.12&&t.push("cirrus"),t}const Eo=n=>({...(bu.find(t=>t.id===n)??bu.find(t=>t.id==="fair")).w}),$5={wet:9,white:14,cover:7,base:9,top:9,tower:8,soft:8,anvil:9,mid:8,cells:8,cirrus:8,veil:8};function X5(n,t,e){for(const i of Object.keys(n)){const s=t[i]-n[i];n[i]=Math.abs(s)<1e-6?t[i]:n[i]+s*(1-Math.exp(-e/($5[i]??5)))}}class Y5{constructor(t=7){this.seed=t}flash=0;az=0;far=3e3;next=4;left=0;last=-9;now=0;target=0;roll(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}step(t,e,i=!1){this.now+=e;let s=!1;t>.3&&(this.next-=e)<=0&&(this.left=1+Math.floor(this.roll()*2),this.next=4+this.roll()*11,this.az=this.roll()*6.283,this.far=900+7e3*this.roll()**2,s=!0),this.left>0&&this.now-this.last>.36&&(this.left--,this.last=this.now,this.target=(.55+.45*this.roll())*t*(i?.3:1));const a=this.now-this.last<.1?this.target:0;return this.flash+=(a-this.flash)*(1-Math.exp(-e/(a>this.flash?.05:.16))),s}}const j5="Weather as it is there: Open-Meteo.com (CC BY 4.0)",K5="weather_code,cloud_cover_low,cloud_cover_mid,cloud_cover_high,visibility,snow_depth,temperature_2m,wind_speed_10m,wind_direction_10m,relative_humidity_2m",Qa=.5,no=2,Cp=900,ca=(n,t,e)=>Math.max(t,Math.min(e,n)),kp=n=>Qa*2**Math.round(Math.log2(1/Math.max(.09,Math.cos(n*Math.PI/180))));function Z5(n){const t=n.current,e=(i,s=0)=>typeof t[i]=="number"&&Number.isFinite(t[i])?t[i]:s;return{code:e("weather_code"),low:e("cloud_cover_low")/100,mid:e("cloud_cover_mid")/100,high:e("cloud_cover_high")/100,sight:e("visibility",25e3),lying:e("snow_depth"),temp:e("temperature_2m",15),wind:e("wind_speed_10m",15)/3.6,from:e("wind_direction_10m",250),damp:e("relative_humidity_2m",60)/100,ground:Number(n.elevation)||0,time:String(t.time??"")}}function J5(n){const t={51:.2,53:.3,55:.42,56:.25,57:.4,61:.42,63:.7,65:1,66:.5,67:.8,80:.45,81:.75,82:1,95:.9,96:1,99:1},e={71:.4,73:.7,75:1,77:.3,85:.5,86:1};return[t[n]??0,e[n]??0,n>=96?1:n===95?.75:0]}function Q5(n){const[t,e,i]=J5(n.code),s=n.code>=80&&n.code<=86,a=t+e>.35&&!i&&!s,r=ca((1-n.damp)*100*25,350,2600),o=n.low>.85&&!i&&!s,l=(d,f,g)=>{const v=ca((g-d)/(f-d),0,1);return v*v*(3-2*v)},c=n.low<.04?0:ca(.24+.74*n.low,0,1),h=t+e+i===0,u=n.code===45||n.code===48||h&&n.sight<1500;return{...Eo("clear"),cover:s?ca(c,.6,.85):i||a||t>.5?Math.max(c,.92):c,base:r,top:r+(i?10500:s?5600:a?3900:o?2300:1100+1300*n.low),thick:i?1.6:t>.4?1.3:e?.9:1,tower:i?1:s?.75:a?.22:.35,soft:a?.65:o&&n.damp>.92?.7:0,anvil:i?1:0,mid:.9*l(.04,1,n.mid),cells:1-l(.6,.95,n.mid),cirrus:.9*n.high*(1-.4*l(.7,1,n.high)),veil:l(.6,1,n.high),haze:u?1.8:ca(32e3/Math.max(n.sight,1500),.85,11),fog:u?ca(3.9/Math.max(n.sight,120),.0016,.02):0,deep:n.sight<400?130:80,rain:t,snow:e,storm:i,wind:ca(n.wind,.5,25),wet:t>0?1:u?.25:0,white:e*.6}}const tS=[[0,"Clear"],[1,"Mostly clear"],[2,"Some cloud"],[3,"Overcast"],[45,"Fog"],[48,"Freezing fog"],[51,"Drizzle"],[56,"Freezing drizzle"],[61,"Light rain"],[63,"Rain"],[65,"Heavy rain"],[66,"Freezing rain"],[71,"Light snow"],[73,"Snow"],[75,"Heavy snow"],[77,"Snow grains"],[80,"Showers"],[82,"Violent showers"],[85,"Snow showers"],[95,"Thunderstorm"],[96,"Thunderstorm with hail"]];function eS(n){const t=tS.filter(([s])=>s<=n.code).pop()[1],e=Math.round(n.temp),i=n.lying>=.02?`, ${Math.round(n.lying*100)} cm of snow lying`:"";return`${t}, ${e<0?`−${-e}`:e} °C, wind ${Math.round(n.wind*1.944)} kt from ${String(Math.round(n.from)%360).padStart(3,"0")}${i}. Said at ${n.time.slice(11,16)} UTC.`}class nS{constructor(t=async e=>{const i=await fetch(e,{signal:AbortSignal.timeout(9e3)});if(!i.ok)throw new Error(String(i.status));return i.json()}){this.get=t}cells=new Map;busy=!1;again=0;failed=!1;key(t,e,i){return`${t}/${e}/${i}`}at(t,e){const i=kp(t.lat),s=t.lat/Qa,a=t.lon/i,r=Math.round(360/i),o=T=>((T+r/2)%r+r)%r-r/2,l=Math.round(s),c=Math.round(a),h=[];for(let T=-no;T<=no;T++)for(let C=-no;C<=no;C++){if(Math.abs((l+T)*Qa)>90)continue;const I=this.cells.get(this.key(o(c+C),l+T,i));(!I||e-I.at>Cp)&&h.push([o(c+C),l+T])}!this.busy&&e>=this.again&&h.length&&(h.length>=no*2+1||h.some(([T,C])=>Math.abs(C-s)<1.2&&Math.abs(o(T-c))<2))&&this.ask(h,i,e);const u={};let d=0,f=0,g=0,v=null,m=0;const p=Math.floor(a),M=Math.floor(s),x=[];for(let T=0;T<2;T++)for(let C=0;C<2;C++){const I=this.cells.get(this.key(o(p+C),M+T,i))?.r;if(!I)continue;const U=Math.max(1e-4,(C?a-p:1-a+p)*(T?s-M:1-s+M)),H=Q5(I),F=(I.from+180)*Math.PI/180;for(const N of Object.keys(H))u[N]=(u[N]??0)+H[N]*U;f+=Math.sin(F)*H.wind*U,g-=Math.cos(F)*H.wind*U,d+=U,x.push({c:H.cover,x:C,y:T}),U>m&&(m=U,v=I)}if(!v)return null;for(const T of Object.keys(u))u[T]=u[T]/d;const y=T=>{const C=x.filter(T);return C.length?C.reduce((I,U)=>I+U.c,0)/C.length:null},w=y(T=>T.x===1),S=y(T=>T.x===0),E=y(T=>T.y===1),A=y(T=>T.y===0),b=111320,_=i*b*Math.max(.05,Math.cos(t.lat*Math.PI/180));return{w:u,way:[f/d,g/d],lean:[w!==null&&S!==null?(w-S)/_:0,E!==null&&A!==null?(A-E)/(Qa*b):0],near:v}}round(t,e){const i=[],s=kp(e),a=Math.round(360/s),r=u=>((u+a/2)%a+a)%a-a/2,o=t/s,l=e/Qa,c=Math.floor(o),h=Math.floor(l);for(let u=0;u<2;u++)for(let d=0;d<2;d++){const f=this.cells.get(this.key(r(c+d),h+u,s))?.r;f&&i.push({r:f,near:(d?o-c:1-o+c)*(u?l-h:1-l+h)})}return i}told=0;async ask(t,e,i){this.busy=!0,this.again=i+4;const s=a=>{const r=a*e;return r>180?r-360:r<-180?r+360:r};try{const a=await this.get(`https://api.open-meteo.com/v1/forecast?latitude=${t.map(([,o])=>+(o*Qa).toFixed(2)).join(",")}&longitude=${t.map(([o])=>+s(o).toFixed(2)).join(",")}&current=${K5}&timezone=UTC`),r=Array.isArray(a)?a:[a];if(t.forEach(([o,l],c)=>{r[c]?.current&&this.cells.set(this.key(o,l,e),{r:Z5(r[c]),at:i})}),this.told++,this.failed=!r[0]?.current,this.failed&&(this.again=i+60),this.cells.size>900)for(const[o,l]of this.cells)i-l.at>Cp&&this.cells.delete(o)}catch{this.failed=!0,this.again=i+60}finally{this.busy=!1}}}const iS="Snow: a line by month from NASA’s MODIS cover",Pp=[{id:"now",name:"As it is now"},{id:"winter",name:"Winter"},{id:"spring",name:"Spring"},{id:"summer",name:"Summer"},{id:"autumn",name:"Autumn"}],Bs=720,To=360,Su=(n,t,e)=>Math.max(t,Math.min(e,n));function B1(n,t,e){return n==="now"?e.getUTCMonth()+(e.getUTCDate()-1)/31:({winter:.6,spring:3.7,summer:7.2,autumn:9.9}[n]+(t<0?6:0))%12}function sS(n,t){return t.lying>=.02?Math.min(n,t.ground-60-900*Su(t.lying,0,.4)):Math.max(n,t.ground+120+90*Su(t.temp,0,25))}class aS{constructor(t){this.get=t}maps=new Map;season="now";said=null;turn=0;set(t){this.season=t,this.turn++}read(t,e,i){const s=this.maps.get(t);if(!s)return this.maps.set(t,"asked"),this.get(t).then(h=>{this.maps.set(t,h),this.turn++},()=>{setTimeout(()=>this.maps.delete(t),2e4)}),null;if(s==="asked")return null;const a=Math.floor(e),r=Math.floor(i),o=e-a,l=i-r,c=(h,u)=>s[Su(u,0,To-1)*Bs+(h%Bs+Bs)%Bs];return((c(a,r)*(1-o)+c(a+1,r)*o)*(1-l)+(c(a,r+1)*(1-o)+c(a+1,r+1)*o)*l)*30-600}at(t,e,i=new Date){const s=B1(this.season,e,i)-.5,a=Math.floor(s),r=s-a,o=(t+180)/360*Bs-.5,l=(90-e)/180*To-.5,c=this.read((a+12)%12,o,l),h=this.read((a+13)%12,o,l);if(c===null||h===null)return 9e3;let u=c*(1-r)+h*r;if(this.season!=="now"||!this.said)return u;let d=0,f=0;for(const{r:g,near:v}of this.said(t,e))d+=sS(u,g)*v,f+=v;return f>0&&(u=u*(1-Math.min(1,f))+d/f*Math.min(1,f)),u}}async function rS(n){const t=await fetch(`./snow/${String(n+1).padStart(2,"0")}.png`);if(!t.ok)throw new Error(String(t.status));const e=await createImageBitmap(await t.blob(),{colorSpaceConversion:"none"}),i=document.createElement("canvas");i.width=Bs,i.height=To;const s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(e,0,0),e.close();const a=s.getImageData(0,0,Bs,To).data,r=new Uint8Array(Bs*To);for(let o=0;o<r.length;o++)r[o]=a[o*4];return r}const Lp=n=>{const t=q5(n),e=t.length>1?`${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`:t[0]??"no cloud";return`${e[0].toUpperCase()}${e.slice(1)}.`},Ip=[{id:"there",name:"As it is there"},...bu],Dp=[["now","As it is there"],["dawn","Dawn"],["day","Day"],["gold","Golden hour"],["dusk","Dusk"],["night","Night"]],io=(n,t)=>{const e=Date.now();return n==="now"?null:n==="dawn"?kl(2.5,t,e,!1):n==="day"?kl(34,t,e,!0):n==="gold"?kl(6,t,e,!0):n==="dusk"?kl(-4,t,e,!0):n==="night"?23:Number(n)};class oS{constructor(t,e){this.earth=t,this.when=e.get("hour")??Nt.get("hour","day"),!Dp.some(([s])=>s===this.when)&&!Number.isFinite(Number.parseFloat(this.when))&&(this.when="day"),this.weather=e.get("weather")??Nt.get("weather","fair"),Ip.some(s=>s.id===this.weather)||(this.weather="fair");const i=e.get("season")??Nt.get("season","now");t.snow.set(Pp.some(s=>s.id===i)?i:"now"),this.grade=e.get("look")??(e.get("test")?"0":Nt.get("look","auto")),this.gov=new W5(Math.min(Os.length-1,Number(Nt.get("held",matchMedia("(pointer: coarse)").matches?"1":"3"))||0)),t.heavens.become(this.weather,!0),t.heavens.soft=matchMedia("(prefers-reduced-motion: reduce)").matches,this.apply()}when;weather;grade;gov;lat=40;lon=0;level=-1;apply(){const t=this.grade==="auto"?this.gov.level:Math.max(0,Math.min(Os.length-1,Number(this.grade)||0));t!==this.level&&(this.level=t,this.earth.set(Os[t]))}arrive(t,e){this.lat=t,this.lon=e,this.earth.heavens.hour=io(this.when,t),this.earth.heavens.fresh()}show(t,e,i){this.when=t,this.weather=e,i&&(this.grade=i,this.apply()),this.earth.heavens.become(e,!0),this.arrive(this.lat,this.lon)}frame(t){if(this.grade!=="auto")return;const e=this.gov.level;this.gov.frame(t)!==e&&(Nt.set("held",String(this.gov.level)),this.apply())}words(){return V5(this.when==="now"?Zl(Date.now(),this.lat,this.lon):So(io(this.when,this.lat),this.lat,Date.now()))}html(){const t=(s,a,r,o)=>`<button data-${s}="${a}" aria-pressed="${r}">${o}</button>`,e=io(this.when,this.lat)??Zl(Date.now(),this.lat,this.lon).hour,i=(s,a,r,o="")=>`<section><h3>${s}</h3><div class="tiles ${a}" role="group" aria-label="${s}">${r}</div>${o}</section>`;return`<div class="skies">${i("Time of day","hours",Dp.map(([s,a])=>t("hour",s,s===this.when,a)).join(""),`<label class="clock"><span>Any hour</span><input id="hour" type="range" min="0" max="24" step="0.1" value="${e.toFixed(1)}" aria-label="The sun's hour"><output>${this.words()}</output></label>`)}${i("Weather","odd",Ip.map(s=>t("weather",s.id,s.id===this.weather,s.name)).join(""),`<p class="said" role="status">${this.said()}</p>`)}${i("Season","odd",Pp.map(s=>t("season",s.id,s.id===this.earth.snow.season,s.name)).join(""))}</div>`}said(){const t=this.earth.heavens;return this.weather!=="there"?Lp(Eo(this.weather)):t.here?`${eS(t.here.near)} ${Lp(t.here.w)} <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>`:t.skies?.failed?"No word of the weather there: it stays as it was, and is asked for again.":"Asking about the weather there."}wire(t){const e=t.querySelector(".skies");if(!e)return;const i=(h,u)=>e.querySelectorAll(`[data-${h}]`).forEach(d=>d.setAttribute("aria-pressed",String(d.dataset[h]===u))),s=e.querySelector("#hour"),a=e.querySelector("output"),r=h=>{this.when=h,Nt.set("hour",h),this.earth.heavens.hour=io(h,this.lat),i("hour",h),a.textContent=this.words()};e.querySelectorAll("[data-hour]").forEach(h=>{h.onclick=()=>{r(h.dataset.hour),s.value=String(io(this.when,this.lat)??Zl(Date.now(),this.lat,this.lon).hour)}}),s.oninput=()=>r(s.value),e.querySelectorAll("[data-weather]").forEach(h=>{h.onclick=()=>{this.weather=h.dataset.weather,Nt.set("weather",this.weather),this.earth.heavens.become(this.weather),i("weather",this.weather),l()}}),e.querySelectorAll("[data-season]").forEach(h=>{h.onclick=()=>{const u=h.dataset.season;this.earth.snow.set(u),Nt.set("season",u),i("season",u)}});const o=e.querySelector(".said"),l=()=>{const h=this.said();o.innerHTML!==h&&(o.innerHTML=h)},c=setInterval(()=>{o.isConnected?l():clearInterval(c)},400)}grades(){return`<h3>Picture</h3><div class="tiles thirds" id="grades" role="group" aria-label="How much is drawn"><button data-look="auto" aria-pressed="${this.grade==="auto"}">Automatic</button>${Os.map((t,e)=>`<button data-look="${e}" aria-pressed="${this.grade===String(e)}">${t.name}</button>`).join("")}</div><p id="gradenow">${this.now()}</p>`}now(){return`Now: ${Os[this.level].name}.${this.grade==="auto"?" It goes up and down by itself to keep the picture moving.":""}`}wireGrades(t){t.querySelectorAll("[data-look]").forEach(e=>{e.onclick=()=>{this.grade=e.dataset.look,Nt.set("look",this.grade),this.apply(),t.querySelectorAll("[data-look]").forEach(i=>i.setAttribute("aria-pressed",String(i===e))),t.querySelector("#gradenow").textContent=this.now()}})}}const lS=900,cS=500,hS=Wt+`uniform mat4 viewMatrix, projectionMatrix; in vec3 position; in vec4 at; in vec3 how; out vec2 vQ; out float vA, vSeed; out vec3 vP;
void main() { vec4 v = viewMatrix * vec4(at.xyz, 1.0); float a = how.y * 6.28 + how.z, c = cos(a), s = sin(a); vQ = position.xy; vec2 q = mat2(c, s, -s, c) * position.xy; v.xy += q * at.w; vA = how.x; vSeed = how.y; vP = at.xyz; gl_Position = projectionMatrix * v; }`,uS=Wt+vn+kc+`in vec2 vQ; in float vA, vSeed; in vec3 vP; out vec4 o;
void main() { float r = length(vQ), n = noise(vQ * 2.2 + vSeed * 50.0) * 0.6 + noise(vQ * 5.0 + vSeed * 90.0) * 0.4, a = (1.0 - smoothstep(0.25, 1.0, r + (n - 0.5) * 0.7)) * vA;
  if (a < 0.01) discard; vec3 c = mix(vec3(0.42, 0.37, 0.32), vec3(0.66, 0.61, 0.54), n); stand(vP, vec3(0.0, 1.0, 0.0)); c *= SUNLIGHT * (0.34 + 0.09 * vQ.y) + (uSkyUp + uSkyDown) * 0.62; o = film(veil(air(c, vP), vP)); o.a = a * smoothstep(2.0, 14.0, length(vP)); }`,dS=Wt+`uniform mat4 viewMatrix, projectionMatrix; in vec3 position, normal; in vec4 at; in vec3 how; out vec3 vN, vP; out float vS;
void main() { float a = how.y * 6.28 + how.z, c = cos(a), s = sin(a); mat3 r = mat3(c, s, 0, -s, c, 0, 0, 0, 1) * mat3(1, 0, 0, 0, c, s, 0, -s, c); vec3 k = vec3(1.0, 0.35 + how.y, 0.5 + 0.5 * fract(how.y * 7.0)); vN = r * normal; vP = at.xyz + r * (position * k) * at.w * how.x; vS = how.y; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fS=Wt+vn+"in vec3 vN, vP; in float vS; out vec4 o; void main() { vec3 n = normalize(vN); stand(vP, n); vec3 c = mix(vec3(0.5, 0.46, 0.42), vec3(0.45, 0.25, 0.19), step(0.6, vS)); if (vS > 0.85) c = vec3(0.5, 0.62, 0.68); o = film(air(c * light(n), vP)); }";class Up{constructor(t,e,i){this.most=t,this.g=new js,this.g.index=e.index;for(const s of["position","normal"])e.getAttribute(s)&&this.g.setAttribute(s,e.getAttribute(s));this.a=new Un(new Float32Array(t*4),4),this.h=new Un(new Float32Array(t*3),3),this.a.setUsage(Sr),this.h.setUsage(Sr),this.g.setAttribute("at",this.a),this.g.setAttribute("how",this.h),this.g.instanceCount=0,this.mesh=new Jt(this.g,i),this.mesh.frustumCulled=!1}mesh;bits=[];a;h;g;add(t){this.bits.length>=this.most&&this.bits.splice(0,1),this.bits.push(t)}put(t,e,i){const s=this.bits.map(a=>({b:a,p:t.see(a.at)}));i&&s.sort((a,r)=>Math.hypot(...r.p)-Math.hypot(...a.p)),s.forEach(({b:a,p:r},o)=>{this.a.setXYZW(o,r[0],r[1],r[2],a.r),this.h.setXYZ(o,e(a),a.seed,a.spin*a.age)}),this.g.instanceCount=s.length,this.a.needsUpdate=this.h.needsUpdate=!0,this.mesh.visible=s.length>0}}class pS{constructor(t){this.ground=t,this.motes.mesh.renderOrder=7,this.group.add(this.motes.mesh,this.chips.mesh)}group=new mn;motes=new Up(lS,new Nr(2,2),new Qe({glslVersion:We,vertexShader:hS,fragmentShader:uS,transparent:!0,...Yi,depthWrite:!1,uniforms:{...zt}}));chips=new Up(cS,new Ur(1,1,1),new Qe({glslVersion:We,vertexShader:dS,fragmentShader:fS,uniforms:{...zt}}));burst(t){const e=Math.random,i=a=>(e()-.5)*2*a,s=t.kind==="chips"?9:Math.max(1,Math.min(7,Math.round(t.r/3.5)));for(let a=0;a<s;a++)this.motes.add({at:le(t.at,i(t.r*.6),i(t.r*.4),i(t.r*.6)),v:[t.v[0]+i(5),t.v[1]+1.5+e()*2.5,t.v[2]+i(5)],r:t.r*(.5+e()*.4),grow:t.r*(.35+e()*.35),age:0,life:3.5+e()*4+t.r*.22,seed:e(),spin:i(.25),a:.8});if(t.kind==="chips")for(let a=0;a<46;a++)this.chips.add({at:le(t.at,i(t.r*.6),i(t.r*.6),i(t.r*.6)),v:[t.v[0]*.4+i(16),t.v[1]*.3+i(10)+6,t.v[2]*.4+i(16)],r:.25+e()*e()*1.5,grow:0,age:0,life:5+e()*4,seed:e(),spin:3+e()*9,a:1})}warm(){return[this.motes.mesh,this.chips.mesh].map(t=>{const e=t.geometry.clone();return e.instanceCount=1,new Jt(e,t.material)})}update(t,e){e=Math.min(e,.1);for(const i of[this.motes,this.chips])i.bits=i.bits.filter(s=>(s.age+=e)<s.life);for(const i of this.motes.bits){const s=Math.exp(-e*1.4);i.v=[i.v[0]*s+.4*e,i.v[1]*s,i.v[2]*s],i.at=le(i.at,i.v[0]*e,i.v[1]*e,i.v[2]*e),i.r+=i.grow*e*Math.exp(-i.age*.5)}for(const i of this.chips.bits){if(!i.spin)continue;i.v[1]-=9.81*e,i.at=le(i.at,i.v[0]*e,i.v[1]*e,i.v[2]*e);const s=this.ground(i.at.lon,i.at.lat);i.at.alt<s+.2&&(i.at.alt=s+.2,i.v=[i.v[0]*.5,-i.v[1]*.25,i.v[2]*.5],Math.hypot(...i.v)<1&&(i.spin=0))}this.motes.put(t,i=>i.a*Math.min(1,i.age*8)*(1-i.age/i.life)**1.3,!0),this.chips.put(t,i=>Math.min(1,(i.life-i.age)*1.5),!1)}}const mS="precision mediump float; out vec4 o; void main() { o = vec4(1.0); }",Np=new WeakMap;function Eu(n){let t=Np.get(n);return t||Np.set(n,t=new Qe({glslVersion:We,vertexShader:n.vertexShader,fragmentShader:mS,uniforms:n.uniforms,side:Fe,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:2})),t}function xc(n,t,e,i){const s=[];for(const a of t)a.traverseVisible(r=>{const o=r;o.isMesh&&o.material.isRawShaderMaterial&&(s.push([o,o.material]),o.material=i(o.material))});for(const a of t)a.visible&&n.render(a,e);for(const[a,r]of s)a.material=r}const Fp=[170,800,3600],gS=[1,3,12],so=.24,Vh=1.5,vS=(n,t,e)=>{const i=Math.max(n,t*1.3);if(e>=n&&i<=e&&i*Vh*Vh>e)return e;let s=n;for(;s<i;)s*=Vh;return s},ao=new O,Pl=new O,ro=new O,Sn=new O,zp=new Re,Op=new Re;class xS{constructor(t){this.renderer=t,this.cam.matrixAutoUpdate=!1;const e=this.picture(1,2);this.none=e.depthTexture;const i=t.getRenderTarget();t.setRenderTarget(e),t.clear(!0,!0,!1),t.setRenderTarget(i),zt.uShadowMap.value=this.none}map=null;cam=new Qu;held=Array.from({length:fc},()=>({m:new Re,x:0,y:0,z:0,half:0,there:!1}));count=0;size=0;frame=0;strong=0;from=new O(0,1,0);none;picture(t,e){const i=new Tc(e*t,e,Ss);return i.compareFunction=qu,i.minFilter=i.magFilter=Ie,new jn(e*t,e,{depthTexture:i,format:ya,type:Ui,minFilter:kn,magFilter:kn,generateMipmaps:!1})}set(t,e){if(!(t===this.count&&e===this.size)){this.count=t,this.size=e,this.map?.dispose(),this.map?.depthTexture?.dispose(),this.map=null;for(const i of this.held)i.there=!1;zt.uShadowMap.value=this.none,t&&(this.map=this.picture(t,e),this.map.scissorTest=!0)}}update(t,e,i,s,a,r){const o=this.count>0&&a>.004&&zt.uSun.value.y>.01;if(this.strong+=((o?1:0)-this.strong)*(1-Math.exp(-s*2.5)),zt.uShadowIs.value.set(this.count&&this.strong>.01?this.strong:0,this.count,1/Math.max(1,this.size),1/Math.max(1,this.count)),!o||!this.map)return;if(this.frame++,Sn.copy(zt.uSun.value),Sn.y<so){const d=Math.sqrt((1-so*so)/Math.max(1e-9,Sn.x*Sn.x+Sn.z*Sn.z));Sn.set(Sn.x*d,so,Sn.z*d)}this.from.angleTo(Sn)>9e-4&&this.from.copy(Sn),ro.copy(this.from),ao.set(0,1,0).cross(ro).normalize(),Pl.copy(ro).cross(ao);const l=this.renderer,c=l.getRenderTarget(),h=l.autoClear;let u=!1;for(let d=0;d<this.count;d++){const f=this.held[d],g=d===this.count-1;if(!f.there||(this.frame+d)%(g&&d===1?6:gS[d])===0){const v=f.half=d?vS(Fp[d]*(g&&d===1?1.7:1),r,f.half):Fp[0],m=2*v/this.size,p=d?v/so+1500:2500;zt.uShadowWide.value.setComponent(d,m),Sn.set(e.x,0,e.z).multiplyScalar(v*.72);const M=t[0]+Sn.x,x=t[1]-(d?r:Math.min(v*.5,r*.5)),y=t[2]+Sn.z,w=I=>{const U=M*I.x+x*I.y+y*I.z;return Math.round(U/m)*m-U},S=M-t[0],E=x-t[1],A=y-t[2],b=w(ao),_=w(Pl);Sn.set(S,E,A).addScaledVector(ao,b).addScaledVector(Pl,_).addScaledVector(ro,p);const T=this.cam;T.left=T.bottom=-v,T.right=T.top=v,T.near=0,T.far=p*2,T.updateProjectionMatrix(),T.matrix.makeBasis(ao,Pl,ro).setPosition(Sn),T.matrixWorld.copy(T.matrix),T.matrixWorldInverse.copy(T.matrix).invert(),T.matrixWorldAutoUpdate=!1,u||(u=!0,l.autoClear=!1),this.map.viewport.set(d*this.size,0,this.size,this.size),this.map.scissor.copy(this.map.viewport),l.setRenderTarget(this.map),l.clear(!0,!0,!1),xc(l,i,T,Eu);const C=this.count;Op.set(.5/C,0,0,(d+.5)/C,0,.5,0,.5,0,0,.5,.5,0,0,0,1),f.m.multiplyMatrices(Op,zp.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse)),[f.x,f.y,f.z]=t,f.there=!0}zt.uShadowOf.value[d].copy(f.m).multiply(zp.makeTranslation(t[0]-f.x,t[1]-f.y,t[2]-f.z))}u&&(l.setRenderTarget(c),l.autoClear=h),zt.uShadowMap.value=this.map.depthTexture}}const Bi=900,yS=256,go=128,Ll=2*Bi/go,wS=Wt+"in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",MS=Wt+`in vec2 vUv; out vec4 o; uniform sampler2D uFrom; uniform vec2 uWay;
void main() { vec4 s = vec4(0.0); float w = 0.0; for (int i = -5; i <= 5; i++) { float g = exp(-float(i * i) / 9.0); s += g * texture(uFrom, vUv + uWay * float(i)); w += g; } o = s / w; }`,_S=new O;class bS{constructor(t,e){this.renderer=t,this.able=e;const i=new ye;i.setAttribute("position",new oe([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new Jt(i,new Qe({glslVersion:We,vertexShader:wS,fragmentShader:MS,depthTest:!1,depthWrite:!1,uniforms:{uFrom:{value:null},uWay:{value:new Vt}}})),this.quad.frustumCulled=!1,this.cam.matrixAutoUpdate=!1,this.cam.matrixWorldAutoUpdate=!1}plan=null;mid=null;soft=null;cam=new Qu(-Bi,Bi,Bi,-Bi,0,9e3);quad;every=0;since=1e9;strong=0;x=0;y=0;z=0;there=!1;warm(){const t=this.renderer,e=t.getRenderTarget(),i=new jn(4,4);t.setRenderTarget(i),t.render(this.quad,this.cam),t.setRenderTarget(e),i.dispose()}set(t){this.every=this.able?t:0}make(){const t=(e,i)=>new jn(e,e,{type:ka,depthBuffer:i,minFilter:Ie,magFilter:Ie,generateMipmaps:!1});this.plan=t(yS,!0),this.mid=t(go,!1),this.soft=t(go,!1)}update(t,e,i,s){const a=this.every>0&&s;if(this.since+=i,this.strong+=((a&&this.there?1:0)-this.strong)*(1-Math.exp(-i*1.6)),a&&(this.since>this.every||Math.hypot(t[0]-this.x,t[2]-this.z)>Bi*.4)){this.plan||this.make(),this.since=0,Math.hypot(t[0]-this.x,t[2]-this.z)>Bi&&(this.strong=0);const o=this.renderer,l=o.getRenderTarget(),c=o.autoClear,h=Math.round(t[0]/Ll)*Ll,u=Math.round(t[2]/Ll)*Ll,d=this.cam;d.matrix.makeBasis(_S.set(1,0,0),new O(0,0,-1),new O(0,1,0)).setPosition(h-t[0],4500,u-t[2]),d.matrixWorld.copy(d.matrix),d.matrixWorldInverse.copy(d.matrix).invert(),zt.uPlan.value=1,o.autoClear=!1,o.setRenderTarget(this.plan),o.clear(!0,!0,!1),xc(o,e,d,v=>v),zt.uPlan.value=0;const f=this.quad.material.uniforms,g=(v,m,p,M)=>{f.uFrom.value=v.texture,f.uWay.value.set(p,M),o.setRenderTarget(m),o.render(this.quad,d)};g(this.plan,this.mid,1/go,0),g(this.mid,this.soft,0,1/go),o.setRenderTarget(l),o.autoClear=c,this.x=h,this.z=u,this.y=t[1],this.there=!0}zt.uBounce.value=this.soft?.texture??null,zt.uBounceUp.value=this.y-t[1],zt.uBounceAt.value.set(.5+(t[0]-this.x)/(2*Bi),.5-(t[2]-this.z)/(2*Bi),1/(2*Bi),this.there&&this.strong>.01?this.strong:0)}}const SS=256,ES=48,Il=[[-16,[.085,.115,.19],[.026,.036,.068],[.014,.017,.026],[.004,.008,.026],[.018,.026,.055],[.022,.028,.056],0,1.45],[-9,[.05,.07,.12],[.05,.07,.135],[.026,.03,.045],[.012,.026,.085],[.06,.08,.155],[.23,.13,.12],.05,1.38],[-5,[0,0,0],[.088,.115,.215],[.045,.048,.066],[.026,.055,.165],[.125,.135,.235],[.7,.3,.17],.16,1.28],[-1.5,[.05,.015,.005],[.15,.18,.31],[.085,.08,.092],[.048,.1,.265],[.27,.235,.33],[1.08,.46,.19],.42,1.16],[2,[1.3,.5,.16],[.215,.245,.38],[.14,.122,.118],[.07,.145,.37],[.44,.375,.43],[1.22,.58,.24],.8,1.07],[7,[2.15,1.18,.52],[.29,.345,.505],[.205,.18,.16],[.09,.205,.505],[.61,.58,.61],[1.14,.72,.4],1,1],[16,[2.5,1.82,1.12],[.37,.465,.65],[.265,.238,.21],[.112,.262,.605],[.7,.725,.77],[1.02,.8,.56],1,1],[32,[2.52,2.15,1.62],[.42,.54,.74],[.3,.272,.242],[.125,.298,.665],[.735,.8,.865],[.98,.86,.7],.95,1],[60,[2.66,2.46,2.14],[.44,.57,.78],[.32,.3,.275],[.12,.3,.71],[.71,.805,.9],[.9,.88,.86],.85,.96]],Ao=(n,t,e)=>n+(t-n)*e,oo=(n,t,e)=>[Ao(n[0],t[0],e),Ao(n[1],t[1],e),Ao(n[2],t[2],e)],Dl=n=>n[0]*.3+n[1]*.55+n[2]*.15,Jl=n=>Math.max(0,Math.min(1,n)),lo=(n,t,e)=>{const i=Jl((e-n)/(t-n));return i*i*(3-2*i)};function Bp(n,t,e=1,i=1){const s=n*180/Math.PI;let a=1;for(;a<Il.length-1&&Il[a][0]<s;)a++;const r=Il[a-1],o=Il[a],l=Jl((s-r[0])/(o[0]-r[0])),c=w=>oo(r[w],o[w],l),h=lo(.3,.9,t.mid)*(1-t.cells)*i,u=Math.max(lo(.6,.97,t.cover)*e,.7*h),d=1-.42*u-.22*u*Jl((t.top-t.base-1800)/4e3+t.rain*.3),f=(w,S)=>{const E=Dl(w);return oo(w,[E*.94,E*.99,E*1.07],S)},g=f(c(2),.8*u),v=f(c(5),.85*u),m=c(4),p=Jl((t.haze-1)/9)*e,M=oo(oo(m,[Dl(v)*.72,Dl(v)*.76,Dl(v)*.82],.88*u),v,.35*p),x=(w,S)=>[w[0]*S,w[1]*S,w[2]*S],y=Math.max(lo(4,-3,s),.75*u*lo(16,6,s));return{sun:x(c(1),(1-.72*h)*(1-.22*t.mid*t.cells*i)*(1-.18*t.veil)),moon:s<-5,up:x(g,d*(1+.35*t.white)),down:x(f(c(3),.5*u),d*(1+.9*t.white)),zenith:x(M,d),rim:x(v,d),warm:x(oo(c(6),v,.9*u),d),glow:Ao(r[7],o[7],l)*(1-.92*u),lamps:y,stars:lo(-4,-11,s)*(1-u),exposure:Ao(r[8],o[8],l)*(1+.22*u)}}const Oi=256;class Hp{constructor(t,e,i,s){this.url=t,this.level=e,this.across=i,this.says=s}key="";at=[0,0];again=0;sure=0;last=0;texture=null;update(t,e,i,s){const a=2**this.level,r=Math.floor(t.mx*a),o=Math.floor(t.my*a),l=`${r}/${o}`,c=Math.min(.1,Math.max(0,i-this.last));if(this.last=i,e&&l!==this.key&&i>this.again&&(this.key=l,this.load(r,o,l).catch(()=>{this.again=i+20,this.key===l&&(this.key="")})),!this.texture){s.set(-1,-1,0,0);return}this.sure=Math.min(1,this.sure+c/1.5),s.set((t.mx*a-this.at[0])/this.across,(t.my*a-this.at[1])/this.across,a/this.across/t.k,this.sure)}async load(t,e,i){const s=2**this.level,a=this.across,r=(a-1)/2,o=new OffscreenCanvas(Oi*a,Oi*a),l=o.getContext("2d",{willReadFrequently:!0});let c=0;if(await Promise.all(Array.from({length:a*a},async(f,g)=>{const v=t-r+g%a,m=e-r+Math.floor(g/a);if(m<0||m>=s)return;const p=await fetch(this.url(this.level,(v%s+s)%s,m));p.ok&&(l.drawImage(await createImageBitmap(await p.blob()),g%a*Oi,Math.floor(g/a)*Oi),c++)})),!c)throw new Error("no answer");if(this.key!==i)return;const h=l.getImageData(0,0,Oi*a,Oi*a).data,u=new Uint8Array(Oi*Oi*a*a);for(let f=0;f<u.length;f++)u[f]=h[f*4+3]?this.says(h[f*4]):0;const d=new Ms(u,Oi*a,Oi*a,ya);d.minFilter=d.magFilter=Ie,d.needsUpdate=!0,this.texture?.dispose(),this.texture=d,this.at=[t-r,e-r]}}const Gp=(n,t)=>(e,i,s)=>`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/${n}/GoogleMapsCompatible_Level${t}/${e}/${s}/${i}.png`,TS="Night lights: NASA Earth Observatory / GIBS",AS="Water: MODIS / SRTM mask, NASA GIBS";class RS{lights=new Hp(Gp("VIIRS_Black_Marble/default/2016-01-01",8),8,3,t=>t);waters=new Hp(Gp("MODIS_Water_Mask/default",9),9,5,()=>255);update(t,e,i){this.lights.update(t,e>0,i,zt.uNightAt.value),zt.uNight.value=this.lights.texture,this.waters.update(t,!0,i,zt.uWatersAt.value),zt.uWaters.value=this.waters.texture}}const H1=`
uniform sampler2D uScene;
vec3 open_(vec3 c) { return c / (1.0 - min(max(c.r, max(c.g, c.b)), 0.965)); }`,CS=Wt+Or+H1+f1+`in vec2 vUv; out vec4 o; uniform vec2 uTexel; uniform float uFirst; uniform float uExpose;
vec3 look(vec2 uv) { if (uFirst < 0.5) return texture(uScene, uv).rgb; vec4 f = texture(uScene, uv), a = over(uv, f.a, false); vec3 c = open_(f.rgb) * a.a + a.rgb; c = min(c * uExpose, vec3(16.0)); float m = max(c.r, max(c.g, c.b)); return c * smoothstep(1.1, 3.2, m) / (1.0 + 0.07 * m); }
void main() { vec3 c = look(vUv) * 4.0; for (int i = 0; i < 4; i++) c += look(vUv + uTexel * vec2(float(i & 1) * 2.0 - 1.0, float(i >> 1) * 2.0 - 1.0)); o = vec4(c / 8.0, 1.0); }`,kS=Wt+`in vec2 vUv; out vec4 o; uniform sampler2D uScene, uUnder; uniform vec2 uTexel;
void main() { vec3 c = vec3(0.0); for (int i = 0; i < 4; i++) { vec2 s = vec2(float(i & 1) * 2.0 - 1.0, float(i >> 1) * 2.0 - 1.0); c += texture(uUnder, vUv + s * uTexel).rgb * 2.0; c += texture(uUnder, vUv + vec2(i < 2 ? s.x * 2.0 : 0.0, i < 2 ? 0.0 : s.x * 2.0) * uTexel).rgb; } o = vec4(texture(uScene, vUv).rgb + c / 12.0 * 0.92, 1.0); }`,PS=Wt+Or+H1+f1+`in vec2 vUv; out vec4 o; uniform sampler2D uBloom; uniform float uPlain, uExpose, uSpill;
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
}`,co=5,Vp=(n,t)=>{let e=1,i=0;for(;n>0;n=Math.floor(n/t))e/=t,i+=e*(n%t);return i},Wh=16,LS=.6180339887;class IS{constructor(t){this.renderer=t,this.able=t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float"),this.deep=this.able?ka:Ui;const e=new ye;e.setAttribute("position",new oe([-1,-1,0,3,-1,0,-1,3,0],3));const i=new Y0(new Uint8Array(1),1,1,1),s={uDepth:{value:null},uUnview:{value:new Re},uLens:{value:new Xt}},a={uHaze:{value:null},uHazy:{value:new Vt},uSkyKept:zt.uSkyKept,uSkyFar:zt.uSkyFar,uExpose:{value:1},uScene:{value:null}};i.format=ya,i.needsUpdate=!0;const r=(l,c)=>new Qe({glslVersion:We,vertexShader:vb,fragmentShader:l,depthTest:!1,depthWrite:!1,uniforms:c}),o={uTurn:{value:new Xt}};this.p={cloud:r(xb,{...zt,...s,...o,uVol:{value:i},uSteps:{value:0},uGusts:{value:new Vt}}),keep:r(yb,{...s,...o,uNow:{value:null},uNowAt:{value:null},uOld:{value:null},uOldAt:{value:null},uWas:{value:this.was.lens},uBack:{value:new Re},uGone:{value:new O},uShare:{value:1},uSoft:{value:1}}),shaft:r(wb,{...zt,...s,uShafts:{value:0},uShaft:{value:0}}),settle:r(Mb,{...s,uFrom:{value:null}}),down:r(CS,{...s,...a,uTexel:{value:new Vt},uFirst:{value:0}}),up:r(kS,{uScene:{value:null},uUnder:{value:null},uTexel:{value:new Vt}}),last:r(PS,{...s,...a,uScene:{value:null},uBloom:{value:null},uPlain:{value:0},uSpill:{value:.5}})},this.p.down.uniforms.uScene={value:null},this.quad=new Jt(e,this.p.last),this.quad.frustumCulled=!1}scene=null;haze=[];now=null;kept=[];turn=0;held=0;was={turn:new Re,lens:new Xt};down=[];up=[];quad;flat=new Xu;deep;able;p;begun=!1;w=0;h=0;key="";q=null;eased={shaft:0};exposure=1;clouds(t,e,i,s){const a=new Ms(t,e,e,ya);a.wrapS=a.wrapT=br,a.magFilter=Ie,a.minFilter=yi,a.generateMipmaps=!0,a.needsUpdate=!0,zt.uCloudMap.value=a;const r=new Y0(i,s,s,s);r.format=ya,r.wrapS=r.wrapT=r.wrapR=br,r.minFilter=r.magFilter=Ie,r.needsUpdate=!0,this.p.cloud.uniforms.uVol.value=r,this.held=0}set(t){this.q=t,this.key=""}size(){const t=this.renderer.domElement,e=this.renderer.getPixelRatio(),i=this.q,s=Math.min(1,i.sharp/e),a=Math.max(16,Math.round(t.width*s)),r=Math.max(16,Math.round(t.height*s)),o=`${a} ${r} ${i.msaa} ${i.cloud}`;if(o===this.key)return;this.key=o,this.w=a,this.h=r;for(const f of[this.scene,this.now,...this.kept,...this.haze,...this.down,...this.up])f?.depthTexture?.dispose(),f?.dispose();this.down.length=this.up.length=0;const l=(f,g)=>new jn(Math.max(1,Math.round(f)),Math.max(1,Math.round(g)),{type:this.deep,depthBuffer:!1,minFilter:Ie,magFilter:Ie,generateMipmaps:!1}),c=new Tc(a,r,Ss);c.minFilter=c.magFilter=kn,this.scene=new jn(a,r,{type:this.deep,depthTexture:c,samples:i.msaa,minFilter:Ie,magFilter:Ie,generateMipmaps:!1});const h=(f,g)=>new jn(Math.max(1,Math.round(f)),Math.max(1,Math.round(g)),{count:2,type:this.deep,depthBuffer:!1,minFilter:Ie,magFilter:Ie,generateMipmaps:!1});this.now=h(a/i.cloud,r/i.cloud),this.kept=[h(2*a/i.cloud,2*r/i.cloud),h(2*a/i.cloud,2*r/i.cloud)],this.held=0,zt.uSkyIs.value.set(1/a,1/r,0),this.haze=[l(a/6,r/6),l(a/6,r/6)];let u=a/2,d=r/2;for(let f=0;f<co;f++)this.down.push(l(u,d)),f<co-1&&this.up.push(l(u,d)),u/=2,d/=2}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.quad,this.flat)}plain(t,e){this.size(),this.held=0,zt.uSkyIs.value.z=0;const i=this.renderer;i.setRenderTarget(this.scene),i.render(t,e);const s=this.p.last.uniforms;s.uPlain.value=1,s.uScene.value=this.scene.texture,s.uBloom.value=null,s.uDepth.value=null,s.uHaze.value=null,this.pass(this.p.last,null)}render(t,e,i,s=null){this.size();const a=this.renderer,r=this.q,o=this.p,l=!this.begun;this.begun=!0,a.setRenderTarget(this.scene),a.render(t,e);const c=Math.tan(e.fov*Math.PI/360),h=o.cloud.uniforms,u=zt.uSheets.value,d=l||zt.uCloudIs.value.z>.01||u.x+u.z+u.w>.01,f=l||r.shafts>0;this.eased.shaft+=((r.shafts>0?1:0)-this.eased.shaft)*(1-Math.exp(-i*2));const g=h.uUnview.value,v=h.uLens.value;if(g.copy(e.matrixWorld).setPosition(0,0,0),v.set(c*e.aspect,c,e.near,e.far),h.uDepth.value=this.scene.depthTexture,d){const y=this.now,[w,S]=this.kept,E=o.keep.uniforms,A=this.turn=(this.turn+1)%(Wh*64);h.uTurn.value.set((Vp(A%Wh+1,2)-.5)/y.width,(Vp(A%Wh+1,3)-.5)/y.height,A*LS%1,0),h.uSteps.value=r.steps,this.pass(o.cloud,y),E.uNow.value=y.textures[0],E.uNowAt.value=y.textures[1],E.uOld.value=w.textures[0],E.uOldAt.value=w.textures[1],E.uBack.value.copy(this.was.turn).transpose(),s&&E.uGone.value.fromArray(s),s||(this.held=0);const b=1/(this.held+1);E.uShare.value=Math.max(b,.045,Math.min(.3,1-Math.exp(-i*3.4))),E.uSoft.value=Math.min(1,b*2),this.pass(o.keep,S),this.kept=[S,w],this.held++,zt.uSkyKept.value=S.textures[0],zt.uSkyFar.value=S.textures[1]}else this.held=0;if(zt.uSkyIs.value.z=this.held?1:0,this.was.turn.copy(g),this.was.lens.copy(v),f){const y=o.shaft.uniforms;y.uShafts.value=r.shafts,y.uShaft.value=this.eased.shaft,this.pass(o.shaft,this.haze[0]),o.settle.uniforms.uFrom.value=this.haze[0].texture,this.pass(o.settle,this.haze[1])}const m=o.last.uniforms;m.uHaze.value=this.haze[1].texture,m.uHazy.value.set(d?1:0,f?1:0),m.uExpose.value=this.exposure;let p=this.scene;const M=o.down.uniforms;for(let y=0;y<co;y++)M.uFirst.value=y?0:1,M.uScene.value=p.texture,M.uTexel.value.set(1/p.width,1/p.height),this.pass(o.down,this.down[y]),p=this.down[y];const x=o.up.uniforms;for(let y=co-2;y>=0;y--){const w=y===co-2?this.down[y+1]:this.up[y+1];x.uScene.value=this.down[y].texture,x.uUnder.value=w.texture,x.uTexel.value.set(.5/w.width,.5/w.height),this.pass(o.up,this.up[y])}m.uPlain.value=0,m.uScene.value=this.scene.texture,m.uBloom.value=this.up[0].texture,m.uSpill.value=.16,this.pass(o.last,null)}get sized(){return[this.w,this.h]}}const qh=4e3,Hs=46,DS=Wt+`
uniform mat4 viewMatrix, projectionMatrix; uniform vec3 uGone, uPast; uniform float uSnow, uWide; in vec3 position; in vec4 at; out vec2 vC; out float vA;
void main() {
  vec3 p = mod(at.xyz * ${Hs}.0 - uGone, ${Hs}.0) - ${Hs/2}.0; if (uSnow > 0.5) p += 0.5 * vec3(sin(uWide + at.w * 40.0), 0.0, cos(uWide * 0.8 + at.w * 70.0));
  vec3 s = uPast * (uSnow > 0.5 ? 0.35 : 1.0); float l = length(s), thin = uSnow > 0.5 ? 0.022 + 0.018 * at.w : 0.007; vec3 way = l > 1e-4 ? s / l : vec3(0, 1, 0), side = normalize(cross(way, p) + 1e-6);
  float d = length(p), w = max(thin, d * 0.0011), long_ = max(l, 2.0 * w); vec3 q = p + side * position.x * w + way * position.y * long_ * 0.5; vC = position.xy;
  // a drop smeared long or drawn wider than it is, is that much fainter
  vA = (uSnow > 0.5 ? 1.0 : 0.75) * thin / w * min(1.0, 0.6 / long_ + 0.25) * (1.0 - smoothstep(${(Hs*.3).toFixed(1)}, ${(Hs*.5).toFixed(1)}, d)) * smoothstep(0.8, 3.0, d);
  gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.0);
}`,US=Wt+`in vec2 vC; in float vA; out vec4 o; uniform vec3 uSkyUp, uSunlight; uniform vec4 uHour; uniform float uSnow;
void main() { float a = vA * (1.0 - vC.x * vC.x) * (uSnow > 0.5 ? max(0.0, 1.0 - vC.y * vC.y) : 1.0 - abs(vC.y)); vec3 c = uSkyUp * 2.2 + uSunlight * 0.05 + uHour.y * vec3(1.0, 0.63, 0.29) * 0.06 + uHour.z; o = vec4(c / (1.0 + max(c.r, max(c.g, c.b))), min(a, 1.0)); }`;class NS{mesh;most=qh;gone=[0,0,0];wide=0;constructor(){const t=new js,e=new Float32Array(qh*4);let i=9;for(let s=0;s<e.length;s++)i=Math.imul(i,1664525)+1013904223>>>0,e[s]=i/4294967296;t.setAttribute("position",new oe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute("at",new Un(e,4)),t.instanceCount=0,this.mesh=new Jt(t,new Qe({glslVersion:We,vertexShader:DS,fragmentShader:US,transparent:!0,...Yi,depthWrite:!1,side:Fe,uniforms:{...zt,uGone:{value:new O},uPast:{value:new O},uSnow:{value:0},uWide:{value:0}}})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}update(t,e,i,s,a){const r=i.snow>i.rain,o=Math.max(i.rain,i.snow)*s;if(this.mesh.geometry.instanceCount=Math.min(qh,Math.round(this.most*o)),this.mesh.visible=o>.02,!this.mesh.visible)return;const l=r?1.6:8.5,c=this.gone,h=this.mesh.material.uniforms,u=d=>(d%Hs+Hs)%Hs;c[0]=u(c[0]-i.wind*.7*a),c[1]=u(c[1]+l*a),c[2]=u(c[2]-i.wind*.3*a),this.wide=(this.wide+a*1.6)%628,h.uGone.value.set(u(t[0])+c[0],u(t[1])+c[1],u(t[2])+c[2]),h.uSnow.value=r?1:0,h.uWide.value=this.wide,h.uPast.value.set(e[0]-i.wind*.7,e[1]+l,e[2]-i.wind*.3).multiplyScalar(.02)}}const ho=16e3,FS=9700;class zS{constructor(t,e){this.sky=e,this.picture=new IS(t),this.shadows=new xS(t),this.bounce=new bS(t,this.picture.able),this.look=Bp(.5,this.weather),this.set(this.quality)}picture;shadows;bounce;drops=new NS;night=new RS;bolt=new Y5(11);weather=Eo("fair");to=Eo("fair");hour=15.6;soft=!1;sun={alt:.5,az:4,hour:15};look;shown=null;quality=Os[2];roam=[0,0,0];last=null;low=0;settled=!1;gone=[0,0];vel=[0,0,0];since=null;struck=null;noise(t){this.picture.clouds(t.map,SS,t.vol,ES)}set(t){this.quality=t,this.picture.set(t),this.shadows.set(t.shades,t.shade),this.bounce.set(t.bounce),this.drops.most=t.drops}become(t,e=!1){if(this.real=t==="there",this.real){if(this.skies??=new nS,this.found=!1,!e)return;t="fair"}this.to=Eo(t),this.lean=[0,0],this.away=[.9*this.to.wind,.35*this.to.wind],e&&(this.weather={...this.to},this.way=[...this.away])}real=!1;skies=null;here=null;found=!1;new_=0;way=[5.4,2.1];away=[5.4,2.1];lean=[0,0];ask(t,e){this.new_+=e;const i=this.here=this.skies.at(t,performance.now()/1e3);i&&(this.to=i.w,this.away=i.way,this.lean=i.lean,this.found||(this.found=!0,this.new_<1.2&&(this.weather={...i.w},this.way=[...i.way],zt.uCloudLean.value.set(...i.lean))))}lying=0;fresh(){this.settled=!1}update(t,e,i){const s=t.at,a=this.roam,r=this.last?Me(this.last,s):[0,0,0],o=Math.hypot(r[0],r[2])>4e3,l=this.way;if(this.last={...s},o||!this.settled?this.since=null:this.since&&(this.since[0]+=r[0]-l[0]*i,this.since[1]+=s.alt-a[1],this.since[2]+=r[2]-l[1]*i),!o){a[0]+=r[0],a[2]+=r[2];const w=i>0?1/i:0,S=1-Math.exp(-i*8);for(let E=0;E<3;E++)this.vel[E]+=(Math.max(-900,Math.min(900,r[E]*w))-this.vel[E])*S}a[1]=s.alt,(o||!this.settled)&&(this.new_=0,this.found=!1),this.real&&this.ask(s,i),X5(this.weather,this.to,i);const c=this.weather,h=1-Math.exp(-i/6),u=zt.uCloudLean.value;for(const w of[0,1])l[w]+=(this.away[w]-l[w])*h;u.x+=(this.lean[0]-u.x)*h,u.y+=(this.lean[1]-u.y)*h,!this.settled||o?this.low=e:this.low+=(e-this.low)*(1-Math.exp(-i/12));const d=this.hour===null?null:this.hour;if(d!==null)if(this.shown===null||!this.settled)this.shown=d;else{let w=d-this.shown;w>12&&(w-=24),w<-12&&(w+=24),this.shown=(this.shown+w*(1-Math.exp(-i*1.4))+24)%24}this.sun=d===null?Zl(Date.now(),s.lat,s.lon):So(this.shown,s.lat,Date.now()),this.settled=!0;const f=Math.max(4600,this.low*.6+3600,c.mid>.02&&c.top<6e3?this.low+c.top+500:0),g=this.low+c.base,v=this.low+c.top,m=1-Math.max(0,Math.min(1,(s.alt-g)/Math.max(200,v-g))),p=this.look=Bp(this.sun.alt,this.lying>c.white?{...c,white:this.lying}:c,m,s.alt<f?1:1-Math.min(1,(s.alt-f)/900)),M=zt;M.uSunAt.value.set(...Rp(this.sun)),p.moon?M.uSun.value.set(...Rp({alt:.72,az:this.sun.az+2.4})):M.uSun.value.copy(M.uSunAt.value).setY(Math.max(M.uSunAt.value.y,.012)).normalize(),M.uSunlight.value.set(...p.sun),M.uSkyUp.value.set(...p.up),M.uSkyDown.value.set(...p.down),M.uZenith.value.set(...p.zenith),M.uRim.value.set(...p.rim),M.uWarm.value.set(...p.warm),this.bolt.step(c.storm,i,this.soft)&&(this.struck={far:this.bolt.far,az:this.bolt.az}),M.uHour.value.set(p.glow,p.lamps,this.bolt.flash*1.6*(p.moon?.5:1),p.stars),M.uAir.value.set(1+(c.haze-1)*(.25+.75*m),c.fog,c.deep,this.low),M.uGround.value.set(c.wet,c.white),this.gone[0]=(this.gone[0]+l[0]*i)%(ho*100),this.gone[1]=(this.gone[1]+l[1]*i)%(ho*100),M.uCloudIs.value.set(g,v,Math.abs(u.x)+Math.abs(u.y)>3e-6?Math.max(.011,c.cover):c.cover,c.thick),M.uCloudAt.value.set((a[0]-this.gone[0])/ho%1e3,(a[2]-this.gone[1])/ho%1e3,1/ho,0),M.uCloudKind.value.set(c.tower,c.soft,c.anvil),M.uSheets.value.set(c.mid,c.cells,c.cirrus,c.veil),M.uSheetsAt.value.set(f,FS);const x=1450*390*2;this.picture.p.cloud.uniforms.uGusts.value.set((a[0]-this.gone[0]*1.15)%x,(a[2]-this.gone[1]*1.15)%x);const y=this.sky.material.uniforms;y.uMoon.value=p.moon?Math.min(1,(-.09-this.sun.alt)*12)*(1-Math.min(1,c.cover*m)):0,this.night.update(t,p.lamps,performance.now()/1e3),this.picture.exposure=p.exposure,this.drops.update(this.roam,this.vel,c,s.alt<g+300?1:0,i)}show(t,e,i,s,a,r){const o=new O(0,0,-1).applyQuaternion(e.quaternion);o.y=0,o.normalize();const l=this.look.sun;this.shadows.update(this.roam,o,[...i,...s],a,Math.max(l[0],l[2]),Math.max(0,r)),this.bounce.update(this.roam,[...s,...i],a,r<1300),this.picture.render(t,e,a,this.since),this.since=[0,0,0]}}const OS=Wt+`in vec3 position; uniform mat4 projectionMatrix, viewMatrix; out vec3 vD;
void main() { gl_Position = vec4(position.xy, 1.0, 1.0); vec4 v = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0); vD = transpose(mat3(viewMatrix)) * (v.xyz / v.w); }`,BS=Wt+vn+`in vec3 vD; out vec4 o; uniform float uMoon;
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
}`;function HS(){const n=new ye;n.setAttribute("position",new oe([-1,-1,0,3,-1,0,-1,3,0],3));const t=new Jt(n,new Qe({glslVersion:We,vertexShader:OS,fragmentShader:BS,depthWrite:!1,depthFunc:ba,uniforms:{...zt,uMoon:{value:0}}}));return t.frustumCulled=!1,t.renderOrder=1,t}const tl=`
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
`;function va(n,t){this.x=n,this.y=t}va.prototype={clone(){return new va(this.x,this.y)},add(n){return this.clone()._add(n)},sub(n){return this.clone()._sub(n)},multByPoint(n){return this.clone()._multByPoint(n)},divByPoint(n){return this.clone()._divByPoint(n)},mult(n){return this.clone()._mult(n)},div(n){return this.clone()._div(n)},rotate(n){return this.clone()._rotate(n)},rotateAround(n,t){return this.clone()._rotateAround(n,t)},matMult(n){return this.clone()._matMult(n)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(n){return this.x===n.x&&this.y===n.y},dist(n){return Math.sqrt(this.distSqr(n))},distSqr(n){const t=n.x-this.x,e=n.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(n){return Math.atan2(this.y-n.y,this.x-n.x)},angleWith(n){return this.angleWithSep(n.x,n.y)},angleWithSep(n,t){return Math.atan2(this.x*t-this.y*n,this.x*n+this.y*t)},_matMult(n){const t=n[0]*this.x+n[1]*this.y,e=n[2]*this.x+n[3]*this.y;return this.x=t,this.y=e,this},_add(n){return this.x+=n.x,this.y+=n.y,this},_sub(n){return this.x-=n.x,this.y-=n.y,this},_mult(n){return this.x*=n,this.y*=n,this},_div(n){return this.x/=n,this.y/=n,this},_multByPoint(n){return this.x*=n.x,this.y*=n.y,this},_divByPoint(n){return this.x/=n.x,this.y/=n.y,this},_unit(){return this._div(this.mag()),this},_perp(){const n=this.y;return this.y=this.x,this.x=-n,this},_rotate(n){const t=Math.cos(n),e=Math.sin(n),i=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=i,this.y=s,this},_rotateAround(n,t){const e=Math.cos(n),i=Math.sin(n),s=t.x+e*(this.x-t.x)-i*(this.y-t.y),a=t.y+i*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=a,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:va};va.convert=function(n){if(n instanceof va)return n;if(Array.isArray(n))return new va(+n[0],+n[1]);if(n.x!==void 0&&n.y!==void 0)return new va(+n.x,+n.y);throw new Error("Expected [x, y] or {x, y} point format")};typeof TextDecoder>"u"||new TextDecoder("utf-8");const GS=14,Hi=16384,si=8;class Fs{constructor(t){this.city=t;const{ring:e,corner:i}=t;for(let s=0;s+1<e.length;s++){let a=1/0,r=-1/0,o=1/0,l=-1/0;for(let c=e[s];c<e[s+1];c++){const h=i[c*2],u=i[c*2+1];a=Math.min(a,h),r=Math.max(r,h),o=Math.min(o,u),l=Math.max(l,u)}for(let c=Math.floor(o/Fs.B);c<=Math.floor(l/Fs.B);c++)for(let h=Math.floor(a/Fs.B);h<=Math.floor(r/Fs.B);h++){const u=(c+64)*256+h+64;let d=this.bins.get(u);d||this.bins.set(u,d=[]),d.push(s)}}}bins=new Map;static B=Hi/64;ringOf(t){const{ring:e,corner:i}=this.city,s=[];for(let a=e[t];a<e[t+1];a++)s.push([i[a*2],i[a*2+1]]);return s}at(t,e,i){for(const s of this.bins.get((Math.floor(e/Fs.B)+64)*256+Math.floor(t/Fs.B)+64)??[]){if(i>this.city.rows[s*si+1]||i<this.city.rows[s*si])continue;const{ring:a,corner:r}=this.city;let o=!1;for(let l=a[s],c=a[s+1]-1;l<a[s+1];c=l++){const h=r[l*2],u=r[l*2+1],d=r[c*2],f=r[c*2+1];u>e!=f>e&&t<(d-h)*(e-u)/(f-u)+h&&(o=!o)}if(o)return s}return-1}}const Qt=2**GS,Ro=256,cr=8,$h=n=>Math.max(0,Math.min(cr-1,Math.floor(n/Hi*cr))),G1=1500,V1=260,VS=n=>G1+V1*n,WS=Wt+hi+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform sampler2D uRows; uniform float uUnit, uFar, uUp;
in vec4 vert; out vec3 vP; out vec3 vW; flat out vec3 vCol; flat out float vKind;
void main() {
  int b = int(vert.w) * 2; ivec2 at = ivec2(b % ${Ro}, b / ${Ro});
  vec4 r0 = texelFetch(uRows, at, 0), r1 = texelFetch(uRows, at + ivec2(1, 0), 0);
  float h = r0.y - r0.x;
  // it goes down into the ground with distance before it is dropped, and comes up out of it when its tile arrives
  vec3 mid = (modelMatrix * vec4(r0.z * uUnit, 0.0, r0.w * uUnit, 1.0)).xyz;
  float d = length(mid.xz), up = uUp * (1.0 - smoothstep(0.82, 1.0, d / min(uFar, ${G1.toFixed(1)} + ${V1.toFixed(1)} * h)));
  float y = vert.z > 0.5 ? mix(r0.x, r0.y, up) + (vert.z - 1.0) * 0.1 * up : r0.x;
  vW = vec3(vert.x * uUnit, y - r1.y, vert.y * uUnit);
  vec3 p = (modelMatrix * vec4(vW.x, y, vW.z, 1.0)).xyz;
  p = bend(p); vP = p; vCol = mod(floor(r1.x / vec3(65536.0, 256.0, 1.0)), 256.0) / 255.0; vKind = r1.w;
  gl_Position = up > 0.004 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,qS=Wt+vn+tl+`
in vec3 vP; in vec3 vW; flat in vec3 vCol; flat in float vKind; out vec4 o;
void main() {
  vec3 dx = dFdx(vP), dy = dFdy(vP), n = normalize(cross(dx, dy)); if (dot(n, vP) > 0.0) n = -n;
  vec3 look = n;
  if (n.y > 0.98) look = n = vec3(0.0, 1.0, 0.0); else if (n.y > 0.3) n = vec3(0.0, 1.0, 0.0); else look = n = normalize(vec3(n.x, 0.0, n.z) + 1e-6);
  stand(vP, look); float px = length(vP) * 0.0011 + 0.5 * max(length(dx), length(dy)) * 0.5;
  // from far off its lit rooms and the street at its foot are in the same pixel as its roof
  o = film(air(facade(vW, n, look, normalize(vP), vCol, vKind, px) + LAMP * uHour.y * 0.018 * smoothstep(1200.0, 6000.0, length(vP)), vP));
}`;class $S{constructor(t,e,i=5600){this.jobs=t,this.regions=e,this.far=i}group=new mn;tiles=new Map;asking=0;wanting=0;buildings=0;triangles=0;bytes=0;onTile=()=>{};update(t,e,i){this.wanting=0,this.triangles=0;const s=[];for(const[a,r]of[[t.at,this.far],[i,this.far*.7]]){const o=hn(a.lon),l=rn(a.lat),c=r/t.k;for(let h=Math.max(0,Math.floor((l-c)*Qt));h<=Math.min(Qt-1,Math.floor((l+c)*Qt));h++)for(let u=Math.floor((o-c)*Qt);u<=Math.floor((o+c)*Qt);u++){const d=(u%Qt+Qt)%Qt,f=`${d}/${h}`;let g=this.tiles.get(f);const v=gr*Math.cos(An((h+.5)/Qt)*Math.PI/180)/Qt;g??={x:d,y:h,key:f,city:null,plans:null,mesh:null,rows:null,own:new Map,bins:[],first:null,reach:new Float32Array(0),born:0,unit:v/Hi,width:v,failed:0,asked:!1,dist:0,hidden:new Set},g.dist=this.distance(g,t),!(g.dist>this.far&&a===t.at)&&(this.tiles.set(f,g),g.city||(this.wanting++,!g.asked&&e>g.failed&&!s.includes(g)&&s.push(g)))}}s.sort((a,r)=>a.dist-r.dist);for(const a of s){if(this.asking>=4)break;this.load(a,e)}for(const a of this.tiles.values()){if(a.dist=this.distance(a,t),!a.asked&&a.dist>this.far+a.width*1.6){this.drop(a);continue}const r=a.mesh;if(!r||!a.city)continue;a.born||(a.born=e);let o=0,l=a.reach.length;for(;o<l;){const d=o+l>>1;a.reach[d]>a.dist?o=d+1:l=d}const c=o?a.city.ends[o-1]:0;if(r.visible=c>0&&a.dist<this.far,!r.visible)continue;r.geometry.setDrawRange(0,c),this.triangles+=c/3,t.place(r,{mx:a.x/Qt,my:a.y/Qt,alt:0,k:a.width*Qt});const h=r.material.uniforms,u=Math.min(1,(e-a.born)/1.4);h.uFar.value=zt.uCity.value=this.far,h.uUp.value=u*u*(3-2*u)}}distance(t,e){const i=e.k/Qt,s=Kn((t.x+.5)/Qt-e.mx)*e.k,a=((t.y+.5)/Qt-e.my)*e.k;return Math.hypot(Math.max(0,Math.abs(s)-i/2),Math.max(0,Math.abs(a)-i/2))}async load(t,e){t.asked=!0,this.asking++;try{const i=await this.regions(t.x/Qt,t.y/Qt,(t.x+1)/Qt,(t.y+1)/Qt),s=(await this.jobs.ask({do:"city",x:t.x,y:t.y,regions:i})).city;t.city=s,t.plans=new Fs(s),t.first=s.rows.slice(),s.own.forEach((a,r)=>{const o=t.own.get(a);o?o.push(r):t.own.set(a,[r])}),t.bins=Array.from({length:cr*cr},()=>[]);for(const[a,r]of t.own)t.bins[$h(s.rows[r[0]*si+3])*cr+$h(s.rows[r[0]*si+2])].push(a);if(t.reach=Float32Array.from(s.ids,(a,r)=>VS(s.rows[r*si+1]-s.rows[r*si])),s.ids.length){const a=new ye,r=Math.max(1,Math.ceil(s.ids.length*2/Ro)),o=new Float32Array(Ro*r*4);o.set(s.rows),s.rows=o,a.setAttribute("vert",new se(s.vert,4)),a.setIndex(new se(s.idx,1));let l=1/0,c=-1/0;for(let h=0;h<s.ids.length;h++)l=Math.min(l,s.rows[h*si]),c=Math.max(c,s.rows[h*si+1]);a.boundingSphere=new Pa(new O(t.width/2,(l+c)/2,t.width/2),Math.hypot(t.width*.8,(c-l)/2+20)),t.rows=new Ms(o,Ro,r,wi,$i),t.rows.needsUpdate=!0,t.mesh=new Jt(a,new Qe({glslVersion:We,vertexShader:WS,fragmentShader:qS,uniforms:{...zt,uRows:{value:t.rows},uUnit:{value:t.unit},uFar:{value:this.far},uUp:{value:0}}})),t.mesh.visible=!1,this.group.add(t.mesh),this.buildings+=s.ids.length,this.bytes+=s.vert.byteLength+s.idx.byteLength+o.byteLength}this.onTile(t.key)}catch(i){t.failed=e+5,console.warn(`city ${t.key}:`,i.message)}finally{t.asked=!1,this.asking--}}drop(t){t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),t.rows.dispose(),this.buildings-=t.city.ids.length,this.bytes-=t.city.vert.byteLength+t.city.idx.byteLength+t.city.rows.byteLength),this.tiles.delete(t.key)}ready(t){return!!this.tiles.get(this.keyOf(t))?.city}keyOf(t){return`${Math.floor(hn(t.lon)*Qt)}/${Math.floor(rn(t.lat)*Qt)}`}at(t){const e=hn(t.lon)*Qt,i=rn(t.lat)*Qt,s=Math.floor(e),a=Math.floor(i),r=e-s,o=i-a,l=.06;for(const c of o<l?[0,-1]:o>1-l?[0,1]:[0])for(const h of r<l?[0,-1]:r>1-l?[0,1]:[0]){const u=this.tiles.get(`${((s+h)%Qt+Qt)%Qt}/${a+c}`),d=u?.plans?.at((r-h)*Hi,(o-c)*Hi,t.alt)??-1;if(d>=0)return{tile:u.key,id:u.city.own[d]}}return null}blocks(t,e,i,s){const a=[];for(let r=Math.floor(e*Qt);r<=Math.floor(s*Qt);r++)for(let o=Math.floor(t*Qt);o<=Math.floor(i*Qt);o++){const l=this.tiles.get(`${(o%Qt+Qt)%Qt}/${r}`),c=l?.city;if(!l||!c)continue;const h=(u,d)=>$h((u*Qt-d)*Hi);for(let u=h(e,r);u<=h(s,r);u++)for(let d=h(t,o);d<=h(i,o);d++)for(const f of l.bins[u*cr+d]){const g=l.own.get(f),v=g[0]*si,m=(l.x+c.rows[v+2]/Hi)/Qt,p=(l.y+c.rows[v+3]/Hi)/Qt;if(m<t||m>=i||p<e||p>=s)continue;const M=Math.min(...g.map(y=>c.base[y])),x=g.map(y=>({ring:l.plans.ringOf(y).map(([w,S])=>[(l.x+w/Hi)/Qt,(l.y+S/Hi)/Qt]),foot:c.rows[y*si],top:c.rows[y*si+1]})).filter(y=>y.top>M+1&&y.top>y.foot);x.length&&a.push({id:`${l.key}#${f}`,parts:x,ground:M})}}return a}paint(t,e){const i=this.tiles.get(t),s=i?.own.get(e)?.[0];if(!i?.city||s===void 0)return null;const a=i.city.rows,r=s*si,o=a[r+4];return{col:[(o>>16)/255,(o>>8&255)/255,(o&255)/255],kind:a[r+7],x:i.x/Qt,y:i.y/Qt,unit:i.width*Qt,base:a[r+5]}}write(t,e,i){const s=t.city;for(const a of t.own.get(e)??[]){const r=a*si,[o,l]=i(t.first[r],t.first[r+1],s.base[a]);s.rows[r]=o,s.rows[r+1]=l}t.rows&&(t.rows.needsUpdate=!0)}hide(t,e){const i=this.tiles.get(t);i?.city&&(i.hidden.add(e),this.write(i,e,(s,a,r)=>[r-40,r-40]))}cut(t,e,i){const s=this.tiles.get(t);s?.city&&(s.hidden.delete(e),this.write(s,e,(a,r,o)=>i<o+1||i<=a?[o-40,o-40]:[a,Math.min(r,i)]))}isHidden(t,e){return!!this.tiles.get(t)?.hidden.has(e)}static geo(t,e,i){return{lon:ki(t),lat:An(e),alt:i}}}const Tu=256,Ql=(n,t,e)=>{let i=Math.imul(n,1597334677)^Math.imul(t,-482951495)^Math.imul(e,668265263);return i=Math.imul(i^i>>>15,-2048144777),i=Math.imul(i^i>>>13,-1028477379),((i^i>>>16)>>>0)/4294967296},Rr=(n,t)=>(n%t+t)%t;function Wp(n,t,e,i){const s=Math.floor(n),a=Math.floor(t),r=n-s,o=t-a,l=r*r*r*(r*(r*6-15)+10),c=o*o*o*(o*(o*6-15)+10),h=(u,d)=>Ql(Rr(s+u,e),Rr(a+d,e),i);return(h(0,0)*(1-l)+h(1,0)*l)*(1-c)+(h(0,1)*(1-l)+h(1,1)*l)*c}function qp(n,t,e,i){const s=Math.floor(n),a=Math.floor(t);let r=9;for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++){const c=Rr(s+l,e),h=Rr(a+o,e),u=s+l+.1+.8*Ql(c,h,i)-n,d=a+o+.1+.8*Ql(c,h,i+1)-t,f=.45+.55*Ql(c,h,i+2);r=Math.min(r,Math.hypot(u,d)/f)}return Math.max(0,1-r)}function XS(){const n=Tu,t=new Float32Array(n*n),e=new Uint8Array(n*n*4),i=new Float32Array(n*n),s=new Float32Array(n*n);for(let u=0;u<n;u++)for(let d=0;d<n;d++){const f=d/n,g=u/n;let v=0,m=1,p=0,M=1;for(const x of[5,11,23,47,95]){const y=1-Math.abs(2*Wp(f*x+.3,g*x+.7,x,x)-1),w=y*y*M;v+=w*m,M=Math.min(1,.35+1.1*y),m*=.52}m=.5;for(const x of[4,9,19,41,83])p+=m*Wp(f*x,g*x,x,x+200),m*=.62;t[u*n+d]=v,i[u*n+d]=p,s[u*n+d]=Math.max(qp(f*19,g*19,19,7),.75*qp(f*37,g*37,37,17))}const a=u=>{let d=0,f=0;for(const g of u)d+=g;d/=u.length;for(const g of u)f+=(g-d)**2;return[d,Math.sqrt(f/u.length)]},[r,o]=a(i),[l,c]=a(s),h=u=>Math.max(0,Math.min(255,Math.round(u)));for(let u=0;u<n;u++)for(let d=0;d<n;d++){const f=u*n+d,g=(v,m)=>t[Rr(u+m,n)*n+Rr(d+v,n)];e[f*4]=h(128+(g(1,0)-g(-1,0))*330),e[f*4+1]=h(128+(g(0,1)-g(0,-1))*330),e[f*4+2]=h(128+(i[f]-r)/o*46),e[f*4+3]=h(128+(s[f]-l)/c*46)}return e}const W1={spruce:{h:17,r:2.7,y:"fall",c:3033648},fir:{h:34,r:4,y:"fall",c:2902572},pine:{h:18,r:3.1,y:"fall",c:4612154},ponderosa:{h:24,r:3.5,y:"fall",c:5005880},larch:{h:18,r:2.7,y:"fall",c:7176256},birch:{h:14,r:2.6,y:"fall",c:7178818},aspen:{h:15,r:2.3,y:"fall",c:7639626},oak:{h:14,r:5,y:"fall",c:5073711},beech:{h:21,r:4.4,y:"fall",c:5403700},cypress:{h:14,r:1.2,y:"fall",c:2834472},stonepine:{h:14,r:4.8,y:"fall",c:4678970},olive:{h:5.5,r:2.7,y:"fall",c:7766876},acacia:{h:8,r:5.2,y:"fall",c:7306303},baobab:{h:15,r:5.4,y:"fall",c:6845500},jungle:{h:25,r:4.8,y:"fall",c:3495978},emergent:{h:43,r:9,y:"fall",c:4154160},junglepalm:{h:15,r:3.4,y:"fall",c:5075508},datepalm:{h:13,r:3.6,y:"fall",c:6650440},mangrove:{h:8,r:3.6,y:"fall",c:4153134},eucalypt:{h:19,r:4.2,y:"fall",c:6846284},saguaro:{h:8,r:1.1,y:"fall",c:5795912},joshua:{h:5.5,r:2.2,y:"fall",c:7107656},juniper:{h:4.6,r:2.1,y:"fall",c:5004346},krummholz:{h:1.9,r:2.2,y:"flat",c:3426607},baldcypress:{h:21,r:3.2,y:"fall",c:6123584},bamboo:{h:10,r:2.4,y:"fall",c:7178810},treefern:{h:6,r:2.8,y:"fall",c:4943918},thorn:{h:4.6,r:2.4,y:"fall",c:7041092},snag:{h:10,r:.9,y:"fall",c:8747628},sage:{h:1.1,r:.9,y:"flat",c:8751728},creosote:{h:1.8,r:1.1,y:"flat",c:6713404},shrub:{h:2.4,r:1.6,y:"flat",c:5071668},ocotillo:{h:4,r:1.3,y:"flat",c:7043652},cholla:{h:1.6,r:.8,y:"flat",c:9869922},agave:{h:1,r:.8,y:"flat",c:8031340},fern:{h:.9,r:.9,y:"flat",c:5537850},palmetto:{h:1.6,r:1.3,y:"flat",c:6258242},heather:{h:.5,r:.8,y:"flat",c:7232092},spinifex:{h:.9,r:.9,y:"flat",c:10525274},vine:{h:1.7,r:1,y:"flat",c:6258744},boulder:{h:1.5,r:1.3,y:"kick",c:9275002},slab:{h:2.2,r:1.9,y:"kick",c:9732974},scree:{h:.7,r:1.6,y:"kick",c:9077624},termite:{h:2.6,r:.9,y:"kick",c:10119748},log:{h:.6,r:2.6,y:"kick",c:7628634},tuft:{h:.6,r:.45,y:"flat",c:9211984},tallgrass:{h:1.3,r:.6,y:"flat",c:10130770},reeds:{h:2.3,r:.6,y:"flat",c:8358474},flowers:{h:.45,r:.45,y:"flat",c:8228936},wheat:{h:.9,r:.8,y:"flat",c:12626016},corn:{h:2.4,r:.7,y:"flat",c:7178812},rice:{h:.8,r:.7,y:"flat",c:8823626}},da=Object.keys(W1);Object.fromEntries(da.map((n,t)=>[n,t]));const YS="What grows: RESOLVE Ecoregions 2017, CC BY 4.0",jS=0,ja=1,Xh=2,$p=3,Ul=4,Vn=5,KS={spruce:ja,fir:ja,pine:ja,ponderosa:ja,larch:ja,baldcypress:ja,junglepalm:Xh,datepalm:Xh,treefern:Xh,cypress:$p,saguaro:$p,acacia:Ul,stonepine:Ul,baobab:Ul,emergent:Ul,juniper:Vn,joshua:Vn,krummholz:Vn,sage:Vn,creosote:Vn,shrub:Vn,ocotillo:Vn,cholla:Vn,agave:Vn,palmetto:Vn,heather:Vn,mangrove:Vn,bamboo:Vn,spinifex:Vn},ZS=new Set(["larch","birch","aspen","oak","beech","baldcypress"]),JS=n=>{const t=n/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},QS=`
// its leaves' colour, and how wide it is to its height
const vec4 PLANT[${da.length}] = vec4[${da.length}](${da.map(n=>{const t=W1[n];return`vec4(${[16,8,0].map(e=>(JS(t.c>>e&255)*.72).toFixed(4)).join(", ")}, ${(t.r/t.h).toFixed(3)})`}).join(", ")});
// its form, and 8 more if it is bare in winter
const int FORM[${da.length}] = int[${da.length}](${da.map(n=>(KS[n]??jS)+(ZS.has(n)?8:0)).join(", ")});
`;function tE(n,t){const e=(t+(n<0?6:0))%12,i=Math.abs(n),s=Math.max(0,Math.min(1,(i-29)/9)),a=Math.max(0,Math.min(1,(48-i)/20)),r=(h,u,d)=>Math.max(0,Math.min(1,(h-u)/(d-u))),o=9+a,l=4.4-a,c=e>7?r(e,o+.9,o+1.8):1-r(e,l-.6,l+.3);return[s*(e>7?r(e,o,o+.8):e<l?1:0),s*c]}const eE=1,Xp=2,Yp=3,nE=4,Yh=5,iE=10,jp=13,Au=32,jh=40,q1=64,Kh=3.3,sE=[[.2,.2,.18],[.235,.225,.205],[.072,.118,.034],[.05,.07,.026],[.33,.3,.26],[.06,.15,.038],[.055,.135,.125],[.52,.44,.31],[.27,.205,.14],[.088,.088,.092],[.17,.15,.135],[.26,.235,.2],[.24,.22,.2],[.012,.05,.07],[.3,.16,.1],[.3,.265,.21]],aE=[.066,.067,.071],rE=[.31,.3,.28],Kp=16,Zh=n=>`vec3(${n.map(t=>t.toFixed(4)).join(", ")})`,$1=`
const vec3 KINDS[16] = vec3[16](${sE.map(Zh).join(", ")});
const vec3 ASPHALT = ${Zh(aE)}, WALK = ${Zh(rE)};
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
  float hd = float(lanes) * ${(Kh/2).toFixed(2)}, lane = (a + hd) / ${Kh.toFixed(1)}, soft = 1.0 - smoothstep(0.4, 2.0, px);
  if (abs(a) < hd) c *= 1.0 + soft * (0.10 * cos((lane - 0.5) * 12.566) - 0.02);
  if (px > 1.6) return c;
  float white = 0.0, gold = 0.0, i = floor(lane + 0.5), x = (lane - i) * ${Kh.toFixed(1)}, fade = 1.0 - smoothstep(0.7, 1.6, px);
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
`,hr=1024,vo=512,ds=4,X1=`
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
`,Ru=14,Ae=2**Ru,fs=32,oE=2300,lE=900,Ka=1e3,Ns=1100,Y1=`
uniform float uFront;
// leave: how near a thing is to where it is seen last
float grown(vec3 at, float rank, float near, float far, out float leave) {
  float d = length(at), to = near + (far - near) * pow(1.0 - rank, 2.2); leave = d / to;
  // where streets have only just come they come up a few at a time, over a second and more, and not as a front
  float g = clamp((to - d) / (0.28 * to + 25.0), 0.0, 1.0) * clamp((uFront - length(at.xz) - 900.0 * rank) / 500.0, 0.0, 1.0);
  float b = g - 1.0; return g <= 0.0 ? 0.0 : 1.0 + 2.3 * b * b * b + 1.3 * b * b;
}`,Jh=Wt+hi+Y1+QS+X1+`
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
}`,Zp=Wt+vn+`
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
}`,Qh=Wt+hi+Y1+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
in vec3 position, normal; in vec4 at; in vec4 how; out vec3 vP, vN, vQ; flat out vec4 vHow;
void main() {
  vec3 o = (modelMatrix * vec4(at.xyz, 1.0)).xyz; float leave, g = grown(o, how.x, 420.0, ${Ns.toFixed(1)}, leave), c = cos(at.w), s = sin(at.w), kind = floor(how.z * 255.0 + 0.5);
  vec3 q = position; if (kind > 0.5 && kind < 1.5) q *= vec3(1.25, 1.45, 1.08); q *= 0.94 + 0.12 * how.w;
  vec3 p = bend(o + vec3(q.x * c - q.z * s, q.y, q.x * s + q.z * c) * g); vP = p; vQ = position; vHow = vec4(how.y, kind, how.w, how.x); vN = vec3(normal.x * c - normal.z * s, normal.y, normal.x * s + normal.z * c);
  gl_Position = g > 0.0 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,t0=Wt+vn+`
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
}`,Jp=Wt+hi+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uFront, uFar; in vec3 position; in vec4 road; out vec3 vP, vW; out vec3 vA; flat out int vCode;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float up = clamp((uFront - length(p.xz)) / 500.0, 0.0, 1.0) * (1.0 - smoothstep(0.84, 0.99, length(p) / uFar)); up = up * up * (3.0 - 2.0 * up);
  p.y -= (1.0 - up) * 70.0; p = bend(p); vP = p; vW = position; vA = road.xyw; vCode = int(road.z + 0.5);
  gl_Position = up > 0.0 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,Qp=Wt+vn+tl+$1+`
in vec3 vP, vW, vA; flat in int vCode; out vec4 o;
void main() {
  vec3 dx = dFdx(vP), dy = dFdy(vP), n = normalize(cross(dx, dy) + 1e-9); if (dot(n, vP) > 0.0) n = -n; float px = max(length(dx), length(dy)); vec3 c; stand(vP, n);
  if (vCode >= ${q1}) { c = painted(asphalt(vW.xz, px), vA.x, vA.z, vA.y, vCode, px); }
  else if (vCode == ${Au}) c = rails(vec3(0.15, 0.135, 0.12), vA.x, vA.y, px);
  else { float fine = 1.0 - smoothstep(0.2, 1.4, px); c = vec3(0.29, 0.28, 0.265) * (0.86 + 0.22 * noise(vec2(vA.y * 0.12, vW.y * 0.3)) + 0.16 * fine * (noise(vec2(vA.y * 1.4, vW.y * 2.0)) - 0.5)); c *= 1.0 - 0.3 * fine * band(vA.y / 12.0, 0.0, 0.02, px / 12.0); }
  // its lamps, what they come to between them
  o = film(air(c * (light(n) + LAMP * uHour.y * 3.2 * max(n.y, 0.0)), vP));
}`;function tm(n,t){const e=[],i=[],s=(r,o)=>{for(let l=0;l+1<o;l++)for(let c=0;c<n;c++){const h=r+l*(n+1)+c,u=h+n+1;i.push(h,u,h+1,h+1,u,u+1)}};for(const[r,o]of[[1,t],[0,2]]){const l=e.length/3;for(let c=0;c<o;c++)for(let h=0;h<=n;h++)e.push(h/n,c/(o-1),r);s(l,o)}const a=new ye;return a.setAttribute("position",new oe(e,3)),a.setIndex(i),a}function cE(){const n=[],t=[],e=[],i=(a,r,o,l,c,h=a,u=r,d=c)=>{const f=[[a,o,-c],[r,o,-c],[r,o,c],[a,o,c],[h,l,-d],[u,l,-d],[u,l,d],[h,l,d]];for(const[g,v,m,p,M]of[[4,7,6,5,[0,1,0]],[0,4,5,1,[0,0,-1]],[2,6,7,3,[0,0,1]],[1,5,6,2,[1,0,0]],[3,7,4,0,[-1,0,0]]]){const x=n.length/3;for(const y of[g,v,m,p])n.push(...f[y]),t.push(...M);e.push(x,x+1,x+2,x,x+2,x+3)}};i(-2.25,2.25,.22,.92,.9),i(-1.7,.95,.92,1.46,.84,-1.2,.3,.7);const s=new ye;return s.setAttribute("position",new oe(n,3)),s.setAttribute("normal",new oe(t,3)),s.setIndex(e),s}const hE=[[-11,49.5,2,61],[122,24,146,46],[112,-44,180,-10],[68,5,90,36],[16,-35,41,-15],[97,1,106,21],[29,-12,42,5]];class uE{constructor(t,e){this.jobs=t,this.regions=e,this.none=new Ms(new Uint8Array(4),1,1),this.none.needsUpdate=!0,this.carAt.setUsage(Sr),this.carHow.setUsage(Sr),this.cars=new Jt(this.instanced(this.car,this.carAt,this.carHow),this.material(Qh,t0,{value:1e9})),this.cars.frustumCulled=!1,this.group.add(this.cars)}group=new mn;none;gold={value:1};picture=null;was=0;reach={value:2800};tiles=new Map;near=tm(8,7);far=tm(5,5);car=cE();cars;carAt=new Un(new Float32Array(Ka*4),4);carHow=new Un(new Uint8Array(Ka*4),4,!0);asking=0;left=!1;cabs=!1;wanting=0;bytes=0;moving=0;ms=[];plenty=1;material(t,e,i,s=Qi){return new Qe({glslVersion:We,vertexShader:t,fragmentShader:e,side:s,uniforms:{...zt,uFront:i,uFar:this.reach,uGold:this.gold}})}tone_=new O;instanced(t,e,i){const s=new js;s.index=t.index;for(const a of Object.keys(t.attributes))s.setAttribute(a,t.getAttribute(a));return s.setAttribute("at",e),s.setAttribute("how",i),s.instanceCount=0,s}distance(t,e){const i=e.k/Ae,s=Kn((t.x+.5)/Ae-e.mx)*e.k,a=((t.y+.5)/Ae-e.my)*e.k;return Math.hypot(Math.max(0,Math.abs(s)-i/2),Math.max(0,Math.abs(a)-i/2))}update(t,e,i,s){const a=Math.max(0,Math.min(.1,e-this.was));this.was=e,this.wanting=0;const r=this.reach.value,o=[],{lon:l,lat:c}=t.at;if(this.gold.value=l<-30?1:0,this.left=hE.some(([h,u,d,f])=>l>h&&l<d&&c>u&&c<f),this.cabs=l>-74.05&&l<-73.85&&c>40.68&&c<40.9,s<oE&&s>-500)for(const[h,u]of[[t.at,r],[i,r*.5]]){const d=hn(h.lon),f=rn(h.lat),g=u/t.k;for(let v=Math.max(0,Math.floor((f-g)*Ae));v<=Math.min(Ae-1,Math.floor((f+g)*Ae));v++)for(let m=Math.floor((d-g)*Ae);m<=Math.floor((d+g)*Ae);m++){const p=(m%Ae+Ae)%Ae,M=`${p}/${v}`;let x=this.tiles.get(M);if(!x){if(x={x:p,y:v,key:M,width:gr*Math.cos(An((v+.5)/Ae)*Math.PI/180)/Ae,s:null,field:null,mean:null,deck:null,chunks:[],bins:new Map,born:0,dist:0,asked:!1,failed:0,tint:0,mats:[],bytes:0,lines:[],front:{value:0},low:0,high:0},x.dist=this.distance(x,t),h===t.at&&x.dist>r)continue;this.tiles.set(M,x)}x.s||(this.wanting++,!x.asked&&e>x.failed&&!o.includes(x)&&o.push(x))}}o.sort((h,u)=>this.distance(h,t)-this.distance(u,t));for(const h of o){if(this.asking>=2)break;this.load(h,e)}for(const h of this.tiles.values()){if(h.dist=this.distance(h,t),!h.asked&&h.dist>r+h.width){this.drop(h);continue}if(!h.s)continue;h.born||(h.born=e),h.front.value=Math.max(0,h.dist-100)+(e-h.born)*lE;const u=h.mats[0].uniforms,d=this.picture?.(Ru,h.x,h.y)??null;if(d){u.uMap.value=d.tex,u.uMapAt.value.set(...d.at);const p=u.uTone.value;h.tint?p.lerp(this.tone_.set(...d.tone),1-Math.exp(-a/.5)):p.set(...d.tone),h.tint=Math.min(1,h.tint+.01+a)}else h.tint=0,u.uMap.value=this.none;u.uTint.value=h.tint;const f={mx:h.x/Ae,my:h.y/Ae,alt:0,k:h.width*Ae};h.deck&&(h.deck.visible=h.dist<r,t.place(h.deck,f));const g=Kn(f.mx-t.mx)*t.k,v=(f.my-t.my)*t.k,m=h.width/ds/2;for(const p of h.chunks){const M=Math.hypot(Math.max(0,Math.abs(g+p.x)-m),Math.max(0,s-40),Math.max(0,Math.abs(v+p.z)-m));if(p.trees){const x=this.count(p.ranks,M,420,r);if(p.trees.visible=x>0,x){const y=p.trees.geometry,w=M<500?this.near:this.far;y.index!==w.index&&(y.index=w.index,y.setAttribute("position",w.getAttribute("position"))),y.instanceCount=x,t.place(p.trees,f)}}if(p.cars){const x=this.count(p.carRanks,M,420,Ns);p.cars.visible=x>0,x&&(p.cars.geometry.instanceCount=x,t.place(p.cars,f))}}}this.drive(t,e,s)}count(t,e,i,s){if(e>=s)return 0;const a=(e<=i?1:1-((e-i)/(s-i))**(1/2.2))*255*this.plenty;let r=0,o=t.length;for(;r<o;){const l=r+o>>1;t[l]<=a?r=l+1:o=l}return r}drive(t,e,i){let s=0;const a=this.carAt.array,r=this.carHow.array;if(i<Ns)for(const o of this.tiles.values()){if(!o.s||o.dist>Ns||s>=Ka)continue;const l=Kn(o.x/Ae-t.mx)*t.k,c=(o.y/Ae-t.my)*t.k,h=t.k/(o.width*Ae);for(let u=0;u<o.lines.length&&s<Ka;u++){const{r:d,s:f,box:g}=o.lines[u],v=d.p,m=f.length,p=f[m-1],M=Math.floor(p/d.gap);if(!M)continue;const x=Math.max(0,g[0]*h+l,-(g[2]*h+l)),y=Math.max(0,g[1]*h+c,-(g[3]*h+c)),w=x*x+y*y+i*i;if(w>Ns*Ns)continue;const S=w<=420*420?255:255*(1-((Math.sqrt(w)-420)/(Ns-420))**(1/2.2)),E=p/M;for(let A=0;A<d.lanes&&s<Ka;A++){const b=(A+.5)*3.3-d.hd,_=!d.one&&(d.lanes===1?!1:b<0!==this.left),T=e*d.v*(.85+.3*((u*7+A*13)%10/10))*(_?-1:1)+u*37.3+A*11.9,C=Math.floor(T/E),I=T-C*E;for(let U=0;U<M&&s<Ka;U++){const H=((U-C)%M+M)%M,F=(Math.imul(H+1,2654435761)^Math.imul(u+3,1597334677)^Math.imul(A+5,951274213))>>>0,N=F>>>8&255;if(N>S||(F&255)>235-60*(1-this.plenty))continue;const z=I+U*E;let X=1,J=m-1;for(;X<J;){const Mt=X+J>>1;f[Mt]<z?X=Mt+1:J=Mt}const Q=Math.max(.01,f[X]-f[X-1]),it=Math.min(1,(z-f[X-1])/Q),nt=X*3-3,ut=(v[nt+3]-v[nt])/Q,mt=(v[nt+5]-v[nt+2])/Q,Y=(v[nt]+(v[nt+3]-v[nt])*it-mt*b)*h+l,Z=(v[nt+2]+(v[nt+5]-v[nt+2])*it+ut*b)*h+c,dt=420+(Ns-420)*(1-N/255)**2.2;if(Y*Y+Z*Z+i*i>dt*dt)continue;const Lt=Math.min(1,Math.min(z,p-z)/14);a[s*4]=Y,a[s*4+1]=v[nt+1]+(v[nt+4]-v[nt+1])*it-t.alt+.05-(1-Lt)*2.2,a[s*4+2]=Z,a[s*4+3]=Math.atan2(mt,ut)+(_?Math.PI:0),r[s*4]=N,r[s*4+1]=F>>>15&255,r[s*4+2]=this.cabs&&(F>>>23&7)<3?2:(F>>>26)%8===0?1:0,r[s*4+3]=F>>>3&255,s++}}}}this.moving=s,this.cars.geometry.instanceCount=s,this.cars.visible=s>0,s&&(this.carAt.needsUpdate=this.carHow.needsUpdate=!0)}async load(t,e){t.asked=!0,this.asking++;let i=0;try{const s=await this.jobs.ask({do:"street",x:t.x,y:t.y,regions:await this.regions(t.x/Ae,t.y/Ae,(t.x+1)/Ae,(t.y+1)/Ae)}),a=s.street;this.ms.push(s.ms??0),t.field=new Ms(a.field,hr,hr),t.field.needsUpdate=!0,t.mean=new Ms(a.mean,vo,vo),t.mean.generateMipmaps=!0,t.mean.minFilter=yi,t.mean.magFilter=Ie,t.mean.anisotropy=4,t.mean.needsUpdate=!0;for(const h of[t.field,t.mean])h.onUpdate=()=>{h.image={data:null,width:h.image.width,height:h.image.height},h.onUpdate=null};i+=hr*hr*4+Math.round(vo*vo*16/3);const r=this.material(Jh,Zp,t.front,Fe),o=this.material(Qh,t0,t.front),l=this.material(Jp,Qp,t.front,Fe);if(t.mats=[r,o,l],Object.assign(r.uniforms,{uMap:{value:this.none},uMapAt:{value:new O(0,0,1)},uTone:{value:new O(1,1,1)},uTint:{value:0},uWide:{value:t.width}}),a.deck){const h=new ye;h.setAttribute("position",new se(a.deck.pos,3)),h.setAttribute("road",new se(a.deck.road,4)),h.setIndex(new se(a.deck.idx,1)),h.computeBoundingSphere(),h.boundingSphere.radius+=80,t.deck=new Jt(h,l),this.group.add(t.deck),i+=a.deck.pos.byteLength+a.deck.road.byteLength+a.deck.idx.byteLength,t.low=1/0,t.high=-1/0;for(let u=0;u<a.spans.length;u+=7){const d=a.spans,f=d[u+6],g=v=>Math.max(0,Math.min(fs-1,Math.floor(v/t.width*fs)));t.low=Math.min(t.low,d[u+1],d[u+4]),t.high=Math.max(t.high,d[u+1],d[u+4]);for(let v=g(Math.min(d[u+2],d[u+5])-f);v<=g(Math.max(d[u+2],d[u+5])+f);v++)for(let m=g(Math.min(d[u],d[u+3])-f);m<=g(Math.max(d[u],d[u+3])+f);m++){const p=t.bins.get(v*fs+m);p?p.push(u):t.bins.set(v*fs+m,[u])}}}const c=(h,u,d,f)=>{const g=u?h.ends[u-1]:0,v=h.ends[u];if(v<=g)return[null,new Uint8Array(0)];const m=h.at.slice(g*4,v*4),p=h.how.slice(g*4,v*4),M=this.instanced(d,new Un(m,4),new Un(p,4,!0));let x=1/0,y=-1/0;for(let E=1;E<m.length;E+=4)x=Math.min(x,m[E]),y=Math.max(y,m[E]);const w=t.width/ds;M.boundingSphere=new Pa(new O((u%ds+.5)*w,(x+y)/2+6,(Math.floor(u/ds)+.5)*w),Math.hypot(w*.71,(y-x)/2+16)+12);const S=new Jt(M,f);return S.visible=!1,this.group.add(S),i+=m.byteLength+p.byteLength,[S,Uint8Array.from({length:v-g},(E,A)=>p[A*4])]};for(let h=0;h<ds*ds;h++){const[u,d]=c(a.trees,h,this.far,r),[f,g]=c(a.parked,h,this.car,o),v=t.width/ds;t.chunks.push({trees:u,cars:f,ranks:d,carRanks:g,x:(h%ds+.5)*v,z:(Math.floor(h/ds)+.5)*v})}t.lines=a.runs.map(h=>{const u=h.p.length/3,d=new Float32Array(u),f=[1/0,1/0,-1/0,-1/0];for(let g=0;g<u;g++){const v=h.p[g*3],m=h.p[g*3+2];g&&(d[g]=d[g-1]+Math.hypot(v-h.p[g*3-3],m-h.p[g*3-1])),f[0]=Math.min(f[0],v),f[1]=Math.min(f[1],m),f[2]=Math.max(f[2],v),f[3]=Math.max(f[3],m)}return{r:h,s:d,box:f}}),a.field=a.mean=new Uint8Array(0),a.trees=a.parked={at:new Float32Array(0),how:new Uint8Array(0),ends:new Uint32Array(0)},a.deck=null,t.s=a,t.bytes=i,this.bytes+=i}catch(s){t.failed=e+6,console.warn(`street ${t.key}:`,s.message)}finally{t.asked=!1,this.asking--}}drop(t){for(const e of[t.deck,...t.chunks.flatMap(i=>[i.trees,i.cars])])if(e)if(this.group.remove(e),e===t.deck)e.geometry.dispose();else{const i=e.geometry;for(const s of Object.keys(i.attributes))s!=="at"&&s!=="how"&&i.deleteAttribute(s);i.index=null,i.dispose()}this.bytes-=t.bytes,t.field?.dispose(),t.mean?.dispose();for(const e of t.mats)e.dispose();this.tiles.delete(t.key)}of(t,e,i){const s=2**(t-Ru),a=this.tiles.get(`${Math.floor(e/s)}/${Math.floor(i/s)}`);return a?.s&&a.field?{field:a.field,mean:a.mean,at:[e/s%1,i/s%1,1/s],front:a.front.value}:null}at(t){const e=hn(t.lon)*Ae,i=rn(t.lat)*Ae,s=this.tiles.get(`${Math.floor(e)}/${Math.floor(i)}`);if(!s?.s||!s.deck||t.alt>s.high+1.2||t.alt<s.low-2)return!1;const a=(e-s.x)*s.width,r=(i-s.y)*s.width,o=s.s.spans;for(const l of s.bins.get(Math.min(fs-1,Math.floor(r/s.width*fs))*fs+Math.min(fs-1,Math.floor(a/s.width*fs)))??[]){const c=o[l+3]-o[l],h=o[l+5]-o[l+2],u=Math.max(0,Math.min(1,((a-o[l])*c+(r-o[l+2])*h)/Math.max(.01,c*c+h*h)));if(Math.hypot(a-o[l]-c*u,r-o[l+2]-h*u)<o[l+6]&&Math.abs(o[l+1]+(o[l+4]-o[l+1])*u-.3-t.alt)<1.2)return!0}return!1}ready(t){return!!this.tiles.get(`${Math.floor(hn(t.lon)*Ae)}/${Math.floor(rn(t.lat)*Ae)}`)?.s}get count_(){let t=0;for(const e of this.tiles.values())e.s&&t++;return{tiles:t,bytes:this.bytes,moving:this.moving}}warm(){const t=new Un(new Float32Array([0,0,-50,5]),4),e=new Un(new Uint8Array(4),4,!0),i=(a,r,o)=>{const l=this.instanced(a,t,e);return l.instanceCount=1,new Jt(l,this.material(r,o,{value:1e9},r===Jh?Fe:Qi))},s=new ye;return s.setAttribute("position",new oe([0,0,-50,1,0,-50,0,1,-50],3)),s.setAttribute("road",new oe(new Float32Array(12),4)),[i(this.near,Jh,Zp),i(this.car,Qh,t0),new Jt(s,this.material(Jp,Qp,{value:1e9},Fe))]}}const Tn=32,Cu=64,Co=Cu+2;function dE(){const n=Tn+1,t=[];for(let e=0;e<Tn;e++)t.push(e);for(let e=0;e<Tn;e++)t.push(e*n+Tn);for(let e=Tn;e>0;e--)t.push(Tn*n+e);for(let e=Tn;e>0;e--)t.push(e*n);return t}function fE(){const n=Tn+1,t=[],e=dE();for(let i=0;i<Tn;i++)for(let s=0;s<Tn;s++){const a=i*n+s,r=a+1,o=a+n,l=o+1;t.push(a,o,r,r,o,l)}return e.forEach((i,s)=>{const a=e[(s+1)%e.length],r=n*n+s,o=n*n+(s+1)%e.length;t.push(i,a,r,a,o,r)}),Uint16Array.from(t)}function em(n,t,e){const i=Tn+1,s=Math.max(0,Math.min(Tn-1e-6,t*Tn)),a=Math.max(0,Math.min(Tn-1e-6,e*Tn)),r=Math.floor(s),o=Math.floor(a),l=s-r,c=a-o,h=o*i+r;return l+c<=1?n[h]+(n[h+1]-n[h])*l+(n[h+i]-n[h])*c:n[h+i+1]+(n[h+i]-n[h+i+1])*(1-l)+(n[h+1]-n[h+i+1])*(1-c)}const Za=6,nm=16,e0=1.9,im=24576,sm=.7,am=4,Ja=(n,t,e)=>n*2**34+t*2**17+e,pE=Wt+hi+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uWidth, uEyeSplit, uFresh; uniform vec4 uCoarse; uniform vec3 uTone[4], uToneUp[4];
in vec4 vert; in vec2 slope; out vec3 vP; out vec2 vUv; out vec2 vSlope; out float vMorph; out float vH; out vec3 vTone, vToneUp;
void main() {
  vec3 p = (modelMatrix * vec4(vert.x * uWidth, 0.0, vert.y * uWidth, 1.0)).xyz;
  float d = length(vec3(p.x, p.y + vert.z, p.z));
  vec2 k = vert.xy; vTone = mix(mix(uTone[0], uTone[1], k.x), mix(uTone[2], uTone[3], k.x), k.y); vToneUp = mix(mix(uToneUp[0], uToneUp[1], k.x), mix(uToneUp[2], uToneUp[3], k.x), k.y);
  vMorph = max(max(smoothstep(0.58, 0.98, d / uEyeSplit), uFresh), mix(mix(uCoarse.x, uCoarse.y, k.x), mix(uCoarse.z, uCoarse.w, k.x), k.y));
  vH = mix(vert.z, vert.w, vMorph); p.y += vH;
  // the skirt is the rim's own ground hung down: it says the rim's height, or a sea has a line of land round every tile of it; and the rim's place, or it lies in
  // the shade of the ground over it, and from space, where depth is counted in kilometres and it shows through, every tile had a dashed line round it
  float hung = gl_VertexID >= ${(Tn+1)**2} ? max(6.0, uWidth * 0.03) : 0.0; vH += hung;
  p = bend(p); vP = p + vec3(0.0, hung, 0.0); vUv = vert.xy; vSlope = slope;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,mE=Wt+vn+tl+$1+X1+`
uniform sampler2D uField, uMean; uniform vec4 uStreetAt; uniform float uFront, uStreetFar;
uniform float uCity; uniform sampler2D uNight, uWaters; uniform vec4 uNightAt, uWatersAt; uniform sampler2D uMap, uUp; uniform vec4 uMapAt, uUpAt; uniform vec2 uCorner; uniform float uSpan; uniform sampler2D uRelief, uReliefUp; uniform vec3 uReliefAt; uniform vec4 uLine; uniform float uSide;
in vec3 vP; in vec2 vUv; in vec2 vSlope; in float vMorph; in float vH; in vec3 vTone, vToneUp; out vec4 o;
// a kind of ground, up close: grass is mown or not, paving is laid
vec3 kindOf(int k, vec2 w, float px) {
  vec3 c = KINDS[k]; float fine = 1.0 - smoothstep(0.2, 0.9, px), mid = 1.0 - smoothstep(1.0, 5.0, px);
  if (k == ${Xp} || k == ${Yp} || k == ${Yh}) { c *= 1.0 + mid * 0.5 * (noise(w * 0.16) - 0.5) + fine * 0.6 * (noise(w * 2.3) - 0.5); if (k == ${Yh}) c *= 1.0 + 0.16 * mid * (step(0.5, fract(w.x / 11.0)) - 0.5); }
  else if (k == ${eE} || k == ${nE}) c *= 1.0 + mid * 0.42 * (h21(floor(w / 13.0)) - 0.5) + mid * 0.24 * (noise(w * 0.21) - 0.5) + fine * 0.18 * (noise(w * 2.9) - 0.5);
  else c *= 1.0 + mid * 0.3 * (noise(w * 0.2) - 0.5) + fine * 0.3 * (noise(w * 1.9) - 0.5);
  return c;
}
// Ground nobody has built on. The photograph says what colour it is, a pixel to ten metres or to thirty; what it is made of is told from that colour, from how
// it leans and how it lies, and drawn from one small picture (grain.ts) at three sizes, each gone before it could shimmer, and before so many of it are in view that they are a grid: from space
// the widest was one, all over the Sahara.
Land wild(vec3 c, vec3 n, vec2 w, float h, float hollow, float px) {
  Land l; float steep = 1.0 - smoothstep(0.64, 0.86, n.y); c = tones(c, steep, h, l);
  vec4 A = texture(uGrain, w / 96.0) * 2.0 - 1.0, B = texture(uGrain, w.yx * vec2(1.0, -1.0) / 768.0) * 2.0 - 1.0, E = texture(uGrain, -w / 6144.0) * 2.0 - 1.0; B *= 1.0 - smoothstep(9.0, 34.0, px); E *= 1.0 - smoothstep(18.0, 80.0, px); l.a = A.b; l.b = B.b; l.e = E.b;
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
  vec2 q = uv * ${hr}.0 - 0.5; ivec2 b = ivec2(floor(q)); vec2 f = q - vec2(b); int at = (f.x > 0.5 ? 1 : 0) + (f.y > 0.5 ? 2 : 0);
  ivec4 t[4]; float share[4];
  for (int i = 0; i < 4; i++) { ivec2 o = ivec2(i & 1, i >> 1); t[i] = ivec4(texelFetch(uField, clamp(b + o, ivec2(0), ivec2(${hr-1})), 0) * 255.0 + 0.5); share[i] = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y); }
  // the kerb lies between texels; what is along and across is the nearest's, helped by those that speak of the same road
  float edge = 0.0, wet = 0.0, a = 0.0, s = 0.0, sum = 0.0; vec3 g = vec3(0.0); ivec4 m = t[at];
  for (int i = 0; i < 4; i++) {
    int k = t[i].w; edge += share[i] * float(t[i].x);
    bool grown = k == 0 || k == ${Xp} || k == ${Yp} || k == ${Yh};
    g += share[i] * (k == 0 ? photo : grown ? photo * kindOf(k, w, px) / KINDS[k] : k >= ${jh} ? pull * WALK * (1.0 + 0.16 * (1.0 - smoothstep(0.3, 1.4, px)) * (h21(floor(w / 1.5)) - 0.5)) : (k == ${jp} ? vec3(1.0) : pull) * kindOf(k == ${Au} ? ${iE} : k, w, px)); wet += k == ${jp} ? share[i] : 0.0; laid += grown ? 0.0 : share[i];
    int along = t[i].z - m.z; along += along > 128 ? -256 : along < -128 ? 256 : 0;
    if (k == m.w && abs(t[i].y - m.y) < 28 && abs(along) < 28) { a += share[i] * float(t[i].y); s += share[i] * float(m.z + along); sum += share[i]; }
  }
  edge = edge / 8.0 - ${Kp}.0; a = a / max(sum, 0.01) / 8.0 - ${Kp}.0; s = s / max(sum, 0.01) / 8.0;
  if (m.w >= ${jh}) {
    vec3 r = asphalt(w, px) * pull;
    if (m.w >= ${q1}) r = painted(r, a, abs(a) - edge, s, m.w, px); else r = crossing(r, a, s, px);
    float on = clamp(0.5 - edge / max(px, 0.12), 0.0, 1.0), kerb = stroke(edge - 0.1, 0.12, px) * (1.0 - smoothstep(0.4, 1.4, px));
    g = mix(g, r, on); g = mix(g, vec3(0.42, 0.41, 0.39) * pull, kerb * 0.6);
  } else if (m.w == ${Au}) g = rails(g, a, s, px);
  if (uHour.y > 0.01 && m.w >= ${jh}) {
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
  vec3 n = normalize(vec3(-vSlope.x, 1.0, -vSlope.y)); float d = length(vP), made = 0.0; vec2 rv = (vUv * ${Cu}.0 + 1.0) / ${Co}.0;
  // the light's own shape of the ground, finer than the mesh. Where it is all but level a byte is too coarse for it, and the mesh's will do
  vec4 rf = mix(texture(uRelief, rv), texture(uReliefUp, (uReliefAt.xy + vUv * uReliefAt.z) * ${Cu/Co} + ${1/Co}), vMorph); vec2 rs = (rf.rg * 255.0 - 127.5) / 127.0; n = normalize(mix(n, vec3(rs.x, sqrt(max(1.0 - dot(rs, rs), 0.01)), rs.y), smoothstep(0.03, 0.10, length(rs)))); float hollow = rf.b * 2.0 - 1.0;
  vec2 w = uCorner + vUv * uSpan; float px = max(length(dFdx(w)), length(dFdy(w))), town = 0.0, water = 0.0, lamp = 0.0; stand(vP, n);
  vec3 bare = c, n0 = n; Land l = wild(c, n, w, vH, hollow, px); c = l.c;
  if (uStreetAt.w > 0.5) {
    // it spreads out from under the eye, and goes again before its tile does
    float lie = length(vP.xz); town = smoothstep(0.0, 1500.0, uFront - lie + 150.0 * (noise(w * 0.012) - 0.5)) * (1.0 - smoothstep(0.22, 0.97, d / uStreetFar));
    if (town > 0.0) {
      // What the map draws is the photograph with more to it, and not another country. Grass and woods keep the picture's own colour; what is laid is brought to the
      // light that the picture has there over some forty metres, whole from far off, a little near by, where asphalt is asphalt. So there is no line where it begins
      vec2 at = uStreetAt.xy + vUv * uStreetAt.z; float blur = 42.0 / uSpan; vec4 mean = textureLod(uMean, at, max(0.0, log2(blur * uStreetAt.z * ${vo}.0))); vec3 pull = vec3(1.0);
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
}`,rm=()=>[0,1,2,3].map(()=>new O(1,1,1));class gE{constructor(t,e,i,s,a=11e4){this.jobs=t,this.renderer=e,this.streets=i,this.snow=s,this.far=a,this.images=new U1(e),i.picture=(r,o,l)=>this.picture(r,o,l)}group=new mn;tiles=new Map;corners=new Map;fine=new Set;last={mx:0,my:0,at:-1,vx:0,vy:0};index=new se(fE(),1);images;lately=null;frame=0;asking=0;drawn=0;wanting=0;tile(t,e,i,s){const a=Ja(t,e,i);let r=this.tiles.get(a);return r||this.tiles.set(a,r={other:[1,1,1],year:[1,1,1],again:0,id:a,z:t,x:e,y:i,key:`${t}/${e}/${i}`,parent:s,kids:null,mesh:null,data:null,image:null,relief:null,turn:-1,state:"new",failed:0,used:0,born:0,width:gr*Math.cos(An((i+.5)/2**t)*Math.PI/180)/2**t,dist:0}),r.used=this.frame,r}slide=1;was=0;update(t,e){this.slide=1-Math.exp(-Math.min(1,Math.max(0,e-this.was))/1.4),this.was=e,this.frame++,this.drawn=0,this.wanting=0;const i=[],s=[],a=2**Za,r=d=>{const f=2**d.z,g=t.k/f,v=Kn((d.x+.5)/f-t.mx)*t.k,m=((d.y+.5)/f-t.my)*t.k,p=d.data?Math.max(0,d.data.min-t.alt,t.alt-d.data.max):0;return Math.hypot(Math.max(0,Math.abs(v)-g/2),p,Math.max(0,Math.abs(m)-g/2))},o=this.last,l=e-o.at;if(l>.02){const d=o.at<0||l>1?0:1-Math.exp(-l/.5);o.vx+=(Kn(t.mx-o.mx)/l-o.vx)*d,o.vy+=((t.my-o.my)/l-o.vy)*d,(!d||Math.hypot(o.vx,o.vy)*t.k>12e3)&&(o.vx=o.vy=0),o.mx=t.mx,o.my=t.my,o.at=e}const c=d=>{const f=2**d.z,g=t.k/f,v=Kn((d.x+.5)/f-t.mx-o.vx*am)*t.k,m=((d.y+.5)/f-t.my-o.vy*am)*t.k,p=d.data?Math.max(0,d.data.min-t.alt,t.alt-d.data.max):0;return Math.hypot(Math.max(0,Math.abs(v)-g/2),p,Math.max(0,Math.abs(m)-g/2))};this.fine.clear();const h=d=>{if(d.dist=r(d),d.state!=="here"){d.state==="new"&&e>d.failed&&i.push(d),this.wanting++;return}this.fine.add(d.id);const f=d.dist<d.width*e0;if(d.z<nm&&(f||c(d)<d.width*e0)){d.kids=[0,1,2,3].map(v=>this.tile(d.z+1,d.x*2+(v&1),d.y*2+(v>>1),d));const g=f&&d.kids.every(v=>v.state==="here");for(const v of d.kids)g?h(v):(v.dist=r(v),v.state==="new"&&e>v.failed&&i.push(v),f&&v.state!=="here"&&this.wanting++);if(g)return}s.push(d)},u=Math.max(this.far,5e4+Math.sqrt(1276e4*Math.max(0,t.alt)))/t.k;for(let d=Math.max(0,Math.floor((t.my-u)*a));d<=Math.min(a-1,Math.floor((t.my+u)*a));d++)for(let f=Math.floor((t.mx-u)*a);f<=Math.floor((t.mx+u)*a);f++)h(this.tile(Za,(f%a+a)%a,d,null));i.sort((d,f)=>d.z-f.z||d.dist-f.dist);for(const d of i){if(this.asking>=10)break;this.load(d,e)}for(const d of this.tiles.values())d.mesh&&(d.mesh.visible=!1);for(const d of s){const f=d.mesh,g=f.material.uniforms;f.visible=!0,this.drawn++,d.born||(d.born=e),t.place(f,{mx:d.x/2**d.z,my:d.y/2**d.z,alt:0,k:gr*Math.cos(An((d.y+.5)/2**d.z)*Math.PI/180)}),g.uEyeSplit.value=d.parent?d.parent.width*e0:1e9;const v=d.z>=14?this.streets.of(d.z,d.x,d.y):null;if(v?(g.uField.value=v.field,g.uMean.value=v.mean,g.uStreetAt.value.set(v.at[0],v.at[1],v.at[2],1),g.uFront.value=v.front):g.uStreetAt.value.w=0,d.turn!==this.snow.turn){d.turn=this.snow.turn;const m=2**d.z,p=ki(d.x/m),M=ki((d.x+1)/m),x=An(d.y/m),y=An((d.y+1)/m),w=g.uLineTo.value;w.set(this.snow.at(p,x),this.snow.at(M,x),this.snow.at(p,y),this.snow.at(M,y)),g.uSide.value=Math.max(-1,Math.min(1,(x+y)/30)),(!d.born||d.born===e)&&g.uLine.value.copy(w)}g.uLine.value.lerp(g.uLineTo.value,this.slide),g.uFresh.value=d.parent?Math.max(0,1-(e-d.born)/sm):0,this.dress(d,g,l),d.again&&e>d.again&&(d.again=0,this.better(d,e))}if(this.frame%60===0)for(const d of this.tiles.values())d.used<this.frame-400&&d.state!=="asked"&&this.drop(d);if(this.frame%240===0)for(const[d,f]of this.corners)f.frame<this.frame-200&&this.corners.delete(d)}async load(t,e){t.state="asked",this.asking++;try{const[i,s]=await Promise.all([this.jobs.ask({do:"ground",z:t.z,x:t.x,y:t.y}),this.images.get(t.z,t.x,t.y)]);t.data=i.ground,t.image=s,this.tune(t),s.lent&&(t.again=e+15);const a=t.relief=new Ms(t.data.relief,Co,Co);a.minFilter=yi,a.magFilter=Ie,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0;const r=new ye;r.setAttribute("vert",new se(t.data.vert,4)),r.setAttribute("slope",new se(t.data.slope,2)),r.setIndex(this.index),r.boundingSphere=new Pa(new O(t.width/2,(t.data.min+t.data.max)/2-300,t.width/2),Math.hypot(t.width*.75,(t.data.max-t.data.min)/2+400));const o=gr*Math.cos(An((Math.floor(t.y/2**(t.z-Za))+.5)/2**Za)*Math.PI/180),l=t.parent?.image??s,c=t.parent?[(t.x&1)/2,(t.y&1)/2,.5]:[0,0,1],h=s.at(t.z,t.x,t.y),u=t.parent?l.at(t.parent.z,t.parent.x,t.parent.y):h,d=new Qe({glslVersion:We,vertexShader:pE,fragmentShader:mE,uniforms:{...zt,uGold:this.streets.gold,uStreetFar:this.streets.reach,uField:{value:this.streets.none},uMean:{value:this.streets.none},uStreetAt:{value:new Xt(0,0,1,0)},uFront:{value:0},uWidth:{value:t.width},uEyeSplit:{value:1e9},uFresh:{value:1},uCoarse:{value:new Xt(1,1,1,1)},uTone:{value:rm()},uToneUp:{value:rm()},uCorner:{value:new Vt(t.x/2**t.z*o%im,t.y/2**t.z*o%im)},uSpan:{value:o/2**t.z},uRelief:{value:a},uReliefUp:{value:t.parent?.relief??a},uReliefAt:{value:new O(c[0],c[1],c[2])},uLine:{value:new Xt(9e3,9e3,9e3,9e3)},uLineTo:{value:new Xt(9e3,9e3,9e3,9e3)},uSide:{value:1},uMap:{value:s.tex},uUp:{value:l.tex},uMapAt:{value:new Xt(h[0],h[1],h[2],h[2])},uUpAt:{value:new Xt(u[0]+c[0]*u[2],u[1]+c[1]*u[2],u[2]*c[2],u[2]*c[2])}}});t.mesh=new Jt(r,d),t.mesh.visible=!1,t.mesh.renderOrder=-1,this.group.add(t.mesh),t.state="here",t.born=0}catch(i){t.state="new",t.failed=e+4,console.warn(`ground ${t.key}:`,i.message)}finally{this.asking--}}tune(t){const e=t.parent,i=t.image,s=e?.image;if(!e||!i||!s||i.key===s.key){e&&(t.other=[...e.other],t.year=[...e.year]);return}const a=i.at(t.z,t.x,t.y),r=s.at(t.z,t.x,t.y),o=pp(i,...a),l=pp(s,...r);if(!o||!l)return;const c=i.key[0]===s.key[0],h=o.map((u,d)=>Math.max(.4,Math.min(2.5,(l[d]+.002)/(u+.002))));for(const u of[0,1,2])t.other[u]=c?e.other[u]**.55:h[u]*e.other[u]*e.year[u],t.year[u]=c?Math.max(.5,Math.min(2,h[u]*e.year[u]**.9)):1}corner(t,e,i,s){const a=2**t,r=(e%a+a)%a,o=Ja(t,r,i);let l=this.corners.get(o);if(l&&l.frame===this.frame)return l;let c=!0,h=0,u=0,d=0,f=0;for(let g=0;g<4;g++){const v=i-(g>>1);if(v<0||v>=a)continue;const m=Ja(t,(r-(g&1)+a)%a,v),p=this.tiles.get(m);this.fine.has(m)||(c=!1),p?.image&&(h+=p.other[0]*p.year[0],u+=p.other[1]*p.year[1],d+=p.other[2]*p.year[2],f++)}if(f?(h/=f,u/=f,d/=f):h=u=d=1,!l)this.corners.set(o,l={v:1,r:h,g:u,b:d,frame:0});else{const g=1-Math.exp(-Math.min(s,.2)/.5),v=s>0?g:0;l.r+=(h-l.r)*v,l.g+=(u-l.g)*v,l.b+=(d-l.b)*v}return l.v=Math.max(0,Math.min(1,l.v+(c||t===Za?-1:1)*Math.min(s,.1)/sm)),l.frame=this.frame,l}dress(t,e,i){const s=e.uCoarse.value,a=e.uTone.value,r=e.uToneUp.value,o=t.parent,l=[0,0,0,0];for(let u=0;u<4;u++){const d=this.corner(t.z,t.x+(u&1),t.y+(u>>1),i);a[u].set(d.r,d.g,d.b),l[u]=d.v*d.v*(3-2*d.v)}if(s.set(l[0],l[1],l[2],l[3]),!o){for(let u=0;u<4;u++)r[u].copy(a[u]);return}const c=[0,1,2,3].map(u=>this.corner(o.z,o.x+(u&1),o.y+(u>>1),i)),h=this.mix_;for(let u=0;u<4;u++){const d=((t.x&1)+(u&1))/2,f=((t.y&1)+(u>>1))/2;h.set(0,0,0),c.forEach((g,v)=>{const m=(v&1?d:1-d)*(v>>1?f:1-f);h.x+=g.r*m,h.y+=g.g*m,h.z+=g.b*m}),r[u].copy(h)}}mix_=new O;async better(t,e){const i=await this.images.get(t.z,t.x,t.y),s=t.mesh?.material.uniforms;if(i.lent||!s||this.tiles.get(t.id)!==t||!t.image){this.images.release(i),s&&(t.again=e+30);return}const a=t.image,r=i.at(t.z,t.x,t.y);t.image=i,this.tune(t),s.uMap.value=i.tex,s.uMapAt.value.set(r[0],r[1],r[2],r[2]),t.born=e;for(const o of t.kids??[])o.mesh&&this.tiles.get(o.id)===o&&(o.mesh.material.uniforms.uUp.value=i.tex,o.mesh.material.uniforms.uUpAt.value.set(r[0]+(o.x&1)/2*r[2],r[1]+(o.y&1)/2*r[2],r[2]/2,r[2]/2));this.images.release(a)}picture(t,e,i){const s=this.tiles.get(Ja(t,e,i));return s?.image&&s.mesh?{tex:s.image.tex,at:s.image.at(t,e,i),tone:[s.other[0]*s.year[0],s.other[1]*s.year[1],s.other[2]*s.year[2]]}:null}drop(t){for(const e of t.kids??[])if(this.tiles.has(e.id))return;t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose()),t.relief?.dispose(),t.image&&this.images.release(t.image),this.tiles.delete(t.id)}heightAt(t,e){const i=hn(t),s=rn(e),a=this.lately;if(a&&a.frame===this.frame){const r=2**a.t.z,o=i*r-a.t.x,l=s*r-a.t.y;if(o>=0&&l>=0&&o<1&&l<1)return em(a.t.data.h,o,l)}for(let r=nm;r>=Za;r--){const o=2**r,l=Math.floor(i*o),c=Math.floor(s*o),h=this.tiles.get(Ja(r,l,c));if(h?.data)return this.lately={t:h,frame:this.frame},em(h.data.h,i*o-l,s*o-c)}return-1/0}ready(t,e,i=14){const s=2**i;return!!this.tiles.get(Ja(i,Math.floor(hn(t)*s),Math.floor(rn(e)*s)))?.data}}class vE{n=0;open=new Map;w;constructor(){this.w=[0,1,2].map(()=>{const t=new Worker(new URL(""+new URL("worker-ConhjJWK.js",import.meta.url).href,import.meta.url),{type:"module"});return t.onmessage=e=>{const i=this.open.get(e.data.n);this.open.delete(e.data.n),e.data.error?i?.no(new Error(e.data.error)):i?.ok(e.data)},t.onerror=e=>console.error("worker:",e.message),t})}ask(t){const e=++this.n;return new Promise((i,s)=>{this.open.set(e,{ok:i,no:s}),this.w[t.do==="ground"?0:t.do==="street"?2:1].postMessage({...t,n:e})})}}const Nl=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],xE=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]];function yE(n){const t=n.p,e=n.n,i=t.length/3/e,s=[],a=[],r=[];for(let c=0;c<t.length;c+=3)s.push([t[c],t[c+1],t[c+2]]),a.push([0,0,0]);const o=(c,h,u)=>{const d=xE(Nl(s[h],s[c]),Nl(s[u],s[c]));if(!(Math.sqrt(d[0]*d[0]+d[1]*d[1]+d[2]*d[2])<1e-5)){r.push([c,h,u]);for(const f of[c,h,u])for(let g=0;g<3;g++)a[f][g]+=d[g]}};for(let c=0;c+1<i;c++)for(let h=0;h+1<e;h++){const u=c*e+h,d=u+1,f=u+e+1,g=u+e,v=Math.hypot(...Nl(s[u],s[f])),m=Math.hypot(...Nl(s[d],s[g]));v<=m?(o(u,d,f),o(u,f,g)):(o(u,d,g),o(d,f,g))}const l=new Map;return s.forEach((c,h)=>{const u=c.map(f=>Math.round(f*1e3)).join(),d=l.get(u);if(d)for(let f=0;f<3;f++)d[f]+=a[h][f];else l.set(u,[...a[h]])}),s.forEach((c,h)=>{const u=l.get(c.map(f=>Math.round(f*1e3)).join()),d=Math.sqrt(u[0]*u[0]+u[1]*u[1]+u[2]*u[2])||1;a[h]=[u[0]/d,u[1]/d,u[2]/d]}),{n:e,m:i,at:s,nr:a,tris:r}}function wE(n,t,e,i,s,a){const r=s[0]-i[0],o=s[1]-i[1],l=s[2]-i[2],c=a[0]-i[0],h=a[1]-i[1],u=a[2]-i[2],d=n-i[0],f=t-i[1],g=e-i[2],v=r*d+o*f+l*g,m=c*d+h*f+u*g,p=(F,N)=>{const z=d-r*F-c*N,X=f-o*F-h*N,J=g-l*F-u*N;return z*z+X*X+J*J};if(v<=0&&m<=0)return p(0,0);const M=n-s[0],x=t-s[1],y=e-s[2],w=r*M+o*x+l*y,S=c*M+h*x+u*y;if(w>=0&&S<=w)return p(1,0);const E=v*S-w*m;if(E<=0&&v>=0&&w<=0)return p(v/(v-w),0);const A=n-a[0],b=t-a[1],_=e-a[2],T=r*A+o*b+l*_,C=c*A+h*b+u*_;if(C>=0&&T<=C)return p(0,1);const I=T*m-v*C;if(I<=0&&m>=0&&C<=0)return p(0,m/(m-C));const U=w*C-T*S;if(U<=0&&S-w>=0&&T-C>=0){const F=(S-w)/(S-w+(T-C));return p(1-F,F)}const H=1/(U+I+E);return p(I*H,E*H)}function ME(n){const t=yE(n),e=n.hz??.2,i=[1/0,1/0,1/0,-1/0,-1/0,-1/0],s=[];for(let a=0;a<t.tris.length;a+=6){const r=t.tris.slice(a,a+6).map(([l,c,h])=>[t.at[l],t.at[c],t.at[h]]),o=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const l of r)for(const c of l)for(let h=0;h<3;h++)o[h]=Math.min(o[h],c[h]-e),o[h+3]=Math.max(o[h+3],c[h]+e);for(let l=0;l<3;l++)i[l]=Math.min(i[l],o[l]),i[l+3]=Math.max(i[l+3],o[l+3]);s.push({bb:o,t:r})}return{bb:i,d:(a,r,o)=>{let l=1/0;for(const c of s){const h=c.bb,u=Math.max(h[0]-a,a-h[3],0),d=Math.max(h[1]-r,r-h[4],0),f=Math.max(h[2]-o,o-h[5],0);if(!(u*u+d*d+f*f>l))for(const[g,v,m]of c.t){const p=wE(a,r,o,g,v,m);p<l&&(l=p)}}return Math.sqrt(l)-e}}}const om=new WeakMap;function _E(n){return n.mesh==="prims"?.03:Math.max(.03,n.res/2)}const j1=2;function ku(n,t,e,i){const s=Math.abs(n)-e,a=Math.abs(t)-i,r=s>0?s:0,o=a>0?a:0;return Math.sqrt(r*r+o*o)+Math.min(Math.max(s,a),0)}function K1(n,t,e,i){const s=Math.hypot(n/e,t/i),a=Math.hypot(n/(e*e),t/(i*i));return a<1e-9?-Math.min(e,i):s*(s-1)/a}function bE(n,t,e){const i=Math.sqrt(3);let s=Math.abs(n)-e,a=t+e/i;if(s+i*a>0){const r=(s-i*a)/2,o=(-i*s-a)/2;s=r,a=o}return s-=Math.min(Math.max(s,-2*e),0),-Math.sqrt(s*s+a*a)*Math.sign(a)}function lm(n,t,e,i){let s=1/0,a=!1;for(let r=0,o=t-1;r<t;o=r++){const l=n[o*2],c=n[o*2+1],h=n[r*2],u=n[r*2+1],d=h-l,f=u-c,g=e-l,v=i-c,m=Math.max(0,Math.min(1,(g*d+v*f)/(d*d+f*f||1))),p=g-d*m,M=v-f*m,x=p*p+M*M;x<s&&(s=x),c>i!=u>i&&e<d*(i-c)/(f||1e-12)+l&&(a=!a)}return a?-Math.sqrt(s):Math.sqrt(s)}const SE=n=>{const t=Math.min(1,Math.abs(n));return t*t*Math.sqrt(t)};function cm(n,t,e,i){const s=2*Math.PI/i,a=Math.sqrt(n*n+t*t);let r=Math.atan2(t,n);r-=s*Math.floor(r/s)+s/2;const o=a*Math.sin(r),l=a*Math.cos(r);return{d:l-e*Math.cos(s/2),t:l>1e-6?o/(l*Math.tan(s/2)):0}}function EE(n,t,e,i,s,a){const r=n.yaw??0,o=Math.cos(r),l=Math.sin(r),c=n.lift,h=n.s==="round",u=n.n??0;if(r)for(let m=0;m<e;m++){const p=t[m*5+1],M=t[m*5+2],x=t[m*5+3],y=t[m*5+4],w=h?Math.max(x,y):Math.abs(o)*x+Math.abs(l)*y,S=h?w:Math.abs(l)*x+Math.abs(o)*y;s=m?[Math.min(s[0],p-w),Math.min(s[1],M-S),s[2],Math.max(s[3],p+w),Math.max(s[4],M+S),s[5]]:[p-w,M-S,s[2],p+w,M+S,s[5]]}if(c)for(let m=0;m<e;m++)s=[s[0],s[1],s[2],s[3],s[4],Math.max(s[5],t[m*5]+c[m])];const d=t[0],f=t[(e-1)*5],g=m=>{let p=0;for(;p+2<e&&m>t[(p+1)*5];)p++;return[p,Math.min(1,Math.max(0,(m-t[p*5])/Math.max(1e-6,t[(p+1)*5]-t[p*5])))]},v=(m,p)=>{let M=d+p*c[0];if(m<=M)return m-p*c[0];for(let x=0;x+1<e;x++){const y=t[x*5],w=t[(x+1)*5],S=w+p*c[x+1];if(m<=S&&S>M)return y+(w-y)*(m-M)/(S-M);M=S}return m-p*c[e-1]};return{sub:n.sub===1,k:n.k??0,look:n.look??0,bb:a(s),d:(m,p,M)=>{let x=c?v(M,1):M;for(let y=c?0:4;;y++){const[w,S]=g(x),E=F=>t[w*5+F]+(t[(w+1)*5+F]-t[w*5+F])*S,A=m-E(1),b=p-E(2),_=E(3),T=E(4),C=o*A+l*b,I=-l*A+o*b;if(y<4){const F=Math.abs(C)/Math.max(.001,_),N=Math.abs(I)/Math.max(.001,T),z=u?cm(C,I*_/Math.max(.001,T),_,u):null,X=SE(z?z.t:Math.max(F,N)>1e-6?Math.min(F,N)/Math.max(F,N):0),J=z?1+z.d/Math.max(.001,_*Math.cos(Math.PI/u)):Math.max(F,N);x=v(M,X*Math.min(1,Math.max(0,J)));continue}const U=u&&u<16?cm(C,I*_/Math.max(.001,T),_,u).d*Math.min(1,T/Math.max(.001,_)):h?K1(C,I,_,T):ku(C,I,_,T),H=xo(U*i[w],Math.max(d-x,x-f));return H>0&&i[w]<.5?Math.max(H,ur(s,m,p,M)):H}}}}function xo(n,t){return t>0?n>0?Math.sqrt(n*n+t*t):t:n>t?n:t}function TE(n){const t=AE(n),e=n.cut;if(!e?.length)return t;const i=t.d;let s=t.bb[5];for(const[a,r,o,l]of e)o>.05&&(s=Math.min(s,(l-Math.min(a*t.bb[0],a*t.bb[3])-Math.min(r*t.bb[1],r*t.bb[4]))/o));return{...t,bb:[t.bb[0],t.bb[1],t.bb[2],t.bb[3],t.bb[4],Math.max(t.bb[2],s)],d:(a,r,o)=>{let l=i(a,r,o);for(let c=0;c<e.length;c++){const h=e[c],u=h[0]*a+h[1]*r+h[2]*o-h[3];u>l&&(l=u)}return l}}}function AE(n){const t=n.k??0,e=n.look??0,i=n.sub===1,s=n.round??0,a=x=>[x[0]-t,x[1]-t,x[2]-t,x[3]+t,x[4]+t,x[5]+t];if(n.t==="box"){const[x,y,w]=n.c,[S,E,A]=n.e,b=n.yaw??0,_=Math.cos(b),T=Math.sin(b),C=Math.abs(_)*S+Math.abs(T)*E,I=Math.abs(T)*S+Math.abs(_)*E;return{sub:i,k:t,look:e,bb:a([x-C,y-I,w-A,x+C,y+I,w+A]),d:(U,H,F)=>{const N=U-x,z=H-y,X=_*N+T*z,J=-T*N+_*z,Q=Math.abs(X)-S,it=Math.abs(J)-E,nt=Math.abs(F-w)-A;return Math.hypot(Math.max(Q,0),Math.max(it,0),Math.max(nt,0))+Math.min(Math.max(Q,it,nt),0)}}}if(n.t==="patch"){const x=ME(n);return{sub:i,k:t,look:e,bb:a(x.bb),d:x.d}}if(n.t==="slab"){const[x,y,w]=n.c,[S,E,A]=n.e,b=n.a,_=Math.hypot(b[0],b[1],b[2])||1,T=n.roll??0,C=[b[0]/_,b[1]/_,b[2]/_];let I=[-C[1],C[0],0];const U=Math.hypot(I[0],I[1]);I=U<1e-6?[0,1,0]:[I[0]/U,I[1]/U,0];const H=[C[1]*I[2]-C[2]*I[1],C[2]*I[0]-C[0]*I[2],C[0]*I[1]-C[1]*I[0]],F=Math.cos(T),N=Math.sin(T),z=[0,1,2].map(Q=>F*I[Q]+N*H[Q]),X=[0,1,2].map(Q=>-N*I[Q]+F*H[Q]),J=[0,1,2].map(Q=>Math.abs(C[Q])*S+Math.abs(z[Q])*E+Math.abs(X[Q])*A);return{sub:i,k:t,look:e,bb:a([x-J[0],y-J[1],w-J[2],x+J[0],y+J[1],w+J[2]]),d:(Q,it,nt)=>{const ut=Q-x,mt=it-y,Y=nt-w,Z=Math.abs(ut*C[0]+mt*C[1]+Y*C[2])-S,dt=Math.abs(ut*z[0]+mt*z[1]+Y*z[2])-E,Lt=Math.abs(ut*X[0]+mt*X[1]+Y*X[2])-A;return Math.hypot(Math.max(Z,0),Math.max(dt,0),Math.max(Lt,0))+Math.min(Math.max(Z,dt,Lt),0)}}}if(n.t==="ell"){const[x,y,w]=n.c,[S,E,A]=n.e;return{sub:i,k:t,look:e,bb:a([x-S,y-E,w-A,x+S,y+E,w+A]),d:(b,_,T)=>{const C=b-x,I=_-y,U=T-w,H=Math.hypot(C/S,I/E,U/A),F=Math.hypot(C/(S*S),I/(E*E),U/(A*A));return F<1e-9?-Math.min(S,E,A):H*(H-1)/F}}}if(n.t==="loft"){const x=n.p,y=x.length/5;let w=[1/0,1/0,x[0],-1/0,-1/0,x[(y-1)*5]];for(let b=0;b<y;b++){const _=x[b*5+1],T=x[b*5+2],C=x[b*5+3],I=x[b*5+4];w=[Math.min(w[0],_-C),Math.min(w[1],T-I),w[2],Math.max(w[3],_+C),Math.max(w[4],T+I),w[5]]}const S=[];for(let b=0;b+1<y;b++){const _=Math.max(1e-6,x[(b+1)*5]-x[b*5]);let T=0;for(const[C,I]of[[1,3],[2,4]]){const U=x[b*5+C]-x[b*5+I],H=x[(b+1)*5+C]-x[(b+1)*5+I],F=x[b*5+C]+x[b*5+I],N=x[(b+1)*5+C]+x[(b+1)*5+I];T=Math.max(T,Math.abs(H-U)/_,Math.abs(N-F)/_)}S.push(1/Math.sqrt(1+T*T))}const E=x[0],A=x[(y-1)*5];return n.lift||n.n||n.yaw?EE(n,x,y,S,w,a):{sub:i,k:t,look:e,bb:a(w),d:(b,_,T)=>{let C=0;for(;C+2<y&&T>x[(C+1)*5];)C++;const I=x[C*5],U=x[(C+1)*5],H=Math.min(1,Math.max(0,(T-I)/Math.max(1e-6,U-I))),F=nt=>x[C*5+nt]+(x[(C+1)*5+nt]-x[C*5+nt])*H,N=b-F(1),z=_-F(2),X=F(3),J=F(4),Q=(n.s==="round"?K1(N,z,X,J):ku(N,z,X-s,J-s)-s)*S[C],it=xo(Q,Math.max(E-T,T-A));return it>0&&S[C]<.5?Math.max(it,ur(w,b,_,T)):it}}}if(n.t==="prism"){const x=n.p,y=x.length/2,[w,S]=n.z;let E=[1/0,1/0,w,-1/0,-1/0,S];for(let b=0;b<y;b++)E=[Math.min(E[0],x[b*2]),Math.min(E[1],x[b*2+1]),w,Math.max(E[3],x[b*2]),Math.max(E[4],x[b*2+1]),S];const A=n.q;if(A){let b=0;for(let C=0;C<y;C++)E=[Math.min(E[0],A[C*2]),Math.min(E[1],A[C*2+1]),w,Math.max(E[3],A[C*2]),Math.max(E[4],A[C*2+1]),S];for(let C=0,I=y-1;C<y;I=C++)for(const U of[x,A]){const H=U[C*2]-U[I*2],F=U[C*2+1]-U[I*2+1],N=Math.hypot(H,F);if(!(N<1e-6))for(const z of[C,I])b=Math.max(b,Math.abs((A[z*2]-x[z*2])*F-(A[z*2+1]-x[z*2+1])*H)/N/Math.max(1e-6,S-w))}const _=1/Math.sqrt(1+b*b),T=new Float64Array(y*2);return{sub:i,k:t,look:e,bb:a(E),d:(C,I,U)=>{const H=Math.min(1,Math.max(0,(U-w)/(S-w)));for(let N=0;N<y*2;N++)T[N]=x[N]+(A[N]-x[N])*H;const F=xo(lm(T,y,C,I)*_,Math.max(w-U,U-S));return F>0&&_<.5?Math.max(F,ur(E,C,I,U)):F}}}return{sub:i,k:t,look:e,bb:a(E),d:(b,_,T)=>xo(lm(x,y,b,_),Math.max(w-T,T-S))}}const r=n.p,o=r.length/4,l=n.s??"square",c=n.hz??0,h=n.frame==="local",u=x=>l==="rect"?Math.hypot(x,c):x*(l==="square"?1.42:l==="tri"?1.16:1);let d=r[(o-1)*4]-r[0],f=r[(o-1)*4+1]-r[1],g=Math.hypot(d,f);g<1e-6&&(d=1,f=0,g=1);const v=[f/g,-d/g,0],m=[];for(let x=0;x+1<o;x++){const y=r[x*4],w=r[x*4+1],S=r[x*4+2],E=r[x*4+4]-y,A=r[x*4+5]-w,b=r[x*4+6]-S,_=Math.hypot(E,A,b);if(_<1e-6)continue;const T=E/_,C=A/_,I=b/_,U=Math.hypot(T,C),H=h&&U>.001?[C/U,-T/U,0]:v,F=H[0]*T+H[1]*C;let N=[H[0]-F*T,H[1]-F*C,-F*I];const z=Math.hypot(N[0],N[1],N[2])||1;N=N.map(J=>J/z);const X=[N[1]*I-N[2]*C,N[2]*T-N[0]*I,N[0]*C-N[1]*T];m.push({ax:y,ay:w,az:S,tx:T,ty:C,tz:I,len:_,ra:r[x*4+3],rb:r[x*4+7],s1:N,s2:X,e0:0,e1:0,bb:[0,0,0,0,0,0]})}for(let x=0;x+1<m.length;x++){const y=m[x],w=m[x+1],S=Math.max(-1,Math.min(1,y.tx*w.tx+y.ty*w.ty+y.tz*w.tz)),E=Math.acos(S)/2,A=u(y.rb)*Math.tan(Math.min(E,1.2));y.e1=A,w.e0=A}for(const x of m){const y=u(Math.max(x.ra,x.rb)),w=x.ax+x.tx*(x.len+x.e1),S=x.ay+x.ty*(x.len+x.e1),E=x.az+x.tz*(x.len+x.e1),A=x.ax-x.tx*x.e0,b=x.ay-x.ty*x.e0,_=x.az-x.tz*x.e0;x.bb=[Math.min(A,w)-y,Math.min(b,S)-y,Math.min(_,E)-y,Math.max(A,w)+y,Math.max(b,S)+y,Math.max(_,E)+y]}let p=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let x=0;x<o;x++){const y=u(r[x*4+3]);p=[Math.min(p[0],r[x*4]-y),Math.min(p[1],r[x*4+1]-y),Math.min(p[2],r[x*4+2]-y),Math.max(p[3],r[x*4]+y),Math.max(p[4],r[x*4+1]+y),Math.max(p[5],r[x*4+2]+y)]}for(const x of m)for(let y=0;y<3;y++)p[y]=Math.min(p[y],x.bb[y]),p[y+3]=Math.max(p[y+3],x.bb[y+3]);const M=[];for(let x=0;x<m.length;x+=8){const y=m.slice(x,x+8),w=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const S of y)for(let E=0;E<3;E++)w[E]=Math.min(w[E],S.bb[E]),w[E+3]=Math.max(w[E+3],S.bb[E+3]);M.push({bb:w,segs:y})}return{sub:i,k:t,look:e,bb:a(p),d:(x,y,w)=>{let S=1/0;for(let E=0;E<M.length;E++){const A=M[E];if(!(ur(A.bb,x,y,w)>=S))for(let b=0;b<A.segs.length;b++){const _=A.segs[b];if(S<1e9&&ur(_.bb,x,y,w)>=S)continue;const T=x-_.ax,C=y-_.ay,I=w-_.az,U=T*_.tx+C*_.ty+I*_.tz,H=Math.min(1,Math.max(0,U/_.len)),F=_.ra+(_.rb-_.ra)*H;let N;if(l==="round"){const z=T-_.tx*H*_.len,X=C-_.ty*H*_.len,J=I-_.tz*H*_.len;N=Math.sqrt(z*z+X*X+J*J)-F}else{const z=T*_.s1[0]+C*_.s1[1]+I*_.s1[2],X=T*_.s2[0]+C*_.s2[1]+I*_.s2[2],J=(l==="tri"?bE(z,X,F-s*1.732):ku(z,X,F-s,(l==="rect"?c:F)-s))-s;N=xo(J,Math.max(-U-_.e0,U-_.len-_.e1))}N<S&&(S=N)}}return S}}}function Z1(n){let t=om.get(n);if(t)return t;const e=n.prims.map(TE),i=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(const o of e)if(!o.sub)for(let l=0;l<3;l++)i[l]=Math.min(i[l],o.bb[l]),i[l+3]=Math.max(i[l+3],o.bb[l+3]);i[2]=Math.max(i[2],-j1);const s=n.clip,a=n.whole?[...n.whole]:[...i];let r;if(s){const o=_E(n);r=[s[0]-o,s[1]-o,s[2]+o,s[3]+o],i[0]=Math.max(i[0],r[0]),i[1]=Math.max(i[1],r[1]),i[3]=Math.min(i[3],r[2]),i[4]=Math.min(i[4],r[3])}return t={prims:e,bb:i,exact:n.prims.every(o=>o.t!=="ell"&&!o.lift&&!(o.t!=="tube"&&o.k)),...s?{clip:s,draw:r,whole:a}:{}},om.set(n,t),t}function ur(n,t,e,i){const s=n[0]-t>0?n[0]-t:t-n[3]>0?t-n[3]:0,a=n[1]-e>0?n[1]-e:e-n[4]>0?e-n[4]:0,r=n[2]-i>0?n[2]-i:i-n[5]>0?i-n[5]:0;return Math.sqrt(s*s+a*a+r*r)}function RE(n,t,e,i,s){const a=CE(n,t,e,i),r=n.draw;return r?Math.max(a,r[0]-t,t-r[2],r[1]-e,e-r[3]):a}function CE(n,t,e,i,s){let a=1e9;for(const r of n.prims){const o=ur(r.bb,t,e,i);if(r.sub){if(o>Math.abs(a)+r.k)continue;const c=-r.d(t,e,i);if(r.k>0){const h=Math.max(r.k-Math.abs(a-c),0)/r.k;a=Math.max(a,c)+h*h*r.k/4}else a=Math.max(a,c);continue}if(o>a+r.k)continue;const l=r.d(t,e,i);if(r.k>0){const c=Math.max(r.k-Math.abs(a-l),0)/r.k;a=Math.min(a,l)-c*c*r.k/4}else a=Math.min(a,l)}return Math.max(a,-(i+j1))}function kE(n,t,e){const i=t-n.x,s=e-n.y,a=Math.cos(n.yaw),r=Math.sin(n.yaw);return[i*a+s*r,-i*r+s*a]}function PE(n,t,e,i){const s=Z1(n),[a,r]=kE(n,t,e);return a<s.bb[0]||r<s.bb[1]||i<0||a>s.bb[3]||r>s.bb[4]||i>s.bb[5]?!1:RE(s,a,r,i)<0}const LE=n=>({...n,x:0,y:0,yaw:n.yaw*Math.PI/180}),IE=[...["localhost","127.0.0.1"].includes(globalThis.location?.hostname??"")?["/landmarks/"]:[],"https://chaboud.github.io/pewpew-play/strollzilla/landmarks/"],DE=n=>Math.max(6e3,Math.min(32e3,n?Math.max(n[0],n[1]*.5)*95:9e3)),UE=150,NE=Wt+hi+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uUp, uTall; in vec3 position; in vec3 normal; in vec4 color, glow; out vec3 vP, vN, vW; out vec4 vC, vG;
void main() { vec3 q = position; vec4 p = modelMatrix * vec4(q.x, q.y - (1.0 - uUp) * uTall, q.z, 1.0); vP = bend(p.xyz); vN = normal; vW = position; vC = color; vG = glow; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,FE=Wt+vn+tl+`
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
}`;class zE{constructor(t,e){this.jobs=t,this.heightAt=e}group=new mn;cells=new Map;stands=new Map;mat=()=>new Qe({glslVersion:We,vertexShader:NE,fragmentShader:FE,side:Fe,uniforms:{...zt,uUp:{value:0},uTall:{value:0},uFoot:{value:0}}});sizes={};list=fetch("./monuments.json").then(t=>t.json()).then(t=>(this.sizes=t.sizes,t.list)).catch(()=>[]);near=[];nearKey="";asking=0;async read(t){for(const e of IE)try{const i=await fetch(e+t);if(i.ok&&i.headers.get("content-type")?.includes("json"))return await i.json()}catch{}return null}cell(t,e){const i=`${t}_${e}`;let s=this.cells.get(i);return s||this.cells.set(i,s=this.read(`near/${i}.json`).then(a=>a??[])),s}around(t,e,i){const s=[];for(let a=Math.floor((e-i)/2);a<=Math.floor((e+i)/2);a++)for(let r=Math.floor((t-i)/2);r<=Math.floor((t+i)/2);r++)s.push(this.cell(r,a));return s}async regions(t,e,i,s){const a=(await Promise.all(this.around(ki((t+i)/2),An((e+s)/2),.05))).flat(),r=[];for(const o of a){const l=o.region?.map(([c,h])=>[hn(c),rn(h)]);l?.some(([c,h])=>c>t-2e-5&&c<i+2e-5&&h>e-2e-5&&h<s+2e-5)&&r.push(l)}return r}update(t,e,i){const s=`${Math.floor(t.at.lon*20)}/${Math.floor(t.at.lat*20)}`;s!==this.nearKey&&(this.nearKey=s,Promise.all(this.around(t.at.lon,t.at.lat,Math.min(1.9,.3/Math.cos(t.at.lat*Math.PI/180)))).then(o=>{this.near=o.flat()}));for(const o of this.near){if(this.stands.has(o.id))continue;const l=Math.hypot(Kn(hn(o.lon)-t.mx),rn(o.lat)-t.my)*t.k,c=DE(this.sizes[o.id]);l<c&&this.stands.set(o.id,{e:o,far:c,grown:0,def:null,lm:null,mesh:null,anchor:or({lon:o.lon,lat:o.lat,alt:0}),based:!1,reach:0,base:0,asked:!1,failed:0})}const a=[...this.stands.values()].map(o=>({s:o,d:Math.hypot(Kn(o.anchor.mx-t.mx),o.anchor.my-t.my)*t.k})).sort((o,l)=>o.d/o.s.far-l.d/l.s.far);let r=0;for(const{s:o,d:l}of a){const c=r++<UE;if(!o.mesh){l>o.far*1.1&&!o.asked?this.stands.delete(o.e.id):c&&!o.asked&&e>o.failed&&this.asking<3&&this.load(o,e);continue}if(l>o.far*1.1||!c&&o.grown<=0){this.group.remove(o.mesh),o.mesh.geometry.dispose(),o.mesh.material.dispose(),this.stands.delete(o.e.id);continue}const h=o.mesh.material.uniforms;if(!o.based){const d=this.heightAt(o.e.lon,o.e.lat);d>-1/0&&(o.base=o.base?o.base+(d-o.base)*Math.min(1,i*3):d,o.anchor.alt=o.base)}o.grown=Math.max(0,Math.min(1,o.grown+(c?i:-i)/1.2));const u=Math.max(0,Math.min(1,(o.far-l)/(.08*o.far)));h.uUp.value=Math.min(o.grown,u*u*(3-2*u)),o.mesh.visible=h.uUp.value>0,t.place(o.mesh,o.anchor)}}async load(t,e){t.asked=!0,this.asking++;try{const i=await this.read(`${t.e.id}.json`);if(!i)throw new Error("not in the store");const s=(await this.jobs.ask({do:"landmark",def:i})).landmark,a=new ye,r=this.mat();a.setAttribute("position",new se(s.pos,3)),a.setAttribute("normal",new se(s.nrm,3,!0)),a.setAttribute("color",new se(s.col,4,!0)),a.setAttribute("glow",new se(s.glow,4,!0)),a.setIndex(new se(s.idx,1)),a.computeBoundingSphere(),r.uniforms.uTall.value=i.h,r.uniforms.uFoot.value=s.based?i.base??0:0,t.def=i,t.based=s.based,t.reach=s.reach,t.base=i.base??0,t.lm=LE(i),Z1(t.lm),t.mesh=new Jt(a,r),t.mesh.visible=!1,this.group.add(t.mesh)}catch(i){t.failed=e+20,console.warn(`landmark ${t.e.id}:`,i.message)}finally{t.asked=!1,this.asking--}}wide(t){const e=this.sizes[t];return e?3.4*Math.max(e[0],e[1]*.6):0}at(t){for(const e of this.stands.values()){if(!e.lm||!e.def)continue;const i=Me({lon:e.e.lon,lat:e.e.lat,alt:e.base},t);if(!(Math.hypot(...i)>e.reach+5)&&PE(e.lm,i[0],-i[2],i[1]))return{id:e.def.id,name:e.def.name}}return null}get count(){let t=0;for(const e of this.stands.values())e.mesh&&t++;return t}get waiting(){let t=0;for(const e of this.stands.values())e.asked&&t++;return t}}const OE=32,Dn=300,hm=2600,tr=31,um=Dn/(tr-1);function BE(n,t,e,i){const s=e*Dn,a=i*Dn,r=c=>t.mx+c/t.k,o=c=>t.my-c/t.k,l=new Float32Array(tr*tr);for(let c=0;c<tr;c++)for(let h=0;h<tr;h++)l[c*tr+h]=n.ground(r(s+h*um),o(a+c*um));return{i:e,j:i,h:l,blocks:n.blocks(r(s),o(a+Dn),r(s+Dn),o(a))}}const dm=14,HE=4,GE=Wt+hi+`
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
}`,VE=Wt+vn+tl+`
in vec3 vP, vN, vW, vF; flat in float vOut; uniform vec4 uPaint; out vec4 o;
void main() {
  vec3 n = normalize(vN), f = normalize(vF); float px = length(vP) * 0.0011 + 0.25 * max(length(dFdx(vP)), length(dFdy(vP)));
  stand(vP, n); vec3 c = vOut > 0.5 ? facade(vW, f, n, normalize(vP), uPaint.rgb, uPaint.w, px) : inside(vW, n);
  o = film(air(c, vP));
}`,WE=Wt+hi+`
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position; in vec3 normal; in vec4 wall; out vec3 vP, vN, vW; out float vOut;
void main() { vP = bend((modelMatrix * vec4(position, 1.0)).xyz); vN = mat3(modelMatrix) * normal; vW = wall.xyz; vOut = wall.w; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,qE=Wt+vn+`
in vec3 vP, vN, vW; in float vOut; out vec4 o;
void main() {
  if (vOut < 0.12) discard;
  vec3 n = normalize(vN); float a = noise(vW.xz * 1.1), b = noise(vW.xz * 3.7 + 9.0);
  n = normalize(n + 0.5 * vec3(noise(vW.xz * 2.3) - 0.5, 0.0, noise(vW.zx * 2.3 + 5.0) - 0.5));
  stand(vP, n); o = film(air(mix(vec3(0.30, 0.27, 0.24), vec3(0.52, 0.47, 0.41), a) * (0.6 + 0.7 * b) * light(n), vP));
}`,fm=new se(new Uint16Array([0,1,2,0,2,3]),1),$E=(()=>{const n=OE+1,t=[];for(let e=0;e<n-1;e++)for(let i=0;i<n-1;i++){const s=e*n+i;t.push(s,s+1,s+n+1,s,s+n+1,s+n)}return new se(Uint16Array.from(t),1)})();class XE{constructor(t,e){this.site=t,this.cities=e,this.worker.onmessage=i=>{this.out--,i.data.run===this.run&&this.answer(i.data),this.waiting.splice(0).forEach(s=>s())},this.worker.onerror=i=>console.error("wreck:",i.message),this.group.visible=!1}group=new mn;mat=new Qe({glslVersion:We,vertexShader:GE,fragmentShader:VE,uniforms:{...zt,uCell:{value:1},uL:{value:new O},uB:{value:new O},uYaw:{value:new Vt(1,0)},uBYaw:{value:new Vt(1,0)},uWall:{value:new Xt},uPaint:{value:new Xt}}});heap=new Qe({glslVersion:We,vertexShader:WE,fragmentShader:qE,uniforms:{...zt}});grids=new Map;pieces=new Map;heaps=new Map;standing=new Map;poses=new Map;bursts=[];worker=new Worker(new URL(""+new URL("wreck.worker-COkOrWfY.js",import.meta.url).href,import.meta.url),{type:"module"});frame=null;run=0;sent=new Set;queue=[];out=0;owed=0;idle=0;struck=!1;heard={felled:0,landed:[]};busy=!1;ms=0;waiting=[];tell(t){this.worker.postMessage(t)}here(t){const e=this.frame;return[Kn(hn(t.lon)-e.mx)*e.k,-(rn(t.lat)-e.my)*e.k,t.alt]}geo(t,e,i){const s=this.frame;return{lon:ki(s.mx+t/s.k),lat:An(s.my-e/s.k),alt:i}}left(t){if(!this.frame)return!1;const e=this.here(t);return Math.hypot(e[0],e[1])>hm}open(t){this.frame={mx:hn(t.lon),my:rn(t.lat),k:zr(t.lat)},this.run++,this.sent.clear(),this.queue.length=0,this.busy=!1,this.owed=0,this.tell({do:"open",run:this.run,frame:this.frame})}give(t,e){const i=`${t}_${e}`;this.sent.has(i)||(this.sent.add(i),this.tell({do:"patch",patch:BE(this.site,this.frame,t,e)}))}near(t,e){(!this.frame||!this.standing.size&&!this.busy&&!this.struck&&this.left(t))&&this.open(t);const i=this.queue.shift();if(i){this.give(i[0],i[1]);return}const[s,a]=this.here(t),r=Math.floor(s/Dn),o=Math.floor(a/Dn);if(!(Math.hypot(s,a)>hm*1.4)){for(const[l,c]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]])if(!this.sent.has(`${r+l}_${o+c}`)&&e(this.geo((r+l+.5)*Dn,(o+c+.5)*Dn,0))){this.give(r+l,o+c);return}}}hit(t){this.frame||this.open(t.at);const[e,i]=this.here(t.at),s=Math.floor(e/Dn),a=Math.floor(i/Dn),r=t.r+40;for(let o=a-1;o<=a+1;o++)for(let l=s-1;l<=s+1;l++)this.sent.has(`${l}_${o}`)||(e>l*Dn-r&&e<(l+1)*Dn+r&&i>o*Dn-r&&i<(o+1)*Dn+r?this.give(l,o):this.queue.some(c=>c[0]===l&&c[1]===o)||this.queue.push([l,o]));this.tell({do:"hit",blow:{at:{...t.at},v:[...t.v],r:t.r}}),this.struck=this.busy=!0,this.idle=0,this.bursts.push({at:{...t.at},r:t.r,v:[0,0,0],kind:"chips"})}tick(){this.frame&&this.struck&&(this.busy||this.idle++<30)&&(this.owed=Math.min(this.owed+1,8),this.out<2&&(this.tell({do:"step",ticks:this.owed}),this.out++,this.owed=0));const t=this.heard;return(t.felled||t.landed.length)&&(this.heard={felled:0,landed:[]}),t}async caught(){for(;this.out>0;)await new Promise(t=>this.waiting.push(t))}solid(t){if(!this.standing.size)return null;const[e,i,s]=this.here(t);for(const[a,{solid:r}]of this.standing){if(!r||s<r.oz)continue;const o=Math.cos(r.yaw),l=Math.sin(r.yaw),c=Math.floor((e*o+i*l-r.ox)/r.cell),h=Math.floor((-e*l+i*o-r.oy)/r.cell),u=Math.floor((s-r.oz)/r.cell);if(c>=0&&h>=0&&c<r.nx&&h<r.ny&&u<r.nz&&r.mat[c+r.nx*(h+r.ny*u)])return a}return null}*tops(){for(const t of this.standing.values())yield[t.id,t.top]}get opened(){return this.standing.size>0}answer(t){this.busy=t.busy,t.busy&&(this.idle=0),this.ms+=(t.ms/t.ticks-this.ms)*.08,this.heard.felled+=t.felled.length;for(const e of t.standing){const i=e.id.indexOf("#"),s=!this.standing.has(e.id);this.standing.set(e.id,e),this.put(this.grids,e.id,e.mesh,e.id),s&&this.cities.hide(e.id.slice(0,i),e.id.slice(i+1))}for(const e of t.pieces)this.put(this.pieces,e.id,e.mesh,e.of);for(let e=0;e<t.poses.length;e+=dm)this.poses.set(t.poses[e],t.poses.subarray(e,e+dm));for(const e of t.gone)this.put(this.pieces,e,null,""),this.poses.delete(e);for(const e of t.heaps)this.lay(e.key,e.pos,e.nrm,e.wall);for(let e=0;e<t.puffs.length;e+=HE)this.bursts.push({at:this.geo(t.puffs[e],t.puffs[e+1],t.puffs[e+2]),r:t.puffs[e+3],v:[0,0,0],kind:"dust"});for(let e=0;e<t.landed.length;e+=4)this.heard.landed.push({at:this.geo(t.landed[e],t.landed[e+1],t.landed[e+2]),r:t.landed[e+3]})}put(t,e,i,s){const a=t.get(e);if(!i){a&&(this.group.remove(a),a.geometry.dispose(),t.delete(e));return}const r=new js;if(r.setIndex(fm),r.setAttribute("face",new Un(i.faces,4)),r.instanceCount=i.faces.length/4,r.boundingSphere=new Pa(new O(i.ball[0],i.ball[2],-i.ball[1]),i.ball[3]),a){a.geometry.dispose(),a.geometry=r,Object.assign(a.userData.look,{cell:i.cell}),a.userData.look.l.set(...i.l);return}const o=new Jt(r,this.mat),l=this.look(i,s);o.userData.look=l,o.onBeforeRender=()=>{const c=this.mat.uniforms;c.uCell.value=l.cell,c.uL.value=l.l,c.uB.value=l.b,c.uYaw.value=l.yaw,c.uBYaw.value=l.byaw,c.uWall.value=l.wall,c.uPaint.value=l.paint,this.mat.uniformsNeedUpdate=!0},this.group.add(o),t.set(e,o)}look(t,e){const i=this.frame,s=e.indexOf("#"),a=this.cities.paint(e.slice(0,s),e.slice(s+1))??{col:[.7,.68,.64],kind:1.5,x:i.mx,y:i.my,unit:i.k,base:0};return{cell:t.cell,l:new O(...t.l),b:new O(...t.b),yaw:new Vt(Math.cos(t.yaw),Math.sin(t.yaw)),byaw:new Vt(Math.cos(t.byaw),Math.sin(t.byaw)),wall:new Xt((i.mx-a.x)*a.unit,(i.my-a.y)*a.unit,a.unit/i.k,a.base),paint:new Xt(...a.col,a.kind)}}lay(t,e,i,s){const a=this.heaps.get(t);if(!e){a&&(this.group.remove(a),a.geometry.dispose(),this.heaps.delete(t));return}const r=new ye;if(r.setIndex($E),r.setAttribute("position",new se(e,3)),r.setAttribute("normal",new se(i,3)),r.setAttribute("wall",new se(s,4)),r.computeBoundingSphere(),a){a.geometry.dispose(),a.geometry=r;return}const o=new Jt(r,this.heap);this.group.add(o),this.heaps.set(t,o)}update(t,e){if(this.group.visible=!!this.frame&&this.standing.size>0,!this.group.visible)return;const i=this.frame;t.place(this.group,{mx:i.mx,my:i.my,alt:0,k:i.k});for(const[s,a]of this.poses){const r=this.pieces.get(s);if(!r)continue;const o=a[13]===1;if(o&&r.userData.still)continue;const l=r.userData.seen?1-Math.exp(-e*22):1;n0.set(a[1],a[3],-a[2]),r.position.lerp(n0,l),pm.set(a[4],a[6],-a[5],a[7]),r.quaternion.slerp(pm,l),r.userData.seen=!0,r.userData.still=o&&r.position.distanceToSquared(n0)<1e-4,!o&&a[11]>20&&Math.hypot(a[8],a[9],a[10])>6&&Math.random()<e*5&&this.bursts.push({at:this.geo(a[1],a[2],a[3]),r:Math.min(26,a[12]*1.1),v:[a[8]*.25,a[10]*.2,-a[9]*.25],kind:"dust"})}}drop(){for(const t of[this.grids,this.pieces,this.heaps]){for(const e of t.values())this.group.remove(e),e.geometry.dispose();t.clear()}this.standing.clear(),this.poses.clear(),this.frame=null,this.run++,this.busy=this.struck=!1,this.owed=0,this.tell({do:"drop"})}get counts(){return{grids:this.grids.size,pieces:this.pieces.size,heaps:this.heaps.size}}warm(){const t=new js;t.setIndex(fm),t.setAttribute("face",new Un(new Uint16Array(4),4)),t.instanceCount=1;const e=new ye;for(const[i,s]of[["position",3],["normal",3],["wall",4]])e.setAttribute(i,new se(new Float32Array(3*s),s));return[new Jt(t,this.mat),new Jt(e,this.heap)]}}const pm=new Dr,n0=new O;class YE{scene=new j0;eye=new _b;jobs=new vE;snow=new aS(rS);ground_;streets;marks;cities;wreck;dust;scars=new _3;sky=HS();heavens;changed=new Set;recall=async()=>{};last=null;constructor(t){this.heavens=new zS(t,this.sky),this.jobs.ask({do:"clouds"}).then(i=>this.heavens.noise(i.clouds)),this.streets=new uE(this.jobs,(i,s,a,r)=>this.marks.regions(i,s,a,r)),this.ground_=new gE(this.jobs,t,this.streets,this.snow);{const i=new Ms(XS(),Tu,Tu);i.wrapS=i.wrapT=br,i.minFilter=yi,i.magFilter=Ie,i.generateMipmaps=!0,i.anisotropy=Math.min(4,t.capabilities.getMaxAnisotropy()),i.needsUpdate=!0,zt.uGrain.value=i}this.marks=new zE(this.jobs,(i,s)=>this.ground_.heightAt(i,s)),this.cities=new $S(this.jobs,(i,s,a,r)=>this.marks.regions(i,s,a,r));const e=(i,s)=>{const a=this.ground_.heightAt(ki(i),An(s));return a>-1/0?a:0};this.wreck=new XE({blocks:(i,s,a,r)=>this.cities.blocks(i,s,a,r),ground:e},this.cities),this.dust=new pS((i,s)=>Math.max(-50,this.ground_.heightAt(i,s))),this.cities.onTile=i=>{this.recall(i).then(()=>this.wear(i))},this.scene.add(this.ground_.group,this.streets.group,this.cities.group,this.marks.group,this.wreck.group,this.sky,this.dust.group,this.heavens.drops.mesh)}set(t){this.heavens.set(t),this.streets.reach.value=t.reach,this.streets.plenty=t.plenty,this.cities.far=t.city}wear(t){for(const[e,i]of this.scars.tiles.get(t)??[])this.cities.isHidden(t,e)||this.cities.cut(t,e,i/10)}ground(t,e){const i=this.ground_.heightAt(t,e);return i>-1/0?Math.max(i,0):i}meets(t){const e=this.marks.at(t);if(e)return{kind:"landmark",id:e.id,name:e.name};if(this.streets.at(t))return{kind:"landmark",id:"bridge",name:"a bridge"};const i=this.wreck.solid(t);if(i)return{kind:"building",id:i};const s=this.cities.at(t);return s?{kind:"building",id:`${s.tile}#${s.id}`}:null}craft=Zo;turn=0;feel(){const t=this.craft,e=[[0,0]],i=Math.ceil(t.wing/6),s=t.nose>6?Math.ceil(t.nose/8):0,a=t.tail>7?Math.ceil(t.tail/9):0;for(let r=1;r<=i;r++)for(const o of[-1,1])e.push([-t.tail*.3*r/i*(t.wing>10?1:0),o*t.wing*r/i]);for(let r=1;r<=s;r++)e.push([t.nose*r/s,0]);for(let r=1;r<=a;r++)e.push([-t.tail*r/a,0]);return e}touches(t,e,i){return this.feel().some(([s,a])=>this.meets(le(t,e[0]*a+i[0]*s,e[1]*a+i[1]*s,e[2]*a+i[2]*s))!==null)}strike(t,e,i){const s=this.feel();this.turn++;for(let a=0;a<s.length;a++){const[r,o]=s[s.length>5?(a+this.turn)%s.length:a],l=r||o?le(t,e[0]*o+i[0]*r,e[1]*o+i[1]*r,e[2]*o+i[2]*r):t,c=this.meets(l);if(c)return c.kind==="landmark"?c:this.last&&Math.hypot(...Me(this.last,t))<5?null:(this.last={...t},s.length>5?{...c,at:l}:c)}return null}hit(t,e,i){this.wreck.left(t)&&this.settle(!0),this.wreck.hit({at:t,v:e,r:i})}settle(t=!1){for(const[e,i]of this.wreck.tops()){const s=e.indexOf("#"),a=e.slice(0,s),r=e.slice(s+1);this.scars.cut(a,r,i)&&this.changed.add(a),t&&this.cities.cut(a,r,this.scars.topOf(a,r)??i)}t&&this.wreck.drop()}mend(){this.wreck.drop();for(const[t,e]of this.scars.tiles){this.changed.add(t);for(const i of e.keys())this.cities.cut(t,i,1/0)}for(const t of this.cities.tiles.values())for(const e of[...t.hidden])this.cities.cut(t.key,e,1/0);this.scars.clear()}tick(){return this.wreck.tick()}ready(t){t.alt-this.ground(t.lon,t.lat)<900&&this.wreck.near(t,e=>this.cities.ready(e)&&this.ground_.ready(e.lon,e.lat,13))}warm(t,e,i=[]){const s=new j0;for(const a of[...this.wreck.warm(),...this.dust.warm(),...this.streets.warm(),...i])a.frustumCulled=!1,s.add(a);xc(t,[s],e,Eu),this.heavens.bounce.warm(),this.heavens.picture.render(s,e,.01)}primed=!1;prime(t,e){if(this.primed)return;this.primed=!0;const i=this.heavens.picture.renderer,s=new jn(4,4),a=i.getRenderTarget();i.setRenderTarget(s);const r=e.visible,o=[];e.visible=!0;for(const l of[this.cities.group,this.marks.group,this.ground_.group,e])l.traverse(c=>{c.frustumCulled&&(c.frustumCulled=!1,o.push(c))});xc(i,[this.cities.group,this.marks.group,this.ground_.group,e],t,Eu),e.visible=r;for(const l of o)l.frustumCulled=!0;i.setRenderTarget(a),s.dispose()}draw(t,e,i,s){this.eye.set(t),zt.uEye.value=Math.max(0,t.alt),zt.uTime.value=e%3600;const a=Math.max(0,this.ground_.heightAt(t.lon,t.lat));this.high=t.alt-a,this.lies(t,a,i),this.heavens.update(this.eye,a,i),this.streets.update(this.eye,e,s,this.high),this.ground_.update(this.eye,e),this.cities.update(this.eye,e,s),this.marks.update(this.eye,e,i),this.wreck.update(this.eye,i);for(const r of this.wreck.bursts.splice(0))this.dust.burst(r);this.dust.update(this.eye,i)}lies(t,e,i){const s=this.heavens.real?this.heavens.skies:null,a=s?s.told+1:0;a!==this.heard&&(this.heard=a,this.snow.said=s?(o,l)=>s.round(o,l):null,this.snow.turn++);const r=this.snow.at(t.lon,t.lat);this.line=Math.abs(r-this.line)>4e3||i<=0?r:this.line+(r-this.line)*(1-Math.exp(-i/1.4)),zt.uSnow.value=this.line-t.alt,zt.uLeaves.value.set(...tE(t.lat,B1(this.snow.season,t.lat,new Date))),this.heavens.lying=Math.max(0,Math.min(1,(e-this.line)/400+.3))}heard=0;line=9e3;high=0;show(t,e,i){this.heavens.show(this.scene,t,[this.cities.group,this.streets.group,this.marks.group,this.wreck.group,...i],[this.ground_.group],e,this.high)}}const J1="Terrain: Mapterhorn (mapterhorn.com/attribution)";var jE=Object.defineProperty,KE=Math.pow,Se=(n,t)=>jE(n,"name",{value:t,configurable:!0}),pn=(n,t,e)=>new Promise((i,s)=>{var a=l=>{try{o(e.next(l))}catch(c){s(c)}},r=l=>{try{o(e.throw(l))}catch(c){s(c)}},o=l=>l.done?i(l.value):Promise.resolve(l.value).then(a,r);o((e=e.apply(n,t)).next())});Se((n,t)=>{let e=!1,i="",s=L.GridLayer.extend({createTile:Se((a,r)=>{let o=document.createElement("img"),l=new AbortController,c=l.signal;return o.cancel=()=>{l.abort()},e||(n.getHeader().then(h=>{h.tileType===1||h.tileType===6?console.error("Error: archive contains vector tiles, but leafletRasterLayer is for displaying raster tiles. See https://github.com/protomaps/PMTiles/tree/main/js for details."):h.tileType===2?i="image/png":h.tileType===3?i="image/jpeg":h.tileType===4?i="image/webp":h.tileType===5&&(i="image/avif")}),e=!0),n.getZxy(a.z,a.x,a.y,c).then(h=>{if(h){let u=new Blob([h.data],{type:i}),d=window.URL.createObjectURL(u);o.src=d}else o.style.display="none";o.cancel=void 0,r(void 0,o)}).catch(h=>{if(h.name!=="AbortError")throw h}),o},"createTile"),_removeTile:Se(function(a){let r=this._tiles[a];r&&(r.el.cancel&&r.el.cancel(),r.el.src&&window.URL.revokeObjectURL(r.el.src),r.el.width=0,r.el.height=0,r.el.deleted=!0,L.DomUtil.remove(r.el),delete this._tiles[a],this.fire("tileunload",{tile:r.el,coords:this._keyToTileCoords(a)}))},"_removeTile")});return new s(t)},"leafletRasterLayer");var ZE=Se(n=>(t,e)=>{if(e instanceof AbortController)return n(t,e);let i=new AbortController;return n(t,i).then(s=>e(void 0,s.data,s.cacheControl||"",s.expires||""),s=>e(s)).catch(s=>e(s)),{cancel:Se(()=>i.abort(),"cancel")}},"v3compat"),JE=class{constructor(t){this.tilev4=Se((e,i)=>pn(this,null,function*(){if(e.type==="json"){let f=e.url.substr(10),g=this.tiles.get(f);if(g||(g=new mm(f),this.tiles.set(f,g)),this.metadata){let m=yield g.getTileJson(e.url);return i.signal.throwIfAborted(),{data:m}}let v=yield g.getHeader();return i.signal.throwIfAborted(),(v.minLon>=v.maxLon||v.minLat>=v.maxLat)&&console.error(`Bounds of PMTiles archive ${v.minLon},${v.minLat},${v.maxLon},${v.maxLat} are not valid.`),{data:{tiles:[`${e.url}/{z}/{x}/{y}`],minzoom:v.minZoom,maxzoom:v.maxZoom,bounds:[v.minLon,v.minLat,v.maxLon,v.maxLat]}}}let s=new RegExp(/pmtiles:\/\/(.+)\/(\d+)\/(\d+)\/(\d+)/),a=e.url.match(s);if(!a)throw new Error("Invalid PMTiles protocol URL");let r=a[1],o=this.tiles.get(r);o||(o=new mm(r),this.tiles.set(r,o));let l=a[2],c=a[3],h=a[4],u=yield o?.getZxy(+l,+c,+h,i.signal);if(i.signal.throwIfAborted(),u)return{data:new Uint8Array(u.data),cacheControl:u.cacheControl,expires:u.expires};let d=yield o.getHeader();if(d.tileType===1||d.tileType===6){if(this.errorOnMissingTile)throw new Error("Tile not found.");return{data:new Uint8Array}}return{data:null}}),"tilev4"),this.tile=ZE(this.tilev4),this.tiles=new Map,this.metadata=t?.metadata||!1,this.errorOnMissingTile=t?.errorOnMissingTile||!1}add(t){this.tiles.set(t.source.getKey(),t)}get(t){return this.tiles.get(t)}};Se(JE,"Protocol");function Q1(n,t){return(t>>>0)*4294967296+(n>>>0)}Se(Q1,"toNum");function tg(n,t){let e=t.buf,i=e[t.pos++],s=(i&112)>>4;if(i<128||(i=e[t.pos++],s|=(i&127)<<3,i<128)||(i=e[t.pos++],s|=(i&127)<<10,i<128)||(i=e[t.pos++],s|=(i&127)<<17,i<128)||(i=e[t.pos++],s|=(i&127)<<24,i<128)||(i=e[t.pos++],s|=(i&1)<<31,i<128))return Q1(n,s);throw new Error("Expected varint not more than 10 bytes")}Se(tg,"readVarintRemainder");function er(n){let t=n.buf,e=t[n.pos++],i=e&127;return e<128||(e=t[n.pos++],i|=(e&127)<<7,e<128)||(e=t[n.pos++],i|=(e&127)<<14,e<128)||(e=t[n.pos++],i|=(e&127)<<21,e<128)?i:(e=t[n.pos],i|=(e&15)<<28,tg(i,n))}Se(er,"readVarint");function bd(n,t,e,i,s){return s===0?i!==0?[n-1-e,n-1-t]:[e,t]:[t,e]}Se(bd,"rotate");function eg(n,t,e){if(n>26)throw new Error("Tile zoom level exceeds max safe number limit (26)");if(t>=1<<n||e>=1<<n)throw new Error("tile x/y outside zoom level bounds");let i=((1<<n)*(1<<n)-1)/3,s=n-1,[a,r]=[t,e];for(let o=1<<s;o>0;o>>=1){let l=a&o,c=r&o;i+=(3*l^c)*(1<<s),[a,r]=bd(o,a,r,l,c),s--}return i}Se(eg,"zxyToTileId");function ng(n){let t=3*n+1;return t<4294967296?31-Math.clz32(t):63-Math.clz32(t/4294967296)}Se(ng,"tileIdToZ");function QE(n){let t=ng(n)>>1;if(t>26)throw new Error("Tile zoom level exceeds max safe number limit (26)");let e=((1<<t)*(1<<t)-1)/3,i=n-e,s=0,a=0,r=1<<t;for(let o=1;o<r;o<<=1){let l=o&i/2,c=o&(i^l);[s,a]=bd(o,s,a,l,c),i=i/2,s+=l,a+=c}return[t,s,a]}Se(QE,"tileIdToZxy");var t4=(n=>(n[n.Unknown=0]="Unknown",n[n.None=1]="None",n[n.Gzip=2]="Gzip",n[n.Brotli=3]="Brotli",n[n.Zstd=4]="Zstd",n))(t4||{});function Bc(n,t){return pn(this,null,function*(){if(t===1||t===0)return n;if(t===2){if(typeof globalThis.DecompressionStream>"u")return y3(new Uint8Array(n));let e=new Response(n).body;if(!e)throw new Error("Failed to read response stream");let i=e.pipeThrough(new globalThis.DecompressionStream("gzip"));return new Response(i).arrayBuffer()}throw new Error("Compression method not supported")})}Se(Bc,"defaultDecompress");var e4=(n=>(n[n.Unknown=0]="Unknown",n[n.Mvt=1]="Mvt",n[n.Png=2]="Png",n[n.Jpeg=3]="Jpeg",n[n.Webp=4]="Webp",n[n.Avif=5]="Avif",n[n.Mlt=6]="Mlt",n))(e4||{});function ig(n){return n===1?".mvt":n===2?".png":n===3?".jpg":n===4?".webp":n===5?".avif":n===6?".mlt":""}Se(ig,"tileTypeExt");var n4=127;function sg(n,t){let e=0,i=n.length-1;for(;e<=i;){let s=i+e>>1,a=t-n[s].tileId;if(a>0)e=s+1;else if(a<0)i=s-1;else return n[s]}return i>=0&&(n[i].runLength===0||t-n[i].tileId<n[i].runLength)?n[i]:null}Se(sg,"findTile");var i4=class{constructor(t){this.file=t}getKey(){return this.file.name}getBytes(t,e){return pn(this,null,function*(){return{data:yield this.file.slice(t,t+e).arrayBuffer()}})}};Se(i4,"FileSource");var ag=class{constructor(t,e=new Headers,i=void 0){var s,a;this.url=t,this.customHeaders=e,this.credentials=i,this.mustReload=!1;let r="";"navigator"in globalThis&&(r=(a=(s=globalThis.navigator)==null?void 0:s.userAgent)!=null?a:"");let o=r.indexOf("Windows")>-1,l=/Chrome|Chromium|Edg|OPR|Brave/.test(r);this.chromeWindowsNoCache=!1,o&&l&&(this.chromeWindowsNoCache=!0)}getKey(){return this.url}setHeaders(t){this.customHeaders=t}getBytes(t,e,i,s){return pn(this,null,function*(){let a,r;i?r=i:(a=new AbortController,r=a.signal);let o=new Headers(this.customHeaders);o.set("range",`bytes=${t}-${t+e-1}`);let l;this.mustReload?l="reload":this.chromeWindowsNoCache&&(l="no-store");let c=yield fetch(this.url,{signal:r,cache:l,headers:o,credentials:this.credentials});if(t===0&&c.status===416){let d=c.headers.get("Content-Range");if(!d||!d.startsWith("bytes */"))throw new Error("Missing content-length on 416 response");let f=+d.substr(8);o.set("range",`bytes=0-${f-1}`),c=yield fetch(this.url,{signal:r,cache:"reload",headers:o,credentials:this.credentials})}let h=c.headers.get("Etag");if(h!=null&&h.startsWith("W/")&&(h=null),c.status===416||s&&h&&h!==s)throw this.mustReload=!0,new Pu(`Server returned non-matching ETag ${s} after one retry. Check browser extensions and servers for issues that may affect correct ETag headers.`);if(c.status>=300)throw new Error(`Bad response code: ${c.status}`);let u=c.headers.get("Content-Length");if(c.status===200&&(!u||+u>e))throw a&&a.abort(),new Error("Server returned no content-length header or content-length exceeding request. Check that your storage backend supports HTTP Byte Serving.");return{data:yield c.arrayBuffer(),etag:h||void 0,cacheControl:c.headers.get("Cache-Control")||void 0,expires:c.headers.get("Expires")||void 0}})}};Se(ag,"FetchSource");var s4=ag;function gi(n,t){let e=n.getUint32(t+4,!0),i=n.getUint32(t+0,!0);return e*KE(2,32)+i}Se(gi,"getUint64");function rg(n,t){let e=new DataView(n),i=e.getUint8(7);if(i>3)throw new Error(`Archive is spec version ${i} but this library supports up to spec version 3`);return{specVersion:i,rootDirectoryOffset:gi(e,8),rootDirectoryLength:gi(e,16),jsonMetadataOffset:gi(e,24),jsonMetadataLength:gi(e,32),leafDirectoryOffset:gi(e,40),leafDirectoryLength:gi(e,48),tileDataOffset:gi(e,56),tileDataLength:gi(e,64),numAddressedTiles:gi(e,72),numTileEntries:gi(e,80),numTileContents:gi(e,88),clustered:e.getUint8(96)===1,internalCompression:e.getUint8(97),tileCompression:e.getUint8(98),tileType:e.getUint8(99),minZoom:e.getUint8(100),maxZoom:e.getUint8(101),minLon:e.getInt32(102,!0)/1e7,minLat:e.getInt32(106,!0)/1e7,maxLon:e.getInt32(110,!0)/1e7,maxLat:e.getInt32(114,!0)/1e7,centerZoom:e.getUint8(118),centerLon:e.getInt32(119,!0)/1e7,centerLat:e.getInt32(123,!0)/1e7,etag:t}}Se(rg,"bytesToHeader");function Sd(n){let t={buf:new Uint8Array(n),pos:0},e=er(t),i=[],s=0;for(let a=0;a<e;a++){let r=er(t);i.push({tileId:s+r,offset:0,length:0,runLength:1}),s+=r}for(let a=0;a<e;a++)i[a].runLength=er(t);for(let a=0;a<e;a++)i[a].length=er(t);for(let a=0;a<e;a++){let r=er(t);r===0&&a>0?i[a].offset=i[a-1].offset+i[a-1].length:i[a].offset=r-1}return i}Se(Sd,"deserializeIndex");var og=class extends Error{};Se(og,"EtagMismatch");var Pu=og;function Ed(n,t){return pn(this,null,function*(){let e=yield n.getBytes(0,16384);if(new DataView(e.data).getUint16(0,!0)!==19792)throw new Error("Wrong magic number for PMTiles archive");let i=e.data.slice(0,n4),s=rg(i,e.etag),a=e.data.slice(s.rootDirectoryOffset,s.rootDirectoryOffset+s.rootDirectoryLength),r=`${n.getKey()}|${s.etag||""}|${s.rootDirectoryOffset}|${s.rootDirectoryLength}`,o=Sd(yield t(a,s.internalCompression));return[s,[r,o.length,o]]})}Se(Ed,"getHeaderAndRoot");function Td(n,t,e,i,s,a){return pn(this,null,function*(){let r=yield n.getBytes(e,i,a,s.etag),o=yield t(r.data,s.internalCompression),l=Sd(o);if(l.length===0)throw new Error("Empty directory is invalid");return l})}Se(Td,"getDirectory");var a4=class{constructor(t=100,e=!0,i=Bc){this.cache=new Map,this.maxCacheEntries=t,this.counter=1,this.decompress=i}getHeader(t){return pn(this,null,function*(){let e=t.getKey(),i=this.cache.get(e);if(i)return i.lastUsed=this.counter++,i.data;let s=yield Ed(t,this.decompress);return s[1]&&this.cache.set(s[1][0],{lastUsed:this.counter++,data:s[1][2]}),this.cache.set(e,{lastUsed:this.counter++,data:s[0]}),this.prune(),s[0]})}getDirectory(t,e,i,s,a){return pn(this,null,function*(){let r=`${t.getKey()}|${s.etag||""}|${e}|${i}`,o=this.cache.get(r);if(o)return o.lastUsed=this.counter++,o.data;let l=yield Td(t,this.decompress,e,i,s,a);return this.cache.set(r,{lastUsed:this.counter++,data:l}),this.prune(),l})}prune(){if(this.cache.size>this.maxCacheEntries){let t=1/0,e;this.cache.forEach((i,s)=>{i.lastUsed<t&&(t=i.lastUsed,e=s)}),e&&this.cache.delete(e)}}invalidate(t){return pn(this,null,function*(){this.cache.delete(t.getKey())})}};Se(a4,"ResolvedValueCache");var lg=class{constructor(t=100,e=!0,i=Bc){this.cache=new Map,this.invalidations=new Map,this.pendingFetches=new Map,this.maxCacheEntries=t,this.counter=1,this.decompress=i}getHeader(t){return pn(this,null,function*(){let e=t.getKey(),i=this.cache.get(e);if(i)return i.lastUsed=this.counter++,yield i.data;let s=new Promise((a,r)=>{Ed(t,this.decompress).then(o=>{o[1]&&this.cache.set(o[1][0],{lastUsed:this.counter++,data:Promise.resolve(o[1][2])}),a(o[0]),this.prune()}).catch(o=>{r(o)})});return this.cache.set(e,{lastUsed:this.counter++,data:s}),s})}trackSignal(t,e,i){e.refs++,i.addEventListener("abort",()=>{--e.refs<=0&&this.pendingFetches.get(t)===e&&(e.controller.abort(),this.cache.delete(t),this.pendingFetches.delete(t))},{once:!0})}getDirectory(t,e,i,s,a){return pn(this,null,function*(){let r=`${t.getKey()}|${s.etag||""}|${e}|${i}`,o=this.cache.get(r);if(o){o.lastUsed=this.counter++;let u=this.pendingFetches.get(r);return u&&this.trackSignal(r,u,a??new AbortController().signal),yield o.data}let l=new AbortController,c={controller:l,refs:0};this.trackSignal(r,c,a??new AbortController().signal),this.pendingFetches.set(r,c);let h=new Promise((u,d)=>{Td(t,this.decompress,e,i,s,l.signal).then(f=>{this.pendingFetches.delete(r),u(f),this.prune()}).catch(f=>{d(f)})});return this.cache.set(r,{lastUsed:this.counter++,data:h}),h})}prune(){if(this.cache.size>=this.maxCacheEntries){let t=1/0,e;this.cache.forEach((i,s)=>{i.lastUsed<t&&(t=i.lastUsed,e=s)}),e&&this.cache.delete(e)}}invalidate(t){return pn(this,null,function*(){let e=t.getKey();if(this.invalidations.get(e))return yield this.invalidations.get(e);this.cache.delete(t.getKey());let i=new Promise((s,a)=>{this.getHeader(t).then(r=>{s(),this.invalidations.delete(e)}).catch(r=>{a(r)})});this.invalidations.set(e,i)})}};Se(lg,"SharedPromiseCache");var r4=lg,cg=class{constructor(t,e,i){typeof t=="string"?this.source=new s4(t):this.source=t,i?this.decompress=i:this.decompress=Bc,e?this.cache=e:this.cache=new r4}getHeader(){return pn(this,null,function*(){return yield this.cache.getHeader(this.source)})}getZxyAttempt(t,e,i,s){return pn(this,null,function*(){let a=eg(t,e,i),r=yield this.cache.getHeader(this.source);if(s?.throwIfAborted(),t<r.minZoom||t>r.maxZoom)return;let o=r.rootDirectoryOffset,l=r.rootDirectoryLength;for(let c=0;c<=3;c++){let h=yield this.cache.getDirectory(this.source,o,l,r,s);s?.throwIfAborted();let u=sg(h,a);if(u){if(u.runLength>0){let d=yield this.source.getBytes(r.tileDataOffset+u.offset,u.length,s,r.etag);return{data:yield this.decompress(d.data,r.tileCompression),cacheControl:d.cacheControl,expires:d.expires}}o=r.leafDirectoryOffset+u.offset,l=u.length}else return}throw new Error("Maximum directory depth exceeded")})}getZxy(t,e,i,s){return pn(this,null,function*(){try{return yield this.getZxyAttempt(t,e,i,s)}catch(a){if(a instanceof Pu)return this.cache.invalidate(this.source),yield this.getZxyAttempt(t,e,i,s);throw a}})}getMetadataAttempt(){return pn(this,null,function*(){let t=yield this.cache.getHeader(this.source),e=yield this.source.getBytes(t.jsonMetadataOffset,t.jsonMetadataLength,void 0,t.etag),i=yield this.decompress(e.data,t.internalCompression),s=new TextDecoder("utf-8");return JSON.parse(s.decode(i))})}getMetadata(){return pn(this,null,function*(){try{return yield this.getMetadataAttempt()}catch(t){if(t instanceof Pu)return this.cache.invalidate(this.source),yield this.getMetadataAttempt();throw t}})}getTileJson(t){return pn(this,null,function*(){let e=yield this.getHeader(),i=yield this.getMetadata(),s=ig(e.tileType);return{tilejson:"3.0.0",scheme:"xyz",tiles:[`${t}/{z}/{x}/{y}${s}`],vector_layers:i.vector_layers,attribution:i.attribution,description:i.description,name:i.name,version:i.version,bounds:[e.minLon,e.minLat,e.maxLon,e.maxLat],center:[e.centerLon,e.centerLat,e.centerZoom],minzoom:e.minZoom,maxzoom:e.maxZoom}})}};Se(cg,"PMTiles");var mm=cg;const hg="Buildings and streets: © OpenStreetMap contributors, Overture Maps Foundation (ODbL)",W=n=>document.querySelector(n),xe=n=>n.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Br=new URLSearchParams(location.search),Cr=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,Ii=new qM({canvas:W("#view"),antialias:!1,powerPreference:"high-performance"});Ii.outputColorSpace=Sa;Ii.setClearColor(10466502);Ii.setPixelRatio(Math.min(devicePixelRatio,Number(Br.get("dpr"))||2));const Wn=new ri(62,1,1.5,16e5),ug=()=>{Ii.setSize(innerWidth,innerHeight,!1),Wn.aspect=innerWidth/innerHeight,Wn.updateProjectionMatrix()};addEventListener("resize",ug);ug();const rt=new YE(Ii),Ge=new F5(document.body),ie=new Y_,Ta=ie.chase,Aa=new oS(rt,Br),gn=new zc(Number(Nt.get("volume","0.7")),Nt.get("loud","0")==="1"),ne=new z_(10);Ge.pull=Nt.get("pull","1")==="1";const yc=new D5(W("#six"));let wr=Nt.get("six","1")==="1";function dg(n){wr=n,Nt.set("six",n?"1":"0"),document.body.classList.toggle("six",n)}let gt=ns(Br.get("craft")??Nt.get("craft","stunt")),ve=(Br.get("real")??Nt.get("real","0"))==="1";const He=new xr(gt.id),Xs=new xr("stunt",1,.55),Jn=new Ea(yd());Xs.visible=!1;rt.scene.add(He,Xs,Jn.group);const Ad=new Ib,fg=new Zb,pg=new Qb(W("#guide"));rt.scene.add(Ad.group,fg.group);let dr=null,Tt="cover",$=e1({lon:-122.4935,lat:37.8105,alt:130},zn(62)),Cn=0,sn={at:$.at,q:$.q,fov:62},mg=0,wc=0,Ra=0,ma=Nt.get("scars","1")==="1";const Ys=[],Rd=new Nb,Di=new b_(ld(gt.id)),tc=new E_((n,t)=>Math.hypot(...Me(n,t)));rt.scene.add(Rd.mesh);let Wi=!0;const Xe=new Map,cn=new P5,ke=new k5(ne,Xe,()=>({by:Nt.get("by",""),plane:gt.id,real:ve,name:l4}),n=>Hd(n),()=>On?.reload(),()=>Je("This browser will not store your flights. Copy the link of any you want to keep.",6));let kr=new Map;function Ca(n,t){try{const e=H3(n),i=Xe.get(e.id);if(i)return i.mine||=t,i;const s=new wu(e,n,t);return Xe.set(e.id,s),s}catch(e){return console.warn("a post that will not open:",e.message),null}}async function o4(){try{const n=await fetch("ribbons/index.json");if(!n.ok)return;for(const t of await n.json()){const e=await fetch(`ribbons/${t}`);e.ok&&Ca(new Uint8Array(await e.arrayBuffer()),!1)}}catch{}}const gg=n=>`${location.origin}${location.pathname}#r=${V3(n.bytes)}${n.mine?"":t5(cn.me,cn.stars(n.post.id).mine)}`;let Lu=Mu.map(n=>({name:n.name,lon:n.at[0],lat:n.at[1]}));function l4(n,t){const e=a=>{let r=6e4,o=`${Math.abs(a.lat).toFixed(1)}° ${a.lat<0?"S":"N"}, ${Math.abs(a.lon).toFixed(1)}° ${a.lon<0?"W":"E"}`;for(const l of[...Lu,...Qo().filter(c=>!/^-?\d/.test(c.label)).map(c=>({...c,name:c.label.split(", ")[0]}))]){const c=Math.hypot(...Me({...a,alt:0},{lon:l.lon,lat:l.lat,alt:0}));c<r&&(r=c,o=l.name)}return o},i=e(n),s=e(t);return i===s?i:`${i} to ${s}`}const vg=()=>Math.floor(Date.now()/864e5);let Cd=0;function Je(n,t=3){const e=W("#say");e.innerHTML=n,e.classList.add("on"),Cd=Cn+t}const Iu=[];function De(n,t=1){const e=R3(n,t);e.length&&(Iu.push(...e),Hc())}function Hc(){document.body.classList.toggle("armed",an("guns")),an("pen")||(Wi=!0),W("#wind").hidden=!an("wind"),el(),Lg()}function el(n){n!==void 0&&(Wi=!0,Ji=n);const t=Wi?Ji:Vi;Jn.paint(t),ne.dye=t;const e=W("#pen");e.hidden=!an("pen"),e.classList.toggle("up",!Wi),e.setAttribute("aria-pressed",String(!Wi)),e.querySelector("i").style.background=Nc(Ji),e.querySelector("span").textContent=Wi?"Lift pen":"Pen down"}let Ji=yd();function Gc(){if(!an("pen")){Je(`<b>The pen</b><small>${Uc("pen")}</small>`,3);return}Wi=!Wi,el()}function xg(){let n=0,t=0,e=0;for(const[i,s]of kr){const a=Xe.get(i)?.course;if(!a)continue;const r=a.medal(s);r!=="done"&&n++,r==="gold"&&(t++,a.kind==="race"&&e++)}De("ribbons",kr.size),De("medals",n),De("golds",t),De("racegold",e)}let Fl=!1;function c4(n){const t=ea($),e=rt.ground($.at.lon,$.at.lat);De("far",t*n),De("high",$.at.alt),De("mach",$.real?.mach??t/tn($.at.alt).sound),$.real&&De("pull",xa),!Fl&&$.at.alt>l_?(Fl=!0,Je(`<b>Over the Kármán line: 100 km. This is space.</b><small>${gt.aero.jets?`The stick still turns you. ${ve?"BRAKE":"SLOW"} brings you home.`:"Nothing up here to fly on. You will fall back by yourself."}</small>`,7)):Fl&&$.at.alt<c_&&(Fl=!1),e>-1/0&&$.at.alt-Math.max(0,e)<30&&De("low",n),As($.q)[1]<-.5&&De("upside",n),Math.abs($.at.lat)>66.56&&De("polar")}function h4(){if(!Iu.length||Cn<Cd+.4||Tt!=="fly")return;const n=Iu.shift();if(gn.sound?.earned(),typeof n=="number"){Je(`New trail: <b>${xe(Rn[n].name)}</b><small>Write with it from CON.</small>`,4);return}const t=fd(n),e=matchMedia("(pointer:coarse)").matches;Je(`Earned: <b>${t.name}</b><small>${n==="guns"?`${e?"FIRE":"Space"} shoots. This one has ${ld(gt.id).name}.`:n==="pen"?`${e?"Its button":"P"} lifts it and puts it down.`:n==="wind"?`${e?"Its button":"T"} takes back fifteen seconds. Tap again for more.`:"Start one from the menu, over any city."}</small>`,5)}function Vo(n){const t=Me(sn.at,n),e=Math.hypot(...t)||1,i=Bn(sn.q);return[e,(t[0]*i[0]+t[1]*i[1]+t[2]*i[2])/e]}let yg=null,Du=[0,0,0];function gm(n,t){const e=gn.sound;if(!e)return;const i=Tt==="watch"?Ce:null,s=i?ns(i.k?.post.plane??gt.id):gt,a=i?Du:$.v,r=Math.hypot(...a),[o,l]=Vo(t),c=Me(sn.at,t),h=i?null:$.real,u=s.aero.wet>s.aero.dry,d=i?null:$.e,f=d?.lit??1,g=s.aero.rocket?i?0:d?.burn??0:void 0,v=h?h.power:i?.7:fr?.boost?1:fr?.brake?.25:.4+.35*(fr?.throttle??.6),m=i?!ie.away:ie.cam==="ground";e.frame({craft:s.id,power:(h&&u?Math.min(1,v/Nn):v)*f,burn:u?(h?Math.max(0,v-Nn)/(1-Nn):!i&&fr?.boost?1:0)*f:0,rocket:g,air:d_(t.alt),speed:r,brisk:r/Ta.cruise,g:h?.g??1,edge:h?Math.max(h.aoa/s.aero.stall,h.stalled):i?0:Math.max(0,1.9-r/s.arcade.stall),mach:h?.mach??r/340,far:o,near:Ta.size*20,closing:m?-(a[0]*c[0]+a[1]*c[1]+a[2]*c[2])/Math.max(1,o):0,pan:m?l:0,inside:!i&&ie.inside,warn:Tt==="fly"&&document.body.classList.contains("warned")?W("#warn").classList.contains("out")?2:1:0,still:Tt!=="fly"&&Tt!=="watch",gun:Di.gun,fire:Tt==="fly"&&an("guns")&&Ge.fire?Di.turning:0},n)}ie.cam=(n=>Xl.includes(n)&&n!=="ground"?n:"chase")(Nt.get("cam","chase"));function kd(){ie.cam=Xl[(Xl.indexOf(ie.cam)+1)%Xl.length],Nt.set("cam",ie.cam),Je($_[ie.cam],1.3)}{const n=W("#view");let t=null,e=0,i=0,s=0,a=0;n.addEventListener("pointerdown",o=>{t=o.pointerId,e=o.clientX,i=o.clientY,s=0,a=performance.now();try{n.setPointerCapture(t)}catch{}}),n.addEventListener("pointermove",o=>{if(o.pointerId!==t)return;const l=2.4/Math.min(innerWidth,innerHeight),c=o.clientX-e,h=o.clientY-i;e=o.clientX,i=o.clientY,s+=Math.hypot(c,h),s>7&&ie.look(-c*l,h*l)});const r=o=>{o.pointerId===t&&(t=null,(s<=7&&performance.now()-a<400||Math.abs(ie.want.yaw)+Math.abs(ie.want.pitch)<.2)&&ie.ahead())};for(const o of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(o,r)}W("#ahead").onclick=()=>{ie.ahead(),W("#ahead").blur()};Ge.onPad=n=>{n==="cam"?kd():ie.ahead()};let fe=null,Wo=null,qo=null;function u4(n){fe={k:n,a:new Vb(n.course,Ne)},Xs.become(n.post.plane),Wo=n.post.id,gn.sound?.begin(),Je(`<b>${xe(n.post.name)}</b><small>by ${xe(n.post.by||"someone")}${bg(n)} · ${n.post.kind==="race"?`beat ${Cr(n.course.par)}`:"stay on the line"}</small>${d4(n.course.limits)}`,4)}function d4(n){const t=n.over==="ground"?"above the ground":"above the sea",e=[n.rings.length?`${n.rings.length} rings`:"",n.ceiling!==null?`under ${ln(n.ceiling)}${n.deck===null?` ${t}`:""}`:"",n.deck!==null?`over ${ln(n.deck)} ${t}`:"",n.line!==null?`within ${ln(n.line)} of the line`:""].filter(Boolean);return e.length?`<small>${e.join(" · ")}</small>`:""}function $o(){fe?.k.ribbon&&(fe.k.ribbon.mat.uniforms.uDone.value=-1),fe=null,Xs.visible=!1,W("#run").hidden=!0}function f4(){for(const n of Xe.values())if(!(fe||!n.post.flight||n.page&&n!==qo||!n.shown||!n.course)){if(Wo===n.post.id){Math.hypot(...Me(n.post.at,$.at))>300&&(Wo=null);continue}n.course.begins($.at,$.q)&&u4(n)}for(const n of Xe.values())n.post.kind==="note"&&!n.found&&n.shown&&Math.hypot(...Me(n.post.at,$.at))<70&&(n.found=!0,De("read"),gn.sound?.ring(!0),Je(`<q>${xe(n.post.message)}</q><small>${xe(n.post.by||"someone")}${n.post.name?`, ${xe(n.post.name)}`:""}</small>`,7))}function p4(){if(!fe)return;const{k:n,a:t}=fe,e=t.passed.length,i=t.step($.at,rt.ground($.at.lon,$.at.lat));if(t.passed.length>e){const s=t.passed.at(-1);pg.ring(s),gn.sound?.ring(s),s&&De("rings"),s||Je(`Missed a ring<small>${n.course.kind==="race"?`+${mc.race} s`:`+${ln(mc.trace)}`}</small>`,1.6)}if(i){const s=t.done,a=n.course,r=kr.get(n.post.id),o=a.medal(s),l=`${ln(s.off)} off the line${s.missed===void 0?"":` · ${a.rings.length-s.missed} of ${a.rings.length} rings`}`;(!r||a.better(s,r))&&(kr.set(n.post.id,s),Li.keepBest(n.post.id,s)),Je(`<b>${o==="done"?"Flown":o[0].toUpperCase()+o.slice(1)}</b> ${Cr(s.seconds)} · ${l}${n.post.message?`<q>${xe(n.post.message)}</q>`:""}<small>${xe(n.post.by||"someone")} flew it in ${Cr(a.par)}</small>`,9),n.found=!0,gn.sound?.finish(o),xg(),n.post.message&&De("read"),$o();return}t.lost&&(gn.sound?.ring(!1),Je(`${t.why==="ceiling"?"Through the ceiling.":t.why==="deck"?"Below the hard deck.":"Off the ribbon."} Fly back to its start to try again.`),$o())}function Pr(n,t,e,i=!1){if(!ve)return e1(n,t,Math.max(gt.arcade.slow,e??(n.alt>gt.ceiling*.8?gt.arcade.full:gt.arcade.cruise)));const s=x_(gt,n.alt),a=Math.max(s*.75,Math.min(Math.max(s*1.5,hc(gt,n.alt)*.97),e??s));i&&(t=Ye(t,Ze([1,0,0],-i1(gt,n.alt,a).aoa)));const r=s1(gt,n,t,a);return Ge.lever=r.real.power,r}function Pd(n){Ta.suit(n.nose+n.tail,ve?n.start:n.arcade.cruise,ve?n.start*2:n.arcade.boost),ie.shape=[n.wing,n.nose,n.tail],Jn.clearOf(Ta.size*20)}function wg(){Nt.set("craft",gt.id),Nt.set("real",ve?"1":"0"),Nt.set("side",Lr?"1":"0"),Ge.real=ve,rt.craft=gt,Di.suit(ld(gt.id)),He.become(gt.id),yc.suit(gt,ve),Jn.half=Pc(gt.wing),Jn.behind=gt.tail*.92,Pd(gt),document.body.classList.toggle("real",ve),document.body.classList.toggle("mirror",Lr),W("#pads [data-hold=brake]").hidden=ve&&!gt.aero.brake&&!gt.aero.jets,W("#pads [data-hold=brake]").textContent=ve?"BRAKE":"SLOW"}dg(wr);let Lr=Nt.get("side","0")==="1",_a=Nt.get("high","0")==="1";const Mg=n=>_a||gt.dropped?gt.high:n;let Xo=!1;function yo(n){if(n.high!==void 0){if(_a=n.high,Nt.set("high",_a?"1":"0"),Tt==="paused"){const i=Math.max(0,rt.ground($.at.lon,$.at.lat));Qs({...$.at,alt:Mg(i+400+gt.room)},zn(Zs($.q))),Xo=!0}return}const t=!!$.real,e=n.craft!==void 0||n.real!==void 0;if(e&&ke.other(),gt=ns(n.craft??gt.id),ve=n.real??ve,Lr=n.lefty??Lr,e){const i=ea($);n.craft&&gt.dropped&&$.at.alt<gt.high*.6?(Qs({...$.at,alt:gt.high},zn(Zs($.q))),Xo=!0):$=Pr($.at,$.q,i,t),fe&&$o()}wg(),ie.reset()}function Qs(n,t=$.q,e){ke.end(),qo=null,$=Pr(n,t,e),ne.clear(),Jn.clear(),ie.reset(),Ys.length=0,tc.clear(),oi=null,W("#wind").classList.remove("on"),Wo=null,he=null,$o()}function Vc(n=ve?6:3){const t=Math.max(0,ne.n-1-Math.round(n*ne.hz)),e=ne.n?ne.pose(t):{at:le($.at,0,200,0),q:$.q},i=t>0?Math.hypot(...Me(ne.pose(t-1).at,e.at))*ne.hz:void 0;ne.cut(t+1),ke.cut(ne.n),$=Pr(e.at,e.q,ve?i:void 0,!0),ir={at:$.at,q:$.q},Jn.clear();for(let s=Math.max(0,ne.n-600);s<ne.n;s++)Jn.paint(ne.inkOf(s)),Jn.push(ne.pose(s),ne.hz);el(),ie.reset(),He.visible=!0,Tt="fly",fe&&(Je("Rewound. The course begins again at its start."),$o())}let oi=null;const m4=new L_;let vm=0;function Ld(){if(!an("wind")){Tt==="fly"&&Je(`<b>Wind back</b><small>${Uc("wind")}</small>`,3);return}if(Tt!=="fly"&&Tt!=="down"&&Tt!=="wind"||ne.n<2)return;oi||(oi=new P_((ne.n-1)/ne.hz),Ys.length=0,Tt="wind",W("#wind").classList.add("on")),oi.tap();const n=Math.round(oi.back);Je(`<b>${n<60?`${n} s`:`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`} back</b><small>${oi.spent?"That is where it began.":"Tap again for more."}</small>`,2.5)}function g4(){const n=Math.max(0,ne.n-1-oi.shown*ne.hz),t=Math.min(ne.n-2,Math.floor(n)),e=ne.pose(t),i=ne.pose(t+1),s=Me(e.at,i.at),a=n-t;return{at:le(e.at,s[0]*a,s[1]*a,s[2]*a),q:Rc(e.q,i.q,a),v:[s[0]*ne.hz,s[1]*ne.hz,s[2]*ne.hz]}}function v4(){const n=oi.back;oi=null,W("#wind").classList.remove("on"),Vc(n)}function _g(n){De("crashes"),Tt="down",mg=1.5,gn.sound?.crash(),He.visible=!1,rt.dust.burst({at:$.at,r:5+gt.wing*.45,v:[$.v[0]*.2,6,$.v[2]*.2],kind:"chips"}),Je(n)}function Id(n,t){yg={...n},gn.sound?.hit(...Vo(n),t)}let xm=0,i0=null,ko=0;function x4(){const n=an("guns")&&Ge.fire&&!$.down,t=Di.pull(n,1/Ne,$.at,$.q,$.v),e=Di.gun;if(n&&ve&&e.kick){const s=Ve($.q),a=e.kick*Di.turning/gt.aero.mass/Ne;for(let r=0;r<3;r++)$.v[r]-=s[r]*a}const i=Math.max(1,Math.ceil(e.rpm/60/40));for(const s of t){const a={r:s,hot:xm%4===0,lead:null,met:1/0};xm++%i===0||!i0?i0=a:a.lead=i0,Ys.push(a)}}let y4=0,wo={at:$.at,q:$.q};function w4(){const n=Di.gun;if(Tt!=="fly"||!Di.turning||!Ge.fire||!an("guns")||ie.inside)return null;const t=n.at[y4++%n.at.length],e=Ve(wo.q),i=Bn(wo.q),s=As(wo.q);return{at:le(wo.at,i[0]*t[0]+s[0]*t[1]-e[0]*t[2],i[1]*t[0]+s[1]*t[1]-e[1]*t[2],i[2]*t[0]+s[2]*t[1]-e[2]*t[2]),f:e}}function M4(){const n=Di.gun,t=tn($.at.alt).rho/1.225;ko-=1/Ne;let e=0;for(const i of Ys){const{r:s}=i;let a=s.age>__;if(i.lead)nu(s,1/Ne,n.drag,t),s.age>=i.lead.met&&(a=!0,rt.meets(s.at)?.kind==="building"?tc.add(s):Math.random()<.3&&ym(s.at));else{const r=Math.max(2,Math.ceil(Math.hypot(...s.v)/Ne/6)),o=s.at.alt<rt.ground(s.at.lon,s.at.lat)+1e3;for(let l=0;l<r&&!a;l++){if(nu(s,1/Ne/r,n.drag,t),he&&p1(he,s.at)){De("saucers"),gn.sound?.pop(...Vo(s.at)),rt.dust.burst({at:s.at,r:11,v:[0,2,0],kind:"chips"}),a=!0;break}if(!o)continue;const c=rt.meets(s.at);c?.kind==="building"?(tc.add(s),a=!0,ko<=0&&(ko=.06,rt.dust.burst({at:s.at,r:2+2*s.bite,v:[-s.v[0]*.015,3,-s.v[2]*.015],kind:"chips"}))):(c||s.at.alt<rt.ground(s.at.lon,s.at.lat))&&(ym(s.at),a=!0)}a&&(i.met=s.age)}a||(Ys[e++]=i)}Ys.length=e;for(const i of tc.take(1/Ne))rt.hit(i.at,[i.v[0]*.3,i.v[1]*.3,i.v[2]*.3],i.r),Id(i.at,i.r)}function ym(n){ko>0||(ko=.05,rt.dust.burst({at:n,r:3.5,v:[0,5,0],kind:"dust"}))}let he=null,Dd=0,wm=0;function Ud(n=1,t=0){const e=Ve($.q),i=Math.hypot(e[0],e[2])||1,s=le($.at,e[0]/i*1100,0,e[2]/i*1100),a=Math.max(0,rt.ground(s.lon,s.lat)),r=700/rt.eye.k,o=(s.lon+180)/360,l=rn(s.lat),c=rt.cities.blocks(o-r,l-r,o+r,l+r).map(u=>Math.max(...u.parts.map(d=>d.top))).sort((u,d)=>d-u),h=c[Math.min(5,c.length-1)]??a+30;n===1&&(Dd=Ra),he=Cb({...s,alt:Math.max(a+260,h+170)},Math.max(a+60,h*.6+a*.4),Math.floor($.at.lon*1e5),n,t),Je(`<b>Wave ${n}</b><small>They are over the city. ${matchMedia("(pointer:coarse)").matches?"FIRE":"Space"} shoots.</small>`,4)}function _4(){if(!he)return;if(he.state!=="on"){Cn>wm&&(he.state==="cleared"?Ud(he.wave+1,he.score):he=null);return}kb(he);for(let t=he.bombs.length-1;t>=0;t--){const e=he.bombs[t],i=rt.meets(e.at),s=rt.ground(e.at.lon,e.at.lat);if(i?.kind==="building")rt.hit(e.at,[0,-30,0],13),Id(e.at,13);else if(i||e.at.alt<s)rt.dust.burst({at:e.at,r:9,v:[0,6,0],kind:"chips"});else if(e.age<1500)continue;he.bombs.splice(t,1)}Tt==="fly"&&p1(he,$.at,13.5+gt.wing)&&(De("saucers"),rt.dust.burst({at:$.at,r:12,v:[0,0,0],kind:"chips"}),_g("Into a saucer"));const n=he.state;if(n!=="on"){wm=Cn+6,n==="cleared"&&(De("waves"),gn.sound?.finish("silver"));const t=Ra-Dd;Je(n==="cleared"?`<b>Wave ${he.wave} is gone</b><small>${he.score.toLocaleString()} points · ${t} building${t===1?"":"s"} lost</small>`:`<b>They have landed</b><small>${he.score.toLocaleString()} points, wave ${he.wave} · ${t} building${t===1?"":"s"} lost</small>`,6)}}let xa=1,Uu=0,Mc=null,fr=null;const b4=n=>ve?M_($,n,rt,gt):r_($,n,rt,gt);function S4(){const n=Mc?Mc($):Ge.read(1/Ne);if(fr=n,Tt==="fly"){for(const e of b4(n))if(e.type==="crash")_g(e.into==="ground"?"Into the ground":e.into==="building"?"Into a building":`Into ${xe(e.name??"a landmark")}`);else if(e.type==="smash"){e.strike.id!=="piece"&&wc++;{const i=Math.max(6.5,4+gt.wing*.35);rt.hit(e.strike.at??$.at,[...$.v],i),Id(e.strike.at??$.at,i)}}$.real&&$.real.g>xa&&(xa=$.real.g,Uu=Cn),$.tick%(Ne/ne.hz)===0&&!$.down&&(ne.push($.at,$.q),ke.step(),ne.n>9e3&&(ne.drop(3e3),ke.forgot(3e3))),x4(),$.tick%6===0&&f4(),p4()}M4(),_4();const t=rt.tick();for(let e=0;e<t.felled;e++)Ra++,De("felled"),gn.sound?.fall(...Vo(yg??$.at));for(const e of t.landed)gn.sound?.land(...Vo(e.at),e.r)}let Ce=null;function Nd(n,t,e=t?.post.dye??0,i="fly"){const s=ns(t?.post.plane??gt.id);He.become(s.id),Pd(s),ie.reset(),ie.ahead(),Ce={f:n,t:0,cam:new j_(n,(a,r)=>Math.max(0,rt.ground(a,r)),Math.max(1,(s.nose+s.tail)/14)),k:t,back:i},Tt="watch",Mi(!1),W("#stopwatch").hidden=!1,W("#stopwatch").textContent=i==="globe"?"Back to the trails":"Back to flying",W("#tools").hidden=W("#dials").hidden=W("#six").hidden=!0,t&&Je(`<b>${xe(t.post.name)}</b><small>by ${xe(t.post.by||"someone")}${bg(t)}</small>`,4)}function bg(n){return n.post.plane==="stunt"&&!n.post.real?"":`, in the ${ns(n.post.plane).name}${n.post.real?", for real":""}`}function Sg(){Ce=null,He.become(gt.id),Pd(gt),ie.ahead(),W("#stopwatch").hidden=!0,W("#tools").hidden=W("#dials").hidden=W("#six").hidden=!1,Xs.visible=!1,He.visible=!0,ie.reset()}function Eg(){const n=Ce;if(n?.back==="globe"&&n.k){nl(n.k);return}if(Sg(),Tt="fly",n&&Math.hypot(...Me($.at,Fn(n.f,n.t).at))>8e3){const t=Fn(n.f,0);Tg(t.at,t.q)}}W("#stopwatch").onclick=Eg;function Tg(n,t){const e=Ve(t),i=Math.hypot(e[0],e[2])||1,s=420*Math.max(1,(ve?gt.start:gt.arcade.cruise)/95),a=le(n,-e[0]/i*s,12,-e[2]/i*s);Qs({...a,alt:Math.max(a.alt,rt.ground(a.lon,a.lat)+30)},zn(Zs(t)))}function E4(n,t){const e=420*Math.max(1,(ve?gt.start:gt.arcade.cruise)/95),i=Ve(zn(t)),s=gt.wing+6,a=Bn(zn(t)),r=(l,c)=>{for(let h=0;h<=l+20;h+=12)for(const u of[-s,0,s]){const d=le(n,-i[0]*h+a[0]*u,h*c,-i[2]*h+a[2]*u);if(h>40&&rt.ground(d.lon,d.lat)+gt.belly+6>d.alt||rt.meets(d))return!1}return!0};for(const l of[1,.75,.55,.4,.28])for(const c of[.03,.12,.25]){const h=e*l;if(r(h,c)){const u=le(n,-i[0]*h,h*c,-i[2]*h);$=Pr(u,zn(t,-Math.atan(c)*57.3));return}}let o=n.alt;for(let l=-e;l<=e*1.5;l+=25)for(const c of[-s,0,s]){const h=le(n,i[0]*l+a[0]*c,0,i[2]*l+a[2]*c),u=rt.ground(h.lon,h.lat);u>o&&(o=u)}$=Pr({...le(n,-i[0]*e,0,-i[2]*e),alt:o+gt.belly+60},zn(t))}const vi=W("#sheet");function Hr(n){vi.innerHTML=n,W("#panel").hidden=!1,Tt==="fly"&&(Tt="paused")}let qi=null,ys=null;function Mi(n=!0){W("#panel").hidden=!0,qi&&(rt.scene.remove(qi.group),qi.dispose(),qi=null),ys=null,dr=null,Jn.group.visible=!0,n&&Tt==="paused"&&(Tt="fly")}function Ag(){Hr(`<h2>Your ribbon</h2><p style="margin:0 0 6px">From here on you write in this. What you have written stays as it is${ke.on?", and every flight is written down on this device by itself: SEE has them":""}.</p><div id="dyes"></div><div class="row" id="nib"></div><div class="row end"><button class="main" id="no">Keep flying</button><button id="keepit">Keep what you have flown</button></div>`);const n=()=>{W("#nib").innerHTML=an("pen")?`<button id="up" aria-pressed="${!Wi}">${Wi?"Lift the pen":"The pen is up: put it down"}</button>`:`<p class="earn" style="margin:0;min-height:0"><b>Lift the pen</b>, to leave gaps: not yet. ${Uc("pen")}</p>`;const e=vi.querySelector("#up");e&&(e.onclick=()=>{Gc(),n()})};k3(W("#dyes"),Ji,e=>{el(e),n()}),n();const t=W("#keepit");t.disabled=ne.seconds<3,t.disabled&&(t.textContent="Nothing flown to keep yet"),t.onclick=()=>{Mi(),T4()},W("#no").onclick=()=>Mi()}function T4(){if(ne.seconds<3){Je("Fly a little first.");return}const n=ne.flight(),t=n.n-1;let e=Math.max(0,t-60*n.hz),i=t,s=!1;const a=()=>{const f=$l(n,e,i),g=(f.ink??[]).filter(v=>v.dye!==Vi);return s||!g.length?(delete f.ink,{cut:f,dye:Ji}):{cut:f,dye:g[0].dye}};Hr(`<h2>Keep this ribbon</h2><div class="two"><div><label for="ra">From <span id="la"></span></label><input id="ra" type="range" min="0" max="${t}" value="${e}"></div><div><label for="rb">To <span id="lb"></span></label><input id="rb" type="range" min="0" max="${t}" value="${i}"></div>
  <div><label for="rn">Name</label><input id="rn" type="text" maxlength="${Zn.name}" placeholder="Under the bridge and up"></div><div><label for="rw">Signed</label><input id="rw" type="text" maxlength="${Zn.by}" value="${xe(Nt.get("by",""))}"></div></div><label for="rm">Whoever flies it to the end gets to read</label><textarea id="rm" maxlength="${Zn.message}"></textarea>
  <div class="row"><button data-kind="race" aria-pressed="true">Race: beat my time</button><button data-kind="trace" aria-pressed="false">Trace: stay on my line</button></div>
  <details id="rules"><summary>Rings, ceiling, deck</summary><div class="two">
  <div><label for="gr">Rings <span id="lgr"></span></label><input id="gr" type="range" min="0" max="24" value="0"></div><div><label for="gs">Ring size <span id="lgs"></span></label><input id="gs" type="range" min="8" max="120" step="2" value="${Math.round(Math.max(18,gt.wing*1.9)/2)*2}"></div>
  <div><label for="gc">Hard ceiling <span id="lgc"></span></label><input id="gc" type="range" min="0" max="40" value="40"></div><div><label for="gd">Hard deck <span id="lgd"></span></label><input id="gd" type="range" min="0" max="40" value="0"></div>
  <div><label for="gl">Off the line by at most <span id="lgl"></span></label><input id="gl" type="range" min="2" max="21" value="21"></div><div><label>Heights are above</label><div class="row" style="margin-top:0"><button data-over="sea" aria-pressed="true">the sea</button><button data-over="ground" aria-pressed="false">the ground</button></div></div></div>
  <p style="font-size:13px;margin:6px 0 0">They are set round the way you flew it, so nobody is asked for what has not been done.</p></details><div class="row" id="inks"><button data-plain="0" aria-pressed="true">As I wrote it</button><button data-plain="1" aria-pressed="false">All in <i style="display:inline-block;width:34px;height:13px;border-radius:4px;vertical-align:-1px;background:${Nc(Ji)}"></i></button></div>
  <div class="row end"><button class="main" id="keep">Keep it</button><button id="see">Watch it</button><button id="no">Keep flying</button></div>`);let r="race",o="sea",l=m1;const c=f=>Number(W(f).value),h=()=>{const f=$l(n,e,i);let g=-1/0,v=1/0;for(let E=0;E<f.n;E+=2){const A=Fn(f,E/f.hz).at,b=o==="ground"?rt.ground(A.lon,A.lat):0;b>-1/0&&(g=Math.max(g,A.alt-b),v=Math.min(v,A.alt-b))}const m=E=>5+E*3+E*E*.4,p=c("#gc"),M=c("#gd"),x=c("#gl"),y=gt.belly+2;l={rings:zb(new lu(f,r).along,c("#gr")),ring:c("#gs"),ceiling:p===40||g===-1/0?null:Math.ceil(g+m(p)),deck:M===0||v===1/0?null:Math.floor(Math.max(o==="ground"?y:-400,v-m(40-M))),over:o,line:x===21?null:x*5},dr=new lu(f,r,l);const w=(E,A)=>{W(E).textContent=A},S=l.over==="ground"?"above ground":"above sea";w("#lgr",l.rings.length?String(l.rings.length):"none"),w("#lgs",ln(l.ring)),w("#lgc",l.ceiling===null?"none":`${ln(l.ceiling)} ${S}`),w("#lgd",l.deck===null?"none":`${ln(l.deck)} ${S}`),w("#lgl",l.line===null?"not set":ln(l.line))},u=f=>{if(vi.classList.toggle("peek",f),f){const g=(e+(i-e)*.3)/n.hz,v=Fn(n,g),m=new su;m.suit(gt.nose+gt.tail,95,250),ys=m.see(v.at,v.q,95,0),He.userData.at=v}};for(const f of["#gr","#gs","#gc","#gd","#gl"]){const g=W(f);g.oninput=h,g.onpointerdown=()=>u(!0),g.onpointerup=g.onpointercancel=g.onblur=()=>u(!1),g.onkeydown=v=>{/^Arrow/.test(v.key)&&u(!0)},g.onkeyup=()=>u(!1)}for(const f of vi.querySelectorAll("[data-over]"))f.onclick=()=>{o=f.dataset.over,vi.querySelectorAll("[data-over]").forEach(g=>g.setAttribute("aria-pressed",String(g===f))),h()};const d=f=>{i-e<20&&(f===e?e=Math.max(0,i-20):i=Math.min(t,e+20)),W("#say").classList.remove("on"),W("#la").textContent=`${((t-e)/n.hz).toFixed(0)} s ago`,W("#lb").textContent=i===t?"now":`${((t-i)/n.hz).toFixed(0)} s ago`,qi&&(rt.scene.remove(qi.group),qi.dispose());const g=a();qi=Ea.of(g.cut,g.dye,Pc(gt.wing)),rt.scene.add(qi.group),Jn.group.visible=!1;const v=Fn(n,f/n.hz),m=new su;m.suit(gt.nose+gt.tail,95,250),ys=m.see(v.at,v.q,95,0),He.userData.at=v,h()};W("#ra").oninput=f=>{e=Number(f.target.value),d(e)},W("#rb").oninput=f=>{i=Number(f.target.value),d(i)};for(const f of vi.querySelectorAll("[data-kind]"))f.onclick=()=>{r=f.dataset.kind,vi.querySelectorAll("[data-kind]").forEach(g=>g.setAttribute("aria-pressed",String(g===f))),h()};W("#inks").hidden=!n.ink||n.ink.length<2&&n.ink[0]?.dye===Ji;for(const f of vi.querySelectorAll("[data-plain]"))f.onclick=()=>{s=f.dataset.plain==="1",vi.querySelectorAll("[data-plain]").forEach(g=>g.setAttribute("aria-pressed",String(g===f))),d(i)};W("#no").onclick=()=>Mi(),W("#see").onclick=()=>Nd($l(n,e,i),null),W("#keep").onclick=()=>{const f=W("#rw").value;cn.sign(f);const{cut:g,dye:v}=a(),m=Ca(Oc({kind:r,name:W("#rn").value.trim()||"A ribbon",by:f,message:W("#rm").value,dye:v,day:vg(),at:Fn(g,0).at,flight:g,plane:gt.id,real:ve,limits:l}),!0);Wc(m),Wo=m.post.id,De("kept"),Fd(m,"Kept")},d(i)}function Wc(n){cn.meet(n.post.id,n.mine),Yo.add(n.post.id),Li.keepPost(n.post.id,n.bytes).catch(()=>Je("This browser would not store it. Copy its link to keep it.",5))}const Yo=new Set;function A4(n){Hr(`<h2>Keep this flight</h2><p>It wrote itself down, and the oldest of those go when there are too many. Give it a name and it stays, and whoever flies it to the end gets to read what you say.</p><div class="two"><div><label for="rn">Name</label><input id="rn" type="text" maxlength="${Zn.name}" value="${xe(n.post.name)}"></div><div><label for="rw">Signed</label><input id="rw" type="text" maxlength="${Zn.by}" value="${xe(Nt.get("by",""))}"></div></div><label for="rm">Whoever flies it to the end gets to read</label><textarea id="rm" maxlength="${Zn.message}"></textarea>
  <div class="row end"><button class="main" id="keep">Keep it</button><button id="no">Back to the map</button></div>`),W("#no").onclick=()=>Mi(),W("#keep").onclick=()=>{const t=W("#rw").value;cn.sign(t);const e=ke.when(n),i=Ca(Oc({...n.post,name:W("#rn").value.trim()||n.post.name,by:t,message:W("#rm").value}),!0);Wc(i),cn.dated(i.post.id,e),ke.out(n.page),De("kept"),Mi(),On?.reload(),On?.pick(i.post.id,!1)}}function Fd(n,t){const e=gg(n),i=n.mine?0:cn.stars(n.post.id).mine;Hr(`<h2>${xe(t)}: ${xe(n.post.name||"a note")}</h2><p>The whole ${n.post.flight?"flight":"note"} is in its link (${(e.length/1e3).toFixed(1)} thousand letters). Whoever opens it can ${n.post.flight?"fly it":"find it"}; nothing is stored anywhere else.${i?` Your ${i} star${i===1?"":"s"} go${i===1?"es":""} with it.`:""}</p><div class="row"><button class="main" id="copy">Copy the link</button>${"share"in navigator?'<button id="send">Send it</button>':""}<button id="no">Keep flying</button></div>`),W("#copy").onclick=async()=>{try{await navigator.clipboard.writeText(e),W("#copy").textContent="Copied"}catch{W("#copy").textContent="Could not copy"}};const s=vi.querySelector("#send");s&&(s.onclick=()=>void navigator.share({title:"Air Con See Yell",text:n.post.name,url:e}).catch(()=>{})),W("#no").onclick=()=>Mi(),On&&(W("#no").textContent="Back to the map")}function Rg(){const n={...$.at};Hr(`<h2>Yell here</h2><p>It hangs in the air at ${ln(n.alt,10)}, for whoever flies within ${ln(70,10)} of it.</p><label for="ym">Message</label><textarea id="ym" maxlength="${Zn.message}"></textarea><label for="yw">Signed</label><input id="yw" type="text" maxlength="${Zn.by}" value="${xe(Nt.get("by",""))}"><div class="row"><button class="main" id="keep">Leave it here</button><button id="no">Keep flying</button></div>`),W("#ym").focus(),W("#no").onclick=()=>Mi(),W("#keep").onclick=()=>{const t=W("#ym").value.trim(),e=W("#yw").value;if(cn.sign(e),!t){W("#ym").focus();return}const i=Ca(Oc({kind:"note",name:"",by:e,message:t,dye:Ji,day:vg(),at:n,flight:null,plane:gt.id,real:ve}),!0);i.found=!0,Wc(i),De("left"),Fd(i,"Left here")}}let On=null,Po=!1,Cg="";function uo(n){const t=W("#veil");t.classList.contains("on")||(t.hidden=!1,t.offsetWidth,t.classList.add("on"),setTimeout(()=>{n(),requestAnimationFrame(()=>t.classList.remove("on")),setTimeout(()=>{t.classList.contains("on")||(t.hidden=!0)},320)},200))}const s0=n=>(n.page&&!Xe.has(n.post.id)?[...Xe.values()].find(t=>t.page===n.page):void 0)??n;function nl(n){if(On)return;const t=Tt==="fly"||Tt==="paused";Po=t||Po&&!!n,ke.now(),Cg=_d(cn.horizon),uo(()=>{On||(Ce&&Sg(),Nu++,Tt="globe",W("#cover").hidden=W("#hud").hidden=W("#marks").hidden=!0,On=new M5(W("#globe"),Ii,rt.heavens.picture,{all:()=>Xe.values(),best:e=>kr.get(e),clock:Cr,back:()=>uo(R4),you:()=>Po?{at:$.at,deg:Zs($.q)}:null,fly:e=>{const i=Xe.get(e);uo(()=>{ec(),zd(s0(i))})},watch:e=>{const i=Xe.get(e);uo(()=>{const s=s0(i);ec(),W("#hud").hidden=W("#marks").hidden=!1,Nd(s.post.flight,s,s.post.dye,"globe")})},share:e=>Fd(Xe.get(e),"Share"),drop:e=>{const i=Xe.get(e);if(i.page){ke.out(i.page);return}Xe.delete(e),Hd(i),Li.dropPost(e),cn.forget(e),Yo.delete(e)},people:cn,when:e=>ke.when(e),kept:e=>Yo.has(e),keep:e=>A4(Xe.get(e)),from:e=>uo(()=>{ec(),Gr({label:`${e.lat.toFixed(4)}, ${e.lon.toFixed(4)}`,...e,wide:0})})},n?{to:s0(n).post.id}:t?{from:{lon:$.at.lon,lat:$.at.lat,h:4e4}}:{}))})}function ec(){On?.dispose(),On=null}const kg=n=>{for(let t=13,e=n.alt>12e3?Math.max(5,13-Math.ceil(Math.log2(n.alt/6e3))*2):13;t>=e;t--)if(rt.ground_.ready(n.lon,n.lat,t))return!0;return!1};function R4(){On&&(ec(),Po?kg($.at)?(W("#hud").hidden=W("#marks").hidden=!1,Tt="fly",_d(cn.horizon)!==Cg&&Je(`In the sky: <b>${j3(cn.horizon)}</b>`,4)):ta():Dg())}function zd(n){const t=n.post.flight?Fn(n.post.flight,0):{at:n.post.at,q:$.q};Tg(t.at,t.q),qo=n,ta({to:t.at,deg:Zs(t.q)})}const C4=()=>ke.count?`Forget ${ke.count} unnamed flight${ke.count===1?"":"s"}`:"No unnamed flights";function Pg(){ke.now();const n=rt.scars.count,t=`${wc?`You have struck ${wc} times and brought down ${Ra} building${Ra===1?"":"s"}. `:""}${n?`${n} building${n===1?" is":"s are"} kept broken here.`:""}`;Hr(`<h2>Air Con See Yell</h2><h3>In the air</h3><div class="tiles"><button id="pull" aria-pressed="${Ge.pull}">Pull back to climb</button><button id="gauges" aria-pressed="${wr}">Six gauges</button><button id="scars" aria-pressed="${ma}">Broken stays broken</button><button id="mend">Mend everything</button><button id="log" aria-pressed="${ke.on}">Write every flight down</button><button id="tear"${ke.count?"":" disabled"}>${C4()}</button><button id="raid" class="wide"${an("raid")?"":" disabled"}>${he?"Call off the invasion":an("raid")?"Invade this city":"Invade this city: not earned yet"}</button></div>${t?`<p>${t}</p>`:""}<h3>Things to earn</h3><div id="kit">${dp()}</div>${Aa.grades()}<h3><label for="vol">Sound</label></h3><input id="vol" type="range" min="0" max="100" value="${Math.round(Number(Nt.get("volume","0.7"))*100)}">${zc.hasSwitch?`<div class="tiles"><button id="loud" class="wide" aria-pressed="${Nt.get("loud","0")==="1"}">Play even when the phone is on silent</button></div>`:""}<div id="luggage"></div><div class="row end"><button class="main" id="no">Keep flying</button></div><p style="font-size:12px">${xe(J1)}. ${xe(hg)}. ${xe(I1)}. ${xe(F1)}. Build ${xe("14272f6 · 2026-12-29 09:59Z")}</p>`),L3(W("#luggage"),()=>{Ji=yd(),Hc(),W("#kit").innerHTML=dp();const i=W("#raid");i.disabled=!an("raid"),he||(i.textContent=an("raid")?"Invade this city":"Invade this city: not earned yet"),an("raid")||(he=null)}),W("#vol").oninput=i=>{const s=Number(i.target.value)/100;Nt.set("volume",String(s)),gn.set(s),gn.sound?.ring(!0)};const e=vi.querySelector("#loud");e&&(e.onclick=()=>{const i=e.getAttribute("aria-pressed")!=="true";e.setAttribute("aria-pressed",String(i)),Nt.set("loud",i?"1":"0"),gn.set(Number(Nt.get("volume","0.7")),i)}),Aa.wireGrades(vi),W("#no").onclick=()=>Mi(),W("#raid").onclick=()=>{Mi(),he?he=null:Ud()},W("#pull").onclick=i=>{Ge.pull=!Ge.pull,Nt.set("pull",Ge.pull?"1":"0"),i.target.setAttribute("aria-pressed",String(Ge.pull))},W("#scars").onclick=i=>{ma=!ma,Nt.set("scars",ma?"1":"0"),i.target.setAttribute("aria-pressed",String(ma))},W("#gauges").onclick=i=>{dg(!wr),i.target.setAttribute("aria-pressed",String(wr))},W("#log").onclick=()=>{ke.turnOn(!ke.on),W("#log").setAttribute("aria-pressed",String(ke.on))},W("#tear").onclick=()=>{const i=W("#tear");if(!i.dataset.sure){i.dataset.sure="1",i.textContent="Forget them for good";return}ke.clear(),i.textContent="Forgotten",i.disabled=!0},W("#mend").onclick=()=>{rt.mend(),Li.dropScars(),W("#mend").textContent="Mended"}}function qc(){const n=(e,i,s,a,r="")=>`<button data-${e}="${i}" aria-pressed="${s}">${a}${r?`<small>${r}</small>`:""}</button>`,t=(e,i,s)=>`<section><h3>${e}</h3><div class="pair" role="group" aria-label="${e}">${i}${s}</div></section>`;return`<div class="choices"><section><h3>Aeroplane</h3><div class="tiles planes" role="group" aria-label="Aeroplane">${ed.map(e=>n("craft",e.id,e===gt,e.name,e.what)).join("")}</div></section>
  <div class="pairs">${t("How it flies",n("real","0",!ve,"Arcade"),n("real","1",ve,"Real"))}
  <p class="how">${ve?"The air decides. Let go of the stick and it holds the way it points. Pull too hard or go too slow and the wing lets go; a building ends the flight. Rudder and throttle are yours.":"It goes where you point it, levels itself, and comes out the far side of a building."}</p>
  ${t("Stick",n("side","0",!Lr,"Left thumb"),n("side","1",Lr,"Right thumb"))}${gt.dropped?t("Start",n("high",String(+_a),!0,`Dropped at ${ln(gt.high,1e3)}`),""):t("Start",n("high","0",!_a,"Low"),n("high","1",_a,`At ${ln(gt.high,1e3)}`))}</div></div>${Aa.html()}`}function $c(n,t=!0){t&&Aa.wire(n);const e=n.querySelector(".choices"),i=(s,a)=>e.querySelectorAll(`[data-${s}]`).forEach(r=>{r.onclick=()=>{a(r.dataset[s]);const o=document.createElement("div");o.innerHTML=qc(),e.replaceWith(o.firstElementChild),$c(n,!1),Lg(),n.querySelector(`[data-${s}="${r.dataset[s]}"]`)?.focus({preventScroll:!0})}});i("craft",s=>yo({craft:s})),i("real",s=>yo({real:s==="1"})),i("side",s=>yo({lefty:s==="1"})),i("high",s=>yo({high:s==="1"}))}function Lg(){const n=an("guns")?"Space fire · ":"",t=`${an("pen")?"P lift pen · ":""}${an("wind")?"T wind back · ":""}`;W(".keys").textContent=ve?`Arrows or WASD stick · Z C rudder · Shift X throttle · B air brake · ${n}V camera, drag to look · G where and what · K your ribbon · ${t}Y leave a note`:`Arrows or WASD steer · Q E roll · Shift boost · X slow · ${n}V camera, drag to look · G where and what · K your ribbon · ${t}Y leave a note`}function Od(){if(Tt!=="fly")return;Tt="paused",Xo=!1,W("#setup").innerHTML=qc(),$c(W("#setup")),Xc(Qo()),W("#wait").textContent="";const n=W("#cover");n.classList.add("fly","aloft"),n.hidden=!1,n.scrollTop=0,W("#hud").hidden=W("#marks").hidden=!0}function Bd(){const n=W("#cover");if(!(!n.classList.contains("aloft")||n.hidden)){if(n.hidden=!0,n.classList.remove("aloft"),Xo){Xo=!1,ta();return}W("#hud").hidden=W("#marks").hidden=!1,Tt==="paused"&&(Tt="fly")}}W("#stay").onclick=Bd;W("#pen").onclick=()=>{Gc(),W("#pen").blur()};W("#wind").onclick=()=>{Ld(),W("#wind").blur()};const Ig={air:Od,con:Ag,see:()=>nl(),yell:Rg,menu:Pg,cam:kd};for(const n of document.querySelectorAll("#tools [data-do]"))n.onclick=()=>{Tt==="fly"&&Ig[n.dataset.do]()};Ge.onKey=n=>{if(On&&W("#panel").hidden){On.key(n);return}if(n==="Escape"){!W("#cover").hidden&&W("#cover").classList.contains("aloft")?Bd():Ce?Eg():W("#panel").hidden?Tt==="fly"&&Pg():Mi();return}Tt==="fly"&&(n==="KeyK"?Ag():n==="KeyG"?Od():n==="KeyP"?Gc():n==="KeyO"?nl():n==="KeyY"?Rg():n==="KeyR"?Vc():n==="KeyV"&&kd()),n==="KeyT"&&Ld()};function Dg(){Tt="cover",W("#cover").classList.remove("aloft"),W("#setup").innerHTML=qc(),$c(W("#setup")),W("#cover").hidden=!1,W("#hud").hidden=!0,W("#marks").hidden=!0,W("#wait").textContent=""}let Ri=null;function Ug(){W("#places").innerHTML=(Ri?`<button class="go" data-link="1">${xe(Ri.post.name||"A note")}<small>${Ri.post.kind==="note"?"left":"flown"} by ${xe(Ri.post.by||"someone")}, sent to you</small></button>`:"")+Mu.map((n,t)=>`<button data-i="${t}">${n.name}<small>${n.what}</small></button>`).join("");for(const n of document.querySelectorAll("#places button"))n.onclick=()=>{if(n.dataset.link)zd(Ri);else{const t=Mu[Number(n.dataset.i)].at;Qs({lon:t[0],lat:t[1],alt:Mg(t[2]+gt.room)},zn(t[3])),ta()}}}function Gr(n){if(Math.abs(n.lat)>z5){W("#wait").textContent="The map ends short of the poles. Try somewhere below 84 degrees.";return}G5(n),Xc(Qo());const t=Math.max(900,Math.min(5e3,n.wide*.7))*Math.max(1,(ve?gt.start:gt.arcade.cruise)/95),e={lon:n.lon,lat:n.lat,alt:400};if(_a||gt.dropped){Qs({...le(e,0,0,t*3),alt:gt.high},zn(0)),ta();return}Qs(le(e,0,0,t),zn(0)),ta({to:e,up:220+gt.room*.6})}rt.marks.list.then(n=>{Lu=[...Lu,...n.flatMap(e=>e.of.map(i=>({name:i.town.split(", ")[0],lon:i.lon,lat:i.lat})))];const t=W("#monuments");n.length&&(t.hidden=!1,t.querySelector("small").textContent=`${n.reduce((e,i)=>e+i.of.length,0)} built by hand, from the Pyramids to the Golden Gate`,t.querySelector("div").innerHTML=n.map((e,i)=>`<h3>${xe(e.where)}</h3><div class="set">${e.of.map((s,a)=>`<button type="button" data-m="${i}/${a}">${xe(s.name)}<small>${xe(s.town)}</small></button>`).join("")}</div>`).join(""),t.querySelectorAll("[data-m]").forEach(e=>{e.onclick=()=>{const[i,s]=e.dataset.m.split("/").map(Number),a=n[i].of[s];Gr({label:`${a.name}, ${a.town}`,lon:a.lon,lat:a.lat,wide:rt.marks.wide(a.id)})}}))});function Xc(n){W("#found").innerHTML=n.map((t,e)=>{const[i,...s]=t.label.split(", ");return`<button type="button" data-f="${e}"><b>${xe(/^-?\d/.test(t.label)&&s.length===1?t.label:i)}</b>${s.length>1?` ${xe(s.slice(-3).join(", "))}`:""}</button>`}).join(""),W("#found").querySelectorAll("[data-f]").forEach(t=>{t.onclick=()=>Gr(n[Number(t.dataset.f)])})}W("#seek").onsubmit=async n=>{n.preventDefault();const t=W("#where").value.trim(),e=W("#seek button");if(!(!t||e.disabled)){e.disabled=!0,W("#wait").textContent="Looking for it";try{const i=await H5(t);W("#wait").textContent=i.length?i.length>1?"Which one?":"":`Nothing on the map is called ${t}. Try adding a city or a country.`,i.length===1?Gr(i[0]):i.length&&(Xc(i),W("#found button").focus({preventScroll:!0}))}catch(i){W("#wait").textContent=`The place search did not answer (${i.message}). Coordinates like 36.1, -112.1 work without it.`}finally{e.disabled=!1}}};let Nu=0;async function ta(n=null){Aa.arrive(n?n.to.lat:$.at.lat,n?n.to.lon:$.at.lon);const t=++Nu;Dg(),W("#cover").classList.add("fly");const e=performance.now(),i=()=>kg($.at),s=()=>i()&&($.at.alt>12e3||rt.cities.ready($.at)&&rt.cities.wanting<6)&&rt.ground_.wanting<12&&rt.marks.waiting===0;for(;!s();){const a=(performance.now()-e)/1e3;if(W("#wait").textContent=`${i()?"Ground is here. Buildings coming":"Fetching the ground"} · ${a.toFixed(0)} s`,a>20&&i()||a>60)break;if(await new Promise(r=>setTimeout(r,120)),t!==Nu)return}if(n&&"deg"in n)E4(n.to,n.deg);else if(n){const a=r=>Math.max(0,rt.ground(r.lon,r.lat));$.at.alt=Math.max(a($.at),a(n.to))+n.up}for(;rt.ground($.at.lon,$.at.lat)+25+gt.belly>$.at.alt||rt.touches($.at,Bn($.q),Ve($.q));)$.at.alt+=25;W("#cover").hidden=!0,W("#hud").hidden=!1,W("#marks").hidden=!1,ie.reset(),rt.prime(Wn,He),Tt="fly",Mc=null}const _c=new Re,En=new Xt;function k4(n){Xe.size&&ke.hang(sn.at,rt.scene,Mm,Ce?.k??qo,n,Ta.size*20);let t=!1;for(const e of Xe.values()){if(e.page)continue;const i=Me(sn.at,e.post.at),s=Math.hypot(...i),a=e===qo||e===fe?.k||e===Ce?.k?1:Mm(e),r=s<3e4&&Tt!=="cover";if(e.shown+=(a-e.shown)*(1-Math.exp(-n*2.5)),Math.abs(a-e.shown)<.01&&(e.shown=a),e.post.flight){if(s<6e4&&!e.ribbon&&a){const c=Pc(ns(e.post.plane).wing),h=e.post.flight;h.n>1200?(e.ribbon=new Ea(e.post.dye,c),e.grow=e.ribbon.grow(h)):e.ribbon=Ea.of(h,e.post.dye,c),rt.scene.add(e.ribbon.group)}else(s>9e4||!e.shown)&&e.ribbon&&Hd(e);e.grow&&!t&&(t=!0,e.lay()),e.ribbon&&(e.ribbon.show=e.shown)}if(En.set(i[0],i[1]-(i[0]**2+i[2]**2)/12756274+9,i[2],1).applyMatrix4(_c),!(r&&e.shown>.02&&En.w>0&&Math.abs(En.x)<En.w&&Math.abs(En.y)<En.w&&fe?.k!==e)){e.mark&&(e.mark.hidden=!0);continue}e.mark||(e.mark=document.createElement("div"),e.mark.className="mark",e.mark.style.setProperty("--c",`#${Rn[e.post.dye]?.bands[2]?.toString(16).padStart(6,"0")??"fff"}`),W("#marks").append(e.mark)),e.mark.hidden=!1;const l=`<b>${xe(e.post.kind==="note"?e.found?e.post.message.slice(0,40):"A yell":e.post.name)}</b>${ql(s)}`;e.mark.dataset.t!==l&&(e.mark.dataset.t=l,e.mark.innerHTML=l),e.mark.style.transform=`translate(${(En.x/En.w+1)/2*innerWidth}px,${(1-En.y/En.w)/2*innerHeight}px)`,e.mark.style.opacity=String(Math.max(.35,1-s/4e4)*e.shown)}}const Mm=n=>cn.strength(n,ke.when(n));function Hd(n){n.grow=null,n.ribbon&&(rt.scene.remove(n.ribbon.group),n.ribbon.dispose(),n.ribbon=null),Xe.has(n.post.id)||(n.mark?.remove(),n.mark=null)}let Mo=0,nr=0,Fu=60,Ng=!1,bc=!1,zl=0;const a0=(n,t,e)=>{const i=rt.eye.see(t);n.position.set(...i),n.quaternion.set(...e)};function Fg(n){if(requestAnimationFrame(Fg),Ng)return;Tt!=="globe"&&n-Mo>0&&Aa.frame(n-Mo);const t=Math.min(.25,Math.max(.001,(n-Mo)/1e3));Mo=n,zg(t)}let ir={at:$.at,q:$.q},_m=0;function zg(n){if(Ge.draw(),Cn+=n,Fu+=(1/n-Fu)*.05,Tt==="globe"){On?.frame(n,bc),gm(n,$.at);return}if(Tt==="fly"||Tt==="down"||Tt==="watch")for(nr=Math.min(nr+n*Ne,8);nr>=1;)ir={at:{...$.at},q:[...$.q]},S4(),nr--;if(Tt==="fly"&&(vm+=n),Tt==="down"&&(mg-=n)<=0&&Vc(m4.back(vm,ve?6:3)),Tt==="wind"&&oi){const r=ne.pose(Math.max(0,ne.n-1-Math.round(oi.back*ne.hz))).at;if(oi.step(n,rt.ground_.ready(r.lon,r.lat,12)||(_m+=n)>12))_m=0,v4();else{const l=g4();$.at=l.at,$.q=l.q,$.v=l.v,ir={at:l.at,q:l.q},ie.reset()}}const t=Math.min(1,nr),e=Me(ir.at,$.at),i=Math.hypot(...e)<400,s=i?le(ir.at,e[0]*t,e[1]*t,e[2]*t):$.at,a=i?Rc(ir.q,$.q,t):$.q;if(Tt==="watch"&&Ce){Ce.t+=n;const r=Fn(Ce.f,Ce.t),o=Math.min(Ce.t,vr(Ce.f)-.1),l=Me(Fn(Ce.f,o).at,Fn(Ce.f,o+.1).at);Du=[l[0]*10,l[1]*10,l[2]*10];const c=Ce.cam.see(Math.min(Ce.t,vr(Ce.f)),n);sn=ie.away?Ta.see(r.at,r.q,Math.hypot(...Du),n,1,ie.turned(n)):c,Ce.t>vr(Ce.f)+1.5&&(Ce.t=0),r0(n,r.at),a0(He,r.at,r.q),He.visible=!0,Xs.visible=!1}else if(Tt==="cover"){zl+=n*.05;const r=700;sn={at:{...le($.at,Math.sin(zl)*r,0,Math.cos(zl)*r),alt:Math.max($.at.alt+160,rt.ground($.at.lon,$.at.lat)+260)},q:zn(-zl*180/Math.PI,-14),fov:60},r0(n,$.at),He.visible=!1}else{if(ys?sn=ys:Tt!=="down"&&((Ge.head[0]||Ge.head[1])&&ie.look(Ge.head[0]*n*2.2,Ge.head[1]*n*2.2),sn=ie.see(s,a,$.v,n,(c,h)=>Math.max(0,rt.ground(c,h))),Tt==="fly"&&Jn.follow({at:s,q:a},n)),He.lights(rt.heavens.look.lamps,Cn),rt.heavens.struck){const c=rt.heavens.struck;rt.heavens.struck=null;const h=Math.sin(c.az)*Bn($.q)[0]-Math.cos(c.az)*Bn($.q)[2];gn.sound?.thunder(c.far,h*.8)}{const c=$.e,h=(ve&&gt.aero.wet>gt.aero.dry?Math.max(0,($.real?.power??0)-Nn)/(1-Nn):!ve&&gt.aero.wet&&fr?.boost?1:0)*(c?.lit??1),u=gt.aero.rocket?c?.burn??0:0;He.engine(Math.max(h,u),n,Cn,u?f_(s.alt):0),He.heat(Tt==="fly"?p_($):0,n,Cn)}const r=rt.ground(sn.at.lon,sn.at.lat);sn.at.alt<r+2&&(sn={...sn,at:{...sn.at,alt:r+2}}),wo={at:s,q:a};const o=$.v;r0(n,le($.at,o[0]*14,0,o[2]*14));const l=ys?He.userData.at:{at:s,q:a};if(a0(He,l.at,l.q),He.visible=Tt!=="down"&&(!!ys||!ie.inside),fe){const c=Fn(fe.k.post.flight,fe.a.ticks/Ne);if(a0(Xs,c.at,c.q),Xs.visible=fe.a.ticks/Ne<fe.k.course.par,fe.k.ribbon){const h=fe.k.course;let u=0;for(;u<h.along.length-1&&h.along[u]<fe.a.along;)u++;fe.k.ribbon.mat.uniforms.uDone.value=u/fe.k.post.flight.hz,fe.k.ribbon.mat.uniforms.uGlow.value=.8}}}Tt==="fly"&&rt.ready($.at),gm(n,Tt==="watch"&&Ce?Fn(Ce.f,Ce.t).at:s),k4(n),P4(n),bc||rt.show(Wn,n,[He]),L4(n)}function r0(n,t){Wn.quaternion.set(...sn.q),Math.abs(Wn.fov-sn.fov)>.01&&(Wn.fov=sn.fov*(Wn.aspect<.8?1.12:1),Wn.updateProjectionMatrix()),Wn.updateMatrixWorld(),rt.draw(sn.at,Cn,n,t),_c.multiplyMatrices(Wn.projectionMatrix,Wn.matrixWorldInverse);const e=2*Math.tan(Wn.fov*Math.PI/360)/Ii.domElement.height,i=!fe&&!dr&&Tt==="fly"?[...Xe.values()].find(r=>r.post.limits&&Math.hypot(...Me($.at,r.post.at))<2500):null,s=dr??fe?.k.course??i?.course??null,a=dr&&ys?He.userData.at.at:$.at;fg.update(rt.eye,Tt==="watch"?Ce?.k?.course??null:s,dr?null:fe?.a??null,a,(r,o)=>rt.ground(r,o),Cn,n,e),pg.update(Tt==="fly"?fe:null,$,rt.ground($.at.lon,$.at.lat),_c,rt.eye,Cn,n),Ad.update(he,rt.eye,Cn),Jn.update(rt.eye,e),Rd.update(Ys,rt.eye,(Math.min(1,nr)-1)/Ne,$.v,w4()),qi?.update(rt.eye,e);for(const r of Xe.values())r.ribbon?.update(rt.eye,e)}let fo=null,bm=0;function P4(n){const t=W("#sight"),e=Tt==="fly"&&ie.cam==="nose"&&ie.inside&&an("guns");if(t.hidden=!e,!e){fo=null;return}(!fo||(bm-=n)<=0)&&(bm=.05,fo=S_(Di.gun,$.at,$.q,$.v,s=>s.alt<rt.ground(s.lon,s.lat)||rt.meets(s)!==null,tn($.at.alt).rho/1.225));const i=Me(sn.at,fo.at);if(En.set(i[0],i[1],i[2],1).applyMatrix4(_c),En.w<=0){t.hidden=!0;return}t.classList.toggle("on",fo.hit),t.style.transform=`translate(${(En.x/En.w+1)/2*innerWidth}px,${(1-En.y/En.w)/2*innerHeight}px)`}let Sm=0,o0=0;function L4(n){Cn>Cd&&W("#say").classList.remove("on");{const e=W("#ahead"),i=ie.away&&(Tt==="fly"||Tt==="watch");e.hidden===i&&(e.hidden=!i),i&&e.style.setProperty("--a",`${(-ie.swing.yaw*180/Math.PI).toFixed(1)}deg`)}if(wr&&Tt!=="watch"&&(yc.read($,n),bc||yc.draw()),o0+=n,(Sm-=n)>0)return;Sm=.1,Tt==="fly"&&c4(Math.min(.5,o0)),o0=0,h4(),W("#speed").textContent=String(Math.round(A_(ea($)))),W("#height").textContent=(Math.round($.at.alt*rr/10)*10).toLocaleString(),W("#course").textContent=String(Math.round(Zs($.q))%360).padStart(3,"0"),Ge.show();const t=$.real;t&&(W("#power").textContent=String(Math.round(Ge.lever*100)),W("#gee").textContent=(Math.round(t.g*10)/10+0).toFixed(1),Cn-Uu>5&&(xa=t.g,Uu=Cn),W("#most").textContent=xa>2&&xa>t.g+.2?` max ${xa.toFixed(1)}`:"",W("#aoa").textContent=String(Math.round(t.aoa*180/Math.PI)),W("#lever").classList.toggle("burn",gt.aero.wet>gt.aero.dry&&Ge.lever>Nn)),W("#stall").hidden=!(Tt==="fly"&&u_($,gt));{const e=Tt==="fly"?h_($,gt):null,i=W("#thin"),s=!!e&&W("#stall").hidden;i.hidden===s&&(i.hidden=!s),e&&i.textContent!==e.text&&(i.textContent=e.text,i.classList.toggle("bad",e.bad))}{const e=gt.aero.rocket?String(Math.round(($.e?.fuel??1)*100)):"";W("#fuel").textContent!==e&&(W("#fuel").textContent=e,W("#fuel").parentElement.hidden=!e)}if(W("#run").hidden=!fe&&!he,he&&!fe&&(W("#runname").textContent=`Wave ${he.wave} · ${he.score.toLocaleString()}`,W("#bar i").style.width=`${pc(he)/he.saucers.length*100}%`,W("#run").classList.remove("off"),W("#runline").textContent=`${pc(he)} saucers · ${Ra-Dd} buildings lost`),fe){const{a:e,k:i}=fe;W("#runname").textContent=i.post.name,W("#bar i").style.width=`${e.share*100}%`,W("#run").classList.toggle("off",!e.on),W("#runline").textContent=e.on?`${Cr(e.ticks/Ne)} of ${Cr(i.course.par)} · ${ln(e.off)} off`:`Off the ribbon by ${ln(e.off)}`}}rt.recall=async n=>{if(!ma)return;const t=await Li.scars(n).catch(()=>null);t&&rt.scars.merge(n,t)};async function Gd(){if(ma){rt.settle();for(const n of[...rt.changed]){rt.changed.delete(n);const t=rt.scars.tiles.get(n);t&&await Li.keepScars(n,t).catch(()=>{})}}}setInterval(()=>{Gd(),wd()},8e3);document.addEventListener("visibilitychange",()=>{document.hidden&&(Gd(),wd(),ke.now())});addEventListener("pagehide",()=>ke.now());rt.warm(Ii,Wn,[Rd.mesh.clone(),...Ad.warm()]);W("#credit").textContent=`${J1} · ${hg} · ${I1} · ${TS} · ${AS} · ${j5} · ${iS} · ${YS} · ${F1}`;async function I4(){const n=/[#&]r=([\w-]+)/.exec(location.hash);if(n)try{Ri=Ca(W3(n[1]),!1),Ri||(W("#wait").textContent="That link does not hold a ribbon this game can read.")}catch{W("#wait").textContent="That link is damaged."}if(await cn.load(),await Promise.all([o4(),Li.posts().then(i=>i.forEach(s=>{const a=Ca(s,!1);a&&(a.mine=cn.owns(a.post.id,a.post.by),Yo.add(a.post.id))})).catch(()=>{}),Li.best().then(i=>{kr=i}).catch(()=>{})]),Ri){Yo.has(Ri.post.id)||Wc(Ri);const i=e5(location.hash);i&&i.who!==cn.me&&cn.rate(Ri.post.id,i.n,i.who)}xg();const t=[...Xe.values()].filter(i=>i.mine&&!i.page);t.some(i=>i.post.flight)&&De("kept"),t.some(i=>!i.post.flight)&&De("left"),On?.reload(),Ug();const e=Br.get("at")?.split(",").map(Number);e&&e.length>=2&&e.every(Number.isFinite)&&(e.length===2?Gr({label:`${e[0]}, ${e[1]}`,lat:e[0],lon:e[1],wide:0}):(Qs({lat:e[0],lon:e[1],alt:e[2]??300},zn(e[3]??0)),ta()))}W("#world").onclick=()=>{Po=!1,nl()};wg();$=Pr($.at,$.q);Hc();W("#setup").innerHTML=qc();$c(W("#setup"));Xc(Qo());Ug();I4();requestAnimationFrame(n=>{Mo=n,Fg(n)});Br.get("test")&&Object.assign(window,{__acsy:{sky:Aa,get plane(){return $},get mode(){return Tt},get fps(){return Fu},earth:rt,known:Xe,renderer:Ii,hands:Ge,rec:ne,trail:Jn,place:(n,t,e,i,s=0)=>(Qs({lat:n,lon:t,alt:e},zn(i,s)),ta()),pause:n=>{Ng=n},blind:n=>{bc=n},advance:zg,setMode:n=>{Tt=n},setAuto:n=>{Mc=n},change:yo,get craft(){return gt},get real(){return ve},jet:He,chase:Ta,eyes:ie,gauges:yc,speaker:gn,Sound:ga,earn:De,goTo:Gr,acts:Ig,closePanel:Mi,watch:Nd,toPost:zd,setView:n=>{ys=n,n&&(He.userData.at={at:$.at,q:$.q})},heading:zn,kAt:zr,offset:Me,moved:le,noseOf:Ve,compass:Zs,pack:Oc,known_:Ca,pages:ke,people:cn,linkOf:gg,rewind:Vc,get running(){return!!fe},get globe(){return On},see:nl,run:()=>fe,raid:()=>he,invade:Ud,arm:()=>{P3(),Hc()},shots:Ys,trigger:Di,write:el,lift:Gc,wind:Ld,get winding(){return oi},aloft:Od,stay:Bd,get ink(){return Ji},placeOf:Bo,saveScars:Gd,fall:async n=>{for(let t=0;t<n;t++)rt.tick(),await rt.wreck.caught()},stats:()=>({broken:wc,felled:Ra,...rt.wreck.counts,ms:rt.wreck.ms,buildings:rt.cities.buildings,streets:{...rt.streets.count_,ms:rt.streets.ms.map(Math.round)},cityMB:rt.cities.bytes/1e6,triangles:Ii.info.render.triangles,calls:Ii.info.render.calls,ground:rt.ground_.drawn,marks:rt.marks.count})}});
